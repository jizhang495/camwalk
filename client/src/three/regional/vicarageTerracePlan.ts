import type { Vec2 } from '../../geo'

// Plan of 1 to 19 Vicarage Terrace for its painter, the walk and the route planner.
// The 2019 height survey shows the fronts of 1 to 7 in line with those of 9 to 19, where
// the map draws them 3 m farther into the street, and their backs 1 m short of the mapped
// line. This file holds no drawing code.

/** Corners as seen from the street: front left, front right, back right, back left. */
export type Plot = [Vec2, Vec2, Vec2, Vec2]
export type Terrace = {
  id: string
  no: number
  plot: Plot
  /** Where the home shares its porch and downpipe with the next one, seen from the street. */
  pair: 'left' | 'right'
}
/** 9 to 19, from the west. The mapped outline is right. */
export const low: Terrace[] = [
  {
    id: 'w52115601',
    no: 19,
    pair: 'left',
    plot: [
      [1451.6, -146.4],
      [1445.7, -146.4],
      [1445.6, -136.7],
      [1451.4, -136.6],
    ],
  },
  {
    id: 'w52115609',
    no: 17,
    pair: 'right',
    plot: [
      [1457.6, -146.4],
      [1451.6, -146.4],
      [1451.4, -136.6],
      [1457.6, -136.5],
    ],
  },
  {
    id: 'w52115611',
    no: 15,
    pair: 'left',
    plot: [
      [1464, -146.3],
      [1457.6, -146.4],
      [1457.6, -136.5],
      [1464.2, -136.6],
    ],
  },
  {
    id: 'w52115613',
    no: 13,
    pair: 'right',
    plot: [
      [1469.5, -146.3],
      [1464, -146.3],
      [1464.2, -136.6],
      [1469.6, -136.5],
    ],
  },
  {
    id: 'w52115615',
    no: 11,
    pair: 'left',
    plot: [
      [1475.3, -146.2],
      [1469.5, -146.3],
      [1469.6, -136.5],
      [1475.4, -136.3],
    ],
  },
  {
    id: 'w52115616',
    no: 9,
    pair: 'right',
    plot: [
      [1480.9, -146.2],
      [1475.3, -146.2],
      [1475.4, -136.3],
      [1480.9, -136.1],
    ],
  },
]
/** 1 to 7, from the west, with their mapped outlines. */
export const tall: Terrace[] = [
  {
    id: 'w52115619',
    no: 7,
    pair: 'left',
    plot: [
      [1487.2, -149.2],
      [1481, -149.2],
      [1480.9, -137.8],
      [1487.1, -137.8],
    ],
  },
  {
    id: 'w52115620',
    no: 5,
    pair: 'right',
    plot: [
      [1493.8, -149.1],
      [1487.2, -149.2],
      [1487.1, -137.8],
      [1493.9, -137.6],
    ],
  },
  {
    id: 'w52115604',
    no: 3,
    pair: 'left',
    plot: [
      [1501, -148.9],
      [1493.8, -149.1],
      [1493.9, -137.6],
      [1501.1, -137.4],
    ],
  },
  {
    id: 'w52115606',
    no: 1,
    pair: 'right',
    plot: [
      [1508.4, -148.7],
      [1501, -148.9],
      [1501.1, -137.4],
      [1508.7, -137.1],
    ],
  },
]
/** Front and rear wall of 1 to 7, in metres behind the mapped front edge. */
export const walls = { front: 3, back: 10.4 }

/** A point `x` metres along the front and `back` metres behind it, between the two sides. */
export function across([a, b, c, d]: Plot) {
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1])
  const down = (p: Vec2, q: Vec2, by: number): Vec2 => {
    const t = by / Math.hypot(q[0] - p[0], q[1] - p[1])
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  }
  return (x: number, back: number): Vec2 => {
    const [p, q] = [down(a, d, back), down(b, c, back)],
      t = x / wide
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  }
}
export const vicarageRings: [string, Vec2[]][] = tall.map(({ id, plot }) => {
  const at = across(plot),
    wide = Math.hypot(plot[1][0] - plot[0][0], plot[1][1] - plot[0][1])
  return [id, [at(0, walls.front), at(wide, walls.front), at(wide, walls.back), at(0, walls.back)]]
})
