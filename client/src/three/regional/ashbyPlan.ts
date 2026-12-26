import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidBox, solidLine, solidPost, type Solid } from './solidSpans'
import { wallRing, wallsOf, type Wall } from './wallRing'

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

// The arcade on three sides of the west half, in the same metres. The rooms stand 2.35 m
// behind its posts, and a covered way leads round them to the stair and the yard.
export const arcade = {
  /** Ends of the long front, length of the short sides, spacing and width of the posts. */
  half: 11.7,
  short: 6.92,
  pitch: 3.29,
  post: 0.3,
  /** Underside of the storey above. */
  ceiling: 2.81,
}
/** Middles of the posts along a side of the given length. */
export function arcadePosts(w: number) {
  const bays = Math.round(w / arcade.pitch),
    wide = (w - 0.34) / bays
  return Array.from({ length: bays + 1 }, (_, i) => (i - bays / 2) * wide)
}
/** Posts below the stair rooms. */
export const stairPosts: Vec2[] = [
  [6.7, -13.05],
  [6.65, 12.95],
  [9.85, 12.95],
]
/** Foot of the steps up to the library door, half their width, and the rails beside them. */
export const forbesSteps = { foot: 2.05, half: 1.34, rail: 1.25, start: 0.5 }
/** First flight of the open stair in the north yard: middle, width and both ends. */
export const openFlight = { x: 7.25, w: 1.15, from: -13.44, to: -15.6 }
/** Canted walls from the octagon to the ends of the ranges: the north one and the south one. */
export const linkWalls: [Vec2, Vec2][] = [
  [
    [14.3, -9.5],
    [10.3, -13.45],
  ],
  [
    [10.35, 13.25],
    [14.3, 9.5],
  ],
]

/** The library as walkers meet it: the rooms behind the arcade, the canted walls and the octagon. */
export const forbesRing: Vec2[] = (() => {
  const { foot, half } = forbesSteps,
    [north, south] = linkWalls,
    [, n] = north,
    [s] = south
  const west: Vec2[] = [
    [10.1, n[1]],
    [10.1, -9.3],
    [3.27, -9.3],
    [2.35, -8.2],
    [2.35, -half],
    [foot, -half],
    [foot, half],
    [2.35, half],
    [2.35, 8.2],
    [3.27, 9.3],
    [10.1, 9.3],
    [10.1, s[1]],
    s,
  ]
  const walls: Wall[] = [
    ...wallsOf(west, 0.02).slice(0, -1),
    [...south, 0.06],
    [[14.1, 9.32], [15.3, 9.32], 0.04],
    ...wallsOf([[octagon[0][0], 9.3], ...octagon, [octagon[0][0], -9.3]], 0.05).slice(0, -1),
    [[15.3, -9.32], [14.1, -9.32], 0.04],
    [...north, 0.06],
    [n, west[0], 0.02],
  ]
  return wallRing(walls).map((p) => onForbes(...p))
})()
/** The storey over the arcade and the stair rooms, in the same metres. */
const { half, short } = arcade
export const forbesRoofs: Vec2[][] = [
  [
    [0, -half],
    [2.35, -half],
    [2.35, half],
    [0, half],
  ],
  [
    [2.35, -half],
    [short, -half],
    [short, -9.3],
    [2.35, -9.3],
  ],
  [
    [2.35, 9.3],
    [short, 9.3],
    [short, half],
    [2.35, half],
  ],
  [
    [6.5, -13.3],
    [10.1, -13.3],
    [10.1, -9.3],
    [6.5, -9.3],
  ],
  [
    [6.5, 9.3],
    [10.1, 9.3],
    [10.1, 13.1],
    [6.5, 13.1],
  ],
].map((ring) => ring.map(([x, z]) => onForbes(x, z)))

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
  // Posts of the arcade, then the rails beside the steps and the first flight of the open stair.
  ...[
    ...arcadePosts(2 * half).map((z): Vec2 => [arcade.post / 2, z]),
    ...[-1, 1].flatMap((s) =>
      arcadePosts(short)
        .slice(1)
        .map((x): Vec2 => [short / 2 + x, s * (half - arcade.post / 2)])
    ),
    ...stairPosts,
  ].map(([x, z], i) => solidPost('ashby-post-' + i, onForbes(x, z), 0.34, 4.4, forbesTurn)),
  ...[-1, 1].flatMap((s) =>
    solidLine(
      'ashby-rail-' + s,
      [
        onForbes(forbesSteps.foot, s * forbesSteps.rail),
        onForbes(forbesSteps.start, s * forbesSteps.rail),
        onForbes(-0.55, s * (forbesSteps.rail + 0.5)),
      ],
      0.06,
      0.95
    )
  ),
  solidBox(
    'ashby-open-stair',
    onForbes,
    openFlight.x,
    (openFlight.from + openFlight.to) / 2,
    openFlight.w,
    openFlight.from - openFlight.to,
    2.1
  ),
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
