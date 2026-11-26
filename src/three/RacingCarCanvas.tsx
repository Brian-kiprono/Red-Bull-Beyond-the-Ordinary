import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  afterDraw,
  createContactShadowTexture,
  createStudioRenderer,
  detectSoftwareGl,
  disposeObject3D,
  setupStudioEnvironment,
} from './engine';

export type TireCompound = 'soft' | 'medium' | 'hard';
export type CarCameraPreset = 'hero' | 'front-wing' | 'sidepod' | 'halo' | 'rear';

interface RacingCarCanvasProps {
  tireCompound: TireCompound;
  cameraPreset: CarCameraPreset;
  spinWheels: boolean;
  showAeroFlow: boolean;
  className?: string;
}

const CAMERA_TARGETS: Record<
  CarCameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { pos: [4.8, 1.85, 5.2], target: [0, 0.45, 0] },
  'front-wing': { pos: [1.6, 0.85, 3.8], target: [0, 0.25, 1.9] },
  sidepod: { pos: [3.6, 1.15, 0.4], target: [0, 0.45, -0.1] },
  halo: { pos: [1.35, 1.65, 1.2], target: [0, 0.65, 0.15] },
  rear: { pos: [-2.4, 1.25, -4.4], target: [0, 0.45, -1.6] },
};

function createCarbonFiberTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) {
    for (let x = 0; x < 128; x += 8) {
      ctx.fillStyle = (x + y) % 16 === 0 ? '#1e293b' : '#090d16';
      ctx.fillRect(x, y, 4, 4);
      ctx.fillStyle = (x + y) % 16 === 0 ? '#090d16' : '#172033';
      ctx.fillRect(x + 4, y + 4, 4, 4);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.anisotropy = maxAniso;
  return tex;
}

function createTireSidewallTexture(compound: TireCompound, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#111419';
  ctx.fillRect(0, 0, 256, 256);

  const ringColor =
    compound === 'soft' ? '#EF4444' : compound === 'medium' ? '#FACC15' : '#F8FAFC';

  ctx.strokeStyle = ringColor;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0.2, Math.PI * 0.85);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(128, 128, 92, Math.PI + 0.2, Math.PI * 1.85);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function buildFormulaCarGroup(
  maxAniso: number,
  compound: TireCompound
): {
  carGroup: THREE.Group;
  wheels: THREE.Group[];
  tireSidewallMats: THREE.MeshStandardMaterial[];
  aeroGroup: THREE.Group;
} {
  const carGroup = new THREE.Group();
  const wheels: THREE.Group[] = [];
  const tireSidewallMats: THREE.MeshStandardMaterial[] = [];

  const carbonTex = createCarbonFiberTexture(maxAniso);

  const matteNavyLivery = new THREE.MeshPhysicalMaterial({
    color: 0x0b1636,
    metalness: 0.45,
    roughness: 0.36,
    clearcoat: 0.28,
    clearcoatRoughness: 0.35,
  });

  const racingRedMat = new THREE.MeshPhysicalMaterial({
    color: 0xdb0a40,
    metalness: 0.35,
    roughness: 0.22,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1,
  });

  const sunGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xfacc15,
    metalness: 0.3,
    roughness: 0.24,
    clearcoat: 0.75,
  });

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughnessMap: carbonTex,
    metalness: 0.28,
    roughness: 0.48,
  });

  const titaniumMat = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    metalness: 0.92,
    roughness: 0.2,
    anisotropy: 0.7,
  });

  // 1. Ground-Effect Floor & Venturi Plank
  const floorGeo = new THREE.BoxGeometry(1.78, 0.045, 4.4);
  const floor = new THREE.Mesh(floorGeo, carbonMat);
  floor.position.set(0, 0.1, -0.15);
  floor.castShadow = true;
  floor.receiveShadow = true;
  carGroup.add(floor);

  // Floor edge aero wings
  for (const side of [-1, 1]) {
    const bargeGeo = new THREE.BoxGeometry(0.04, 0.14, 2.2);
    const barge = new THREE.Mesh(bargeGeo, carbonMat);
    barge.position.set(side * 0.89, 0.16, -0.2);
    carGroup.add(barge);
  }

  // 2. Sculpted Monocoque Chassis & Nose Cone (+Z is forward)
  const monocoqueShape = new THREE.Shape();
  monocoqueShape.moveTo(-2.1, 0.14);
  monocoqueShape.lineTo(0.8, 0.14);
  monocoqueShape.lineTo(2.45, 0.2);
  monocoqueShape.lineTo(2.55, 0.27);
  monocoqueShape.lineTo(1.2, 0.48);
  monocoqueShape.lineTo(0.45, 0.56);
  monocoqueShape.lineTo(-0.35, 0.56);
  monocoqueShape.lineTo(-0.9, 0.86);
  monocoqueShape.lineTo(-1.95, 0.72);
  monocoqueShape.lineTo(-2.15, 0.32);
  monocoqueShape.closePath();

  const monocoqueGeo = new THREE.ExtrudeGeometry(monocoqueShape, {
    depth: 0.52,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  monocoqueGeo.center();
  const monocoque = new THREE.Mesh(monocoqueGeo, matteNavyLivery);
  monocoque.rotation.y = -Math.PI / 2;
  monocoque.position.set(0, 0.46, 0.15);
  monocoque.castShadow = true;
  carGroup.add(monocoque);

  // Nose Sun-Gold Tip Accent
  const noseTipGeo = new THREE.BoxGeometry(0.28, 0.1, 0.55);
  const noseTip = new THREE.Mesh(noseTipGeo, sunGoldMat);
  noseTip.position.set(0, 0.27, 2.28);
  noseTip.rotation.x = 0.11;
  carGroup.add(noseTip);

  // 3. Undercut Sidepods (Left & Right)
  for (const side of [-1, 1]) {
    const podGeo = new THREE.BoxGeometry(0.48, 0.34, 1.85);
    const pod = new THREE.Mesh(podGeo, matteNavyLivery);
    pod.position.set(side * 0.54, 0.34, -0.35);
    pod.castShadow = true;
    carGroup.add(pod);

    // Sidepod Red Accent Stripe
    const stripeGeo = new THREE.BoxGeometry(0.5, 0.06, 1.45);
    const stripe = new THREE.Mesh(stripeGeo, racingRedMat);
    stripe.position.set(side * 0.54, 0.44, -0.32);
    carGroup.add(stripe);

    // Cooling intake recess
    const intakeGeo = new THREE.BoxGeometry(0.38, 0.2, 0.08);
    const intake = new THREE.Mesh(intakeGeo, carbonMat);
    intake.position.set(side * 0.54, 0.38, 0.56);
    carGroup.add(intake);
  }

  // 4. Overhead Airbox Roll Hoop + Shark Fin
  const airboxGeo = new THREE.BoxGeometry(0.28, 0.26, 0.85);
  const airbox = new THREE.Mesh(airboxGeo, sunGoldMat);
  airbox.position.set(0, 0.86, -0.45);
  carGroup.add(airbox);

  const finGeo = new THREE.BoxGeometry(0.03, 0.3, 1.2);
  const fin = new THREE.Mesh(finGeo, racingRedMat);
  fin.position.set(0, 0.78, -1.25);
  carGroup.add(fin);

  // 5. Titanium Cockpit Halo (TubeGeometry) + Helmet
  const haloCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.24, 0.58, -0.25),
    new THREE.Vector3(-0.22, 0.72, 0.15),
    new THREE.Vector3(0, 0.73, 0.42),
    new THREE.Vector3(0.22, 0.72, 0.15),
    new THREE.Vector3(0.24, 0.58, -0.25),
  ]);
  const haloGeo = new THREE.TubeGeometry(haloCurve, 28, 0.028, 10, false);
  const halo = new THREE.Mesh(haloGeo, carbonMat);
  carGroup.add(halo);

  const pillarGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.24, 10);
  const pillar = new THREE.Mesh(pillarGeo, carbonMat);
  pillar.position.set(0, 0.62, 0.44);
  pillar.rotation.x = 0.45;
  carGroup.add(pillar);

  // Driver Helmet inside cockpit
  const helmetGeo = new THREE.SphereGeometry(0.145, 20, 16);
  const helmetMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    metalness: 0.2,
    roughness: 0.15,
    clearcoat: 1.0,
  });
  const helmet = new THREE.Mesh(helmetGeo, helmetMat);
  helmet.position.set(0, 0.58, 0.02);
  carGroup.add(helmet);

  const visorGeo = new THREE.CylinderGeometry(0.148, 0.148, 0.06, 18, 1, true, -0.8, 1.6);
  const visorMat = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    metalness: 0.9,
    roughness: 0.05,
  });
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.position.set(0, 0.59, 0.03);
  carGroup.add(visor);

  // 6. Multi-Element Swept Front Wing + Endplates
  const frontWingGroup = new THREE.Group();
  frontWingGroup.position.set(0, 0.14, 2.48);
  const fwMain = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.03, 0.42), carbonMat);
  frontWingGroup.add(fwMain);

  const fwFlap = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.025, 0.22), racingRedMat);
  fwFlap.position.set(0, 0.055, -0.09);
  fwFlap.rotation.x = -0.22;
  frontWingGroup.add(fwFlap);

  for (const side of [-1, 1]) {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.52), matteNavyLivery);
    endplate.position.set(side * 0.97, 0.09, -0.02);
    frontWingGroup.add(endplate);
  }
  carGroup.add(frontWingGroup);

  // 7. Multi-Element Rear Wing + DRS Flap + Endplates + Rain Light
  const rearWingGroup = new THREE.Group();
  rearWingGroup.position.set(0, 0.86, -2.18);

  const rwMain = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.035, 0.34), carbonMat);
  rwMain.rotation.x = -0.18;
  rearWingGroup.add(rwMain);

  const rwDrs = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.028, 0.2), racingRedMat);
  rwDrs.position.set(0, 0.14, -0.1);
  rwDrs.rotation.x = -0.36;
  rearWingGroup.add(rwDrs);

  for (const side of [-1, 1]) {
    const rEnd = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.48, 0.48), matteNavyLivery);
    rEnd.position.set(side * 0.54, -0.05, -0.04);
    rearWingGroup.add(rEnd);
  }

  // Swan-neck support pylon
  const rwPylon = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.18), carbonMat);
  rwPylon.position.set(0, -0.26, 0.04);
  rearWingGroup.add(rwPylon);
  carGroup.add(rearWingGroup);

  // Rear Rain Light & Titanium Exhaust
  const rainLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.09, 0.04),
    new THREE.MeshStandardMaterial({
      color: 0xff1e42,
      emissive: 0xff1e42,
      emissiveIntensity: 2.2,
    })
  );
  rainLight.position.set(0, 0.24, -2.35);
  carGroup.add(rainLight);

  const exhaust = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.065, 0.24, 16),
    titaniumMat
  );
  exhaust.rotation.x = Math.PI / 2;
  exhaust.position.set(0, 0.42, -2.25);
  carGroup.add(exhaust);

  // 8. Four Wheels (Pirelli Slicks) + Suspension Pushrods
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x131720,
    roughness: 0.78,
    metalness: 0.05,
  });

  const sidewallTex = createTireSidewallTexture(compound, maxAniso);
  const wheelPositions: { x: number; z: number; width: number; radius: number }[] = [
    { x: 0.84, z: 1.62, width: 0.34, radius: 0.35 },
    { x: -0.84, z: 1.62, width: 0.34, radius: 0.35 },
    { x: 0.86, z: -1.65, width: 0.42, radius: 0.37 },
    { x: -0.86, z: -1.65, width: 0.42, radius: 0.37 },
  ];

  for (const wp of wheelPositions) {
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(wp.x, wp.radius, wp.z);

    // Main rubber tread
    const treadGeo = new THREE.CylinderGeometry(wp.radius, wp.radius, wp.width, 32);
    treadGeo.rotateZ(Math.PI / 2);
    const tread = new THREE.Mesh(treadGeo, tireMat);
    tread.castShadow = true;
    wheelGroup.add(tread);

    // Sidewall stripe disc (outer face)
    const sideMat = new THREE.MeshStandardMaterial({
      map: sidewallTex,
      roughness: 0.55,
      metalness: 0.1,
    });
    tireSidewallMats.push(sideMat);

    const discGeo = new THREE.CircleGeometry(wp.radius * 0.96, 32);
    const outerDisc = new THREE.Mesh(discGeo, sideMat);
    outerDisc.rotation.y = wp.x > 0 ? Math.PI / 2 : -Math.PI / 2;
    outerDisc.position.x = (wp.x > 0 ? 1 : -1) * (wp.width / 2 + 0.002);
    wheelGroup.add(outerDisc);

    // Wheel rim cover
    const rimGeo = new THREE.CylinderGeometry(wp.radius * 0.55, wp.radius * 0.55, wp.width + 0.01, 20);
    rimGeo.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, carbonMat);
    wheelGroup.add(rim);

    // Suspension wishbone arms connecting wheel hub to chassis
    const armLen = Math.abs(wp.x) - 0.22;
    const armGeo = new THREE.BoxGeometry(armLen, 0.025, 0.055);
    const upperArm = new THREE.Mesh(armGeo, carbonMat);
    upperArm.position.set(wp.x * 0.5, wp.radius + 0.09, wp.z);
    carGroup.add(upperArm);

    const lowerArm = new THREE.Mesh(armGeo, carbonMat);
    lowerArm.position.set(wp.x * 0.5, wp.radius - 0.08, wp.z + 0.06);
    carGroup.add(lowerArm);

    carGroup.add(wheelGroup);
    wheels.push(wheelGroup);
  }

  // 9. Wind-Tunnel Airflow Streamlines (TubeGeometry curves)
  const aeroGroup = new THREE.Group();
  const aeroMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.45,
  });
  for (const offsetX of [-0.65, -0.25, 0.25, 0.65]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(offsetX, 0.22, 3.2),
      new THREE.Vector3(offsetX * 0.85, 0.44, 1.4),
      new THREE.Vector3(offsetX * 0.9, 0.85, 0.1),
      new THREE.Vector3(offsetX * 0.72, 1.02, -1.6),
      new THREE.Vector3(offsetX * 0.68, 1.15, -3.1),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.011, 6, false), aeroMat);
    aeroGroup.add(tube);
  }
  carGroup.add(aeroGroup);

  return { carGroup, wheels, tireSidewallMats, aeroGroup };
}

