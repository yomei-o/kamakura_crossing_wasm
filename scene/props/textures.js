// Canvas-drawn textures for the crossing props: hazard stripes, sign faces, stickers, LEDs.
// All drawn once at startup.

import * as THREE from 'three'
import { canvasTexture } from '../materials.js'

const JP = '"Yu Gothic","Hiragino Sans","Noto Sans JP","Meiryo",sans-serif'

function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647) }

// Light grime / chips so painted faces do not look vector-clean.
function grit(c, w, h, seed = 3, amount = 1) {
  const r = rng(seed)
  for (let i = 0; i < (w * h) / 60 * amount; i++) {
    c.fillStyle = r() < 0.7 ? `rgba(40,35,30,${r() * 0.12})` : `rgba(255,250,240,${r() * 0.1})`
    c.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2)
  }
}

const YEL = [232, 176, 12], BLK = [24, 22, 20]

// Hazard stripes. kind 'diag': 45-degree stripes, `pairs` yellow+black pairs per tile.
// kind 'band': bands across v (along a pipe's length).
function stripes(kind, pairs, cA = YEL, cB = BLK, seed = 5) {
  const t = canvasTexture(256, 256, (c, w, h) => {
    const img = c.createImageData(w, h)
    const r = rng(seed)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const f = kind === 'diag' ? (x + y) / w : y / h
      const on = Math.floor(f * pairs * 2) % 2 === 0
      const col = on ? cA : cB
      const n = 0.93 + r() * 0.12
      const i = (y * w + x) * 4
      img.data[i] = Math.min(255, col[0] * n); img.data[i + 1] = Math.min(255, col[1] * n); img.data[i + 2] = Math.min(255, col[2] * n); img.data[i + 3] = 255
    }
    c.putImageData(img, 0, 0)
    grit(c, w, h, seed, 0.6)
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

// What the convex curve mirror shows: the slope road behind the viewer, the stone wall and
// the hedge either side, houses and the evening sky. Drawn flat, then bent like a fisheye.
function mirrorView(w, h) {
  const src = document.createElement('canvas'); src.width = w; src.height = h
  const c = src.getContext('2d')
  const hz = h * 0.47, vx = w * 0.52
  const sky = c.createLinearGradient(0, 0, 0, hz)
  sky.addColorStop(0, '#6f93c4'); sky.addColorStop(0.6, '#b9c4cf'); sky.addColorStop(1, '#efd6a6')
  c.fillStyle = sky; c.fillRect(0, 0, w, hz)
  const r = rng(11)
  // Houses and trees up the hill.
  for (let x = -10; x < w + 10; x += 14 + r() * 18) {
    const bw = 16 + r() * 26, bh = 14 + r() * 26
    c.fillStyle = r() < 0.5 ? '#cbbfa8' : r() < 0.5 ? '#9c9a94' : '#e3ddcf'
    c.fillRect(x, hz - bh, bw, bh)
    c.fillStyle = '#4b4b4f'
    c.beginPath(); c.moveTo(x - 3, hz - bh); c.lineTo(x + bw / 2, hz - bh - 8 - r() * 6); c.lineTo(x + bw + 3, hz - bh); c.fill()
    c.fillStyle = 'rgba(60,70,80,0.55)'
    for (let k = 0; k < 2; k++) c.fillRect(x + 3 + k * bw / 2, hz - bh + 5, bw / 4, bh / 4)
  }
  for (let i = 0; i < 9; i++) {
    c.fillStyle = `rgb(${40 + r() * 30},${70 + r() * 30},${35 + r() * 20})`
    c.beginPath(); c.arc(r() * w, hz - 8 - r() * 20, 10 + r() * 16, 0, Math.PI * 2); c.fill()
  }
  // Ground: stone wall wedge (left), hedge (right), pavements, road.
  c.fillStyle = '#5d564c'
  c.beginPath(); c.moveTo(0, hz - 60); c.lineTo(vx - 18, hz - 4); c.lineTo(vx - 18, hz + 2); c.lineTo(0, h); c.fill()
  c.strokeStyle = 'rgba(30,26,22,0.6)'; c.lineWidth = 1
  for (let k = -12; k < 30; k++) {
    c.beginPath(); c.moveTo(0, hz - 60 + k * 14); c.lineTo(vx - 18, hz - 1); c.stroke()
  }
  c.fillStyle = '#3c5a2c'
  c.beginPath(); c.moveTo(w, hz - 30); c.lineTo(vx + 20, hz - 3); c.lineTo(vx + 20, hz + 2); c.lineTo(w, h * 0.8); c.fill()
  c.fillStyle = '#8f8a82'
  c.beginPath(); c.moveTo(0, h); c.lineTo(vx - 18, hz + 2); c.lineTo(vx + 20, hz + 2); c.lineTo(w, h * 0.8); c.lineTo(w, h); c.fill()
  c.fillStyle = '#4e4d4c'
  c.beginPath(); c.moveTo(w * 0.08, h); c.lineTo(vx - 10, hz + 2); c.lineTo(vx + 12, hz + 2); c.lineTo(w * 0.98, h); c.fill()
  c.strokeStyle = '#d9d6cf'; c.lineWidth = 2
  for (const [a, b] of [[w * 0.12, vx - 9], [w * 0.94, vx + 11]]) { c.beginPath(); c.moveTo(a, h); c.lineTo(b, hz + 2); c.stroke() }
  // Poles.
  c.fillStyle = '#56524c'
  for (const [x, t] of [[w * 0.2, 0.9], [w * 0.83, 0.75], [w * 0.64, 0.5]]) c.fillRect(x, hz - 90 * t, 3 * t + 1, 100 * t)
  // Bend: a fisheye toward the rim, darker and bluer at the edge like mirror glass.
  const a = c.getImageData(0, 0, w, h).data
  const out = document.createElement('canvas'); out.width = w; out.height = h
  const oc = out.getContext('2d'), img = oc.createImageData(w, h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x + 0.5) / w * 2 - 1, v = (y + 0.5) / h * 2 - 1, rr = Math.hypot(u, v)
    const k = 0.55 + 0.45 * rr * rr          // the rim shows more of the world
    const sx = Math.min(w - 1, Math.max(0, Math.round(((u * k + 1) / 2) * w - 0.5)))
    const sy = Math.min(h - 1, Math.max(0, Math.round(((v * k + 1) / 2) * h - 0.5)))
    const i = (y * w + x) * 4, j = (sy * w + sx) * 4
    const dark = 1 - 0.35 * Math.pow(Math.min(1, rr), 3)
    img.data[i] = a[j] * dark * 0.95; img.data[i + 1] = a[j + 1] * dark * 0.98; img.data[i + 2] = Math.min(255, a[j + 2] * dark * 1.04); img.data[i + 3] = 255
  }
  oc.putImageData(img, 0, 0)
  return out
}

export const tex = {
  mirrorView: () => canvasTexture(256, 256, (c, w, h) => c.drawImage(mirrorView(w, h), 0, 0)),
  // tile covers `period` metres when UVs are in metres (see stripe materials in props.js)
  diag: () => stripes('diag', 2),
  band: () => stripes('band', 1),
  redWhite: () => stripes('band', 2, [200, 30, 28], [236, 234, 228], 9),

  noParking: () => canvasTexture(256, 256, (c, w, h) => {
    const cx = w / 2, cy = h / 2, r = w / 2
    c.fillStyle = '#eeeeea'; c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#c42020'; c.beginPath(); c.arc(cx, cy, r * 0.965, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#1d4c9c'; c.beginPath(); c.arc(cx, cy, r * 0.79, 0, Math.PI * 2); c.fill()
    c.save(); c.beginPath(); c.arc(cx, cy, r * 0.8, 0, Math.PI * 2); c.clip()
    c.strokeStyle = '#c42020'; c.lineWidth = w * 0.1
    c.beginPath(); c.moveTo(cx - r, cy - r); c.lineTo(cx + r, cy + r); c.stroke(); c.restore()
    grit(c, w, h, 11)
  }),

  pedestrian: () => canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#f0f0ec'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#1f55a8'; c.fillRect(6, 6, w - 12, h - 12)
    c.fillStyle = '#f4f4f0'
    c.beginPath(); c.moveTo(w / 2, h * 0.1); c.lineTo(w * 0.9, h * 0.86); c.lineTo(w * 0.1, h * 0.86); c.closePath(); c.fill()
    c.fillStyle = '#151515'
    for (let i = 0; i < 4; i++) c.fillRect(w * (0.3 + i * 0.11), h * 0.76, w * 0.06, h * 0.06)
    c.beginPath(); c.arc(w * 0.5, h * 0.36, w * 0.045, 0, Math.PI * 2); c.fill()
    c.lineCap = 'round'; c.strokeStyle = '#151515'; c.lineWidth = w * 0.045
    c.beginPath(); c.moveTo(w * 0.5, h * 0.43); c.lineTo(w * 0.47, h * 0.6)
    c.moveTo(w * 0.47, h * 0.6); c.lineTo(w * 0.4, h * 0.73)
    c.moveTo(w * 0.47, h * 0.6); c.lineTo(w * 0.57, h * 0.72)
    c.moveTo(w * 0.42, h * 0.52); c.lineTo(w * 0.5, h * 0.45); c.lineTo(w * 0.59, h * 0.53)
    c.stroke()
    grit(c, w, h, 13)
  }),

  stop: () => canvasTexture(256, 222, (c, w, h) => {
    const tri = (inset, col) => {
      c.fillStyle = col; c.beginPath()
      c.moveTo(inset * 1.7, inset); c.lineTo(w - inset * 1.7, inset); c.lineTo(w / 2, h - inset * 2); c.closePath(); c.fill()
    }
    tri(0, '#f0f0ea'); tri(9, '#c8231e')
    c.fillStyle = '#f6f6f2'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 50px ${JP}`
    c.fillText('止まれ', w / 2, h * 0.3)
    grit(c, w, h, 17)
  }),

  crossingAhead: () => canvasTexture(256, 256, (c, w, h) => {
    const d = (inset, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(w / 2, inset); c.lineTo(w - inset, h / 2); c.lineTo(w / 2, h - inset); c.lineTo(inset, h / 2); c.closePath(); c.fill() }
    d(0, '#1a1a1a'); d(8, '#f2c21b'); d(16, '#1a1a1a'); d(20, '#f2c21b')
    c.fillStyle = '#1a1a1a'
    // steam locomotive silhouette
    c.fillRect(w * 0.3, h * 0.45, w * 0.36, h * 0.1)
    c.fillRect(w * 0.55, h * 0.37, w * 0.13, h * 0.18)
    c.fillRect(w * 0.34, h * 0.39, w * 0.05, h * 0.07)
    for (const x of [0.36, 0.47, 0.6]) { c.beginPath(); c.arc(w * x, h * 0.58, w * 0.045, 0, Math.PI * 2); c.fill() }
    c.fillRect(w * 0.27, h * 0.63, w * 0.46, h * 0.015)
    grit(c, w, h, 19)
  }),

  intersectionName: () => canvasTexture(512, 128, (c, w, h) => {
    c.fillStyle = '#e6e8ea'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#1d4a96'; c.fillRect(4, 4, w - 8, h - 8)
    c.fillStyle = '#f5f5f2'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 60px ${JP}`; c.fillText('鎌倉高校前', w / 2, h * 0.4)
    c.font = `26px sans-serif`; c.fillText('Kamakurakokomae', w / 2, h * 0.8)
    grit(c, w, h, 23)
  }),

  routeSign: () => canvasTexture(512, 296, (c, w, h) => {
    c.fillStyle = '#e6e8ea'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#1d4a96'; c.fillRect(5, 5, w - 10, h - 10)
    c.strokeStyle = '#f2f2ee'; c.fillStyle = '#f2f2ee'; c.lineWidth = 10
    // T-junction diagram: straight bar along the bottom, stub up
    c.beginPath(); c.moveTo(40, h * 0.62); c.lineTo(w - 40, h * 0.62); c.moveTo(w / 2, h * 0.62); c.lineTo(w / 2, h * 0.9); c.stroke()
    const head = (x, dir) => { c.beginPath(); c.moveTo(x, h * 0.62 - 20); c.lineTo(x + dir * 26, h * 0.62); c.lineTo(x, h * 0.62 + 20); c.fill() }
    head(36, -1); head(w - 36, 1)
    c.textBaseline = 'middle'; c.font = `bold 44px ${JP}`
    c.textAlign = 'left'; c.fillText('鎌倉', 34, h * 0.3)
    c.textAlign = 'right'; c.fillText('江の島', w - 34, h * 0.3)
    c.font = `18px sans-serif`
    c.textAlign = 'left'; c.fillText('Kamakura', 36, h * 0.46)
    c.textAlign = 'right'; c.fillText('Enoshima', w - 36, h * 0.46)
    // Route 134 shield (inverted pentagon)
    const sx = w / 2, sy = h * 0.28
    c.fillStyle = '#f2f2ee'; c.beginPath(); c.moveTo(sx - 46, sy - 40); c.lineTo(sx + 46, sy - 40); c.lineTo(sx + 46, sy + 14); c.lineTo(sx, sy + 46); c.lineTo(sx - 46, sy + 14); c.closePath(); c.fill()
    c.fillStyle = '#1d4a96'; c.beginPath(); c.moveTo(sx - 40, sy - 34); c.lineTo(sx + 40, sy - 34); c.lineTo(sx + 40, sy + 11); c.lineTo(sx, sy + 39); c.lineTo(sx - 40, sy + 11); c.closePath(); c.fill()
    c.fillStyle = '#f2f2ee'; c.textAlign = 'center'; c.font = `bold 36px sans-serif`; c.fillText('134', sx, sy + 2)
    c.font = `bold 13px ${JP}`; c.fillText('国道', sx, sy - 24)
    grit(c, w, h, 29)
  }),

  cabinetSticker: () => canvasTexture(256, 340, (c, w, h) => {
    c.fillStyle = '#f3f1ea'; c.fillRect(0, 0, w, h)
    c.strokeStyle = '#d02420'; c.lineWidth = 6; c.strokeRect(6, 6, w - 12, h - 12)
    // prohibition pictogram: walking person in a red ring with slash
    const cx = w / 2, cy = h * 0.33, r = w * 0.27
    c.fillStyle = '#1a1a1a'
    c.beginPath(); c.arc(cx, cy - r * 0.45, r * 0.14, 0, Math.PI * 2); c.fill()
    c.lineCap = 'round'; c.strokeStyle = '#1a1a1a'; c.lineWidth = 11
    c.beginPath(); c.moveTo(cx, cy - r * 0.28); c.lineTo(cx - 3, cy + r * 0.2)
    c.lineTo(cx - r * 0.3, cy + r * 0.62); c.moveTo(cx - 3, cy + r * 0.2); c.lineTo(cx + r * 0.3, cy + r * 0.6)
    c.moveTo(cx - r * 0.35, cy); c.lineTo(cx, cy - r * 0.2); c.lineTo(cx + r * 0.35, cy + r * 0.05); c.stroke()
    c.strokeStyle = '#d02420'; c.lineWidth = 14
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke()
    c.beginPath(); c.moveTo(cx - r * 0.7, cy - r * 0.7); c.lineTo(cx + r * 0.7, cy + r * 0.7); c.stroke()
    c.fillStyle = '#c81f1b'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 40px ${JP}`; c.fillText('立入禁止', w / 2, h * 0.7)
    c.fillStyle = '#222'; c.font = `bold 19px ${JP}`; c.fillText('関係者以外', w / 2, h * 0.82)
    c.font = `15px ${JP}`; c.fillText('江ノ島電鉄', w / 2, h * 0.9)
    grit(c, w, h, 31, 1.5)
  }),

  cabinetLabel: () => canvasTexture(256, 160, (c, w, h) => {
    c.fillStyle = '#f2f2ec'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#2f8a4a'; c.fillRect(0, 0, w, h * 0.3)
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 26px ${JP}`; c.fillText('踏切制御箱', w / 2, h * 0.15)
    c.fillStyle = '#222'; c.font = `18px ${JP}`
    c.fillText('鎌倉高校前1号踏切', w / 2, h * 0.5); c.fillText('異常時連絡先', w / 2, h * 0.68)
    c.font = `bold 18px sans-serif`; c.fillText('0466-xx-xxxx', w / 2, h * 0.85)
    grit(c, w, h, 37, 1.5)
  }),

  // Notice boards by the crossing (generic): a neighbourhood map and a manners notice with
  // pictograms, sun-faded, as on the right-hand pavement in the photos.
  noticeMap: () => canvasTexture(256, 352, (c, w, h) => {
    c.fillStyle = '#eef0ea'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#2d6a8e'; c.fillRect(0, 0, w, 44)
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 26px ${JP}`; c.fillText('周辺案内図', w / 2, 23)
    const r = rng(41)
    c.fillStyle = '#9cc8dc'; c.fillRect(10, 230, w - 20, 112)                     // the sea
    c.fillStyle = '#e8e2c8'; c.fillRect(10, 214, w - 20, 18)                      // beach
    c.fillStyle = '#cfe0b8'; c.fillRect(10, 54, w - 20, 160)                      // land
    c.strokeStyle = '#fafafa'; c.lineWidth = 9
    c.beginPath(); c.moveTo(10, 205); c.bezierCurveTo(90, 200, 170, 212, w - 10, 196); c.stroke()   // R134
    c.strokeStyle = '#4b8a4e'; c.lineWidth = 4
    c.beginPath(); c.moveTo(10, 186); c.bezierCurveTo(90, 182, 170, 192, w - 10, 178); c.stroke()  // railway
    c.strokeStyle = '#fafafa'; c.lineWidth = 6
    for (let i = 0; i < 6; i++) { const x = 30 + r() * (w - 60); c.beginPath(); c.moveTo(x, 186); c.lineTo(x + (r() - 0.5) * 60, 56); c.stroke() }
    for (let i = 0; i < 26; i++) { c.fillStyle = r() < 0.5 ? '#e6d6b6' : '#d8c8c0'; c.fillRect(14 + r() * (w - 40), 60 + r() * 110, 10 + r() * 16, 8 + r() * 12) }
    c.fillStyle = '#d43a2a'; c.beginPath(); c.arc(w * 0.52, 190, 7, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#333'; c.font = `bold 12px ${JP}`; c.fillText('現在地', w * 0.52, 172)
    grit(c, w, h, 43, 1.4)
    c.fillStyle = 'rgba(255,250,235,0.18)'; c.fillRect(0, 0, w, h)                // faded
  }),
  noticeManners: () => canvasTexture(256, 352, (c, w, h) => {
    c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#c8322a'; c.fillRect(0, 0, w, 44)
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 24px ${JP}`; c.fillText('お願い', w / 2, 23)
    const lines = ['踏切内での撮影は', 'おやめください', '車道に出ないで', 'ください', 'ゴミは持ち帰りましょう']
    c.fillStyle = '#222'; c.font = `bold 17px ${JP}`
    lines.forEach((t, i) => c.fillText(t, w / 2 + 22, 66 + i * 26 + (i > 1 ? 8 : 0) + (i > 3 ? 8 : 0)))
    for (const [y, col] of [[70, '#c8322a'], [124, '#c8322a'], [182, '#2a64b0']]) {   // pictograms
      c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(30, y, 17, 0, Math.PI * 2); c.stroke()
      c.fillStyle = '#333'; c.fillRect(24, y - 8, 12, 16)
      if (col !== '#2a64b0') { c.beginPath(); c.moveTo(18, y - 12); c.lineTo(42, y + 12); c.stroke() }
    }
    c.fillStyle = '#555'; c.font = `13px ${JP}`
    for (let i = 0; i < 6; i++) c.fillRect(20, 226 + i * 16, w - 40 - (i % 3) * 30, 5)
    c.fillStyle = '#2d6a8e'; c.fillRect(0, h - 28, w, 28)
    grit(c, w, h, 47, 1.6)
    c.fillStyle = 'rgba(255,250,235,0.15)'; c.fillRect(0, 0, w, h)
  }),

  sosButton: () => canvasTexture(128, 180, (c, w, h) => {
    c.fillStyle = '#eceae2'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#e8b414'; c.fillRect(0, 0, w, h * 0.3)
    c.fillStyle = '#1a1a1a'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 20px ${JP}`; c.fillText('非常ボタン', w / 2, h * 0.15)
    c.fillStyle = '#b81c18'; c.beginPath(); c.arc(w / 2, h * 0.6, w * 0.26, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#e03a30'; c.beginPath(); c.arc(w / 2 - 4, h * 0.6 - 4, w * 0.18, 0, Math.PI * 2); c.fill()
    c.fillStyle = '#222'; c.font = `13px ${JP}`; c.fillText('押してください', w / 2, h * 0.9)
    grit(c, w, h, 41, 1.5)
  }),

  polePlate: (n) => canvasTexture(64, 192, (c, w, h) => {
    c.fillStyle = '#f0f0ea'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#1d4a96'; c.fillRect(0, 0, w, h * 0.22)
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'
    c.font = `bold 16px ${JP}`; c.fillText('東電', w / 2, h * 0.11)
    c.fillStyle = '#111'; c.font = `bold 17px ${JP}`
    'ＫＫ高校'.split('').forEach((ch, i) => c.fillText(ch, w / 2, h * (0.32 + i * 0.12)))
    c.font = `bold 16px sans-serif`; c.fillText(String(n), w / 2, h * 0.92)
    grit(c, w, h, 43 + n, 2)
  }),

  // LED arrow (white on black, dotted) for emissiveMap; points LEFT. Flip U for a right arrow.
  arrowLED: () => canvasTexture(128, 96, (c, w, h) => {
    const a = document.createElement('canvas'); a.width = w; a.height = h
    const g = a.getContext('2d')
    g.fillStyle = '#fff'
    g.beginPath(); g.moveTo(w * 0.1, h / 2); g.lineTo(w * 0.48, h * 0.1); g.lineTo(w * 0.48, h * 0.34); g.lineTo(w * 0.9, h * 0.34)
    g.lineTo(w * 0.9, h * 0.66); g.lineTo(w * 0.48, h * 0.66); g.lineTo(w * 0.48, h * 0.9); g.closePath(); g.fill()
    const px = g.getImageData(0, 0, w, h).data
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h)
    for (let y = 3; y < h; y += 7) for (let x = 3; x < w; x += 7) {
      const on = px[(y * w + x) * 4] > 128
      c.fillStyle = on ? '#fff' : '#0d0d0d'
      c.beginPath(); c.arc(x, y, 2.6, 0, Math.PI * 2); c.fill()
    }
  }),

  speakerGrill: () => canvasTexture(64, 64, (c, w, h) => {
    c.fillStyle = '#3a3c3e'; c.fillRect(0, 0, w, h)
    c.fillStyle = '#0c0c0c'
    for (let y = 6; y < h; y += 8) for (let x = 6; x < w; x += 8) { c.beginPath(); c.arc(x, y, 2.2, 0, Math.PI * 2); c.fill() }
  }),

  cabinetVent: () => canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#b6b9b8'; c.fillRect(0, 0, w, h)
    for (let y = 8; y < h - 4; y += 10) { c.fillStyle = '#4d5050'; c.fillRect(8, y, w - 16, 4); c.fillStyle = '#dfe1df'; c.fillRect(8, y + 4, w - 16, 2) }
    grit(c, w, h, 47, 2)
  }),
}
