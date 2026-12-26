import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { type Hole, lining, panel } from './libraryParts'
import type { P3 } from './placeParts'

// Shared joinery for the two six-house ranges and the nearby civic fronts.
// At this scale a fine glazing bar can be planar, inside a real reveal.
export function grid(
  k: Kit,
  holes: Hole[],
  hole: Hole,
  count: number,
  rows: number,
  frame: string,
  liningColour: string,
  glass = 'glass:#42505a',
  recess = 0.14
) {
  holes.push(hole)
  lining(k, hole, 0, -recess, liningColour)
  const [l, r, s, t] = hole
  panel(k, l, r, s, t, frame, -recess)
  panel(k, l + 0.052, r - 0.052, s + 0.057, t - 0.057, glass, 0.009 - recess)
  for (let j = 1; j < count; j++) {
    const x = l + ((r - l) * j) / count
    panel(k, x - 0.022, x + 0.022, s + 0.03, t - 0.03, frame, 0.019 - recess)
  }
  for (let i = 1; i < rows; i++) {
    const y = s + ((t - s) * i) / rows,
      half = i * 2 === rows ? 0.034 : 0.022
    panel(k, l, r, y - half, y + half, frame, 0.024 - recess)
  }
}

export function flatCap(k: Kit, site: Feature, y: number, finish: string) {
  const ring = site.points.map(([x, z]) => new Vector2(x, z))
  const points = site.points.map(([x, z]): P3 => [x, y, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) k.tri(points[a], points[c], points[b], finish)
}
