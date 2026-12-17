// Enoden timetable at 鎌倉高校前1号踏切: a pure function of t (seconds), no THREE needed,
// so it can be checked from node.
//
// Pass k has the centre of the two-car unit over the crossing (x = 0) at T0 + k * PERIOD and
// runs toward +X for even k (from the left / Kamakura side), toward -X for odd k.

export const PERIOD = 75          // one pass every 75 s, alternating direction
export const T0 = 12              // pass 0 centred on the crossing at t = 12 s (the classic shot)
export const V_NEAR = 6.5         // m/s (23.4 km/h) through the crossing
export const V_FAR = 12.0         // m/s (43 km/h) far away
export const EASE_A = 10, EASE_B = 25   // |tau| over which speed ramps from V_NEAR to V_FAR
export const UNIT_LEN = 25.2      // two articulated cars, coupler face to coupler face
export const CROSS_HALF = 4.8     // CROSSING.x1
export const ALARM_LEAD = 30, ALARM_TAIL = 4
export const GATE_LEAD = 5, GATE_DOWN = 7, GATE_UP = 6

// Signed distance of the unit centre from the crossing, in the direction of travel, at
// time tau relative to the pass centre. Speed V_NEAR for |tau| < EASE_A, smoothstep ramp to
// V_FAR by EASE_B (integrated in closed form).
export function travel(tau) {
  const s = Math.abs(tau), span = EASE_B - EASE_A
  let d = 0
  if (s > EASE_B) d = span * 0.5 + (s - EASE_B)
  else if (s > EASE_A) { const u = (s - EASE_A) / span; d = span * (u * u * u - 0.5 * u * u * u * u) }
  return Math.sign(tau) * (V_NEAR * s + (V_FAR - V_NEAR) * d)
}
export function speedAt(tau) {
  const s = Math.abs(tau)
  const u = Math.min(1, Math.max(0, (s - EASE_A) / (EASE_B - EASE_A)))
  return V_NEAR + (V_FAR - V_NEAR) * u * u * (3 - 2 * u)
}

// tau at which travel(tau) = d (monotonic, bisection).
function tauFor(d) {
  let lo = -60, hi = 60
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (travel(m) < d) lo = m; else hi = m }
  return (lo + hi) / 2
}
// Nose enters the crossing / tail leaves it, relative to the pass centre.
export const TAU_NOSE = tauFor(-(UNIT_LEN / 2 + CROSS_HALF))
export const TAU_TAIL = tauFor(UNIT_LEN / 2 + CROSS_HALF)

const sstep = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u) }

export function trainState(t) {
  const k = Math.round((t - T0) / PERIOD)
  const tc = T0 + k * PERIOD
  const tau = t - tc
  const dir = (k & 1) === 0 ? 1 : -1
  const x = dir * travel(tau)
  // Alarm/gate windows. The very first pass (t < 0 does not exist) gets a shortened lead so
  // that t = 0 is quiet and the gate is still fully down before the nose arrives.
  let alarmStart = TAU_NOSE - ALARM_LEAD
  alarmStart = Math.max(alarmStart, -tc + 0.5)
  const avail = TAU_NOSE - 1.5 - alarmStart
  const gateLead = Math.min(GATE_LEAD, Math.max(0.5, avail - GATE_DOWN))
  const gateStart = alarmStart + gateLead
  const gateDur = Math.min(GATE_DOWN, TAU_NOSE - 1.5 - gateStart)
  const alarmEnd = TAU_TAIL + ALARM_TAIL
  const alarm = tau >= alarmStart && tau < alarmEnd
  let gate = 0
  if (tau >= gateStart && tau < TAU_TAIL) gate = sstep((tau - gateStart) / gateDur)
  else if (tau >= TAU_TAIL) gate = 1 - sstep((tau - TAU_TAIL) / GATE_UP)
  return {
    alarm, gate,
    fromLeft: alarm && dir > 0,
    fromRight: alarm && dir < 0,
    // extras for anyone who wants them
    x, dir, speed: speedAt(tau), pass: k, tau,
  }
}
