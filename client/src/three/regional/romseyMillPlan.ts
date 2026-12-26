import type { Vec2 } from '../../geo'
import { solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Romsey Mill Centre on the corner of Mill Road and Hemingford Road: where its walls stand and what
// stands before them. U runs from the south-west corner of the hall along its wall on Mill Road, n into
// the plot, in metres. The map leaves out the two porches and joins the rest to one outline.
// This file holds no drawing code, because the route planner loads it.
export const millId = 'w132852503'
export const origin: Vec2 = [2109.6, 750],
  along: Vec2 = [2126.9, 756.4]
const size = Math.hypot(along[0] - origin[0], along[1] - origin[1]),
  [c, s] = [(along[0] - origin[0]) / size, (along[1] - origin[1]) / size]
export const millAt = (u: number, n: number): Vec2 => [
  origin[0] + c * u + s * n,
  origin[1] + s * u - c * n,
]

/** Hall of 1906. Heights are those of the wall line and of the ridge. */
export const hall = { u: [0, 18.3] as Vec2, n: [0, 14.3] as Vec2, eaves: 6.05, ridge: 11.1 }
/** Its cross gable on Mill Road, `front` before the long wall. */
export const cross = { u: [2.34, 9.4] as Vec2, front: 2.9, eaves: 6.05, ridge: 9.05 }
/** Chapel of 1891 with its walled-up porch, and the lower rooms behind it. */
export const chapel = {
  u: [0.4, 13.3] as Vec2,
  n: [23.87, 32.75] as Vec2,
  eaves: 3.9,
  ridge: 7.95,
  porch: { front: -0.6, half: 1.28, eaves: 3.05, ridge: 5.25 },
  back: 18.1,
}
/** Lobby with the timber gable. Its south pier stands before the wall of the hall. */
export const lobby = { front: -0.5, n: [13.5, 19.3] as Vec2, eaves: 2.45, ridge: 4.15, bay: 0.36, half: 0.98 }
/** Rooms over the entrance between hall and chapel, under a flat roof. */
export const link = { u: 3.4, roof: 6.2, soffit: 2.62, edge: 5.1 }

const mid = (p: Vec2) => (p[0] + p[1]) / 2
const porch = mid(chapel.n),
  bay = mid(lobby.n)
/** The walls as people meet them, in the order of the map. */
export const millRing: Vec2[] = (
  [
    [cross.u[0], 0],
    [cross.u[0], -cross.front],
    [cross.u[1], -cross.front],
    [cross.u[1], 0],
    [hall.u[1], 0],
    [hall.u[1], hall.n[1]],
    [chapel.back, chapel.n[1]],
    [chapel.u[0], chapel.n[1]],
    [chapel.u[0], porch + chapel.porch.half],
    [chapel.porch.front, porch + chapel.porch.half],
    [chapel.porch.front, porch - chapel.porch.half],
    [chapel.u[0], porch - chapel.porch.half],
    [chapel.u[0], chapel.n[0]],
    [link.u, chapel.n[0]],
    [link.u, lobby.n[1]],
    [lobby.front, lobby.n[1]],
    [lobby.front, bay + lobby.half],
    [lobby.front - lobby.bay, bay + lobby.half],
    [lobby.front - lobby.bay, bay - lobby.half],
    [lobby.front, bay - lobby.half],
    [lobby.front, lobby.n[0]],
    [0, lobby.n[0]],
    [0, 0],
  ] as Vec2[]
).map(([u, n]) => millAt(u, n))

/** Railings before the entrance. The gate between them stands open. */
export const fence = -0.8,
  rails: Vec2[][] = [
    [
      [chapel.u[0], 23.7],
      [fence, 23.7],
      [fence, 21.9],
    ],
    [
      [fence, 20.35],
      [fence, 19.45],
    ],
  ]
/** Brick wall below the south window of the chapel, and the stump beside the porch. */
export const lowWalls: { u: number; n: Vec2; high: number }[] = [
  { u: fence, n: [23.85, 26], high: 0.78 },
  { u: fence - 0.05, n: [27.05, 27.55], high: 0.72 },
]
/** Clipped hedge along the hall, [from, to] on Hemingford Road and on Mill Road. */
export const hedge = { out: 0.3, wide: 0.42, high: 0.5, west: [0.2, 9.6] as Vec2, south: [0.15, 1.55] as Vec2 }
export const planter = { u: 0.75, n: -1.35, long: 1.5, deep: 0.62, high: 0.72 }
/** Benches beside the door, [u, n] of their middles. Their backs are at the wall of the cross gable. */
export const benches: { u: number; n: number }[] = [{ u: 1.75, n: -1.9 }]
/** Cycle hoops across the pavement side of the hall. */
export const hoops: Vec2[] = [
  [-0.75, 11.2],
  [-0.75, 12.1],
]
/** Tube on timber posts before the long wall. The map leaves no room for its east half. */
export const barrier: Vec2 = [9.6, 12.3]
export const barrierOut = 1.15
export const shrubs: { u: number; n: number; wide: number; high: number }[] = [
  { u: 10.15, n: -0.52, wide: 0.95, high: 1.45 },
  { u: 11.75, n: -0.5, wide: 1.05, high: 1.95 },
]
/** Wheeled bins before the porch, with their colours in 2025. */
export const bins: { n: number; tint: string }[] = [
  { n: 30.95, tint: '#2f4a3c' },
  { n: 29.6, tint: '#4d3a86' },
  { n: 28.95, tint: '#8a2a73' },
  { n: 28.3, tint: '#8a2a73' },
]
export const binLine = -1.05

const frame = (u: number, v: number) => millAt(u, v)
export const romseyMillSolids: Solid[] = [
  ...rails.flatMap((line, i) =>
    solidLine(
      'mill-rail-' + i,
      line.map(([u, n]) => millAt(u, n)),
      0.08,
      1.2,
      1.5
    )
  ),
  ...lowWalls.map((w, i) => solidBox('mill-wall-' + i, frame, w.u, mid(w.n), 0.26, w.n[1] - w.n[0], w.high)),
  solidBox('mill-planter', frame, planter.u, planter.n, planter.long, planter.deep, planter.high),
  ...benches.map((b, i) => solidBox('mill-bench-' + i, frame, b.u, b.n, 0.6, 1.5, 0.85)),
  ...hoops.map(([u, n], i) => solidBox('mill-hoop-' + i, frame, u, n, 0.7, 0.07, 0.8)),
  ...solidLine(
    'mill-barrier',
    barrier.map((u) => millAt(u, -barrierOut)),
    0.1,
    0.55,
    1.5
  ),
  ...shrubs.flatMap((b, i) => solidShrub('mill-shrub-' + i, millAt(b.u, b.n), b.wide, b.high)),
  ...bins.map((b, i) => solidPost('mill-bin-' + i, millAt(binLine, b.n), 0.58, 1.05, Math.atan2(-s, c))),
]
