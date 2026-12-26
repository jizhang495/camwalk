import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'

// A low two-sided roof over a slightly skewed outline. Begin on an eave
// and carry the ridge right to the centre of each end wall.
export function shedRoof(
  k: Kit,
  plan: Vec2[],
  h: number,
  rise: number,
  cover: string,
  wall: string,
  trim: string
) {
  const [a, b, c, d] = plan.map(([x, z]): P3 => [x, h, z])
  const apex = (u: P3, v: P3): P3 => [(u[0] + v[0]) / 2, h + rise, (u[2] + v[2]) / 2]
  const l = apex(a, d),
    r = apex(b, c)
  sheet(k, [a, b, r, l], cover)
  sheet(k, [c, d, l, r], cover)
  for (const [left, right, peak] of [
    [b, c, r],
    [d, a, l],
  ]) {
    sheet(k, [left, right, peak], wall)
    for (const v of [left, right]) k.rod(v[0], h, v[2], peak[0], peak[1], peak[2], 0.073, trim, 6)
  }
  k.rod(l[0], l[1], l[2], r[0], r[1], r[2], 0.093, trim, 6)
}

// The four edges on each of the pool buildings are just off square.
// Keep each hip on its own wall and use the short sides for the ridge ends.
export function hippedCover(k: Kit, plan: Vec2[], eaves: number, rise: number, colour: string, trim: string) {
  const corners: P3[] = plan.map(([x, z], i) => {
    for (const adjacent of [plan[(i + 3) % 4], plan[(i + 1) % 4]]) {
      const dx = plan[i][0] - adjacent[0],
        dz = plan[i][1] - adjacent[1]
      const t = 0.23 / Math.hypot(dx, dz)
      x += t * dx
      z += t * dz
    }
    return [x, eaves, z]
  })
  const hip = (a: P3, b: P3, t: number): P3 => [
    a[0] + t * (b[0] - a[0]),
    eaves + rise,
    a[2] + t * (b[2] - a[2]),
  ]
  const [a, b, c, d] = corners
  const left = hip(a, d, 0.5),
    right = hip(b, c, 0.5)
  const inset = Math.min(
    0.43,
    (0.48 * Math.hypot(a[0] - d[0], a[2] - d[2])) / Math.hypot(left[0] - right[0], left[2] - right[2])
  )
  const lo = hip(left, right, inset),
    hi = hip(right, left, inset)
  const peaks = [lo, hi, hi, lo]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4,
      v = corners[i],
      w = corners[j],
      p = peaks[i]
    sheet(k, [v, w, peaks[j], p], colour)
    k.rod(v[0], v[1], v[2], p[0], p[1], p[2], 0.057, colour, 6)
    const dx = w[0] - v[0],
      dz = w[2] - v[2],
      width = Math.hypot(dx, dz)
    k.box(
      (v[0] + w[0]) / 2,
      eaves - 0.067,
      (v[2] + w[2]) / 2,
      width + 0.045,
      0.16,
      0.085,
      trim,
      0,
      Math.atan2(-dz, dx)
    )
  }
  k.rod(lo[0], lo[1], lo[2], hi[0], hi[1], hi[2], 0.078, colour, 6)
  sheet(k, corners.map(([x, y, z]): P3 => [x, y - 0.09, z]).reverse(), trim)
}

export function shedDoor(k: Kit, x: number, foot: number, paint: string, trim: string) {
  k.at(x, foot, 0, 0, () => {
    k.box(0, 1.01, 0.041, 0.99, 2.02, 0.085, '#242821')
    k.box(0, 1.01, 0.083, 0.89, 1.98, 0.042, paint)
    for (const s of [-1, 1]) k.box(s * 0.495, 1.04, 0.088, 0.083, 2.08, 0.139, trim)
    k.box(0, 2.062, 0.096, 1.11, 0.09, 0.145, trim)
    k.box(0.34, 1, 0.114, 0.058, 0.16, 0.034, 'metal:#484444')
    k.box(0.304, 1.03, 0.16, 0.132, 0.032, 0.061, 'metal:#ccd0cb')
    k.box(0, 0.013, 0.072, 1.075, 0.073, 0.28, 'stone:#c4c3b8')
  })
}

// The short cladding laps give a shadow line even in flat light.
export function lapBoards(k: Kit, w: number, h: number, colour: string) {
  const courses = Math.round(h / 0.225)
  for (let i = 1; i < courses; i++) k.box(0, (h * i) / courses, 0.019, w, 0.032, 0.051, colour)
}
