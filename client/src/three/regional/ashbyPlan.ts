import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Setting out of the Forbes Mellon Library, the gate to the University Library
// and the walls and railings round Ashby Court, Clare College. The painters and
// the route planner both read it. The sources stand with the drawings.

/**
 * Middle of the west front of the library. Local X runs east through the building
 * and Z runs south along the front. The plans of 1987 set out the arcade 23.4 m
 * long, 0.8 m short of the mapped outline at each end.
 */
export const forbesOrigin: Vec2 = [-547.15, -121.65]
export const forbesTurn = 0.0165
export const onForbes = frameAt(forbesOrigin, forbesTurn)

/**
 * Corners of the octagon at the east end, from its west end on the south side round the
 * east front. It stands up to 0.45 m outside the mapped outline.
 */
export const octagon: Vec2[] = [
  [15.3, 10.85],
  [20.54, 10.85],
  [27, 4.47],
  [27, -4.47],
  [20.54, -10.85],
  [15.3, -10.85],
]
/** Stone seat across the middle of the east front: length, front before the wall and height. */
export const stoneSeat = { long: 4.94, out: 0.36, high: 0.755 }

/** The gate, from the north pavilion to the south one. Local Z points to the drive. */
export const gateEnds: [Vec2, Vec2] = [
  [-582.75, -125.3],
  [-582.4, -117.1],
]
export const onGate = frameOf(...gateEnds)
export const gate = {
  /** Middle, width and depth into the court of the brick piers. */
  pier: { u: 4.13, w: 0.94, v: -0.36 },
  /** Middle and width of the openwork iron posts. */
  post: { u: 1.7, w: 0.3 },
  /** Both leaves stand open into the court, almost square to the gate. */
  leaf: { w: 1.5, turn: 1.45 },
}
/** Top hinge line of a leaf and its free end, on the left (-1) or the right (1). */
export function leafLine(side: number): [number, number, number, number] {
  const { post, pier, leaf } = gate,
    u = side * (post.u - post.w / 2 - 0.02)
  return [
    u,
    pier.v - 0.05,
    u - side * leaf.w * Math.cos(leaf.turn),
    pier.v - 0.05 - leaf.w * Math.sin(leaf.turn),
  ]
}

/** Railings beside the drive, from north to south. */
export const driveRails: Record<'north' | 'south', [Vec2, Vec2]> = {
  north: [
    [-583.1, -150.0],
    [-582.85, -135.1],
  ],
  south: [
    [-582.0, -105.7],
    [-581.65, -89.4],
  ],
}
export const railHeight = 2.05

/** Brick walls that close the court beside the library, with their heights. */
export const courtWalls: { id: string; line: [Vec2, Vec2]; height: number }[] = [
  { id: 'stair-west', line: [onForbes(6.1, -13.2), [-541.55, -138.2]], height: 3 },
  { id: 'stair-east', line: [onForbes(10, -13.4), [-537.55, -138.2]], height: 3.1 },
  { id: 'south', line: [onForbes(10, 13.2), [-537.05, -104.75]], height: 3.2 },
]

/** Seats in front of the north range: map position and turn. */
export const courtSeats: [at: Vec2, yaw: number][] = [
  [[-563.4, -137.05], 0.012],
  [[-552.6, -137.2], 0.012],
  [[-566.3, -105.75], Math.PI],
]

/** Tubs beside the foot of the library steps. */
export const courtTubs = [-2.1, 2.1].map((z) => onForbes(-0.75, z))

type Quad = [Vec2, Vec2, Vec2, Vec2]
export const ashbySolids: Solid[] = [
  ...[-1, 1].flatMap((side) => {
    const { pier, post } = gate,
      [u, v, U, V] = leafLine(side)
    const name = 'ashby-gate-' + (side < 0 ? 'north' : 'south')
    return [
      solidBox(name + '-pier', onGate, side * pier.u, pier.v, pier.w, pier.w, 2.9),
      solidBox(name + '-post', onGate, side * post.u, pier.v, post.w, 0.3, 3.1),
      ...solidLine(
        name + '-screen',
        [onGate(side * (post.u + post.w / 2), pier.v), onGate(side * (pier.u - pier.w / 2), pier.v)],
        0.12,
        2.4
      ),
      ...solidLine(name + '-leaf', [onGate(u, v), onGate(U, V)], 0.12, 2.7),
    ]
  }),
  ...Object.entries(driveRails).flatMap(([end, line]) =>
    solidLine('ashby-rails-' + end, line, 0.16, railHeight)
  ),
  ...courtWalls.flatMap(({ id, line, height }) => solidLine('ashby-wall-' + id, line, 0.36, height)),
  ...courtSeats.map(([at, yaw], i) => solidBox('ashby-seat-' + i, frameAt(at, yaw), 0, 0, 1.7, 0.55, 0.8)),
  solidQuad('ashby-octagon', octagon.slice(1, 5).map((p) => onForbes(...p)) as Quad, 7),
  solidBox(
    'ashby-stone-seat',
    onForbes,
    octagon[2][0] + stoneSeat.out / 2,
    0,
    stoneSeat.out,
    stoneSeat.long,
    0.8
  ),
  ...courtTubs.map((at, i) => solidPost('ashby-tub-' + i, at, 0.54, 0.8)),
  // The iron posts at the foot of the rails up to the library door.
  ...[-1.75, 1.75].map((z, i) => solidPost('ashby-rail-foot-' + i, onForbes(-0.55, z), 0.12, 0.95)),
]
