/**
 * Scène 3D CONCEPTUELLE du dispositif HBT (Three.js).
 * =====================================================
 * Modèle EXTÉRIEUR simplifié, construit à partir de primitives : module porté,
 * panneau solaire, sangle thoracique. Aucune électronique interne, aucune cote,
 * aucune référence de composant : ce n'est PAS une reproduction du prototype testé.
 * Si un modèle GLB extérieur approuvé est fourni, il pourra remplacer buildDevice().
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type ViewMode = 'product' | 'animal';
export type HotspotId = 'device' | 'physio' | 'environment' | 'solar' | 'connectivity' | 'comfort';

export interface ScreenHotspot {
  id: HotspotId;
  x: number;
  y: number;
  visible: boolean;
}

export interface ViewerApi {
  setMode: (m: ViewMode) => void;
  setAutoRotate: (on: boolean) => void;
  reset: () => void;
  zoom: (factor: number) => void;
  rotate: (azimuthDelta: number, polarDelta?: number) => void;
  setActive: (on: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

const NAVY = new Color('#0b253c');
const EMERALD = new Color('#12b886');
const GOLD = new Color('#f4b942');

function solarTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0e2c47';
  g.fillRect(0, 0, 256, 160);
  const cols = 6;
  const rows = 4;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const x = 8 + i * 40.5;
      const y = 8 + j * 37;
      const grad = g.createLinearGradient(x, y, x + 36, y + 33);
      grad.addColorStop(0, '#1c4f80');
      grad.addColorStop(1, '#123452');
      g.fillStyle = grad;
      g.fillRect(x, y, 36, 33);
      g.strokeStyle = 'rgba(255,255,255,0.18)';
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(x + 18, y);
      g.lineTo(x + 18, y + 33);
      g.stroke();
    }
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/** Dispositif conceptuel : module + panneau solaire + sangle. Hauteur ≈ 1 unité. */
function buildDevice() {
  const device = new Group();
  const shell = new MeshStandardMaterial({ color: new Color('#e9eef2'), roughness: 0.42, metalness: 0.05 });
  const shellDark = new MeshStandardMaterial({ color: NAVY, roughness: 0.55, metalness: 0.1 });
  const frame = new MeshStandardMaterial({ color: GOLD, roughness: 0.35, metalness: 0.55 });
  const led = new MeshStandardMaterial({ color: EMERALD, emissive: EMERALD, emissiveIntensity: 0.9, roughness: 0.3 });
  const strapMat = new MeshStandardMaterial({ color: new Color('#2b3a48'), roughness: 0.9, metalness: 0 });
  const padMat = new MeshStandardMaterial({ color: EMERALD, roughness: 0.6 });

  // Boîtier
  const body = new Mesh(new RoundedBoxGeometry(1.6, 0.5, 1.0, 6, 0.16), shell);
  body.castShadow = true;
  device.add(body);
  const base = new Mesh(new RoundedBoxGeometry(1.66, 0.14, 1.06, 4, 0.06), shellDark);
  base.position.y = -0.23;
  base.castShadow = true;
  device.add(base);

  // Panneau solaire
  const panelFrame = new Mesh(new BoxGeometry(1.42, 0.05, 0.86), frame);
  panelFrame.position.y = 0.275;
  panelFrame.castShadow = true;
  device.add(panelFrame);
  const panel = new Mesh(
    new PlaneGeometry(1.34, 0.78),
    new MeshStandardMaterial({ map: solarTexture(), roughness: 0.18, metalness: 0.4 }),
  );
  panel.rotation.x = -Math.PI / 2;
  panel.position.y = 0.302;
  device.add(panel);

  // Bande lumineuse (état / connectivité)
  const ledBar = new Mesh(new BoxGeometry(0.5, 0.05, 0.02), led);
  ledBar.position.set(0, -0.02, 0.505);
  device.add(ledBar);

  // Évent « capteur d'ambiance » (purement figuratif)
  for (let i = 0; i < 4; i++) {
    const slot = new Mesh(new BoxGeometry(0.02, 0.18, 0.05), shellDark);
    slot.position.set(0.81, 0.0, -0.24 + i * 0.16);
    device.add(slot);
  }

  // Sangle thoracique (arc sous le module)
  const R = 1.25;
  const arc = Math.PI * 1.1;
  const strap = new Mesh(new TorusGeometry(R, 0.05, 10, 72, arc), strapMat);
  strap.scale.z = 5;
  strap.rotation.z = Math.PI / 2 - arc / 2;
  strap.position.y = -0.3 - R;
  strap.castShadow = true;
  device.add(strap);

  // Coussinet de contact conceptuel
  const pad = new Mesh(new CylinderGeometry(0.16, 0.16, 0.05, 32), padMat);
  pad.position.set(0, -0.33, 0);
  device.add(pad);

  device.position.y = 0.35;

  const hotspots: Record<HotspotId, Vector3> = {
    device: new Vector3(-0.55, 0.05, 0.52),
    solar: new Vector3(0.35, 0.33, 0.15),
    physio: new Vector3(0, -0.36, 0.2),
    environment: new Vector3(0.83, 0.0, 0),
    connectivity: new Vector3(0.2, -0.02, 0.53),
    comfort: new Vector3(-1.25, -1.55, 0.2),
  };
  return { device, hotspots };
}

