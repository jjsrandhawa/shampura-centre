/* The Shampura centre in 3D. Built from photographs and the satellite view; 1 unit = 1 metre.
   x runs west to east, z north to south. The front of the building is the plane x = 0 and faces west.
   Loaded only when the visitor scrolls near it (see tour() in app.js). */
import {
  Scene, PerspectiveCamera, WebGLRenderer, Group, Mesh, InstancedMesh, Object3D, Matrix4, Vector3, Color, Fog,
  HemisphereLight, DirectionalLight, MeshLambertMaterial, MeshBasicMaterial, BoxGeometry, CylinderGeometry, ConeGeometry,
  SphereGeometry, IcosahedronGeometry, PlaneGeometry, CircleGeometry, ShapeGeometry, ExtrudeGeometry, Shape, BufferGeometry,
  Float32BufferAttribute, CanvasTexture, SRGBColorSpace, DoubleSide, PCFSoftShadowMap, RepeatWrapping, mergeGeometries
} from './vendor/three-lite.min.js';

const DAY = { sky: '#cfe3ea', ground: '#7fa24a', sun: '#fff1d0', sunI: 2.7, hemiSky: '#f2f6f6', hemiGround: '#b3ab80', hemiI: 2.15, glass: '#51656b', glow: 0, globe: 0 };
const NIGHT = { sky: '#1b2743', ground: '#33492c', sun: '#a9bcf0', sunI: 1.05, hemiSky: '#5d70a5', hemiGround: '#2b3325', hemiI: 1.15, glass: '#ffcf70', glow: .95, globe: 1 };

