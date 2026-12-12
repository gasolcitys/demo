// Visor 3D de GasolCitys (sacado del prototipo). Modelos de Daniel Zhabotinsky, CC BY 4.0.
import * as THREE from './lib/three.module.js';
import { GLTFLoader } from './lib/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from './lib/addons/environments/RoomEnvironment.js';
import { OrbitControls } from './lib/addons/controls/OrbitControls.js';

const BASE = new URL('./modelos/', import.meta.url).href;
let rnd, esc, cam, ctl, modelo = null, anim = 0, cont = null, ro = null, aro = null;
const cache = {};

function base() {
  if (rnd) return;
  rnd = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  rnd.setPixelRatio(Math.min(2, devicePixelRatio));
  rnd.toneMapping = THREE.ACESFilmicToneMapping; rnd.outputColorSpace = THREE.SRGBColorSpace;
  rnd.shadowMap.enabled = true; rnd.shadowMap.type = THREE.PCFSoftShadowMap;
  rnd.domElement.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
  esc = new THREE.Scene();
  esc.environment = new THREE.PMREMGenerator(rnd).fromScene(new RoomEnvironment(), 0.03).texture;
  cam = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 10, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); key.shadow.radius = 8; key.shadow.normalBias = 0.02; esc.add(key);
  const rim = new THREE.DirectionalLight(0x9fbcff, 1.2); rim.position.set(-6, 4, -6); esc.add(rim);
  const suelo = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.ShadowMaterial({ opacity: 0.35 })); suelo.rotation.x = -Math.PI / 2; suelo.position.y = 0.01; suelo.receiveShadow = true; esc.add(suelo);
  aro = new THREE.Mesh(new THREE.RingGeometry(2.9, 2.94, 96), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 })); aro.rotation.x = -Math.PI / 2; aro.position.y = 0.02; esc.add(aro);
  ctl = new OrbitControls(cam, rnd.domElement); ctl.enableZoom = false; ctl.enablePan = false; ctl.enableDamping = true;
  ctl.autoRotate = true; ctl.autoRotateSpeed = 1.4; ctl.minPolarAngle = 0.9; ctl.maxPolarAngle = 1.42;
  ctl.addEventListener('start', () => { ctl.autoRotate = false; });
}

async function cargar(m) {
  if (cache[m]) return cache[m];
  const g = await new GLTFLoader().loadAsync(BASE + m + '.glb'); const o = g.scene, quitar = [], pint = [];
  o.traverse(x => {
    if (!x.isMesh) return; x.castShadow = true; x.receiveShadow = true; const mt = x.material, nm = mt.name || '';
    if (/bodymat/i.test(nm)) { const n = new THREE.MeshPhysicalMaterial({ map: mt.map || null, normalMap: mt.normalMap || null, color: mt.color.clone(), roughness: 0.32, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.04 }); n.userData.map = n.map; n.userData.col = n.color.clone(); x.material = n; pint.push(n); }
    else if (/Transperent/i.test(nm)) x.material = new THREE.MeshPhysicalMaterial({ map: mt.map || null, color: 0x1a2230, roughness: 0.03, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 1.6 });
    else if (/Carbadges/i.test(nm)) quitar.push(x);
    else if (/Numberplate/i.test(nm)) x.material = new THREE.MeshStandardMaterial({ color: 0xf2f3f5, roughness: 0.5 });
  });
  quitar.forEach(x => x.parent.remove(x));
  o.rotation.y = -Math.PI / 2; let b = new THREE.Box3().setFromObject(o), s = b.getSize(new THREE.Vector3()); o.scale.setScalar(4.2 / Math.max(s.x, s.z));
  b = new THREE.Box3().setFromObject(o); const c = b.getCenter(new THREE.Vector3()); o.position.sub(new THREE.Vector3(c.x, b.min.y, c.z));
  const alto = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3()).y;
  return cache[m] = { o, pint, alto };
}

function tam() { if (!cont) return; const w = cont.clientWidth, h = cont.clientHeight; if (!w || !h) return; rnd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }

export function pintar(hex) {
  if (!modelo) return;
  modelo.pint.forEach(n => { if (hex) { n.map = null; n.color.set(hex); } else { n.map = n.userData.map; n.color.copy(n.userData.col); } n.needsUpdate = true; });
}

export async function mostrar(el, m, hex, opc) {
  base(); cont = el; el.innerHTML = ''; el.appendChild(rnd.domElement); tam();
  if (ro) ro.disconnect(); ro = new ResizeObserver(tam); ro.observe(el);
  if (modelo) esc.remove(modelo.o);
  const M = await cargar(m); if (cont !== el) return;
  modelo = M; pintar(hex || null); esc.add(M.o);
  const d = Math.max(10.5, M.alto * 6.2) * (opc && opc.zoom || 1), ty = Math.max(0.55, M.alto * 0.42), ang = opc && opc.tras ? 2.5 : 0.7;
  ctl.target.set(0, ty, 0); cam.position.set(Math.sin(ang) * d * 0.96, ty + d * 0.2, Math.cos(ang) * d * 0.96);
  ctl.autoRotate = !(opc && opc.quieto); ctl.update();
  cancelAnimationFrame(anim); const bucle = () => { anim = requestAnimationFrame(bucle); ctl.update(); rnd.render(esc, cam); }; bucle();
}

// Foto de frente con el color elegido, para el garaje (sin girar)
export function foto() {
  if (!modelo) return '';
  const p = cam.position.clone(), t = ctl.target.clone(), d = Math.max(10.5, modelo.alto * 6.2), ty = Math.max(0.55, modelo.alto * 0.42);
  const w = cont.clientWidth, h = cont.clientHeight;
  rnd.setSize(640, 400, false); cam.aspect = 640 / 400; cam.updateProjectionMatrix();
  cam.position.set(Math.sin(0.7) * d * 0.5, ty + d * 0.1, Math.cos(0.7) * d * 0.5); cam.lookAt(0, ty * 0.9, 0);
  aro.visible = false; rnd.render(esc, cam); const url = rnd.domElement.toDataURL('image/webp', 0.86); aro.visible = true;
  cam.position.copy(p); ctl.target.copy(t); rnd.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  return url;
}

export function apagar() { cancelAnimationFrame(anim); if (ro) ro.disconnect(); ro = null; cont = null; }
