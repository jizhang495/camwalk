import type { Feature } from '../../geo'
import { terrain, type Kit } from '../kit'
import { plane, upright } from './clareHallParts'
import { coat, soldiers } from './homeFinish'
import { paintGarden } from './homeGarden'
import { carportPosts, homePlans, type HomePlan } from './homePlan'
import { strip } from './wallFrame'
import { glass, hole, pierced, quad, type Hole } from './wychfieldParts'

// 5 Pearce Close, Goose Architects. Metres south along the street face,
// then east into the house. Main openings, screen widths and roof details
// measured against the mapped width in the 23 June 2025 photograph.
// https://www.cambridge2000.com/cambridge2000/html/2025/P62310668o.html
// https://www.onthemarket.com/details/17123497/
// The planted terrace is set into the roof. Its floor, the garden room
// and the east elevation are estimates. The south and north gables
// use the garden and drive photographs in the same Bidwells listing.
const ash = coat('gault:#dcc69f:#d3bea0:0.32')
const ink = '#242528',
  dark = 'metal:#28292c'
const top = 5.39,
  ridge = 8.4,
  peak = 3.2,
  back = 8.4
const l = 3.3,
  r = 11.9
function face(k: Kit, a: number, b: number, high: number, holes: Hole[]) {
  pierced(k, [a, b], [-0.31, high], holes, ash.tint, 0.154, ash.gain)
}
function casement(k: Kit, o: Hole, lights = 2) {
  glass(k, o, -0.148, { lights, frame: ink, tint: 'glass:#667589' })
  k.box((o.l + o.r) / 2, o.y - 0.023, -0.048, o.r - o.l + 0.148, 0.051, 0.251, dark)
}

// A fixed fanlight runs the length of each opening above the screens.
// Each cedar board has the grain running the whole height.
function screen(k: Kit, x: number, X: number) {
  const timber = ['#ae7f52', '#b78351', '#c69565', '#ca9c70', '#b48454']
  const n = Math.round((X - x) / 0.126),
    pitch = (X - x) / n
  for (let i = 0; i < n; i++) {
    const tint = timber[(i * 3 + Math.floor(i / 3)) % timber.length]
    k.box(x + (i + 0.5) * pitch, 1.093, -0.062, pitch - 0.004, 1.907, 0.049, tint)
  }
}

function front(k: Kit) {
  const sill = 3.727
  const upstairs = [4.501, 6.168, 9.107, 10.823].map((x) => hole(x, 0.947, sill, 1.256))
  const slots = [hole(5.511, 3.056, 0.093, 2.372), hole(9.771, 3.059, 0.093, 2.372)]
  face(k, l, r, top, [...slots, ...upstairs])
  for (const h of upstairs) casement(k, h)
  for (const { l: a, r: b, Y } of slots)
    soldiers(
      k,
      [
        [a, Y, 0.006],
        [b, Y, 0.006],
        [b, Y + 0.193, 0.006],
        [a, Y + 0.193, 0.006],
      ],
      ash,
      0.193,
      a,
      b
    )
  for (const h of slots) {
    glass(k, { ...h, y: 2.022 }, -0.149, { frame: ink, tint: 'glass:#384345', lights: 3 })
    quad(k, h.l, h.r, h.y, 2.042, -0.123, ink)
    k.box((h.l + h.r) / 2, 0.114, -0.028, h.r - h.l, 0.067, 0.246, 'stone:#756859')
  }
  screen(k, 4.041, 5.076)
  screen(k, 6.088, 6.979)
  screen(k, 8.298, 11.256)
  // Door between the boarded shutters. Narrow joints across the black leaf.
  k.box(5.582, 1.145, -0.073, 0.946, 2.052, 0.043, '#13161a')
  for (let i = 0; i < 6; i++) k.box(5.582, 0.309 + i * 0.34, -0.042, 0.918, 0.332, 0.014, '#222428')
  k.box(5.582, 0.847, -0.023, 0.312, 0.059, 0.033, 'metal:#aaada7')
  k.box(5.944, 1.06, -0.009, 0.049, 0.166, 0.061, 'metal:#767878')
  k.box(5.882, 1.084, 0.043, 0.164, 0.025, 0.034, 'metal:#ababaa')
  for (const x of [3.578, 7.606]) k.box(x, 2.09, 0.061, 0.117, 0.214, 0.123, ink)
  k.box(11.553, top / 2, 0.076, 0.064, top + 0.11, 0.074, dark)
  k.box(11.553, top - 0.076, 0.108, 0.092, 0.132, 0.125, dark)
}

