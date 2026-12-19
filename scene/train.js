// Enoden two-car articulated unit (300形 / 1000形 look) running through 鎌倉高校前1号踏切.
//
// Unit frame: x along the track, unit centre at the articulation (x = 0), rail top at y = 0.
// Each car body is a loft of rings: a plan outline (straight sides, superellipse ends) pushed
// inward and up through a list of levels that describe the cross-section (tumble-under,
// straight wall, rounded roof). Windows are cells of that ring grid that are left open, so the
// lit interior shows through partly transparent glass. Static parts are merged per material.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { paint, M, canvasTexture } from './materials.js'
import { TRACK_Z, RAIL_TOP, GAUGE, CATENARY_HEIGHT } from './world.js'
import { trainState } from './train/timetable.js'

// ---------------------------------------------------------------- dimensions (car-local)
// Car-local frame: the inner (articulation) end at x = X_I, the driving end at x = X_F.
// Car B is used as is, car A is the same car rotated by PI about Y.
const W = 1.225            // half body width
const X_F = 12.6           // front face (nose) of the car at the centre line
const X_I = 0.24           // inner end face
const D_F = 0.78           // depth of the rounded nose
const N_F = 3.0            // superellipse exponent of the nose (2 = ellipse, larger = boxier)
const D_I = 0.10, N_I = 6  // inner end, nearly flat
const WHEEL_R = 0.43
const BOGIE_X = 9.0, WHEELBASE = 1.9
const PANTO_X = 6.0        // car-local x of the pantograph on car A

// Cross-section levels: [y, inset]. Repeated y with different colours make hard colour edges.
const ROOF = [[3.05, 0], [3.13, 0.012], [3.20, 0.04], [3.26, 0.085], [3.31, 0.15], [3.36, 0.25],
  [3.42, 0.40], [3.47, 0.58], [3.51, 0.78], [3.54, 0.98], [3.555, 1.12], [3.56, W]]
const roofY = d => {
  for (let i = 1; i < ROOF.length; i++) {
    const [y0, d0] = ROOF[i - 1], [y1, d1] = ROOF[i]
    if (d <= d1) return y0 + (y1 - y0) * (d - d0) / Math.max(1e-6, d1 - d0)
  }
  return ROOF[ROOF.length - 1][0]
}

const COL = {
  green: new THREE.Color(0x1f5c3d),
  cream: new THREE.Color(0xe8dcb8),
  roof: new THREE.Color(0x4c5a52),
  inLow: new THREE.Color(0x8d8778),
  inHigh: new THREE.Color(0xcfc8b8),
  ceil: new THREE.Color(0xf2efe6),
}
const bodyColour = (y, d) => d > 0.11 ? COL.roof : y >= 2.92 ? COL.green : y >= 1.72 ? COL.cream : COL.green

// Openings. Side windows/doors are x ranges on both sides; the windscreen is z ranges on the nose.
const WIN_Y = [1.85, 2.72], DOOR_WIN_Y = [1.58, 2.72], SCREEN_Y = [1.80, 2.74]
const DOORS = [[10.25, 11.15], [2.72, 3.62]]
const SIDE_WIN = [[11.32, 11.78], [8.85, 9.90], [7.63, 8.68], [6.41, 7.46], [5.19, 6.24], [3.97, 5.02], [0.95, 2.37]]
const DOOR_WIN = DOORS.map(([a, b]) => [a + 0.2, b - 0.2])
const SCREEN = [[-1.0, -0.07], [0.07, 1.0]]

const LEVELS = (() => {
  const L = []
  const add = (y, d) => L.push({ y, d, c: bodyColour(y, d) })
  add(0.90, 0.07); add(0.96, 0.025); add(1.04, 0.004); add(1.12, 0)
  add(1.58, 0); add(1.72, 0)
  L.push({ y: 1.72, d: 0, c: COL.cream })
  add(1.80, 0); add(1.85, 0); add(2.72, 0); add(2.74, 0); add(2.84, 0)
  L.push({ y: 2.92, d: 0, c: COL.cream }); add(2.92, 0)
  add(3.0, 0)
  for (const [y, d] of ROOF) {
    if (d > 0.11 && L[L.length - 1].d <= 0.11) {
      // colour break between the green roof edge and the grey roof
      const y1 = roofY(0.11)
      L.push({ y: y1, d: 0.11, c: COL.green }); L.push({ y: y1, d: 0.11, c: COL.roof })
    }
    add(y, d)
  }
  return L
})()

// ---------------------------------------------------------------- plan outline
const se = (v, n) => Math.sign(v) * Math.pow(Math.abs(v), 2 / n)
// Outline vertices, in order around the car. Each is a parametric description so the same
// vertex can be evaluated at any inset (roof rings).
function outline() {
  const V = []
  // nose: phi from -PI/2 (z = -W) through 0 (x = X_F) to +PI/2
  const frontPhis = new Set()
  for (let i = 0; i <= 28; i++) frontPhis.add(-Math.PI / 2 + Math.PI * i / 28)
  for (const [a, b] of SCREEN) for (const z of [a, b]) frontPhis.add(Math.asin(Math.sign(z) * Math.pow(Math.abs(z) / W, N_F / 2)))
  for (const z of [-0.8, 0.8, -0.45, 0.45]) frontPhis.add(Math.asin(Math.sign(z) * Math.pow(Math.abs(z) / W, N_F / 2)))
  const fp = [...frontPhis].sort((a, b) => a - b)
  // +z side going from nose to inner end
  const xs = new Set([X_F - D_F, X_I + D_I])
  for (const r of [...SIDE_WIN, ...DOORS, ...DOOR_WIN]) { xs.add(r[0]); xs.add(r[1]) }
  for (let x = 1; x < 12; x += 1.5) xs.add(x)
  const sx = [...xs].sort((a, b) => b - a)
  for (const p of fp) if (p > -Math.PI / 2 + 1e-6 && p < Math.PI / 2 - 1e-6) V.push({ k: 'f', p })
  for (const x of sx) V.push({ k: 's', x, s: 1 })
  for (let i = 1; i < 12; i++) V.push({ k: 'i', p: Math.PI / 2 - Math.PI * i / 12 })
  for (const x of [...sx].reverse()) V.push({ k: 's', x, s: -1 })
  return V
}

