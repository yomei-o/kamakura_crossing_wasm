// Cars on Route 134 (static: waiting at the lights or parked on the shoulder). Each car is a
// bevelled side profile extruded across its width, a glasshouse proud of the sides, wheels,
// lamps and a number plate. Merged per material.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { R134 } from './world.js'
import { paint, M } from './materials.js'

// Lower body (to the belt line, full width, rounded nose and tail) and the cabin (narrower:
// the tumblehome that makes a car read as one). cab: [x front base, x front top, x rear top,
// x rear base]; belt and roof heights.
const PROFILES = {
  hatch: { L: 4.0, W: 0.85, belt: 0.95, roof: 1.47, cab: [1.55, 2.2, 3.4, 3.9],
    lower: [[0.02, 0.32], [0, 0.5], [0.02, 0.64], [0.1, 0.76], [0.3, 0.83], [0.9, 0.9], [1.6, 0.95], [3.9, 0.98], [3.98, 0.86], [4.0, 0.62], [3.98, 0.32]] },
  sedan: { L: 4.6, W: 0.89, belt: 0.93, roof: 1.43, cab: [1.75, 2.45, 3.45, 4.05],
    lower: [[0.02, 0.32], [0, 0.5], [0.03, 0.62], [0.12, 0.73], [0.4, 0.8], [1.2, 0.86], [1.8, 0.93], [4.0, 0.95], [4.5, 0.93], [4.58, 0.84], [4.6, 0.6], [4.57, 0.32]] },
  kei: { L: 3.4, W: 0.74, belt: 1.05, roof: 1.7, cab: [0.95, 1.4, 3.3, 3.38],
    lower: [[0.02, 0.32], [0, 0.55], [0.04, 0.78], [0.2, 0.9], [0.55, 0.96], [0.95, 1.05], [3.38, 1.07], [3.4, 0.9], [3.4, 0.5], [3.38, 0.32]] },
}

function extrudeProfile(pts, halfW, bevel) {
  const s = new THREE.Shape()
  s.moveTo(pts[0][0], pts[0][1])
  for (const p of pts.slice(1)) s.lineTo(p[0], p[1])
  s.closePath()
  const g = new THREE.ExtrudeGeometry(s, { depth: halfW * 2 - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4 })
  return g.translate(0, 0, -(halfW - bevel))
}