// Where the camera looks for each stop on the tour. az: degrees clockwise from north that the camera stands at; el: height angle.
export const VIEWS = {
  all: { at: [-3, 1.5, -5.5], az: 236, el: 27, d: 58 },
  drive: { at: [-14, 3, 3.2], az: 266, el: 6, d: 33 },
  front: { at: [0, 4.2, .4], az: 262, el: 9, d: 24 },
  hall: { at: [7, 0, -.6], az: 256, el: 50, d: 22, inside: true },
  library: { at: [2.3, .4, -4.7], az: 206, el: 62, d: 13, inside: true },
  csc: { at: [2.2, .4, 4.4], az: 296, el: 66, d: 13, inside: true },
  office: { at: [7, .4, 5], az: 350, el: 63, d: 13, inside: true },
  computers: { at: [13.4, .4, 4.2], az: 296, el: 62, d: 14, inside: true },
  tailoring: { at: [13.4, .4, -4.4], az: 236, el: 62, d: 14, inside: true },
  washrooms: { at: [6.4, 1.2, -21.5], az: 196, el: 34, d: 19 },
  lawn: { at: [-8.5, 1.2, -17], az: 212, el: 20, d: 27 },
  solar: { at: [8.5, 8, .5], az: 206, el: 40, d: 27 }
};
// Pins that float in the scene. key = stop id.
const PINS = {
  drive: [-27, 2.6, 5.2], front: [-1.6, 5.4, .3], washrooms: [6.2, 4, -21.8], lawn: [-8.4, 5.2, -21.4], solar: [9.2, 10.6, 1.2],
  hall: [7.4, 1.6, -.8], library: [2.2, 2.9, -4.7], csc: [2.2, 2.9, 4.5], office: [7, 2.9, 5.2], computers: [13.6, 2.9, 4.4], tailoring: [13.6, 2.9, -4.4]
};

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const rad = d => d * Math.PI / 180;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export async function createCentre(host, opts = {}) {
  const small = Math.min(innerWidth, innerHeight) < 700;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  try { await Promise.race([Promise.all([document.fonts.load('700 40px "Baloo Paaji 2"', 'ਮੇਰਾ ਪਿੰਡ'), document.fonts.load('700 40px "Baloo Paaji 2"', 'Mera')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* signs fall back to the system font */ }

  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: !!opts.capture });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.6 : 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);

  const scene = new Scene(), camera = new PerspectiveCamera(36, 1, .5, 420);
  scene.fog = new Fog('#fff', 70, 230);
  const hemi = new HemisphereLight('#fff', '#888', 1), sun = new DirectionalLight('#fff', 2);
  sun.position.set(-42, 46, 34); sun.target.position.set(-4, 0, -6); sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -46, right: 40, top: 40, bottom: -40, near: 5, far: 150 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06;
  scene.add(hemi, sun, sun.target);

  /* ---------- materials, taken from the photographs ---------- */
  const lam = (color, o) => new MeshLambertMaterial({ color, ...o });
  const paint = {
    wall: lam('#efe3b8'), wallIn: lam('#f3efe2'), slab: lam('#f0e8c9'), brick: lam('#ddd5b8'), tile: lam('#93403c'), wood: lam('#3c211d'), glass: lam('#51656b', { emissive: '#ffc460', emissiveIntensity: 0 }),
    iron: lam('#22262b'), concrete: lam('#b9b6aa'), paving: lam('#b4aea4'), floor: lam('#8d8d86'), terrazzo: lam('#a9a69b'), grass: lam('#86a84a'), field: lam('#5f9d3a'), field2: lam('#79ad42'), soil: lam('#a58a5c'),
    leaf: lam('#3f6b35', { flatShading: true }), leaf2: lam('#5d8440', { flatShading: true }), pine: lam('#24452f', { flatShading: true }), gum: lam('#6f8c5b', { flatShading: true }), bark: lam('#cfc6b4'), trunk: lam('#6d5138'),
    blue: lam('#4c6f8c'), navy: lam('#24344a'), gate: lam('#c99a2c'), globe: lam('#fffdf2', { emissive: '#ffe9ad', emissiveIntensity: 0 }), panel: lam('#1c2f50'), frame: lam('#c8ccd0'), chair: lam('#3b2320'), table: lam('#7c5130'), green: lam('#1f6b52'),
    book1: lam('#b0413a'), book2: lam('#2f6d86'), book3: lam('#d9a62d'), shelf: lam('#b7a78c'), screen: lam('#1d2329', { emissive: '#7fc0ea', emissiveIntensity: .55 }), cloth: lam('#2f9c8d'), cloth2: lam('#c2305f'), rug: lam('#7a2430'), machine: lam('#20242a'), tileDado: lam('#a4606c'),
    white: lam('#f2f3f1'), grey: lam('#83888c'), brickRed: lam('#a9684c'), stone: lam('#b98a5c', { flatShading: true }), car: lam('#f4f5f5'), tyre: lam('#1b1c1e'), road: lam('#8b8b88'), dirt: lam('#b9a47c')
  };

  /* ---------- geometry collector: everything with one paint in one part becomes one mesh ---------- */
  const parts = {};
  const put = (part, mat, geo, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => {
    const o = put.o; o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.updateMatrix();
    let g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(o.matrix); g.deleteAttribute('uv');
    ((parts[part] ||= {})[mat] ||= []).push(g);
  };
  put.o = new Object3D();
  const box = (part, mat, x0, x1, y0, y1, z0, z1) => put(part, mat, new BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const cyl = (part, mat, x, y, z, r, h, n = 12, r2 = r) => put(part, mat, new CylinderGeometry(r2, r, h, n), x, y + h / 2, z);

  // The centre's own window: dark wood, tall panes with a scalloped head.
  const arch = (w, h) => {
    const s = new Shape(), a = w * .5, k = h - w * .55;
    s.moveTo(-a, 0); s.lineTo(-a, k); s.quadraticCurveTo(-a, k + w * .2, -a * .66, k + w * .2); s.quadraticCurveTo(-a * .6, k + w * .42, -a * .2, k + w * .42); s.quadraticCurveTo(0, k + w * .56, a * .2, k + w * .42);
    s.quadraticCurveTo(a * .6, k + w * .42, a * .66, k + w * .2); s.quadraticCurveTo(a, k + w * .2, a, k); s.lineTo(a, 0); s.closePath();
    return new ShapeGeometry(s, 4);
  };
  // side: 'w' on the west wall, 's' on the south wall, 'n' north. c = centre along the wall.
  const win = (part, side, wallAt, c, y, w, h, panes) => {
    const t = .12, pw = w / panes, g = arch(pw * .66, h * .86);
    if (side === 'w') { box(part, 'wood', wallAt - t, wallAt + .02, y, y + h, c - w / 2, c + w / 2); for (let i = 0; i < panes; i++) put(part, 'glass', g, wallAt - t - .02, y + h * .06, c - w / 2 + pw * (i + .5), -Math.PI / 2); }
    else { const s = side === 's' ? 1 : -1; box(part, 'wood', c - w / 2, c + w / 2, y, y + h, wallAt - .02 * s, wallAt + t * s); for (let i = 0; i < panes; i++) put(part, 'glass', g, c - w / 2 + pw * (i + .5), y + h * .06, wallAt + (t + .02) * s, s > 0 ? 0 : Math.PI); }
  };
  // The wavy parapet
  const parapet = (part, side, at, from, to, y, n) => {
    const len = to - from, w = len / n, s = new Shape(); s.moveTo(0, 0); s.lineTo(0, .42);
    for (let i = 0; i < n; i++) { const x = i * w; s.lineTo(x + w * .1, .42); s.bezierCurveTo(x + w * .22, .55, x + w * .22, 1.12, x + w * .4, 1.18); s.lineTo(x + w * .6, 1.18); s.bezierCurveTo(x + w * .78, 1.12, x + w * .78, .55, x + w * .9, .42); s.lineTo(x + w, .42); }
    s.lineTo(len, 0); s.closePath();
    const g = new ExtrudeGeometry(s, { depth: .22, bevelEnabled: false, curveSegments: 4 });
    if (side === 'w') put(part, 'wall', g, at + .22, y, from, -Math.PI / 2); else put(part, 'wall', g, from, y, at);
  };
  // Sloping red tile band: a ring around the top of the walls
  const eave = (part, x0, x1, z0, z1, y, out, drop) => {
    const I = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], O = [[x0 - out, z0 - out], [x1 + out, z0 - out], [x1 + out, z1 + out], [x0 - out, z1 + out]], v = [];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, a = [I[i][0], y, I[i][1]], b = [I[j][0], y, I[j][1]], c = [O[j][0], y - drop, O[j][1]], d = [O[i][0], y - drop, O[i][1]], th = .16, c2 = [c[0], c[1] - th, c[2]], d2 = [d[0], d[1] - th, d[2]], a2 = [a[0], a[1] - th - drop * .8, a[2]], b2 = [b[0], b[1] - th - drop * .8, b[2]];
      for (const q of [[a, b, c, d], [d, c, c2, d2], [d2, c2, b2, a2]]) v.push(...q[0], ...q[2], ...q[1], ...q[0], ...q[3], ...q[2]);
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    ((parts[part] ||= {}).tile ||= []).push(g);
  };

  /* ---------- ground floor ---------- */
  const H = 3.7, T = .24;
  const wx = (part, x, z0, z1, y0 = 0, y1 = H, m = 'wall') => box(part, m, x, x + T, y0, y1, z0, z1);
  const wz = (part, z, x0, x1, y0 = 0, y1 = H, m = 'wall') => box(part, m, x0, x1, y0, y1, z, z + T);
  box('base', 'floor', 0, 16, 0, .06, -7, 7);
  for (const [a, b, c, d] of [[.2, 4.2, -6.8, -2.5], [.2, 4.2, 1.9, 6.8], [4.4, 9.6, 3.2, 6.8]]) box('base', 'terrazzo', a, b, .05, .09, c, d);
  // West wall, with the big gateway between z -2.3 and 1.7
  wx('base', 0, -7, -2.3); wx('base', 0, 1.7, 7); box('base', 'wall', 0, T, 3.25, H, -2.3, 1.7);
  wz('base', 7 - T, 0, 16); wx('base', 16 - T, -7, 7);
  wz('base', -7, 0, 7.4); wz('base', -7, 10.6, 16); wz('base', -7, 7.4, 10.6, 3, H);
  // Inside walls, white
  const iw = 'wallIn';
  wx('base', 4.2, -7, -5.9, 0, H, iw); wx('base', 4.2, -4.9, -2.3, 0, H, iw); wz('base', -2.5, 0, 4.44, 0, H, iw);
  wx('base', 4.2, 1.7, 2.2, 0, H, iw); wx('base', 4.2, 3.2, 7, 0, H, iw); wz('base', 1.7, 0, 4.44, 0, H, iw);
  wz('base', 3, 4.2, 6.6, 0, H, iw); wz('base', 3, 7.6, 10.8, 0, H, iw); wx('base', 9.6, 3, 7, 0, H, iw);
  wx('base', 10.8, -7, -5.9, 0, H, iw); wx('base', 10.8, -4.7, 1.9, 0, H, iw); wx('base', 10.8, 3, 7, 0, H, iw);
  wz('base', -1.9, 10.8, 16, 0, H, iw); wz('base', 1.5, 10.8, 16, 0, H, iw);
  // Doors
  const door = (x0, x1, z0, z1, h = 2.3) => box('base', 'wood', x0, x1, .06, h, z0, z1);
  door(4.24, 4.36, -5.9, -4.9); door(6.6, 7.6, 3.05, 3.17); door(10.74, 10.86, -1.1, .5, 2.6); door(10.86, 10.96, -5.9, -4.7);
  put('base', 'wood', new BoxGeometry(1, 2.24, .08), 10.5, 1.18, 1.75, .9); put('base', 'wood', new BoxGeometry(.95, 2.24, .08), 3.9, 1.18, 2.4, .7);
  // Iron gates folded back
  put('base', 'iron', new BoxGeometry(1.9, 3.1, .08), 1.05, 1.6, -2.18); put('base', 'iron', new BoxGeometry(1.9, 3.1, .08), 1.05, 1.6, 1.6);
  put('base', 'iron', new BoxGeometry(1.5, 2.8, .08), 7.5, 1.5, -6.2, 1.5); put('base', 'iron', new BoxGeometry(1.5, 2.8, .08), 10.5, 1.5, -6.2, 1.5);
  // Stairs beside the library
  for (let i = 0; i < 9; i++) box('base', 'concrete', 4.5, 5.9, 0, .22 * (i + 1), -3.1 - i * .36, -3.46 - i * .36);
  // Windows and awnings, ground floor
  win('base', 'w', 0, 5.2, .95, 1.5, 1.35, 3); win('base', 'w', 0, -4.7, .95, 1.8, 1.35, 4);
  win('base', 's', 7, 2.4, .95, 1.5, 1.35, 3); win('base', 's', 7, 7, .95, 1.5, 1.35, 3); win('base', 's', 7, 13.2, .95, 2, 1.35, 4);
  const awn = (side, at, c, w) => { const g = new BoxGeometry(w, .08, .8); if (side === 'w') put('base', 'tile', g, at - .38, 2.55, c, -Math.PI / 2, .42); else put('base', 'tile', g, c, 2.55, at + .38, 0, .42); };
  awn('w', 0, 5.2, 1.9); awn('s', 7, 2.4, 1.9); awn('s', 7, 7, 1.9);

  /* ---------- furniture, from the photographs of each room ---------- */
  const chair = (x, z, r = 0, part = 'base') => { const c = Math.cos(r), s = Math.sin(r), at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c]; let p = at(0, 0); put(part, 'chair', new BoxGeometry(.46, .06, .46), p[0], .5, p[1], r); p = at(0, -.21); put(part, 'chair', new BoxGeometry(.46, .5, .05), p[0], .78, p[1], r); for (const [a, b] of [[-.2, -.2], [.2, -.2], [-.2, .2], [.2, .2]]) { p = at(a, b); put(part, 'chair', new BoxGeometry(.05, .44, .05), p[0], .28, p[1], r); } };
  const table = (x, z, w, d, m = 'chair', h = .78) => { box('base', m, x - w / 2, x + w / 2, h - .07, h, z - d / 2, z + d / 2); for (const a of [-1, 1]) for (const b of [-1, 1]) box('base', 'iron', x + a * (w / 2 - .12) - .03, x + a * (w / 2 - .12) + .03, .06, h - .07, z + b * (d / 2 - .1) - .03, z + b * (d / 2 - .1) + .03); };
  // Hall: rows of chairs facing the back wall
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) chair(6.2 + r * .95, -1.9 + c * .8, Math.PI / 2);
  table(10, -.3, .7, 1.9);
  box('base', 'green', 8.4, 9.9, .42, .5, 2.45, 2.85); box('base', 'green', 8.4, 9.9, .5, .95, 2.86, 2.94);
  // Library: shelves of books
  const books = (x0, x1, y, z, along = 'x') => { const L = x1 - x0; for (let i = 0; i < L / .11; i++) { const h = .2 + rnd() * .1, m = ['book1', 'book2', 'book3', 'white', 'green'][Math.floor(rnd() * 5)], p = x0 + i * .11; if (along === 'x') box('base', m, p, p + .08, y, y + h, z, z + .16); else box('base', m, z, z + .16, y, y + h, p, p + .08); } };
  box('base', 'shelf', .9, 3.4, .3, 2.2, -6.76, -6.5); for (let i = 0; i < 4; i++) { box('base', 'white', 1, 3.3, .48 + i * .43, .5 + i * .43, -6.5, -6.3); books(1.05, 3.2, .5 + i * .43, -6.5); }
  table(2.2, -4.5, 1.9, .8); chair(1.6, -5.3); chair(2.8, -5.3); chair(1.6, -3.7, Math.PI); chair(2.8, -3.7, Math.PI);
  // CSC desk, printers and a bench
  table(1.7, 4.4, .85, 3, 'table'); for (const z of [3.8, 4.7]) box('base', 'machine', 1.4, 1.95, .78, 1.12, z - .28, z + .28); chair(.8, 4.9, Math.PI / 2); chair(.8, 3.8, Math.PI / 2);
  box('base', 'table', 2.2, 3.9, .42, .5, 6.1, 6.6); box('base', 'table', 2.2, 3.9, .5, 1, 6.6, 6.68); box('base', 'screen', 1.35, 1.4, .86, 1.16, 5.2, 5.65);
  // Manager's office
  table(7, 5.4, 2.2, .95, 'table'); chair(7, 6.2, Math.PI); chair(6.4, 4.3); chair(7.6, 4.3); chair(8.9, 5.2, -Math.PI / 2); box('base', 'tileDado', 4.44, 9.6, .06, 1.15, 6.68, 6.75); box('base', 'machine', 6.4, 6.8, .78, 1.02, 5.2, 5.5);
  for (const x of [5, 9.1]) { cyl('base', 'white', x, .06, 6.2, .2, .5, 8, .26); put('base', 'leaf2', new IcosahedronGeometry(.42, 0), x, .95, 6.2); }
  // Computer room: desks along two walls
  box('base', 'tileDado', 15.68, 15.75, .06, 1.6, 1.75, 6.75); box('base', 'tileDado', 11.05, 15.7, .06, 1.6, 6.68, 6.75);
  box('base', 'chair', 15, 15.66, .72, .78, 1.9, 6.6); box('base', 'chair', 11.4, 15.66, .72, .78, 6, 6.66);
  for (let i = 0; i < 5; i++) { box('base', 'screen', 15.42, 15.47, .84, 1.24, 2.2 + i * .78, 2.7 + i * .78); chair(14.6, 2.45 + i * .78, -Math.PI / 2); }
  for (let i = 0; i < 4; i++) { box('base', 'screen', 11.7 + i * .85, 12.2 + i * .85, .84, 1.24, 6.42, 6.47); chair(11.95 + i * .85, 5.6, 0); }
  // Tailoring room: striped rug, machines, cloth
  box('base', 'rug', 11.6, 15.4, .07, .1, -6.4, -2.6); for (let i = 0; i < 6; i++) box('base', i % 2 ? 'cloth2' : 'green', 11.6, 15.4, .1, .11, -6.2 + i * .62, -6.08 + i * .62);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = 12 + c * .98, z = -5.6 + r * 1.9; table(x, z, .75, .45, 'table', .7); box('base', 'machine', x - .22, x + .2, .7, .76, z - .09, z + .09); box('base', 'machine', x + .1, x + .2, .76, .98, z - .08, z + .08); box('base', 'machine', x - .22, x + .2, .98, 1.06, z - .08, z + .08); box('base', c % 2 ? 'cloth' : 'cloth2', x - .3, x + .02, .71, .74, z - .2, z + .16); }
  // The car that parks in the courtyard
  const car = (x, z, r) => { put('site', 'car', new BoxGeometry(4, .75, 1.75), x, .75, z, r); put('site', 'car', new BoxGeometry(2.5, .6, 1.6), x - .3 * Math.cos(r), 1.4, z + .3 * Math.sin(r), r); put('site', 'machine', new BoxGeometry(2.54, .42, 1.63), x - .3 * Math.cos(r), 1.4, z + .3 * Math.sin(r), r); for (const a of [-1.25, 1.25]) for (const b of [-.8, .8]) put('site', 'tyre', new CylinderGeometry(.34, .34, .22, 12), x + a * Math.cos(r) + b * Math.sin(r), .34, z - a * Math.sin(r) + b * Math.cos(r), r, Math.PI / 2); };
  car(-7.5, 4.6, 0);

  /* ---------- upper floor and roof (lifts away to show the rooms) ---------- */
  const U = 'upper', Y = 4.3, R = 7.5;
  box(U, 'slab', -1.35, 16.1, H, Y, -7.1, 8.1);
  box(U, 'wall', 0, 16, Y, R, -7, 7);
  win(U, 'w', 0, -4.9, 4.95, 1.6, 1.6, 3); win(U, 'w', 0, -1.1, 4.4, 3.3, 2.2, 5); win(U, 'w', 0, 1.9, 4.4, 1.15, 2.2, 2); win(U, 'w', 0, 4.8, 4.4, 2.9, 2.2, 5);
  win(U, 's', 7, 2, 4.4, 2.2, 2.2, 4); win(U, 's', 7, 6.6, 4.95, 1.6, 1.6, 3); win(U, 's', 7, 11.5, 4.95, 2, 1.6, 4); win(U, 'n', -7, 3, 4.95, 2.2, 1.6, 4);
  eave(U, 0, 16, -7, 7, 7.75, 1.55, .72);
  parapet(U, 'w', -.02, -7, 7, 7.6, 8); parapet(U, 's', 6.8, 0, 16, 7.6, 9); parapet(U, 'n', -7, 0, 16, 7.6, 9); parapet(U, 'w', 15.8, -7, 7, 7.6, 8);
  box(U, 'concrete', .2, 15.8, R, R + .12, -6.8, 6.8);
  // Balcony railing
  for (const y of [Y + .12, Y + .5, Y + 1.02]) { box(U, 'iron', -1.3, -1.25, y, y + .05, -7, 8); box(U, 'iron', -1.3, 4.2, y, y + .05, 7.95, 8); box(U, 'iron', -1.3, 0, y, y + .05, -7, -6.95); }
  for (let i = 0; i <= 75; i++) box(U, 'iron', -1.29, -1.26, Y, Y + (i % 6 ? .8 : 1.1), -7 + i * .2 - .012, -7 + i * .2 + .012);
  for (let i = 0; i <= 27; i++) box(U, 'iron', -1.3 + i * .2 - .012, -1.3 + i * .2 + .012, Y, Y + (i % 6 ? .8 : 1.1), 7.96, 7.99);
  // Water tank, stair tower, solar panels
  cyl(U, 'wall', 2.7, 7.6, 5, 1.45, 2.5, 24); cyl(U, 'slab', 2.7, 10.1, 5, 1.52, .12, 24); cyl(U, 'iron', 4.7, 7.6, 6.2, .04, 3.4, 6);
  box(U, 'wall', 3.6, 8, R, 10.1, -6.4, -2.6); eave(U, 3.6, 8, -6.4, -2.6, 10.5, .5, .55); box(U, 'tile', 3.6, 8, 10.4, 10.52, -6.4, -2.6); win(U, 'w', 3.6, -4.5, 8.2, .5, 1.2, 1);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { put(U, 'panel', new BoxGeometry(1.02, .05, 1.9), 6.6 + c * 1.1, 8.75, -1.2 + r * 1.95 + .2, 0, .2); }
  for (let r = 0; r < 4; r++) box(U, 'frame', 6, 13.8, 8.42, 8.48, -1.9 + r * 1.95 + .9, -1.84 + r * 1.95 + .9);
  for (const x of [6.1, 9.8, 13.6]) for (const z of [-1.6, 2.2, 5.9]) cyl(U, 'frame', x, 7.6, z, .05, .95, 6);

  /* ---------- north wing, washrooms and yard ---------- */
  box('site', 'brick', .6, 1, 0, 4.1, -24, -7); box('site', 'brick', .6, 15, 0, 2.6, -24.3, -24); box('site', 'brick', 14.7, 15, 0, 2.6, -24, -7); box('site', 'brickRed', 1, 14.7, .02, .06, -24, -7);
  box('site', 'brick', 1, 5.4, 0, 3.2, -12.6, -7); box('site', 'concrete', .9, 5.5, 3.2, 3.36, -12.7, -6.9);
  box('site', 'white', 3.6, 9, .3, 2.9, -23.9, -21.9); box('site', 'grey', 3.4, 9.2, 2.9, 3.15, -24, -21.6); box('site', 'grey', 3.4, 9.2, 0, .3, -23.9, -21.2);
  for (const x of [4.4, 6, 8.2]) { box('site', 'grey', x - .42, x + .42, .32, 2.35, -21.9, -21.84); box('site', 'machine', x - .32, x + .32, .5, 2.2, -21.84, -21.82); }
  box('site', 'white', 6.85, 7.35, 1, 1.14, -21.85, -21.45); cyl('site', 'white', 7.1, .3, -21.65, .08, .7, 8);

  /* ---------- courtyard, gate and boundary walls ---------- */
  box('site', 'concrete', -17, 0, .01, .07, -2.4, 6.6);
  const cren = (x0, x1, z0, z1, h) => { box('site', 'wall', x0, x1, 0, h, z0, z1); const len = Math.max(x1 - x0, z1 - z0), ax = x1 - x0 > z1 - z0, n = Math.max(1, Math.round(len / 1.3)); for (let i = 0; i < n; i++) { const a = (i + .12) * len / n, b = (i + .88) * len / n; ax ? box('site', 'wall', x0 + a, x0 + b, h, h + .2, z0, z1) : box('site', 'wall', x0, x1, h, h + .2, z0 + a, z0 + b); } };
  cren(-17, 0, 6.6, 6.85, 1.5); cren(-17.1, -16.85, -25.5, .4, 1.7); box('site', 'wall', -17, .6, 0, 1.9, -25.6, -25.35);
  const pillar = (x, z) => { box('site', 'wall', x - .35, x + .35, 0, 2.2, z - .35, z + .35); put('site', 'tile', new CylinderGeometry(.42, .6, .28, 4), x, 2.34, z, Math.PI / 4); put('site', 'globe', new SphereGeometry(.24, 12, 8), x, 2.72, z); };
  pillar(-17, .7); pillar(-17, 2.5); pillar(-17, 6.7);
  put('site', 'gate', new BoxGeometry(1.7, 1.7, .08), -17, .95, 1.6, Math.PI / 2); put('site', 'iron', new BoxGeometry(1.7, .5, .05), -17, 2.02, 1.6, Math.PI / 2);
  put('site', 'gate', new BoxGeometry(2.6, 1.7, .08), -15.9, .95, 6.3, .2);

  /* ---------- lawn with pavilion and rock garden ---------- */
  box('site', 'grass', -16.8, .6, .02, .09, -25.3, -2.4);
  for (let i = 0; i < 26; i++) put('site', 'brickRed', new BoxGeometry(.5, .16, .2), -.75, .12, -24 + i * .82, Math.PI / 2);
  const hex = new CylinderGeometry(3, 3, .22, 6); put('site', 'concrete', hex, -8.4, .13, -20.8);
  for (let i = 0; i < 6; i++) cyl('site', 'blue', -8.4 + 2.5 * Math.cos(i * Math.PI / 3 + Math.PI / 6), .2, -20.8 + 2.5 * Math.sin(i * Math.PI / 3 + Math.PI / 6), .07, 2.7, 8);
  put('site', 'tile', new ConeGeometry(3.4, 1, 6), -8.4, 3.4, -20.8); put('site', 'tile', new ConeGeometry(.6, .4, 6), -8.4, 4, -20.8); put('site', 'navy', new CylinderGeometry(3.3, 3.3, .07, 6), -8.4, 2.9, -20.8);
  for (let i = 0; i < 46; i++) { const a = rnd() * Math.PI * 2, r = 1 + rnd() * 1.1; put('site', 'stone', new IcosahedronGeometry(.28 + rnd() * .26, 0), -14.4 + r * Math.cos(a) * 1.1, .2 + rnd() * .9, -23.8 + r * Math.sin(a) * .7, rnd() * 3); }
  for (let i = 0; i < 4; i++) box('site', 'concrete', -14.9, -13.9, 0, .22 * (i + 1), -22.8 - i * .3, -23.1 - i * .3);

  /* ---------- drive, well shelter, hedge ---------- */
  box('site', 'paving', -78, -17, .02, .06, 3.4, 8.4); box('site', 'paving', -17, 18, .02, .06, 7, 10.6); box('site', 'concrete', -26, -17, .025, .07, -5.4, 3.5);
  box('site', 'grass', -46, -26, .02, .08, -11, 2.3); box('site', 'grass', -26, -17.2, .02, .08, -11, -5.4);
  box('site', 'concrete', -46, -23, 0, .4, 3.05, 3.3);
  for (let i = 0; i < 52; i++) put('site', i % 3 ? 'leaf' : 'leaf2', new IcosahedronGeometry(.5 + rnd() * .16, 0), -46 + i * .44, .62 + rnd() * .16, 2.5 + rnd() * .2, rnd() * 3);
  for (const x of [-23.2, -21]) for (const z of [-3.4, -1.2]) box('site', 'navy', x - .13, x + .13, 0, 2.3, z - .13, z + .13);
  for (const z of [-3.4, -1.2]) { put('site', 'navy', new BoxGeometry(2.4, .1, .08), -22.1, .55, z, 0, 0, .3); put('site', 'navy', new BoxGeometry(2.4, .1, .08), -22.1, .55, z, 0, 0, -.3); }
  for (const s of [-1, 1]) put('site', 'tile', new BoxGeometry(3.1, .12, 1.9), -22.1, 2.75, -2.3 + s * .75, 0, s * .62);
  cyl('site', 'concrete', -22.1, 0, -2.3, .75, .5, 14);

  /* ---------- the country around: fields, avenue, neighbours ---------- */
  const land = (m, x0, x1, z0, z1, y = .01) => box('land', m, x0, x1, y - .05, y, z0, z1);
  land('soil', -190, 190, -190, 190, -.02);
  land('field', -78, -17.5, 9.4, 60); land('field2', -17, 30, 24, 70); land('field', -78, -18, -60, -11.5); land('field2', -17, 34, -78, -27); land('field', 30, 120, -60, -6); land('field2', 34, 120, -4, 62); land('field2', -150, -84, -90, 80); land('field', -80, 34, 72, 140); land('field', -80, 120, -150, -80); land('field', 36, 120, 64, 140);
  put('land', 'road', new BoxGeometry(5, .06, 210), -84, .02, 4, .52);
  box('site', 'brick', -11, 9, 0, 3, 11.2, 11.45); box('site', 'brick', -2, 14, 0, 3.6, 12, 26); box('site', 'concrete', -2.2, 14.2, 3.6, 3.76, 11.8, 26.2); box('site', 'brick', 20, 32, 0, 3.4, -10, 3); box('site', 'concrete', 19.8, 32.2, 3.4, 3.56, -10.2, 3.2); box('site', 'brick', 20, 30, 0, 3.2, 8, 20); box('site', 'concrete', 19.8, 30.2, 3.2, 3.36, 7.8, 20.2);
  box('site', 'dirt', 16.2, 19.6, .01, .05, -40, 28);

  /* ---------- instanced trees and wheat ---------- */
  const inst = (geo, mat, list) => { const m = new InstancedMesh(geo, paint[mat], list.length), o = new Object3D(); list.forEach((p, i) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[6] || 0, p[4] || 0, 0); const s = p[3] || 1; o.scale.set(s, s * (p[5] || 1), s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; };
  const gumT = [], gumL = [], bushL = [], bushT = [], pineT = [], pineL = [], palmT = [], palmL = [];
  const gum = (x, z, h) => { gumT.push([x, h * .36, z, 1, 0, h * .72]); for (let i = 0; i < 5; i++) gumL.push([x + (rnd() - .5) * 2.4, h * (.52 + i * .11), z + (rnd() - .5) * 2.4, 1.1 + rnd() * .8, rnd() * 3, 1.15]); };
  for (let i = 0; i < 9; i++) gum(-76 + i * 4 + rnd(), 11.6 + rnd() * .8, 10 + rnd() * 4);
  for (let i = 0; i < 7; i++) gum(-76 + i * 4, -.6 + rnd(), 9 + rnd() * 3);
  for (const [x, z] of [[-2.5, -28.5], [4, -27.5], [10, -29], [15, -28], [-12, -29], [-19, -26], [-20, -19], [24, 24], [13, 29], [33, -13]]) gum(x, z, 10 + rnd() * 4);
  const bush = (x, z, s) => { bushT.push([x, s * .45, z, s]); bushL.push([x, s * 1.25, z, s * .85, rnd() * 3, .95], [x + s * .45, s * 1.05, z + .2, s * .6, rnd() * 3], [x - s * .4, s * 1.05, z - .25, s * .6, rnd() * 3]); };
  for (const [x, z, s] of [[-1.5, -4.2, 1.5], [-1.7, -6.8, 1.3], [-1.5, -9.4, 1.6], [-1.6, -12.4, 1.2], [-1.5, -15.6, 1.4], [-1.6, -18.4, 1], [-1.8, -2.4, .8], [-15.4, -5, 1.5], [-15.6, -8.5, 1.7], [-15.2, -12.5, 1.5], [-15.6, -16.4, 1.7], [-15.4, -19.8, 1.3], [-18.6, -1.6, .8], [-30, -7, 2], [-37, -8, 2.2], [-42, -6, 2]]) bush(x, z, s);
  for (const [x, z, h] of [[-4.6, -24, 9.5], [-2.4, -23.6, 10.5], [-6.8, -24.4, 9]]) { pineT.push([x, h * .3, z, 1, 0, h * .6]); for (let i = 0; i < 6; i++) pineL.push([x, h * (.28 + i * .13), z, 1.75 - i * .24, i * 1.3, 1]); }
  for (const [x, z, h] of [[-2.8, 6, 2.2], [-6, 5.9, 1.6], [2.6, 9.3, 2.6], [-12, 5.8, 1.6]]) { palmT.push([x, h / 2, z, 1, 0, h]); for (let i = 0; i < 9; i++) palmL.push([x, h, z, 1, i * .7, 1, .0]); }
  const frond = new ConeGeometry(.16, 1.9, 3); frond.rotateZ(-Math.PI / 2 - .35); frond.translate(.88, .12, 0);
  inst(new CylinderGeometry(.13, .2, 1, 7), 'bark', gumT); inst(new IcosahedronGeometry(1.15, 1), 'gum', gumL); inst(new CylinderGeometry(.09, .13, .9, 6), 'trunk', bushT); inst(new IcosahedronGeometry(1, 1), 'leaf', bushL);
  inst(new CylinderGeometry(.12, .2, 1, 6), 'trunk', pineT); inst(new ConeGeometry(1.1, 1.7, 8), 'pine', pineL); inst(new CylinderGeometry(.18, .22, 1, 7), 'trunk', palmT); inst(frond, 'leaf2', palmL);
  const rows = []; for (let r = 0; r < (small ? 26 : 44); r++) rows.push([-47.5, .12, 11 + r * 1.1]); const strip = new BoxGeometry(59, .24, .5), w = inst(strip, 'field2', rows); w.castShadow = false;
  const rows2 = []; for (let r = 0; r < (small ? 20 : 40); r++) rows2.push([-48, .12, -13 - r * 1.15]); inst(strip, 'field2', rows2).castShadow = false;

  /* ---------- turn collected geometry into meshes ---------- */
  const groups = {};
  for (const [p, mats] of Object.entries(parts)) {
    const g = groups[p] = new Group(); scene.add(g);
    for (const [m, list] of Object.entries(mats)) {
      let mat = paint[m];
      if (p === 'upper') { mat = mat.clone(); mat.userData.from = m; }
      const mesh = new Mesh(mergeGeometries(list), mat); if (m === 'glass' || m === 'tile') mat.side = DoubleSide;
      mesh.castShadow = p !== 'land'; mesh.receiveShadow = true; g.add(mesh);
      list.forEach(x => x.dispose());
    }
  }

  /* ---------- the signs ---------- */
  const sign = (w, h, bg, draw) => { const c = document.createElement('canvas'), k = 128; c.width = w * k; c.height = h * k; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); x.textAlign = 'center'; x.textBaseline = 'middle'; draw(x, c.width, c.height); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return new MeshLambertMaterial({ map: t }); };
  const F = '"Baloo Paaji 2","Mukta Mahee",sans-serif', fit = (x, s, px, max) => { x.font = `700 ${px}px ${F}`; const m = x.measureText(s).width; if (m > max) x.font = `700 ${px * max / m}px ${F}`; };
  const plate = (part, mat, w, h, x, y, z, ry) => { const m = new Mesh(new BoxGeometry(w, h, .1), [paint.navy, paint.navy, paint.navy, paint.navy, mat, paint.navy]); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; groups[part].add(m); return m; };
  const W = -Math.PI / 2;
  const line = (x, s, cx, y, px, max, col = '#fff') => { x.fillStyle = col; fit(x, s, px, max); x.fillText(s, cx, y); };
  plate(U, sign(3.5, 1.75, '#173f33', (x, a, b) => { line(x, 'ਮੇਰਾ ਪਿੰਡ 360 ਫਾਊਂਡੇਸ਼ਨ', a / 2, b * .24, b * .22, a * .86); line(x, 'ਸੈਂਟਰ ਸ਼ਾਮਪੁਰਾ', a / 2, b * .52, b * .2, a * .8); line(x, 'SERVICE TO HUMANITY', a / 2, b * .8, b * .13, a * .84, '#f3c018'); }), 3.5, 1.75, -.55, 8.75, -.7, W);
  plate(U, sign(2.9, 1.1, '#1b5a48', (x, a, b) => { line(x, 'ਸ਼ਹੀਦ ਸਰਦਾਰ ਸਰਦੂਲ ਸਿੰਘ ਰੰਧਾਵਾ', a / 2, b * .28, b * .22, a * .9); line(x, 'ਚੈਰੀਟੇਬਲ ਟਰੱਸਟ (ਸੁਸਾਇਟੀ) ਸ਼ਾਮਪੁਰਾ', a / 2, b * .56, b * .19, a * .9); line(x, 'ਤਹਿਸੀਲ ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ', a / 2, b * .82, b * .14, a * .8, '#f6dd84'); }), 2.9, 1.1, -1.4, 4.95, .6, W);
  plate(U, sign(3, 1.8, '#d9cf7e', (x, a, b) => { x.fillStyle = '#28478d'; x.fillRect(0, 0, a, b * .27); x.fillRect(0, b * .78, a, b * .22); line(x, 'FRIENDS OF PUNJAB FOUNDATION', a / 2, b * .15, b * .13, a * .92); line(x, "'ਮੇਰਾ ਪਿੰਡ' 360", a / 2, b * .54, b * .3, a * .86, '#28478d'); line(x, 'ALL AROUND HUMAN DEVELOPMENT', a / 2, b * .9, b * .11, a * .92); }), 3, 1.8, 1.1, 9.5, 7.5, 0);
  const board = plate('base', sign(1.9, 1.35, '#f4f4ee', (x, a, b) => { x.fillStyle = '#1b6b46'; x.fillRect(a / 2, 0, a / 2, b * .2); line(x, 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ', a * .25, b * .14, b * .1, a * .42, '#1c1a15'); for (let i = 0; i < 9; i++) { x.fillStyle = '#8d9490'; x.fillRect(a * .55, b * (.27 + i * .075), a * (.28 + (i * 37 % 13) / 100), b * .022); if (i < 6) x.fillRect(a * .08, b * (.28 + i * .08), a * (.26 + (i * 29 % 9) / 100), b * .022); } }), 1.9, 1.35, -.06, 2.35, 3, W);
  board.scale.z = .5;
  // Room signs, black with gold letters, over each door as in the building
  const room = (s, x, z, ry) => { const m = plate('base', sign(1.5, .34, '#15130f', (c, a, b) => { c.strokeStyle = '#c9a54a'; c.lineWidth = 3; c.strokeRect(6, 6, a - 12, b - 12); line(c, s, a / 2, b * .54, b * .56, a * .86, '#e0bb58'); }), 1.5, .34, x, 2.62, z, ry); m.scale.z = .4; };
  room('LIBRARY', 4.5, -5.4, Math.PI / 2); room('CSC SERVICES', 4.5, 2.7, Math.PI / 2); room('MANAGER', 7.1, 2.94, Math.PI); room('TAILORING ROOM', 10.74, -5.3, W); room('COMPUTER ROOM', 10.74, 2.45, W);
  const poster = (bg, s, x, z, ry, w, h, y = 1.9) => { const m = plate('base', sign(w, h, bg, (c, a, b) => { c.strokeStyle = '#d8bd86'; c.lineWidth = 10; c.strokeRect(5, 5, a - 10, b - 10); s.forEach((q, i) => line(c, q, a / 2, b * (i + 1) / (s.length + 1), b * .16, a * .8)); }), w, h, x, y, z, ry); m.scale.z = .3; };
  poster('#4a2a17', ['ਲੋੜਵੰਦਾਂ ਦੀ', 'ਮਦਦ ਕਰਨਾ'], 10.76, -3.6, W, 1, 1.9); poster('#2f7fae', ['ਨਾਮ ਜਪੋ', 'ਕਿਰਤ ਕਰੋ', 'ਵੰਡ ਛਕੋ'], 10.76, 1.15, W, .8, 1.9);
  poster('#17402f', ['ਮੇਰਾ ਪਿੰਡ 360'], 10.76, -.3, W, 2, .6, 3.05);

  /* ---------- light, day or night ---------- */
  function setMode(night) {
    const p = night ? NIGHT : DAY; scene.background = new Color(p.sky); scene.fog.color.set(p.sky);
    hemi.color.set(p.hemiSky); hemi.groundColor.set(p.hemiGround); hemi.intensity = p.hemiI; sun.color.set(p.sun); sun.intensity = p.sunI;
    const mats = [paint.glass, ...groups.upper.children.filter(m => m.material.userData?.from === 'glass').map(m => m.material)];
    for (const m of mats) { m.color.set(p.glass); m.emissiveIntensity = p.glow; } paint.globe.emissiveIntensity = p.globe; dirty = true;
  }

  /* ---------- camera ---------- */
  let dirty = true, W0 = 0, H0 = 0, inside = 0, goalInside = 0, fly = null, view = 'all', idle = !still, shown = true, raf = 0, last = 0;
  const cam = { x: 0, y: 0, z: 0, az: 0, el: 0, d: 0 }, vel = { az: 0, el: 0 };
  const zoomFor = () => { const a = W0 / Math.max(1, H0); return a < .8 ? 1.62 : a < 1.15 ? 1.3 : a < 1.5 ? 1.1 : 1; };
  const goal = v => ({ x: v.at[0], y: v.at[1], z: v.at[2], az: v.az, el: v.el, d: v.d * (v.inside ? Math.min(1.35, zoomFor()) : zoomFor()) });
  const place = () => {
    const a = rad(cam.az), e = rad(cam.el), c = Math.cos(e) * cam.d;
    camera.position.set(cam.x + Math.sin(a) * c, Math.max(.9, cam.y + Math.sin(e) * cam.d), cam.z - Math.cos(a) * c);
    camera.lookAt(cam.x, cam.y, cam.z);
    // Leave room for the story card: shift the picture sideways on wide screens, up on narrow ones.
    const s = opts.shift ? opts.shift(W0, H0) : [0, 0]; camera.setViewOffset(W0, H0, -s[0], -s[1], W0, H0);
  };
  function go(id, instant) {
    const v = VIEWS[id] || VIEWS.all; view = id; idle = false; vel.az = vel.el = 0; goalInside = v.inside ? 1 : 0;
    const to = goal(v), from = { ...cam }; let da = ((to.az - from.az + 540) % 360) - 180; to.az = from.az + da;
    if (instant || still) { Object.assign(cam, to); inside = goalInside; fly = null; applyInside(); } else fly = { from, to, t0: performance.now(), ms: 1500 };
    dirty = true; kick();
  }
  function applyInside() {
    const u = groups.upper, k = inside; u.visible = k < .995; u.position.y = ease(k) * 6;
    for (const m of u.children) for (const q of [].concat(m.material)) { if (q === paint.navy) continue; q.transparent = k > .001; q.opacity = 1 - ease(k); q.depthWrite = k < .5; }
    for (const m of u.children) m.castShadow = k < .3; renderer.shadowMap.needsUpdate = true;
  }
  const pinV = new Vector3();
  function pins() {
    if (!opts.pin) return;
    for (const [id, p] of Object.entries(PINS)) {
      const isIn = !!VIEWS[id].inside, vis = isIn ? inside > .8 : inside < .2;
      pinV.set(...p).project(camera); opts.pin(id, (pinV.x + 1) / 2 * W0, (1 - pinV.y) / 2 * H0, vis && pinV.z < 1 && Math.abs(pinV.x) < 1 - 100 / W0 && Math.abs(pinV.y) < .96, id === view);
    }
  }
  function frame(now) {
    raf = 0; const real = Math.min(1, Math.max(0, (now - last) / 1000) || .016), dt = Math.min(.05, real); last = now; let more = false;
    if (fly) { const k = Math.min(1, (now - fly.t0) / fly.ms), e = ease(k); for (const q in cam) cam[q] = fly.from[q] + (fly.to[q] - fly.from[q]) * e; if (k >= 1) fly = null; dirty = more = true; }
    if (Math.abs(goalInside - inside) > .001) { inside += Math.sign(goalInside - inside) * Math.min(Math.abs(goalInside - inside), real / .9); applyInside(); dirty = more = true; }
    if (idle && !fly) { cam.az += dt * 2.2; dirty = more = true; }
    if (Math.abs(vel.az) > .01 || Math.abs(vel.el) > .01) { cam.az += vel.az; cam.el = clampEl(cam.el + vel.el); vel.az *= .9; vel.el *= .9; dirty = more = true; }
    if (dirty && W0) { place(); renderer.render(scene, camera); pins(); dirty = false; }
    if (more && shown) kick();
  }
  const kick = () => { if (!raf && shown) { raf = requestAnimationFrame(frame); } };
  const clampEl = v => Math.max(inside > .5 ? 24 : 4, Math.min(78, v));
  const clampD = v => Math.max(8, Math.min(95, v));

  /* ---------- drag to turn, buttons or pinch to zoom; page scrolling is never trapped ---------- */
  const pts = new Map(); let pinch = 0;
  canvas.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); idle = false; fly = null; vel.az = vel.el = 0; host.classList.add('grab'); });
  canvas.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) cam.d = clampD(cam.d * pinch / d); pinch = d; }
    else { vel.az = dx * .24; vel.el = e.pointerType === 'touch' ? 0 : dy * .16; }
    dirty = true; kick();
  });
  const up = e => { pts.delete(e.pointerId); pinch = 0; if (!pts.size) host.classList.remove('grab'); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); cam.d = clampD(cam.d * (1 + e.deltaY * .004)); idle = false; dirty = true; kick(); }, { passive: false });

  const size = () => { const r = host.getBoundingClientRect(); if (!r.width || !r.height) return; const first = !W0; W0 = r.width; H0 = r.height; renderer.setSize(W0, H0, false); camera.aspect = W0 / H0; camera.updateProjectionMatrix(); if (first) Object.assign(cam, goal(VIEWS.all)); else if (!fly && !idle) cam.d = goal(VIEWS[view]).d; dirty = true; kick(); };
  const ro = new ResizeObserver(size); ro.observe(host);
  const io = new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) { last = performance.now(); dirty = true; kick(); } }); io.observe(host);
  setMode(!!opts.night); size(); applyInside(); renderer.shadowMap.needsUpdate = true; kick();

  return {
    go, setMode(n) { setMode(n); renderer.shadowMap.needsUpdate = true; kick(); },
    zoom(f) { idle = false; fly = null; cam.d = clampD(cam.d * f); dirty = true; kick(); }, turn(a) { idle = false; fly = null; vel.az = a; kick(); },
    draw() { last = performance.now(); fly = null; inside = goalInside; applyInside(); place(); renderer.render(scene, camera); pins(); },
    redraw() { dirty = true; kick(); },
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }), canvas
  };
}
