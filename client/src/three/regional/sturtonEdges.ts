import type { Vec2 } from '../../geo'

// Kerbs and parked cars along the three mapped ways of Sturton Street, for the
// plans in places/plans/. The mapped line runs off the middle between the fronts,
// so each plan gives its own kerbs. Plans hold no drawing code.

/** Distance along the way, then the kerb and the back of the pavement from the mapped line. */
export type Edge = [s: number, kerb: number, back: number][]
/** One entry sets a constant offset. Otherwise interpolate and extend the final segment. */
const offset = (part: 1 | 2) => (edge: Edge, s: number) => {
  if (edge.length === 1) return edge[0][part]
  const i = Math.max(
      1,
      edge.findIndex((p, j) => p[0] >= s || j === edge.length - 1)
    ),
    [a, b] = [edge[i - 1], edge[i]]
  return a[part] + ((b[part] - a[part]) * (s - a[0])) / (b[0] - a[0])
}
export const kerbAt = offset(1)
export const backAt = offset(2)

/** Metres along a way and to the right of it, going north, which is the east side. */
export function wayFrame(points: Vec2[]) {
  const reaches = points.slice(1).map((b, i) => Math.hypot(b[0] - points[i][0], b[1] - points[i][1]))
  return (s: number, r: number): { at: Vec2; along: Vec2 } => {
    let i = 0
    while (i < reaches.length - 1 && s > reaches[i]) s -= reaches[i++]
    const [x, z] = points[i],
      d = reaches[i],
      dx = (points[i + 1][0] - x) / d,
      dz = (points[i + 1][1] - z) / d
    return { at: [x + dx * s - dz * r, z + dz * s + dx * r], along: [dx, dz] }
  }
}
type On = ReturnType<typeof wayFrame>

/** Cars at the kerb of either side. Paint also gives a car its size. */
export const kerbCars = (
  on: On,
  edges: Record<-1 | 1, Edge>,
  cars: [side: -1 | 1, s: number, paint: number][]
) =>
  cars.map(([side, s, paint]) => {
    const { at, along } = on(s, side * (kerbAt(edges[side], s) - 1.05))
    const scale = 1 - (paint % 3) * 0.058
    return {
      centre: at,
      along,
      yaw: Math.atan2(-along[1], along[0]) - (side * Math.PI) / 2,
      paint,
      scale,
      height: paint % 2 ? 1.05 : 0.982,
    }
  })
/** The same cars as solids of a plan. */
export const carSolids = (cars: ReturnType<typeof kerbCars>) =>
  cars.map(({ centre: [x, z], along: [dx, dz], scale, height }, i) => {
    const corner = (a: number, b: number): Vec2 => [x + dx * a - dz * b, z + dz * a + dx * b]
    const [l, w] = [2.2 * scale, 0.905]
    return ['car-' + i, [corner(-l, -w), corner(l, -w), corner(l, w), corner(-l, w)], 1.42 * height] as [
      string,
      [Vec2, Vec2, Vec2, Vec2],
      number,
    ]
  })
