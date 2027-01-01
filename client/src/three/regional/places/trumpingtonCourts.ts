import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { pierced, rect, reveal, type Hole } from '../hostelParts'
import type { Place } from '../placePainters'
import { along, garageDoor, glazed, gravelUV, pave, sheet } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { courts, gate, sideGate, kerb, stone, stoneYaw, timber, timberYaw } from './plans/trumpingtonCourts'

const black = '#252329'
const sage = '#7b8667'
const stock = 'stock:#fff2d8:#b3a180:0.72'
const plaster = 'render:#f8f3e8'
const brown = 'metal:#92593e'

// Slant across the frontage. Keep the capping proud of the wall along the rake.
function roof(
  k: Kit,
  x0: number,
  x1: number,
  front: number,
  back: number,
  left: number,
  right: number,
  trim: string,
  over = 0.09
) {
  const w = x1 - x0,
    d = front - back,
    y = (left + right) / 2
  const length = Math.hypot(w, right - left) + 2 * over,
    pitch = Math.atan2(right - left, w)
  k.box((x0 + x1) / 2, y, (front + back) / 2, length, 0.104, d + 2 * over, 'metal:#454548', 0, 0, pitch)
  for (const v of [front + over, back - over])
    k.box((x0 + x1) / 2, y - 0.03, v, length, 0.142, 0.076, trim, 0, 0, pitch)
}

function casement(k: Kit, hole: Hole, frame: string, glass: string, lights = 1) {
  const [l, r, b, t] = hole
  reveal(k, hole, 0.14, frame)
  k.at((l + r) / 2, 0, -0.142, 0, () => glazed(k, 0, b, r - l, t - b, { frame, glass, lights, sill: '' }))
  k.box((l + r) / 2, b, -0.04, r - l, 0.046, 0.202, frame)
}

// The back and side openings are estimates. Only the right corner of the
// upper storey at No. 28 is clear in the photograph.
function returns(
  k: Kit,
  l: number,
  r: number,
  z: number,
  back: number,
  b: number,
  t: number,
  finish: string,
  frame: string
) {
  const w = r - l
  k.at((l + r) / 2, 0, back, Math.PI, () => {
    rect(k, -w / 2, w / 2, b, t, 0, finish)
    for (const u of [-w * 0.23, w * 0.23])
      glazed(k, u, Math.max(0.12, b + 0.69), Math.min(1.73, w * 0.3), 1.41, { frame })
  })
  for (const s of [-1, 1])
    k.at(s < 0 ? l : r, 0, z, (s * Math.PI) / 2, () => {
      const end = (z - back) * s
      rect(k, Math.min(0, end), Math.max(0, end), b, t, 0, finish)
      if (z - back > 5.4) glazed(k, end - s * 2.1, Math.max(0.83, b + 0.72), 1.18, 1.41, { frame })
    })
}

// No. 28. Coarse brown rounded stones, laid in pale mortar. Cover the
// returns with the same flint scan at the smaller scale of these pebbles.
// https://www.cambridge2000.com/cambridge2000/html/2023/P3272464o.html
const pebbles = { ...coat('flint:#c09f74'), scale: 2.07 }
function pebbleWing(k: Kit, x0: number, x1: number, z: number, back: number, openings: Hole[]) {
  k.at(0, 0, z, 0, () => {
    const [, , sill, head] = openings[0]
    panel(k, x0, x1, -0.61, sill, 0, pebbles)
    panel(k, x0, x1, head, 3.02, 0, pebbles)
    let u = x0
    for (const [l, r] of openings) {
      panel(k, u, l, sill, head, 0, pebbles)
      u = r
    }
    panel(k, u, x1, sill, head, 0, pebbles)
  })
  const depth = z - back
  for (const s of [-1, 1])
    k.at(s < 0 ? x0 : x1, 0, (z + back) / 2, (s * Math.PI) / 2, () => {
      panel(k, -depth / 2, depth / 2, -0.61, 3.02, 0, pebbles)
    })
  k.box((x0 + x1) / 2, 3.025, (z + back) / 2, x1 - x0 + 0.048, 0.087, depth + 0.052, black)
}

