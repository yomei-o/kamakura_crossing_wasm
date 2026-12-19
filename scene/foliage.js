// Vegetation from alpha-tested leaf cards. Each "clump" is a bundle of randomly oriented
// quads textured with a painted leaf cluster; normals point radially out of the clump so
// it shades like a soft volume, not like a stack of flat cards. Trees are trunks plus
// branch cylinders carrying clumps. Hedges, the ivy over the stone wall, and the weeds on
// the railway margins reuse the same clumps at other sizes and colours.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { ROAD_HALF, PAVE_W, CROSSING, SLOPE, slopeHeight, WALL_BATTER } from './world.js'
import { canvasTexture, M } from './materials.js'

function leafTexture(kind) {
  return canvasTexture(512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h)
    const n = kind === 'grass' ? 520 : 950
    for (let i = 0; i < n; i++) {
      // Denser toward the centre so card edges dissolve.
      const r = Math.sqrt(Math.random()) * 0.48, a = Math.random() * Math.PI * 2
      const x = w / 2 + Math.cos(a) * r * w, y = h / 2 + Math.sin(a) * r * h
      const hue = 78 + Math.random() * 38, sat = 28 + Math.random() * 30, lit = 18 + Math.random() * 26
      c.save(); c.translate(x, y)
      if (kind === 'grass') {
        c.rotate(-Math.PI / 2 + (Math.random() - 0.5) * 0.9)
        c.fillStyle = `hsl(${hue},${sat}%,${lit + 6}%)`
        c.beginPath(); c.ellipse(0, 0, 26 + Math.random() * 30, 2.2, 0, 0, Math.PI * 2); c.fill()
      } else {
        c.rotate(Math.random() * Math.PI * 2)
        const L = 9 + Math.random() * 9, W = L * (0.38 + Math.random() * 0.2)
        c.fillStyle = `hsl(${hue},${sat}%,${lit}%)`
        c.beginPath(); c.ellipse(0, 0, L, W, 0, 0, Math.PI * 2); c.fill()
        c.strokeStyle = `hsla(${hue},${sat}%,${lit + 14}%,0.5)`; c.lineWidth = 1
        c.beginPath(); c.moveTo(-L, 0); c.lineTo(L, 0); c.stroke()
      }
      c.restore()
    }
    // A few twigs
    c.strokeStyle = 'rgba(60,45,30,0.9)'; c.lineWidth = 2
    for (let i = 0; i < 10; i++) {
      c.beginPath(); c.moveTo(w / 2, h / 2)
      c.lineTo(w / 2 + (Math.random() - 0.5) * w * 0.7, h / 2 + (Math.random() - 0.5) * h * 0.7); c.stroke()
    }
  })
}

function clumpGeometry(cards = 14, seed = 1) {
  let s = seed * 7919
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const geos = []
  for (let i = 0; i < cards; i++) {
    const g = new THREE.PlaneGeometry(1.15, 1.15)
    g.rotateX(rnd() * Math.PI); g.rotateY(rnd() * Math.PI * 2); g.rotateZ(rnd() * Math.PI)
    const r = Math.cbrt(rnd()) * 0.42
    const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 2 - 1)
    g.translate(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.8, r * Math.sin(ph) * Math.sin(th))
    geos.push(g)
  }
  const g = mergeGeometries(geos)
  // Radial normals blended with a little up-bias: soft volume shading under the low sun.
  const p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); v.y += 0.25; v.normalize()
    n.setXYZ(i, v.x, v.y, v.z)
  }
  return g
}

