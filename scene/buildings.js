// Suburban Japanese houses along the slope and behind the railway: siding walls, gabled
// roofs with eaves, aluminium sash windows (some curtained, some with 雨戸 shutter boxes),
// balconies, AC outdoor units and downpipes. Everything is merged per material, so the
// whole neighbourhood costs a handful of draw calls.

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { ROAD_HALF, PAVE_W, SLOPE, slopeHeight } from './world.js'
import { uvMetres, canvasTexture } from './materials.js'

function sidingTexture() {
  // 2 m x 2 m tile of horizontal siding panels (455 mm courses) with joints and stains.
  return canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, w, h)
    const course = h / (2 / 0.455)
    for (let y = 0, row = 0; y < h; y += course, row++) {
      c.fillStyle = 'rgba(0,0,0,0.16)'; c.fillRect(0, y, w, 2)
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, y + 2, w, 1)
      const off = (row % 2) * w * 0.37
      for (let x = off; x < w + off; x += w * 0.91) { c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x % w, y, 2, course) }
    }
    for (let i = 0; i < 2200; i++) {
      c.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${Math.random() * 0.05})`
      c.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 3)
    }
  })
}

function roofTexture() {
  // Colonial slate courses, 2 m tile.
  return canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#d8d8d8'; c.fillRect(0, 0, w, h)
    const course = h / 10
    for (let y = 0, row = 0; y < h; y += course, row++) {
      c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, y, w, 3)
      const off = (row % 2) * w / 12
      for (let x = off; x < w; x += w / 6) { c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(x, y, 2, course) }
      for (let x = 0; x < w; x += w / 6) {
        const g = 0.85 + Math.random() * 0.3
        c.fillStyle = `rgba(${g > 1 ? 255 : 0},${g > 1 ? 255 : 0},${g > 1 ? 255 : 0},${Math.abs(g - 1) * 0.35})`
        c.fillRect(x + off + 2, y + 3, w / 6 - 4, course - 3)
      }
    }
  })
}

const WALLS = [0xe6e0d2, 0xd8ccb2, 0xc9c8c1, 0x8c725c, 0x9ba4a9, 0xece1c6, 0x6a6c6c, 0xb9ab95, 0xd3d0c8]
const ROOFS = [0x2e3134, 0x4a3b31, 0x3b4753, 0x655d55, 0x3a3a38]
const CURTAINS = [0xd9cfbd, 0xbfc7c9, 0xe0d6c4, 0x9a8f80, 0xc8b8a0]

// Beige stone-tiled facade (as on the building above the wall at the crossing corner): ashlar
// courses of 0.6 x 0.3 m tiles with slightly varied tone and dark joints, 2 m tile.
function stoneTileTexture() {
  let st = 77
  const rnd = () => ((st = (st * 16807) % 2147483647) - 1) / 2147483646
  return canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#6e665b'; c.fillRect(0, 0, w, h)
    const ch = h / (2 / 0.3), cw = w / (2 / 0.6)
    for (let y = 0, row = 0; y < h; y += ch, row++) {
      const off = (row % 2) * cw / 2
      for (let x = -cw; x < w + cw; x += cw) {
        const g = 196 + rnd() * 34, warm = rnd() * 14
        c.fillStyle = `rgb(${g + warm | 0},${g + warm * 0.4 | 0},${g - 22 | 0})`
        c.fillRect(x + off + 2, y + 2, cw - 4, ch - 4)
        for (let k = 0; k < 30; k++) {
          c.fillStyle = `rgba(${rnd() < 0.5 ? '90,80,64' : '255,250,235'},${rnd() * 0.18})`
          c.fillRect(x + off + 2 + rnd() * (cw - 8), y + 2 + rnd() * (ch - 8), 2 + rnd() * 6, 1 + rnd() * 3)
        }
      }
    }
  })
}

// The two-storey stone-faced building on top of the left retaining wall at the crossing
// corner, with a glass balustrade round its roof terrace (photos of the crossing).
function cornerBuilding(group, baseY) {
  const x0 = -13.6, x1 = -7.6, z0 = 5.6, z1 = 12.6, h = 6.4
  const stoneMap = stoneTileTexture(); stoneMap.wrapS = stoneMap.wrapT = THREE.RepeatWrapping; stoneMap.repeat.set(0.5, 0.5)
  const stone = new THREE.MeshStandardMaterial({ map: stoneMap, roughness: 0.8 }); stone.name = 'stoneTile'
  stone.userData.weather = { streaks: 0.7, grime: 0.45, salt: 0.3 }
  const trim = new THREE.MeshStandardMaterial({ color: 0x8f8b84, roughness: 0.7 }); trim.name = 'buildingTrim'
  trim.userData.weather = { streaks: 0.6, grime: 0.4 }
  const glass = new THREE.MeshStandardMaterial({ color: 0x1d262b, roughness: 0.05, metalness: 0.65 }); glass.name = 'houseGlass'
  const rail = new THREE.MeshStandardMaterial({ color: 0xc9cbc8, roughness: 0.3, metalness: 0.85 }); rail.name = 'terraceRail'
  rail.userData.weather = { salt: 0.4, grime: 0.2 }
  const pane = new THREE.MeshStandardMaterial({ color: 0x9fb4b8, roughness: 0.05, metalness: 0.5, transparent: true, opacity: 0.28 }); pane.name = 'glassFence'
  const add = (mat, g, x, y, z) => { g.translate(x, y, z); const m = new THREE.Mesh(uvMetres(g, 'box'), mat); m.castShadow = mat !== pane; m.receiveShadow = true; group.add(m) }
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W = x1 - x0, D = z1 - z0
  add(stone, new THREE.BoxGeometry(W, h, D), cx, baseY + h / 2, cz)
  add(trim, new THREE.BoxGeometry(W + 0.2, 0.25, D + 0.2), cx, baseY + h + 0.12, cz)      // parapet cap
  add(trim, new THREE.BoxGeometry(W + 0.04, 0.18, D + 0.04), cx, baseY + 3.2, cz)          // floor band
  // windows: sea side (-Z) wide, road side (+X) narrow
  for (const fy of [1.1, 4.3]) {
    for (const wx of [-1.6, 1.4]) {
      add(glass, new THREE.BoxGeometry(1.8, 1.3, 0.05), cx + wx, baseY + fy + 0.55, z0 - 0.01)
      add(rail, new THREE.BoxGeometry(1.9, 0.06, 0.1), cx + wx, baseY + fy - 0.13, z0 - 0.04)
    }
    add(glass, new THREE.BoxGeometry(0.05, 1.2, 0.9), x1 + 0.01, baseY + fy + 0.6, cz + 1.6)
    add(rail, new THREE.BoxGeometry(0.1, 0.06, 1.0), x1 + 0.04, baseY + fy - 0.03, cz + 1.6)
  }
  // glass balustrade on the roof terrace: panes between slim posts, along the sea and road sides
  const top = baseY + h + 0.25, ph = 1.05
  const edge = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 1.2))
    for (let i = 0; i <= n; i++) add(rail, new THREE.BoxGeometry(0.05, ph, 0.05), ax + (bx - ax) * i / n, top + ph / 2, az + (bz - az) * i / n)
    const along = Math.abs(bx - ax) > Math.abs(bz - az)
    add(pane, new THREE.BoxGeometry(along ? L : 0.015, ph - 0.12, along ? 0.015 : L), (ax + bx) / 2, top + ph / 2 - 0.02, (az + bz) / 2)
    add(rail, new THREE.BoxGeometry(along ? L + 0.05 : 0.07, 0.05, along ? 0.07 : L + 0.05), (ax + bx) / 2, top + ph, (az + bz) / 2)
  }
  edge(x0 + 0.1, z0 + 0.1, x1 - 0.1, z0 + 0.1)
  edge(x1 - 0.1, z0 + 0.1, x1 - 0.1, z1 - 0.1)
}

export function buildHouses(group) {
  const rng = (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) / 2147483647) })()
  const parts = { wall: [], roof: [], frame: [], glass: [], curtain: [], dark: [], slab: [], unit: [] }
  const col = new THREE.Color()
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler()
  const v = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1)

  function put(list, geo, x, y, z, ry = 0, rx = 0, colour = null, uv = true) {
    if (uv) uvMetres(geo, 'box')
    e.set(rx, ry, 0, 'YXZ'); q.setFromEuler(e); v.set(x, y, z)
    m4.compose(v, q, s)
    geo.applyMatrix4(m4)
    if (geo.index) geo = geo.toNonIndexed()
    const n = geo.attributes.position.count
    const c = new Float32Array(n * 3)
    col.set(colour ?? 0xffffff)
    for (let i = 0; i < n; i++) { c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b }
    geo.setAttribute('color', new THREE.BufferAttribute(c, 3))
    list.push(geo)
  }
  const boxG = (w, h, d) => new THREE.BoxGeometry(w, h, d)

  // A window on a face. (cx, cy, cz) is the centre on the wall plane, ry the face yaw
  // (outward normal = (sin ry, 0, cos ry)).
  function windowAt(cx, cy, cz, ry, ww, wh, kind) {
    const nx = Math.sin(ry), nz = Math.cos(ry)
    const at = (o) => [cx + nx * o, cy, cz + nz * o]
    put(parts.frame, boxG(ww + 0.1, wh + 0.1, 0.07), ...at(0.02), ry)
    put(parts.glass, new THREE.PlaneGeometry(ww - 0.04, wh - 0.04), ...at(0.062), ry, 0, null, false)
    if (kind !== 'single') put(parts.frame, boxG(0.05, wh, 0.03), ...at(0.075), ry)  // sliding sash meeting rail
    if (rng() < 0.55) {
      const cc = CURTAINS[(rng() * CURTAINS.length) | 0]
      const open = 0.25 + rng() * 0.5
      put(parts.curtain, new THREE.PlaneGeometry(ww * open, wh - 0.1), cx + nx * -0.12 + Math.cos(ry) * (ww * (1 - open) / 2), cy, cz + nz * -0.12 - Math.sin(ry) * (ww * (1 - open) / 2), ry, 0, cc, false)
    }
    if (kind === 'shutter' || rng() < 0.3) {
      // 雨戸 shutter box beside the window, and a little hood over it.
      put(parts.dark, boxG(0.5, wh + 0.15, 0.14), cx + Math.cos(ry) * (ww / 2 + 0.3) + nx * 0.07, cy, cz - Math.sin(ry) * (ww / 2 + 0.3) + nz * 0.07, ry, 0, 0x8d8f8e)
    }
    put(parts.frame, boxG(ww + 0.3, 0.05, 0.22), ...at(0.11).map((a, i) => i === 1 ? cy + wh / 2 + 0.12 : a), ry)
  }

  function house(x, z, w, d, h, baseY, opts = {}) {
    const wallC = WALLS[(rng() * WALLS.length) | 0]
    const floors = h > 6.4 ? 3 : 2
    const fh = h / floors
    put(parts.wall, boxG(w, h + 0.6, d), x, baseY + h / 2 - 0.3, z, 0, 0, wallC)
    // Concrete foundation band
    put(parts.slab, boxG(w + 0.04, 0.45, d + 0.04), x, baseY - 0.05, z, 0, 0, 0x9a968e)
    // Roof
    const gable = rng() < 0.65
    const roofC = ROOFS[(rng() * ROOFS.length) | 0]
    if (gable) {
      const alongX = w > d ? rng() < 0.8 : rng() < 0.2
      const span = alongX ? d : w, len = alongX ? w : d
      const pitch = 0.36 + rng() * 0.12
      const run = span / 2 + 0.45
      const rise = Math.tan(pitch) * run
      const slab = Math.hypot(run, rise)
      for (const sgn of [-1, 1]) {
        const g = boxG(alongX ? len + 0.9 : slab, 0.14, alongX ? slab : len + 0.9)
        const off = sgn * run / 2
        const tanP = Math.tan(pitch)
        const ty = baseY + h + tanP * span / 2 - tanP * run / 2 + 0.07
        if (alongX) put(parts.roof, g, x, ty, z + off, 0, sgn * pitch, roofC)
        else { g.rotateZ(-sgn * pitch); put(parts.roof, g, x + off, ty, z, 0, 0, roofC) }
      }
      // Gable end triangles in wall colour
      const tri = new THREE.Shape()
      tri.moveTo(-span / 2, 0); tri.lineTo(span / 2, 0); tri.lineTo(0, Math.tan(pitch) * span / 2); tri.closePath()
      const tg = new THREE.ExtrudeGeometry(tri, { depth: len - 0.02, bevelEnabled: false })
      tg.translate(0, 0, -(len - 0.02) / 2)
      if (alongX) tg.rotateY(Math.PI / 2)
      put(parts.wall, tg, x, baseY + h, z, 0, 0, wallC)
      // Ridge
      put(parts.dark, boxG(alongX ? len + 0.9 : 0.25, 0.12, alongX ? 0.25 : len + 0.9), x, baseY + h + Math.tan(pitch) * span / 2 + 0.1, z, 0, 0, 0x3a3a3a)
    } else {
      put(parts.slab, boxG(w + 0.12, 0.5, d + 0.12), x, baseY + h + 0.2, z, 0, 0, 0xa8a49b)
      if (rng() < 0.5) put(parts.unit, boxG(1.6, 1.2, 1.0), x + (rng() - 0.5) * w * 0.5, baseY + h + 1.0, z + (rng() - 0.5) * d * 0.5, 0, 0, 0xbfc2c2)
    }
    // Windows on all four faces (sea face and road face get more glass).
    const faces = [
      { ry: Math.PI, cx: x, cz: z - d / 2, len: w, along: [1, 0] },   // sea (-Z)
      { ry: 0, cx: x, cz: z + d / 2, len: w, along: [1, 0] },          // hill (+Z)
      { ry: Math.PI / 2, cx: x + w / 2, cz: z, len: d, along: [0, 1] }, // +X
      { ry: -Math.PI / 2, cx: x - w / 2, cz: z, len: d, along: [0, 1] },// -X
    ]
    for (const f of faces) {
      const nwin = Math.max(1, Math.floor(f.len / 2.6))
      for (let fl = 0; fl < floors; fl++) {
        for (let k = 0; k < nwin; k++) {
          if (rng() < (f.ry === Math.PI ? 0.15 : 0.4)) continue
          const t = (k + 0.5) / nwin - 0.5
          const big = f.ry === Math.PI && rng() < 0.5
          const ww = big ? 1.7 : (rng() < 0.4 ? 0.8 : 1.5), wh = big ? (fl === 0 ? 1.9 : 1.3) : 1.1
          const wy = baseY + fl * fh + (big && fl === 0 ? 1.15 : 1.45)
          windowAt(f.cx + f.along[0] * t * f.len, wy, f.cz + f.along[1] * t * f.len, f.ry, ww, wh, ww < 1 ? 'single' : big ? 'shutter' : 'slide')
        }
      }
      // Balcony on the sea side, upper floor.
      if (f.ry === Math.PI && floors >= 2 && rng() < 0.75) {
        const bw = Math.min(w - 0.6, 3 + rng() * 3), by = baseY + fh
        put(parts.slab, boxG(bw, 0.16, 1.0), x, by, z - d / 2 - 0.5, 0, 0, 0xb8b2a6)
        if (rng() < 0.5) put(parts.wall, boxG(bw, 1.05, 0.08), x, by + 0.6, z - d / 2 - 0.97, 0, 0, wallC)
        else {
          put(parts.dark, boxG(bw, 0.05, 0.06), x, by + 1.1, z - d / 2 - 0.97, 0, 0, 0x5a5c5c)
          for (let b = -bw / 2 + 0.06; b < bw / 2; b += 0.12) put(parts.dark, boxG(0.025, 1.0, 0.025), x + b, by + 0.6, z - d / 2 - 0.97, 0, 0, 0x5a5c5c)
        }
        put(parts.unit, boxG(0.8, 0.6, 0.3), x + bw / 2 - 0.6, by + 0.38, z - d / 2 - 0.25, 0, 0, 0xd2d4d2)
      }
    }
    // AC unit and downpipe at ground level
    put(parts.unit, boxG(0.8, 0.6, 0.3), x + (rng() - 0.5) * (w - 1), baseY + 0.3, z + d / 2 + 0.2, 0, 0, 0xcfd1cf)
    put(parts.dark, boxG(0.08, h, 0.08), x + w / 2 + 0.06, baseY + h / 2, z - d / 2 + 0.2, 0, 0, 0x6f6a62)
  }

  const leftBase = z => slopeHeight(z) + 2.6 + 1.6 * (z - 4) / (SLOPE.top + 26)
  cornerBuilding(group, leftBase(5.6) + 0.1)
  // Left side, set well back above the retaining wall behind garden trees.
  for (let z = 16; z < SLOPE.top + 20; z += 9.5 + rng() * 5) {
    const w = 7 + rng() * 3, d = 7.5 + rng() * 2.5, h = 5.4 + rng() * 2.8
    house(-ROAD_HALF - PAVE_W - 4.5 - w / 2 - rng() * 2.5, z, w, d, h, leftBase(z) + 0.1)
  }
  // Right side behind the garden wall.
  for (let z = 10; z < SLOPE.top + 20; z += 9.5 + rng() * 6) {
    const w = 7 + rng() * 3, d = 7.5 + rng() * 2.5, h = 5.4 + rng() * 3
    house(ROAD_HALF + PAVE_W + 3.2 + w / 2 + rng() * 2, z, w, d, h, slopeHeight(z) + 0.1)
  }
  // Row along the landward side of the railway, both directions from the crossing.
  for (let x = -130; x < 130; x += 9 + rng() * 5) {
    if (Math.abs(x) < 15) continue
    const w = 7 + rng() * 2.5, d = 8 + rng() * 2, h = 5.6 + rng() * 3.5
    const z = 9.5 + d / 2 + rng() * 3
    house(x, z, w, d, h, (x < 0 ? leftBase(z) * 0.5 : 0) + 0.1)
  }

  const sidingMap = sidingTexture(); sidingMap.wrapS = sidingMap.wrapT = THREE.RepeatWrapping; sidingMap.repeat.set(0.5, 0.5)
  const roofMap = roofTexture(); roofMap.wrapS = roofMap.wrapT = THREE.RepeatWrapping; roofMap.repeat.set(0.5, 0.5)
  const mats = {
    wall: Object.assign(new THREE.MeshStandardMaterial({ map: sidingMap, vertexColors: true, roughness: 0.82 }), { name: 'houseWall' }),
    roof: Object.assign(new THREE.MeshStandardMaterial({ map: roofMap, vertexColors: true, roughness: 0.6, metalness: 0.1 }), { name: 'houseRoof' }),
    frame: Object.assign(new THREE.MeshStandardMaterial({ color: 0xa7a8a6, roughness: 0.35, metalness: 0.8 }), { name: 'sash' }),
    glass: Object.assign(new THREE.MeshStandardMaterial({ color: 0x1b2328, roughness: 0.05, metalness: 0.65 }), { name: 'houseGlass' }),
    curtain: Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), { name: 'curtain' }),
    dark: Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3 }), { name: 'houseDark' }),
    slab: Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), { name: 'houseSlab' }),
    unit: Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), { name: 'acUnit' }),
  }
  mats.wall.userData.weather = { streaks: 0.8, grime: 0.45, salt: 0.35, moss: 0.25 }
  mats.roof.userData.weather = { salt: 0.5, grime: 0.4, moss: 0.3 }
  mats.frame.userData.weather = { salt: 0.4, grime: 0.2 }
  mats.dark.userData.weather = { rust: 0.3, grime: 0.3 }
  mats.slab.userData.weather = { streaks: 0.8, grime: 0.5, moss: 0.4 }
  mats.unit.userData.weather = { salt: 0.5, grime: 0.4, rust: 0.2 }
  for (const [k, list] of Object.entries(parts)) {
    if (!list.length) continue
    for (const g of list) { if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); if (!g.attributes.normal) g.computeVertexNormals() }
    const merged = mergeGeometries(list)
    const mesh = new THREE.Mesh(merged, mats[k])
    mesh.castShadow = k !== 'glass' && k !== 'curtain'
    mesh.receiveShadow = true
    mesh.name = 'houses_' + k
    group.add(mesh)
  }
}
