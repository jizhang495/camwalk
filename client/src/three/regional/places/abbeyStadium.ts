import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { stand } from '../parkerFurniture'
import { alongParts, lampColumn, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard, stripe } from '../yardParts'
import { offset } from '../yardPlan'
import {
  apron,
  cars,
  forecourtRail,
  gates,
  handrails,
  lamp,
  markers,
  path,
  towers,
  west,
} from './plans/abbeyStadium'

// Cambridge United's history group records four 37 m steel towers with
// 24 lamps per head. The catwalk and proportions follow John Sutton's
// 2023 view past the bridge. The lamps are unlit between matches.
// https://www.100yearsofcoconuts.co.uk/news/category/cambridge-united-supporters-club
// https://www.geograph.org.uk/photo/7658822
const steel = 'metal:#75797a'
const brace = 'metal:#565c5d'
const safety = 'enamel:#cda02e'
const font = 'Arial, sans-serif'
function floodlight(k: Kit) {
  const half = (h: number) => 1.59 - 0.031 * h
  for (let side = 0; side < 4; side++) {
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      k.rod(1.59, -0.18, 1.59, half(33), 33, half(33), 0.093, steel, 6)
      for (let tier = 0; tier < 8; tier++) {
        const lo = 4.1 * tier,
          hi = lo + 4.1
        const r = half(lo),
          t = half(hi)
        k.rod(-r, lo, r, t, hi, t, 0.033, brace, 5)
        k.rod(r, lo, r, -t, hi, t, 0.033, brace, 5)
        k.box(0, hi, t, 2 * t, 0.069, 0.08, steel)
      }
      k.box(0, 30.51, 1.45, 3, 0.059, 0.065, steel)
      k.box(1.45, 30.02, 1.45, 0.063, 1.06, 0.069, steel)
    })
  }
  k.box(0, 29.487, 0, 3.14, 0.124, 3.14, 'ribbedMetal:#575d5e')
  k.box(0, 6.9, -1.49, 2.254, 1.72, 0.411, 'ribbedMetal:#5f6360')
  k.box(0, 6.96, -1.717, 1.04, 1.123, 0.067, 'metal:#999b94')
  // A ladder up the rear face with an intermediate platform.
  for (const x of [-0.254, 0.254]) k.rod(x, 0, -1.699, x, 32.72, -0.679, 0.032, steel, 5)
  for (let i = 0; i < 72; i++) k.box(0, i * 0.45, -1.7 + i * 0.014, 0.568, 0.033, 0.051, steel)
  for (const x of [-2.664, -0.579, 0.579, 2.664]) k.box(x, 34.85, -0.275, 0.108, 4.498, 0.123, steel)
  for (let i = 0; i < 4; i++) {
    const y = 33.297 + i * 1.037
    k.box(0, y, -0.14, 5.381, 0.099, 0.216, steel)
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.889
      k.box(x, y, 0.174, 0.683, 0.695, 0.636, 'metal:#3b4142', 0.36)
      k.box(x, y - 0.122, 0.477, 0.586, 0.596, 0.073, 'glass:#afb4ae', 0.36)
    }
  }
  for (const y of [32.694, 36.989]) k.box(0, y, -0.258, 5.38, 0.085, 0.16, steel)
}

