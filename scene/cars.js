// Cars driving along Route 134 (two narrow lanes: nobody parks here). Each car is a bevelled
// side profile extruded across its width, a cabin with glass, wheels, lamps and number plates,
// merged per material into its own group; update(t) moves the groups round a loop.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { R134 } from './world.js'
import { paint, M } from './materials.js'

// Body types. Lengths along x from the front bumper (local x = 0, the car faces -X), heights
// from the road. kei: tall wagon like the one in the reference; hatch: compact.
//   L, W (half width), H (roof), bonnet: [length, height at the screen base], screen: run of
//   the windscreen, belt: window sill height, tail: lean of the tailgate (m over the glass).
const BODIES = {
  kei: { L: 3.395, W: 0.737, H: 1.75, bonnet: [0.62, 1.0], screen: 0.6, belt: 1.02, tail: 0.06, wheel: 0.28, wb: [0.62, 3.05] },
  hatch: { L: 3.95, W: 0.845, H: 1.5, bonnet: [0.95, 0.93], screen: 0.85, belt: 0.95, tail: 0.3, wheel: 0.31, wb: [0.78, 3.28] },
}

const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }

// Lofted shell: cross-sections (rounded rectangles with tumblehome) along x, shrinking to a
// point at both ends through rounded rings. Each quad is labelled body / glass / blackout by
// where it is, so window openings, pillars and the shell share one smooth surface.
function shell(B) {
  const { L, W, H, belt } = B
  const [bl, bh] = B.bonnet
  const xs = [], ring = 72
  // stations: rounded end rings, then the body
  const endRings = [[0, 0], [0.002, 0.6], [0.008, 0.85], [0.022, 0.95], [0.05, 0.99], [0.1, 1]]
  for (const [d, k] of endRings) xs.push([d, k])
  for (let i = 1; i < 90; i++) { const x = 0.12 + (L - 0.24) * i / 90; xs.push([x, 1]) }
  for (let i = endRings.length - 1; i >= 0; i--) xs.push([L - endRings[i][0], endRings[i][1]])
  const top = x => {
    // bonnet rises a little to the screen base, screen to the roof, roof drops slightly, tailgate
    const xr = L - B.tail
    const bon = bh - 0.13 + 0.13 * ss(-0.05, bl, x)
    const scr = bh + (H - bh) * ss(bl, bl + B.screen, x)
    return x < bl ? bon : x < bl + B.screen ? scr : x < xr ? H - 0.03 * (x - bl - B.screen) / (xr - bl - B.screen) : H - 0.03 - 0.25 * ((x - xr) / B.tail) ** 2
  }
  const bottom = x => 0.22 + 0.08 * (1 - ss(0, 0.5, x)) + 0.1 * ss(L - 0.5, L, x)
  const pos = [], lab = []
  const halfW = (y, x) => {
    const tum = Math.max(0, y - belt) * 0.16                   // tumblehome above the sill
    const plan = Math.pow(1 - Math.pow(Math.abs((x - L / 2) / (L / 2)), 8), 1 / 8)   // plan-view rounding
    return (W - tum) * (0.9 + 0.1 * plan)
  }
  for (const [x, k] of xs) {
    const y0 = bottom(x), y1 = top(x), ym = (y0 + y1) / 2, hh = (y1 - y0) / 2
    for (let j = 0; j < ring; j++) {
      const a = j / ring * Math.PI * 2
      const c = Math.cos(a), s = Math.sin(a)
      const n = 5
      const sy = Math.sign(s) * Math.pow(Math.abs(s), 2 / n), sz = Math.sign(c) * Math.pow(Math.abs(c), 2 / n)
      const y = ym + sy * hh
      const z = sz * halfW(y, x)
      // end rings shrink toward the section's centre
      pos.push(x, ym + (y - ym) * k + (1 - k) * 0.0, z * k)
    }
  }
  const nx = xs.length
  const idx = { body: [], glass: [], black: [] }
  const P = i => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]]
  const winX0 = bl + 0.04, winX1 = L - 0.05
  const pillars = B === BODIES.kei ? [[1.62, 1.72], [2.72, 2.84]] : [[1.95, 2.05], [3.05, 3.25]]
  for (let i = 0; i + 1 < nx; i++) for (let j = 0; j < ring; j++) {
    const a = i * ring + j, b = i * ring + (j + 1) % ring, c = a + ring, d = b + ring
    const q = [P(a), P(b), P(c), P(d)]
    const cx = (q[0][0] + q[3][0]) / 2, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, cz = (q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4
    const yTop = top(cx), hw = halfW(cy, cx)
    // facing of the quad
    const e1 = [q[3][0] - q[0][0], q[3][1] - q[0][1], q[3][2] - q[0][2]], e2 = [q[1][0] - q[2][0], q[1][1] - q[2][1], q[1][2] - q[2][2]]
    const nn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
    const nl = Math.hypot(...nn) || 1, fx = nn[0] / nl, fy = nn[1] / nl, fz = nn[2] / nl
    let L_ = 'body'
    const sideFace = Math.abs(fz) > 0.75
    const inBand = cy > belt + 0.02 && cy < yTop - 0.085
    if (sideFace && inBand && cx > winX0 + 0.05 && cx < winX1 - 0.12) {
      L_ = pillars.some(([p0, p1]) => cx > p0 && cx < p1) ? 'black' : 'glass'
    } else if (sideFace && inBand && cx >= bl - 0.04 && cx <= winX0 + 0.05) L_ = 'black'          // A pillar
    else if (!sideFace && cx > bl + 0.02 && cx < bl + B.screen - 0.02 && Math.abs(cz) < hw - 0.09 && cy > belt) L_ = 'glass'  // windscreen
    else if (!sideFace && Math.abs(fx) > 0.5 && fx > 0 && cx > L - B.tail - 0.1 && Math.abs(cz) < hw - 0.12 && cy > belt + 0.06 && cy < H - 0.08) L_ = 'glass'  // tailgate
    idx[L_].push(a, c, b, b, c, d)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex([...idx.body, ...idx.glass, ...idx.black])
  g.computeVertexNormals()
  const part = list => { const p = new THREE.BufferGeometry(); p.setAttribute('position', g.attributes.position); p.setAttribute('normal', g.attributes.normal); p.setIndex(list); return p }
  return { body: part(idx.body), glass: part(idx.glass), black: part(idx.black), top, halfW, bottom }
}

export function buildCars(world, restT = -1) {
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0b1013, roughness: 0.03, metalness: 0, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false })
  glass.name = 'carGlass'
  const tyre = paint(0x1a1a1a, { rough: 0.9, name: 'tyre' })
  const rim = paint(0x7c8083, { rough: 0.35, metal: 0.8, name: 'wheelRim' })
  const chrome = paint(0xd8dcde, { rough: 0.12, metal: 1, name: 'carChrome' })
  const lens = paint(0xe9eef0, { rough: 0.05, metal: 0.3, name: 'carLens' })
  const tailLens = paint(0x9a1410, { rough: 0.1, name: 'carTailLens' })
  const amber = paint(0xd07a12, { rough: 0.15, name: 'carAmber' })
  const plateK = paint(0xe7c21c, { rough: 0.45, name: 'plateKei' })
  const plateW = paint(0xe8e6dc, { rough: 0.45, name: 'plateWhite' })
  const trim = paint(0x161718, { rough: 0.55, name: 'carTrim' })
  const cabin = paint(0x141414, { rough: 0.85, name: 'carInterior', side: THREE.BackSide })
  const seat = paint(0x303234, { rough: 0.9, name: 'carSeat' })
  const skin = paint(0x8a6b55, { rough: 0.8, name: 'driver' })
  let lists
  const add = (mat, g, m4, smooth = false) => {
    g = g.index && !smooth ? g.toNonIndexed() : g.clone()
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k)
    if (g.index) g = g.toNonIndexed()
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
    if (!g.attributes.normal) g.computeVertexNormals()
    g.applyMatrix4(m4)
    if (!lists.has(mat)) lists.set(mat, [])
    lists.get(mat).push(g)
  }
  const bodies = {}
  const bodyMat = c => bodies[c] ?? (bodies[c] = paint(c, { rough: 0.22, metal: 0.15, weather: { grime: 0.12, salt: 0.08 }, name: 'carPaint' }))
  const shells = { kei: shell(BODIES.kei), hatch: shell(BODIES.hatch) }

  // Traffic: per lane a fixed speed and uneven gaps, looping over x in [-LOOP/2, LOOP/2].
  // The loop's ends are far out of sight (and hidden cars would not be exported at all), so
  // every car stays visible and simply wraps round.
  const LOOP = 360
  const lanes = [
    { z: R134.z0 + 3.0, dir: 1, v: 12.5, cars: [[0, 'kei', 0xe9e8e3], [38, 'kei', 0xc9c2a8], [61, 'kei', 0x1b1c1e], [105, 'kei', 0x5d6266], [150, 'kei', 0xf2f1ec], [190, 'kei', 0xe6e6e2], [232, 'kei', 0x8a1d22], [300, 'kei', 0xa9b4a0]] },
    { z: R134.z1 - 3.0, dir: -1, v: 11.5, cars: [[20, 'kei', 0x2a2d31], [55, 'kei', 0x9fa4a8], [92, 'kei', 0xeeeeea], [130, 'kei', 0x7a1f22], [168, 'kei', 0xd9dbd8], [215, 'kei', 0x2b2c2e], [270, 'kei', 0xf0efea], [318, 'kei', 0xb9b3a6]] },
  ]
  const root = new THREE.Group()
  root.name = 'cars'
  const movers = []
  for (const lane of lanes) for (const [x0, kind, colour] of lane.cars) {
    const P = BODIES[kind]
    lists = new Map()
    // Car frame: front at local x = 0 pointing -X; centred on its length.
    const F = new THREE.Matrix4().makeTranslation(-P.L / 2, 0, 0)
    const at = (px, py, pz) => F.clone().multiply(new THREE.Matrix4().makeTranslation(px, py, pz))
    const S = shells[kind], I = new THREE.Matrix4()
    add(bodyMat(colour), S.body, F, true)
    add(glass, S.glass, F, true)
    add(trim, S.black, F, true)
    const { L, W, H, belt, wheel } = P
    const y0 = S.bottom(L / 2)
    // Cabin: dark lining seen through the glass, seats, a driver (right-hand drive).
    add(cabin, new THREE.BoxGeometry(L - P.bonnet[0] - 0.45, H - belt - 0.05, 2 * S.halfW(H - 0.15, L / 2) - 0.2), at(P.bonnet[0] + (L - P.bonnet[0]) / 2 + 0.05, belt + (H - belt - 0.05) / 2 - 0.08, 0))
    for (const sx of [P.bonnet[0] + 0.85, P.bonnet[0] + 1.75]) for (const sz of [-0.33, 0.33]) {
      if (sx > L - 0.4) continue
      add(seat, new THREE.BoxGeometry(0.12, 0.6, 0.46), at(sx + 0.25, belt + 0.12, sz))
      add(seat, new THREE.BoxGeometry(0.1, 0.2, 0.24), at(sx + 0.27, belt + 0.55, sz))
    }
    add(skin, new THREE.SphereGeometry(0.1, 10, 8), at(P.bonnet[0] + 0.95, belt + 0.43, 0.33))
    add(trim, new THREE.SphereGeometry(0.105, 10, 8, 0, Math.PI * 2, 0, 1.4), at(P.bonnet[0] + 0.96, belt + 0.45, 0.33))
    // Wheels: tyre, alloy rim with five spokes, hub; arch liner ring on the body side.
    for (const wx of P.wb) for (const s of [-1, 1]) {
      const zf = s * (W - 0.01)
      add(tyre, new THREE.CylinderGeometry(wheel, wheel, 0.17, 24).rotateX(Math.PI / 2), at(wx, wheel, zf - s * 0.075))
      add(tyre, new THREE.TorusGeometry(wheel - 0.045, 0.045, 6, 24), at(wx, wheel, zf + s * 0.008))
      add(rim, new THREE.CircleGeometry(wheel - 0.1, 20).rotateY(s > 0 ? 0 : Math.PI), at(wx, wheel, zf + s * 0.03))
      for (let k = 0; k < 5; k++) {
        const a = k / 5 * Math.PI * 2 + 0.3
        add(trim, new THREE.CircleGeometry(0.04, 8).rotateY(s > 0 ? 0 : Math.PI), at(wx + Math.cos(a) * 0.105, wheel + Math.sin(a) * 0.105, zf + s * 0.033))
      }
      add(chrome, new THREE.CircleGeometry(0.035, 12).rotateY(s > 0 ? 0 : Math.PI), at(wx, wheel, zf + s * 0.036))
      add(trim, new THREE.RingGeometry(wheel + 0.005, wheel + 0.06, 24, 1, 0, Math.PI).rotateY(s > 0 ? 0 : Math.PI), at(wx, wheel, s * (S.halfW(wheel + 0.1, wx) + 0.004)))
    }
    // Front: headlamps (clear lens over chrome reflector), grille, lower intake, plate.
    const yl = S.top(0.05) - 0.1
    for (const s of [-1, 1]) {
      const z = s * (W - 0.2)
      add(chrome, new THREE.BoxGeometry(0.03, 0.1, 0.27), at(0.035, yl, z))
      add(lens, new THREE.BoxGeometry(0.02, 0.12, 0.3), at(0.022, yl, z))
      add(amber, new THREE.BoxGeometry(0.02, 0.03, 0.1), at(0.025, yl - 0.08, s * (W - 0.12)))
      // tail lamps on the rear corners, up the D pillar on the kei
      const th = kind === 'kei' ? 0.32 : 0.14
      add(tailLens, new THREE.BoxGeometry(0.03, th, 0.16), at(L - 0.02, belt - 0.05 + th / 2 - 0.1, s * (W - 0.1)))
      // door mirrors on the A pillar base
      add(bodyMat(colour), new THREE.BoxGeometry(0.1, 0.11, 0.16), at(P.bonnet[0] + 0.08, belt + 0.07, s * (W + 0.07)))
      add(trim, new THREE.BoxGeometry(0.06, 0.03, 0.1), at(P.bonnet[0] + 0.1, belt + 0.01, s * (W + 0.0)))
      // door handles
      for (const hx of [P.bonnet[0] + 0.9, P.bonnet[0] + 1.85]) if (hx < L - 0.5) add(trim, new THREE.BoxGeometry(0.16, 0.03, 0.01), at(hx, belt - 0.08, s * (S.halfW(belt - 0.08, hx) + 0.003)))
    }
    add(trim, new THREE.BoxGeometry(0.02, 0.07, 2 * W - 0.75), at(0.02, yl - 0.01, 0))
    add(chrome, new THREE.BoxGeometry(0.022, 0.012, 2 * W - 0.8), at(0.017, yl + 0.01, 0))
    add(trim, new THREE.BoxGeometry(0.02, 0.13, 2 * W - 0.5), at(0.04, y0 + 0.12, 0))
    const plate = kind === 'kei' ? plateK : plateW
    for (const [px, d] of [[0.0, -1], [L, 1]]) {
      add(trim, new THREE.BoxGeometry(0.012, 0.18, 0.35), at(px + d * 0.006, y0 + 0.27, 0))
      add(plate, new THREE.BoxGeometry(0.012, 0.165, 0.33), at(px + d * 0.012, y0 + 0.27, 0))
    }
    // door shut lines (sliding door on the kei)
    for (const sx of kind === 'kei' ? [P.bonnet[0] + 0.05, 1.67, 2.78] : [P.bonnet[0] + 0.05, 2.0, 3.1]) for (const s of [-1, 1])
      add(trim, new THREE.BoxGeometry(0.008, belt - y0 - 0.1, 0.004), at(sx, (belt + y0) / 2 + 0.02, s * (S.halfW(belt - 0.2, sx) + 0.002)))
    const g = new THREE.Group()
    g.name = 'car'
    for (const [mat, list] of lists) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false), mat)
      mesh.castShadow = mesh.receiveShadow = true
      mesh.userData.dynamic = true
      mesh.name = 'car:' + mat.name
      g.add(mesh)
    }
    g.rotation.y = lane.dir > 0 ? Math.PI : 0
    g.position.set(0, 0, lane.z)
    root.add(g)
    movers.push({ g, x0, lane })
  }
  world.add(root)
  function update(t) {
    // The rest pose is the one the vertex light is computed in: put every car near the junction
    // there, inside the GI volume (out at the loop's ends it would only see the blue sky).
    if (t === restT) { movers.forEach(({ g }, i) => { g.position.x = -24 + (i % 8) * 6.5 }); return }
    for (const { g, x0, lane } of movers) {
      // Spread along the loop; dir > 0 drives toward +X.
      let x = ((x0 + lane.v * t) % LOOP + LOOP) % LOOP - LOOP / 2
      if (lane.dir < 0) x = -x
      g.position.x = x
    }
  }
  update(0)
  return { group: root, update }
}
