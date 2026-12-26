import type { Vec2 } from '../../geo'
import { bayRing, frameAt, solidLine, type Frame, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for 1 to 16 Melbourne Place. The row is
// drawn as one straight front from No. 16 beside the footpath to No. 1 near Parkside: metres
// run south along it, then out towards the path. This file holds no drawing code.
//
// Eaves, ridges, party lines and stacks follow the 2022 height survey, taken from the level of
// the path. The map leaves the north end 11 m short and squeezes 11 to 16. The survey also shows
// the gardens up to 1.8 m below the path, which the level ground of this map cannot follow.
export const rowFrom: Vec2 = [812.5, -76.7]
const end: Vec2 = [775, 0.4]
export const rowLong = Math.hypot(end[0] - rowFrom[0], end[1] - rowFrom[1])
export const rowYaw = Math.atan2(rowFrom[1] - end[1], end[0] - rowFrom[0])
export const rowAt: Frame = frameAt(rowFrom, rowYaw)
/** Height of the path, which all levels below start from. */
export const pathLevel = 6.3

export type Door = {
  at: number
  tint: string
  /** Round-arched unless square. */
  square?: boolean
  fan?: boolean
  surround?: boolean
  lamp?: boolean
}
export type RowHouse = {
  no: number
  l: number
  r: number
  wall: 'gault' | 'dark' | 'white' | 'white2'
  door: Door
  /** Window over the door, then the wide side of the house. */
  upper: number[]
  lower: number[]
  wide?: number
  bay?: boolean
  cellar?: number
}
const step = 5.17
const common = (no: number, l: number, r: number, tint: string, more: Partial<RowHouse> = {}): RowHouse => ({
  no,
  l,
  r,
  wall: 'gault',
  door: { at: 1.12, tint },
  upper: [1.12, r - l - 1.35],
  lower: [r - l - 1.35],
  ...more,
})
const south = (no: number, tint: string, more: Partial<RowHouse> = {}) =>
  common(no, 49.55 + (7 - no) * step, 49.55 + (8 - no) * step, tint, more)
const [green, black, blue, grey] = ['enamel:#2f4a3d', 'enamel:#24272a', 'enamel:#26417a', 'enamel:#7f8f8c']

/** From the north end. Paint is seen at 2, 3, 7, 9 and 10. The other doors are estimates. */
export const houses: RowHouse[] = [
  common(16, 0.15, 7.3, green, {
    wall: 'white',
    door: { at: 3.6, tint: green },
    upper: [1.25, 3.6, 5.95],
    lower: [1.25, 5.95],
  }),
  common(15, 7.3, 11.75, black, { wall: 'white' }),
  common(14, 11.75, 16.2, blue),
  common(13, 16.2, 20.65, grey),
  common(12, 20.65, 25.1, green),
  common(11, 25.1, 29.55, black),
  common(10, 29.55, 40.45, 'enamel:#e2c22f', {
    door: { at: 5.45, tint: 'enamel:#e2c22f', fan: true, surround: true },
    upper: [1.9, 5.45, 9],
    lower: [1.9, 9],
  }),
  common(9, 40.45, 45, 'enamel:#8fb7cf', {
    wall: 'dark',
    door: { at: 1.12, tint: 'enamel:#8fb7cf', square: true, surround: true, lamp: true },
    upper: [2.3],
    lower: [3.2],
    wide: 1.4,
    cellar: 3.2,
  }),
  common(8, 45, 49.55, black, {
    wall: 'dark',
    door: { at: 1.12, tint: black, square: true, surround: true },
    upper: [2.3],
    lower: [3.2],
    wide: 1.4,
    cellar: 3.2,
  }),
  south(7, 'enamel:#c0282b', { door: { at: 1.12, tint: 'enamel:#c0282b', square: true, lamp: true } }),
  south(6, black, { bay: true, upper: [1.12], lower: [] }),
  south(5, green),
  south(4, blue),
  south(3, 'enamel:#2f9a93', { wall: 'white' }),
  south(2, blue, { wall: 'white', door: { at: 1.12, tint: blue, fan: true }, wide: 1.3, cellar: 3.8 }),
  south(1, grey, { wall: 'white' }),
]

/** Thin handrails stand on both sides of the steps where a house has a sunk area. */
export const handrail = { half: 0.6, out: 1.08 }
export const melbourneSolids: Solid[] = houses
  .filter((h) => h.cellar)
  .flatMap(({ no, l, door }) =>
    [-1, 1].flatMap((s) => {
      const u = l + door.at + s * handrail.half
      return solidLine(`melbourne-${no}-${s}`, [rowAt(u, 0.05), rowAt(u, handrail.out)], 0.08, 1.15)
    })
  )

/** Sites of the map with the part of the row that each one draws. */
export const rowSites: Record<string, [from: number, to: number]> = {
  w732942946: [0.15, 16.2],
  w732942945: [16.2, 29.55],
  w171465028: [29.55, 40.45],
  w171465025: [40.45, 49.55],
  w171465037: [49.55, rowLong],
}
/** Canted bay of No. 6 from the ground to the eaves, at the window side. */
export const bay = { at: 3.75, half: 1.3, front: 0.82, out: 0.8 }
/** Rear rooms: along the row, then how far back they reach, and their height. */
export const rearRooms: [l: number, r: number, back: number, eaves: number][] = [
  [0.15, 5, 9.2, 3.5],
  [7.3, 11.2, 9.4, 4.8],
  [12.6, 15.4, 9, 4.4],
  [17, 20.2, 9, 3.6],
  [22.4, 27.9, 9.4, 4.9],
  [33.4, 35.6, 9.4, 3.2],
  [40.5, 43.6, 10.5, 3.2],
  [47.2, 49.5, 12.6, 4.6],
  [51.8, 54.7, 7.8, 3.6],
  [55.6, 57.6, 8.6, 4.2],
  [60, 62.8, 10.9, 4.2],
  [66.5, 70.2, 10.9, 4],
  [73.4, 80.4, 13.2, 3.8],
  [81.2, 85.6, 8.9, 4.4],
]
/** Depth of the main roof along each part. */
export const mainDepth = (s: number) => (s < 7.3 ? 5 : s < 29.55 ? 6.6 : s < 40.45 ? 8 : s < 49.55 ? 6.8 : 6.6)

const ring = (from: number, to: number): Vec2[] => {
  const front: Vec2[] = [
    [from, 0],
    ...(from === 49.55
      ? bayRing(49.55 + step + bay.at, { half: bay.half, front: bay.front, out: -bay.out })
      : []),
    [to, 0],
  ]
  const back: Vec2[] = []
  let s = to
  const depthAt = (u: number) =>
    Math.max(mainDepth(u), ...rearRooms.filter(([l, r]) => u > l && u < r).map(([, , b]) => b))
  const stops = [
    ...new Set([from, to, 7.3, ...rearRooms.flatMap(([l, r]) => [l, r])].filter((u) => u >= from && u <= to)),
  ].sort((a, b) => b - a)
  for (let i = 1; i < stops.length; i++) {
    const deep = depthAt((stops[i] + stops[i - 1]) / 2)
    back.push([s, -deep], [stops[i], -deep])
    s = stops[i]
  }
  // Drop points that repeat along a level stretch.
  return [...front, ...back].filter(
    (p, i, all) => i === 0 || Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) > 0.02
  )
}
export const melbourneRings: [string, Vec2[]][] = Object.entries(rowSites).map(([id, [a, b]]) => [
  id,
  ring(a, b).map(([u, v]) => rowAt(u, v)),
])