// The side facing the common has silver vertical pales. The low-traffic
// returns are sheeted. The ground stays closed between the stands.
function* perimeter(k: Kit) {
  for (const [i, line] of gates.entries()) {
    yield* alongParts(k, line, 3.1, (w, part, last) => {
      const high = i === 4 ? 2.97 : 2.568
      for (const x of last ? [-w / 2, w / 2] : [-w / 2])
        k.box(x, high / 2, 0, 0.105, high + 0.194, 0.128, steel)
      if (i === 1) {
        const n = Math.round(w / 0.127)
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) / n - 0.5) * w, 1.276, 0, 0.081, 2.545, 0.042, 'metal:#9da3a4')
        for (const h of [0.341, 2.119]) k.box(0, h, 0.037, w, 0.102, 0.065, steel)
      } else {
        k.box(
          0,
          high / 2 - 0.04,
          0,
          w,
          high + 0.14,
          0.042,
          part % 3 ? 'ribbedMetal:#929798' : 'ribbedMetal:#848986'
        )
        k.box(0, high + 0.019, 0, w, 0.069, 0.112, steel)
      }
    })
  }
  // The yellow boards at the gate remain useful from the public path.
  const line = gates[1]
  const yaw = yawOf(line[0], line[1])
  for (const [s, text] of [
    [3.4, 'SOUTH HABBIN'],
    [23.5, 'SOUTH STAND'],
  ] as const) {
    stand(k, offset(line, s, 0), yaw, () => {
      k.box(0, 2.14, 0.091, 2.386, 0.878, 0.09, safety)
      k.sign(0, 2.14, 0.151, 2.19, 0.67, text, 'transparent', '#292723', 0, { font, height: 0.64, weight: 800 })
    })
  }
  const lane = gates[4]
  stand(k, offset(lane, length(lane[0], lane[1]) / 2, 0), yawOf(lane[0], lane[1]), () => {
    k.box(0, 2.521, 0.056, 5.463, 0.596, 0.119, 'enamel:#3b413b')
    k.sign(0, 2.512, 0.125, 5.009, 0.46, 'NEWMARKET ROAD END', 'transparent', '#f1d88e', 0, {
      height: 0.72,
      weight: 800,
      font,
    })
    for (const x of [-2.7, 0, 2.7]) k.box(x, 1.07, 0.098, 0.091, 2.205, 0.123, steel)
    k.box(0, 1.187, 0.144, 0.57, 0.074, 0.082, brace)
    k.box(-2.134, 1.743, 0.094, 0.547, 0.34, 0.076, 'enamel:#507361')
  })
  // The rail opposite the cycle hoops frames the entrance. The
  // temporary advertising on it changes between photographs.
  yield* alongParts(k, forecourtRail, 2.7, (w, _, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.529, 0, 0.117, 1.14, 0.109, 'metal:#424342')
    for (const h of [0.239, 1.047]) k.box(0, h, 0, w, 0.061, 0.073, brace)
    k.box(0, 0.64, 0.037, w - 0.161, 0.755, 0.036, safety)
  })
}

function crossing(k: Kit) {
  // John Sutton, November 2023. Two pale marker posts stand on the
  // common side of FP12 near the column. Follow the turn of the asphalt
  // on both sides of the ramp junction, between the existing strips.
  // https://www.geograph.org.uk/photo/7658822
  for (const p of markers) {
    stand(k, p, 0.312, () => {
      k.box(0, 0.469, 0, 0.172, 1.088, 0.166, 'concreteBlock:#d0cbbd')
      k.box(0, 1.022, 0, 0.138, 0.063, 0.136, 'honedStone:#c8c5b9')
      k.box(0, 0.923, 0, 0.18, 0.076, 0.174, 'enamel:#99533c')
    })
  }
  const corners: Vec2[][] = [
    [
      [2401.51, -842.28],
      [2401.15, -841.99],
      [2400.78, -841.64],
      [2400.68, -841.14],
      [2400.85, -840.53],
      [2399.98, -841.88],
    ],
    [
      [2397.05, -840.84],
      [2397.65, -840.85],
      [2398.32, -840.81],
      [2398.97, -840.47],
      [2399.51, -839.89],
      [2398.68, -841.46],
    ],
  ]
  for (const ring of corners) pave(k, ring, -0.016, 'asphalt:#c6c1b7')
  // w495004439 has four steps and handrails beside the public crossing.
  // Retain the existing playable grade and bridge decks. The rails and
  // yellow nosings follow that grade, with the wheelchair branch left open.
  for (const [p, q] of handrails) {
    const d = length(p, q)
    terrain(k, () =>
      k.at(p[0], 0, p[1], yawOf(p, q), () => {
        for (const x of [0, d / 2, d]) k.rod(x, -0.044, 0, x, 0.912, 0, 0.035, steel, 6)
        for (const h of [0.486, 0.91]) k.rod(0, h, 0, d, h, 0, 0.035, 'metal:#b6b9b6', 6)
      })
    )
  }
  const steps = (route: Vec2[], count: number) => {
    for (let j = 0; j < count; j++) {
      const s = ((j + 0.5) * length(route[0], route[1])) / count
      const ends = [-1.06, 1.06].map((r) => offset(route, s, r))
      stripe(k, ends, [0, 2.12], 0, { wide: 0.1, y: 0.037, finish: 'marking:#e2bd47' })
    }
  }
  steps(path, 4)
  steps(
    [
      [2420.04, -865.95],
      [2421.8, -865.2],
    ],
    7
  )
  lampColumn(k, lamp[0], lamp[1], Math.PI * 0.61, 6.06, 'metal:#575e5d')
}

