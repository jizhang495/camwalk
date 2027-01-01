import type { Kit } from '../kit'
import { on } from '../regional/groveParts'
import { arched, flat, pipe, plate, rect, sash, wall, type Opening } from '../regional/hillsVillas'
import { sheet } from '../regional/placeParts'
import { glass } from './petersfieldBars'
import type { BuildingDetail } from './types'

// Behind the old Travellers Rest, facing the asphalt drive w119245523.
// The 36 rooms in the Greater Cambridge Hotel Study (2025 p.47) and the
// 6/7.4 m roof survey support two levels despite OSM's single storey.
// https://consultations.greatercambridgeplanning.org/sites/gcp/files/2025-11/EBGCLPGCFHNSNov25.pdf#page=47
// The entrance and car park photographs show six upper openings, including
// the wide stair light. Rear windows and the small roof breaks are estimates.
const eaves = 5.7,
  ridge = 7.4,
  split = 2.98
const tar = 'matte:#303039'
const edge = 'metal:#23232b'
const white = 'render:#f4f4f2'
const pale = '#f5f4eb'
const steel = 'metal:#8b9297'
const roof = 'slate:#85838a'

function room(x: number, upper: boolean, wide = false, blind = 0) {
  return sash(x, upper ? 3.59 : 0.97, wide ? 2.42 : 1.33, wide ? 1.51 : 1.29, {
    panes: [wide ? 4 : 2, 2],
    frame: pale,
    bar: 0.043,
    sill: pale,
    glass: 'glass:#63747c',
    blind,
  })
}

// Interrupt the horizontal boarding at the real reveals.
function elevation(k: Kit, w: number, base: number, ground: Opening[], upper: Opening[]) {
  wall(k, [0, w, base, split], white, ground)
  wall(k, [0, w, split, eaves], tar, upper)
  flat(k, 0, w, base, 0.192, 0.012, 'paintedStock:#686260')
  for (let i = 0; i < 14; i++) {
    const y = split + i * 0.194
    let left = 0
    for (const { ring } of upper) {
      if (y < ring[0][1] || y + 0.017 > ring[2][1]) continue
      flat(k, left, ring[0][0], y, y + 0.017, 0.005, edge)
      left = ring[1][0]
    }
    flat(k, left, w, y, y + 0.017, 0.005, edge)
  }
}

function carPark(k: Kit, w: number, base: number) {
  const bays = [3.15, 9.56, 15.93, 22.32, 28.69]
  const stair = 38.53
  const vents = [22.25, 29.56]
  elevation(
    k,
    w,
    base,
    [
      ...bays.slice(0, 3).map((x, i) => room(x, false, false, [0.38, 0.1, 0.7][i])),
      ...vents.map((x) => ({ ring: rect(x, 0.22, 1.13, 2.11), glass: '#c1c2be', frame: pale })),
      room(stair, false, true),
    ],
    [...bays.map((x, i) => room(x, true, false, [0.16, 0.83, 0.1, 0.51, 0.04][i])), room(stair, true, true)]
  )
  for (const x of vents) {
    for (let j = 0; j < 21; j++) flat(k, x - 0.48, x + 0.48, 0.34 + 0.09 * j, 0.367 + 0.09 * j, -0.04, pale)
    k.box(x + 1.13, 2.02, 0.095, 0.2, 0.24, 0.22, edge)
    k.box(x + 1.13, 1.904, 0.103, 0.18, 0.026, 0.2, 'light:#fff1c9')
  }
  for (const x of [0.642, 32.224]) {
    k.box(x, 2.483, 0.083, 0.185, 0.197, 0.186, edge)
    k.cyl(x, 2.393, 0.122, 0.103, 0.074, 0.12, 'light:#fff2d8', 8)
  }
  for (const x of [0.08, 13.02, 26.04, w - 0.078]) pipe(k, x, base, eaves)
  for (const x of [35.36, 36.05]) {
    k.rod(x, 0.052, 0.087, x, 0.61, 0.087, 0.019, steel, 6)
    k.rod(x, 0.61, 0.087, x + 0.21, 0.61, 0.087, 0.019, steel, 6)
  }
}

