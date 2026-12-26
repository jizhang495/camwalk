import type { Vec2 } from '../../geo'

/** Plan of Hawkes House in metres: u southwards along the west front, v eastwards into the plot. */
export const hawkes = {
  /** Width and length of the long wing, and its wall heights on the north and south side. */
  G: 4.45,
  far: 19.7,
  low: 2.75,
  high: 4.5,
  /** The entrance stands this far behind the gable, between the wing and `entry`. */
  back: 3.6,
  entry: 6.15,
  /** Grey cabinet before the panel beside the door: from the wing, width and depth. */
  cabinet: { w: 0.82, deep: 0.5 },
  /** White wall in front of the yard. Its first half metre is lower. */
  wallEnd: 10.05,
  wallTop: 2.88,
  step: 0.52,
  /** Low wing with a flat roof, from the entrance to `flatBack`. */
  flatTop: 3,
  end: 9.6,
  flatBack: 8.2,
  box: { u: 6.45, v: [11.2, 13.4] as [number, number], top: 4.18 },
}

const { G, far, back, entry, cabinet, wallEnd, end, flatBack, box } = hawkes
/** Walls at ground level. The map closes the way to the door, so walkers use this line. */
const walls: Vec2[] = [
  [0, 0],
  [G, 0],
  [G, back - cabinet.deep],
  [G + cabinet.w, back - cabinet.deep],
  [G + cabinet.w, back],
  [entry, back],
  [entry, 0],
  [wallEnd, 0],
  [wallEnd, back],
  [end, back],
  [end, flatBack],
  [G, flatBack],
  [G, box.v[0]],
  [box.u, box.v[0]],
  [box.u, box.v[1]],
  [G, box.v[1]],
  [G, far],
  [0, far],
]
/** The same line on the map, from the north-west corner of the outline and the corner south of it. */
export function hawkesRing([x, z]: Vec2, [p, q]: Vec2): Vec2[] {
  const d = Math.hypot(p - x, q - z),
    [s, t] = [(p - x) / d, (q - z) / d]
  return walls.map(([u, v]) => [x + u * s + v * t, z + u * t - v * s])
}
