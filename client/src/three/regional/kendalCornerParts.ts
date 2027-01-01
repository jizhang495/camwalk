import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { roofLight } from './ansteyRectory'
import { glazed, sheet, type P3 } from './placeParts'
import { bay, corner, depth, fold, seam } from './places/plans/kendalCorner'

export const ivory = '#ebe9df'
export const trim = 'enamel:#302f2c'
export const render = 'render:#f0e9d9'
const plinth = 'brick:#985c47'
const red = 'plainClay:#8c4a3c'
const dark = 'agedClay:#564338'
const eaves = 5.38
const ridge = 7.88
const over = 0.188
const slope = (ridge - eaves) / (depth / 2 + over)

// Each terrace house owns its strip of the same long hip. The end turns
// through 22 degrees and the main ridge turns with it for its last metre.
export function roof(k: Kit, l: number, r: number) {
  const end = l === seam
  const run = depth / 2 + over
  const halfAngle = Math.tan(fold / 2)
  const left = l || -over
  const right = end ? corner + over * halfAngle : r
  const a = l || depth / 2
  const b = end ? corner - (depth / 2) * halfAngle : r
  const front: P3 = [right, eaves, over]
  const back: P3 = [end ? corner - (depth + over) * halfAngle : r, eaves, -depth - over]
  const top: P3 = [b, ridge, -depth / 2]
  const topLeft: P3 = [a, ridge, -depth / 2]
  const tiles = end ? red : dark
  sheet(k, [[left, eaves, over], front, top, topLeft], tiles)
  sheet(k, [back, [left, eaves, -depth - over], topLeft, top], tiles)
  k.rod(...topLeft, ...top, 0.074, end ? '#a05743' : '#685141', 6)
  if (!l) {
    sheet(k, [[left, eaves, -depth - over], [left, eaves, over], topLeft], tiles)
    for (const z of [over, -depth - over]) k.rod(left, eaves, z, ...topLeft, 0.054, '#776452', 6)
  }
  if (!end) return
  const point = (u: number, v: number, h: number): P3 => [
    corner + u * Math.cos(fold) + v * Math.sin(fold),
    h,
    -u * Math.sin(fold) + v * Math.cos(fold),
  ]
  const farFront = point(5.66 + over, over, eaves)
  const farBack = point(5.66 + over, -depth - over, eaves)
  const hip = point(5.66 + over - run, -depth / 2, ridge)
  sheet(k, [front, farFront, hip, top], red)
  sheet(k, [farFront, farBack, hip], red)
  sheet(k, [farBack, back, top, hip], red)
  for (const [p, q] of [
    [front, top],
    [farFront, hip],
    [farBack, hip],
    [top, hip],
    [back, top],
  ])
    k.rod(...p, ...q, 0.055, '#a15740', 6)
}

export function skylights(k: Kit, positions: number[]) {
  const z = -1.772
  const h = eaves + (over - z) * slope
  for (const x of positions) {
    roofLight(k, x, h, z, 0.796, 1.027, slope)
    k.box(x, h + 0.068, z, 0.83, 0.041, 0.117, 'metal:#81776c', Math.atan(slope))
    for (const side of [-1, 1])
      k.rod(
        x + side * 0.372,
        h + 0.065,
        z,
        x + side * 0.372,
        h + 0.065 + 1.027 * slope,
        z - 1.027,
        0.026,
        trim,
        5
      )
  }
}

export function frontage(k: Kit, w: number, wall: string) {
  k.box(w / 2, (eaves - 0.225) / 2, -0.061, w, eaves + 0.225, 0.122, wall)
  k.box(w / 2, 0.026, 0.003, w, 0.302, 0.021, plinth)
  k.box(w / 2, eaves - 0.081, 0.058, w, 0.15, 0.228, ivory)
  k.box(w / 2, eaves - 0.013, 0.179, w, 0.081, 0.067, trim)
  k.rod(0, eaves + 0.019, 0.213, w, eaves + 0.019, 0.213, 0.057, trim, 8)
}

export function pipe(k: Kit, x: number) {
  k.cyl(x, 2.558, 0.092, 0.052, 0.052, 5.276, trim, 8)
  k.rod(x, 5.171, 0.092, x, 5.392, 0.211, 0.056, trim, 8)
  for (const y of [0.263, 2.481, 4.998]) k.box(x, y, 0.064, 0.148, 0.045, 0.12, trim)
}

// The narrow leading survives on the older white casements. On the
// addition only the right hand light opens below a short transom.
export function lights(k: Kit, x: number, y: number, w: number, h: number, count: number, old = false) {
  const step = (w - 0.066) / count
  const centre = y + h / 2
  k.box(x, centre, 0.018, w + 0.085, h + 0.08, 0.045, '#817c6f')
  for (let i = 0; i < count; i++) {
    const u = x - w / 2 + 0.033 + step * (i + 0.5)
    windowGlass(k, u, centre, 0.048, step, h - 0.059, u * 31, y < 2, old ? 'glass:#516162' : 'glass:#65747b')
    if (old) {
      panel(k, u, centre, 0.058, 0.014, h - 0.073, '#bfc4bf')
      for (const r of [0.32, 0.575]) panel(k, u, y + h * r, 0.059, step - 0.05, 0.016, '#c1c6c3')
    }
    if (old || i === 1) k.box(u, y + h - 0.342, 0.079, step, 0.05, 0.047, ivory)
  }
  for (let i = 0; i <= count; i++) k.box(x - w / 2 + 0.033 + step * i, centre, 0.074, 0.069, h, 0.072, ivory)
  for (const j of [y + 0.03, y + h - 0.03]) k.box(x, j, 0.074, w, 0.061, 0.075, ivory)
  k.box(x, y - 0.035, 0.082, w + 0.122, 0.072, 0.196, '#f3f0df')
}

