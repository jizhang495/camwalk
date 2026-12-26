// The south side of King's. Window openings in the dressed masonry keep
// their deep jambs and dark soffits, including on the short return walls.
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { length } from '../roadPlan'
import { at, elevation, masonry, panel, stroke, type Opening, type Point } from './botolphMasonry'
import { roofHeight, type Pitch } from './roofPitches'

export const ketton = 'portland:#dfc9aa'
export const pale = 'portland:#f2dfc0'
export const weathered = 'portland:#b29d80'
export const lead = 'metal:#443f3d'
export const glazing = 'leaded:#647784'

export function range(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  h: number,
  tint: string,
  dress?: (w: number, holes: Opening[], grade: (u: number) => number) => void
) {
  elevation(k, site, a, b, (w, base, grade) => {
    const holes: Opening[] = []
    dress?.(w, holes, grade)
    masonry(k, w, base, h, tint, holes, '#b1a18c')
  })
}

// Eave ends in outside left-to-right order, then the corresponding
// ridge ends. A single upper point makes a hip. Use the actual run of
// the slope as the slate V coordinate on the oblique ends of the ranges.
type Fall = [Vec2, Vec2, Vec2, Vec2?]
export function slateRoof(k: Kit, site: Feature, tint: string, eaves: number, high: number, falls: Fall[]) {
  const pitches: Pitch[] = []
  for (const [a, b, c, d] of falls) {
    const w = length(a, b)
    const u = (b[0] - a[0]) / w,
      v = (b[1] - a[1]) / w
    const uv = ([x, z]: Vec2): Vec2 => [
      (x - a[0]) * u + (z - a[1]) * v,
      Math.hypot((x - a[0]) * v - (z - a[1]) * u, high - eaves),
    ]
    const A = at(a, eaves),
      B = at(b, eaves),
      C = at(c, high)
    k.tri(A, B, C, tint, [[0, 0], [w, 0], uv(c)])
    pitches.push([A, B, C])
    if (d) {
      const D = at(d, high)
      k.tri(B, D, C, tint, [[w, 0], uv(d), uv(c)])
      pitches.push([B, D, C])
    }
  }
  if (k.scope === 'district') roofProfiles.set(site, roofHeight(foundationLevel(site), pitches, eaves))
}

export function lamp(k: Kit, x: number, y: number) {
  k.box(x, y - 0.323, 0.072, 0.124, 0.408, 0.161, lead)
  k.rod(x, y - 0.445, 0.117, x, y - 0.177, 0.334, 0.035, lead, 6)
  k.cyl(x, y - 0.227, 0.334, 0.167, 0.167, 0.076, lead, 6)
  k.cyl(x, y, 0.334, 0.16, 0.16, 0.356, '#decca2', 6)
  k.cyl(x, y + 0.246, 0.334, 0, 0.205, 0.169, lead, 6)
  k.cyl(x, y + 0.342, 0.334, 0.024, 0.024, 0.105, lead, 6)
}

// Low four-centred head, picked out with a narrow stone roll.
export function arch(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  rise: number,
  fill: string,
  trim = pale,
  thickness = 0.112
) {
  const rim = (n: number, r: number): Point => {
    const t = n / 5
    return [x + t * (w / 2 + r), y + (rise + r) * Math.sqrt(1 - t * t) * (1 - 0.23 * Math.abs(t)), z]
  }
  for (let i = -5; i < 5; i++) {
    const a = rim(i, 0),
      b = rim(i + 1, 0)
    const c = rim(i + 1, thickness),
      d = rim(i, thickness)
    k.tri([x, y, z], b, a, fill)
    k.tri(a, b, c, trim)
    k.tri(a, c, d, trim)
    stroke(k, d[0], d[1], c[0], c[1], z + 0.012, 0.041, weathered)
  }
}

// Show closed leaves at the solid edges, including the real throughways.
export function oak(k: Kit, x: number, foot: number, w = 1.2, top = 2.55) {
  const rise = w * 0.38
  const spring = top - rise
  const mid = (foot + spring) / 2,
    height = spring - foot
  k.box(x, mid, 0.036, w, height, 0.102, '#35241b')
  arch(k, x, spring, 0.088, w, rise, '#513524', ketton, 0.166)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.085), mid, 0.064, 0.17, height, 0.196, ketton)
    k.box(x + s * w * 0.25, mid, 0.089, w * 0.5 - 0.033, height - 0.034, 0.034, '#64432e')
    for (const t of [-1, 1])
      panel(
        k,
        x + s * w * 0.25,
        mid + t * height * 0.233,
        0.117,
        w * 0.5 - 0.15,
        height * 0.466 - 0.14,
        '#432d23',
        0.95,
        0.57
      )
    k.box(x + s * w * 0.347, mid + 0.315, 0.131, w * 0.25, 0.065, 0.031, lead)
  }
  k.box(x, foot, 0.085, w + 0.385, 0.135, 0.298, weathered)
  k.ball(x + 0.086, foot + 1.036, 0.145, 0.047, 0.053, 0.047, 'metal:#ad8c54')
}

export function gable(k: Kit, x: number, y: number, w: number, rise: number, stone: string) {
  k.tri([x - w / 2, y, 0], [x + w / 2, y, 0], [x, y + rise, 0], stone)
  for (const s of [-1, 1]) {
    k.box(
      x + (s * w) / 4,
      y + rise / 2,
      0.006,
      Math.hypot(rise, w / 2) + 0.08,
      0.116,
      0.228,
      weathered,
      0,
      0,
      -s * Math.atan2(rise, w / 2)
    )
  }
}