// Evaluate an outline vertex at inset d (and an extra inner offset for the lining).
function ringPoint(v, d) {
  const w = Math.max(0, W - d)
  const xf = X_F - 0.9 * d
  const df = Math.max(D_F - 0.45 * d, 0.22)
  const xsF = xf - df
  if (v.k === 'f') return [xsF + df * se(Math.cos(v.p), N_F), w * se(Math.sin(v.p), N_F)]
  if (v.k === 'i') return [X_I + 0.04 * Math.max(0, d - 0.3) + D_I - D_I * se(Math.cos(v.p), N_I), w * se(Math.sin(v.p), N_I)]
  return [Math.min(v.x, xsF - 1e-4), v.s * w]
}

const inRange = (v, r) => v > r[0] && v < r[1]
// Which opening (if any) a grid cell belongs to. Uses the cell centre at zero inset.
function cellHole(va, vb, y0, y1) {
  const ym = (y0 + y1) / 2
  const [xa, za] = ringPoint(va, 0), [xb, zb] = ringPoint(vb, 0)
  const xm = (xa + xb) / 2, zm = (za + zb) / 2
  if (va.k === 's' && vb.k === 's') {
    if (SIDE_WIN.some(r => inRange(xm, r)) && inRange(ym, WIN_Y)) return 'win'
    if (DOOR_WIN.some(r => inRange(xm, r)) && inRange(ym, DOOR_WIN_Y)) return 'win'
  }
  if (va.k === 'f' && vb.k === 'f' && SCREEN.some(r => inRange(zm, r)) && inRange(ym, SCREEN_Y)) return 'screen'
  return null
}

// ---------------------------------------------------------------- geometry helpers
class Bucket {
  constructor() { this.m = new Map() }
  add(mat, geo, matrix = null, color = null) {
    if (!this.m.has(mat)) this.m.set(mat, [])
    let g = geo.index ? geo.toNonIndexed() : geo.clone()
    if (!g.attributes.normal) g.computeVertexNormals()
    if (matrix) g.applyMatrix4(matrix)
    const n = g.attributes.position.count
    const out = new THREE.BufferGeometry()
    out.setAttribute('position', g.attributes.position)
    out.setAttribute('normal', g.attributes.normal)
    out.setAttribute('uv', g.attributes.uv ?? new THREE.BufferAttribute(new Float32Array(n * 2), 2))
    if (mat.vertexColors) {
      if (g.attributes.color && !color) out.setAttribute('color', g.attributes.color)
      else {
        const c = color ?? new THREE.Color(1, 1, 1), a = new Float32Array(n * 3)
        for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b }
        out.setAttribute('color', new THREE.BufferAttribute(a, 3))
      }
    }
    this.m.get(mat).push(out)
  }
  build(parent) {
    for (const [mat, geos] of this.m) {
      const mesh = new THREE.Mesh(mergeGeometries(geos, false), mat)
      mesh.castShadow = mesh.receiveShadow = true
      mesh.userData.dynamic = true
      mesh.name = 'train:' + (mat.name || 'part')
      parent.add(mesh)
    }
  }
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1)
const at = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q.setFromEuler(new THREE.Euler(rx, ry, rz)), _s)
// Cylinder from a to b.
function strut(a, b, r, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b)
  const len = A.distanceTo(B)
  const g = new THREE.CylinderGeometry(r, r, len, seg, 1)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())
  g.applyMatrix4(new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, _s))
  return g
}
function tubeAlong(points, r, seg = 24, radial = 6) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), seg, r, radial, false)
}
function roundRectShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}

// ---------------------------------------------------------------- materials
function makeMaterials() {
  const body = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.18 })
  body.userData.weather = { grime: 0.12, salt: 0.06 }
  body.name = 'enodenBody'
  const lining = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide, emissive: new THREE.Color(1.0, 0.86, 0.68), emissiveIntensity: 0.1 })
  lining.name = 'lining'
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x141c20, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.55, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false })
  glass.name = 'trainGlass'
  const screen = glass.clone(); screen.opacity = 0.5; screen.name = 'screenGlass'
  const m = {
    body, lining, glass, screen,
    alu: paint(0xb9bcbc, { rough: 0.32, metal: 0.85, weather: { grime: 0.2 }, name: 'trainAlu', side: THREE.DoubleSide }),
    gasket: paint(0x161616, { rough: 0.7, name: 'gasket' }),
    under: paint(0x272826, { rough: 0.7, metal: 0.2, weather: { grime: 0.75, rust: 0.25 }, name: 'underfloor' }),
    bogie: paint(0x1e1f1e, { rough: 0.6, metal: 0.3, weather: { grime: 0.8, rust: 0.35 }, name: 'bogie' }),
    spring: paint(0x3a3633, { rough: 0.5, metal: 0.6, weather: { rust: 0.5, grime: 0.5 }, name: 'spring' }),
    roofEq: paint(0x8f948f, { rough: 0.55, metal: 0.3, weather: { grime: 0.55, salt: 0.3 }, name: 'roofEquipment' }),
    darkRoof: paint(0x3b3f3c, { rough: 0.7, weather: { grime: 0.5 }, name: 'roofDark' }),
    panto: paint(0x7d8384, { rough: 0.4, metal: 0.8, weather: { grime: 0.35 }, name: 'pantograph' }),
    pantoBlack: paint(0x222322, { rough: 0.45, metal: 0.4, weather: { grime: 0.4 }, name: 'pantoBlack' }),
    insulator: paint(0x8a4b2c, { rough: 0.25, name: 'insulator' }),
    rubber: M.rubber(),
    seat: paint(0x7c3a30, { rough: 0.95, name: 'seatMoquette' }),
    floor: paint(0x6e675c, { rough: 0.8, name: 'trainFloor', emissive: new THREE.Color(1.0, 0.86, 0.68), emissiveIntensity: 0.08 }),
    people: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, emissive: new THREE.Color(1.0, 0.86, 0.68), emissiveIntensity: 0.05 }),
    strap: paint(0xe8e6de, { rough: 0.5, name: 'strap', emissive: new THREE.Color(1, 0.9, 0.75), emissiveIntensity: 0.15 }),
    ceilLight: M.lamp(new THREE.Color(1.0, 0.86, 0.68), 5.5),
    wheel: paint(0x4a4540, { rough: 0.42, metal: 0.9, weather: { rust: 0.35, grime: 0.55 }, name: 'wheel' }),
    chrome: paint(0xd0d3d4, { rough: 0.18, metal: 1.0, name: 'chrome' }),
  }
  m.people.name = 'passengers'
  m.ceilLight.name = 'ceilLight'
  return m
}