function pebbleHouse(k: Kit) {
  // Two projections shelter a covered entrance. The garage has a wide
  // plain brown door. Recess the three aligned lights in the other wing.
  const garage: Hole = [0.68, 4.59, -0.11, 2.27]
  const windows: Hole[] = [
    [9.06, 9.56, 0.85, 2.07],
    [9.97, 11.55, 0.85, 2.07],
    [11.93, 12.39, 0.85, 2.07],
    [14.12, 14.59, 0.85, 2.07],
  ]
  pebbleWing(k, 0, 4.66, 1.1, 0, [garage])
  pebbleWing(k, 7.6, 14.8, 1.6, -2.4, windows)
  k.at(0, 0, 1.1, 0, () => {
    reveal(k, garage, 0.27, '#412a24')
    rect(k, garage[0], garage[1], garage[2], garage[3], -0.27, black)
    k.at(2.63, 0, -0.265, 0, () => garageDoor(k, 0, 0, 3.78, '#75503e', '#433128'))
  })
  k.at(0, 0, 1.6, 0, () => {
    windows.forEach((h, i) => casement(k, h, black, i === 1 ? 'glass:#455042' : 'glass:#3e4043'))
    for (const x of [8.13, 9.68, 11.85, 13.29]) k.box(x, 0.2, 0.014, 0.221, 0.063, 0.036, '#47352a')
    for (const x of [10.45, 11.01]) k.cyl(x, 1.016, -0.043, 0.065, 0.082, 0.19, '#cab896', 8)
    k.box(7.76, 0.456, 0.28, 0.77, 1.216, 0.5, '#bb6a40')
    k.box(7.76, 1.083, 0.28, 0.78, 0.044, 0.51, 'metal:#7b3d26')
  })
  k.at(11.2, 0, -2.4, Math.PI, () => panel(k, -3.6, 3.6, -0.61, 3.02, 0, pebbles))
  returns(k, 0, 12.34, 0, -10.87, -0.61, 3.02, plaster, black)
  rect(k, 4.66, 7.6, -0.61, 3.02, 0, brown)
  for (let i = 0; i < 9; i++) k.box(4.81 + i * 0.28, 1.53, 0.032, 0.022, 3.02, 0.059, '#422821')
  k.box(6.42, 1.17, 0.08, 1.55, 2.58, 0.12, black)
  k.box(6.18, 1.09, 0.16, 0.91, 2.31, 0.092, '#463332')
  rect(k, 6.76, 7.09, 0.17, 2.34, 0.15, 'glass:#414442')
  k.box(6.49, 1.22, 0.244, 0.03, 0.83, 0.055, 'metal:#aca999')
  k.box(6.13, 2.59, 0.84, 3.27, 0.356, 1.83, 'metal:#313139')
  k.rod(4.76, 0, 1.64, 4.76, 2.46, 1.64, 0.017, 'metal:#a49784', 6)
  k.box(4.76, 0.15, 1.64, 0.4, 0.45, 0.41, black)

  k.box(6.17, 3.019, -5.43, 12.34, 0.063, 10.88, '#4c6140')
  // Vertical standing seams on the shallow V to the left of the stair window.
  for (const [l, r, h0, h1] of [
    [0, 2.15, 5.67, 5.28],
    [2.15, 4.58, 5.28, 5.76],
  ]) {
    roof(k, l, r, -0.52, -10.85, h0, h1, brown, 0.02)
    const span = r - l,
      pitch = (h1 - h0) / span
    for (const z of [-0.52, -10.85])
      sheet(
        k,
        [
          [l, 3, z],
          [r, 3, z],
          [r, h1, z],
          [l, h0, z],
        ],
        brown
      )
    for (let u = l; u < r; u += 0.265) {
      const top = h0 + (u - l) * pitch
      k.box(u, (top + 3) / 2, -0.49, 0.026, top - 3, 0.062, 'metal:#4a2e28')
    }
  }
  k.at(0, 0, -0.52, -Math.PI / 2, () => rect(k, -10.33, 0, 3, 5.67, 0, brown))
  const upper: Hole[] = [
    [4.61, 6.77, 3.11, 5.08],
    [8.27, 9.15, 3.87, 4.75],
    [9.88, 11.29, 3.87, 4.75],
  ]
  k.at(0, 0, -0.55, 0, () => {
    pierced(k, [4.56, 11.38, 3.01, 5.39], upper, plaster)
    upper.forEach((h, i) => casement(k, h, black, ['glass:#556060', 'glass:#3e4148', 'glass:#819295'][i]))
    sheet(
      k,
      [
        [4.56, 5.39, 0],
        [11.38, 5.39, 0],
        [4.56, 7.42, 0],
      ],
      plaster
    )
  })
  returns(k, 4.56, 11.38, -0.55, -10.44, 3.01, 5.39, plaster, black)
  k.at(11.38, 0, -0.55, Math.PI / 2, () => {
    glazed(k, 0.41, 3.87, 0.82, 0.88, { frame: black, lights: 1, sill: '', glass: 'glass:#819295' })
    glazed(k, 2.58, 3.87, 0.74, 0.88, { frame: black, lights: 1, sill: '' })
    k.cyl(1.12, 4.24, 0.051, 0.044, 0.044, 2.34, black, 7)
  })
  k.at(4.56, 0, -0.55, -Math.PI / 2, () => rect(k, -9.89, 0, 5.39, 7.42, 0, plaster))
  sheet(
    k,
    [
      [11.38, 5.39, -10.44],
      [4.56, 5.39, -10.44],
      [4.56, 7.42, -10.44],
    ],
    plaster
  )
  roof(k, 4.56, 11.38, -0.55, -10.44, 7.42, 5.39, black, 0.038)
}