function roofline(k: Kit, w: number) {
  // The notch behind the steel stair is visible in plan and in the survey.
  const l = -0.28,
    r = w + 0.24,
    back = 1.53,
    mid = -7.36,
    out = 0.29
  const y = eaves - 0.072
  const run = (a: number, b: number, z: number, Y: number, v: number, V: number) =>
    sheet(
      k,
      [
        [a, Y, z],
        [b, Y, z],
        [b, V, v],
        [a, V, v],
      ],
      roof
    )
  run(l, r, out, y, mid, ridge)
  run(l, r, mid, ridge, -9.86, 6.79)
  run(back, r, -9.86, 6.79, -14.86, y)
  k.box((l + r) / 2, ridge, mid, r - l, 0.119, 0.211, roof)
  for (const [a, b, z] of [
    [l, r, out],
    [back, r, -14.86],
  ])
    k.box((a + b) / 2, y - 0.055, z, b - a, 0.144, 0.1, edge)
  for (const x of [7.59, 20.46, 33.17]) {
    k.tri([x - 0.9, eaves, 0.184], [x + 0.9, eaves, 0.184], [x, eaves + 0.67, 0.184], tar)
    sheet(
      k,
      [
        [x - 0.96, eaves - 0.04, 0.22],
        [x, 0.67 + eaves, 0.22],
        [x, 0.67 + eaves, -2.81],
      ],
      roof
    )
    sheet(
      k,
      [
        [x, 0.67 + eaves, 0.22],
        [x + 0.96, eaves - 0.04, 0.22],
        [x, 0.67 + eaves, -2.81],
      ],
      roof
    )
  }
}

function escape(k: Kit) {
  // On the short end the upper door opens onto an external escape stair.
  const y = 3.15
  k.box(5.02, y - 0.079, 0.76, 1.46, 0.158, 1.55, steel)
  for (let i = 0; i < 18; i++)
    k.box(0.22 + i * 0.234, (i + 1) * 0.175 - 0.026, 0.784, 0.258, 0.052, 1.223, steel)
  for (const z of [0.174, 1.396]) {
    for (const h of [-0.076, 0.603, 0.976])
      k.rod(0.12, 0.111 + h, z, 4.32, y + h, z, h < 0 ? 0.075 : 0.028, steel, 6)
    for (let i = 0; i <= 6; i++) {
      const x = 0.12 + 0.7 * i,
        h = 0.111 + ((y - 0.111) * i) / 6
      k.box(x, h + 0.47, z, 0.045, 1.062, 0.045, steel)
    }
  }
  for (let i = 0; i < 12; i++) k.box(4.32 + 0.13 * i, y + 0.509, 1.467, 0.031, 1.039, 0.031, steel)
  k.box(5.04, y + 1.017, 1.467, 1.5, 0.061, 0.057, steel)
  k.box(5.755, y + 1.017, 0.761, 0.055, 0.061, 1.484, steel)
  for (let i = 0; i < 11; i++) k.box(5.755, y + 0.5, 0.145 + 0.13 * i, 0.031, 1.039, 0.031, steel)
  k.box(5.71, y / 2 - 0.04, 1.396, 0.088, y + 0.08, 0.088, steel)
}

