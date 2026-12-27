import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'

// The blue and green palette and lettering are visible on page 3 of
// https://www.cambridge.gov.uk/media/kechacgr/cambridge-matters-spring-2026.pdf
// Original bands and strokes for the river side, drawn in the plane of the boards.
export function riverPaint(k: Kit, w: number, start: number, bottom: number, top: number) {
  const point = (x: number, y: number): P3 => [x - w / 2, bottom + (top - bottom) * y, 0.012]
  const section = (x: number) => {
    const t = start + x
    const bank = 0.105 + 0.05 * Math.sin(t * 1.17)
    const high = 0.42 + 0.06 * Math.sin(t * 0.93 + 1)
    return [0, bank, bank + 0.15, high, high + 0.09 + 0.045 * Math.cos(t * 2.1), 1].map((y) => point(x, y))
  }
  const colours = ['#205346', '#1c366d', '#285794', '#568651', '#233e56']
  const count = Math.ceil(w / 0.46)
  let left = section(0)
  for (let i = 1; i <= count; i++) {
    const right = section((w * i) / count)
    for (let j = 0; j < left.length - 1; j++)
      sheet(k, [left[j], right[j], right[j + 1], left[j + 1]], colours[j])
    left = right
  }
}

// A few arcs of an arm above the water, breaking the horizontal bands.
export function stroke(k: Kit, x: number, cap: string) {
  const mark = (points: Vec2[], colour: string, z: number) =>
    sheet(
      k,
      points.map(([a, b]): P3 => [x + a, b, z]),
      colour
    )
  const chalk = '#afddd5'
  mark(
    [
      [-1.66, 1.59],
      [-0.23, 1.78],
      [-0.09, 2.04],
      [-1.1, 1.87],
    ],
    chalk,
    0.022
  )
  mark(
    [
      [-0.28, 1.88],
      [0.12, 1.83],
      [0.94, 2.57],
      [0.78, 2.74],
    ],
    chalk,
    0.026
  )
  mark(
    [
      [0.78, 2.74],
      [1.53, 1.95],
      [1.37, 2.42],
    ],
    '#72b9be',
    0.03
  )
  mark(
    Array.from(
      { length: 10 },
      (_, i): Vec2 => [0.46 + 0.26 * Math.cos(i * 0.2 * Math.PI), 1.84 + 0.22 * Math.sin(i * 0.2 * Math.PI)]
    ),
    cap,
    0.033
  )
  mark(
    [
      [-0.92, 1.68],
      [0.55, 1.53],
      [1.9, 1.83],
    ],
    '#91cfde',
    0.039
  )
}

// Boarded privacy doors set behind the outer face of the timber wall.
// The surrounding shell leaves a gap of width w from the threshold up to the head.
export function boardedDoor(k: Kit, x: number, w: number, base: number, head: number, paint: string) {
  const h = head - base
  k.at(x, base, 0, 0, () => {
    k.box(0, h / 2, -0.144, w, h, 0.065, '#241f1c')
    k.box(0, h / 2, -0.095, w - 0.13, h - 0.1, 0.061, paint)
    for (const s of [-1, 1]) {
      k.box((s * (w - 0.065)) / 2, h / 2, -0.025, 0.085, h, 0.23, '#a9b0ac')
      k.box(s * (w / 2 - 0.028), h / 2, 0.101, 0.136, h + 0.025, 0.03, '#c2c8c3')
      k.box(s * (w / 2 - 0.155), h / 2, -0.046, 0.068, h - 0.15, 0.05, paint)
    }
    for (let i = -2; i <= 2; i++) k.box(i * w * 0.13, h / 2, -0.057, 0.017, h - 0.12, 0.025, '#234c40')
    for (const y of [0.13, h - 0.125]) k.box(0, y, -0.041, w - 0.2, 0.11, 0.059, paint)
    k.box(0, h - 0.036, -0.015, w + 0.14, 0.105, 0.29, '#9fa9a8')
    k.box(0, 0.012, -0.03, w + 0.08, 0.074, 0.33, 'stone:#c1b9ab')
    const handle = w / 2 - 0.225
    for (const y of [0.89, 1.13]) k.box(handle, y, -0.017, 0.048, 0.046, 0.112, 'metal:#b1babc')
    k.box(handle, 1.01, 0.046, 0.04, 0.29, 0.04, 'metal:#d3d5cf')
  })
}