// No. 20. Horizontal boarding follows the opposite rakes above the glass
// entrance. Heights use the EA composite on TL4555. The roof returns of
// the balcony and porch sit further behind the mapped outline in the survey.
// https://www.cambridge2000.com/cambridge2000/html/2012/P41256110e.html
// https://www.cambridge2000.com/cambridge2000/html/2023/P3272465o.html
function boards(k: Kit, l: number, r: number, z: number, b: number, left: number, right = left) {
  const tints = ['#b5794c', '#ae7048', '#ad7246', '#b97c4d', '#a56840', '#bb7d50', '#ac7043']
  const plank = 0.137
  const high = Math.max(left, right),
    low = Math.min(left, right)
  const run = (y: number) => (y <= low ? r - l : ((r - l) * (high - y)) / (high - low))
  sheet(
    k,
    [
      [l, b, z],
      [r, b, z],
      [r, right, z],
      [l, left, z],
    ],
    '#673f28'
  )
  for (let i = 0; b + i * plank < high - 0.01; i++) {
    const y = b + i * plank,
      t = Math.min(high, y + plank - 0.009)
    const span = (y: number) => (left >= right ? [l, l + run(y)] : [r - run(y), r])
    const [a, c] = span(y),
      [d, e] = span(t)
    sheet(
      k,
      [
        [a, y, z + 0.008],
        [c, y, z + 0.008],
        [e, t, z + 0.008],
        [d, t, z + 0.008],
      ],
      tints[(i * 3 + Math.floor(i / 5)) % tints.length]
    )
  }
}

