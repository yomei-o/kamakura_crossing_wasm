// Crossing equipment and street furniture around 鎌倉高校前1号踏切:
// warning posts (警報機) with flashing lamps and direction indicators, gate machines (遮断機)
// with animated arms, the control cabinet, railway fences, the single-track catenary,
// concrete utility poles with sagging power / telephone wires, the curve mirror, road signs,
// the Route 134 signals and direction sign, sea-wall railing and street lamps.
//
// Static parts are merged per material (one draw call each); repeated small parts are
// instanced. Only the gate arms, the lamp lenses and the LED arrows are dynamic.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  ROAD_HALF, PAVE_W, SEAWALL_Z, CATENARY_HEIGHT, SLOPE, slopeHeight, groundHeight,
} from './world.js'
import { M, paint, uvMetres } from './materials.js'
import { tex } from './props/textures.js'

const PI = Math.PI
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
function T(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
  return new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(s, s, s))
}
const mul = (...ms) => ms.reduce((a, b) => a.clone().multiply(b))

// ---------------------------------------------------------------------------------------
// Geometry helpers. UVs are in metres so tiled textures (stripes) keep their real size.
const boxG = (w, h, d) => uvMetres(new THREE.BoxGeometry(w, h, d), 'box')
function cylG(rt, rb, h, seg = 12, open = false, t0 = 0, tl = PI * 2) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open, t0, tl)
  const uv = g.attributes.uv, c = 2 * PI * Math.max(rt, rb)
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * c, uv.getY(i) * h)
  return g
}
// Cylinder with its axis along +Z (discs, lamp housings), centred on the origin.
const cylZ = (r, len, seg = 16, r2 = r) => cylG(r2, r, len, seg).rotateX(PI / 2)
// Straight pipe between two points.
function pipe(a, b, r, seg = 8) {
  const d = b.clone().sub(a), len = d.length()
  const g = cylG(r, r, len, seg)
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()))
  const m = a.clone().add(b).multiplyScalar(0.5)
  return g.translate(m.x, m.y, m.z)
}
function tube(points, r, radial = 4) {
  const curve = new THREE.CatmullRomCurve3(points)
  return new THREE.TubeGeometry(curve, Math.max(4, points.length * 2), r, radial, false)
}
// Points of a hanging wire from a to b with mid-span sag (parabola ~ catenary).
function sagPoints(a, b, sag, n = 14) {
  const pts = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    pts.push(a.clone().lerp(b, t).add(V(0, -4 * sag * t * (1 - t), 0)))
  }
  return pts
}
function shapeFace(shape) {
  const g = new THREE.ShapeGeometry(shape, 24)
  g.computeBoundingBox()
  const bb = g.boundingBox, p = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (p.getY(i) - bb.min.y) / (bb.max.y - bb.min.y))
  return g
}
function shapeBack(shape) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: false, curveSegments: 24 })
  return g.translate(0, 0, -0.013)
}
const shapes = {
  circle: r => new THREE.Shape().absarc(0, 0, r, 0, PI * 2, false),
  rect: (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.closePath(); return s },
  invTri: a => { const h = a * Math.sqrt(3) / 2, s = new THREE.Shape(); s.moveTo(-a / 2, h / 3); s.lineTo(0, -2 * h / 3); s.lineTo(a / 2, h / 3); s.closePath(); return s },
  diamond: d => { const s = new THREE.Shape(); s.moveTo(0, d); s.lineTo(-d, 0); s.lineTo(0, -d); s.lineTo(d, 0); s.closePath(); return s },
}

// Collects geometry per material and merges it into one mesh per material.
class Batch {
  constructor() { this.map = new Map() }
  add(mat, geo, m4) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone()
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k)
    if (!g.attributes.normal) g.computeVertexNormals()
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
    g.clearGroups(); g.morphAttributes = {}
    if (m4) g.applyMatrix4(m4)
    if (!this.map.has(mat)) this.map.set(mat, [])
    this.map.get(mat).push(g)
  }
  build(parent, { cast = true, receive = true, dynamic = false, name = 'props' } = {}) {
    const out = []
    for (const [mat, list] of this.map) {
      const geo = mergeGeometries(list, false)
      if (!geo) { console.error('props: merge failed for', mat.name); continue }
      geo.computeBoundingSphere()
      const mesh = new THREE.Mesh(geo, mat)
      mesh.castShadow = cast; mesh.receiveShadow = receive
      mesh.name = `${name}:${mat.name}`
      if (dynamic) mesh.userData.dynamic = true
      parent.add(mesh); out.push(mesh)
    }
    this.map.clear()
    return out
  }
}

function instanced(parent, geo, mat, matrices, name) {
  const im = new THREE.InstancedMesh(geo, mat, matrices.length)
  matrices.forEach((m, i) => im.setMatrixAt(i, m))
  im.castShadow = im.receiveShadow = true
  im.name = name
  im.computeBoundingSphere()
  parent.add(im)
  return im
}