export function buildCars(world) {
  const glass = paint(0x0d1114, { rough: 0.06, name: 'carGlass' })
  const tyre = paint(0x151515, { rough: 0.85, name: 'tyre' })
  const hub = paint(0xb4b8bb, { rough: 0.3, metal: 0.9, name: 'wheelHub' })
  const head = M.lamp(new THREE.Color(1, 0.95, 0.85), 0.6); head.name = 'carHeadlamp'
  const tail = M.lamp(new THREE.Color(1, 0.08, 0.04), 1.2); tail.name = 'carTail'
  const plate = paint(0xe8e4d6, { rough: 0.5, name: 'plate' })
  const trim = paint(0x1c1d1e, { rough: 0.6, name: 'carTrim' })
  const lists = new Map()
  const add = (mat, g, m4) => {
    g = g.index ? g.toNonIndexed() : g.clone()
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k)
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
    g.applyMatrix4(m4); g.computeVertexNormals()
    if (!lists.has(mat)) lists.set(mat, [])
    lists.get(mat).push(g)
  }
  const bodies = {}
  const bodyMat = c => bodies[c] ?? (bodies[c] = paint(c, { rough: 0.28, metal: 0.25, weather: { grime: 0.15, salt: 0.1 }, name: 'carPaint' }))

  // x, lane z, heading (+1 = toward +X, the sea-side lane), profile, colour
  const cars = [
    [12.5, R134.z0 + 3.0, 1, 'hatch', 0xe9e8e3],
    [19.0, R134.z0 + 3.0, 1, 'kei', 0xc9c2a8],
    [-13.5, R134.z1 - 3.0, -1, 'sedan', 0x2a2d31],
    [-21.5, R134.z1 - 3.0, -1, 'hatch', 0x9fa4a8],
    [27.0, R134.z1 - 3.0, -1, 'kei', 0x7a1f22],
    [-34.0, R134.z0 + 3.0, 1, 'sedan', 0x1f2f4f],
  ]
  for (const [x, z, dir, kind, colour] of cars) {
    const P = PROFILES[kind]
    // Car frame: front at local x = 0 pointing -X, so rotate to face `dir`.
    const F = new THREE.Matrix4().makeTranslation(x, 0, z)
      .multiply(new THREE.Matrix4().makeRotationY(dir > 0 ? Math.PI : 0))
      .multiply(new THREE.Matrix4().makeTranslation(-P.L / 2, 0, 0))
    const at = (px, py, pz) => F.clone().multiply(new THREE.Matrix4().makeTranslation(px, py, pz))
    add(bodyMat(colour), extrudeProfile(P.lower, P.W, 0.07), F)
    // Cabin: roof and pillars in body colour, glass a little proud of the cabin sides with a
    // painted band left above it, and the windscreens on the slopes.
    const [c0, c1, c2, c3] = P.cab, yb = P.belt - 0.02, yr = P.roof
    add(bodyMat(colour), extrudeProfile([[c0, yb], [c1, yr], [c2, yr], [c3, yb]], P.W - 0.1, 0.05), F)
    const gy = yr - 0.07, f1 = c0 + (c1 - c0) * (gy - yb) / (yr - yb), f2 = c3 + (c2 - c3) * (gy - yb) / (yr - yb)
    add(glass, extrudeProfile([[c0 - 0.012, yb + 0.03], [f1 - 0.012, gy], [f2 + 0.012, gy], [c3 + 0.012, yb + 0.03]], P.W - 0.085, 0), F)
    // B pillar
    for (const sd of [-1, 1]) add(trim, new THREE.BoxGeometry(0.07, gy - yb - 0.04, 0.01), at((c0 + c3) / 2 + 0.1, (gy + yb) / 2 + 0.01, sd * (P.W - 0.08)))
    // Wheels (and dark arches behind them).
    for (const wx of [0.78, P.L - 0.78]) for (const s of [-1, 1]) {
      add(trim, new THREE.CylinderGeometry(0.36, 0.36, 0.06, 18).rotateX(Math.PI / 2), at(wx, 0.31, s * (P.W + 0.01)))
      add(tyre, new THREE.CylinderGeometry(0.3, 0.3, 0.2, 18).rotateX(Math.PI / 2), at(wx, 0.3, s * (P.W - 0.08)))
      add(hub, new THREE.CylinderGeometry(0.19, 0.19, 0.02, 14).rotateX(Math.PI / 2), at(wx, 0.3, s * (P.W + 0.025)))
    }
    // Lamps, bumpers, plates, mirrors.
    for (const s of [-1, 1]) {
      add(head, new THREE.BoxGeometry(0.06, 0.09, 0.32), at(0.03, 0.7, s * (P.W - 0.22)))
      add(tail, new THREE.BoxGeometry(0.06, 0.1, 0.26), at(P.L - 0.03, 0.8, s * (P.W - 0.18)))
      add(trim, new THREE.BoxGeometry(0.16, 0.09, 0.14), at(P.cab[0] + 0.12, P.belt + 0.06, s * (P.W + 0.05)))
    }
    for (const bx of [0.02, P.L - 0.02]) {
      add(trim, new THREE.BoxGeometry(0.08, 0.16, P.W * 2 - 0.06), at(bx, 0.42, 0))
      add(plate, new THREE.BoxGeometry(0.03, 0.12, 0.33), at(bx + (bx < 1 ? -0.035 : 0.035), 0.48, 0))
    }
  }
  const group = new THREE.Group()
  group.name = 'cars'
  for (const [mat, list] of lists) {
    const mesh = new THREE.Mesh(mergeGeometries(list, false), mat)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.name = 'cars:' + mat.name
    group.add(mesh)
  }
  world.add(group)
  return group
}
