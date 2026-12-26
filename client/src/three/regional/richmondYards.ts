import type { Feature, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Fences on both sides of the gravel path between the two terraces, and the wall that
// closes the yard towards Thompson's Lane. The walk reads them without the models.
// The path itself, the passage under the houses and the way to St John's Road stay open.
// Lines are estimates: photographs show board fences here, but not their course.
const start: Vec2 = [55, -740.1]
const [c, s] = [0.5797, -0.8149]
/** A point t metres along the path from the passage, u metres to its right (east). */
const beside = (t: number, u: number): Vec2 => [start[0] + t * c - u * s, start[1] + t * s + u * c]

/** Long runs along the path, turned back to the end houses. */
export const pathFences: Record<string, Vec2[]> = {
  richmond: [[55.1, -744.9], beside(4.7, -1.35), beside(50.5, -1.35), [77.5, -785.5]],
  johns: [[59.7, -742.4], beside(5.4, 1.35), beside(46.5, 1.35), [86.5, -773.75]],
}
/** Between the yards, from the back of a wing or wall to the long fence. */
export const yardFences: [string, Vec2, Vec2][] = (
  [
    ['richmond', [57.9, -751.6]],
    ['richmond', [62.6, -760.35]],
    ['richmond', [66.1, -766.3]],
    ['richmond', [68.9, -770.95]],
    ['richmond', [72.7, -776.95]],
    ['richmond', [75.8, -782.65]],
    ['johns', [64.05, -747.5]],
    ['johns', [70.6, -755.25]],
    ['johns', [75, -760.4]],
    ['johns', [80.85, -767.05]],
  ] as [string, Vec2][]
).map(([side, from], i) => {
  const t = (from[0] - start[0]) * c + (from[1] - start[1]) * s
  return [side + i, from, beside(t, side === 'johns' ? 1.4 : -1.4)]
})
/** Brick wall with a boarded door between the corner houses. */
export const laneWall: [Vec2, Vec2] = [
  [38.95, -723.95],
  [45.2, -719.55],
]
export const laneWallHeight = 2.1,
  fenceHeight = 1.75

const span = (id: string, a: Vec2, b: Vec2, wide: number, height: number) => ({
  ...boundarySpan(a, b, wide),
  id: 'richmond-yard-' + id,
  height,
})
export const richmondEdges: (Feature & { height: number })[] = [
  ...Object.entries(pathFences).flatMap(([name, line]) =>
    line.slice(1).map((b, i) => span(name + '-path-' + i, line[i], b, 0.12, fenceHeight))
  ),
  ...yardFences.map(([name, a, b]) => span(name, a, b, 0.12, fenceHeight)),
  span('lane', ...laneWall, 0.26, laneWallHeight),
]
