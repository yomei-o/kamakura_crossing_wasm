// node sky.mjs [name] [out]  — the HDR sky as the renderer sees it, in WORLD directions.
// Same mapping and grade as the three.js version (scene/sky.js skyRadiance): the panorama is
// rotated and tilted so its sun sits on SUN_DIR, the horizon band is warmed and the sky away
// from the sun is graded toward blue. Output 1024x512 RGBE, row 0 = zenith, column u:
//   ray = (cos e cos a, sin e, cos e sin a),  a = (u - 0.5) * 2pi,  e = (0.5 - row/H) * pi
// File: 'KCSK' u32 w u32 h, then w*h*4 bytes (R,G,B,E; value = (m+.5)/256 * 2^(E-128)).
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import * as T from 'three'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))
const SKIES = {
  qwantani_sunrise_puresky: { u: 0.6003, elev: 2.20 },
  kloppenheim_06_puresky: { u: 0.6130, elev: 4.66 },
}
const name = process.argv[2] ?? 'kloppenheim_06_puresky'
const out = resolve(here, process.argv[3] ?? '../docs/sky.bin')
const SUN = new T.Vector3(0.24, 0.105, -0.95).normalize()   // scene/world.js SUN_DIR
const PU = SKIES[name].u, PE = SKIES[name].elev * Math.PI / 180

const b = readFileSync(resolve(here, '../assets/hdr', name + '_2k.hdr'))
const loader = new HDRLoader(); loader.setDataType(T.FloatType)
const tex = loader.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length))
const { width: pw, height: ph, data } = tex
function pano(u, v) {   // bilinear, v = 1 at the top row of the file
  const fx = u * pw - 0.5, fy = (1 - v) * ph - 0.5
  const x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0
  const c = [0, 0, 0]
  for (let k = 0; k < 4; k++) {
    const dx = k & 1, dy = k >> 1
    const x = (((x0 + dx) % pw) + pw) % pw, y = Math.min(ph - 1, Math.max(0, y0 + dy))
    const w = (dx ? ax : 1 - ax) * (dy ? ay : 1 - ay), i = (y * pw + x) * 4
    c[0] += data[i] * w; c[1] += data[i + 1] * w; c[2] += data[i + 2] * w
  }
  return c
}
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
function skyRadiance(x, y, z) {
  const l = Math.hypot(x, y, z); x /= l; y /= l; z /= l
  const elev = Math.asin(Math.max(-1, Math.min(1, y)))
  const sunElev = Math.asin(SUN.y)
  const az = Math.atan2(z, x) - Math.atan2(SUN.z, SUN.x) + (PU - 0.5) * 2 * Math.PI
  const tilt = (sunElev - PE) * (1 - sstep(sunElev, 1.55, elev))
  const pe = elev - tilt
  let u = az * 0.15915494 + 0.5; u -= Math.floor(u)
  const v = Math.min(0.999, Math.max(0.001, pe * 0.31830989 + 0.5))
  let c = pano(u, v)
  const below = sstep(0.0, -0.04, y)
  c = c.map((v, k) => v + ([0.05, 0.075, 0.095][k] - v) * below)
  const band = Math.exp(-Math.abs(y) * 9)
  c = c.map((v, k) => v * (1 + ([1.12, 0.98, 0.86][k] - 1) * band))
  const away = sstep(0.05, 0.6, Math.hypot(x - SUN.x, y - SUN.y, z - SUN.z))
  const up = sstep(0.0, 0.45, y)
  const g = up * away * 0.85 + up * 0.15
  c = c.map((v, k) => v * (1 + ([0.62, 0.82, 1.32][k] - 1) * g))
  return c
}
const W = 1024, H = 512, S = 3
const o = new Uint8Array(12 + W * H * 4)
o.set([75, 67, 83, 75]); const dv = new DataView(o.buffer); dv.setUint32(4, W, true); dv.setUint32(8, H, true)
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  let r = 0, g = 0, bl = 0
  for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
    const a = ((x + (sx + 0.5) / S) / W - 0.5) * 2 * Math.PI
    const e = (0.5 - (y + (sy + 0.5) / S) / H) * Math.PI
    const c = skyRadiance(Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a))
    r += c[0]; g += c[1]; bl += c[2]
  }
  r /= S * S; g /= S * S; bl /= S * S
  const m = Math.max(r, g, bl), i = 12 + (y * W + x) * 4
  if (m < 1e-32) { o[i] = o[i + 1] = o[i + 2] = o[i + 3] = 0; continue }
  const ex = Math.ceil(Math.log2(m) + 1e-9), s = 256 / Math.pow(2, ex)
  o[i] = Math.min(255, Math.floor(r * s)); o[i + 1] = Math.min(255, Math.floor(g * s)); o[i + 2] = Math.min(255, Math.floor(bl * s)); o[i + 3] = ex + 128
}
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, o)
console.log(name, pw + 'x' + ph, '->', W + 'x' + H, out)
