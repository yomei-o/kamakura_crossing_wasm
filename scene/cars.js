// Cars driving along Route 134 (two narrow lanes: nobody parks here): one detailed model in
// several colours; update(t) moves them round a loop along both lanes.

import * as THREE from 'three'
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'
import { PARTS, DATA } from './models/honda_e.js'
import { R134 } from './world.js'
import { paint, M } from './materials.js'

// The car: a simplified Honda e (see scene/models/honda_e.js for the source and licence).
// Parts are decoded once; normals are rebuilt with a crease angle (the simplified mesh has
// no normals of its own).
// Model yaw so the nose points along -X (the frame the lanes use).
const CAR_YAW = 0

let decoded = null
function carParts() {
  if (decoded) return decoded
  const bin = typeof atob === 'function' ? Uint8Array.from(atob(DATA), c => c.charCodeAt(0)) : null
  decoded = {}
  for (const [name, po, nv, io, ni] of PARTS) {
    const q = new Int16Array(bin.buffer, po, nv * 3), ix = new Uint16Array(bin.buffer, io, ni)
    const pos = new Float32Array(nv * 3)
    for (let i = 0; i < nv * 3; i++) pos[i] = q[i] / 1000
    let g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1))
    g = toCreasedNormals(g, name === 'paint' || name === 'glass' ? 0.6 : 0.5)
    decoded[name] = g
  }
  return decoded
}

export function buildCars(world, restT = -1) {
  const tp = (c, o, rough = 0.03) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: rough, metalness: 0, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false }); return m }
  const mats = {
    black: paint(0x0c0c0d, { rough: 0.3, name: 'carBlack' }),
    rubber: paint(0x0a0a0a, { rough: 0.75, name: 'carRubber' }),
    tyre: paint(0x1b1b1b, { rough: 0.92, name: 'tyre' }),
    rim: paint(0x3a3d40, { rough: 0.35, metal: 0.6, name: 'wheelRim' }),
    glass: tp(0x0a0f12, 0.82),
    lampGlass: tp(0xdfe6ea, 0.22, 0.02),
    chrome: paint(0xcfd3d6, { rough: 0.1, metal: 1, name: 'carChrome' }),
    lampWhite: paint(0xdde2e6, { rough: 0.25, metal: 0.3, name: 'carLamp' }),
    lampBack: paint(0x2a2a2b, { rough: 0.3, name: 'carLampBack' }),
    tailRed: paint(0x8e1210, { rough: 0.15, name: 'carTail' }),
    plate: paint(0xe9e7dd, { rough: 0.45, name: 'plate' }),
  }
  mats.glass.name = 'carGlass'; mats.lampGlass.name = 'carLampGlass'
  const cabin = paint(0x101010, { rough: 0.9, name: 'carInterior' })
  const bodies = {}
  const bodyMat = c => bodies[c] ?? (bodies[c] = paint(c, { rough: 0.2, metal: 0.1, weather: { grime: 0.1, salt: 0.08 }, name: 'carPaint' }))
  const parts = carParts()
  const box = new THREE.Box3().setFromBufferAttribute(parts.paint.attributes.position)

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
  for (const lane of lanes) for (const [x0, , colour] of lane.cars) {
    const g = new THREE.Group()
    g.name = 'car'
    const piece = (geo, mat) => {
      const mesh = new THREE.Mesh(geo, mat)
      mesh.castShadow = mesh.receiveShadow = true
      mesh.userData.dynamic = true
      mesh.name = 'car:' + mat.name
      g.add(mesh)
    }
    for (const [name, geo] of Object.entries(parts)) piece(geo, name === 'paint' ? bodyMat(colour) : mats[name])
    // dark cabin behind the tinted glass
    const sz = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3())
    piece(new THREE.BoxGeometry(sz.x * 0.4, 0.46, sz.z * 0.56).translate(c.x + 0.1, 0.96, c.z), cabin)
    g.rotation.y = (lane.dir > 0 ? Math.PI : 0) + CAR_YAW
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