// In the Bidwells photographs the two doors to the south are folded
// back. Keep the glazing closed here, with just the visible depth of
// the unfurnished room, island and pendant lights behind it.
function rooms(k: Kit) {
  const plaster = '#ccc6b8',
    white = '#d9d5ce'
  k.box(4.2, 1.373, -4.29, 8.193, 2.51, 0.093, plaster)
  k.box(4.2, 0.071, -2.193, 8.193, 0.105, 4.104, 'flags:#b4a893')
  k.box(4.2, 2.602, -2.193, 8.193, 0.108, 4.104, white)
  k.box(8.292, 1.321, -2.219, 0.086, 2.572, 4.276, plaster)
  // Keep the passage beyond the island dark and the high west fanlight clear.
  k.box(0.168, 1.092, -2.191, 0.072, 1.933, 4.184, plaster)
  k.box(4.311, 1.32, -1.524, 0.141, 2.568, 2.81, plaster)
  k.rod(2.819, 2.571, -1.137, 2.819, 2.231, -1.137, 0.011, ink, 4)
  k.cyl(2.819, 2.196, -1.137, 0.039, 0.051, 0.116, white, 6)
  for (let i = 0; i < 6; i++)
    k.box(4.912 + i * 0.56, 1.271, -3.942, 0.553, 2.317, 0.636, i % 3 ? white : plaster)
  k.box(5.445, 1.368, -3.607, 1.034, 0.609, 0.044, '#353631')
  for (let i = 0; i < 3; i++) {
    const x = 5.58 + i * 0.73
    k.box(x, 0.531, -2.067, 0.721, 0.822, 0.854, '#515f69')
    k.rod(x, 2.571, -2.067, x, 2.196, -2.067, 0.011, ink, 4)
    k.cyl(x, 2.1, -2.067, 0.067, 0.157, 0.197, white, 8)
  }
  k.box(6.31, 0.956, -2.055, 2.314, 0.069, 1.038, '#e5e2d6')
  k.box(6.645, 0.997, -2.067, 0.84, 0.023, 0.582, '#1b2027')
  for (const x of [5.636, 6.374]) {
    k.cyl(x, 0.747, -1.347, 0.181, 0.181, 0.064, '#b68d67', 10)
    for (const sx of [-1, 1])
      for (const sz of [-1, 1])
        k.rod(
          x + sx * 0.144,
          0.118,
          -1.347 + sz * 0.144,
          x + sx * 0.107,
          0.733,
          -1.347 + sz * 0.107,
          0.023,
          '#936d48',
          4
        )
  }
}

const peak2 = 6.35
function garden(k: Kit) {
  const doors = [hole(2.272, 3.4, 0.119, 2.347), hole(6.278, 3.28, 0.119, 2.347)]
  const upper = [1.074, 2.819, 5.53, 7.293].map((x, i) =>
    hole(x, 0.944, i === 0 || i === 3 ? 3.744 : 2.94, i === 0 || i === 3 ? 1.228 : 2.032)
  )
  face(k, 0, back, top, [...doors, ...upper])
  soldiers(
    k,
    [
      [0, 2.466, 0.006],
      [back, 2.466, 0.006],
      [back, 2.655, 0.006],
      [0, 2.655, 0.006],
    ],
    ash,
    0.189,
    0,
    back
  )
  for (const d of [0.326, 8.096]) k.box(d, 2.706, 0.074, 0.069, 5.692, 0.079, dark)
  for (const [i, h] of upper.entries()) {
    casement(k, h, i === 0 || i === 3 ? 2 : 1)
    if (i === 1 || i === 2) {
      quad(k, h.l - 0.109, h.r + 0.109, 2.99, 3.976, 0.066, 'plateGlass:#a9bbbb')
      for (const x of [h.l - 0.109, h.r + 0.109]) k.box(x, 3.484, 0.043, 0.046, 1.03, 0.091, dark)
    }
  }
  // Stepped courses of projecting headers between the Juliet balconies.
  for (let row = -6; row <= 6; row++) {
    const w = 6 - Math.abs(row)
    for (const sign of w === 0 ? [0] : [-1, 1])
      k.box(4.175 + sign * w * 0.094, 3.964 + 0.093 * row, 0.021, 0.125, 0.069, 0.057, ash.tint)
  }
  for (const [i, h] of doors.entries())
    glass(k, h, -0.155, { lights: i ? 4 : 3, frame: ink, tint: 'plateGlass:#a3a9a8' })
  rooms(k)
  // The two gables frame a recessed cedar screen with high horizontal slots.
  // Brickwork drops to a short flat between two pronounced points.
  upright(
    k,
    [
      [0, top],
      [back, top],
      [back, 5.716],
      [0.347, 5.716],
    ],
    ash.tint,
    0,
    ash.gain
  )
  upright(
    k,
    [
      [0.347, 5.716],
      [3.926, 5.716],
      [peak, ridge],
    ],
    ash.tint,
    0,
    ash.gain
  )
  upright(
    k,
    [
      [5.452, 5.716],
      [back, 5.716],
      [back, 6],
      [peak2, ridge],
    ],
    ash.tint,
    0,
    ash.gain
  )
  const timber = '#b78356'
  const slots = [hole(4.022, 1.038, 7.346, 0.33), hole(5.547, 1.034, 7.346, 0.33)]
  k.at(0, 0, -0.156, 0, () => {
    pierced(k, [peak, peak2], [5.702, ridge], slots, timber, 0.071)
    for (const h of slots) glass(k, h, -0.063, { frame: ink, tint: 'glass:#49433c', bar: 0.038 })
    for (let i = 0; i < 23; i++) {
      const d = peak + 0.077 + i * 0.136
      for (const [a, b] of [
        [5.701, 7.346],
        [7.676, ridge],
      ])
        k.box(d, (a + b) / 2, 0.004, 0.007, b - a, 0.008, '#986140')
    }
  })
  strip(k, [peak, ridge, -0.037], [3.926, 5.716, -0.037], 0.082, 0.284, dark)
  strip(k, [5.452, 5.716, -0.037], [peak2, ridge, -0.037], 0.082, 0.284, dark)
  k.box(4.689, 5.716, -0.042, 1.583, 0.081, 0.263, dark)
  k.box(4.78, ridge, -0.113, 3.16, 0.098, 0.206, dark)
}