/** Silhouette bovine stylisée (primitives), clairement conceptuelle. */
function buildCow() {
  const cow = new Group();
  const hide = new MeshStandardMaterial({ color: new Color('#d7dee5'), roughness: 0.85 });
  const dark = new MeshStandardMaterial({ color: new Color('#9aa7b4'), roughness: 0.85 });
  const torso = new Mesh(new CapsuleGeometry(1.05, 2.6, 8, 24), hide);
  torso.rotation.z = Math.PI / 2;
  torso.position.y = 2.2;
  cow.add(torso);
  const neck = new Mesh(new CapsuleGeometry(0.5, 0.8, 6, 16), hide);
  neck.position.set(2.15, 2.7, 0);
  neck.rotation.z = -0.85;
  cow.add(neck);
  const head = new Mesh(new CapsuleGeometry(0.34, 0.75, 6, 16), hide);
  head.position.set(2.9, 2.85, 0);
  head.rotation.z = -2.1;
  cow.add(head);
  const muzzle = new Mesh(new SphereGeometry(0.3, 16, 12), dark);
  muzzle.scale.set(1, 0.85, 1.1);
  muzzle.position.set(3.45, 2.5, 0);
  cow.add(muzzle);
  [0.36, -0.36].forEach((z) => {
    const ear = new Mesh(new SphereGeometry(0.2, 12, 8), dark);
    ear.scale.set(0.5, 0.35, 1.2);
    ear.position.set(2.75, 3.15, z);
    cow.add(ear);
  });
  const tail = new Mesh(new CylinderGeometry(0.05, 0.04, 1.4, 8), dark);
  tail.position.set(-2.35, 1.75, 0);
  tail.rotation.z = -0.15;
  cow.add(tail);
  [
    [1.3, 0.55],
    [1.3, -0.55],
    [-1.4, 0.55],
    [-1.4, -0.55],
  ].forEach(([x, z]) => {
    const leg = new Mesh(new CylinderGeometry(0.17, 0.14, 1.6, 12), hide);
    leg.position.set(x, 0.8, z);
    leg.castShadow = true;
    cow.add(leg);
  });
  torso.castShadow = true;
  return cow;
}

