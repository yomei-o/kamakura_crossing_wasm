// Ground, roads, retaining walls, the railway bed, Route 134, the sea wall, the beach,
// distant landforms and the houses lining the slope.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  ROAD_HALF, PAVE_W, CROSSING, R134, SEAWALL_Z, BEACH, SEA_LEVEL, GAUGE, SLOPE,
  ENOSHIMA, slopeHeight, WALL_BATTER, leftWallTop,
} from './world.js'
import { M, paint, surface, uvMetres, canvasTexture } from './materials.js'
import { buildHouses } from './buildings.js'
import { buildFoliage } from './foliage.js'

// Rectangular patch following slopeHeight, subdivided along Z, with metre UVs.
function patch(x0, x1, z0, z1, dy = 0, segX = 1, segZ = 24, yfn = null) {
  const g = new THREE.PlaneGeometry(1, 1, segX, segZ)
  g.rotateX(-Math.PI / 2)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = x0 + (p.getX(i) + 0.5) * (x1 - x0)
    const z = z1 - (p.getZ(i) + 0.5) * (z1 - z0) * -1 - (z1 - z0)
    p.setXYZ(i, x, (yfn ? yfn(x, z) : slopeHeight(z)) + dy, z)
  }
  g.computeVertexNormals()
  return uvMetres(g, 'xz')
}

// Vertical-ish box whose bottom follows the slope (kerbs, walls). Built as a swept quad strip.
function slopeWall(x0, x1, z0, z1, h0, h1, segZ = 24, base = -0.6) {
  // x0..x1 thickness, z0..z1 length, top at slope+h0 .. slope+h1 (linear along z)
  const pts = []
  const idx = []
  const ring = (z, t) => {
    const y = slopeHeight(z)
    const top = y + h0 + (h1 - h0) * t
    return [[x0, y + base, z], [x0, top, z], [x1, top, z], [x1, y + base, z]]
  }
  for (let s = 0; s <= segZ; s++) {
    const t = s / segZ
    for (const v of ring(z0 + (z1 - z0) * t, t)) pts.push(...v)
  }
  for (let s = 0; s < segZ; s++) {
    for (let k = 0; k < 3; k++) {
      const a = s * 4 + k, b = a + 1, c = a + 4, d = a + 5
      idx.push(a, c, b, b, c, d)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  // Caps
  const cap = (z, t) => {
    const r = ring(z, t)
    const cg = new THREE.BufferGeometry()
    cg.setAttribute('position', new THREE.Float32BufferAttribute(r.flat(), 3))
    cg.setIndex(z === z0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2])
    return cg
  }
  const parts = [g.toNonIndexed(), cap(z0, 0).toNonIndexed(), cap(z1, 1).toNonIndexed()]
  for (const p of parts) p.deleteAttribute('normal')
  let merged = mergeGeometries(parts)
  merged.computeVertexNormals()
  // Flip check: ensure outward normals by orienting box faces with x0<x1, z0<z1.
  return uvMetres(merged, 'box')
}

// 間知石積み: a battered face of diamond-laid stones, each a low pyramid with its own normals
// and tint, set into a dark mortar bed. xFace is the foot of the face on the road side (+X);
// the face recedes toward -X by `batter` per metre of height. Pattern courses are level.
function kenchiWall(xFace, z0, z1, top, batter, seed = 7) {
  let st = seed
  const rnd = () => ((st = (st * 16807) % 2147483647) - 1) / 2147483646
  const D = 0.46, gap = 0.011, CAP = 0.16
  const n = new THREE.Vector3(1, batter, 0).normalize()
  const ground = z => slopeHeight(z) - 0.08
  const at = (z, y, o) => {
    const h = Math.max(0, y - ground(z))
    return [xFace - batter * h + n.x * o, y + n.y * o, z]
  }
  const pos = [], col = []
  const tri = (a, b, c, k) => { pos.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) col.push(...k) }
  const yMin = ground(z0), yMax = top(z1) + 0.3
  for (let j = Math.floor(yMin / (D / 2)) - 1; j * D / 2 < yMax; j++) {
    const wc = j * D / 2
    for (let i = Math.floor(z0 / D) - 1; i * D < z1 + D; i++) {
      const uc = i * D + (j & 1 ? D / 2 : 0)
      if (uc < z0 - D / 2 || uc > z1 + D / 2) continue
      const g0 = ground(uc), t0 = top(uc)
      if (wc < g0 - D / 2 || wc > t0 + D / 2) continue
      // Corners (z, y), inset for the joint and clamped to the wall.
      const s = 1 - 2 * gap / D, jz = (rnd() - 0.5) * 0.03, jy = (rnd() - 0.5) * 0.03
      const cs = [[uc - D / 2 * s, wc], [uc, wc - D / 2 * s], [uc + D / 2 * s, wc], [uc, wc + D / 2 * s]]
        .map(([z, y]) => {
          const zz = Math.min(z1, Math.max(z0, z))
          return [zz, Math.min(top(zz) - CAP - 0.01, Math.max(ground(zz) + 0.06, y))]
        })
      const area = Math.abs((cs[2][0] - cs[0][0]) * (cs[3][1] - cs[1][1]))
      if (area < 0.004) continue
      const cz = (cs[0][0] + cs[2][0]) / 2 + jz, cy = (cs[1][1] + cs[3][1]) / 2 + jy
      const hgt = 0.02 + rnd() * 0.035, rim = 0.012 + rnd() * 0.01
      // Tint: weathered grey andesite (as in the photos), a few browner stones, darker and
      // greener (moss, damp) toward the foot.
      const base = 0.5 + rnd() * 0.36, warm = (rnd() < 0.15 ? 0.06 : -0.03) + (rnd() - 0.5) * 0.05
      const low = Math.exp(-(cy - ground(cz)) / 0.7) * (0.4 + rnd() * 0.6)
      const k = [base * (1 + warm) * (1 - 0.45 * low), base * (1 - 0.3 * low), base * (1 - warm) * (1 - 0.55 * low)]
      const outer = cs.map(([z, y]) => at(z, y, 0)), inner = cs.map(([z, y]) => at(z, y, rim))
      const apex = at(cz, cy, hgt)
      // Rough split face: a raised point mid-way along each edge as well as the crown.
      const mids = [0, 1, 2, 3].map(e => {
        const [za, ya] = cs[e], [zb, yb] = cs[(e + 1) % 4], t = 0.35 + rnd() * 0.3
        return at(za + (zb - za) * t, ya + (yb - ya) * t, rim + hgt * (0.25 + rnd() * 0.45))
      })
      for (let e = 0; e < 4; e++) {
        const a = e, b = (e + 1) % 4
        // Face toward +n: corners run z-, y-, z+, y+ (clockwise seen from the road), so wind a,apex,b.
        tri(inner[a], apex, mids[e], k); tri(mids[e], apex, inner[b], k)
        // Rim from the bed to the stone face.
        tri(outer[a], inner[a], inner[b], k.map(v => v * 0.8)); tri(outer[a], inner[b], outer[b], k.map(v => v * 0.8))
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.computeVertexNormals()
  uvMetres(g, 'zy')
  // Mortar bed: the battered face itself, a little behind the stones.
  const bp = [], bi = [], seg = Math.ceil((z1 - z0) / 0.5)
  for (let i = 0; i <= seg; i++) {
    const z = z0 + (z1 - z0) * i / seg
    bp.push(...at(z, ground(z), -0.005), ...at(z, top(z), -0.005))
  }
  for (let i = 0; i < seg; i++) { const a = i * 2; bi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
  const bed = new THREE.BufferGeometry()
  bed.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3))
  bed.setIndex(bi)
  bed.computeVertexNormals()
  uvMetres(bed, 'zy')
  // Cap: a concrete band along the top, standing a little proud of the face.
  const cp = [], ci = [], back = xFace - 1.3
  for (let i = 0; i <= seg; i++) {
    const z = z0 + (z1 - z0) * i / seg, yt = top(z), yb = yt - CAP
    const xf = at(z, yb, 0.07)[0]
    cp.push(xf, yb, z, xf, yt, z, back, yt, z)
  }
  for (let i = 0; i < seg; i++) {
    const a = i * 3, b = a + 3
    ci.push(a, a + 1, b, a + 1, b + 1, b)           // front
    ci.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1) // top
  }
  const capG = new THREE.BufferGeometry()
  capG.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3))
  capG.setIndex(ci)
  const capN = capG.toNonIndexed(); capN.computeVertexNormals()
  uvMetres(capN, 'box')
  return { stones: g, bed, cap: capN }
}

