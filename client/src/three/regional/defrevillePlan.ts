import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plots of the corner villas on De Freville Avenue. Each plan starts at the left
// end of the front on the avenue, seen from the road: u runs along it and v into
// the plot, in metres. Garden walls keep 7.5 m from the axis of the avenue and
// about 6 m from those of the side streets, measured in the survey of 2022 and
// given as fifty feet between the walls in the conservation area appraisal.
// This file holds no drawing code, because the route planner loads it.

/** Map ID and the edge of the outline which faces the avenue. */
const fronts = {
  corner: ['w161576950', 6],
  allendale: ['w161576961', 4],
  georges: ['w161576969', 4],
  pair: ['w161580414', 0],
  mervyn: ['w161576943', 2],
  kingsford: ['w161576986', 10],
  briarcroft: ['w161580450', 0],
} as const
export type Villa = keyof typeof fronts

/** Position on the map and turn of the front of a plot. */
export function place(villa: Villa) {
  const [id, edge] = fronts[villa]
  const { points } = region.buildings.find((b) => b.id === id)!
  const [x, z] = points[edge],
    [s, t] = points[(edge + 1) % points.length]
  return { id, x, z, yaw: Math.atan2(z - t, s - x) }
}
export function onMap(villa: Villa) {
  const { x, z, yaw } = place(villa)
  const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  return (u: number, v: number): Vec2 => [x + u * c - v * s, z - u * s - v * c]
}

export type Boundary = {
  kind: 'hedge' | 'wall' | 'fence' | 'boards'
  line: Vec2[]
  high: number
  deep: number
}
type Plot = {
  boundaries: Boundary[]
  /** Parts of the house outside the outline on the map. */
  wings: { ring: [Vec2, Vec2, Vec2, Vec2]; high: number }[]
  /** Single posts and stems: place, size and height. */
  posts: [Vec2, number, number][]
}
const hedge = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'hedge', line, high, deep: 0.62 })
const wall = (high: number, ...line: Vec2[]): Boundary => ({ kind: 'wall', line, high, deep: 0.24 })
/** Close-boarded, over head height. */
const fence = (...line: Vec2[]): Boundary => ({ kind: 'fence', line, high: 1.8, deep: 0.1 })
/** The low brown boards round No. 56. */
const boards = (...line: Vec2[]): Boundary => ({ kind: 'boards', line, high: 0.92, deep: 0.1 })
const box = (u0: number, u1: number, v0: number, v1: number): [Vec2, Vec2, Vec2, Vec2] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

export const plots: Record<Villa, Plot> = {
  corner: {
    boundaries: [
      hedge(1.6, [21.7, -4.55], [17.2, -4.55]),
      hedge(1.6, [15.3, -4.55], [6.7, -4.55]),
      hedge(1.6, [5.5, -4.55], [-2.5, -4.55], [-3.4, -3.65], [-3.4, 4.2]),
      // The low wall with its red coping runs in front of the hedge.
      wall(0.36, [15.2, -5.05], [6.8, -5.05]),
      wall(0.36, [5.4, -5.05], [-2.7, -5.05], [-3.9, -3.85], [-3.9, 4.2]),
      wall(0.55, [-3.5, 5.5], [-3.5, 12]),
      fence([-3.5, 12.1], [-3.5, 23.4]),
    ],
    wings: [],
    posts: [],
  },
  allendale: {
    boundaries: [wall(0.62, [0.5, -4], [12.1, -4], [13, -3.1], [13, 4.4]), fence([13, 5.4], [12.95, 14.4])],
    wings: [{ ring: box(3.9, 8.7, 9.35, 14.2), high: 6 }],
    posts: [[[13.25, 4.9], 0.75, 1.3]],
  },
  georges: {
    boundaries: [boards([2.1, -5], [12.6, -5], [13.5, -4.1], [13.5, 13.4])],
    wings: [{ ring: box(1.4, 9.7, 8.55, 13), high: 5.4 }],
    posts: [],
  },
  pair: {
    boundaries: [
      wall(0.6, [-1, -5.9], [3.95, -5.9]),
      wall(0.6, [5.05, -5.9], [6.35, -5.9]),
      wall(0.6, [7.45, -5.9], [12.3, -5.9]),
    ],
    wings: [],
    posts: [],
  },
  mervyn: {
    boundaries: [
      hedge(1.7, [8.4, -5.6], [5.9, -5.6]),
      hedge(1.7, [4.7, -5.6], [-1.5, -5.6], [-2.4, -4.7], [-2.5, 5.6]),
      wall(0.6, [-2.55, 6.9], [-2.75, 11]),
      fence([-2.75, 11.1], [-2.95, 17.4]),
    ],
    wings: [],
    posts: [],
  },
  kingsford: {
    boundaries: [hedge(1.5, [-6.3, -5.5], [2.9, -5.5]), hedge(1.5, [7.1, -5.5], [22.4, -5.5])],
    wings: [],
    // The deodar first, then the gate piers.
    posts: [
      [[11.42, -0.68], 0.8, 3],
      [[3.42, -5.5], 0.42, 1.5],
      [[6.58, -5.5], 0.42, 1.5],
    ],
  },
  briarcroft: {
    boundaries: [hedge(1.25, [-6.7, -4.1], [11.6, -4.1])],
    wings: [{ ring: box(-17.2, -10.8, 3.2, 9.8), high: 2.8 }],
    posts: [
      [[-6.95, -4.1], 0.3, 1.5],
      [[-11.4, -4.1], 0.3, 1.5],
      [[-5.9, -2.7], 0.5, 3],
      [[-1.8, -2.3], 0.3, 3],
    ],
  },
}

/** Trees in the front gardens: plan point, height, clear stem, spread and girth. */
export const gardenTrees = {
  briarcroft: [
    // The bare lime and the birch of the agent's photographs. Heights are estimates.
    {
      at: [-5.9, -2.7] as Vec2,
      h: 14.5,
      clear: 2.9,
      r: 4.6,
      girth: 0.25,
      tints: ['#7f9c5c', '#6f8c4f', '#90ab68'],
      bark: '#6b6052',
      limbs: 18,
      sprays: 62,
      size: 0.8,
    },
    {
      at: [-1.8, -2.3] as Vec2,
      h: 9.5,
      clear: 3,
      r: 1.8,
      girth: 0.11,
      tints: ['#a3b56c', '#8fa45c', '#b5c27c'],
      bark: '#dad8cf',
      limbs: 12,
      sprays: 26,
      size: 0.45,
      weep: 0.5,
    },
  ],
}

export const defrevilleSolids: Solid[] = (Object.keys(plots) as Villa[]).flatMap((villa) => {
  const at = onMap(villa),
    { boundaries, wings, posts } = plots[villa]
  const id = 'defreville-' + villa
  return [
    ...boundaries.flatMap(({ kind, line, high, deep }, i) =>
      solidLine(
        `${id}-${kind}-${i}`,
        line.map(([u, v]) => at(u, v)),
        deep,
        high
      )
    ),
    ...wings.map(({ ring, high }, i) =>
      solidQuad(`${id}-wing-${i}`, ring.map(([u, v]) => at(u, v)) as typeof ring, high)
    ),
    ...posts.map(([[u, v], size, high], i) =>
      solidPost(`${id}-post-${i}`, at(u, v), size, high, place(villa).yaw)
    ),
  ]
})