export function buildFoliage(group) {
  const rng = (() => { let s = 99; return () => ((s = (s * 16807) % 2147483647) / 2147483647) })()
  const leaf = leafTexture('leaf'), grass = leafTexture('grass')
  const mkMat = (map, tint) => {
    const m = new THREE.MeshStandardMaterial({ map, color: tint, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75 })
    m.userData.foliage = true
    m.name = 'leaves'
    return m
  }
  const variants = [mkMat(leaf, 0xd8e0c8), mkMat(leaf, 0xbcc8a8), mkMat(leaf, 0xe8e0b0), mkMat(grass, 0xd8d8b8)]
  const clump = clumpGeometry(14, 3)
  const grassClump = clumpGeometry(6, 5)
  const lists = [[], [], [], []]
  const put = (k, x, y, z, sc, sy = 1) => lists[k].push([x, y, z, sc, sy])
  const leafK = () => (rng() * 3) | 0

  // Trunks and limbs (merged), bark material.
  const bark = []
  function tree(x, z, baseY, height, crown) {
    const trunk = new THREE.CylinderGeometry(0.12 * crown, 0.22 * crown, height * 0.7, 7)
    trunk.translate(x, baseY + height * 0.35, z)
    bark.push(trunk)
    const limbs = 5 + ((rng() * 4) | 0)
    for (let i = 0; i < limbs; i++) {
      const a = rng() * Math.PI * 2, tilt = 0.5 + rng() * 0.6, L = crown * (1.4 + rng())
      const g = new THREE.CylinderGeometry(0.04 * crown, 0.1 * crown, L, 5)
      g.translate(0, L / 2, 0); g.rotateZ(tilt); g.rotateY(a)
      const y0 = baseY + height * (0.45 + rng() * 0.25)
      g.translate(x, y0, z)
      bark.push(g)
      // Clumps along and at the end of each limb.
      for (let k = 0; k < 4; k++) {
        const t = 0.45 + k * 0.2
        const lx = x + Math.cos(a) * Math.sin(tilt) * L * t * -1, lz = z + Math.sin(a) * Math.sin(tilt) * L * t
        put(leafK(), lx + (rng() - 0.5), y0 + Math.cos(tilt) * L * t + rng() * 0.6, lz + (rng() - 0.5), crown * (0.9 + rng() * 0.7))
      }
    }
    for (let k = 0; k < 10; k++) put(leafK(), x + (rng() - 0.5) * crown * 2.6, baseY + height * (0.75 + rng() * 0.35), z + (rng() - 0.5) * crown * 2.6, crown * (1.0 + rng() * 0.8))
  }

  const leftTop = z => slopeHeight(z) + 2.6 + 1.6 * (z - 4) / (SLOPE.top + 26)
  // The big tree hanging over the top-left corner, as in the reference.
  tree(-7.8, 5.6, leftTop(5.6), 8.5, 1.5)
  // Garden trees above the left wall and behind the right wall.
  for (let z = 8; z < 85; z += 6 + rng() * 7) tree(-ROAD_HALF - PAVE_W - 2.5 - rng() * 1.8, z, leftTop(z), 4.5 + rng() * 3, 0.9 + rng() * 0.4)
  for (let z = 12; z < 85; z += 9 + rng() * 9) tree(ROAD_HALF + PAVE_W + 1.6 + rng() * 1.2, z, slopeHeight(z), 3.8 + rng() * 2.5, 0.8 + rng() * 0.3)
  // The edge of the wood where the road tops out (the hill backdrop rises behind them).
  for (let z = 108; z < 150; z += 5 + rng() * 4) for (let x = -46; x < 46; x += 4.5 + rng() * 4) {
    if (Math.abs(x) < 7 && z < 131) continue
    tree(x + (rng() - 0.5) * 2, z, slopeHeight(Math.min(z, SLOPE.top + 40)) - 0.5 + (z > 131 ? (z - 131) * 0.25 : 0), 7 + rng() * 5, 1.3 + rng() * 0.6)
  }
  // Pines and shrubs along the railway either side.
  for (let x = -110; x < 110; x += 14 + rng() * 12) if (Math.abs(x) > 16) tree(x, 6.2 + rng() * 2, 0, 5 + rng() * 4, 1.0 + rng() * 0.5)

  // Hedge on the right garden wall: dense, clipped, a little ragged.
  for (let z = 4.4; z < 70; z += 0.55) for (let k = 0; k < 2; k++) put(leafK(), ROAD_HALF + PAVE_W + 0.45 + rng() * 0.45, slopeHeight(z) + 1.15 + rng() * 0.45, z + (rng() - 0.5) * 0.4, 0.7 + rng() * 0.35, 0.8)
  // Ivy and scrub spilling over the top of the stone wall, with a few strands hanging down.
  for (let z = 4.2; z < 85; z += 0.6) {
    put(leafK(), -ROAD_HALF - PAVE_W - 0.75 - rng() * 0.6, leftTop(z) + 0.35 + rng() * 0.5, z, 0.65 + rng() * 0.5)
    if (rng() < 0.3) { const y = leftTop(z) - 0.4 - rng() * 1.1; put(leafK(), -ROAD_HALF - PAVE_W - 0.05 - WALL_BATTER * (y - slopeHeight(z)), y, z, 0.35 + rng() * 0.3, 1.8) }
  }
  // Weeds along the railway margins and at the foot of walls.
  for (let x = -120; x < 120; x += 0.45 + rng() * 0.9) {
    if (Math.abs(x) < CROSSING.x1 + 0.4) continue
    for (const z of [2.3 + rng() * 1.1, -2.3 - rng() * 1.1]) put(3, x, -0.3, z, 0.35 + rng() * 0.4, 0.8)
  }
  for (let z = 4.5; z < 60; z += 0.7) for (const sx of [-1, 1]) if (rng() < 0.6) put(3, sx * (ROAD_HALF + PAVE_W - 0.12), slopeHeight(z) + 0.2, z, 0.25 + rng() * 0.25, 0.7)

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), t = new THREE.Vector3(), e = new THREE.Euler()
  lists.forEach((list, k) => {
    if (!list.length) return
    const im = new THREE.InstancedMesh(k === 3 ? grassClump : clump, variants[k], list.length)
    list.forEach(([x, y, z, sc, sy], i) => {
      e.set((rng() - 0.5) * 0.4, rng() * Math.PI * 2, (rng() - 0.5) * 0.4); q.setFromEuler(e)
      sv.set(sc, sc * sy * (0.8 + rng() * 0.3), sc); t.set(x, y, z)
      m4.compose(t, q, sv); im.setMatrixAt(i, m4)
    })
    im.castShadow = im.receiveShadow = true
    im.userData.noGI = true
    im.name = 'foliage' + k
    group.add(im)
  })
  const barkMat = M.wood(); barkMat.color.set(0x4a3a2c)
  const trunks = new THREE.Mesh(mergeGeometries(bark), barkMat)
  trunks.castShadow = trunks.receiveShadow = true
  trunks.name = 'trunks'
  group.add(trunks)
}