function box(w, h, d, x, y, z, mat, ry = 0) {
  const g = uvMetres(new THREE.BoxGeometry(w, h, d), 'box')
  const m = new THREE.Mesh(g, mat)
  m.position.set(x, y, z)
  m.rotation.y = ry
  m.castShadow = m.receiveShadow = true
  return m
}

// ---------------------------------------------------------------------------------------
// Road markings: one canvas per marking, laid as decals just above the asphalt.
function markingMaterial(draw, w, h) {
  const t = canvasTexture(w, h, draw, true)
  const m = new THREE.MeshStandardMaterial({
    map: t, transparent: true, roughness: 0.75, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  })
  m.userData.weather = { wear: 1.0, grime: 0.3 }
  m.userData.marking = true
  m.name = 'marking'
  return m
}

// Paint with chipped, worn edges: draw solid then knock out noise speckles.
function wornPaint(ctx, w, h, seed = 1) {
  let s = seed * 9301 + 49297
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  ctx.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < (w * h) / 260; i++) {
    const r = rnd() * rnd() * 3.5 + 0.5
    ctx.globalAlpha = 0.35 + rnd() * 0.65
    ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, r, 0, Math.PI * 2); ctx.fill()
  }
  // Long wheel-worn scuffs
  for (let i = 0; i < 18; i++) {
    ctx.globalAlpha = 0.25 + rnd() * 0.4
    ctx.fillRect(rnd() * w, 0, 3 + rnd() * 20, h)
  }
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
}

function decal(x, z, w, d, mat, yOff = 0.012, segZ = 8) {
  const g = patch(x - w / 2, x + w / 2, z - d / 2, z + d / 2, yOff, 1, segZ)
  // patch() writes metre UVs; markings want 0..1
  const uv = g.attributes.uv, p = g.attributes.position
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - (x - w / 2)) / w, 1 - (p.getZ(i) - (z - d / 2)) / d)
  const m = new THREE.Mesh(g, mat)
  m.receiveShadow = true
  m.renderOrder = 1
  return m
}