// Decal texture with the car number.
function numberTexture(num) {
  return canvasTexture(256, 96, (g, w, h) => {
    g.clearRect(0, 0, w, h)
    g.fillStyle = '#e7d9a8'
    g.font = 'bold 78px "Arial Narrow", Arial, sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(num, w / 2, h / 2 + 4)
  })
}
function destTexture() {
  return canvasTexture(256, 64, (g, w, h) => {
    g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, w, h)
    g.fillStyle = '#121212'
    g.font = 'bold 40px "Yu Gothic", "Meiryo", sans-serif'
    g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText('藤 沢', w * 0.38, h / 2 + 2)
    g.fillStyle = '#1f5c3d'; g.fillRect(w * 0.72, 8, w * 0.22, h - 16)
    g.fillStyle = '#f4f1e8'; g.font = 'bold 30px sans-serif'; g.fillText('各', w * 0.83, h / 2 + 2)
  })
}

// ---------------------------------------------------------------- one car body
function buildCar(mat, num, acUnits) {
  const car = new THREE.Group()
  const B = new Bucket()
  const V = outline()
  const nv = V.length

  // Outer skin.
  {
    const pos = [], col = [], idx = []
    for (const L of LEVELS) for (const v of V) {
      const [x, z] = ringPoint(v, L.d)
      pos.push(x, L.y, z); col.push(L.c.r, L.c.g, L.c.b)
    }
    for (let j = 0; j < LEVELS.length - 1; j++) for (let i = 0; i < nv; i++) {
      const i2 = (i + 1) % nv
      if (cellHole(V[i], V[i2], LEVELS[j].y, LEVELS[j + 1].y)) continue
      const a = j * nv + i, b = j * nv + i2, c = (j + 1) * nv + i2, d = (j + 1) * nv + i
      idx.push(a, c, b, a, d, c)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    g.setIndex(idx)
    fixWinding(g, true)
    g.computeVertexNormals()
    B.add(mat.body, g)
  }

  // Interior lining (same grid pushed in by 7 cm), floor, window reveals and glass.
  const IN = 0.07
  const linLevels = [{ y: 1.05, d: 0 }, ...LEVELS.filter(L => L.y >= 1.12).map(L => ({ y: L.y, d: L.d }))]
  const linY = L => L.y - (L.d > 0 ? 0.1 * Math.min(1, L.d / 0.3) : 0)
  const linColour = L => L.d > 0.05 ? COL.ceil : L.y < 1.84 ? COL.inLow : COL.inHigh
  {
    const pos = [], col = [], idx = []
    for (const L of linLevels) for (const v of V) {
      const [x, z] = ringPoint(v, L.d + IN)
      const c = linColour(L)
      pos.push(x, linY(L), z); col.push(c.r, c.g, c.b)
    }
    for (let j = 0; j < linLevels.length - 1; j++) for (let i = 0; i < nv; i++) {
      const i2 = (i + 1) % nv
      if (cellHole(V[i], V[i2], linLevels[j].y, linLevels[j + 1].y)) continue
      const a = j * nv + i, b = j * nv + i2, c = (j + 1) * nv + i2, d = (j + 1) * nv + i
      idx.push(a, c, b, a, d, c)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
    g.setIndex(idx)
    fixWinding(g, false)
    g.computeVertexNormals()
    B.add(mat.lining, g)
    // floor
    const fp = [], fi = []
    const cx = (X_F + X_I) / 2
    fp.push(cx, 1.05, 0)
    for (const v of V) { const [x, z] = ringPoint(v, IN); fp.push(x, 1.05, z) }
    for (let i = 0; i < nv; i++) fi.push(0, 1 + ((i + 1) % nv), 1 + i)
    const fg = new THREE.BufferGeometry()
    fg.setAttribute('position', new THREE.Float32BufferAttribute(fp, 3)); fg.setIndex(fi)
    fixWinding(fg, null, new THREE.Vector3(0, 1, 0))
    fg.computeVertexNormals()
    B.add(mat.floor, fg)
  }

  // Reveals and glass for every opening cell.
  {
    const rev = [], gl = [], sc = []
    const P = (v, y, d) => { const [x, z] = ringPoint(v, d); return [x, y, z] }
    for (let j = 0; j < LEVELS.length - 1; j++) for (let i = 0; i < nv; i++) {
      const i2 = (i + 1) % nv
      const y0 = LEVELS[j].y, y1 = LEVELS[j + 1].y
      const kind = cellHole(V[i], V[i2], y0, y1)
      if (!kind) continue
      const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d)
      const gIn = kind === 'screen' ? 0.025 : 0.04
      quad(kind === 'screen' ? sc : gl, P(V[i], y0, gIn), P(V[i2], y0, gIn), P(V[i2], y1, gIn), P(V[i], y1, gIn))
      // reveal faces where the neighbour cell is solid
      const solid = (ii, jj) => jj < 0 || jj >= LEVELS.length - 1 || !cellHole(V[(ii + nv) % nv], V[(ii + 1 + nv) % nv], LEVELS[jj].y, LEVELS[jj + 1].y)
      if (solid(i, j - 1)) quad(rev, P(V[i], y0, 0), P(V[i2], y0, 0), P(V[i2], y0, IN), P(V[i], y0, IN))
      if (solid(i, j + 1)) quad(rev, P(V[i], y1, 0), P(V[i2], y1, 0), P(V[i2], y1, IN), P(V[i], y1, IN))
      if (solid(i - 1, j)) quad(rev, P(V[i], y0, 0), P(V[i], y1, 0), P(V[i], y1, IN), P(V[i], y0, IN))
      if (solid(i + 1, j)) quad(rev, P(V[i2], y0, 0), P(V[i2], y1, 0), P(V[i2], y1, IN), P(V[i2], y0, IN))
    }
    const mk = a => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.computeVertexNormals(); return g }
    B.add(mat.alu, mk(rev))
    B.add(mat.glass, mk(gl))
    B.add(mat.screen, mk(sc))
  }

  // Window gaskets / sash bars on the side windows, door outlines, gutters, grab handles.
  for (const s of [1, -1]) {
    const zo = s * (W + 0.004)
    for (const [a, b] of SIDE_WIN) {
      if (b - a > 0.8) B.add(mat.alu, new THREE.BoxGeometry(b - a, 0.035, 0.03), at((a + b) / 2, 2.44, s * (W - 0.03)))
      // rubber gasket ring proud of the skin
      for (const y of WIN_Y) B.add(mat.gasket, new THREE.BoxGeometry(b - a + 0.03, 0.022, 0.012), at((a + b) / 2, y + (y === WIN_Y[0] ? -0.008 : 0.008), zo))
      for (const x of [a, b]) B.add(mat.gasket, new THREE.BoxGeometry(0.022, WIN_Y[1] - WIN_Y[0] + 0.03, 0.012), at(x + (x === a ? -0.008 : 0.008), (WIN_Y[0] + WIN_Y[1]) / 2, zo))
    }
    for (const [a, b] of DOORS) {
      // door seams and the door frame
      for (const x of [a, b]) B.add(mat.gasket, new THREE.BoxGeometry(0.014, 1.86, 0.01), at(x, 0.98 + 0.93, zo))
      B.add(mat.gasket, new THREE.BoxGeometry(b - a, 0.014, 0.01), at((a + b) / 2, 2.84, zo))
      B.add(mat.alu, new THREE.BoxGeometry(b - a - 0.02, 0.05, 0.22), at((a + b) / 2, 0.93, s * (W - 0.09)))      // threshold
      for (const [wa, wb] of DOOR_WIN.filter(r => r[0] > a && r[1] < b)) {
        for (const y of DOOR_WIN_Y) B.add(mat.gasket, new THREE.BoxGeometry(wb - wa + 0.03, 0.022, 0.012), at((wa + wb) / 2, y, zo))
        for (const x of [wa, wb]) B.add(mat.gasket, new THREE.BoxGeometry(0.022, DOOR_WIN_Y[1] - DOOR_WIN_Y[0] + 0.03, 0.012), at(x, (DOOR_WIN_Y[0] + DOOR_WIN_Y[1]) / 2, zo))
      }
      // grab handles beside the doors
      B.add(mat.chrome, strut([a - 0.08, 1.25, s * (W + 0.04)], [a - 0.08, 1.85, s * (W + 0.04)], 0.012))
      // drip rail above the door
      B.add(mat.alu, new THREE.BoxGeometry(b - a + 0.2, 0.02, 0.03), at((a + b) / 2, 3.0, s * (W + 0.012)))
    }
    // Panel seams between the window piers, a thin molding on the colour break under the
    // windows, and rivet rows along the sole bar and the cant rail.
    {
      const edges = [...SIDE_WIN, ...DOORS].sort((p, q) => p[0] - q[0])
      for (let i = 0; i + 1 < edges.length; i++) {
        const x = (edges[i][1] + edges[i + 1][0]) / 2
        if (edges[i + 1][0] - edges[i][1] < 0.25) continue
        B.add(mat.gasket, new THREE.BoxGeometry(0.006, 1.86, 0.004), at(x, 2.02, s * (W + 0.001)))
      }
      const x0 = X_I + 0.3, x1 = X_F - D_F - 0.1
      B.add(mat.alu, new THREE.BoxGeometry(x1 - x0, 0.016, 0.01), at((x0 + x1) / 2, 1.72, s * (W + 0.004)))
      const rivet = new THREE.SphereGeometry(0.008, 5, 3)
      for (const y of [1.17, 2.97]) for (let x = x0; x <= x1; x += 0.11) {
        if (y < 2 && DOORS.some(([a, b]) => x > a - 0.03 && x < b + 0.03)) continue
        B.add(mat.alu, rivet, at(x, y, s * (W + 0.002)))
      }
    }
    // rain gutter along the roof edge
    B.add(mat.alu, new THREE.BoxGeometry(X_F - D_F - X_I - 0.4, 0.028, 0.03), at((X_F - D_F + X_I) / 2, 3.07, s * (W + 0.006)))
  }

  // Nose: headlight, tail lights, destination board, number, wipers, coupler, skirt.
  const noseX = (z, y) => { // x of the skin at the nose for given z, at wall height
    const d = y > 3.05 ? ROOF.find(r => r[0] >= y)?.[1] ?? 0 : 0
    const phi = Math.asin(Math.sign(z) * Math.min(1, Math.pow(Math.abs(z) / Math.max(1e-3, W - d), N_F / 2)))
    return ringPoint({ k: 'f', p: phi }, d)[0]
  }
  const head = M.lamp(new THREE.Color(1.0, 0.85, 0.62), 60); head.name = 'headlight'
  const tail = M.lamp(new THREE.Color(1.0, 0.06, 0.03), 0); tail.name = 'taillight'
  const dest = new THREE.MeshStandardMaterial({ map: destTexture(), emissiveMap: null, emissive: 0xffffff, emissiveIntensity: 0.0, roughness: 0.4 })
  dest.emissiveMap = dest.map; dest.emissiveIntensity = 1.6; dest.name = 'destBoard'
  {
    // headlight housing on the front of the roof dome, facing +x
    const hx = noseX(0, 3.1)
    const housing = new THREE.LatheGeometry([[0.0, -0.06], [0.15, -0.06], [0.16, 0.0], [0.155, 0.05], [0.13, 0.07]].map(p => new THREE.Vector2(p[0], p[1])), 20)
    B.add(mat.body === null ? mat.alu : mat.chrome, housing, at(hx - 0.02, 3.13, 0, 0, 0, -Math.PI / 2))
    const lens = new THREE.CircleGeometry(0.125, 20)
    B.add(head, lens, at(hx + 0.052, 3.13, 0, 0, Math.PI / 2, 0))
    // tail / marker lights low on the nose
    for (const z of [-0.8, 0.8]) {
      const x = noseX(z, 1.4)
      const ang = Math.atan2(z, 1) * 0.0
      const rim = new THREE.CylinderGeometry(0.085, 0.085, 0.05, 16)
      B.add(mat.chrome, rim, at(x + 0.01, 1.38, z, 0, ang, Math.PI / 2))
      B.add(tail, new THREE.CircleGeometry(0.07, 16), at(x + 0.037, 1.38, z, 0, Math.PI / 2, 0))
      B.add(head, new THREE.CircleGeometry(0.05, 12), at(x + 0.02, 1.58, z * 0.88, 0, Math.PI / 2, 0))
    }
    // destination board above the windscreen
    const bx = noseX(0, 2.88)
    const board = new THREE.PlaneGeometry(0.78, 0.2)
    B.add(dest, board, at(bx + 0.006, 2.86, 0, 0, Math.PI / 2, 0))
    B.add(mat.gasket, new THREE.BoxGeometry(0.02, 0.24, 0.84), at(bx - 0.003, 2.86, 0))
    // windscreen gaskets: thin black strip around each pane, following the curve
    for (const [za, zb] of SCREEN) {
      const pts = []
      for (let i = 0; i <= 10; i++) { const z = za + (zb - za) * i / 10; pts.push([noseX(z, 2) + 0.006, z]) }
      for (const y of SCREEN_Y) for (let i = 0; i < 10; i++) {
        const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]
        B.add(mat.gasket, strut([x0, y, z0], [x1, y, z1], 0.014, 5))
      }
      for (const [x, z] of [pts[0], pts[10]]) B.add(mat.gasket, strut([x, SCREEN_Y[0], z], [x, SCREEN_Y[1], z], 0.014, 5))
      // wiper
      const wz = (za + zb) / 2
      B.add(mat.gasket, strut([noseX(wz, 1.9) + 0.02, 1.86, wz + 0.25], [noseX(wz, 2.4) + 0.02, 2.45, wz - 0.05], 0.009, 5))
    }
    // number plate on the nose
    const nt = numberTexture(num)
    const nm = new THREE.MeshStandardMaterial({ map: nt, transparent: true, roughness: 0.4, alphaTest: 0.3 }); nm.name = 'numberFront'
    B.add(nm, new THREE.PlaneGeometry(0.42, 0.16), at(noseX(0, 1.2) + 0.008, 1.2, 0, 0, Math.PI / 2, 0))
    // side numbers
    const ns = new THREE.MeshStandardMaterial({ map: nt, transparent: true, roughness: 0.4, alphaTest: 0.3, polygonOffset: true, polygonOffsetFactor: -2 }); ns.name = 'numberSide'
    B.add(ns, new THREE.PlaneGeometry(0.5, 0.19), at(9.2, 1.42, W + 0.003, 0, 0, 0))
    B.add(ns, new THREE.PlaneGeometry(0.5, 0.19), at(9.2, 1.42, -W - 0.003, 0, Math.PI, 0))
    // anti-climber / bumper beam and the skirt following the nose curve
    const sk = []
    const skirtZ = []
    for (let i = 0; i <= 16; i++) skirtZ.push(-1.05 + 2.1 * i / 16)
    for (let i = 0; i < 16; i++) {
      const za = skirtZ[i], zb = skirtZ[i + 1]
      const xa = noseX(za, 1) - 0.06, xb = noseX(zb, 1) - 0.06
      sk.push(xa, 0.32, za, xb, 0.32, zb, xb + 0.06, 0.92, zb, xa, 0.32, za, xb + 0.06, 0.92, zb, xa + 0.06, 0.92, za)
    }
    const skg = new THREE.BufferGeometry(); skg.setAttribute('position', new THREE.Float32BufferAttribute(sk, 3))
    fixWinding(skg, null, new THREE.Vector3(1, 0, 0)); skg.computeVertexNormals()
    B.add(mat.under, skg)
    B.add(mat.bogie, new THREE.BoxGeometry(0.12, 0.12, 1.9), at(noseX(0, 1) - 0.02, 0.9, 0))
    // coupler
    B.add(mat.bogie, new THREE.BoxGeometry(0.7, 0.12, 0.14), at(X_F - 0.2, 0.6, 0))
    B.add(mat.bogie, new THREE.BoxGeometry(0.16, 0.22, 0.26), at(X_F + 0.12, 0.6, 0))
    // hoses
    for (const z of [-0.3, 0.3]) B.add(mat.rubber, tubeAlong([[X_F - 0.2, 0.75, z], [X_F + 0.02, 0.6, z * 1.1], [X_F - 0.05, 0.42, z * 1.2]], 0.02, 10, 5))
  }

  // Under-floor: frame, equipment boxes between the bogies.
  B.add(mat.under, new THREE.BoxGeometry(X_F - X_I - 1.4, 0.12, 2.2), at((X_F + X_I) / 2 - 0.3, 0.86, 0))
  const boxes = [[2.2, 1.3, 0.42, 1.6], [4.4, 1.6, 0.38, 1.9], [6.0, 1.1, 0.46, 1.5], [7.2, 0.7, 0.3, 1.7]]
  for (const [x, l, h, w] of boxes) B.add(mat.under, new RoundedBoxGeometry(l, h, w, 2, 0.03), at(x, 0.8 - h / 2, 0))
  B.add(mat.spring, new THREE.CylinderGeometry(0.17, 0.17, 1.2, 14), at(5.2, 0.58, 0.75, 0, 0, Math.PI / 2))  // air tank

  // Roof: AC units, roof walk, vents. Car-local positions, both cars get two units.
  for (const [x, l] of acUnits) {
    const ry = roofY(0) + 0.0
    const ac = new RoundedBoxGeometry(l, 0.34, 1.52, 3, 0.07)
    B.add(mat.roofEq, ac, at(x, 3.53 + 0.17, 0))
    // dark grille on the sides
    for (const s of [1, -1]) B.add(mat.darkRoof, new THREE.BoxGeometry(l - 0.5, 0.16, 0.01), at(x, 3.71, s * 0.765))
    // fan rings on top
    for (const fx of [-l / 4, l / 4]) B.add(mat.darkRoof, new THREE.CylinderGeometry(0.3, 0.3, 0.02, 20), at(x + fx, 3.875, 0))
    void ry
  }
  // roof walk boards and a horn
  B.add(mat.darkRoof, new THREE.BoxGeometry(X_F - X_I - 3.0, 0.03, 0.12), at((X_F + X_I) / 2, 3.565, 0.45))
  B.add(mat.chrome, new THREE.CylinderGeometry(0.06, 0.03, 0.3, 10), at(11.3, 3.47, -0.35, 0, 0, Math.PI / 2))

  // ---------------- interior
  const seatW = 0.48
  const seatRuns = [[3.8, 10.1], [0.55, 2.6], [11.25, 11.55]]
  for (const s of [1, -1]) {
    for (const [a, b] of seatRuns.slice(0, 2)) {
      const zc = s * (W - IN - seatW / 2)
      B.add(mat.seat, new RoundedBoxGeometry(b - a, 0.14, seatW, 2, 0.05), at((a + b) / 2, 1.44, zc))
      B.add(mat.under, new THREE.BoxGeometry(b - a, 0.36, 0.08), at((a + b) / 2, 1.23, s * (W - IN - seatW + 0.06)))
      B.add(mat.seat, new RoundedBoxGeometry(b - a, 0.42, 0.1, 2, 0.04), at((a + b) / 2, 1.73, s * (W - IN - 0.07), s * 0.12, 0, 0))
      // stanchions at the seat ends
      for (const x of [a, b]) B.add(mat.chrome, strut([x, 1.05, s * (W - IN - seatW)], [x, 2.62, s * (W - 0.55)], 0.016, 6))
    }
    // strap rails and straps
    B.add(mat.chrome, strut([0.6, 2.62, s * 0.62], [10.6, 2.62, s * 0.62], 0.016, 6))
    for (let x = 0.9; x < 10.4; x += 0.36) {
      B.add(mat.strap, new THREE.BoxGeometry(0.025, 0.2, 0.006), at(x, 2.5, s * 0.62))
      B.add(mat.strap, new THREE.TorusGeometry(0.055, 0.011, 5, 12), at(x, 2.34, s * 0.62))
    }
    // luggage rack above the windows
    B.add(mat.alu, new THREE.BoxGeometry(9.8, 0.02, 0.26), at(5.6, 2.8, s * (W - IN - 0.14)))
  }
  // ceiling light panels following the lining curve
  for (const s of [1, -1]) for (let x = 1.0; x < 11.4; x += 1.3) {
    const z = s * 0.42, d = W - 0.42 - IN
    const y = roofY(d) - 0.1 - 0.02
    B.add(mat.ceilLight, new THREE.BoxGeometry(1.15, 0.03, 0.13), at(x, y, z, s * 0.18, 0, 0))
  }
  // cab: console and partition
  B.add(mat.under, new RoundedBoxGeometry(0.5, 0.9, 1.4, 2, 0.05), at(X_F - 0.75, 1.5, 0))
  B.add(mat.lining, new THREE.BoxGeometry(0.04, 0.9, 0.9), at(X_F - 1.3, 1.5, -0.6))

  // passengers: simple capsules with heads, varied clothing (deterministic)
  let seed = num.charCodeAt(2) * 97 + 13
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const cloth = [0x23262c, 0x3b3f4a, 0x6a6058, 0x1d2a3e, 0x8a8478, 0x4e3a34, 0xc9c3b6, 0x2f3b2f]
  const skin = new THREE.Color(0x9a7258), hair = new THREE.Color(0x15120f)
  const person = (x, y, z, standing) => {
    const c = new THREE.Color(cloth[Math.floor(rnd() * cloth.length)])
    const h = standing ? 0.95 + rnd() * 0.15 : 0.42
    const r = 0.19 + rnd() * 0.04
    B.add(mat.people, new THREE.CapsuleGeometry(r, h, 4, 10), at(x, y + h / 2 + r, z), c)
    const hy = y + h + r * 2 + 0.1
    B.add(mat.people, new THREE.SphereGeometry(0.105, 10, 8), at(x, hy, z), skin)
    B.add(mat.people, new THREE.SphereGeometry(0.11, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), at(x - 0.01, hy + 0.012, z), hair)
    if (!standing) B.add(mat.people, new THREE.CapsuleGeometry(0.075, 0.38, 3, 6), at(x, y + 0.04, z - Math.sign(z) * 0.28, Math.PI / 2, 0, 0), c)
  }
  for (const s of [1, -1]) for (let x = 4.1; x < 9.9; x += 0.62) if (rnd() < 0.45) person(x, 1.47, s * (W - IN - 0.3), false)
  for (const s of [1, -1]) for (let x = 0.8; x < 2.5; x += 0.62) if (rnd() < 0.4) person(x, 1.47, s * (W - IN - 0.3), false)
  for (let i = 0; i < 4; i++) person(1.5 + rnd() * 8.5, 1.05, (rnd() - 0.5) * 0.8, true)
  person(X_F - 1.0, 1.05, 0.45, true)   // driver

  B.build(car)
  return { car, head, tail, dest }
}

