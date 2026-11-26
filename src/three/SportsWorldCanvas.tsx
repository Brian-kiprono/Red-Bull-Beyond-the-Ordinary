import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { SportsRealm3D } from '../types/brand';
import {
  afterDraw,
  createStudioRenderer,
  detectSoftwareGl,
  disposeObject3D,
  setupStudioEnvironment,
} from './engine';

interface SportsWorldCanvasProps {
  realm: SportsRealm3D;
  className?: string;
}

const _tmpPos = new THREE.Vector3();
const _tmpTan = new THREE.Vector3();
const _tmpLook = new THREE.Vector3();

function buildRealmScene(realm: SportsRealm3D): {
  group: THREE.Group;
  animate: (elapsed: number, dt: number) => void;
  bgHex: number;
} {
  const group = new THREE.Group();
  let bgHex = 0x060b16;
  let animateFn: (elapsed: number, dt: number) => void = () => {};

  if (realm === 'motorsports') {
    bgHex = 0x070b18;
    // Banking asphalt track curve + red/white apex kerbs + air-gate pylons
    const trackCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.5, 0, 2.5),
      new THREE.Vector3(-1.5, 0.05, 0.6),
      new THREE.Vector3(1.6, 0.12, -0.4),
      new THREE.Vector3(4.5, 0.2, -2.5),
    ]);
    const roadGeo = new THREE.TubeGeometry(trackCurve, 40, 0.85, 4, false);
    roadGeo.scale(1, 0.08, 1);
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.65,
      metalness: 0.15,
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    group.add(road);

    // Red/White Apex Kerb blocks
    const kerbMatRed = new THREE.MeshStandardMaterial({ color: 0xdb0a40, roughness: 0.5 });
    const kerbMatWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
    for (let i = 0; i < 12; i++) {
      const t = 0.2 + i * 0.05;
      const pt = trackCurve.getPoint(t);
      const kerb = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.08, 0.16),
        i % 2 === 0 ? kerbMatRed : kerbMatWhite
      );
      kerb.position.set(pt.x, pt.y + 0.04, pt.z + 0.78);
      group.add(kerb);
    }

    // Trackside speed light gates
    const gateGroup = new THREE.Group();
    for (const gx of [-1.8, 0.8]) {
      const archGeo = new THREE.TorusGeometry(1.15, 0.05, 8, 28, Math.PI);
      const arch = new THREE.Mesh(
        archGeo,
        new THREE.MeshStandardMaterial({
          color: 0xdb0a40,
          emissive: 0x60061e,
          metalness: 0.7,
          roughness: 0.25,
        })
      );
      arch.position.set(gx, 0.08, gx < 0 ? 0.5 : -0.2);
      arch.rotation.y = Math.PI / 3;
      gateGroup.add(arch);
    }
    group.add(gateGroup);

    // Moving telemetry light orb along circuit
    const carOrb = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.14, 0.22),
      new THREE.MeshPhysicalMaterial({ color: 0x0f172a, clearcoat: 1, metalness: 0.5 })
    );
    const tailGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    tailGlow.position.x = -0.24;
    carOrb.add(tailGlow);
    group.add(carOrb);

    animateFn = (elapsed) => {
      const t = (elapsed * 0.22) % 1;
      trackCurve.getPointAt(t, _tmpPos);
      trackCurve.getTangentAt(t, _tmpTan);
      carOrb.position.set(_tmpPos.x, _tmpPos.y + 0.15, _tmpPos.z);
      _tmpLook.set(_tmpPos.x + _tmpTan.x, _tmpPos.y + 0.15 + _tmpTan.y, _tmpPos.z + _tmpTan.z);
      carOrb.lookAt(_tmpLook);
      carOrb.rotateY(Math.PI / 2);
    };
  } else if (realm === 'air') {
    bgHex = 0x08162b;
    // Jagged Alpine Mountain Terrain + Cloud Strata + Proximity Flight Ribbon
    const terrainGeo = new THREE.PlaneGeometry(11, 11, 44, 44);
    terrainGeo.rotateX(-Math.PI / 2);
    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const ridge =
        Math.abs(Math.sin(x * 0.55) * Math.cos(z * 0.45)) * 2.1 +
        Math.sin(x * 1.4 + z * 0.9) * 0.35;
      pos.setY(i, ridge - 1.3);
    }
    terrainGeo.computeVertexNormals();
    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.85,
      metalness: 0.08,
      flatShading: true,
    });
    group.add(new THREE.Mesh(terrainGeo, terrainMat));

    // Soaring flight trajectory ribbon + wingsuit glider silhouette
    const flightPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.8, 1.4, -2.5),
      new THREE.Vector3(-1.2, 0.95, -0.4),
      new THREE.Vector3(1.1, 0.82, 0.7),
      new THREE.Vector3(3.8, 0.65, 2.2),
    ]);
    const ribbon = new THREE.Mesh(
      new THREE.TubeGeometry(flightPath, 48, 0.025, 8, false),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
    );
    group.add(ribbon);

    const glider = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.5, 4),
      new THREE.MeshPhysicalMaterial({ color: 0xdb0a40, metalness: 0.3, roughness: 0.3 })
    );
    glider.rotation.x = Math.PI / 2;
    group.add(glider);

    // Instanced Cloud Puffs
    const cloudGeo = new THREE.DodecahedronGeometry(0.35, 1);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.42,
      roughness: 1,
    });
    const clouds = new THREE.InstancedMesh(cloudGeo, cloudMat, 24);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 24; i++) {
      dummy.position.set(
        ((i * 1.7) % 8) - 4,
        0.15 + (i % 3) * 0.25,
        ((i * 2.3) % 8) - 4
      );
      dummy.scale.set(1.8, 0.45, 1.2);
      dummy.updateMatrix();
      clouds.setMatrixAt(i, dummy.matrix);
    }
    clouds.computeBoundingSphere();
    group.add(clouds);

    animateFn = (elapsed) => {
      const t = (elapsed * 0.18) % 1;
      flightPath.getPointAt(t, _tmpPos);
      flightPath.getTangentAt(t, _tmpTan);
      glider.position.copy(_tmpPos);
      _tmpLook.copy(_tmpPos).add(_tmpTan);
      glider.lookAt(_tmpLook);
      glider.rotateX(Math.PI / 2);
    };
  } else if (realm === 'water') {
    bgHex = 0x051525;
    // Animated Ocean Wave Grid + Coastal Limestone Cliff + Diving Platform
    const waterGeo = new THREE.PlaneGeometry(11, 11, 32, 32);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x0369a1,
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.position.y = -0.5;
    group.add(water);

    // Coastal Cliff Tower
    const cliffMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.92,
      flatShading: true,
    });
    const cliff = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6, 1), cliffMat);
    cliff.scale.set(0.95, 1.85, 1.1);
    cliff.position.set(-2.3, 0.3, -0.8);
    group.add(cliff);

    // 27m Diving Platform Cantilever
    const platform = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.08, 0.36),
      new THREE.MeshStandardMaterial({ color: 0xdb0a40, roughness: 0.3 })
    );
    platform.position.set(-1.35, 1.65, -0.7);
    group.add(platform);

    const basePos = Float32Array.from(waterGeo.attributes.position.array);
    animateFn = (elapsed) => {
      const pos = waterGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const bx = basePos[i * 3];
        const bz = basePos[i * 3 + 2];
        const wave =
          Math.sin(bx * 1.1 + elapsed * 2.1) * 0.14 +
          Math.cos(bz * 1.3 + elapsed * 1.6) * 0.1;
        pos.setY(i, wave);
      }
      pos.needsUpdate = true;
      waterGeo.computeVertexNormals();
    };
  } else if (realm === 'winter') {
    bgHex = 0x0a1426;
    // Alpine Snow Face + Instanced Pine Trees
    const snowGeo = new THREE.PlaneGeometry(11, 11, 40, 40);
    snowGeo.rotateX(-Math.PI / 2);
    const pos = snowGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const slope = -z * 0.28 + Math.sin(x * 0.9) * 0.45 + Math.cos(z * 0.7) * 0.3;
      pos.setY(i, slope - 0.5);
    }
    snowGeo.computeVertexNormals();
    const snow = new THREE.Mesh(
      snowGeo,
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.75, metalness: 0.05 })
    );
    group.add(snow);

    // Instanced Alpine Pines (only count actually placed instances)
    const treeGeo = new THREE.ConeGeometry(0.18, 0.75, 6);
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x1e3a2f, roughness: 0.85 });
    const trees = new THREE.InstancedMesh(treeGeo, treeMat, 28);
    const dummy = new THREE.Object3D();
    let placedTrees = 0;
    for (let i = 0; i < 28; i++) {
      const tx = ((i * 2.1) % 8.5) - 4.25;
      const tz = ((i * 1.7) % 8.5) - 4.25;
      if (Math.abs(tx) < 1.1) continue;
      const ty = -tz * 0.28 + Math.sin(tx * 0.9) * 0.45 + Math.cos(tz * 0.7) * 0.3 - 0.15;
      dummy.position.set(tx, ty, tz);
      const s = 0.8 + (i % 4) * 0.2;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      trees.setMatrixAt(placedTrees++, dummy.matrix);
    }
    trees.count = placedTrees;
    trees.instanceMatrix.needsUpdate = true;
    trees.computeBoundingSphere();
    group.add(trees);

    // Freeride red slalom flags
    for (let i = 0; i < 5; i++) {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xdb0a40 : 0x1d4ed8 })
      );
      const pz = -2.6 + i * 1.3;
      const px = i % 2 === 0 ? -0.55 : 0.55;
      const py = -pz * 0.28 + Math.sin(px * 0.9) * 0.45 + Math.cos(pz * 0.7) * 0.3 - 0.25;
      pole.position.set(px, py, pz);
      group.add(pole);
    }
  } else {
    // Action Sports: Architectural Concrete Skate Bowl & Grind Rail
    bgHex = 0x10131a;
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.78,
      metalness: 0.08,
    });
    const copingMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      metalness: 0.85,
      roughness: 0.25,
    });

    const floor = new THREE.Mesh(new THREE.BoxGeometry(8, 0.2, 6), concreteMat);
    floor.position.y = -0.6;
    group.add(floor);

    // Quarter pipes
    for (const side of [-1, 1]) {
      const rampShape = new THREE.Shape();
      rampShape.moveTo(0, 0);
      rampShape.lineTo(1.5, 0);
      rampShape.lineTo(1.5, 1.3);
      rampShape.quadraticCurveTo(0.8, 0.1, 0, 0);
      const rampGeo = new THREE.ExtrudeGeometry(rampShape, { depth: 4.5, bevelEnabled: false });
      rampGeo.center();
      const ramp = new THREE.Mesh(rampGeo, concreteMat);
      ramp.position.set(side * 2.8, 0.1, 0);
      if (side === -1) ramp.rotation.y = Math.PI;
      group.add(ramp);
    }

    // Center funbox + steel grind rail
    const funbox = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.48, 2.2), concreteMat);
    funbox.position.set(0, -0.26, 0);
    group.add(funbox);

    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.6, 12), copingMat);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(0, 0.22, 0);
    group.add(rail);
  }

  return { group, animate: animateFn, bgHex };
}