// ---------------------------------------------------------------------------------------
export function buildProps(world) {
  const root = new THREE.Group()
  root.name = 'props'
  world.add(root)

  // ----- materials (shared) -----
  const stripeMat = (t, period, name) => {
    t.repeat.set(1 / period, 1 / period)
    const m = M.paintedMetal(0xffffff, 0.5); m.map = t; m.name = name
    return m
  }
  const faceMat = (t, name, rough = 0.42) => {
    const m = paint(0xffffff, { rough, weather: { salt: 0.25, grime: 0.25 }, name }); m.map = t
    return m
  }
  const lens = (c) => { const m = M.lamp(c, 0.05); m.color.set(0x2a0705); m.roughness = 0.12; return m }
  const ledArrow = () => {
    const m = M.lamp(0xff7a18, 0.04); m.emissiveMap = arrowTex; m.color.set(0x0a0a0a); m.name = 'ledArrow'
    return m
  }
  const arrowTex = tex.arrowLED()
  const m = {
    diag: stripeMat(tex.diag(), 0.7, 'hazardDiag'),
    band: stripeMat(tex.band(), 0.9, 'hazardBand'),
    redWhite: stripeMat(tex.redWhite(), 0.25, 'redWhite'),
    yellow: M.paintedMetal(0xe2aa10, 0.5),
    black: M.paintedMetal(0x161616, 0.5),
    hood: (() => { const h = M.paintedMetal(0x121212, 0.55); h.side = THREE.DoubleSide; h.name = 'hood'; return h })(),
    dark: M.paintedMetal(0x2c2f31, 0.45),
    signal: M.paintedMetal(0x45494b, 0.5),
    galv: M.galvanised(),
    steel: M.paintedMetal(0x7d8384, 0.5),
    cabinet: M.paintedMetal(0xbfc3c1, 0.48),
    white: M.paintedMetal(0xe6e4dc, 0.5),
    orange: M.paintedMetal(0xd9541c, 0.45),
    porcelain: paint(0xd9d6cc, { rough: 0.25, weather: { grime: 0.3, salt: 0.2 }, name: 'porcelain' }),
    insBrown: paint(0x5a2e1c, { rough: 0.22, weather: { grime: 0.3 }, name: 'insulatorBrown' }),
    pole: paint(0xaba69c, { rough: 0.88, weather: { streaks: 0.6, grime: 0.45, moss: 0.15, salt: 0.25 }, name: 'concretePole' }),
    concrete: M.concrete(),
    cable: M.cable(),
    copper: M.copper(),
    mirror: M.mirror(),
    lensOff: paint(0x141818, { rough: 0.15, name: 'lensOff' }),
    lampA: lens(0xff1c0c), lampB: lens(0xff1c0c),
    arrL: ledArrow(), arrR: ledArrow(),
    sigGreen: M.lamp(0x18e0b0, 22), sigRed: M.lamp(0xff2010, 22),
    streetLamp: M.lamp(0xffc98a, 0.6),
  }
  m.lampA.name = 'lampA'; m.lampB.name = 'lampB'
  m.mirror.userData.weather = undefined
  const signs = {
    noParking: faceMat(tex.noParking(), 'sign:noParking'),
    pedestrian: faceMat(tex.pedestrian(), 'sign:pedestrian'),
    stop: faceMat(tex.stop(), 'sign:stop'),
    crossing: faceMat(tex.crossingAhead(), 'sign:crossingAhead'),
    isect: faceMat(tex.intersectionName(), 'sign:intersection'),
    route: faceMat(tex.routeSign(), 'sign:route134'),
    sticker: faceMat(tex.cabinetSticker(), 'sticker', 0.6),
    label: faceMat(tex.cabinetLabel(), 'label', 0.6),
    sos: faceMat(tex.sosButton(), 'sos', 0.5),
    grill: faceMat(tex.speakerGrill(), 'grill', 0.7),
    vent: faceMat(tex.cabinetVent(), 'vent', 0.5),
    plate: faceMat(tex.polePlate(17), 'polePlate', 0.6),
  }

  const S = new Batch()   // static, casts + receives
  const D = new Batch()   // dynamic emissive lenses / LED panels
  const W = new Batch()   // wires: cast only
  const pivots = []

  // ===================================================================================
  // 踏切警報機 — warning post. F: frame at ground; lamps face both ±Z. roadDir: side the road is on (±1 in X).
  function warningPost(F, roadDir) {
    S.add(m.concrete, boxG(0.56, 0.25, 0.56), mul(F, T(0, 0.025, 0)))
    S.add(m.diag, boxG(0.3, 0.5, 0.3), mul(F, T(0, 0.4, 0)))
    S.add(m.black, boxG(0.34, 0.03, 0.34), mul(F, T(0, 0.665, 0)))
    S.add(m.diag, cylG(0.06, 0.06, 2.7, 14), mul(F, T(0, 0.65 + 1.35, 0)))
    S.add(m.black, cylG(0.068, 0.068, 0.06, 14), mul(F, T(0, 3.33, 0)))
    // crossbuck 踏切警標
    for (const s of [-1, 1]) S.add(m.diag, boxG(1.12, 0.16, 0.025), mul(F, T(0, 3.08, 0.085, 0, 0, s * 0.64)))
    S.add(m.black, cylZ(0.035, 0.06), mul(F, T(0, 3.08, 0.1)))
    S.add(m.black, boxG(0.1, 0.12, 0.08), mul(F, T(0, 3.08, 0.04)))
    // lamp crossbar and twin lamps on both faces
    S.add(m.black, boxG(0.76, 0.07, 0.07), mul(F, T(0, 2.45, 0)))
    for (const face of [1, -1]) {
      const Ff = mul(F, T(0, 2.45, 0, 0, face > 0 ? 0 : PI, 0))
      for (const side of [-1, 1]) {
        const L = mul(Ff, T(side * 0.265, 0, 0))
        S.add(m.black, cylZ(0.205, 0.02, 28), mul(L, T(0, 0, 0.05)))
        S.add(m.dark, cylZ(0.125, 0.13, 20), mul(L, T(0, 0, 0.125)))
        S.add(m.hood, cylG(0.142, 0.142, 0.24, 18, true, PI / 2, PI).rotateX(PI / 2), mul(L, T(0, 0, 0.22)))
        const lg = new THREE.SphereGeometry(0.17, 20, 6, 0, PI * 2, 0, 0.75).rotateX(PI / 2).translate(0, 0, -0.17 * Math.cos(0.75))
        D.add(side < 0 ? m.lampA : m.lampB, lg, mul(L, T(0, 0, 0.19)))
      }
      // direction indicator 方向指示器 panels
      const Fi = mul(F, T(0, 2.08, 0, 0, face > 0 ? 0 : PI, 0))
      const pl = new THREE.PlaneGeometry(0.17, 0.12)
      const pr = pl.clone(); const uv = pr.attributes.uv
      for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
      D.add(face > 0 ? m.arrL : m.arrR, pl, mul(Fi, T(-0.1, 0, 0.0665)))
      D.add(face > 0 ? m.arrR : m.arrL, pr, mul(Fi, T(0.1, 0, 0.0665)))
      // speaker (electronic bell) on both faces
      S.add(m.dark, boxG(0.16, 0.16, 0.1), mul(F, T(0, 2.82, face * 0.11)))
      S.add(signs.grill, new THREE.PlaneGeometry(0.13, 0.13), mul(F, T(0, 2.82, face * 0.161, 0, face > 0 ? 0 : PI, 0)))
    }
    S.add(m.black, boxG(0.44, 0.17, 0.13), mul(F, T(0, 2.08, 0)))
    S.add(m.black, boxG(0.46, 0.025, 0.17), mul(F, T(0, 2.175, 0)))
    // emergency button box 非常ボタン facing the road
    const Fs = mul(F, T(roadDir * 0.07, 1.4, 0, 0, roadDir * PI / 2, 0))
    S.add(m.white, boxG(0.18, 0.26, 0.1), mul(Fs, T(0, 0, 0.05)))
    S.add(signs.sos, new THREE.PlaneGeometry(0.16, 0.225), mul(Fs, T(0, 0, 0.101)))
    // cable conduit down the post into the base
    S.add(m.steel, pipe(V(0.075, 0.65, -0.03), V(0.075, 2.4, -0.03), 0.014), F)
  }

  // ===================================================================================
  // 遮断機 — gate machine; the arm extends along local +X and lifts about local Z.
  function gate(F, L) {
    S.add(m.concrete, boxG(0.7, 0.25, 0.56), mul(F, T(0, 0.025, 0)))
    S.add(m.diag, boxG(0.42, 0.6, 0.36), mul(F, T(0, 0.45, 0)))
    S.add(m.yellow, boxG(0.46, 0.06, 0.4), mul(F, T(0, 0.78, 0)))
    S.add(m.black, boxG(0.12, 0.14, 0.1), mul(F, T(0, 0.86, 0.2)))
    S.add(m.black, cylZ(0.03, 0.12), mul(F, T(0, 0.92, 0.24)))
    const g = new THREE.Group()
    const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3()
    mul(F, T(0, 0.92, 0.3)).decompose(p, q, s)
    g.position.copy(p); g.quaternion.copy(q)
    root.add(g)
    const pivot = new THREE.Group(); pivot.rotation.z = 1.5; g.add(pivot); pivots.push(pivot)
    const A = new Batch()
    const armLen = L - 0.18
    A.add(m.band, cylG(0.032, 0.044, armLen, 12).rotateZ(-PI / 2), T(0.18 + armLen / 2, 0, 0))
    A.add(m.black, cylZ(0.075, 0.1, 18), T(0, 0, 0))
    A.add(m.black, boxG(0.3, 0.1, 0.07), T(0.12, 0, 0))
    A.add(m.black, boxG(0.55, 0.05, 0.05), T(-0.27, 0, 0))
    A.add(m.dark, boxG(0.13, 0.26, 0.11), T(-0.5, -0.03, 0))
    A.add(m.dark, boxG(0.13, 0.26, 0.11), T(-0.36, -0.03, 0))
    A.add(m.black, cylG(0.034, 0.034, 0.03, 10).rotateZ(-PI / 2), T(L + 0.005, 0, 0))   // end cap
    A.build(pivot, { dynamic: true, name: 'gateArm' })
  }

  // ===================================================================================
  // Crossing layout. Track on z = 0; land side z > 0.
  warningPost(T(-4.35, 0, 3.12), 1)
  warningPost(T(4.35, 0, -3.12), -1)
  gate(T(-4.2, 0, 2.45), 3.95)
  gate(T(4.2, 0, 2.45, 0, PI, 0), 3.95)
  gate(T(-4.2, 0, -2.45), 3.95)
  gate(T(4.2, 0, -2.45, 0, PI, 0), 3.95)

  // 踏切制御箱 — grey control cabinets right of the crossing on the land side.
  {
    const cz = 3.4
    S.add(m.concrete, boxG(1.7, 0.5, 0.75), T(5.62, -0.2, cz))
    const cab = (x, w, h, d) => {
      S.add(m.cabinet, boxG(w, h, d), T(x, 0.05 + 0.08 + h / 2, cz))
      S.add(m.dark, boxG(w - 0.04, 0.08, d - 0.04), T(x, 0.09, cz))
      S.add(m.cabinet, boxG(w + 0.07, 0.04, d + 0.1), T(x, 0.13 + h + 0.02, cz + 0.02))
      S.add(m.dark, boxG(0.006, h - 0.12, 0.006), T(x, 0.13 + h / 2, cz + d / 2 + 0.003))
      S.add(m.dark, boxG(0.025, 0.12, 0.03), T(x + w * 0.38, 0.13 + h * 0.55, cz + d / 2 + 0.015))
      S.add(signs.vent, new THREE.PlaneGeometry(w * 0.6, 0.22), T(x, 0.13 + 0.25, cz + d / 2 + 0.002))
      return 0.13 + h
    }
    cab(5.22, 0.72, 1.42, 0.5)
    cab(5.97, 0.62, 1.1, 0.46)
    S.add(signs.sticker, new THREE.PlaneGeometry(0.27, 0.36), T(5.13, 1.12, cz + 0.252))
    S.add(signs.label, new THREE.PlaneGeometry(0.3, 0.19), T(5.97, 0.95, cz + 0.232))
    // conduits to the track
    S.add(m.steel, pipe(V(5.4, 0.1, cz - 0.2), V(5.4, -0.25, 2.6), 0.04), null)
    S.add(m.steel, pipe(V(5.4, -0.25, 2.6), V(4.0, -0.25, 2.0), 0.04), null)
  }

  // ===================================================================================
  // Railway fences either side of the track, outside the crossing.
  {
    const posts = []
    const postG = cylG(0.03, 0.03, 1.15, 8)
    for (const [z, base] of [[3.0, -0.36], [-3.18, -0.36]]) {
      for (const sx of [-1, 1]) {
        const x0 = sx * 4.95, x1 = sx * 150
        for (let x = x0; Math.abs(x) <= 150; x += sx * 2.0) posts.push(T(x, base + 0.575, z))
        for (const h of [0.32, 0.68, 1.04]) S.add(m.galv, pipe(V(x0, base + h, z), V(x1, base + h, z), 0.022, 8))
      }
    }
    instanced(root, postG, m.galv, posts, 'fencePosts')
  }

  // Railing on top of the left retaining wall, following its rising cap.
  {
    const wallTop = z => slopeHeight(z) + 2.6 + 1.6 * (z - 4) / 116
    const x = -ROAD_HALF - PAVE_W - 0.55
    const bars = [], posts = []
    for (let z = 4.3; z < 72; z += 0.13) bars.push(T(x, wallTop(z) + 0.5, z))
    for (let z = 4.3; z < 72; z += 2.0) posts.push(T(x, wallTop(z) + 0.55, z))
    instanced(root, cylG(0.011, 0.011, 1.0, 5), m.galv, bars, 'wallRailBars')
    instanced(root, cylG(0.028, 0.028, 1.1, 8), m.galv, posts, 'wallRailPosts')
    for (const h of [0.08, 1.02]) {
      const pts = []
      for (let z = 4.3; z <= 72; z += 2) pts.push(V(x, wallTop(z) + h, z))
      S.add(m.galv, tube(pts, h > 0.5 ? 0.024 : 0.016, 8))
    }
  }

  // Sea-wall railing (posts + two pipes) along the shore.
  {
    const posts = [], caps = []
    const z = SEAWALL_Z - 0.22, base = 0.2
    for (let x = -150; x <= 150; x += 3.0) { posts.push(T(x, base + 0.52, z)); caps.push(T(x, base + 1.06, z)) }
    instanced(root, cylG(0.048, 0.05, 1.04, 10), m.galv, posts, 'seaRailPosts')
    instanced(root, new THREE.SphereGeometry(0.055, 10, 6, 0, PI * 2, 0, PI / 2), m.galv, caps, 'seaRailCaps')
    for (const h of [0.55, 0.98]) S.add(m.galv, pipe(V(-150, base + h, z + 0.05), V(150, base + h, z + 0.05), 0.025, 8))
    // a few short concrete bollards at the crossing approach on the seaside pavement
    for (const x of [-2.4, -0.8, 0.8, 2.4]) S.add(m.white, cylG(0.09, 0.1, 0.8, 12), T(x, 0.15 + 0.4, -17.25))
  }

  // ===================================================================================
  // Catenary: 架線柱 on the land side, cantilevers, messenger + contact wire, droppers.
  {
    const poleZ = 2.45, base = -0.36
    const xs = [-140, -95, -50, -6.4, 6.6, 50, 95, 140]
    const yC = CATENARY_HEIGHT, yM = CATENARY_HEIGHT + 0.95
    const sup = []
    xs.forEach((x, i) => {
      const near = Math.abs(x) < 10
      S.add(m.concrete, cylG(0.2, 0.22, 0.4, 12), T(x, base - 0.1, poleZ))
      S.add(near ? m.diag : m.galv, cylG(0.085, 0.11, 7.2, 12), T(x, base + 3.6, poleZ))
      S.add(m.galv, cylG(0.095, 0.095, 0.05, 12), T(x, base + 7.2, poleZ))
      const st = i % 2 ? 0.2 : -0.2
      // upper (messenger) pipe and lower (registration) pipe, diagonal stay
      S.add(m.galv, pipe(V(x, 6.3, poleZ), V(x, 6.3, st - 0.25), 0.032))
      S.add(m.galv, pipe(V(x, 5.3, poleZ), V(x, 5.3, st + 0.05), 0.028))
      S.add(m.galv, pipe(V(x, 5.32, poleZ - 0.05), V(x, 6.28, 0.6), 0.022))
      for (const y of [6.3, 5.3]) S.add(m.insBrown, cylZ(0.055, 0.28, 12), T(x, y, poleZ - 0.3))
      for (const y of [6.3, 5.3]) for (let k = 0; k < 4; k++) S.add(m.insBrown, cylZ(0.075, 0.02, 12), T(x, y, poleZ - 0.2 - k * 0.065))
      // messenger hanger + clamp, steady arm down to the contact wire
      S.add(m.insBrown, cylG(0.04, 0.04, 0.22, 10), T(x, 6.15, st))
      S.add(m.galv, pipe(V(x, 5.3, st + 0.05), V(x + 0.7, yC + 0.02, st), 0.012))
      // feeder bracket at the pole top
      S.add(m.galv, pipe(V(x, 6.65, poleZ), V(x, 6.65, poleZ + 0.45), 0.02))
      S.add(m.porcelain, cylG(0.05, 0.06, 0.16, 10), T(x, 6.75, poleZ + 0.4))
      sup.push({ x, st })
    })
    for (let i = 0; i + 1 < sup.length; i++) {
      const a = sup[i], b = sup[i + 1], span = b.x - a.x
      const sag = 0.6 * (span / 45) ** 2 + 0.03
      // contact wire (nearly straight) and messenger (sagging)
      W.add(m.copper, tube([V(a.x + 0.7, yC, a.st), V(b.x + 0.7, yC, b.st)], 0.0075))
      W.add(m.cable, tube(sagPoints(V(a.x, yM, a.st), V(b.x, yM, b.st), sag, 16), 0.008))
      W.add(m.cable, tube(sagPoints(V(a.x, 6.83, poleZ + 0.4), V(b.x, 6.83, poleZ + 0.4), sag * 1.3 + 0.1, 16), 0.012))
      const n = Math.max(1, Math.round(span / 5))
      for (let k = 1; k < n; k++) {
        const t = k / n
        const x = a.x + span * t, z = a.st + (b.st - a.st) * t
        const ym = yM - 4 * sag * t * (1 - t)
        W.add(m.cable, pipe(V(x, ym, z), V(x, yC, z), 0.003, 4))
      }
    }
  }

  // ===================================================================================
  // Concrete utility poles (電柱) and their wires.
  let plateN = 0
  function utilityPole(x, z, opts = {}) {
    const y0 = groundHeight(x, z)
    const ang = opts.ang ?? 0                       // rotation of the crossarm frame about Y
    const F = T(x, y0, z, 0, ang, 0)
    const rAt = h => 0.175 - 0.075 * (h + 0.5) / 12.5
    S.add(m.pole, cylG(0.1, 0.175, 12.5, 16), mul(F, T(0, 5.75, 0)))
    S.add(m.pole, cylG(0.06, 0.1, 0.12, 16), mul(F, T(0, 12.06, 0)))
    // step bolts 足場ボルト
    let alt = 0
    for (let h = 2.5; h < 10.4; h += 0.45, alt++) {
      const a = (alt % 2 ? 0.4 : 0.4 + PI), r = rAt(h)
      const d = V(Math.cos(a), 0, Math.sin(a))
      S.add(m.galv, pipe(d.clone().multiplyScalar(r - 0.02).setY(h), d.clone().multiplyScalar(r + 0.2).setY(h), 0.011, 5), F)
    }
    // HV crossarm (along local Z) with braces and pin insulators
    S.add(m.galv, boxG(0.08, 0.08, 1.8), mul(F, T(0, 11.35, 0)))
    for (const s of [-1, 1]) S.add(m.galv, pipe(V(0, 10.85, 0), V(0, 11.32, s * 0.62), 0.014, 5), F)
    const hv = []
    for (const dz of [-0.78, 0.78]) {
      S.add(m.porcelain, cylG(0.045, 0.07, 0.16, 10), mul(F, T(0, 11.47, dz)))
      S.add(m.porcelain, cylG(0.05, 0.05, 0.03, 10), mul(F, T(0, 11.57, dz)))
      hv.push(V(0, 11.6, dz).applyMatrix4(F))
    }
    S.add(m.porcelain, cylG(0.045, 0.07, 0.16, 10), mul(F, T(0, 12.2, 0)))
    hv.splice(1, 0, V(0, 12.3, 0).applyMatrix4(F))
    // LV crossarm
    S.add(m.galv, boxG(0.07, 0.07, 1.0), mul(F, T(0, 9.65, 0)))
    const lv = []
    for (const dz of [-0.42, 0.42]) {
      S.add(m.porcelain, cylG(0.04, 0.055, 0.12, 10), mul(F, T(0, 9.75, dz)))
      lv.push(V(0, 9.83, dz).applyMatrix4(F))
    }
    // telecom cable clamps
    const c1 = V(0, 7.35, 0.28).applyMatrix4(F), c2 = V(0, 6.85, -0.26).applyMatrix4(F)
    S.add(m.galv, boxG(0.06, 0.08, 0.3), mul(F, T(0, 7.4, 0.15)))
    S.add(m.galv, boxG(0.06, 0.08, 0.28), mul(F, T(0, 6.9, -0.14)))
    for (const h of [7.4, 6.9, 9.65, 11.35]) S.add(m.galv, cylG(rAt(h) + 0.012, rAt(h) + 0.012, 0.06, 16), mul(F, T(0, h, 0)))
    if (opts.transformer) {
      S.add(m.signal, cylG(0.27, 0.27, 0.85, 18), mul(F, T(0, 8.45, 0.55)))
      S.add(m.signal, cylG(0.29, 0.29, 0.05, 18), mul(F, T(0, 8.9, 0.55)))
      S.add(m.galv, boxG(0.08, 0.5, 0.35), mul(F, T(0, 8.45, 0.25)))
      for (const dx of [-0.12, 0, 0.12]) S.add(m.porcelain, cylG(0.025, 0.035, 0.16, 8), mul(F, T(dx, 9.0, 0.55)))
      for (const dx of [-0.2, 0.2]) S.add(m.porcelain, cylG(0.03, 0.03, 0.3, 8), mul(F, T(dx, 10.4, 0.22)))
      for (const dx of [-0.2, 0.2]) W.add(m.cable, tube([V(dx, 10.25, 0.22), V(dx * 0.7, 9.6, 0.5), V(dx * 0.5, 9.05, 0.55)].map(p => p.applyMatrix4(F)), 0.008))
    }
    if (opts.coil) {
      // spare cable coils hanging below the telecom clamps (as in the reference)
      for (const [h, r] of [[7.0, 0.32], [6.75, 0.26]]) {
        const tg = new THREE.TorusGeometry(r, 0.014, 5, 28)
        S.add(m.cable, tg, mul(F, T(0, h - r * 0.4, 0.45, 0.25, 0, 0.2)))
      }
      S.add(m.cable, tube([V(0.16, 9.6, 0.05), V(0.17, 6, 0.05), V(0.17, 2.6, 0.05)].map(p => p.applyMatrix4(F)), 0.022), null)
      S.add(m.galv, cylG(0.04, 0.04, 2.2, 8), mul(F, T(0.18, 1.5, 0.05)))
    }
    if (opts.streetLight) {
      const d = opts.streetLight
      S.add(m.galv, tube([V(0, 7.6, 0), V(d * 0.7, 8.0, 0), V(d * 1.6, 8.05, 0)].map(p => p.applyMatrix4(F)), 0.035, 8))
      S.add(m.steel, boxG(0.55, 0.1, 0.24), mul(F, T(d * 1.75, 8.02, 0)))
      S.add(m.streetLamp, new THREE.PlaneGeometry(0.42, 0.16).rotateX(PI / 2), mul(F, T(d * 1.75, 7.965, 0)))
    }
    // number plate facing the road
    const pa = opts.plateAng ?? 0, pr = rAt(2.2) + 0.006
    S.add(signs.plate, new THREE.PlaneGeometry(0.11, 0.33), mul(F, T(Math.sin(pa) * pr, 2.2, Math.cos(pa) * pr, 0, pa, 0)))
    plateN++
    return { hv, lv, c1, c2 }
  }
  const wireSpan = (a, b, r, k = 1) => {
    const len = a.distanceTo(b)
    W.add(m.cable, tube(sagPoints(a, b, (0.016 * len + 0.08) * k, Math.max(8, Math.round(len / 2.5))), r))
  }
  // The fat black telecom cable of the photos (光・メタル多対ケーブル): a thick sheath lashed to a
  // steel messenger by a spiral wire, hanging deep between the poles.
  const heavyCable = (a, b, sag) => {
    const len = a.distanceTo(b), n = Math.max(12, Math.round(len / 1.2))
    const mPts = sagPoints(a, b, sag, n)
    const cPts = mPts.map(p => p.clone().add(V(0, -0.07, 0)))
    W.add(m.cable, tube(mPts, 0.006))
    W.add(m.cable, tube(cPts, 0.042, 7))
    // lashing wire: a helix around cable + messenger, ~0.45 m pitch
    const curve = new THREE.CatmullRomCurve3(cPts), turns = Math.round(len / 0.45), hel = []
    const along = b.clone().sub(a).setY(0).normalize(), side = V(-along.z, 0, along.x)
    for (let i = 0; i <= turns * 8; i++) {
      const t = i / (turns * 8), ph = i / 8 * PI * 2, p = curve.getPointAt(t)
      hel.push(p.add(side.clone().multiplyScalar(Math.cos(ph) * 0.05)).add(V(0, 0.03 + Math.sin(ph) * 0.07, 0)))
    }
    W.add(m.cable, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hel), hel.length, 0.0035, 3, false))
  }
  const connect = (A, B, extra = 1, heavy = false) => {
    for (let i = 0; i < 3; i++) wireSpan(A.hv[i], B.hv[i], 0.011, extra)
    for (let i = 0; i < 2; i++) wireSpan(A.lv[i], B.lv[i], 0.013, extra * 1.15)
    if (heavy) heavyCable(A.c1, B.c1, 0.05 * A.c1.distanceTo(B.c1) + 0.1)
    else wireSpan(A.c1, B.c1, 0.03, extra * 1.35)
    wireSpan(A.c2, B.c2, 0.02, extra * 1.25)
  }
  {
    // land-side line along the foot of the hill (z = 4.6) and the line along Route 134 (z = -4.4)
    const land = [-130, -97, -63, -30, 4.4, 38, 72, 106, 140].map(x => ({ x, p: utilityPole(x, 4.6, { transformer: x === -30 || x === 72, coil: x === 4.4, plateAng: x === 4.4 ? -PI / 2 : 0 }) }))
    const sea = [-120, -82, -44, -4.6, 34, 72, 110].map(x => ({ x, p: utilityPole(x, -4.4, { transformer: x === 34, streetLight: x === -4.6 ? 1 : 0, plateAng: 0 }) }))
    for (const line of [land, sea]) for (let i = 0; i + 1 < line.length; i++) connect(line[i].p, line[i + 1].p, 1, line === sea)
    // the span crossing over the railway from the right-hand land pole to the left sea pole
    const L = land.find(l => l.x === 4.4).p, Sp = sea.find(s => s.x === -4.6).p
    for (let i = 0; i < 3; i++) wireSpan(L.hv[i], Sp.hv[2 - i], 0.011, 0.8)
    wireSpan(L.c1, Sp.c1, 0.032, 1.2)
    wireSpan(L.lv[0], Sp.lv[1], 0.013, 1.0)
    // service drops from that pole to a small 引込柱 in the garden on the right
    const sx = 6.3, sz = 9.5, sy = slopeHeight(sz) + 0.1
    S.add(m.galv, cylG(0.05, 0.065, 6.2, 10), T(sx, sy + 3.1, sz))
    S.add(m.galv, boxG(0.05, 0.05, 0.5), T(sx, sy + 5.9, sz))
    for (const [a, dz, r, k] of [[L.lv[0], -0.2, 0.01, 3.5], [L.lv[1], 0.2, 0.01, 3.2], [L.c2, 0, 0.012, 2.6]]) {
      const b = V(sx, sy + 5.95, sz + dz)
      const len = a.distanceTo(b)
      W.add(m.cable, tube(sagPoints(a, b, 0.06 * len * k / 3, 12), r))
    }
    // drooping drops into the houses left of the road from the -30 pole
    const P30 = land.find(l => l.x === -30).p
    for (const [tx, tz] of [[-22, 8.2], [-36, 8.6]]) {
      const b = V(tx, 5.2, tz)
      W.add(m.cable, tube(sagPoints(P30.lv[0], b, 0.5, 12), 0.009))
    }
    void sea
  }

  // ===================================================================================
  // カーブミラー — round convex mirror on an orange post, right side of the slope road.
  {
    const x = 4.32, z = 6.3
    const F = T(x, groundHeight(x, z), z, 0, -0.38, 0)
    S.add(m.concrete, cylG(0.09, 0.1, 0.12, 12), mul(F, T(0, 0.02, 0)))
    S.add(m.orange, cylG(0.038, 0.038, 2.78, 12), mul(F, T(0, 1.39, 0)))
    S.add(m.redWhite, cylG(0.041, 0.041, 0.5, 12), mul(F, T(0, 1.15, 0)))
    S.add(m.orange, cylG(0.042, 0.042, 0.04, 12), mul(F, T(0, 2.8, 0)))
    S.add(m.orange, boxG(0.08, 0.16, 0.12), mul(F, T(0, 2.56, 0.05)))
    const Fm = mul(F, T(0, 2.56, 0.12))
    const th = Math.asin(0.3)
    // No reflections in the software renderer: the mirror glows with a painted view instead.
    const mg = new THREE.SphereGeometry(1, 36, 6, 0, PI * 2, 0, th).rotateX(PI / 2).translate(0, 0, -Math.cos(th))
    const mp = mg.attributes.position, muv = mg.attributes.uv
    for (let i = 0; i < mp.count; i++) muv.setXY(i, mp.getX(i) / 0.6 + 0.5, mp.getY(i) / 0.6 + 0.5)
    const mv = new THREE.MeshStandardMaterial({ color: 0x0b0c0d, emissive: 0xffffff, emissiveMap: tex.mirrorView(), emissiveIntensity: 1.5, roughness: 0.06, metalness: 0 })
    mv.name = 'mirrorView'
    S.add(mv, mg, Fm)
    S.add(m.orange, new THREE.TorusGeometry(0.308, 0.024, 8, 40), mul(Fm, T(0, 0, 0.01)))
    S.add(m.orange, cylZ(0.31, 0.06, 32, 0.27), mul(Fm, T(0, 0, -0.03)))
    S.add(m.orange, cylG(0.335, 0.335, 0.1, 24, true, PI / 2 + 0.5, PI - 1.0).rotateX(PI / 2), mul(Fm, T(0, 0, 0.04)))
  }

  // ===================================================================================
  // Road signs on galvanised posts.
  function signPost(x, z, ry, h, faces) {
    const y0 = groundHeight(x, z)
    const F = T(x, y0, z, 0, ry, 0)
    S.add(m.concrete, cylG(0.08, 0.09, 0.12, 10), mul(F, T(0, 0.02, 0)))
    S.add(m.galv, cylG(0.03, 0.03, h, 10), mul(F, T(0, h / 2, 0)))
    S.add(m.galv, new THREE.SphereGeometry(0.032, 10, 5, 0, PI * 2, 0, PI / 2), mul(F, T(0, h, 0)))
    for (const f of faces) {
      const FF = mul(F, T(0, f.y, 0.045))
      S.add(m.galv, shapeBack(f.shape), FF)
      S.add(f.mat, shapeFace(f.shape), mul(FF, T(0, 0, 0.002)))
      for (const dy of [-f.clamp, f.clamp]) S.add(m.galv, boxG(0.08, 0.035, 0.05), mul(F, T(0, f.y + dy, 0.015)))
    }
  }
  // Positions recovered from the opening frame of the reference video.
  signPost(-4.25, 9.6, 0, 2.75, [{ shape: shapes.circle(0.3), mat: signs.noParking, y: 2.4, clamp: 0.15 }])
  signPost(-4.15, 6.8, 0, 2.9, [{ shape: shapes.rect(0.6, 0.6), mat: signs.pedestrian, y: 2.5, clamp: 0.18 }])
  signPost(-4.4, 34, 0, 2.6, [{ shape: shapes.diamond(0.43), mat: signs.crossing, y: 2.15, clamp: 0.18 }])
  signPost(4.4, 40, 0.0, 2.6, [{ shape: shapes.diamond(0.43), mat: signs.crossing, y: 2.15, clamp: 0.18 }])
  signPost(9.4, -17.55, 0, 2.9, [{ shape: shapes.rect(0.6, 0.6), mat: signs.pedestrian, y: 2.5, clamp: 0.18 }])
  signPost(5.6, -5.0, PI, 2.9, [{ shape: shapes.rect(0.6, 0.6), mat: signs.pedestrian, y: 2.5, clamp: 0.18 }])

  // Two notice boards on the right-hand pavement just above the crossing (as in the photos):
  // aluminium frames on twin posts, facing up the hill.
  {
    const maps = [faceMat(tex.noticeMap(), 'notice:map', 0.5), faceMat(tex.noticeManners(), 'notice:manners', 0.5)]
    ;[[3.9, 5.35, -0.1], [4.25, 3.95, 0.05]].forEach(([x, z, ry], i) => {
      const F = T(x, groundHeight(x, z), z, 0, ry, 0)
      for (const dx of [-0.24, 0.24]) S.add(m.galv, boxG(0.05, 2.05, 0.05), mul(F, T(dx, 1.02, 0)))
      S.add(m.steel, boxG(0.6, 0.8, 0.04), mul(F, T(0, 1.55, 0.03)))
      S.add(maps[i], new THREE.PlaneGeometry(0.54, 0.74), mul(F, T(0, 1.55, 0.052)))
      S.add(m.steel, boxG(0.64, 0.04, 0.09), mul(F, T(0, 1.97, 0.04)))
    })
  }

  // ===================================================================================
  // Route 134 signals (horizontal 3-lamp LED heads) and the direction sign.
  function signalHead(F, lit) {
    S.add(m.signal, boxG(1.2, 0.38, 0.14), F)
    S.add(m.signal, boxG(1.26, 0.44, 0.02), mul(F, T(0, 0, -0.08)))
    ;[-0.4, 0, 0.4].forEach((dx, i) => {
      const mat = i === lit ? (i === 0 ? m.sigGreen : m.sigRed) : m.lensOff
      S.add(mat, new THREE.CircleGeometry(0.13, 24), mul(F, T(dx, 0, 0.072)))
      S.add(m.hood, cylG(0.155, 0.155, 0.12, 16, true, PI / 2, PI).rotateX(PI / 2), mul(F, T(dx, 0, 0.13)))
    })
    S.add(m.galv, boxG(0.06, 0.3, 0.06), mul(F, T(0, 0.33, -0.02)))
  }
  function pedSignal(F, red = true) {
    S.add(m.signal, boxG(0.32, 0.64, 0.18), F)
    S.add(red ? m.sigRed : m.lensOff, new THREE.PlaneGeometry(0.24, 0.24), mul(F, T(0, 0.16, 0.091)))
    S.add(red ? m.lensOff : m.sigGreen, new THREE.PlaneGeometry(0.24, 0.24), mul(F, T(0, -0.16, 0.091)))
    for (const dy of [0.16, -0.16]) S.add(m.hood, cylG(0.15, 0.15, 0.1, 12, true, PI / 2, PI).rotateX(PI / 2), mul(F, T(0, dy + 0.02, 0.13)))
  }
  function signalPole(x, z, h) {
    S.add(m.concrete, cylG(0.2, 0.22, 0.2, 12), T(x, 0.05, z))
    S.add(m.galv, cylG(0.09, 0.12, h, 14), T(x, h / 2, z))
    S.add(m.galv, cylG(0.1, 0.1, 0.04, 14), T(x, h, z))
  }
  {
    // Nothing hangs over the mouth of the slope (the reference's view to the sea is open): the
    // corner poles only carry the heads for Route 134 traffic, side-on to the walker.
    const xl = -6.7, zl = -4.75
    signalPole(xl, zl, 6.2)
    signalHead(T(xl - 0.2, 4.7, zl, 0, -PI / 2, 0), 0)
    const xr = 5.7, zr = -4.75
    signalPole(xr, zr, 6.0)
    signalHead(T(xr + 0.2, 4.6, zr, 0, PI / 2, 0), 0)
    // seaside pole by the R134 zebra: ped signal facing the land side and a head for 134
    const xs = 9.0, zs = -17.75
    signalPole(xs, zs, 6.0)
    S.add(m.galv, pipe(V(xs, 5.6, zs), V(xs, 5.6, zs + 4.2), 0.065, 10))
    signalHead(T(xs, 5.25, zs + 3.6, 0, PI / 2, 0), 0)
    pedSignal(T(xs, 2.75, zs + 0.2), true)
    // overhead direction sign (F-type) further west on the seaside
    const xd = 26, zd = -17.8
    signalPole(xd, zd, 6.9)
    S.add(m.galv, pipe(V(xd, 6.6, zd), V(xd, 6.6, zd + 6.0), 0.1, 12))
    S.add(m.galv, pipe(V(xd, 6.15, zd), V(xd, 6.15, zd + 5.6), 0.05, 10))
    const Fs = T(xd + 0.08, 5.65, zd + 4.0, 0, PI / 2, 0)
    S.add(m.galv, boxG(2.66, 1.56, 0.05), mul(Fs, T(0, 0, -0.03)))
    S.add(signs.route, new THREE.PlaneGeometry(2.6, 1.5), mul(Fs, T(0, 0, 0.001)))
  }

  // ===================================================================================
  // Street lamps along the seaside pavement of Route 134 (golden hour: very dim).
  {
    for (let x = -116; x <= 140; x += 32) {
      const y0 = 0.15, z = -17.6
      S.add(m.concrete, cylG(0.18, 0.2, 0.15, 12), T(x, y0 + 0.02, z))
      S.add(m.galv, cylG(0.065, 0.09, 7.8, 12), T(x, y0 + 3.9, z))
      S.add(m.galv, tube([V(x, y0 + 7.6, z), V(x, y0 + 8.15, z + 0.6), V(x, y0 + 8.25, z + 1.6), V(x, y0 + 8.2, z + 2.0)], 0.045, 8))
      S.add(m.steel, boxG(0.3, 0.12, 0.62), T(x, y0 + 8.16, z + 2.2))
      S.add(m.streetLamp, new THREE.PlaneGeometry(0.24, 0.5).rotateX(PI / 2), T(x, y0 + 8.095, z + 2.2))
    }
  }

  // ===================================================================================
  S.build(root, { name: 'props' })
  D.build(root, { dynamic: true, name: 'propsLamp', cast: false })
  W.build(root, { cast: true, receive: false, name: 'wires' })

  const smooth = (a, b, k) => a + (b - a) * k
  let lampLevel = [0, 0], arrowLevel = [0, 0], angle = 1.5
  return {
    update(t, state) {
      const alarm = !!state?.alarm
      // ~50 flashes/min per lamp, alternating left/right (0.6 s each)
      const phase = Math.floor(t / 0.6) % 2
      const tgtA = alarm && phase === 0 ? 1 : 0, tgtB = alarm && phase === 1 ? 1 : 0
      // LED lamps still have a short rise/fall; keep it snappy
      lampLevel = [smooth(lampLevel[0], tgtA, 0.6), smooth(lampLevel[1], tgtB, 0.6)]
      m.lampA.emissiveIntensity = 0.05 + 50 * lampLevel[0]
      m.lampB.emissiveIntensity = 0.05 + 50 * lampLevel[1]
      const l = alarm && state?.fromLeft ? 1 : 0, r = alarm && state?.fromRight ? 1 : 0
      arrowLevel = [l, r]
      m.arrL.emissiveIntensity = 0.04 + 16 * arrowLevel[0]
      m.arrR.emissiveIntensity = 0.04 + 16 * arrowLevel[1]
      const g = THREE.MathUtils.clamp(state?.gate ?? 0, 0, 1)
      angle = (1 - g) * 1.5
      for (const p of pivots) p.rotation.z = angle
    },
  }
}
