import type { Vec2 } from '../../geo'
import type { Quad } from './yardPlan'

// Plan of the south and east ranges of Winstanley Court. Everything stands in one frame: U runs
// west along the court face of the south range from its east corner, V runs south, away from the
// lawn. The walls follow the mapped outlines to about 0.3 m. Eaves, ridges, the broad gables and
// the two stair towers come from the Environment Agency survey flown on 11 December 2019, which
// lies about 3 m east of the map here.
const [x, z]: Vec2 = [2013.9, 18.8],
  [dx, dz]: Vec2 = [-0.91905, -0.39417]
export const courtFrame = { x, z, dx, dz }
/** A place of the court frame on the map. */
export const onMap = ([u, v]: Vec2): Vec2 => [x + u * dx + v * dz, z + u * dz - v * dx]

/** South range, link to the east range, east range, four-storey range and low end. */
export const south = { deep: 11.85, end: 39.7, eaves: 7.6, ridge: 11.55, notch: 3.35 }
export const link = { from: 3.5, to: 11.95, wide: 4.15, ridge: 10.6 }
export const east = { near: -4.15, far: -14.32, north: -16.72, south: 12, ridge: 11.45 }
export const west = { near: 39.7, far: 50.7, north: -0.78, south: 12.8, eaves: 10.3, ridge: 14.2 }
export const low = { near: -4, far: -14.3, north: 12, south: 19, eaves: 5.5, ridge: 9.2 }
export const store = { far: -17.95, north: 16.6, south: 19 }

/** Something in front of a wall: the ends of the wall, its middle along it, half its width, how far it stands out. */
export type Bay = { p: Vec2; q: Vec2; at: number; half: number; out: number }
export const walls = {
  court23: [
    [0, 0],
    [17.5, 0],
  ],
  court19: [
    [17.5, 0],
    [36.6, 0],
  ],
  court17: [
    [east.near, east.north],
    [east.near, -1.5],
  ],
  south19: [
    [36.6, south.deep],
    [17.5, south.deep],
  ],
  south23: [
    [17.5, south.deep],
    [0, south.deep],
  ],
  east14: [
    [east.far, east.south],
    [east.far, -1.5],
  ],
  east17: [
    [east.far, -1.5],
    [east.far, east.north],
  ],
  west26: [
    [west.far, west.north],
    [west.far, west.south],
  ],
} satisfies Record<string, [Vec2, Vec2]>
const beside = ([p, q]: [Vec2, Vec2], at: number, half: number, out: number): Bay => ({ p, q, at, half, out })
/** Broad gables on the faces turned away from the lawn. */
export const gables = {
  south19: beside(walls.south19, 12.3, 3.4, 0.8),
  south23: beside(walls.south23, 6.1, 3.4, 0.8),
  east14: beside(walls.east14, 6.3, 3.2, 0.8),
  east17: beside(walls.east17, 7.2, 3.2, 0.8),
  west26: beside(walls.west26, 7.8, 3.05, 0.8),
}
/** Stair towers over the mapped paths to the doors. The porch stands in front of the tower. */
export const towers = {
  court19: { ...beside(walls.court19, 7.2, 1.5, 0.65), porch: 1.8 },
  court23: { ...beside(walls.court23, 11, 1.5, 0.65), porch: 1.8 },
  court17: { ...beside(walls.court17, 7.55, 1.5, 0.55), porch: 1.5 },
}
export const porchHalf = 1.32

/** Outline on the map of a part in front of a wall, from the wall outwards. */
export function footprint({ p, q, at }: Bay, half: number, out: number): Quad {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]),
    a: Vec2 = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
  const point = (along: number, off: number): Vec2 =>
    onMap([p[0] + a[0] * along + a[1] * off, p[1] + a[1] * along - a[0] * off])
  return [point(at - half, 0), point(at - half, out), point(at + half, out), point(at + half, 0)]
}
/** Ends of the south walls, which the map draws 0.3 to 0.5 m farther in. */
const proud: [string, Quad, number][] = (
  [
    ['wall-south', 26, west.near + 0.05, south.deep],
    ['wall-west', west.near, west.near + 0.8, west.south],
  ] satisfies [string, number, number, number][]
).map(([id, from, to, face]) => [
  id,
  [onMap([from, south.deep - 0.7]), onMap([to, south.deep - 0.7]), onMap([to, face]), onMap([from, face])],
  7,
])
/** Everything that stands outside the mapped outlines. */
export const winstanleySolids: [string, Quad, number][] = [
  ...proud,
  ...Object.entries(gables).map(([id, g]): [string, Quad, number] => ['gable-' + id, footprint(g, g.half, g.out), 7]),
  ...Object.entries(towers).flatMap(([id, t]): [string, Quad, number][] => [
    ['tower-' + id, footprint(t, t.half, t.out), 7],
    ['porch-' + id, footprint(t, porchHalf, t.porch), 3],
  ]),
]