function reception(k: Kit, base: number) {
  // Small glazed link between the dark gable and the restaurant. The
  // photograph shows an open pair of timber doors. Keep them closed.
  const wood = '#98613b',
    plum = '#48204e',
    lead = 'metal:#909699'
  k.at(42.32, 0, -1.82, 0, () => {
    wall(k, [-1.752, 1.752, base, 3.52], white, [
      {
        ring: rect(0, 0.119, 2.96, 2.19),
        glass,
        frame: wood,
        cols: [0.161, 0.5, 0.839],
        bar: 0.07,
        rim: 0.071,
      },
    ])
    for (const side of [-1, 1]) {
      k.box(0.129 * side, 1.131, 0.04, 0.045, 0.493, 0.061, 'metal:#bf9047')
      k.box(1.249 * side, 1.607, -0.033, 0.406, 0.047, 0.054, wood)
      k.box(1.249 * side, 0.871, -0.033, 0.406, 0.047, 0.054, wood)
    }
    k.box(0, 0.133, -1.261, 3.43, 0.083, 2.539, 'flags:#c1a98a')
    k.box(0, 2.62, -1.29, 3.44, 0.083, 2.546, '#e2dacc')
    k.box(0, 1.389, -2.508, 3.508, 2.55, 0.085, '#b39368')
    k.box(-0.93, 0.652, -1.738, 1.344, 1.07, 0.572, wood)
    k.box(-0.93, 1.23, -1.738, 1.385, 0.08, 0.616, '#ddd0bb')
    k.box(0.71, 1.261, -2.453, 1.157, 2.156, 0.058, '#533b34')
    k.box(0.71, 1.598, -2.417, 0.936, 1.24, 0.037, '#2b2d33')
    k.cyl(-0.396, 2.551, -1.195, 0.204, 0.181, 0.117, 'light:#fff6c9', 10)
    plate(k, arched(0, 2.325, 1.685, 1.107, 0.232), [], 0.047, plum)
    k.sign(0, 2.562, 0.058, 1.573, 0.292, 'Premier Inn', plum, pale, 0, { border: false, weight: 600 })
    k.rod(0.07, 3.031, 0.046, 0.07, 3.031, 0.063, 0.242, pale, 18)
    k.rod(-0.024, 3.116, 0.062, -0.024, 3.116, 0.067, 0.204, plum, 18)
    for (const [x, y] of [
      [-0.238, 3.114],
      [-0.115, 3.249],
    ]) {
      k.box(x, y, 0.075, 0.129, 0.024, 0.013, '#ffe182')
      k.box(x, y, 0.075, 0.024, 0.13, 0.013, '#ffe182')
    }
    sheet(
      k,
      [
        [-1.76, 3.469, 0.112],
        [1.788, 3.469, 0.112],
        [1.788, 4.151, -2.29],
        [-1.76, 4.151, -2.29],
      ],
      'metal:#b2b5b9'
    )
    for (let i = 0; i <= 7; i++) {
      const x = -1.742 + 0.499 * i
      k.rod(x, 3.469, 0.113, x, 4.151, -2.29, 0.029, lead, 6)
    }
    k.box(0, 3.431, 0.12, 3.58, 0.102, 0.089, edge)
    k.box(1.716, 1.537, -0.76, 0.08, 3.745, 1.642, white)
    k.box(0, 1.889, -2.27, 3.456, 4.454, 0.064, white)
  })
}

export default {
  id: 'w151609812',
  name: 'Premier Inn Cambridge North (Girton)',
  view: [-1618.37, -2015.82, -1626.59, -2018.54, 1.93],
  wall: white,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points: p }) {
    if (p.length !== 6) return false
    const base = k.scope === 'building' ? -0.116 : -0.41
    on(k, p[2], p[3], (w) => {
      carPark(k, w, base)
      roofline(k, w)
      reception(k, base)
    })
    on(k, p[3], p[4], (w) => {
      elevation(k, w, base, [], [])
      plate(
        k,
        [
          [0, eaves],
          [w, eaves],
          [7.36, ridge],
        ],
        [],
        0,
        tar
      )
      k.box(1.279, 3.628, 0.074, 0.214, 0.252, 0.131, '#dcdcdc')
      k.box(0.764, 1.442, 0.025, 0.567, 0.783, 0.051, '#48204e')
      for (const y of [1.397, 1.536, 1.601]) flat(k, 0.55, 0.976, y, y + 0.027, 0.056, pale)
    })
    on(k, p[1], p[2], (w) => {
      elevation(k, w, base, [], [{ ring: rect(5.018, 3.155, 0.914, 2.126), glass: '#e1e1dc' }])
      plate(
        k,
        [
          [0, eaves],
          [w, eaves],
          [w - 7.36, ridge],
          [0, 6.79],
        ],
        [],
        0,
        tar
      )
      escape(k)
      k.box(w - 1.016, 1.363, 0.028, 0.827, 0.417, 0.052, '#48204e')
      for (const y of [1.283, 1.359, 1.437]) flat(k, w - 1.324, w - 0.719, y, y + 0.025, 0.055, pale)
    })
    on(k, p[0], p[1], (w) => {
      elevation(k, w, base, [], [])
      flat(k, 0, w, eaves, 6.795, 0, tar)
    })
    on(k, p[5], p[0], (w) => {
      elevation(k, w, base, [], [])
      plate(
        k,
        [
          [0, eaves],
          [w, eaves],
          [w, 6.798],
        ],
        [],
        0,
        tar
      )
    })
    on(k, p[4], p[5], (w) => {
      const row = Array.from({ length: 10 }, (_, i) => ((i + 0.5) * w) / 10)
      elevation(
        k,
        w,
        base,
        row.map((x, i) => room(x, false, false, i % 3 === 1 ? 0.51 : 0.19)),
        row.map((x, i) => room(x, true, false, i % 4 === 0 ? 0.38 : 0.08))
      )
      for (const x of [w / 3, (2 * w) / 3]) pipe(k, x, base, eaves)
    })
    return true
  },
} satisfies BuildingDetail
