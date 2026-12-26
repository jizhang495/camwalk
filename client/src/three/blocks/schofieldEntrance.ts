import type { Kit } from '../kit'
import { smallPrint } from '../regional/millLettering'
import { sheet } from '../regional/placeParts'

// University of Cambridge Geotechnical and Environmental Research Group, 15 Nov 2007.
// https://www-geo.eng.cam.ac.uk/sites/default/files/media/Schofield.jpg
export const chalk = 'paintedStock:#f4f2e9'
export const olive = 'metal:#687052'
export const red = 'enamel:#b14631'
export const pine = 'enamel:#283f37'
const stair = 'enamel:#247476'

// Outer verge, measured from the SW corner of the entrance wing.
// The shallow left-hand slope shelters the doors. The steeper part
// continues over a stair, terminating in the blank, porthole gable.
export const stairRoof: [number, number][] = [
  [0, 2.35],
  [4.7, 3.64],
  [10.14, 7.6],
  [14.01, 5.6],
]
export const officeRoof: [number, number][] = [
  [3.72, 6.13],
  [7.97, 8.32],
  [14.07, 6.04],
]

function verge(k: Kit, outline: [number, number][]) {
  for (let i = 1; i < outline.length; i++) {
    const [a, h] = outline[i - 1],
      [b, t] = outline[i]
    const length = Math.hypot(b - a, t - h)
    const slope = Math.atan2(t - h, b - a)
    k.box((a + b) / 2, (h + t) / 2 - 0.12, 0.078, length + 0.05, 0.16, 0.19, red, 0, 0, slope)
    k.box((a + b) / 2, (h + t) / 2, 0.095, length + 0.065, 0.124, 0.254, olive, 0, 0, slope)
  }
}

// Behind the lower roof the white gable carries two lines of letters
// and a triangular light with narrow dark mullions.
export function officeGable(k: Kit) {
  const [[a, h], [b, t], [c, u]] = officeRoof
  sheet(
    k,
    [
      [a, 2.7, 0],
      [b, 2.7, 0],
      [b, t, 0],
      [a, h, 0],
    ],
    chalk
  )
  sheet(
    k,
    [
      [b, 2.7, 0],
      [c, 2.7, 0],
      [c, u, 0],
      [b, t, 0],
    ],
    'glass:#719695'
  )
  for (let i = 0; i < 8; i++) {
    const x = b + ((c - b) * i) / 8
    const top = t + ((u - t) * i) / 8
    k.box(x, (top + 4.8) / 2, 0.033, 0.068, top - 4.8, 0.103, pine)
  }
  smallPrint(k, 5.57, 5.99, 0.024, 3.07, 0.391, 'SCHOFIELD', pine)
  smallPrint(k, 5.06, 5.42, 0.026, 2.09, 0.39, 'CENTRE', pine)
  verge(k, officeRoof)
}

function steps(k: Kit, floor: number) {
  // A real flight behind a single layer of glass. Stop the rear lining
  // below the line of the pitch so it cannot emerge through the roof.
  sheet(
    k,
    [
      [4.65, floor, -1.87],
      [8.7, floor, -1.87],
      [8.7, 6.36, -1.87],
      [4.65, 3.53, -1.87],
    ],
    '#36464a'
  )
  for (const x of [4.65, 8.7]) {
    const top = x < 5 ? 3.59 : 6.5
    k.box(x, (top + floor) / 2, -0.96, 0.1, top - floor, 1.87, chalk)
  }
  k.box(6.68, floor - 0.05, -0.92, 4.1, 0.11, 1.95, 'stone:#898c87')
  k.box(5.16, 1.08, -0.85, 1.08, 0.17, 1.3, stair)
  k.box(8.21, 2.87, -0.86, 1.01, 0.17, 1.31, stair)
  for (let i = 0; i < 10; i++) k.box(5.76 + i * 0.208, 1.268 + i * 0.18, -0.84, 0.222, 0.072, 1.16, '#b89c71')
  for (const z of [-0.29, -1.36]) {
    k.box(6.68, 1.93, z, 2.93, 0.164, 0.114, stair, 0, 0, 0.714)
    for (const rise of [0.69, 1.18]) {
      k.rod(5.59, 1.05 + rise, z, 7.773, 2.95 + rise, z, 0.026, stair, 6)
      k.rod(4.77, 1.05 + rise, z, 5.59, 1.05 + rise, z, 0.026, stair, 6)
    }
    for (let n = 0; n < 4; n++) k.box(5.59 + n * 0.727, 1.61 + n * 0.634, z, 0.046, 1.235, 0.046, stair)
  }
  sheet(
    k,
    [
      [4.65, floor, -0.03],
      [8.7, floor, -0.03],
      [8.7, 6.55, -0.03],
      [4.65, 3.6, -0.03],
    ],
    'plateGlass:#94b6bc'
  )
  for (let j = 0; j <= 5; j++) {
    const x = 4.65 + j * 0.81,
      top = 3.6 + j * 0.59
    k.box(x, (floor + top) / 2, 0.043, 0.086, top - floor, 0.175, red)
  }
  k.box(6.68, 3.25, 0.058, 4.13, 0.316, 0.18, red)
  k.box(8.305, 4.51, 0.056, 0.8, 0.067, 0.13, red)
  k.box(6.68, floor + 0.042, 0.067, 4.1, 0.085, 0.19, pine)
}