function balcony(k: Kit) {
  const door: Hole = [-4.15, -0.25, -0.22, 2.25]
  k.at(0, 0, -2.11, 0, () => {
    pierced(k, [-4.5, 0, -0.56, 2.94], [door], stock)
    reveal(k, door, 0.18, '#715238')
    rect(k, -4.15, -0.25, -0.22, 2.25, -0.18, '#58341f')
    for (let i = 0; i < 43; i++) {
      const u = -4.11 + 0.09 * i
      rect(k, u, u + 0.089, -0.05, 2.19, -0.134, ['#b87b44', '#c68c50', '#b77948', '#ba8046', '#bf7d40'][i % 5])
    }
    k.box(-2.25, 2.89, 0.02, 4.54, 0.096, 0.25, stock)
    // Clear glass sections leave sight of the windows behind the rail.
    for (let i = 0; i <= 5; i++) {
      const x = -4.46 + i * 0.881
      k.box(x, 3.305, 0.112, 0.035, 1.18, 0.037, 'metal:#93958d')
      for (const h of [2.98, 3.78]) k.box(x, h, 0.137, 0.12, 0.043, 0.045, 'metal:#878986')
      if (i < 5) rect(k, x + 0.031, x + 0.85, 2.98, 3.82, 0.12, 'plateGlass:#a5b1ab')
    }
    k.rod(-4.5, 3.889, 0.137, 0, 3.889, 0.137, 0.023, 'metal:#bdbdb2', 8)
  })
  returns(k, -4.5, 0, -2.11, -10.82, -0.56, 2.94, stock, sage)
  k.box(-2.25, 2.91, -6.465, 4.5, 0.092, 8.71, '#686559')
  boards(k, -4.5, 0, -3.38, 2.94, 5.08)
  k.at(0, 0, -3.38, 0, () => {
    for (const x of [-3.45, -1.15])
      glazed(k, x, 2.98, 1.55, 1.735, { frame: sage, sill: '', glass: 'glass:#707d7c' })
  })
  // The garage roof falls toward the drive, at right angles to the other two.
  k.at(-4.5, 0, -3.38, -Math.PI / 2, () => {
    boards(k, -7.44, 0, 0, 2.94, 6.15, 5.08)
    roof(k, -7.44, 0, 0, -4.5, 6.15, 5.08, sage, 0.25)
    k.cyl(-0.1, 2.54, 0.101, 0.061, 0.061, 5.14, 'metal:#4a5744', 7)
  })
  k.at(0, 0, -3.38, Math.PI / 2, () => {
    sheet(
      k,
      [
        [0, 5.08, 0],
        [7.44, 5.08, 0],
        [7.44, 6.15, 0],
      ],
      '#865b3c'
    )
  })
  k.at(-2.25, 0, -10.82, Math.PI, () => {
    boards(k, -2.25, 2.25, 0, 2.94, 6.15)
    glazed(k, 0, 3.59, 2.24, 1.62, { frame: sage, lights: 3 })
  })
}