// Make every triangle face away from the centre line (outward=true), toward it (false), or
// along `dir` when given.
function fixWinding(g, outward, dir = null) {
  const p = g.attributes.position, idx = g.index
  const n = idx ? idx.count : p.count
  const get = i => idx ? idx.getX(i) : i
  const A = new THREE.Vector3(), Bv = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3(), O = new THREE.Vector3()
  const swaps = []
  for (let t = 0; t < n; t += 3) {
    A.fromBufferAttribute(p, get(t)); Bv.fromBufferAttribute(p, get(t + 1)); C.fromBufferAttribute(p, get(t + 2))
    N.subVectors(Bv, A).cross(O.subVectors(C, A))
    if (N.lengthSq() < 1e-14) continue
    let ref
    if (dir) ref = dir
    else {
      // centroid relative to the car's centre line (x clamped into the straight part, y 2.2)
      const cx = (A.x + Bv.x + C.x) / 3, cy = (A.y + Bv.y + C.y) / 3, cz = (A.z + Bv.z + C.z) / 3
      const xc = Math.min(Math.max(cx, X_I + 1.3), X_F - 1.3)
      ref = O.set(cx - xc, cy - 2.2, cz)
      if (!outward) ref.negate()
    }
    if (N.dot(ref) < 0) swaps.push(t)
    if (dir === null && ref === O) O.set(0, 0, 0)
  }
  if (!swaps.length) return
  if (idx) {
    for (const t of swaps) { const a = idx.getX(t + 1); idx.setX(t + 1, idx.getX(t + 2)); idx.setX(t + 2, a) }
  } else {
    for (const t of swaps) for (let k = 0; k < 3; k++) {
      const a = p.getComponent(t + 1, k); p.setComponent(t + 1, k, p.getComponent(t + 2, k)); p.setComponent(t + 2, k, a)
    }
  }
}

