// Honda e (Alex Murias, CC BY 4.0) -> a small exterior-only car for the software renderer.
// Usage (needs @gltf-transform/core, /extensions, /functions and meshoptimizer installed):
//   node car_convert.mjs <scene.gltf from the Sketchfab glTF download> ../scene/models/honda_e.js 0.02 0.004
// Keeps the exterior and the seats, drops logos and the rest of the interior, simplifies each
// material with meshoptimizer, bakes node transforms, and writes per-material arrays.
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { weld, simplify, prune, dedup, flatten, join } from '@gltf-transform/functions'
import { MeshoptSimplifier } from 'meshoptimizer'
import { writeFileSync } from 'node:fs'
const [src, out, ratioArg] = process.argv.slice(2)
const KEEP = {
  CarPaintWhite: 'paint', CarPaintBlack: 'black', Plastic25: 'black', BlackNoSplecular: 'black', CarUnderBlack: 'black', RearWhipper: 'black', WindowsBlackSticker: 'black',
  Rubber: 'rubber', Pneumatic: 'tyre', Rims: 'rim', ChromeRims: 'rim',
  CristalTintado: 'glass', Cristal: 'glass', HeadLampGlasses: 'lampGlass', ExteriorHeadLightsGlass: 'lampGlass',
  ChromedReflectors: 'chrome', RetroGlass: 'chrome', MainHeadLightGlass: 'lampWhite', LedFrontLight: 'lampWhite', RearLampInteriorGlasses: 'lampBack',
  LedRearLight: 'tailRed', BackRedReflectors: 'tailRed', Matricula: 'plate',

}
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
const doc = await io.read(src)
const root = doc.getRoot()
for (const m of root.listMeshes()) for (const p of m.listPrimitives()) {
  const k = KEEP[p.getMaterial()?.getName()]
  if (!k) p.dispose()
}
for (const m of root.listMeshes()) if (!m.listPrimitives().length) m.dispose()
// Positions only: UV and normal seams would stop the simplifier; normals are rebuilt with a
// crease angle when the car is built.
for (const m of root.listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (s !== 'POSITION') p.setAttribute(s, null)
await MeshoptSimplifier.ready
const ratio = Number(ratioArg ?? 0.06)
await doc.transform(prune(), dedup(), flatten(), join({ keepNamed: false }), weld(), simplify({ simplifier: MeshoptSimplifier, ratio, error: Number(process.argv[5] ?? 0.004), lockBorder: false }))
// Bake world transforms, group by our part name.
const parts = new Map()
const mul = (m, x, y, z, w) => [m[0] * x + m[4] * y + m[8] * z + m[12] * w, m[1] * x + m[5] * y + m[9] * z + m[13] * w, m[2] * x + m[6] * y + m[10] * z + m[14] * w]
let tris = 0
for (const node of root.listNodes()) {
  const mesh = node.getMesh(); if (!mesh) continue
  const M = node.getWorldMatrix()
  const det = M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5])
  for (const p of mesh.listPrimitives()) {
    const key = KEEP[p.getMaterial().getName()]
    if (!parts.has(key)) parts.set(key, { pos: [], nrm: [], idx: [] })
    const P = parts.get(key), base = P.pos.length / 3
    const pa = p.getAttribute('POSITION'), na = p.getAttribute('NORMAL'), ia = p.getIndices()
    const v = [], n = []
    for (let i = 0; i < pa.getCount(); i++) {
      pa.getElement(i, v); P.pos.push(...mul(M, v[0], v[1], v[2], 1))
      if (na) { na.getElement(i, n); const t = mul(M, n[0], n[1], n[2], 0); const l = Math.hypot(...t) || 1; P.nrm.push(t[0] / l, t[1] / l, t[2] / l) } else P.nrm.push(0, 1, 0)
    }
    const cnt = ia ? ia.getCount() : pa.getCount()
    for (let i = 0; i < cnt; i += 3) {
      const a = ia ? ia.getScalar(i) : i, b = ia ? ia.getScalar(i + 1) : i + 1, c = ia ? ia.getScalar(i + 2) : i + 2
      if (det < 0) P.idx.push(base + a, base + c, base + b); else P.idx.push(base + a, base + b, base + c)
    }
    tris += cnt / 3
  }
}
// Drop tiny loose pieces (bolts, grille cells, clips): invisible at road distances.
for (const [k, P] of parts) {
  const nv = P.pos.length / 3, par = new Int32Array(nv).map((_, i) => i)
  const f = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i] } return i }
  // weld by position first so split normals don't break components
  const key = new Map()
  for (let i = 0; i < nv; i++) { const h = P.pos.slice(i * 3, i * 3 + 3).map(v => Math.round(v * 10)).join(','); if (key.has(h)) par[f(i)] = f(key.get(h)); else key.set(h, i) }
  for (let t = 0; t < P.idx.length; t += 3) { const a = f(P.idx[t]), b = f(P.idx[t + 1]), c = f(P.idx[t + 2]); par[b] = a; par[f(c)] = a }
  const box = new Map()
  for (let i = 0; i < nv; i++) { const r = f(i); let bb = box.get(r); if (!bb) box.set(r, bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]); for (let q = 0; q < 3; q++) { bb[q] = Math.min(bb[q], P.pos[i * 3 + q]); bb[q + 3] = Math.max(bb[q + 3], P.pos[i * 3 + q]) } }
  const minSize = k === 'glass' || k === 'paint' ? 0 : Number(process.env.MIN_PART ?? 3)
  const keep = r => { const bb = box.get(r); return Math.hypot(bb[3] - bb[0], bb[4] - bb[1], bb[5] - bb[2]) >= minSize }
  const idx = []
  for (let t = 0; t < P.idx.length; t += 3) if (keep(f(P.idx[t]))) idx.push(P.idx[t], P.idx[t + 1], P.idx[t + 2])
  P.idx = idx
}
// Bounds over the kept parts -> metres, x forward-to-back, y up, z centred.
let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]
for (const P of parts.values()) for (let i = 0; i < P.pos.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], P.pos[i + k]); mx[k] = Math.max(mx[k], P.pos[i + k]) }
console.log('tris', tris, 'bbox', mn.map(v => v.toFixed(2)), mx.map(v => v.toFixed(2)))
for (const [k, P] of parts) console.log(k, P.idx.length / 3)
// Pack: metres, x centred on the length, y from the ground, z centred; int16 millimetres and
// uint16 indices per part, base64 in a JS module (loads the same in the page and in Node).
const cx = (mn[0] + mx[0]) / 2, cz = (mn[2] + mx[2]) / 2, y0 = mn[1]
const chunks = [], meta = []
let off = 0
for (const [k, P] of parts) {
  const nv = P.pos.length / 3
  // drop unused vertices
  const used = new Int32Array(nv).fill(-1), pos = []
  const idx = P.idx.map(i => { if (used[i] < 0) { used[i] = pos.length / 3; pos.push(P.pos[i * 3], P.pos[i * 3 + 1], P.pos[i * 3 + 2]) } return used[i] })
  const q = new Int16Array(pos.length)
  for (let i = 0; i < pos.length; i += 3) { q[i] = Math.round((pos[i] - cx) * 10); q[i + 1] = Math.round((pos[i + 1] - y0) * 10); q[i + 2] = Math.round((pos[i + 2] - cz) * 10) }
  const ib = new Uint16Array(idx)
  meta.push([k, off, q.length / 3, off + q.byteLength, ib.length])
  chunks.push(Buffer.from(q.buffer), Buffer.from(ib.buffer)); off += q.byteLength + ib.byteLength
  if (off % 4) { chunks.push(Buffer.alloc(4 - off % 4)); off += 4 - off % 4 }
}
const b64 = Buffer.concat(chunks).toString('base64')
writeFileSync(out, `// Generated by tools/car_convert.mjs from "FREE // Honda E (Detailed Interior) 2021" by Alex Murias
// (https://sketchfab.com/3d-models/free-honda-e-detailed-interior-2021-814cf3f8cfd64594b1c4f96e873c3cef),
// CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed: exterior only, logos removed,
// simplified, quantised. Parts: [name, position byte offset, vertex count, index byte offset, index count];
// positions int16 millimetres (x along the length, y up from the ground, z across).
export const PARTS = ${JSON.stringify(meta)}
export const DATA = '${b64}'
`)
console.log('wrote', out, (b64.length / 1024).toFixed(0) + ' KB')
