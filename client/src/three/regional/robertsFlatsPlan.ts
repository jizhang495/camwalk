import type { Vec2 } from '../../geo'

// Plan of the two blocks of council flats beside East Road, in metres from the left end of the mapped
// window front. The survey gives the depths. Walkers stop at the drawn walls, so the recesses below
// the access deck and the corner below the landing stay open.
export type Range = {
  /** Left end wall seen from the side of the windows, width of one flat and how many. */
  start: number
  unit: number
  flats: number
  /** Window wall, wall of the recesses and front of the bays, as positive depths. */
  front: number
  recess: number
  bay: number
}
export const fazeley: Range = { start: 2.9, unit: 4.62, flats: 8, front: 1.25, recess: 8.7, bay: 10.6 }
export const amblecote: Range = { start: 0.15, unit: 4.7, flats: 6, front: 0, recess: 6.75, bay: 8.35 }
/** Half the width of a brick bay. */
export const half = 1.65

const frame =
  ([x0, z0]: Vec2, yaw: number) =>
  (x: number, z: number): Vec2 => [
    x0 + x * Math.cos(yaw) + z * Math.sin(yaw),
    z0 - x * Math.sin(yaw) + z * Math.cos(yaw),
  ]
/** Local metres of each block on the map. Both origins are corners of the mapped outlines. */
export const atFazeley = frame([1180.9, -154.5], Math.atan2(7.3, 39.2)),
  atAmblecote = frame([1172.4, -156.1], Math.atan2(-31.1, 5.8))

/** Wall with the bays, from the right end to the left. */
const deck = (b: Range): Vec2[] => {
  const bays = Array.from({ length: b.flats / 2 }, (_, i) => b.start + (2 * i + 1) * b.unit).reverse()
  return bays.flatMap((x): Vec2[] => [
    [x + half, -b.recess],
    [x + half, -b.bay],
    [x - half, -b.bay],
    [x - half, -b.recess],
  ])
}
const end = (b: Range) => b.start + b.unit * b.flats

export const flatsRings: [id: string, ring: Vec2[]][] = [
  [
    'w3987107',
    (
      [
        [fazeley.start, -0.1],
        [end(fazeley), -0.1],
        [end(fazeley), -fazeley.recess],
        ...deck(fazeley),
        [fazeley.start, -fazeley.recess],
        // The store below the landing and the flight beside it.
        [fazeley.start, -10.2],
        [-0.5, -10.2],
        [-0.5, -10.6],
        [-2.05, -10.6],
        [-2.05, -4.3],
        [-0.48, -4.3],
        [-0.48, -3.4],
        [fazeley.start, -3.4],
      ] as Vec2[]
    ).map(([x, z]) => atFazeley(x, z)),
  ],
  [
    'w106102734',
    (
      [
        [amblecote.start, 0],
        [31.5, 0],
        [31.5, -8.2],
        [end(amblecote), -8.2],
        [end(amblecote), -amblecote.recess],
        ...deck(amblecote),
        [amblecote.start, -amblecote.recess],
      ] as Vec2[]
    ).map(([x, z]) => atAmblecote(x, z)),
  ],
]
/** Paving below the decks, from the walls to the paths. */
export const underDecks: Vec2[][] = [
  [atFazeley(-1.95, -8.6), atFazeley(end(fazeley), -8.6), atFazeley(end(fazeley), -12), atFazeley(-1.95, -12)],
  [atAmblecote(0.2, -6.7), atAmblecote(31.4, -6.7), atAmblecote(31.4, -9.8), atAmblecote(0.2, -9.8)],
  [atFazeley(-1.95, 0), atFazeley(3, 0), atFazeley(3, -4.4), atFazeley(-1.95, -4.4)],
]