// The public path passes through rough grass and low scrub between
// the two footbridges. Leave the ramp and bridge ends clear.
function* verges(k: Kit) {
  const runs: [Vec2, Vec2, number][] = [
    [[2392.4, -837.62], [2396.85, -839.45], 1.12],
    [[2396.2, -838.96], [2401.23, -838.35], 0.91],
    [[2413.7, -850.9], [2420.05, -862.5], 1.4],
    [[2410.1, -856.5], [2414.2, -863.3], 0.88],
    [[2402, -838.7], [2410.7, -842.7], 0.97],
    [[2412.8, -834.8], [2421.4, -832.6], 1.84],
    [[2423.4, -869.3], [2425, -877.4], 1.36],
    [[2426.22, -885.6], [2429.68, -900.3], 1.55],
    [[2482.6, -995.7], [2492.6, -1021.4], 1.65],
  ]
  for (const [p, q, high] of runs) {
    const count = Math.ceil(length(p, q) / high)
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count
      const [x, z] = offset([p, q], u * length(p, q), (i % 3) * 0.174)
      shrub(k, x, z, high * (1.01 + Math.sin(7.3 * i + p[0]) * 0.21), i % 3 ? '#54723f' : '#6b824a')
    }
    yield
  }
  for (const [a, b] of [
    [
      [2392.37, -843.93],
      [2398.73, -846.31],
    ],
    [
      [2392.34, -837.98],
      [2396.36, -839.43],
    ],
    [
      [2398.7, -847.18],
      [2406.81, -852.05],
    ],
    [
      [2399.5, -846.5],
      [2406.15, -850.2],
    ],
    [
      [2413.4, -850.9],
      [2420.48, -863.8],
    ],
    [
      [2403, -838.75],
      [2411.5, -842.3],
    ],
  ] as [Vec2, Vec2][]) {
    for (let i = 0; i < 39; i++) {
      const [x, z] = offset([a, b], ((i + 0.5) * length(a, b)) / 39, Math.sin(i * 1.63) * 0.17)
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, 0, z], 0.46 + (i % 5) * 0.053, 0.81, i % 3 ? '#839048' : '#aa9c64', { cards: 5, seed: x })
      )
    }
    yield
  }
}

// w169998576 includes the grass beyond both goal lines. Use the centre
// of the surveyed pitch with a shorter marked field and broad run-offs.
function field(k: Kit) {
  const point = (u: number, v: number): Vec2 => [
    2505.82 + u * 0.98624 - v * 0.16537,
    -897.67 + u * 0.16537 + v * 0.98624,
  ]
  const mark = (x: number, z: number, u: number, v: number) => {
    const a = point(x, z),
      b = point(u, v)
    stripe(k, [a, b], [0, length(a, b)], 0, { wide: 0.115, y: -0.023, finish: 'marking:#e5e5d3' })
  }
  mark(-32.91, 0, 32.91, 0)
  for (const s of [-1, 1]) {
    const z = s * 50.35
    mark(-32.91, z, 32.91, z)
    mark(s * 32.91, -50.35, s * 32.91, 50.35)
    for (const [half, deep] of [
      [20.16, 16.5],
      [9.16, 5.5],
    ]) {
      const v = z - s * deep
      mark(-half, v, half, v)
      for (const side of [-1, 1]) mark(side * half, v, side * half, z)
    }
    stand(k, point(0, z), Math.atan2(-0.16537, 0.98624), () => {
      for (const x of [-3.66, 3.66]) {
        k.cyl(x, 1.203, 0, 0.059, 0.059, 2.505, '#e5e2da', 6)
        k.rod(x, 2.44, 0, x, 0.064, 1.87 * s, 0.027, '#cbc9bd', 5)
      }
      k.box(0, 2.44, 0, 7.44, 0.116, 0.113, '#e5e2da')
    })
  }
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16,
      b = ((i + 1) * Math.PI) / 16
    mark(9.15 * Math.cos(a), 9.15 * Math.sin(a), 9.15 * Math.cos(b), 9.15 * Math.sin(b))
  }
}

export default {
  *paint(k) {
    // The hardstanding meets the ticket office, lounge and the gates.
    // https://www.geograph.org.uk/photo/6442443
    // https://www.geograph.org.uk/photo/7345160
    pave(k, apron, -0.015, 'aggregate:#9f9789')
    yield* paintYard(k, { cars })
    for (let j = 0; j <= 6; j++) {
      const u = 17.96 + 3.08 * j
      stripe(k, [offset(west, u, -1.23), offset(west, u, -6.41)], [0, 5.18], 0, {
        y: -0.004,
        finish: 'marking:#bcb8ab',
      })
    }
    field(k)
    yield
    for (const p of towers) {
      stand(k, p, Math.atan2(2505.82 - p[0], -897.67 - p[1]), () => floodlight(k))
      yield
    }
    yield* perimeter(k)
    crossing(k)
    yield
    yield* verges(k)
    for (const [p, q] of [gates[1], west]) {
      const n = Math.floor(length(p, q) / 1.31)
      for (let i = 0; i < n; i++) {
        if (i % 9 < 2) continue
        const [x, z] = offset([p, q], i * 1.31 + 0.658, 1.07)
        shrub(k, x, z, 0.811 + (i % 5) * 0.108, i % 3 ? '#4e6e35' : '#657e48')
      }
      yield
    }
  },
} satisfies Place