// Road surface wear over the lower slope: tar-sealed cracks, darker patch repairs, oil stains
// down the lanes and the manhole in front of the crossing (as in the reference).
function roadWear(group) {
  const x0 = -ROAD_HALF, x1 = ROAD_HALF, z0 = 3.6, z1 = 34
  const W = 512, H = 2048, sx = W / (x1 - x0), sz = H / (z1 - z0)
  const P = (x, z) => [(x - x0) * sx, (z - z0) * sz]   // canvas row 0 = z0 (sea side)
  let st = 29
  const rnd = () => ((st = (st * 16807) % 2147483647) - 1) / 2147483646
  const t = canvasTexture(W, H, (c) => {
    c.clearRect(0, 0, W, H)
    // Patch repairs: newer, darker asphalt with a tar seam round the edge.
    for (const [px, pz, pw, pd] of [[1.2, 10.5, 1.9, 2.6], [-2.1, 17, 1.4, 1.7], [0.3, 24, 3.2, 1.2], [-0.6, 29.5, 1.6, 2.2]]) {
      // an irregular outline (cut by hand, corners worn round), a faint seam, slightly
      // darker and finer than the old surface
      const pts = []
      for (let k = 0; k < 16; k++) {
        const t = k / 16 * Math.PI * 2, cx = Math.cos(t), cz = Math.sin(t)
        const sq = 1 / Math.max(Math.abs(cx), Math.abs(cz)) * 0.8 + 0.2   // squarish
        pts.push(P(px + cx * sq * pw / 2 * (0.9 + rnd() * 0.15), pz + cz * sq * pd / 2 * (0.9 + rnd() * 0.15)))
      }
      c.beginPath(); pts.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath()
      c.fillStyle = 'rgba(22,21,20,0.26)'; c.fill()
      c.strokeStyle = 'rgba(12,12,12,0.45)'; c.lineWidth = 2; c.stroke()
    }
    // Wheel paths: tyres polish and darken two bands per lane, with soft broken edges.
    for (const lane of [-1.75, 1.75]) for (const off of [-0.78, 0.78]) {
      for (let z = z0; z < z1; z += 0.25) {
        const [a, b] = P(lane + off + Math.sin(z * 0.21 + lane) * 0.06, z)
        const w = (0.42 + rnd() * 0.12) * sx
        const g = c.createLinearGradient(a - w / 2, 0, a + w / 2, 0)
        const k = 0.12 + rnd() * 0.06
        g.addColorStop(0, 'rgba(14,14,14,0)'); g.addColorStop(0.3, `rgba(14,14,14,${k})`)
        g.addColorStop(0.7, `rgba(14,14,14,${k})`); g.addColorStop(1, 'rgba(14,14,14,0)')
        c.fillStyle = g; c.fillRect(a - w / 2, b, w, 0.25 * sz + 1)
      }
    }
    // Low undulation of the surface course: broad lighter / darker patches (worn binder vs
    // fresh fines), only a few percent.
    for (let i = 0; i < 60; i++) {
      const [a, b] = P(x0 + rnd() * (x1 - x0), z0 + rnd() * (z1 - z0))
      const r = (0.6 + rnd() * 1.6) * sx
      const g = c.createRadialGradient(a, b, 0, a, b, r)
      const light = rnd() < 0.5
      g.addColorStop(0, light ? 'rgba(200,196,188,0.06)' : 'rgba(10,10,10,0.07)'); g.addColorStop(1, 'rgba(0,0,0,0)')
      c.fillStyle = g; c.save(); c.translate(a, b); c.scale(1, 1.5 + rnd()); c.translate(-a, -b)
      c.beginPath(); c.arc(a, b, r, 0, Math.PI * 2); c.fill(); c.restore()
    }
    // Oil and tyre stains down the middle of each lane.
    for (let i = 0; i < 26; i++) {
      const lane = rnd() < 0.5 ? -1.75 : 1.75
      const [a, b] = P(lane + (rnd() - 0.5) * 0.8, z0 + 1.5 + rnd() * (z1 - z0 - 2))
      const r = (0.15 + rnd() * 0.4) * sx
      const g = c.createRadialGradient(a, b, 0, a, b, r)
      g.addColorStop(0, `rgba(12,12,12,${0.15 + rnd() * 0.25})`); g.addColorStop(1, 'rgba(12,12,12,0)')
      c.fillStyle = g; c.save(); c.translate(a, b); c.scale(1, 1.8 + rnd() * 2); c.translate(-a, -b)
      c.beginPath(); c.arc(a, b, r, 0, Math.PI * 2); c.fill(); c.restore()
    }
    // Tar crack sealing: wandering lines, mostly along the road, a few across.
    c.lineCap = 'round'; c.lineJoin = 'round'
    for (let i = 0; i < 22; i++) {
      const along = rnd() < 0.7
      let x = x0 + 0.3 + rnd() * (x1 - x0 - 0.6), z = z0 + 0.5 + rnd() * (z1 - z0 - 1)
      let dir = along ? (rnd() < 0.5 ? 0 : Math.PI) : Math.PI / 2 * (rnd() < 0.5 ? 1 : -1)
      const len = 1.5 + rnd() * (along ? 7 : 3)
      c.strokeStyle = `rgba(8,8,8,${0.7 + rnd() * 0.25})`; c.lineWidth = 2.5 + rnd() * 4
      c.beginPath(); c.moveTo(...P(x, z))
      for (let d = 0; d < len; d += 0.12) {
        dir += (rnd() - 0.5) * 0.5
        x += Math.sin(dir) * 0.12; z += Math.cos(dir) * 0.12
        if (x < x0 + 0.1 || x > x1 - 0.1) break
        c.lineTo(...P(x, z))
      }
      c.stroke()
    }
    // Manhole: cast iron with a ring pattern and a rusty rim.
    // (a second one up the left lane, as in the photos)
    for (const [mx, mz] of [[0.9, 10.2], [0.3, 14.2]]) {
      const [a, b] = P(mx, mz), rx = 0.32 * sx, rz = 0.32 * sz
      c.save(); c.translate(a, b); c.scale(1, rz / rx)
      c.fillStyle = 'rgba(70,52,38,0.95)'; c.beginPath(); c.arc(0, 0, rx * 1.12, 0, Math.PI * 2); c.fill()
      c.fillStyle = 'rgba(28,27,26,1)'; c.beginPath(); c.arc(0, 0, rx, 0, Math.PI * 2); c.fill()
      c.strokeStyle = 'rgba(120,114,104,0.95)'; c.lineWidth = 2.5
      for (let k = 1; k <= 4; k++) { c.beginPath(); c.arc(0, 0, rx * k / 4.6, 0, Math.PI * 2); c.stroke() }
      for (let k = 0; k < 16; k++) {
        const an = k / 16 * Math.PI * 2
        c.beginPath(); c.moveTo(Math.cos(an) * rx * 0.22, Math.sin(an) * rx * 0.22); c.lineTo(Math.cos(an) * rx * 0.9, Math.sin(an) * rx * 0.9); c.stroke()
      }
      c.restore()
    }
  }, true)
  const m = new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  m.name = 'roadWear'
  group.add(decal(0, (z0 + z1) / 2, x1 - x0, z1 - z0, m, 0.006, 60))
}

// Steel grating over the U-shaped gutter down the left kerb of the slope (側溝のグレーチング,
// as in the photos): 1 m panels of transverse bars over a dark channel, rust in the slots.
function gutterGrating(group) {
  const t = canvasTexture(64, 256, (c, w, h) => {
    c.fillStyle = '#0d0c0b'; c.fillRect(0, 0, w, h)                 // the channel below
    c.fillStyle = 'rgba(48,38,30,0.6)'; c.fillRect(6, 0, w - 12, h)  // silt and rust in it
    for (let y = 2; y < h - 4; y += 8.5) {                           // bearing bars, ~3 cm pitch
      c.fillStyle = '#56544f'; c.fillRect(5, y, w - 10, 3.2)
      c.fillStyle = 'rgba(105,72,48,0.25)'; c.fillRect(5 + (y * 7) % 30, y, 8 + (y * 3) % 12, 3.2)
    }
    c.fillStyle = '#4a4844'; c.fillRect(0, 0, 5, h); c.fillRect(w - 5, 0, 5, h)   // frame
    c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3)                         // panel ends
    c.fillStyle = '#000'; c.fillRect(0, h - 1, w, 1)
  }, true)
  t.wrapT = THREE.RepeatWrapping
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, metalness: 0.3, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })
  m.userData.weather = { grime: 0.6, rust: 0.12 }
  m.name = 'gutterGrating'
  // A larger cast catch-basin grate where the gutter takes the water off the hill.
  const bt = canvasTexture(128, 192, (c, w, h) => {
    c.fillStyle = '#5a554e'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#0b0a09'
    for (let y = 14; y < h - 14; y += 11) c.fillRect(12, y, w - 24, 6)
    c.fillStyle = 'rgba(110,70,40,0.35)'; c.fillRect(0, 0, 6, h); c.fillRect(w - 6, 0, 6, h)
    c.strokeStyle = '#3c3935'; c.lineWidth = 3; c.strokeRect(8, 8, w - 16, h - 16)
  }, true)
  const bm = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.5, metalness: 0.35, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })
  bm.userData.weather = { grime: 0.7, rust: 0.2 }
  bm.name = 'catchBasin'
  group.add(decal(-ROAD_HALF + 0.22, 15.6, 0.42, 1.0, bm, 0.006, 4))
  const z0 = 8.0, z1 = 46, w = 0.25
  const d = decal(-ROAD_HALF + 0.01 + w / 2, (z0 + z1) / 2, w, z1 - z0, m, 0.004, 80)
  const uv = d.geometry.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * (z1 - z0))
  group.add(d)
}