export const RacingCarCanvas: React.FC<RacingCarCanvasProps> = ({
  tireCompound,
  cameraPreset,
  spinWheels,
  showAeroFlow,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stateRef = useRef({ tireCompound, cameraPreset, spinWheels, showAeroFlow });
  stateRef.current = { tireCompound, cameraPreset, spinWheels, showAeroFlow };

  const controlsApi = useRef<{
    applyTire?: (c: TireCompound) => void;
    applyPreset?: (p: CarCameraPreset) => void;
  }>({});

  useEffect(() => {
    controlsApi.current.applyTire?.(tireCompound);
  }, [tireCompound]);

  useEffect(() => {
    controlsApi.current.applyPreset?.(cameraPreset);
  }, [cameraPreset]);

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
    scene.background = new THREE.Color(0x050914);
    scene.fog = new THREE.FogExp2(0x050914, 0.045);

    const envTex = setupStudioEnvironment(scene, renderer);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 900) / (container.clientHeight || 550),
      0.1,
      80
    );
    camera.position.set(...CAMERA_TARGETS.hero.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.4;
    controls.maxDistance = 11.5;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(...CAMERA_TARGETS.hero.target);

    // Pit-Garage Studio Lighting
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.7);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfffbeb, 2.3);
    key.position.set(5, 8, 5);
    if (!isSoftwareGl) {
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -4;
      key.shadow.camera.right = 4;
      key.shadow.camera.top = 4;
      key.shadow.camera.bottom = -4;
      key.shadow.bias = -0.0005;
      key.shadow.normalBias = 0.02;
    }
    scene.add(key);

    const redRim = new THREE.SpotLight(0xdb0a40, 26, 20, Math.PI / 4, 0.55, 1.5);
    redRim.position.set(-4.5, 3.2, -3.5);
    scene.add(redRim);

    const blueRim = new THREE.SpotLight(0x1d4ed8, 22, 20, Math.PI / 4, 0.55, 1.5);
    blueRim.position.set(4.5, 3.0, -3.5);
    scene.add(blueRim);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const overheadStrip = new THREE.RectAreaLight(0xffffff, 5.5, 2.2, 6.0);
      overheadStrip.position.set(0, 4.2, 0);
      overheadStrip.lookAt(0, 0, 0);
      scene.add(overheadStrip);
    }

    // Polished Asphalt Pit Floor + Grid Lines
    const floorGeo = new THREE.CircleGeometry(18, 64);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0a1020,
      roughness: 0.42,
      metalness: 0.35,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const grid = new THREE.GridHelper(18, 24, 0x1e293b, 0x111827);
    grid.position.y = 0.005;
    scene.add(grid);

    const shadowTex = createContactShadowTexture();
    const carShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 6.0),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    carShadow.rotation.x = -Math.PI / 2;
    carShadow.position.y = 0.01;
    scene.add(carShadow);

    const { carGroup, wheels, tireSidewallMats, aeroGroup } = buildFormulaCarGroup(
      maxAniso,
      stateRef.current.tireCompound
    );
    scene.add(carGroup);

    let activeTransition = false;
    const desiredCamPos = new THREE.Vector3(...CAMERA_TARGETS.hero.pos);
    const desiredTarget = new THREE.Vector3(...CAMERA_TARGETS.hero.target);

    controlsApi.current.applyTire = (compound: TireCompound) => {
      const nextTex = createTireSidewallTexture(compound, maxAniso);
      const prevTex = tireSidewallMats[0]?.map;
      for (const m of tireSidewallMats) {
        m.map = nextTex;
        m.needsUpdate = true;
      }
      prevTex?.dispose();
    };

    controlsApi.current.applyPreset = (preset: CarCameraPreset) => {
      const cfg = CAMERA_TARGETS[preset];
      desiredCamPos.set(...cfg.pos);
      desiredTarget.set(...cfg.target);
      activeTransition = true;
    };

    const onControlStart = () => {
      activeTransition = false;
    };
    controls.addEventListener('start', onControlStart);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 550;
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
      const { spinWheels: sw, showAeroFlow: af } = stateRef.current;

      aeroGroup.visible = af;

      if (sw) {
        for (const w of wheels) {
          w.rotation.x += dt * 11.5;
        }
      }

      if (activeTransition) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamPos.x, 5.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamPos.y, 5.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamPos.z, 5.5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.x, 5.5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.y, 5.5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.z, 5.5, dt);

        if (camera.position.distanceTo(desiredCamPos) < 0.03) {
          activeTransition = false;
        }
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
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      disposeObject3D(scene);
      envTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070D1D] ${className}`}
      >
        <img
          src="/src/assets/images/motorsports_racing_track_1795710490485.jpg"
          alt="Red Bull Racing trackside presentation"
          className="h-full w-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      aria-label="Interactive 3D Red Bull Racing open-wheel car"
    />
  );
};
