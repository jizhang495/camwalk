import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// The western and southern units of the Beehive Centre, off Coldham's Lane: three long sheds of one
// design with their fronts on the car park. S runs along a front from its south end and D into the building, in
// metres. This file holds no drawing code, because the route planner loads it.
export type Row = { origin: Vec2; yaw: number; long: number; deep: number; level: number }
const row = ([x, z]: Vec2, [u, v]: Vec2, deep: number, level: number): Row => ({
  origin: [x, z],
  yaw: Math.atan2(z - v, u - x),
  long: Math.hypot(u - x, v - z),
  deep,
  level,
})
/** Everlast Gyms to Dreams. The level is that of the pavement before the doors. */
export const south = row([1765.8, -46.1], [1736.4, -127.9], 44.7, 6.62)
/** Tapi Carpets, with a lower roof of its own. */
export const middle = row([1736.4, -127.9], [1731.1, -142.8], 32.85, 6.68)
/** Hobbycraft and Pets at Home. */
export const north = row([1725.4, -158], [1709.7, -202], 44.8, 6.73)
/** B&M, Go Outdoors and Next Home, from the east end to the corner beside Gymfinity Kids. */
export const east = row([1845, -100.5], [1757.4, -69.4], 44.6, 6.36)

export type Shop = {
  id: string
  row: Row
  /** Party walls or ends on the map. */
  walls: Vec2
  /** Width of one bay of the front, and the brick piers that this unit draws. */
  bay: number
  piers: Vec2
  /** The two piers behind the white columns of the name board, and how wide the board is. */
  board?: { piers: Vec2; wide: number }
}
const bayA = south.long / 15,
  bayT = middle.long / 3,
  bayB = north.long / 7,
  bayC = east.long / 16
/** The next building, which stands against the front of the first unit, ends here. */
export const corner = 24.75
/** Next Home is free on its west side behind this depth, where the end of the first unit stops. */
export const nook = 24.8
/** Behind that depth its roof runs on by this much, to the wall which the survey and the map show. */
export const wing = 2.6
export const shops = {
  gym: { id: 'w48470738', row: south, walls: [0, 26.25], bay: bayA, piers: [0, 0] },
  kids: {
    id: 'w48425607',
    row: south,
    walls: [26.25, 45.39],
    bay: bayA,
    piers: [5, 8],
    board: { piers: [5, 7], wide: 13.5 },
  },
  carpets: {
    id: 'w48425609',
    row: south,
    walls: [45.39, 68.01],
    bay: bayA,
    piers: [8, 12],
    board: { piers: [10, 11], wide: 9.2 },
  },
  dreams: {
    id: 'w48425608',
    row: south,
    walls: [68.01, south.long],
    bay: bayA,
    piers: [12, 15],
    board: { piers: [13, 14], wide: 9.2 },
  },
  tapi: {
    id: 'w615942514',
    row: middle,
    walls: [0, middle.long],
    bay: bayT,
    piers: [0, 3],
    board: { piers: [1, 2], wide: 9 },
  },
  craft: {
    id: 'w136660829',
    row: north,
    walls: [0, 23.34],
    bay: bayB,
    piers: [0, 3],
    board: { piers: [1, 2], wide: 9.2 },
  },
  pets: {
    id: 'w194617269',
    row: north,
    walls: [23.34, north.long],
    bay: bayB,
    piers: [3, 7],
    board: { piers: [5, 6], wide: 9.2 },
  },
  // B&M has no outline on this map. It is drawn with Go Outdoors, whose site is next to it.
  bm: {
    id: 'w48425606',
    row: east,
    walls: [0, 43.37],
    bay: bayC,
    piers: [0, 8],
    board: { piers: [5, 6], wide: 9.2 },
  },
  outdoors: {
    id: 'w48425606',
    row: east,
    walls: [43.37, 69.71],
    bay: bayC,
    piers: [8, 12],
    board: { piers: [9, 10], wide: 9.2 },
  },
  home: {
    id: 'w48425610',
    row: east,
    walls: [69.71, east.long],
    bay: bayC,
    piers: [12, 16],
    board: { piers: [13, 14], wide: 9.2 },
  },
} satisfies Record<string, Shop>

export const pierWide = 0.62
/** Middle of a pier. At an open end it stands inside the corner. Dreams and Tapi share the one between them. */
export const pierAt = ({ row, bay }: Shop, i: number) =>
  Math.min(
    row === south ? Infinity : row.long - pierWide / 2,
    Math.max(row === middle ? 0 : pierWide / 2, i * bay)
  )
/** White columns stand in front of their piers, close to the kerb. */
export const columnOut = 2.35,
  columnWide = 0.38
export const kerb = 2.95,
  bollardOut = 2.7
/** Steel bollards between the columns, two to a bay. None stands before a door. */
export function bollards(shop: Shop) {
  const [from, to] = shop.piers
  // Next Home meets the next shop in the corner.
  return Array.from({ length: (to - from) * 2 }, (_, i) => (from + 0.25 + i / 2) * shop.bay).filter(
    (s) => shop.row !== east || s < east.long - 4
  )
}
export const columns = (shop: Shop) => shop.board?.piers.map((i) => pierAt(shop, i)) ?? []
export const frame = ({ origin, yaw }: Row): Frame => frameAt(origin, yaw)

/**
 * The screen of brown boards across the service yard between Tapi and Hobbycraft, in the frame of
 * Tapi from its north corner. Its gates stand open here, because the mapped way runs through them.
 */
export const screen = {
  ends: [middle.long + 0.02, middle.long + 16.15] as Vec2,
  gate: [middle.long + 4.4, middle.long + 10.4] as Vec2,
  back: 0.35,
  high: 3.3,
  boards: 2.45,
  thick: 0.16,
}

const list: Shop[] = Object.values(shops)
export const beehiveSolids: Solid[] = [
  solidBox('beehive-bm', frame(east), 43.37 / 2, -east.deep / 2, 43.37, east.deep, 9),
  ...list.flatMap((shop) => {
    const at = frame(shop.row)
    return [
      ...columns(shop).map((s, i) =>
        solidPost(`${shop.id}-column-${shop.walls[0] ? '' : 'a'}${i}`, at(s, columnOut), columnWide, 5, shop.row.yaw)
      ),
      ...bollards(shop).map((s, i) =>
        solidPost(`${shop.id}-bollard-${shop.walls[0] ? '' : 'a'}${i}`, at(s, bollardOut), 0.14, 1, shop.row.yaw)
      ),
    ]
  }),
  ...[
    [screen.ends[0], screen.gate[0]],
    [screen.gate[1], screen.ends[1]],
  ].flatMap(([a, b], i) => {
    const at = frame(middle)
    return solidLine(
      `beehive-screen-${i}`,
      [at(a, -screen.back), at(b, -screen.back)],
      screen.thick,
      screen.high
    )
  }),
  ...screen.gate.map((s, i) =>
    solidBox(`beehive-gate-${i}`, frame(middle), s, -screen.back - 1.5, 0.1, 2.9, screen.high - 0.8)
  ),
]