function roadMarkings(group) {
  const white = '#f3f1ea'
  // Stop line + 止まれ for traffic coming down the hill (right lane, x>0 is the down lane:
  // Japan drives on the left, and facing the sea the left lane goes down... facing -Z,
  // the vehicle's left is -X. So downhill traffic uses x<0? No: facing -Z, left is +X?
  // Facing -Z with +Y up, right-hand vector = (-Z) x (+Y) = +X. So left is -X: downhill lane is x<0.
  const stop = markingMaterial((c, w, h) => { c.fillStyle = white; c.fillRect(0, 0, w, h); wornPaint(c, w, h, 3) }, 512, 32)
  group.add(decal(-ROAD_HALF / 2 - 0.1, 9.2, ROAD_HALF - 0.3, 0.45, stop))
  const tomare = markingMaterial((c, w, h) => {
    c.fillStyle = white
    c.font = 'bold 420px "Yu Gothic","Hiragino Sans","Noto Sans JP",sans-serif'
    c.textAlign = 'center'; c.textBaseline = 'middle'
    c.save(); c.scale(1, 0.92)
    // Read by a driver coming down (toward -Z): far character on top of the texture.
    c.fillText('止', w / 2, h * 0.17 / 0.92)
    c.fillText('ま', w / 2, h * 0.5 / 0.92)
    c.fillText('れ', w / 2, h * 0.83 / 0.92)
    c.restore()
    wornPaint(c, w, h, 7)
  }, 512, 1536)
  // Text is elongated ~2.5x along the driving direction, as painted on real roads.
  // Texture v=1 at z-min (sea side, far for the driver), so 止 drawn at top is farthest.
  group.add(decal(-ROAD_HALF / 2 - 0.1, 12.6, 2.2, 5.0, tomare))
  // Zebra crossing across the slope road at its foot.
  const zebra = markingMaterial((c, w, h) => {
    c.fillStyle = white
    const n = 9
    for (let i = 0; i < n; i++) c.fillRect((i / n) * w + w / n * 0.25, 0, w / n * 0.5, h)
    wornPaint(c, w, h, 11)
  }, 1024, 128)
  group.add(decal(0, 7.2, ROAD_HALF * 2 - 0.3, 2.6, zebra))
  // Steel drain grate across the road between the crossing apron and the zebra (reference).
  const grate = markingMaterial((c, w, h) => {
    c.fillStyle = '#4a4a47'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#121212'
    for (let x = 4; x < w; x += 10) c.fillRect(x, 5, 5, h - 10)
    c.fillStyle = '#6a6964'; c.fillRect(0, 0, w, 3); c.fillRect(0, h - 3, w, 3)
  }, 2048, 48)
  grate.color?.set?.(0xffffff)
  group.add(decal(0, 5.55, ROAD_HALF * 2 - 0.2, 0.28, grate, 0.008))
  // Turn arrow in the right lane just above the zebra, running diagonally toward the right kerb
  // as in the opening frame of the reference video. Canvas top = sea side (far), 213 px/m.
  const arrow = markingMaterial((c, w, h) => {
    c.fillStyle = white
    const ax = w * 0.12, ay = h * 0.06, bx = w * 0.8, by = h * 0.86     // shaft from far-left to near-right
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux
    const sw = 17, hw = 60, hl = 150
    const hx = bx - ux * hl, hy = by - uy * hl
    c.beginPath()
    c.moveTo(ax + nx * sw, ay + ny * sw); c.lineTo(hx + nx * sw, hy + ny * sw); c.lineTo(hx + nx * hw, hy + ny * hw)
    c.lineTo(bx + ux * 10, by + uy * 10)
    c.lineTo(hx - nx * hw, hy - ny * hw); c.lineTo(hx - nx * sw, hy - ny * sw); c.lineTo(ax - nx * sw, ay - ny * sw)
    c.closePath(); c.fill()
    wornPaint(c, w, h, 19)
  }, 512, 670)
  group.add(decal(ROAD_HALF / 2 + 0.25, 10.3, 2.6, 3.4, arrow))
  // Edge lines along both kerbs of the slope road, and a dashed centre line further up.
  const edge = markingMaterial((c, w, h) => { c.fillStyle = white; c.fillRect(0, 0, w, h); wornPaint(c, w, h, 23) }, 16, 1024)
  // left: inside the gutter grating
  for (const sx of [-1, 1]) group.add(decal(sx * (ROAD_HALF - (sx < 0 ? 0.5 : 0.22)), (8.5 + SLOPE.top) / 2, 0.15, SLOPE.top - 8.5, edge, 0.012, 48))
  const dash = markingMaterial((c, w, h) => {
    c.fillStyle = white
    for (let i = 0; i < 10; i++) c.fillRect(0, (i / 10) * h, w, h / 10 * 0.5)
    wornPaint(c, w, h, 29)
  }, 16, 1024)
  group.add(decal(0, (17 + SLOPE.top) / 2, 0.15, SLOPE.top - 17, dash, 0.012, 48))
  // Route 134: yellow centre line (no overtaking), white edge lines.
  const yellow = markingMaterial((c, w, h) => { c.fillStyle = '#e3b12c'; c.fillRect(0, 0, w, h); wornPaint(c, w, h, 31) }, 2048, 16)
  const r134edge = markingMaterial((c, w, h) => { c.fillStyle = white; c.fillRect(0, 0, w, h); wornPaint(c, w, h, 37) }, 2048, 16)
  const flat = () => 0
  const strip = (z, d, mat) => {
    const g = patch(-260, 260, z - d / 2, z + d / 2, 0.012, 1, 1, flat)
    const uv = g.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 520 * 6, uv.getY(i))
    mat.map.wrapS = THREE.RepeatWrapping
    const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.renderOrder = 1
    return m
  }
  group.add(strip(R134.centre - 0.12, 0.15, yellow))
  group.add(strip(R134.centre + 0.12, 0.15, yellow))
  group.add(strip(R134.z1 - 0.4, 0.15, r134edge))
  group.add(strip(R134.z0 + 0.4, 0.15, r134edge))
  // Stop line on Route 134 approach is absent; a pedestrian crossing (zebra) over 134 to the
  // seaside pavement sits on the west side of the junction.
  const zebra134 = markingMaterial((c, w, h) => {
    c.fillStyle = white
    const n = 12
    for (let i = 0; i < n; i++) c.fillRect(0, (i / n) * h + h / n * 0.25, w, h / n * 0.5)
    wornPaint(c, w, h, 41)
  }, 128, 1024)
  group.add(decal(7.5, R134.centre, 3.0, 11.2, zebra134, 0.012, 1))
}

