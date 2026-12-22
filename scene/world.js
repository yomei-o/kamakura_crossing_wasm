// Shared layout of the 鎌倉高校前1号踏切 scene. Every module builds against these numbers.
//
// Units are metres. +Y is up. The sea lies toward -Z, the hill toward +Z.
// Standing on the slope and looking at the sea (-Z), +X is to the RIGHT (west, toward
// Enoshima and the sun) and -X is to the LEFT (east, toward Kamakura).
//
//   z = +90 ........ top of the slope (road climbs at ~14%)
//   z = +4  ........ foot of the slope, road becomes level (y = 0)
//   z = +2.4 .. -2.4 crossing deck; single Enoden track centred on z = 0, running along X
//   z = -3.2 ....... seaward edge of the railway (fence with a gap for the road)
//   z = -5 .. -17 .. Route 134 (two lanes, centre line z = -11)
//   z = -17 .. -19.5 seaside pavement (+0.15)
//   z = -19.6 ...... sea wall cap with bollards / railing, then a drop to the beach
//   z = -21 .. -42 . 七里ヶ浜 beach (y ~ -3.6), waterline near z = -42
//   y = -4.0 ....... sea level

import * as THREE from 'three'

export const SEA_LEVEL = -4.0
export const RAIL_TOP = 0.0          // top of rail at the crossing
export const GAUGE = 1.067           // Enoden is 1067 mm
export const TRACK_Z = 0
export const ROAD_HALF = 3.5         // slope road is 7 m kerb to kerb, centred on x = 0
export const PAVE_W = 1.3            // pavement width each side of the slope road
export const CROSSING = { x0: -4.8, x1: 4.8, z0: -2.4, z1: 2.4 }
export const R134 = { z0: -17, z1: -5, centre: -11 }
export const SEAWALL_Z = -19.6
export const BEACH = { z0: -42, z1: -21, y: -3.6 }
export const CATENARY_HEIGHT = 5.0   // contact wire above rail top
export const SLOPE = { foot: 4, top: 90, grade: 0.14 }
// Left retaining wall (間知石積み): its face at the road leans back WALL_BATTER m per metre of
// height; the top is LEFT_WALL_TOP(z) above the road.
export const WALL_BATTER = 0.15
export const leftWallTop = z => slopeHeight(z) + 2.6 + 1.6 * (z - 4) / 116

// Low western sun over Sagami Bay, slightly left of Enoshima (where the reference video has it:
// ~11 deg right of the slope road, ~6.5 deg up, clear of the poles in the opening shot).
export const SUN_DIR = new THREE.Vector3(0.19, 0.113, -0.975).normalize()
export const SUN_COLOR = new THREE.Color(1.0, 0.74, 0.5)
export const SUN_INTENSITY = 7.5
export const ENOSHIMA = new THREE.Vector3(1600, SEA_LEVEL, -3100)

// Height of the walkable/drivable ground surface at (x, z), without kerbs.
export function slopeHeight(z) {
  // C1-smooth start of the grade so the foot of the hill does not show a crease.
  const s = z - SLOPE.foot
  if (s <= 0) return 0
  const blend = 8
  if (s < blend) return SLOPE.grade * s * s / (2 * blend)
  return SLOPE.grade * (s - blend / 2)
}

export function groundHeight(x, z) {
  if (z < SEAWALL_Z - 1.2) return BEACH.y
  let y = slopeHeight(z)
  const ax = Math.abs(x)
  if (z > CROSSING.z1 + 0.4 && ax > ROAD_HALF && ax < ROAD_HALF + PAVE_W) y += 0.15
  if (z < R134.z0 && z > SEAWALL_Z) y += 0.15
  return y
}

// Where a walker may stand. Returns false for walls, the sea and anything off-map.
export function walkable(x, z) {
  if (z < SEAWALL_Z + 0.35 || z > SLOPE.top) return false
  if (Math.abs(x) > 60) return false
  // On the slope the road corridor is bounded by the retaining wall (left) and the
  // garden wall (right).
  if (z > CROSSING.z1 + 0.5 && Math.abs(x) > ROAD_HALF + PAVE_W - 0.25) return false
  // Railway fence except at the crossing.
  if (z < -2.9 && z > -3.5 && Math.abs(x) > CROSSING.x1) return false
  if (z > 2.6 && z < 3.4 && Math.abs(x) > CROSSING.x1) return false
  return true
}

// Named viewpoints for screenshots and the start position. yaw 0 looks toward -Z (the sea).
export const VIEWS = {
  // The opening shot of the reference video, fitted to its first frame (crosswalk, stop line,
  // 止まれ, mirror and horizon): 16.5 m up the hill, a little left of the centre line, turned
  // slightly right, pitched down ~4.3 deg, 78 deg horizontal field of view.
  slope:    { x: -0.2, z: 16.5, yaw: 0.03, pitch: -0.075, hfov: 78 },
  crossing: { x: 2.2,  z: 4.2, yaw: 0.35, pitch: 0.02 },    // right next to the warning post
  sea:      { x: -1.5, z: -18.6, yaw: Math.PI - 0.15, pitch: 0.05 }, // seaside pavement looking back
  r134:     { x: 8,    z: -16, yaw: 0.9, pitch: 0.0 },       // toward Enoshima along the bay
  top:      { x: 0.5,  z: 60,  yaw: 0.0, pitch: -0.08 },
}
export const EYE_HEIGHT = 1.62