function atrium(k: Kit) {
  // Three tall lights carried up through the transom to a sloping fanlight.
  const slope = (u: number) => 5.08 + u * 0.166
  for (const [l, r] of [
    [0, 1.25],
    [5.54, 5.9],
  ]) {
    sheet(
      k,
      [
        [l, -0.58, 0],
        [r, -0.58, 0],
        [r, slope(r), 0],
        [l, slope(l), 0],
      ],
      stock
    )
  }
  const divisions = [1.25, 2.64, 4.09, 5.54]
  for (const [i, x] of divisions.entries()) {
    const h = slope(x)
    k.box(x, h / 2, -0.042, 0.138, h, 0.164, sage)
    const next = divisions[i + 1]
    if (!next) continue
    for (const [b, t, c] of [
      [-0.48, 2.33, i === 1 ? 'glass:#9fa59e' : 'glass:#646863'],
      [2.33, 4.64, 'glass:#677473'],
    ] as const)
      rect(k, x, next, b, t, -0.103, c)
    sheet(
      k,
      [
        [x, 4.64, -0.103],
        [next, 4.64, -0.103],
        [next, slope(next), -0.103],
        [x, h, -0.103],
      ],
      'glass:#899593'
    )
  }
  for (const y of [0.057, 2.33, 4.64]) k.box(3.394, y, -0.053, 4.31, 0.167, 0.168, sage)
  k.box(3.906, 1.08, 0.018, 0.034, 0.42, 0.073, 'metal:#c5c1b3')
  k.sign(3.34, 1.57, -0.075, 0.88, 0.53, '20', 'transparent', '#343630', 0, { border: false })
  k.box(3.35, 0.01, 0.111, 4.58, 0.123, 0.382, 'stone:#a59784')
  k.box(5.727, 1.385, 0.057, 0.117, 0.241, 0.121, '#343534')
  roof(k, 0, 5.9, 0, -14.4, 5.08, slope(5.9), sage, 0.32)
  k.at(0, 0, 0, -Math.PI / 2, () => {
    rect(k, -2.11, 0, -0.45, 5.09, 0, stock)
    rect(k, -3.38, -2.11, 2.93, 5.09, 0, stock)
    rect(k, -14.43, -10.818, -0.45, 5.09, 0, stock)
    glazed(k, -12.66, 0.82, 1.23, 1.48, { frame: sage })
  })
  k.at(0, 0, -14.4, Math.PI, () => {
    sheet(
      k,
      [
        [-5.9, -0.54, 0],
        [0, -0.54, 0],
        [0, 5.08, 0],
        [-5.9, slope(5.9), 0],
      ],
      stock
    )
    for (const u of [-4.38, -1.54]) for (const y of [0.87, 3.24]) glazed(k, u, y, 1.67, 1.43, { frame: sage })
  })
}

function timberHouse(k: Kit) {
  balcony(k)
  atrium(k)
  const slots: Hole[] = [
    [6.92, 7.56, 0.05, 2.42],
    [10.37, 10.96, 0.05, 2.42],
  ]
  k.at(0, 0, 3.9, 0, () => {
    pierced(k, [5.9, 11.77, -0.52, 2.53], slots, stock)
    for (const hole of slots) casement(k, hole, sage, 'glass:#334143')
    k.box(8.79, 2.01, 0.058, 0.159, 0.407, 0.126, '#b2b5b9')
    k.box(8.835, 2.53, 0.034, 5.87, 0.148, 0.124, sage)
    boards(k, 5.9, 11.77, 0, 2.59, 6.81, 5.16)
    k.box(8.13, 5.43, 0.065, 0.21, 0.197, 0.114, '#dee1d4')
    k.box(8.13, 5.37, 0.129, 0.083, 0.046, 0.024, '#414449')
  })
  roof(k, 5.9, 11.77, 3.9, -14.45, 6.81, 5.16, sage, 0.405)
  k.at(5.9, 0, 3.9, -Math.PI / 2, () => {
    rect(k, -3.91, 0, -0.53, 2.59, 0, stock)
    boards(k, -3.91, 0, 0, 2.59, 6.81)
    rect(k, -18.36, -3.9, 6.01, 6.81, 0, '#865b3c')
  })
  k.at(11.77, 0, 3.9, Math.PI / 2, () => {
    rect(k, 0, 18.35, -0.53, 2.59, 0, stock)
    boards(k, 0, 18.35, 0, 2.59, 5.16)
    for (const x of [8.22, 11.13, 15.35]) glazed(k, x, 3, 1.31, 1.51, { frame: sage })
    k.cyl(0.31, 2.47, 0.089, 0.051, 0.051, 5.27, 'metal:#464d44', 8)
  })
  k.at(11.77, 0, -14.45, Math.PI, () => {
    rect(k, 0, 5.87, -0.52, 2.59, 0, stock)
    boards(k, 0, 5.87, 0, 2.59, 5.16, 6.81)
    for (const x of [1.42, 4.41]) for (const y of [0.15, 3.29]) glazed(k, x, y, 1.73, 1.65, { frame: sage })
  })
  k.box(13.95, 1.246, -4.2, 4.36, 3.25, 9.2, stock)
  k.box(13.95, 2.909, -4.2, 4.47, 0.12, 9.29, 'metal:#63695a')
  k.at(13.95, 0, -8.8, Math.PI, () => glazed(k, 0, 0.11, 3.75, 2.41, { frame: sage, lights: 4 }))
  k.cyl(11.24, 5.42, -1.61, 0.095, 0.095, 1.26, 'metal:#655f54', 9)
}