// ---------------------------------------------------------------- running gear (unit frame)
function wheelsetGeometry() {
  // Wheel profile (radius, axial) with the flange on the inner (gauge) side, revolved about Y.
  const prof = [[0.07, -0.07], [0.13, -0.07], [0.15, -0.035], [0.33, -0.02], [0.37, -0.05], [WHEEL_R - 0.005, -0.06],
    [WHEEL_R, -0.06], [WHEEL_R - 0.008, 0.06], [WHEEL_R + 0.028, 0.065], [WHEEL_R + 0.028, 0.08], [0.37, 0.08],
    [0.33, 0.035], [0.15, 0.04], [0.13, 0.07], [0.07, 0.07]].map(p => new THREE.Vector2(p[0], p[1]))
  const parts = []
  for (const s of [1, -1]) {
    const w = new THREE.LatheGeometry(prof, 28)
    // flange (+axial in the profile) must point inward: toward z = 0
    w.applyMatrix4(new THREE.Matrix4().makeRotationX(s > 0 ? -Math.PI / 2 : Math.PI / 2))
    w.translate(0, 0, s * (GAUGE / 2 + 0.035))
    parts.push(w)
    // bolts on the disc so the rotation reads
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5
      const b = new THREE.CylinderGeometry(0.022, 0.022, 0.03, 6)
      b.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2))
      b.translate(Math.cos(a) * 0.24, Math.sin(a) * 0.24, s * (GAUGE / 2 + 0.035 + 0.04))
      parts.push(b)
    }
  }
  const axle = new THREE.CylinderGeometry(0.07, 0.07, 1.62, 12)
  axle.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 2))
  parts.push(axle)
  return mergeGeometries(parts.map(g => { const n = g.toNonIndexed(); n.deleteAttribute('uv'); return n }), false)
}

