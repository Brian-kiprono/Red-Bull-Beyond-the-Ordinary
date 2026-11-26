import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GlobalLocation } from '../types/brand';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareGl,
  disposeObject3D,
  setupStudioEnvironment,
} from './engine';

interface GlobalGlobeCanvasProps {
  locations: GlobalLocation[];
  selectedId: string;
  onSelectLocation: (loc: GlobalLocation) => void;
  className?: string;
}

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createEarthGridTexture(maxAniso: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#071126');
  grad.addColorStop(0.5, '#091836');
  grad.addColorStop(1, '#060d1f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle lat/lon graticule
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += w / 18) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += h / 9) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Stylized schematic continental landmasses (equirectangular approximation)
  ctx.fillStyle = '#16284c';
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
  ctx.lineWidth = 1.5;

  const continents: [number, number][][] = [
    // North America
    [
      [-165, 65], [-130, 70], [-80, 62], [-65, 46], [-80, 26],
      [-98, 20], [-105, 18], [-124, 40], [-145, 60],
    ],
    // South America
    [
      [-80, 10], [-52, 5], [-35, -8], [-42, -24], [-65, -52],
      [-74, -46], [-78, -5],
    ],
    // Europe
    [
      [-9, 37], [3, 43], [10, 56], [28, 68], [45, 65],
      [40, 44], [24, 38], [12, 42], [-5, 36],
    ],
    // Africa
    [
      [-16, 15], [-5, 35], [32, 31], [48, 12], [40, -14],
      [28, -33], [18, -34], [10, -5], [-12, 6],
    ],
    // Asia
    [
      [38, 42], [65, 68], [135, 68], [165, 60], [140, 36],
      [122, 24], [105, 10], [80, 10], [60, 24], [42, 30],
    ],
    // Australia
    [
      [115, -22], [135, -13], [152, -26], [146, -38], [122, -33],
    ],
  ];

  for (const poly of continents) {
    ctx.beginPath();
    poly.forEach(([lon, lat], idx) => {
      const px = ((lon + 180) / 360) * w;
      const py = ((90 - lat) / 180) * h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

export const GlobalGlobeCanvas: React.FC<GlobalGlobeCanvasProps> = ({
  locations,
  selectedId,
  onSelectLocation,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const onSelectRef = useRef(onSelectLocation);
  onSelectRef.current = onSelectLocation;

  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;

  const markerMapRef = useRef<Map<string, THREE.Mesh>>(new Map());

  useEffect(() => {
    markerMapRef.current.forEach((mesh, id) => {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (id === selectedId) {
        mat.color.setHex(0xfacc15);
        mat.emissive.setHex(0xfacc15);
        mat.emissiveIntensity = 1.4;
        mesh.scale.setScalar(1.45);
      } else {
        mat.color.setHex(0xdb0a40);
        mat.emissive.setHex(0xdb0a40);
        mat.emissiveIntensity = 0.7;
        mesh.scale.setScalar(1.0);
      }
    });
  }, [selectedId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, isSoftwareGl, true);
    } catch {
      setWebglFailed(true);
      return;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = setupStudioEnvironment(scene, renderer);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 700) / (container.clientHeight || 520),
      0.1,
      50
    );
    camera.position.set(1.2, 2.2, 4.9);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.1;
    controls.maxDistance = 8.0;

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.9);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(5, 4, 5);
    scene.add(key);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const RADIUS = 1.65;
    const earthTex = createEarthGridTexture(maxAniso);
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS, 48, 36),
      new THREE.MeshPhysicalMaterial({
        map: earthTex,
        roughness: 0.48,
        metalness: 0.25,
        clearcoat: 0.35,
      })
    );
    globeGroup.add(earth);

    // Subtle atmospheric outer halo ring
    const atmos = new THREE.Mesh(
      new THREE.SphereGeometry(RADIUS * 1.03, 40, 28),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      })
    );
    globeGroup.add(atmos);

    // Fuschl HQ anchor for orbital connection arcs
    const hqLoc = locations.find((l) => l.id === 'fuschl') || locations[0];
    const hqPos = latLonToVec3(hqLoc.lat, hqLoc.lon, RADIUS + 0.02);

    const clickables: THREE.Mesh[] = [];
    markerMapRef.current.clear();

    for (const loc of locations) {
      const pos = latLonToVec3(loc.lat, loc.lon, RADIUS + 0.035);
      const isSelected = loc.id === selectedRef.current;

      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 12),
        new THREE.MeshStandardMaterial({
          color: isSelected ? 0xfacc15 : 0xdb0a40,
          emissive: isSelected ? 0xfacc15 : 0xdb0a40,
          emissiveIntensity: isSelected ? 1.4 : 0.7,
        })
      );
      pin.position.copy(pos);
      pin.scale.setScalar(isSelected ? 1.45 : 1.0);
      pin.userData.location = loc;
      globeGroup.add(pin);
      clickables.push(pin);
      markerMapRef.current.set(loc.id, pin);

      if (loc.id !== hqLoc.id) {
        const mid = hqPos
          .clone()
          .add(pos)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(RADIUS + 0.42);
        const arcCurve = new THREE.QuadraticBezierCurve3(hqPos, mid, pos);
        const arcGeo = new THREE.TubeGeometry(arcCurve, 28, 0.006, 6, false);
        const arcMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.45,
        });
        globeGroup.add(new THREE.Mesh(arcGeo, arcMat));
      }
    }

    // Raycasting for clicking 3D globe pins
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      // Ignore drag-orbit gestures
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickables, false);
      if (hits.length > 0) {
        const loc = hits[0].object.userData.location as GlobalLocation | undefined;
        if (loc) onSelectRef.current(loc);
      }
    };

    let lastHoverCheck = 0;
    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickables, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let disposed = false;
    let frameId = 0;
    const timers: number[] = [];
    const clock = new THREE.Clock();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!prefersReducedMotion) {
        globeGroup.rotation.y += dt * 0.08;
      }
      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(renderer, tick, (id) => timers.push(id));
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      disposeObject3D(scene);
      envTex.dispose();
      renderer.dispose();
    };
  }, [locations]);

  if (webglFailed) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-white/10 bg-[#081226] p-8 text-slate-300 ${className}`}
      >
        3D Global Exploration map unavailable. Select any destination from the directory list.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      aria-label="Interactive 3D Global Red Bull Exploration Globe"
    />
  );
};
