import type { BuildingDetail } from './types'
import { glazed, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import type { Kit } from '../kit'

// On the splay facing Mitcham's Corner. Keep the fanlights high and the
// balcony between the two broad arched windows. Side wings and chimneys
// are part of the Victoria Road street study.
// https://www.cambridge2000.com/cambridge2000/html/0012/PC182940.html
const stone = 'stone:#e2d3b6'
const green = '#233d35'
const brass = 'metal:#bc9960'
function fan(k: Kit, x: number, y: number, r: number, rise: number) {
  // Model each voussoir on the ellipse, with radial glazing bars on the
  // inner face. The three smaller door arches have a common head line.
  const point = (j: number, extra: number, z: number): P3 => [
    x + (r + extra) * Math.cos((Math.PI * j) / 12),
    y + (rise + extra) * Math.sin((Math.PI * j) / 12),
    z,
  ]
  for (let i = 0; i < 12; i++) {
    k.tri([x, y, 0.054], point(i, 0, 0.054), point(i + 1, 0, 0.054), 'glass:#4b534d')
    sheet(
      k,
      [point(i, 0, 0.112), point(i, 0.15, 0.112), point(i + 1, 0.15, 0.112), point(i + 1, 0, 0.112)],
      i % 2 ? stone : 'stone:#d9c7a5'
    )
    sheet(
      k,
      [point(i, 0.15, 0.012), point(i, 0.15, 0.112), point(i + 1, 0.15, 0.112), point(i + 1, 0.15, 0.012)],
      stone
    )
  }
  for (let i = 2; i < 12; i += 2) {
    const [u, v] = point(i, 0, 0)
    k.box(
      (x + u) / 2,
      (y + v) / 2,
      0.084,
      Math.hypot(u - x, v - y),
      0.038,
      0.046,
      green,
      0,
      0,
      Math.atan2(v - y, u - x)
    )
  }
  k.box(x, y, 0.092, 2 * r + 0.27, 0.1, 0.105, stone)
  k.box(x, y + rise + 0.064, 0.093, 0.21, 0.25, 0.17, stone)
}
const model: BuildingDetail = {
  id: 'w166369101',
  name: 'Portland Arms',
  view: [490.2, -1143.75, 487.25, -1157.4, 3.48],
  extra(k, site, h) {
    walls(k, site, h, (face, _, i) => {
      if (i !== 0) return
      const { w } = face
      for (const n of [-2, -1, 0, 1, 2]) {
        const x = n * w * 0.213,
          door = n % 2 === 0,
          wide = door ? 1.22 : 2.27
        const foot = door ? threshold(k, site, face, x) : 0.76
        const spring = door ? 2.38 : 2.16
        for (const s of [-1, 1])
          k.box(x + s * (wide / 2 + 0.075), (foot + spring) / 2, 0.054, 0.15, spring - foot, 0.13, stone)
        if (door) {
          // Panelled pairs, each with a half light, a brass pull and a
          // kick plate. The steps follow the grade across the three doors.
          k.box(x, foot - 0.055, 0.18, wide + 0.28, 0.15, 0.46, 'stone:#b8ac98')
          k.box(x, (foot + spring) / 2, 0.032, wide, spring - foot, 0.065, green)
          for (const s of [-1, 1]) {
            const u = x + (s * wide) / 4
            k.box(u, (spring + foot + 1.04) / 2, 0.07, 0.445, spring - foot - 1.38, 0.018, 'glass:#594e43')
            k.box(u, foot + 0.61, 0.077, 0.44, 0.72, 0.044, '#334c42')
            k.box(u, foot + 0.12, 0.08, 0.52, 0.12, 0.031, brass)
            k.box(x + s * 0.079, foot + 1.06, 0.115, 0.035, 0.33, 0.068, brass)
          }
          k.box(x, (foot + spring) / 2, 0.078, 0.046, spring - foot, 0.036, '#132c22')
        } else {
          glazed(k, x, foot, wide, spring - foot, { frame: green, lights: 3, transom: 0.73, sill: stone })
          k.box(x, foot - 0.13, 0.09, wide + 0.36, 0.11, 0.25, stone)
        }
        fan(k, x, spring, wide / 2, 2.98 - spring)
        const upper = Math.abs(n) === 2 ? 0.92 : 1.32
        const sill = n === 0 ? 3.74 : 4.02
        glazed(k, x, sill, upper, 5.74 - sill, {
          frame: '#efe5cf',
          lights: 2,
          transom: 0.54,
          sill: n === 0 ? '' : stone,
          lintel: stone,
        })
        if (n === 0) {
          for (const s of [-1, 1]) {
            k.box(s * 0.32, 3.932, 0.044, 0.61, 0.38, 0.083, '#efe5cf')
            k.box(s * 0.065, 4.689, 0.086, 0.031, 0.24, 0.054, brass)
          }
        }
        for (const d of [-1, 1]) k.box(x + d * (upper / 2 + 0.058), 4.88, 0.03, 0.116, 1.72, 0.08, stone)
      }
      k.box(0, 3.44, 0.091, w, 0.146, 0.22, stone)
      k.box(0, h - 0.28, 0.084, w, 0.14, 0.23, stone)
      // Shallow stone balcony with turned balusters and two returns.
      k.box(0, 3.65, 0.38, 2.98, 0.19, 0.87, stone)
      for (let n = -6; n <= 6; n++) k.cyl(n * 0.219, 4.2, 0.72, 0.042, 0.067, 0.95, stone, 6)
      k.box(0, 4.68, 0.72, 2.92, 0.093, 0.185, stone)
      for (const s of [-1, 1]) {
        k.box(s * 1.318, 4.68, 0.354, 0.185, 0.093, 0.727, stone)
        k.box(s * 1.318, 4.2, 0.35, 0.094, 0.95, 0.094, stone)
        const x = s * 1.38
        k.box(x, 2.72, 0.197, 0.071, 0.082, 0.412, '#28322e')
        k.cyl(x, 2.52, 0.378, 0.136, 0.097, 0.354, '#e6c787', 6)
        k.cyl(x, 2.738, 0.378, 0.036, 0.196, 0.108, green, 6)
        k.cyl(x, 2.325, 0.378, 0.121, 0.042, 0.076, green, 6)
      }
      k.box(0, 6.28, 0.081, 7.36, 0.565, 0.18, green)
      k.sign(0, 6.28, 0.177, 7.31, 0.54, 'THE PORTLAND ARMS', green, '#f1d598', 0, {
        font: 'Georgia',
        tracking: 0.08,
        raised: true,
      })
    })
  },
}
export default model