function buildBogies(B, mat) {
  const sideFrame = (() => {
    const s = new THREE.Shape()
    const L = WHEELBASE / 2 + 0.55
    s.moveTo(-L, 0.62); s.lineTo(-L + 0.15, 0.74)
    s.lineTo(-WHEELBASE / 2 - 0.2, 0.74); s.lineTo(-WHEELBASE / 2 - 0.12, 0.66); s.lineTo(-WHEELBASE / 2 + 0.12, 0.66); s.lineTo(-WHEELBASE / 2 + 0.25, 0.74)
    s.lineTo(-0.35, 0.74); s.lineTo(-0.25, 0.80); s.lineTo(0.25, 0.80); s.lineTo(0.35, 0.74)
    s.lineTo(WHEELBASE / 2 - 0.25, 0.74); s.lineTo(WHEELBASE / 2 - 0.12, 0.66); s.lineTo(WHEELBASE / 2 + 0.12, 0.66); s.lineTo(WHEELBASE / 2 + 0.2, 0.74)
    s.lineTo(L - 0.15, 0.74); s.lineTo(L, 0.62); s.lineTo(L - 0.1, 0.56)
    s.lineTo(0.5, 0.5); s.quadraticCurveTo(0, 0.38, -0.5, 0.5); s.lineTo(-L + 0.1, 0.56); s.closePath()
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.11, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1 })
    g.translate(0, 0, -0.055)
    return g
  })()
  const springPts = []
  for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 2 * 5; springPts.push([Math.cos(a) * 0.075, 0.55 + i / 60 * 0.12, Math.sin(a) * 0.075]) }
  const spring = tubeAlong(springPts, 0.014, 80, 5)
  for (const bx of [-BOGIE_X, 0, BOGIE_X]) {
    for (const s of [1, -1]) {
      const zf = s * 0.86
      B.add(mat.bogie, sideFrame, at(bx, 0, zf))
      for (const ax of [-WHEELBASE / 2, WHEELBASE / 2]) {
        B.add(mat.bogie, new RoundedBoxGeometry(0.3, 0.26, 0.2, 2, 0.03), at(bx + ax, WHEEL_R + 0.02, zf))
        B.add(mat.spring, spring, at(bx + ax - 0.08, 0, zf)); B.add(mat.spring, spring, at(bx + ax + 0.08, 0, zf))
        B.add(mat.under, new THREE.BoxGeometry(0.1, 0.2, 0.08), at(bx + ax + (ax > 0 ? -1 : 1) * (WHEEL_R + 0.06), 0.36, s * (GAUGE / 2 + 0.04)))  // brake shoe
        B.add(mat.chrome, new THREE.CylinderGeometry(0.06, 0.06, 0.03, 10), at(bx + ax, WHEEL_R, zf + s * 0.11, Math.PI / 2, 0, 0))  // axle cap
      }
      // bolster spring (air/coil)
      B.add(mat.rubber, new THREE.CylinderGeometry(0.16, 0.16, 0.14, 16), at(bx, 0.86, s * 0.72))
    }
    B.add(mat.bogie, new THREE.BoxGeometry(0.5, 0.2, 1.84), at(bx, 0.7, 0))     // bolster / cross beam
    B.add(mat.bogie, new THREE.BoxGeometry(0.12, 0.12, 1.7), at(bx - 0.6, 0.62, 0))
    B.add(mat.bogie, new THREE.BoxGeometry(0.12, 0.12, 1.7), at(bx + 0.6, 0.62, 0))
    B.add(mat.spring, new THREE.CylinderGeometry(0.11, 0.11, 0.26, 12), at(bx + 0.3, 0.55, 0.3, 0, 0, Math.PI / 2)) // brake cylinder
    if (bx === 0) {
      // articulation: a turntable ring under the joint
      B.add(mat.bogie, new THREE.CylinderGeometry(0.55, 0.6, 0.12, 24), at(0, 0.86, 0))
    }
  }
}