// ---------------------------------------------------------------------------------------
function railway(group) {
  const L = 520
  const flat = () => 0
  // Ballast shoulder: a trapezoid along X, top slightly below rail foot.
  const bw = 3.2, bh = 0.35
  const shape = new THREE.Shape()
  shape.moveTo(-bw / 2 - 0.7, -bh - 0.1); shape.lineTo(-bw / 2, -0.2); shape.lineTo(bw / 2, -0.2); shape.lineTo(bw / 2 + 0.7, -bh - 0.1)
  const bg = new THREE.ExtrudeGeometry(shape, { depth: L, bevelEnabled: false, steps: 1 })
  bg.rotateY(Math.PI / 2); bg.translate(-L / 2, 0, 0)
  // Remove ballast under the crossing deck by splitting into two pieces.
  const ballastMat = M.ballast()
  const left = bg.clone(); const pl = left.attributes.position
  for (let i = 0; i < pl.count; i++) { const x = pl.getX(i); pl.setX(i, x < 0 ? x : CROSSING.x0) }
  const right = bg.clone(); const pr = right.attributes.position
  for (let i = 0; i < pr.count; i++) { const x = pr.getX(i); pr.setX(i, x > 0 ? x : CROSSING.x1) }
  for (const g of [left, right]) {
    uvMetres(g, 'box')
    const m = new THREE.Mesh(g, ballastMat); m.receiveShadow = true; m.castShadow = false
    group.add(m)
  }
  // Sleepers (concrete PC sleepers), instanced, skipping the deck.
  const sleeperGeo = uvMetres(new THREE.BoxGeometry(0.2, 0.16, 2.0), 'box')
  const sleeperMat = M.kerb(); sleeperMat.color.set(0xa8a398)
  const xs = []
  for (let x = -L / 2; x < L / 2; x += 0.62) if (x < CROSSING.x0 - 0.2 || x > CROSSING.x1 + 0.2) xs.push(x)
  const sl = new THREE.InstancedMesh(sleeperGeo, sleeperMat, xs.length)
  const mtx = new THREE.Matrix4()
  xs.forEach((x, i) => {
    const jitter = Math.sin(x * 12.9898) * 0.012
    mtx.makeRotationY(jitter); mtx.setPosition(x, -0.245, 0)
    sl.setMatrixAt(i, mtx)
  })
  sl.receiveShadow = sl.castShadow = true
  group.add(sl)
  // Rails: 50N-ish profile extruded along X.
  const rs = new THREE.Shape()
  const P = [[-0.065, 0], [0.065, 0], [0.065, 0.012], [0.012, 0.03], [0.009, 0.11], [0.033, 0.122], [0.033, 0.153], [-0.033, 0.153], [-0.033, 0.122], [-0.009, 0.11], [-0.012, 0.03], [-0.065, 0.012]]
  rs.moveTo(P[0][0], P[0][1]); for (const [a, b] of P.slice(1)) rs.lineTo(a, b)
  const rg = new THREE.ExtrudeGeometry(rs, { depth: L, bevelEnabled: false })
  rg.rotateY(Math.PI / 2); rg.translate(-L / 2, -0.153, 0)
  const railMat = M.rail()
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(rg, railMat); r.position.z = s * GAUGE / 2 + s * 0.035
    r.castShadow = r.receiveShadow = true; r.name = 'rail'
    group.add(r)
  }
  // Crossing deck: yellow-orange rubber/concrete panels between and beside the rails,
  // as in the reference ("踏切道" panels, sun-bleached), plus asphalt either side.
  // Panels as in the reference: saturated orange-yellow, about 0.6 m across the road, two rows
  // across each strip, dark joints both ways, a fine grip pattern and scuffs where wheels run.
  const deckTex = canvasTexture(1024, 256, (c, w, h) => {
    c.fillStyle = '#2a2017'; c.fillRect(0, 0, w, h)
    const n = 14, rows = 2
    for (let i = 0; i < n; i++) for (let r = 0; r < rows; r++) {
      const g = 0.9 + Math.random() * 0.16
      c.fillStyle = `rgb(${226 * g | 0},${150 * g | 0},${42 * g | 0})`
      c.fillRect((i / n) * w + 3, (r / rows) * h + 3, w / n - 6, h / rows - 6)
      // grip studs
      c.fillStyle = 'rgba(120,70,15,.35)'
      for (let y = (r / rows) * h + 10; y < ((r + 1) / rows) * h - 8; y += 9) for (let x = (i / n) * w + 9; x < ((i + 1) / n) * w - 7; x += 9) c.fillRect(x, y, 3, 3)
    }
    c.globalCompositeOperation = 'multiply'
    for (let i = 0; i < 1800; i++) { c.fillStyle = `rgba(90,80,70,${Math.random() * 0.14})`; c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 8, 1 + Math.random() * 3) }
    // tyre tracks: two darker bands per lane
    for (const x of [0.2, 0.36, 0.64, 0.8]) { c.fillStyle = 'rgba(110,100,90,.22)'; c.fillRect(x * w - 18, 0, 36, h) }
    c.globalCompositeOperation = 'source-over'
  })
  const deckMat = new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.82 })
  deckMat.userData.weather = { grime: 0.35, wear: 0.25 }
  deckMat.name = 'deck'
  const deck = new THREE.Mesh(new THREE.BoxGeometry(CROSSING.x1 - CROSSING.x0, 0.05, GAUGE - 0.16), deckMat)
  deck.position.set(0, -0.025, 0); deck.receiveShadow = true
  group.add(deck)
  for (const s of [-1, 1]) {
    const outer = new THREE.Mesh(new THREE.BoxGeometry(CROSSING.x1 - CROSSING.x0, 0.05, 0.95), deckMat)
    outer.position.set(0, -0.025, s * (GAUGE / 2 + 0.07 + 0.475)); outer.receiveShadow = true
    group.add(outer)
  }
  // Asphalt apron between the deck and the roads.
  const asphalt = M.asphalt()
  for (const [z0, z1] of [[1.75, 3.4], [-3.4, -1.75]]) {
    const m = new THREE.Mesh(patch(CROSSING.x0, CROSSING.x1, z0, z1, -0.002, 1, 1, flat), asphalt); m.receiveShadow = true
    group.add(m)
  }
  // Ground strips beside the ballast (weedy gravel / packed earth) out to the fences.
  const earth = surface('gravel_stones', { tile: 2.4, color: 0x8d8270, weather: { moss: 0.3, grime: 0.4 } })
  for (const [z0, z1] of [[1.9, 3.6], [-3.6, -1.9]]) {
    for (const [x0, x1] of [[-L / 2, CROSSING.x0], [CROSSING.x1, L / 2]]) {
      const m = new THREE.Mesh(patch(x0, x1, z0, z1, -0.36, 1, 1, flat), earth); m.receiveShadow = true
      group.add(m)
      // the low edge up to the frontage / R134 kerb (the sea showed through the step)
      const e = new THREE.Mesh(uvMetres(new THREE.BoxGeometry(x1 - x0, 0.42, 0.06), 'box'), M.kerb())
      e.position.set((x0 + x1) / 2, -0.17, z0 > 0 ? z1 : z0); e.receiveShadow = true
      group.add(e)
    }
  }
}