// Pitch surfaces meet the opening. Four PV modules across, in two ranks.
function roof(k: Kit) {
  const finish = 'plain:#ad573e'
  const frontHeight = (d: number) => top + ((ridge - top) * d) / peak
  const rearHeight = (d: number) => ridge + ((6 - ridge) * (d - peak2)) / (back - peak2)
  const deckL = 8.94,
    deckR = 10.71,
    d1 = 1.301,
    d2 = 2.449
  const height = frontHeight(d1)
  const pane = (x: number, X: number, d: number, D: number, h = frontHeight) =>
    plane(
      k,
      [
        [x, d, h(d)],
        [X, d, h(d)],
        [X, D, h(D)],
        [x, D, h(D)],
      ],
      finish
    )
  const west = l - 0.051,
    east = r + 0.051
  pane(west, east, -0.086, d1)
  pane(west, deckL, d1, d2)
  pane(deckR, east, d1, d2)
  pane(west, east, d2, peak)
  plane(
    k,
    [
      [west, peak, ridge],
      [r - 0.13, peak, ridge],
      [r - 0.13, peak2, ridge],
      [west, peak2, ridge],
    ],
    'felt:#4e5357'
  )
  pane(west, east, back + 0.091, peak2, rearHeight)
  for (const d of [peak, peak2]) k.box((r + l) / 2, ridge, -d, r - l + 0.133, 0.091, 0.137, '#92543d')
  for (const x of [l - 0.022, r + 0.022]) {
    strip(k, [x, top - 0.119, 0.082], [x, ridge - 0.041, -peak], 0.127, 0.071, dark)
    strip(k, [x, ridge - 0.041, -peak2], [x, 5.871, -back - 0.088], 0.127, 0.071, dark)
  }
  k.box((l + r) / 2, top - 0.114, 0.074, r - l + 0.074, 0.125, 0.146, dark)
  k.box((l + r) / 2, 5.884, -back - 0.083, r - l + 0.074, 0.125, 0.142, dark)
  // Photographs show eight modules on the street face. Bidwells also
  // describes an array on the back. Its size and placing are estimated.
  const solar = (from: number, to: number, h: (d: number) => number) => {
    const step = (to - from) / 2,
      angle = Math.atan((h(to) - h(from)) / (to - from))
    const length = Math.abs(step) / Math.cos(angle)
    for (let i = 0; i < 4; i++)
      for (const t of [0.5, 1.5]) {
        const d = from + t * step
        k.box(
          4.337 + i * 1.163,
          h(d) + 0.057,
          -d,
          1.147,
          0.059,
          length - 0.018,
          i % 2 ? '#20212b' : '#242330',
          angle
        )
      }
  }
  solar(0.07, 3.032, frontHeight)
  solar(8.356, 6.417, rearHeight)
  // Timber deck and two pots just behind the western opening.
  const rear = frontHeight(d2)
  for (const x of [deckL, deckR]) strip(k, [x, height - 0.051, -d1], [x, rear - 0.051, -d2], 0.116, 0.058, dark)
  k.box((deckL + deckR) / 2, rear - 0.061, -d2, deckR - deckL, 0.157, 0.085, ink)
  quad(k, deckL, deckR, height - 0.018, height + 0.514, -d1 - 0.579, 'glass:#a3b5b8')
  k.box((deckL + deckR) / 2, height + 0.514, -d1 - 0.579, deckR - deckL, 0.035, 0.074, dark)
  k.box(10.164, 5.918, -2.403, 3.163, 0.132, 3.171, '#976340')
  k.box(8.594, 6.631, -3.04, 0.09, 1.271, 1.798, '#6d6960')
  k.box(10.164, 6.806, -3.891, 3.12, 1.641, 0.073, '#734a35')
  for (const x of [9.127, 10.49]) {
    k.cyl(x, 6.194, -2.159, 0.197, 0.16, 0.422, '#393836', 8)
    for (const side of [-1, 0, 1])
      k.rod(x, 6.341, -2.136, x + 0.149 * side, 6.737 - 0.153 * Math.abs(side), -2.142, 0.037, '#4d662e', 4)
  }
  k.box(9.426, 8.552, -3.619, 0.563, 0.491, 0.593, ash.tint)
  k.box(9.426, 8.774, -3.619, 0.66, 0.099, 0.674, 'stone:#dad2b4')
  k.cyl(9.426, 8.927, -3.619, 0.094, 0.094, 0.261, '#6c4234', 8)
  k.cyl(9.426, 9.049, -3.619, 0.124, 0.124, 0.061, '#422b24', 8)
}
function backAndNorth(k: Kit) {
  k.at(r, 0, -back, Math.PI, () => {
    const windows = [1.221, 3.238, 5.208, 7.196].flatMap((x) => [
      hole(x, 1.313, 1.029, 1.363),
      hole(x, 1.123, 3.736, 1.233),
    ])
    face(k, 0, r - l, 6, windows)
    for (const h of windows) casement(k, h)
  })
  k.at(l, 0, -back, -Math.PI / 2, () => {
    const windows = [hole(1.526, 1.149, 3.759, 1.187), hole(4.489, 2.137, 4.054, 0.484)]
    face(k, 0, back, top, windows)
    for (const h of windows) casement(k, h)
    upright(
      k,
      [
        [0, top],
        [back, top],
        [back - peak, ridge],
        [back - peak2, ridge],
        [0, 6],
      ],
      ash.tint,
      0,
      ash.gain
    )
  })
}