// Diamond (菱形) pantograph in unit coordinates, head touching the contact wire.
function buildPantograph(B, mat, px) {
  const yBase = 3.48, yFrame = 3.64
  const yTop = RAIL_TOP + CATENARY_HEIGHT - 0.07     // pan head bar centre
  const yMid = (yFrame + yTop) / 2
  const hx = 0.72
  // base frame on four insulators
  for (const dx of [-0.75, 0.75]) for (const dz of [-0.55, 0.55]) {
    const ins = new THREE.LatheGeometry([[0, 0], [0.07, 0], [0.07, 0.02], [0.1, 0.03], [0.06, 0.045], [0.1, 0.06], [0.06, 0.075], [0.1, 0.09], [0.05, 0.11], [0.05, 0.12], [0, 0.12]].map(p => new THREE.Vector2(p[0], p[1])), 12)
    B.add(mat.insulator, ins, at(px + dx, yBase, dz))
  }
  for (const dz of [-0.55, 0.55]) B.add(mat.pantoBlack, new THREE.BoxGeometry(1.7, 0.07, 0.08), at(px, yFrame, dz))
  for (const dx of [-0.75, 0.75]) B.add(mat.pantoBlack, new THREE.BoxGeometry(0.08, 0.07, 1.18), at(px + dx, yFrame, 0))
  // diamond frames on both sides
  for (const dz of [-0.42, 0.42]) {
    const bot = [px, yFrame + 0.04, dz], top = [px, yTop - 0.03, dz * 0.9]
    const l = [px - hx, yMid, dz], r = [px + hx, yMid, dz]
    B.add(mat.panto, strut(bot, l, 0.04)); B.add(mat.panto, strut(bot, r, 0.04))
    B.add(mat.panto, strut(l, top, 0.03)); B.add(mat.panto, strut(r, top, 0.03))
    // knee joints
    for (const k of [l, r]) B.add(mat.pantoBlack, new THREE.SphereGeometry(0.055, 10, 8), at(k[0], k[1], k[2]))
    // lower hinge arms down to the base frame
    B.add(mat.panto, strut([px - 0.3, yFrame + 0.03, dz], [px - 0.12, yFrame + 0.18, dz], 0.02))
    B.add(mat.panto, strut([px + 0.3, yFrame + 0.03, dz], [px + 0.12, yFrame + 0.18, dz], 0.02))
  }
  B.add(mat.panto, strut([px - hx, yMid, -0.42], [px - hx, yMid, 0.42], 0.03))
  B.add(mat.panto, strut([px + hx, yMid, -0.42], [px + hx, yMid, 0.42], 0.03))
  B.add(mat.panto, strut([px, yFrame + 0.04, -0.42], [px, yFrame + 0.04, 0.42], 0.03))
  B.add(mat.panto, strut([px, yTop - 0.03, -0.38], [px, yTop - 0.03, 0.38], 0.03))
  // springs / lowering cylinder
  B.add(mat.pantoBlack, strut([px + 0.55, yFrame + 0.04, 0], [px + 0.25, yFrame + 0.28, 0], 0.035))
  // pan heads: two collector bars across the track with bent horns; the carbon strip top
  // is at the contact wire height.
  for (const dx of [-0.11, 0.11]) {
    B.add(mat.panto, new THREE.BoxGeometry(0.07, 0.07, 1.1), at(px + dx, yTop, 0))
    B.add(mat.pantoBlack, new THREE.BoxGeometry(0.035, 0.035, 1.0), at(px + dx, yTop + 0.0425 - 0.006 + 0.0, 0))
    for (const s of [1, -1]) B.add(mat.panto, tubeAlong([[px + dx, yTop, s * 0.5], [px + dx, yTop + 0.01, s * 0.66], [px + dx, yTop - 0.08, s * 0.8], [px + dx, yTop - 0.2, s * 0.84]], 0.024, 10, 6))
  }
  for (const s of [1, -1]) B.add(mat.panto, strut([px - 0.11, yTop - 0.03, s * 0.3], [px + 0.11, yTop - 0.03, s * 0.3], 0.015))
  // feeder cable from the pantograph to the roof
  B.add(mat.pantoBlack, tubeAlong([[px - 0.75, yFrame, 0.55], [px - 1.0, 3.66, 0.6], [px - 1.6, 3.6, 0.55]], 0.018, 10, 5))
}