// ---------------------------------------------------------------------------------------
function slopeRoad(group) {
  const asphalt = M.asphalt()
  const road = new THREE.Mesh(patch(-ROAD_HALF, ROAD_HALF, 3.4, SLOPE.top + 40, 0, 6, 80), asphalt)
  road.receiveShadow = true
  group.add(road)
  // Kerbs and pavements both sides
  const kerb = M.kerb()
  const paveMat = surface('concrete_floor_worn_001', { tile: 1.2, color: 0xbab3a8, weather: { grime: 0.5, moss: 0.2, wear: 0.4 } })
  for (const s of [-1, 1]) {
    const xa = s * ROAD_HALF, xb = s * (ROAD_HALF + PAVE_W)
    const k = new THREE.Mesh(slopeWall(Math.min(xa, xa + s * 0.18), Math.max(xa, xa + s * 0.18), 4.2, SLOPE.top + 40, 0.15, 0.15, 60, -0.1), kerb)
    k.receiveShadow = k.castShadow = true
    group.add(k)
    const pv = new THREE.Mesh(patch(Math.min(xa, xb), Math.max(xa, xb), 4.2, SLOPE.top + 40, 0.15, 1, 60), paveMat)
    pv.receiveShadow = true
    group.add(pv)
  }
  // Level asphalt beyond the road on both sides near the crossing (frontage).
  const flat = () => 0
  for (const [x0, x1] of [[-30, -ROAD_HALF - PAVE_W], [ROAD_HALF + PAVE_W, 30]]) {
    const m = new THREE.Mesh(patch(x0, x1, 3.6, 7, 0.0, 1, 1, flat), asphalt)
    m.receiveShadow = true
    group.add(m)
  }

  // Left (east, -X): tall stone retaining wall (間知石積み) rising with the hill, railing on top.
  // The battered stone face is real geometry; a plain slab behind it fills the wall body.
  const wallX0 = -ROAD_HALF - PAVE_W - 1.2, wallX1 = -ROAD_HALF - PAVE_W
  const kw = kenchiWall(wallX1, 4.0, SLOPE.top + 30, leftWallTop, WALL_BATTER)
  const stoneMat = surface('rock_wall_02', { tile: 1.1, color: 0x9c9a94, weather: { streaks: 0.6, grime: 0.45, moss: 0.35 }, name: 'kenchiStone' })
  stoneMat.vertexColors = true
  const stones = new THREE.Mesh(kw.stones, stoneMat)
  stones.castShadow = stones.receiveShadow = true
  stones.name = 'retainingWall'
  group.add(stones)
  const bed = new THREE.Mesh(kw.bed, surface('concrete_wall_008', { tile: 2, color: 0x625c53, name: 'kenchiMortar' }))
  bed.castShadow = bed.receiveShadow = true
  group.add(bed)
  const body = new THREE.Mesh(slopeWall(wallX0, wallX1 - WALL_BATTER * 4.4, 4.0, SLOPE.top + 30, 2.6, 4.2, 60), M.stoneWall())
  body.castShadow = body.receiveShadow = true
  group.add(body)
  // Ground behind the wall (garden level) and a concrete cap on the wall.
  const cap = new THREE.Mesh(kw.cap, M.concrete())
  cap.castShadow = cap.receiveShadow = true
  group.add(cap)
  const grass = M.foliage(0x4a5a2c); grass.side = THREE.FrontSide
  const behindL = new THREE.Mesh(patch(-40, wallX0, 4.0, SLOPE.top + 30, 0, 1, 30, (x, z) => slopeHeight(z) + 2.6 + 1.6 * (z - 4) / (SLOPE.top + 26)), surface('rock_wall_02', { tile: 3, color: 0x6c6a52, weather: { moss: 0.6 } }))
  behindL.receiveShadow = true
  group.add(behindL)
  // The garden level behind the left wall also faces the railway: a stone wall along its
  // seaward edge (it was open, and the sea showed under the houses seen from Route 134).
  const railFace = new THREE.Mesh(uvMetres(new THREE.BoxGeometry(wallX0 + 40, 3.3, 0.3), 'box'), M.stoneWall())
  railFace.position.set((wallX0 - 40) / 2, 2.6 / 2 - 0.35 + 0.05, 4.0 - 0.15)
  railFace.castShadow = railFace.receiveShadow = true
  group.add(railFace)
  // Land beyond the modelled strip, under the rows of houses along the railway.
  for (const [x0, x1, y] of [[-260, -40, 1.4], [40, 260, 0.05]]) {
    const g = new THREE.Mesh(patch(x0, x1, 3.6, 40, 0, 1, 1, () => y), surface('concrete_floor_worn_001', { tile: 2, color: 0x8f897d, weather: { grime: 0.5, moss: 0.4 } }))
    g.receiveShadow = true
    g.userData.distant = true   // mostly under houses: no per-vertex lighting split
    group.add(g)
  }
  const farFace = new THREE.Mesh(uvMetres(new THREE.BoxGeometry(220, 2.0, 0.3), 'box'), M.stoneWall())
  farFace.position.set(-150, 0.4, 3.75); farFace.castShadow = farFace.receiveShadow = true; farFace.userData.distant = true
  group.add(farFace)
  // Right (west, +X): low concrete block garden wall with hedges, houses behind.
  const block = M.concrete()
  const rwx0 = ROAD_HALF + PAVE_W, rwx1 = ROAD_HALF + PAVE_W + 0.2
  const rwall = new THREE.Mesh(slopeWall(rwx0, rwx1, 4.0, SLOPE.top + 30, 0.95, 0.95, 60), block)
  rwall.castShadow = rwall.receiveShadow = true
  group.add(rwall)
  const behindR = new THREE.Mesh(patch(rwx1, 40, 4.0, SLOPE.top + 30, 0.1, 1, 30), surface('concrete_floor_worn_001', { tile: 2, color: 0x9d968a, weather: { grime: 0.5, moss: 0.4 } }))
  behindR.receiveShadow = true
  group.add(behindR)
  void grass
}

