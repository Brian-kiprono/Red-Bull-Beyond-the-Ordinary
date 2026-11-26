import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { RedBullProduct } from '../types/brand';
import {
  afterDraw,
  createContactShadowTexture,
  createStudioRenderer,
  detectSoftwareGl,
  disposeObject3D,
  setupStudioEnvironment,
} from './engine';

export type CanLightingPreset = 'studio' | 'trackside' | 'ice';

interface CanShowroomCanvasProps {
  product: RedBullProduct;
  mode: 'hero' | 'showroom';
  scrollProgress?: number;
  scrollProgressRef?: React.RefObject<number>;
  lightingPreset?: CanLightingPreset;
  showCondensation?: boolean;
  explodedLid?: boolean;
  revealSpinTick?: number;
  className?: string;
}

function drawBullEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  accentHex: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Golden sun disc behind charging bulls
  const sunGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, 82);
  sunGrad.addColorStop(0, '#FDE047');
  sunGrad.addColorStop(0.75, '#FACC15');
  sunGrad.addColorStop(1, '#EAB308');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 80, 0, Math.PI * 2);
  ctx.fill();

  // Left and right stylized charging bull silhouettes
  const drawBull = (dir: 1 | -1) => {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.fillStyle = accentHex;
    ctx.beginPath();
    // Muscular body & head silhouette
    ctx.moveTo(-14, 18);
    ctx.quadraticCurveTo(-52, 26, -98, 10);
    ctx.quadraticCurveTo(-116, -2, -132, -14);
    ctx.lineTo(-118, -22);
    ctx.quadraticCurveTo(-102, -18, -86, -24);
    ctx.quadraticCurveTo(-58, -34, -30, -16);
    // Horns & lowered head
    ctx.quadraticCurveTo(-18, -8, -8, -14);
    ctx.quadraticCurveTo(-14, -28, -26, -34);
    ctx.quadraticCurveTo(-6, -30, 0, -10);
    // Foreleg charging
    ctx.lineTo(-8, 4);
    ctx.lineTo(-14, 34);
    ctx.lineTo(-28, 34);
    ctx.lineTo(-22, 16);
    // Hind leg pushing
    ctx.lineTo(-76, 18);
    ctx.lineTo(-98, 42);
    ctx.lineTo(-110, 38);
    ctx.lineTo(-92, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawBull(1);
  drawBull(-1);
  ctx.restore();
}

function createCanLabelTextures(
  product: RedBullProduct,
  maxAniso: number
): { colorMap: THREE.CanvasTexture; roughnessMap: THREE.CanvasTexture } {
  const width = 1024;
  const height = 1024;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const rCanvas = document.createElement('canvas');
  rCanvas.width = 512;
  rCanvas.height = 512;
  const rCtx = rCanvas.getContext('2d')!;

  const { primaryHex, secondaryHex, accentHex, labelTitle, labelSubtitle } = product.palette;

  // Base metallic gradient across cylinder UV
  if (product.family === 'Editions') {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, primaryHex);
    grad.addColorStop(0.5, secondaryHex);
    grad.addColorStop(1, primaryHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle vertical brushed sheen bands
    for (let x = 0; x < width; x += 4) {
      ctx.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(x, 0, 2, height);
    }

    rCtx.fillStyle = '#383838';
    rCtx.fillRect(0, 0, 512, 512);
  } else {
    // Classic Red Bull diagonal quadrant geometry (front & back mirrored)
    ctx.fillStyle = secondaryHex;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = primaryHex;
    // Left half quadrants
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.lineTo(256, 220);
    ctx.lineTo(256, 680);
    ctx.lineTo(0, 580);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(256, 0);
    ctx.lineTo(512, 0);
    ctx.lineTo(512, 330);
    ctx.lineTo(256, 220);
    ctx.closePath();
    ctx.fill();

    // Right half quadrants (back of can)
    ctx.beginPath();
    ctx.moveTo(512, 120);
    ctx.lineTo(768, 220);
    ctx.lineTo(768, 680);
    ctx.lineTo(512, 580);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(768, 0);
    ctx.lineTo(1024, 0);
    ctx.lineTo(1024, 330);
    ctx.lineTo(768, 220);
    ctx.closePath();
    ctx.fill();

    // Roughness map: silver quadrants shinier (darker), printed quadrants slightly satin
    rCtx.fillStyle = '#2A2A2A';
    rCtx.fillRect(0, 0, 512, 512);
    rCtx.fillStyle = '#484848';
    rCtx.fillRect(0, 60, 128, 260);
    rCtx.fillRect(256, 60, 128, 260);
  }

  // Front face branding (centered at x = 256) and Back face (x = 768)
  for (const centerX of [256, 768]) {
    // Top rim band
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fillRect(centerX - 240, 26, 480, 6);

    // Title
    ctx.textAlign = 'center';
    ctx.fillStyle = product.family === 'Editions' ? '#FFFFFF' : accentHex;
    ctx.font = '800 54px "Barlow Condensed", sans-serif';
    ctx.fillText(labelTitle, centerX, 175);

    // Center emblem
    drawBullEmblem(ctx, centerX, 415, 0.85, accentHex);

    // Subtitle
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 32px "DM Sans", sans-serif';
    ctx.fillText(labelSubtitle, centerX, 615);

    // Clean functional spec footer on can
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '500 18px "IBM Plex Mono", monospace';
    ctx.fillText('VITALIZES BODY AND MIND · 250 ML', centerX, 825);
  }

  const colorMap = new THREE.CanvasTexture(canvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAniso;
  colorMap.wrapS = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.anisotropy = maxAniso;
  roughnessMap.wrapS = THREE.RepeatWrapping;

  return { colorMap, roughnessMap };
}

function buildCompositeCanGroup(
  product: RedBullProduct,
  maxAniso: number
): {
  canRoot: THREE.Group;
  bodyMesh: THREE.Mesh;
  lidGroup: THREE.Group;
  dropletsMesh: THREE.InstancedMesh;
} {
  const canRoot = new THREE.Group();

  // Slim 250ml Red Bull proportions: radius ~0.52, total height ~2.65
  // 1. LatheGeometry main body profile (outer shell)
  const bodyPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.32),
    new THREE.Vector2(0.41, -1.32),
    new THREE.Vector2(0.46, -1.27),
    new THREE.Vector2(0.52, -1.16),
    new THREE.Vector2(0.52, 0.96),
    new THREE.Vector2(0.48, 1.12),
    new THREE.Vector2(0.45, 1.21),
    new THREE.Vector2(0.45, 1.24),
  ];
  const bodyGeo = new THREE.LatheGeometry(bodyPoints, 64);
  bodyGeo.computeVertexNormals();

  const { colorMap, roughnessMap } = createCanLabelTextures(product, maxAniso);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: colorMap,
    roughnessMap,
    metalness: product.palette.metalness,
    roughness: product.palette.roughness,
    clearcoat: 0.45,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.35,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  // Rotate so front branding faces +Z
  bodyMesh.rotation.y = -Math.PI / 2;
  canRoot.add(bodyMesh);

  // Shared brushed aluminum material for top lid, chime, and pull tab
  const aluminumMat = new THREE.MeshPhysicalMaterial({
    color: 0xe2e8f0,
    metalness: 0.96,
    roughness: 0.18,
    anisotropy: 0.85,
    envMapIntensity: 1.5,
  });

  // 2. Bottom base chime ring
  const baseRingGeo = new THREE.TorusGeometry(0.42, 0.025, 16, 48);
  const baseRing = new THREE.Mesh(baseRingGeo, aluminumMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -1.31;
  canRoot.add(baseRing);

  // 3. Separate Lid Group (can elevate in Exploded Lid View)
  const lidGroup = new THREE.Group();
  canRoot.add(lidGroup);

  // Top rolled rim
  const topRimGeo = new THREE.TorusGeometry(0.45, 0.026, 18, 56);
  const topRim = new THREE.Mesh(topRimGeo, aluminumMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 1.24;
  lidGroup.add(topRim);

  // Recessed lid deck
  const lidDeckGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.025, 48);
  const lidDeck = new THREE.Mesh(lidDeckGeo, aluminumMat);
  lidDeck.position.y = 1.215;
  lidGroup.add(lidDeck);

  // Scored pour aperture ring
  const scoreRingGeo = new THREE.TorusGeometry(0.14, 0.008, 8, 28);
  const scoreMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.9,
    roughness: 0.25,
  });
  const scoreRing = new THREE.Mesh(scoreRingGeo, scoreMat);
  scoreRing.rotation.x = Math.PI / 2;
  scoreRing.position.set(0, 1.23, 0.16);
  lidGroup.add(scoreRing);

  // 4. Beveled ExtrudeGeometry Pull-Tab Lever + Rivet
  const tabShape = new THREE.Shape();
  tabShape.moveTo(-0.08, -0.22);
  tabShape.lineTo(0.08, -0.22);
  tabShape.quadraticCurveTo(0.11, -0.22, 0.11, -0.17);
  tabShape.lineTo(0.11, 0.16);
  tabShape.quadraticCurveTo(0.11, 0.22, 0, 0.22);
  tabShape.quadraticCurveTo(-0.11, 0.22, -0.11, 0.16);
  tabShape.lineTo(-0.11, -0.17);
  tabShape.quadraticCurveTo(-0.11, -0.22, -0.08, -0.22);

  const hole = new THREE.Path();
  hole.absarc(0, -0.08, 0.055, 0, Math.PI * 2, true);
  tabShape.holes.push(hole);

  const tabGeo = new THREE.ExtrudeGeometry(tabShape, {
    depth: 0.015,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  const tabMat = new THREE.MeshPhysicalMaterial({
    color: product.palette.accentHex,
    metalness: 0.85,
    roughness: 0.22,
    clearcoat: 0.6,
  });
  const pullTab = new THREE.Mesh(tabGeo, tabMat);
  pullTab.rotation.x = Math.PI / 2;
  pullTab.position.set(0, 1.248, -0.06);
  lidGroup.add(pullTab);

  // Center rivet
  const rivetGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.02, 16);
  const rivet = new THREE.Mesh(rivetGeo, aluminumMat);
  rivet.position.set(0, 1.242, 0.01);
  lidGroup.add(rivet);

  // 5. Instanced Condensation Water Droplets (180 glossy beads)
  const dropCount = 180;
  const dropGeo = new THREE.SphereGeometry(0.014, 10, 8);
  const dropMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.05,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.78,
    envMapIntensity: 2.0,
  });
  const dropletsMesh = new THREE.InstancedMesh(dropGeo, dropMat, dropCount);
  const dummy = new THREE.Object3D();
  // Deterministic pseudo-random droplet distribution
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < dropCount; i++) {
    const angle = rand() * Math.PI * 2;
    const y = -1.06 + rand() * 1.94;
    const radius = 0.521;
    dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    dummy.lookAt(Math.cos(angle) * 2, y, Math.sin(angle) * 2);
    const s = 0.55 + rand() * 1.15;
    dummy.scale.set(s, s * 1.35, s * 0.65);
    dummy.updateMatrix();
    dropletsMesh.setMatrixAt(i, dummy.matrix);
  }
  dropletsMesh.instanceMatrix.needsUpdate = true;
  dropletsMesh.computeBoundingSphere();
  canRoot.add(dropletsMesh);

  return { canRoot, bodyMesh, lidGroup, dropletsMesh };
}