export const SportsWorldCanvas: React.FC<SportsWorldCanvasProps> = ({ realm, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const realmRef = useRef<SportsRealm3D>(realm);
  realmRef.current = realm;
  const swapRef = useRef<(r: SportsRealm3D) => void>(undefined);

  useEffect(() => {
    swapRef.current?.(realm);
  }, [realm]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, isSoftwareGl, false);
    } catch {
      setWebglFailed(true);
      return;
    }

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = setupStudioEnvironment(scene, renderer);

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 700) / (container.clientHeight || 420),
      0.1,
      60
    );
    camera.position.set(4.5, 3.2, 5.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.5;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI * 0.46;

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.85);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff7ed, 2.0);
    sun.position.set(5, 8, 4);
    scene.add(sun);

    let active = buildRealmScene(realmRef.current);
    scene.background = new THREE.Color(active.bgHex);
    scene.fog = new THREE.FogExp2(active.bgHex, 0.065);
    scene.add(active.group);

    swapRef.current = (nextRealm: SportsRealm3D) => {
      scene.remove(active.group);
      disposeObject3D(active.group);
      active = buildRealmScene(nextRealm);
      scene.background = new THREE.Color(active.bgHex);
      scene.fog = new THREE.FogExp2(active.bgHex, 0.065);
      scene.add(active.group);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 420;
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

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      active.animate(elapsed, dt);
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
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      disposeObject3D(scene);
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-white/10 bg-[#0A1328] p-6 text-slate-300 ${className}`}
      >
        Interactive 3D sports environment preview unavailable in current browser context.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      aria-label={`Interactive 3D ${realm} sports environment`}
    />
  );
};