// ---------------------------------------------------------------------------------------
function route134(group) {
  const flat = () => 0
  const asphalt = M.asphalt()
  const road = new THREE.Mesh(patch(-260, 260, R134.z0, -3.4, 0, 40, 2, flat), asphalt)
  road.receiveShadow = true
  group.add(road)
  // Railway-side strip between track fence and R134 (z -3.6 .. -5): kerb + narrow verge.
  const kerb = M.kerb()
  for (const [x0, x1] of [[-260, CROSSING.x0], [CROSSING.x1, 260]]) {
    const k = box(x1 - x0, 0.2, 0.25, (x0 + x1) / 2, 0.05, R134.z1 + 0.1, kerb)
    group.add(k)
  }
  // Seaside pavement and sea wall.
  const pave = surface('concrete_floor_worn_001', { tile: 1.5, color: 0xc2bcb1, weather: { grime: 0.4, salt: 0.5, wear: 0.4 } })
  const pv = new THREE.Mesh(patch(-260, 260, SEAWALL_Z, R134.z0, 0.15, 40, 1, flat), pave)
  pv.receiveShadow = true
  group.add(pv)
  group.add(box(520, 0.2, 0.22, 0, 0.05, R134.z0 - 0.05, kerb))
  const sw = M.concrete()
  sw.userData.weather = { streaks: 0.9, salt: 0.8, grime: 0.5, moss: 0.5 }
  // Wall face dropping to the beach, slightly battered.
  const wallFace = box(520, 4.3, 0.9, 0, -1.95, SEAWALL_Z - 0.45, sw)
  group.add(wallFace)
  // Stepped revetment blocks at the foot (sea side)
  const rev = M.concrete(); rev.userData.weather = { salt: 1, moss: 0.8, grime: 0.6 }
  group.add(box(520, 1.2, 2.4, 0, BEACH.y + 0.2, SEAWALL_Z - 2.0, rev))
}

// ---------------------------------------------------------------------------------------
function beachAndDistance(group) {
  // Sand: a wide plane from the sea wall to below the waterline. The texture carries wind
  // ripples, blotches, pebbles and shell bits; vertex colours darken the wet band at the sea.
  let st = 41
  const rnd = () => ((st = (st * 16807) % 2147483647) - 1) / 2147483646
  const sandTex = canvasTexture(1024, 1024, (c, w, h) => {
    const img = c.createImageData(w, h)
    // Value noise for blotches, sine ripples bent by it.
    const N = 64, grid = new Float32Array(N * N).map(() => rnd())
    const vn = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi
      const g = (i, j) => grid[((j % N + N) % N) * N + ((i % N + N) % N)]
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy)
      return (g(xi, yi) * (1 - sx) + g(xi + 1, yi) * sx) * (1 - sy) + (g(xi, yi + 1) * (1 - sx) + g(xi + 1, yi + 1) * sx) * sy
    }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w * N, v = y / h * N
      const blot = vn(u * 0.25, v * 0.25) * 0.6 + vn(u, v) * 0.4
      const rip = Math.sin((y / h) * 2 * Math.PI * 22 + vn(u * 0.35, v * 0.35) * 9 + (x / w) * 2 * Math.PI * 2)
      const ridge = Math.pow(Math.max(0, rip), 3) * 0.16 - Math.pow(Math.max(0, -rip), 2) * 0.08
      const grain = (rnd() - 0.5) * 0.22
      const l = 0.78 + (blot - 0.5) * 0.3 + ridge + grain
      const i = (y * w + x) * 4
      img.data[i] = 205 * l; img.data[i + 1] = 184 * l; img.data[i + 2] = 150 * l; img.data[i + 3] = 255
    }
    c.putImageData(img, 0, 0)
    // Pebbles and shell fragments.
    for (let k = 0; k < 900; k++) {
      const x = rnd() * w, y = rnd() * h, r = 0.8 + rnd() * rnd() * 4
      const g = rnd()
      c.fillStyle = g < 0.55 ? `rgba(${70 + rnd() * 40},${62 + rnd() * 30},${55 + rnd() * 25},0.9)` : g < 0.85 ? `rgba(235,228,214,0.85)` : `rgba(120,95,70,0.8)`
      c.beginPath(); c.ellipse(x, y, r, r * (0.5 + rnd() * 0.5), rnd() * 3, 0, Math.PI * 2); c.fill()
    }
  })
  sandTex.wrapS = sandTex.wrapT = THREE.RepeatWrapping
  sandTex.repeat.set(1 / 4, 1 / 4)
  const sand = new THREE.MeshStandardMaterial({ map: sandTex, roughness: 0.95, color: 0xa89a84, vertexColors: true })
  sand.name = 'sand'
  const beachY = (x, z) => BEACH.y + Math.max(-1.4, (z + 21) * 0.02) - 0.12 * Math.sin(x * 0.05)
    + 0.07 * Math.sin(x * 0.31 + z * 0.17) * Math.sin(z * 0.43 - x * 0.11)
  const g = patch(-600, 600, -70, -20.5, 0, 240, 70, beachY)
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i), x = pos.getX(i)
    const edge = -42 + Math.sin(x * 0.05) * 1.5
    const wet = Math.min(1, Math.max(0, (edge + 6 - z) / 6))       // 0 dry .. 1 at the waterline
    const d = 1 - 0.5 * wet * wet
    col[i * 3] = d * (1 - 0.06 * wet); col[i * 3 + 1] = d * (1 - 0.03 * wet); col[i * 3 + 2] = d
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const beach = new THREE.Mesh(g, sand)
  beach.receiveShadow = true
  group.add(beach)

  group.add(enoshima())
  // A lone sailboat on the bay, as in the reference's opening frame.
  const boat = new THREE.Group()
  const sail = new THREE.BufferGeometry()
  sail.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.8, 0, 0, 9, 0, 3.2, 0.8, 0], 3))
  sail.computeVertexNormals()
  const sailMat = paint(0xf4f1ea, { rough: 0.7, side: THREE.DoubleSide })
  boat.add(new THREE.Mesh(sail, sailMat))
  const hull = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 1.6), paint(0xe8e6e0, { rough: 0.5 }))
  hull.position.set(1.4, 0.4, 0)
  boat.add(hull)
  boat.position.set(150, SEA_LEVEL, -1500)
  boat.rotation.y = 0.9
  boat.traverse(o => { o.userData.distant = true })
  group.add(boat)

  // Distant hills: left (Miura / 稲村ヶ崎 headland), right (Izu/Hakone silhouettes).
  const hill = (x, z, sx, sy, sz, col) => {
    const hg = new THREE.SphereGeometry(1, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2)
    const m = new THREE.Mesh(hg, paint(col, { rough: 1 }))
    m.scale.set(sx, sy, sz); m.position.set(x, SEA_LEVEL - 1, z)
    m.userData.distant = true
    return m
  }
  group.add(hill(-3800, -2600, 1500, 170, 700, 0x34402e))     // 稲村ヶ崎 headland (left)
  group.add(hill(-9000, -16000, 6000, 600, 2500, 0x55617a))   // 三浦/房総 haze
  group.add(hill(9000, -26000, 9000, 1400, 3000, 0x6a7290))   // 伊豆 / 箱根 far right
  group.add(hill(3500, -30000, 6000, 900, 2000, 0x7a8098))
  group.add(hill(26000, 6000, 12000, 1800, 6000, 0x6a7290))   // 丹沢 / 富士方面 behind Enoshima

  // Shoreline land continuing left and right beyond the scene (low, behind 134).
  const shoreMat = paint(0x5b5a4c, { rough: 1 })
  for (const s of [-1, 1]) {
    const shore = new THREE.Mesh(new THREE.BoxGeometry(2400, 30, 400), shoreMat)
    shore.position.set(s * 1500, -12, 240); shore.userData.distant = true
    group.add(shore)
  }
}