// The side panes of a bay sit in the same three planes as its solid footprint.
export function frontBay(k: Kit, x: number, wall: string, recent = false) {
  const w = recent ? 2.16 : 2.36
  const sides = bay(x, w, recent ? 0.61 : 0.69)
  const top = 2.472
  for (let i = 0; i < 3; i++) {
    const [u, v] = sides[i],
      [a, b] = sides[i + 1]
    const d = Math.hypot(a - u, b - v)
    k.at((u + a) / 2, 0, (v + b) / 2, Math.atan2(v - b, a - u), () => {
      k.box(0, 1.092, -0.05, d + 0.044, 2.69, 0.108, wall)
      k.box(0, 0.006, 0.011, d + 0.04, 0.321, 0.024, plinth)
      if (recent)
        glazed(k, 0, 0.932, d, 1.399, {
          lights: 1,
          transom: i === 1 ? 0 : 0.757,
          glass: 'glass:#676d65',
          sill: ivory,
        })
      else lights(k, 0, 0.806, d - 0.017, 1.48, i === 1 ? 3 : 1, true)
      k.box(0, top - 0.075, 0.053, d + 0.079, 0.125, 0.18, ivory)
      k.box(0, top - 0.006, 0.083, d + 0.095, 0.073, 0.128, trim)
    })
  }
  const v = sides[1][1] + 0.112
  const l = x - w / 2,
    r = x + w / 2
  const front: P3 = [l + 0.264, top, v],
    other: P3 = [r - 0.264, top, v]
  const a: P3 = [l + 0.653, 3.06, 0],
    b: P3 = [r - 0.653, 3.06, 0]
  const tile = recent ? red : 'agedClay:#794e3f'
  sheet(k, [front, other, b, a], tile)
  sheet(k, [[l - 0.093, top, 0], front, a], dark)
  sheet(k, [other, [r + 0.093, top, 0], b], tile)
  for (let course = 1; course < 6; course++) {
    const r = course / 6
    const edge = front[0] + (a[0] - front[0]) * r
    k.rod(
      edge,
      top + (3.06 - top) * r,
      v * (1 - r),
      2 * x - edge,
      top + (3.06 - top) * r,
      v * (1 - r),
      0.011,
      '#61483e',
      4
    )
  }
  k.box(x, 3.065, 0.039, w - 1.213, 0.064, 0.103, 'metal:#665f54')
}

export function entry(k: Kit, x: number, pale: boolean) {
  const colour = pale ? '#95acc6' : '#39452c'
  k.box(x, 1.23, 0.016, 1.029, 2.172, 0.142, '#837f74')
  k.box(x, 1.209, 0.054, 0.974, 2.076, 0.1, ivory)
  k.box(x, 1.208, 0.097, 0.856, 1.969, 0.069, colour)
  windowGlass(k, x, 1.782, 0.134, 0.678, 0.607, 0, true, 'glass:#465453')
  if (!pale) {
    for (const y of [1.78, 1.956]) k.box(x, y, 0.14, 0.704, 0.021, 0.024, colour)
    for (let i = -2; i <= 2; i++) k.box(x + i * 0.15, 0.822, 0.158, 0.014, 1.01, 0.012, '#566444')
  }
  for (const d of [-1, 1]) {
    k.box(x + d * 0.367, 1.774, 0.14, 0.048, 0.691, 0.037, colour)
    if (pale) {
      k.box(x + d * 0.191, 0.787, 0.139, 0.305, 0.877, 0.061, '#c8d4df')
      k.box(x + d * 0.191, 0.787, 0.171, 0.241, 0.793, 0.014, colour)
    }
  }
  k.box(x, 1.36, 0.159, 0.299, 0.074, 0.048, 'metal:#918b72')
  k.box(x - 0.331, 1.183, 0.157, 0.045, 0.185, 0.054, 'metal:#827766')
  k.box(x - 0.272, 1.236, 0.205, 0.152, 0.033, 0.051, 'metal:#b3a989')
  const u = x + (pale ? -0.981 : 0.955)
  k.box(u, 1.371, 0.072, 0.229, 0.126, 0.044, 'enamel:#2c3034')
  k.sign(u, 1.371, 0.099, 0.192, 0.105, pale ? '78a' : '78', 'transparent', '#f6f4ec')
  k.rod(u, 2.067, 0, u, 2.067, 0.114, 0.172, '#8a846e', 12)
  k.rod(u, 2.067, 0.112, u, 2.067, 0.172, 0.142, '#f3eac6', 12)
  k.box(x, 0.078, 0.317, 1.173, 0.232, 0.663, 'stone:#c6b5a3')
}
