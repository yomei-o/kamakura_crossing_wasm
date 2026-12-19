// Build the crossing with the scene modules of the three.js version (scene/), with no
// renderer at all: the result is plain three.js meshes, canvases and images. The same code
// runs in the page (feeding the WASM renderer) and in Node (baking the GI volume).
import * as THREE from 'three'
import { buildTerrain } from '../scene/terrain.js'
import { buildProps } from '../scene/props.js'
import { buildCars } from '../scene/cars.js'
import { createTrain } from '../scene/train.js'
import { SEA_LEVEL } from '../scene/world.js'

// The pose everything is exported (and lit) in: pass 0 has the train centred on the crossing.
export const REST_T = 12

// Canvas noise in a few texture painters uses Math.random: make it repeatable so the page and
// the bake see the same textures.
function seedRandom(seed) {
  let s = seed >>> 0
  Math.random = () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Sagami Bay as geometry only: the renderer shades it (waves, Fresnel sky, sun glitter).
// Radial rings, dense near the shore and sparse out to 30 km.
function seaMesh() {
  const rings = 70, seg = 96
  const pos = [], idx = []
  for (let r = 0; r <= rings; r++) {
    const rr = r === 0 ? 0 : 20 * Math.pow(1.14, r) - 18
    for (let s = 0; s <= seg; s++) {
      const a = (s / seg) * Math.PI * 2
      pos.push(Math.cos(a) * rr, 0, Math.sin(a) * rr)
    }
  }
  for (let r = 0; r < rings; r++) for (let s = 0; s < seg; s++) {
    const a = r * (seg + 1) + s, b = a + 1, c = a + seg + 1, d = c + 1
    idx.push(a, b, c, b, d, c)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3))
  g.setIndex(idx)
  const m = new THREE.MeshBasicMaterial({ color: 0x0a2030 })
  m.name = 'sea'
  m.userData.sea = true
  const sea = new THREE.Mesh(g, m)
  sea.position.set(0, SEA_LEVEL, -46)
  sea.name = 'sea'
  sea.userData.noGI = true
  return sea
}

// Every texture used by a material has its image (polled: the loading manager's onLoad can
// fire between batches of loads).
async function texturesLoaded(scene) {
  const pending = () => {
    let n = 0
    scene.traverse(o => {
      const m = o.material
      if (!m || Array.isArray(m)) return
      for (const k of ['map', 'emissiveMap', 'alphaMap']) if (m[k] && !(m[k].image?.width > 0)) n++
    })
    return n
  }
  const t0 = Date.now()
  while (pending() > 0) {
    if (Date.now() - t0 > 30000) throw Error('textures did not load: ' + pending())
    await new Promise(r => setTimeout(r, 30))
  }
}

export async function buildWorld(step = () => {}) {
  seedRandom(20261217)
  const scene = new THREE.Scene()
  const world = new THREE.Group()
  world.name = 'world'
  world.add(buildTerrain())
  scene.add(world)
  await step('terrain')
  const props = buildProps(world)
  await step('props')
  // Cars are off until they hold up next to the reference (the box models read as fake).
  const cars = globalThis.process?.env?.KC_CARS || globalThis.location?.search?.includes('cars') ? buildCars(world, REST_T) : { update() {} }
  await step('cars')
  const train = createTrain(scene)
  await step('train')
  scene.add(seaMesh())
  await texturesLoaded(scene)
  await step('textures')
  const animate = t => {
    const st = train.update(t)
    props.update(t, st)
    cars.update(t)
    scene.updateMatrixWorld(true)
    return st
  }
  // Settle the smoothed lamp levels, then pose at REST_T.
  for (let i = 0; i < 8; i++) animate(REST_T)
  return { scene, animate }
}