// Enoshima seen from Shichirigahama: a steep cliff on its east (left) end, a wooded plateau
// with the Sea Candle lighthouse near the top, and a lower western shoulder with the town
// and the yacht harbour. Sized to the reference: ~0.24 rad wide, ~0.03 rad tall from the crossing.
function enoshima() {
  const W = 860, D = 460, H = 105
  const nx = 96, nz = 48
  const g = new THREE.PlaneGeometry(1, 1, nx, nz)
  g.rotateX(-Math.PI / 2)
  const p = g.attributes.position
  const col = new Float32Array(p.count * 3)
  const forest = new THREE.Color(0x26331f), forest2 = new THREE.Color(0x33432a), rock = new THREE.Color(0x7a6a55), town = new THREE.Color(0xb9b2a4)
  const c = new THREE.Color()
  const hash = (x, z) => { const v = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return v - Math.floor(v) }
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, v = p.getZ(i) * 2          // -1..1
    const r = Math.hypot(u, v * 1.1)
    const edge = Math.max(0, 1 - Math.pow(r, 6))         // flat-bottomed, steep-sided footprint
    // East cliff: the profile jumps up within the first 8% of the width.
    const east = THREE.MathUtils.smoothstep(u, -1.0, -0.82)
    const plateau = 1 - 0.18 * (u + 0.2) * (u + 0.2)
    const west = 1 - 0.55 * THREE.MathUtils.smoothstep(u, 0.25, 0.95)
    let h = H * east * plateau * west * Math.pow(edge, 0.35)
    h += (hash(u * 40, v * 40) - 0.5) * 6 * (h > 5 ? 1 : 0)   // canopy roughness
    p.setXYZ(i, u * W / 2, Math.max(-2, h), v * D / 2)
    const cliffy = h > 2 && (east < 0.98 || edge < 0.6)
    c.copy(hash(u * 9, v * 9) > 0.5 ? forest : forest2)
    if (cliffy) c.copy(rock)
    if (u > 0.45 && h < 55 && h > 4) c.lerp(town, 0.65)
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3))
  g.computeVertexNormals()
  const group = new THREE.Group()
  group.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })))
  // Sea Candle: slim tower with the observation deck and lantern.
  const concrete = paint(0xc9c5bc, { rough: 0.6 })
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(4, 6, 56, 10), concrete)
  tower.position.set(-60, H + 22, 20)
  group.add(tower)
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(13, 8, 8, 12), concrete)
  deck.position.set(-60, H + 52, 20)
  group.add(deck)
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.5, 14, 8), concrete)
  spire.position.set(-60, H + 63, 20)
  group.add(spire)
  // Town and harbour buildings on the western shoulder and shore.
  const bmat = paint(0xd8d2c6, { rough: 0.7 })
  for (let k = 0; k < 40; k++) {
    const u = 0.45 + hash(k, 1) * 0.5, v = (hash(k, 2) - 0.5) * 0.9
    const bw = 10 + hash(k, 3) * 22, bh = 6 + hash(k, 4) * 16
    const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw * 0.7), bmat)
    const x = u * W / 2, z = v * D / 2
    const west = 1 - 0.55 * THREE.MathUtils.smoothstep(u, 0.25, 0.95)
    b.position.set(x, Math.max(0, H * west * 0.9 - 30) * hash(k, 5) + bh / 2, z)
    group.add(b)
  }
  group.position.copy(ENOSHIMA)
  group.traverse(o => { o.userData.distant = true })
  return group
}

// The wooded hill the slope climbs into (Kamakura's hills behind the town): a bumpy canopy
// surface from just past the top of the road, rising and wrapping round both sides, so the
// view back up the slope ends in trees instead of the sky.
function hillBackdrop(group) {
  let st = 77
  const rnd = () => ((st = (st * 16807) % 2147483647) - 1) / 2147483646
  const N = 48, grid = new Float32Array(N * N).map(() => rnd())
  const vn = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi
    const g = (i, j) => grid[((j % N + N) % N) * N + ((i % N + N) % N)]
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy)
    return (g(xi, yi) * (1 - sx) + g(xi + 1, yi) * sx) * (1 - sy) + (g(xi, yi + 1) * (1 - sx) + g(xi + 1, yi + 1) * sx) * sy
  }
  const X0 = -320, X1 = 320, Z0 = 112, Z1 = 520, NX = 260, NZ = 120
  const pos = [], col = [], idx = []
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
    const x = X0 + (X1 - X0) * i / NX, z = Z0 + (Z1 - Z0) * Math.pow(j / NZ, 1.4)
    const road = slopeHeight(Math.min(z, SLOPE.top + 40))
    // Rise toward the edges of the corridor too, so the houses sit in a valley.
    const side = Math.max(0, Math.abs(x) - 30) * 0.12 * Math.min(1, Math.max(0, (z - 20) / 60))
    const canopy = 3.2 * vn(x * 0.12, z * 0.12) + 2.0 * vn(x * 0.35 + 9, z * 0.35) + 1.8 * Math.pow(vn(x * 0.55, z * 0.55), 0.6)
    const up = Math.max(0, z - 125) * 0.22 + 6 * vn(x * 0.01, z * 0.01) + side + canopy + 4
    // Kept under the road and its houses; it rises past the end of the road and off to the sides.
    const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
    const k = Math.max(ss(12, 30, Math.abs(x)), ss(130, 150, z)) * ss(108, 125, z)
    pos.push(x, road - 1.5 + (up + 1.5) * k, z)
    const hollow = 0.45 + 0.55 * Math.min(1, (canopy - 1.2) / 4)   // gaps between crowns are dark
    const kc = 0.55 + 0.45 * vn(x * 0.2 + 3, z * 0.2), lit = 0.7 + 0.3 * vn(x * 0.5, z * 0.5)
    const hue = vn(x * 0.07 + 20, z * 0.07)
    const d = 0.42 * kc * lit * hollow
    col.push((0.05 + 0.05 * hue) * d, (0.1 + 0.03 * hue) * d, 0.035 * d)
  }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1
    idx.push(a, c, b, b, c, d)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  uvMetres(g, 'xz')
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, color: 0xffffff })
  m.name = 'forestHill'
  const mesh = new THREE.Mesh(g, m)
  mesh.receiveShadow = true; mesh.castShadow = false
  group.add(mesh)
}

export function buildTerrain() {
  const group = new THREE.Group()
  group.name = 'terrain'
  railway(group)
  slopeRoad(group)
  route134(group)
  roadWear(group)
  gutterGrating(group)
  roadMarkings(group)
  beachAndDistance(group)
  hillBackdrop(group)
  buildHouses(group)
  buildFoliage(group)
  group.traverse(o => { if (o.isMesh && o.receiveShadow === false && !o.userData.distant) o.receiveShadow = true })
  return group
}