export function stairFront(k: Kit, width: number, base: number, floor: number) {
  // Coordinates run east from the left-hand corner. AccessAble measures
  // a clear 1.50 m double leaf and a bell 1.09 m above the approach.
  sheet(
    k,
    [
      [0, base, 0],
      [2.18, base, 0],
      [2.18, 2.95, 0],
      [0, 2.35, 0],
    ],
    chalk
  )
  sheet(
    k,
    [
      [2.18, base, -0.15],
      [4.65, base, -0.15],
      [4.65, 3.62, -0.15],
      [2.18, 2.95, -0.15],
    ],
    'glass:#24363a'
  )
  sheet(
    k,
    [
      [2.18, base, 0],
      [2.18, base, -0.15],
      [2.18, 2.95, -0.15],
      [2.18, 2.95, 0],
    ],
    chalk
  )
  k.at(3.36, floor, 0, 0, () => {
    for (const s of [-1, 1]) {
      const jamb = s < 0 ? 2.91 : 3.42
      k.box(s * 1.17, jamb / 2, -0.025, 0.102, jamb, 0.32, red)
      k.box(s * 0.789, 1.175, -0.075, 0.073, 2.36, 0.175, red)
      k.box(s * 0.375, 1.09, -0.119, 0.709, 2.08, 0.046, 'glass:#344b50')
      k.box(s * 0.08, 1.04, 0.014, 0.031, 0.4, 0.103, 'metal:#bcc0af')
    }
    k.box(0, 1.14, -0.053, 0.065, 2.3, 0.152, red)
    k.box(0, 2.27, -0.04, 2.32, 0.118, 0.2, red)
    k.box(0, 0.024, 0.004, 2.39, 0.086, 0.35, 'stone:#918e82')
    k.box(-1.37, 1.11, 0.039, 0.116, 0.235, 0.084, 'metal:#42515a')
    k.box(-1.37, 1.09, 0.091, 0.054, 0.051, 0.02, 'metal:#d1cdba')
  })
  steps(k, floor)
  sheet(
    k,
    [
      [8.7, base, 0],
      [width, base, 0],
      [width, 5.6, 0],
      [10.14, 7.6, 0],
      [8.7, 6.55, 0],
    ],
    chalk
  )
  // Dark engineering-brick ring and the green return into a round light.
  for (const [z, r, tint] of [
    [0.03, 0.56, '#58483a'],
    [0.064, 0.473, pine],
    [0.073, 0.409, 'glass:#213437'],
  ] as const)
    k.cyl(9.81, 1.22, z, r, r, 0.06, tint, 24, Math.PI / 2)
  for (let i = 0; i < 24; i++) {
    const a = (Math.PI * i) / 12
    k.box(
      9.81 + 0.515 * Math.cos(a),
      1.22 + 0.515 * Math.sin(a),
      0.067,
      0.079,
      0.014,
      0.016,
      '#b7a98b',
      0,
      0,
      a
    )
  }
  verge(k, stairRoof)
}