function driveway(k: Kit) {
  const a = timber
  pave(
    k,
    [
      a(-6.87, -2.24),
      a(0, -2.24),
      a(0, -0.12),
      a(5.96, -0.12),
      ...kerb,
      a(9.33, 25.41),
      a(5.38, 24.03),
      a(5.38, 14.45),
      a(1.79, 14.45),
      a(-8.97, 10.44),
      a(-8.97, 0.41),
    ],
    0.015,
    'herringbone:#cebb99'
  )
  pave(k, [...kerb, a(10.51, 14.5), a(10.51, 3.9)], 0.012, 'aggregate:#584438')
  const bed = [
    a(-5.98, 4.1),
    a(-5.41, 3.56),
    a(-4.71, 3.42),
    a(-2.43, 3.86),
    a(-2.21, 5.89),
    a(-4.69, 5.42),
    a(-5.68, 5.09),
  ]
  pave(k, bed, 0.035, 'aggregate:#685136')
  along(k, [...bed, bed[0]], 0.86, (w) => k.box(0, -0.018, 0, w, 0.213, 0.118, 'stone:#9c856a'))
  along(k, kerb, 0.79, (w) => k.box(0, -0.036, 0, w, 0.237, 0.123, 'stone:#aa9683'))
  // Broad timber field gate inside the left hedge with an open passage
  // between the two posts. A short leaf closes the path beside the garage.
  for (const leaf of [gate, sideGate])
    along(k, leaf, 3.86, (w) => {
      for (const x of [-w / 2, -w / 4, 0, w / 4, w / 2]) k.box(x, 0.584, 0, 0.113, 1.19, 0.083, '#65563b')
      for (const y of [0.167, 0.366, 0.568, 0.784, 1.106]) k.box(0, y, 0.067, w, 0.094, 0.046, '#827344')
      for (const s of [-1, 1])
        k.box(
          (s * w) / 4,
          0.615,
          0.109,
          Math.hypot(w / 2, 0.942),
          0.088,
          0.056,
          '#786943',
          0,
          0,
          s * Math.atan2(0.942, w / 2)
        )
    })
  for (const u of [5.3, 9.48])
    stand(k, a(u, 14.5), timberYaw, () => {
      k.box(0, 0.585, 0, 0.212, 1.58, 0.22, 'bark:#846849')
      for (const y of [0.22, 1.02]) k.box(0, y, 0.122, 0.194, 0.054, 0.029, 'metal:#615a4e')
      if (u === 5.3) k.sign(0, 1.25, 0.118, 0.137, 0.08, '20', 'transparent', '#cfba98', 0, { border: false })
    })
}

export default {
  homes: {
    w171554475(k) {
      const [x, z] = timber(0, 0)
      k.at(x, 0, z, timberYaw, () => timberHouse(k))
    },
    w1280120213(k) {
      const [x, z] = stone(0, 0)
      k.at(x, 0, z, stoneYaw, () => pebbleHouse(k))
    },
  },
  *paint(k) {
    driveway(k)
    yield
    const b = stone
    pave(
      k,
      [
        b(-5.88, -1.14),
        b(0, -1.14),
        b(0, 1.04),
        b(4.6, 1.04),
        b(4.6, -0.1),
        b(7.78, -0.1),
        b(7.78, 1.52),
        b(14.91, 1.52),
        b(18.18, 3.9),
        b(18.81, 11.02),
        b(11.03, 16.99),
        b(11.03, 22.69),
        b(6.3, 22.14),
        b(6.3, 17.14),
        b(-5.88, 11.77),
      ],
      0.012,
      'looseGravel:#dcc3a2',
      gravelUV
    )
    yield
    yield* paintYard(k, courts)
  },
} satisfies Place
