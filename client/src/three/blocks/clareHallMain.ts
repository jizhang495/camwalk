import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { type Plan, surveyFrame, type Wall } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'

// Set out the walls from the same corners as the roof, including the open court.
// u runs along the reference edge, d measures depth into the site.
export function hallSurvey(k: Kit, site: Feature, edge: number, paint: (wall: Wall, p: Plan[]) => void) {
  const [x, z] = site.points[edge]
  const [X, Z] = site.points[(edge + 1) % site.points.length]
  const w = Math.hypot(X - x, Z - z)
  const point = ([a, b]: Vec2): Plan => [
    ((a - x) * (X - x) + (b - z) * (Z - z)) / w,
    ((a - x) * (Z - z) - (b - z) * (X - x)) / w,
  ]
  const p = site.points.map(point)
  for (const court of site.holes ?? []) p.push(...court.map(point))
  surveyFrame(k, site, edge, (wall) => paint(wall, p))
}

export function hallEdge(k: Kit, a: Plan, b: Plan, low: number, high: number, paint: string, size = 0.12) {
  strip(k, [a[0], low, -a[1]], [b[0], high, -b[1]], size, size, paint)
}

export const cream = '#eeeae0',
  iron = 'enamel:#2e3034'

// The pull and kick plate sit proud of the door leaf, inside the reveal.
export function hallPull(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y + 0.105, z, w - 0.11, 0.095, 0.022, 'metal:#85898a')
  k.box(x + 0.33 * w, y + 1.05, z + 0.023, 0.036, 0.42, 0.06, 'metal:#d2cabe')
}