// Gangway bellows between the cars.
function buildBellows(B, mat) {
  for (let i = 0; i < 9; i++) {
    const x = -X_I + i * (2 * X_I) / 8
    const big = i % 2 === 0
    const sh = roundRectShape(big ? 1.32 : 1.24, big ? 2.36 : 2.3, 0.18)
    sh.holes.push(roundRectShape(1.0, 2.0, 0.12))
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: false })
    g.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2))
    B.add(mat.rubber, g, at(x - 0.022, 2.12, 0))
  }
  // floor plate and the outer cover strip
  B.add(mat.under, new THREE.BoxGeometry(2 * X_I + 0.1, 0.05, 1.2), at(0, 0.97, 0))
}

// ---------------------------------------------------------------- public
export function createTrain(scene) {
  const mat = makeMaterials()
  const group = new THREE.Group()
  group.name = 'enoden'
  group.position.set(0, RAIL_TOP, TRACK_Z)

  const A = buildCar(mat, '305', [[2.2, 3.0], [9.55, 2.6]])   // car A, nose toward -X
  const Bc = buildCar(mat, '355', [[3.0, 3.3], [8.7, 3.1]])  // car B, nose toward +X
  A.car.rotation.y = Math.PI
  const carA = new THREE.Group(), carB = new THREE.Group()
  carA.add(A.car); carB.add(Bc.car)
  group.add(carA, carB)

  const U = new Bucket()
  buildBogies(U, mat)
  buildPantograph(U, mat, -PANTO_X)
  buildBellows(U, mat)
  U.build(group)

  const wsGeo = wheelsetGeometry()
  const wheels = new THREE.InstancedMesh(wsGeo, mat.wheel, 6)
  wheels.castShadow = wheels.receiveShadow = true
  wheels.userData.dynamic = true
  wheels.name = 'train:wheels'
  const axles = []
  for (const bx of [-BOGIE_X, 0, BOGIE_X]) for (const ax of [-WHEELBASE / 2, WHEELBASE / 2]) axles.push(bx + ax)
  group.add(wheels)

  group.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.userData.dynamic = true; o.frustumCulled = true } })
  scene.add(group)

  const mtx = new THREE.Matrix4(), rot = new THREE.Quaternion(), zAxis = new THREE.Vector3(0, 0, 1), pos = new THREE.Vector3()
  function update(t) {
    const st = trainState(t)
    const x = st.x
    group.position.x = x
    group.visible = Math.abs(x) < 330
    // wheels roll with distance travelled
    const ang = -x / WHEEL_R
    rot.setFromAxisAngle(zAxis, ang)
    for (let i = 0; i < axles.length; i++) {
      pos.set(axles[i], WHEEL_R, 0)
      mtx.compose(pos, rot, _s)
      wheels.setMatrixAt(i, mtx)
    }
    wheels.instanceMatrix.needsUpdate = true
    // body: small roll and vertical vibration, scaled by speed, from rail joints and wind
    const v = st.speed / 6.5
    for (const [g, ph] of [[carA, 0], [carB, 1.7]]) {
      const n1 = Math.sin(x * 0.61 + ph) * 0.6 + Math.sin(x * 1.37 + ph * 2.1) * 0.4
      const n2 = Math.sin(x * 0.23 + ph * 0.7) * 0.7 + Math.sin(t * 2.3 + ph) * 0.3
      g.position.y = 0.004 * v * n1 + 0.002 * Math.sin(t * 11 + ph)
      g.rotation.x = 0.0035 * v * n2
      g.rotation.z = 0.0008 * v * n1
    }
    // lights: headlight and destination board on the leading nose, tail lights on the trailing
    const leadB = st.dir > 0
    Bc.head.emissiveIntensity = leadB ? 60 : 0
    A.head.emissiveIntensity = leadB ? 0 : 60
    Bc.tail.emissiveIntensity = leadB ? 0 : 25
    A.tail.emissiveIntensity = leadB ? 25 : 0
    return { alarm: st.alarm, gate: st.gate, fromLeft: st.fromLeft, fromRight: st.fromRight, x: st.x, dir: st.dir, speed: st.speed }
  }
  update(0)
  return { update, group }
}