export const CanShowroomCanvas: React.FC<CanShowroomCanvasProps> = ({
  product,
  mode,
  scrollProgress = 0,
  scrollProgressRef,
  lightingPreset = 'studio',
  showCondensation = true,
  explodedLid = false,
  revealSpinTick = 0,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Mutable refs so React state updates never recreate the WebGL context
  const propsRef = useRef({
    product,
    mode,
    scrollProgress,
    scrollProgressRef,
    lightingPreset,
    showCondensation,
    explodedLid,
  });
  propsRef.current = {
    product,
    mode,
    scrollProgress,
    scrollProgressRef,
    lightingPreset,
    showCondensation,
    explodedLid,
  };

  const sceneRefs = useRef<{
    rebuildCan?: (p: RedBullProduct, spin?: boolean) => void;
    triggerReveal?: () => void;
    updateLighting?: (preset: CanLightingPreset, accentHex: string) => void;
  }>({});
  const lastProductIdRef = useRef(product.id);

  useEffect(() => {
    if (lastProductIdRef.current !== product.id) {
      lastProductIdRef.current = product.id;
      sceneRefs.current.rebuildCan?.(product, true);
    }
  }, [product]);

  useEffect(() => {
    sceneRefs.current.updateLighting?.(lightingPreset, product.palette.accentHex);
  }, [lightingPreset, product]);

  useEffect(() => {
    if (revealSpinTick > 0) {
      sceneRefs.current.triggerReveal?.();
    }
  }, [revealSpinTick]);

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

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 800) / (container.clientHeight || 600),
      0.1,
      50
    );
    camera.position.set(0, 0.35, 5.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = mode === 'showroom';
    controls.minDistance = 3.1;
    controls.maxDistance = 7.5;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.72;

    // 3-Point Studio Lighting + Rim Accents
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4, 5, 4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const blueRim = new THREE.SpotLight(0x1d4ed8, 18, 18, Math.PI / 4, 0.65, 1.5);
    blueRim.position.set(-4.2, 2.5, -2.8);
    scene.add(blueRim);

    const redRim = new THREE.SpotLight(0xdb0a40, 18, 18, Math.PI / 4, 0.65, 1.5);
    redRim.position.set(4.2, 1.8, -2.8);
    scene.add(redRim);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 4.5, 1.8, 4.2);
      softbox.position.set(-2.8, 0.5, 2.8);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Ground contact shadow disc
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.55;
    scene.add(shadowPlane);

    // Subtle atmospheric energy particles (Instanced/Points)
    const particleCount = isSoftwareGl ? 60 : 160;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      pPositions[i * 3] = Math.cos(theta) * r;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      pPositions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.028,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const pivotGroup = new THREE.Group();
    scene.add(pivotGroup);

    let currentCan = buildCompositeCanGroup(propsRef.current.product, maxAniso);
    pivotGroup.add(currentCan.canRoot);

    let revealVelocity = 0;
    let pointerX = 0;
    let pointerY = 0;
    let userDragging = false;

    const onControlsStart = () => {
      userDragging = true;
    };
    const onControlsEnd = () => {
      userDragging = false;
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    sceneRefs.current.rebuildCan = (nextProduct: RedBullProduct, spin = true) => {
      pivotGroup.remove(currentCan.canRoot);
      disposeObject3D(currentCan.canRoot);
      currentCan = buildCompositeCanGroup(nextProduct, maxAniso);
      pivotGroup.add(currentCan.canRoot);
      if (spin) {
        revealVelocity = 8.5;
      }
    };

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!disposed) {
          sceneRefs.current.rebuildCan?.(propsRef.current.product, false);
        }
      });
    }

    sceneRefs.current.triggerReveal = () => {
      revealVelocity = 11.0;
    };

    sceneRefs.current.updateLighting = (preset: CanLightingPreset, accentHex: string) => {
      if (preset === 'studio') {
        keyLight.color.setHex(0xfff7ed);
        keyLight.intensity = 2.2;
        blueRim.color.setHex(0x1d4ed8);
        blueRim.intensity = 18;
        redRim.color.set(accentHex);
        redRim.intensity = 18;
      } else if (preset === 'trackside') {
        keyLight.color.setHex(0xfef08a);
        keyLight.intensity = 2.5;
        blueRim.color.setHex(0x0284c7);
        blueRim.intensity = 24;
        redRim.color.setHex(0xe11d48);
        redRim.intensity = 24;
      } else {
        keyLight.color.setHex(0xe0f2fe);
        keyLight.intensity = 2.1;
        blueRim.color.setHex(0x38bdf8);
        blueRim.intensity = 26;
        redRim.color.setHex(0x818cf8);
        redRim.intensity = 14;
      }
    };

    sceneRefs.current.updateLighting(
      propsRef.current.lightingPreset || 'studio',
      propsRef.current.product.palette.accentHex
    );

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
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
      const elapsed = clock.getElapsedTime();
      const {
        mode: curMode,
        scrollProgress: sp,
        scrollProgressRef: spRef,
        showCondensation: cond,
        explodedLid: exp,
      } = propsRef.current;

      // Smooth lid explosion
      const targetLidY = exp ? 0.45 : 0;
      currentCan.lidGroup.position.y = THREE.MathUtils.damp(
        currentCan.lidGroup.position.y,
        targetLidY,
        7,
        dt
      );
      currentCan.dropletsMesh.visible = Boolean(cond);

      // Reveal spin impulse decay
      if (revealVelocity > 0.01) {
        pivotGroup.rotation.y += revealVelocity * dt;
        revealVelocity = THREE.MathUtils.damp(revealVelocity, 0, 3.5, dt);
      } else if (!userDragging && !prefersReducedMotion) {
        pivotGroup.rotation.y += dt * (curMode === 'hero' ? 0.32 : 0.25);
      }

      // Hero scroll choreography & mouse tilt (never fight OrbitControls camera.position)
      if (curMode === 'hero') {
        const rawProgress = spRef ? spRef.current ?? 0 : sp || 0;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        const targetTiltX = pointerY * 0.14 - clamped * 0.22;
        const targetTiltZ = -pointerX * 0.14 + clamped * 0.18;
        pivotGroup.rotation.x = THREE.MathUtils.damp(pivotGroup.rotation.x, targetTiltX, 5, dt);
        pivotGroup.rotation.z = THREE.MathUtils.damp(pivotGroup.rotation.z, targetTiltZ, 5, dt);
        pivotGroup.position.y =
          (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.06) - clamped * 0.18;
        pivotGroup.position.z = THREE.MathUtils.damp(pivotGroup.position.z, clamped * 0.65, 4, dt);
      } else {
        pivotGroup.rotation.x = THREE.MathUtils.damp(pivotGroup.rotation.x, pointerY * 0.06, 5, dt);
        pivotGroup.rotation.z = THREE.MathUtils.damp(pivotGroup.rotation.z, -pointerX * 0.06, 5, dt);
        pivotGroup.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.2) * 0.04;
        pivotGroup.position.z = 0;
      }

      if (!prefersReducedMotion) {
        particles.rotation.y = elapsed * 0.06;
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
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      disposeObject3D(scene);
      envTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, [mode]);

  if (webglFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0A1328] p-8 text-center ${className}`}
      >
        <div
          className="mb-4 h-44 w-16 rounded-xl shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${product.palette.primaryHex} 45%, ${product.palette.secondaryHex} 100%)`,
          }}
        />
        <p className="font-display text-2xl font-bold uppercase tracking-wide text-white">
          {product.name}
        </p>
        <p className="mt-1 text-sm text-slate-400">{product.tagline}</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none touch-pan-y ${className}`}
      aria-label={`Interactive 3D model of ${product.name}`}
    />
  );
};