export function createViewer(
  canvas: HTMLCanvasElement,
  container: HTMLElement,
  opts: { reducedMotion: boolean; onHotspots: (h: ScreenHotspot[]) => void },
): ViewerApi {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 100);

  scene.add(new HemisphereLight('#ffffff', '#cfdbe3', 1.15));
  const key = new DirectionalLight('#fff4dd', 2.2);
  key.position.set(4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.radius = 6;
  scene.add(key);
  const rim = new DirectionalLight('#9ff5d4', 0.8);
  rim.position.set(-5, 3, -4);
  scene.add(rim);

  const ground = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.16 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const { device, hotspots } = buildDevice();
  const cow = buildCow();
  const productRoot = new Group();
  productRoot.add(device);
  productRoot.position.y = 2.5;
  scene.add(productRoot);
  scene.add(cow);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.autoRotateSpeed = 1.1;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minPolarAngle = Math.PI * 0.12;

  let mode: ViewMode = 'product';
  let autoRotate = !opts.reducedMotion;
  let active = true;
  let raf = 0;
  let disposed = false;
  const VIEW = {
    product: { pos: new Vector3(3.3, 3.6, 4.3), target: new Vector3(0, 2.15, 0), min: 2.8, max: 9 },
    animal: { pos: new Vector3(7.5, 4.6, 8.5), target: new Vector3(0.6, 2.0, 0), min: 6, max: 18 },
  };

  function applyMode() {
    const animal = mode === 'animal';
    cow.visible = animal;
    if (animal) {
      // Dispositif posé sur le thorax, derrière les antérieurs (configuration conceptuelle)
      productRoot.position.set(1.0, 3.32, 0);
      productRoot.scale.setScalar(0.62);
      productRoot.rotation.set(0, Math.PI / 2, 0);
      device.children.forEach((c) => {
        if ((c as Mesh).geometry instanceof TorusGeometry) c.visible = false;
      });
    } else {
      productRoot.position.set(0, 2.5, 0);
      productRoot.scale.setScalar(1);
      productRoot.rotation.set(0, 0, 0);
      device.children.forEach((c) => (c.visible = true));
    }
    ground.position.y = animal ? 0 : 0.15;
    reset();
  }

  // Sangle complète autour du thorax en vue animal
  const girth = new Mesh(new TorusGeometry(1.1, 0.06, 10, 72), new MeshStandardMaterial({ color: '#2b3a48', roughness: 0.9 }));
  girth.scale.z = 4;
  girth.rotation.y = Math.PI / 2;
  girth.position.set(1.0, 2.2, 0);
  cow.add(girth);

  function reset() {
    const v = VIEW[mode];
    camera.position.copy(v.pos);
    controls.target.copy(v.target);
    controls.minDistance = v.min;
    controls.maxDistance = v.max;
    controls.update();
  }

  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const tmp = new Vector3();
  function projectHotspots() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    const camDir = new Vector3();
    camera.getWorldDirection(camDir);
    const out: ScreenHotspot[] = (Object.keys(hotspots) as HotspotId[])
      .filter((id) => !(mode === 'animal' && id === 'comfort'))
      .map((id) => {
        tmp.copy(hotspots[id]);
        device.localToWorld(tmp);
        const toPoint = tmp.clone().sub(camera.position);
        const inFront = toPoint.dot(camDir) > 0;
        tmp.project(camera);
        return { id, x: ((tmp.x + 1) / 2) * w, y: ((1 - tmp.y) / 2) * h, visible: inFront && Math.abs(tmp.x) < 1 && Math.abs(tmp.y) < 1 };
      });
    if (mode === 'animal') {
      const c = new Vector3(1.0, 1.1, 1.15);
      cow.localToWorld(c);
      c.project(camera);
      out.push({ id: 'comfort', x: ((c.x + 1) / 2) * w, y: ((1 - c.y) / 2) * h, visible: true });
    }
    opts.onHotspots(out);
  }

  let frame = 0;
  function loop() {
    raf = requestAnimationFrame(loop);
    if (!active) return;
    controls.autoRotate = autoRotate;
    controls.update();
    renderer.render(scene, camera);
    if (frame++ % 2 === 0) projectHotspots();
  }

  resize();
  applyMode();
  loop();

  return {
    setMode(m) {
      mode = m;
      applyMode();
    },
    setAutoRotate(on) {
      autoRotate = on;
    },
    reset,
    zoom(factor) {
      const dir = camera.position.clone().sub(controls.target);
      const len = Math.min(controls.maxDistance, Math.max(controls.minDistance, dir.length() * factor));
      camera.position.copy(controls.target).add(dir.setLength(len));
    },
    rotate(az, pol = 0) {
      const offset = camera.position.clone().sub(controls.target);
      offset.applyAxisAngle(new Vector3(0, 1, 0), az);
      if (pol) {
        const axis = new Vector3().crossVectors(new Vector3(0, 1, 0), offset).normalize();
        const next = offset.clone().applyAxisAngle(axis, pol);
        const polar = Math.acos(next.y / next.length());
        if (polar > controls.minPolarAngle && polar < controls.maxPolarAngle) offset.copy(next);
      }
      camera.position.copy(controls.target).add(offset);
    },
    setActive(on) {
      active = on;
    },
    resize,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      controls.dispose();
      scene.traverse((o: Object3D) => {
        const m = o as Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as Material | Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else if (mat) {
          const std = mat as MeshStandardMaterial;
          std.map?.dispose();
          mat.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
