import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidPost, solidQuad, type Solid } from './solidSpans'

// Garden of Beaufort Place towards Richmond Terrace, as plain figures for its painter and for the
// walk. Nothing in this file draws anything. The kerb line comes from the map. The two low walled
// ranges, the open forecourt, the hedge and the gaps between them follow the 2022 height survey.
// The pergola, the rails, the limes and each shrub are placed by eye from photographs of 2008 and
// 2024, so allow a metre for them.

const bend: Vec2[] = [
  [28.9, -726.3],
  [40.2, -748.7],
  [79.6, -821.6],
]
const first = Math.hypot(bend[1][0] - bend[0][0], bend[1][1] - bend[0][1])
/** Map position t metres north along the middle of the street and o metres to its west. */
export function beside(t: number, o: number): Vec2 {
  const [a, b, from] = t < first ? [bend[0], bend[1], 0] : [bend[1], bend[2], first]
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return [a[0] + x * (t - from) + z * o, a[1] + z * (t - from) - x * o]
}
/** Corners of a strip from t to u along the street, between two distances from its middle. */
export const plot = (t: number, u: number, near: number, far: number): [Vec2, Vec2, Vec2, Vec2] => [
  beside(t, near),
  beside(u, near),
  beside(u, far),
  beside(t, far),
]

/** Back of the public pavement. */
export const kerbside = 3.75

/** Pergola over the path to the first entrance: middle, half its width, and its piers. */
export const pergola = { t: 12.7, half: 1.2, near: 4.95, far: 8.55, pier: 0.5, height: 2.32 }
export const piers = [-1, 1].flatMap((s) =>
  [pergola.near, pergola.far].map((o): [number, number] => [pergola.t + s * pergola.half, o])
)

/** Clipped hedges: from, to, middle line, height and depth. */
export const hedges = [
  { t: 14.7, u: 19.5, o: 4.75, height: 1.25, depth: 0.95 },
  { t: 63.6, u: 74.4, o: 4.55, height: 1.75, depth: 0.7 },
]
/** Black knee rails at the edge of the beds. */
export const rails = [
  { t: 1.9, u: 5.5, o: 4 },
  { t: 14.5, u: 19.6, o: 4 },
]
export const railHeight = 0.5

/** Low ranges behind garden walls, with timber beams over them. */
export const ranges = [
  { t: 36.6, u: 57.2, near: 5.65, far: 10.35 },
  { t: 61.3, u: 81.9, near: 5.05, far: 10.1 },
]
export const rangeHeight = 2.12

/** Pollarded limes along the street. */
export const limes: [number, number][] = [
  [17.2, 6.5],
  [31.2, 5.6],
  [39.4, 4.75],
  [46.6, 4.75],
  [53.6, 4.75],
  [66.4, 4.5],
  [77.6, 4.35],
]
/** Loose shrubs: place, width and height. */
export const shrubs: [number, number, number, number][] = [
  [2.9, 5.3, 1.7, 1.5],
  [4.6, 5.4, 1.6, 1.35],
  [2.7, 7.1, 1.9, 1.9],
  [4.6, 7.2, 1.7, 1.7],
  [10.3, 5, 1.2, 0.95],
  [10.2, 6.4, 1.1, 0.95],
  [10.2, 7.9, 1.3, 1.15],
  [15.8, 7.5, 1.5, 1.1],
  [30.6, 7, 1.7, 1.6],
  [32.4, 6.9, 1.6, 1.5],
]

const post = ([t, o]: [number, number], id: string, size: number, height: number) =>
  solidPost(id, beside(t, o), size, height, Math.atan2(0.88, 0.47))

export const beaufortSolids: Solid[] = [
  ...piers.map((p, i) => post(p, 'beaufort-pier-' + i, pergola.pier, pergola.height)),
  ...hedges.map(({ t, u, o, height, depth }, i) =>
    solidQuad('beaufort-hedge-' + i, plot(t, u, o - depth / 2, o + depth / 2), height)
  ),
  ...rails.map(({ t, u, o }, i) => solidQuad('beaufort-rail-' + i, plot(t, u, o - 0.05, o + 0.05), railHeight)),
  ...ranges.map(({ t, u, near, far }, i) =>
    solidQuad('beaufort-range-' + i, plot(t, u, near, far), rangeHeight)
  ),
  ...limes.map((p, i) => post(p, 'beaufort-lime-' + i, 0.3, 3)),
  ...shrubs.map(([t, o, w, h], i) => post([t, o], 'beaufort-shrub-' + i, w * 0.7, h)),
]

/** Brick shafts that stand in front of the mapped outline: wall ends, middle from the left end, width. */
export const shaft = { out: 0.24, first: [2.82, 0.75], second: [4.93, 0.36] } as const
for (const [id, a, b] of [
  ['w172407008', [22, -737.6], [24.1, -743.2]],
  ['w172407007', [29.7, -752.7], [33.6, -762.6]],
  ['w172407011', [41.3, -781.9], [45, -790.7]],
] as [string, Vec2, Vec2][]) {
  const at = frameOf(a, b),
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  for (const [i, [x, wide]] of [shaft.first, shaft.second].entries())
    beaufortSolids.push(solidBox(`beaufort-shaft-${id}-${i}`, at, x - w / 2, shaft.out / 2, wide, shaft.out, 3))
}