// An open pergola, not a continuous roof. The six post centres and
// the two solid objects behind them follow the street plan.
function pergola(k: Kit, plan: HomePlan) {
  for (const [u, v] of carportPosts(plan.wings[0].ring)) k.box(u, 1.108, -v, 0.132, 2.653, 0.132, '#774329')
  for (const v of [1.425, 3.988, 6.531]) k.box(1.747, 2.422, -v, 3.099, 0.199, 0.166, '#9a5836')
  for (const u of [0.326, 3.184]) k.box(u, 2.439, -3.976, 0.155, 0.164, 5.396, '#a46842')
  for (let i = 0; i < 12; i++) k.box(1.741, 2.569, -1.468 - i * 0.454, 3.112, 0.154, 0.086, '#97603a')
  k.box(2.664, 1.059, -6.421, 1.019, 2.136, 0.072, ink)
  k.box(2.664, 1.39, -6.374, 0.82, 1.244, 0.026, 'glass:#495158')
  k.box(2.938, 1.086, -6.351, 0.153, 0.034, 0.086, 'metal:#a3a39d')
  k.box(0.749, 0.824, -5.644, 0.783, 2.048, 1.655, 'plank:#a7794e')
  k.box(0.749, 1.846, -5.644, 0.821, 0.048, 1.739, '#423d37')
  k.box(1.652, 0.601, -6.177, 0.912, 1.035, 0.576, '#d8d8d2')
  for (const x of [1.434, 1.872]) k.box(x, 0.015, -6.151, 0.099, 0.207, 0.606, '#5c5953')
  for (const y of [0.35, 0.837])
    k.at(1.629, y, -5.872, 0, () => {
      k.rod(0, 0, 0, 0, 0, 0.013, 0.234, '#56595b', 16)
      for (let j = -4; j <= 4; j++) k.box(0, j * 0.051, 0.022, 0.516, 0.016, 0.014, '#cbcdce')
    })
}

export function five(k: Kit, site: Feature) {
  // The street retains the single plan for the garden, carport and guards.
  const [plan] = homePlans.get(site.id)!
  const { x, z, dx, dz } = plan.frame
  const angle = Math.atan2(-dz, dx)
  k.at(x, 0, z, angle, () => {
    front(k)
    k.at(r, 0, 0, Math.PI / 2, () => garden(k))
    backAndNorth(k)
    roof(k)
    pergola(k, plan)
  })
  if (k.scope === 'district') terrain(k, () => k.at(x, 0, z, angle, () => paintGarden(k, plan)))
}
