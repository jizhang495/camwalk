import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'
import { bayRing, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for Warkworth House, 43 Warkworth Street, the
// houses of the Old Maltings and the steps of both terraces. This file holds no drawing code,
// because the planner loads it first. In every frame S runs along a wall from its left end as
// seen from the street, and D in behind it. Fronts, eaves and ridges follow the 2022 height
// survey, which shows the south side of the street about 3 m behind the mapped outlines.
export const northId = 'w171285869',
  southId = 'w171285871',
  guestId = 'w165371399',
  cottageId = 'w172006481',
  maltingId = 'w171421238'
const corners = new Map<string, Vec2[]>()
function points(id: string) {
  let p = corners.get(id)
  if (!p) corners.set(id, (p = region.buildings.find((f) => f.id === id)!.points))
  return p
}
const frame = (id: string, edge: number) => {
  const p = points(id)
  return axes(p[edge], p[(edge + 1) % p.length])
}
export const north = frame(northId, 3),
  south = frame(southId, 1)

/** Both terraces: how far the wall stands behind the outline, and the doors as in the street file. */
export const rows = [
  { id: northId, f: north, wall: 1.2, doors: 'R'.repeat(20) + 'L', high: 10.7 },
  { id: southId, f: south, wall: 2.8, doors: 'R'.repeat(8) + 'L', high: 10.8 },
]
export const stairs = { floor: 1.25, count: 7, going: 0.27, side: 0.84, thick: 0.16, out: 2.05 }
/** Every home of both terraces: its left end, width, the middle of its door and of its bay. */
export const terraceHomes = rows.flatMap((row) =>
  [...row.doors].map((side, i) => {
    const w = row.f.w / row.doors.length,
      l = i * w
    return side === 'R'
      ? { row, i, l, w, door: l + w - 1.4, bay: l + 0.23 * w }
      : { row, i, l, w, door: l + 1.4, bay: l + 0.77 * w }
  })
)
/** The rendered walls beside each flight of steps. */
export const stepWalls = terraceHomes.flatMap(({ row: { id, f, wall }, i, door }) =>
  [-1, 1].map((s) => ({
    id: `${id}-${i}-${s}`,
    line: [f.map([door + s * stairs.side, wall]), f.map([door + s * stairs.side, wall - stairs.out])] as Vec2[],
  }))
)

/** Warkworth House: the older south part, the symmetrical front and the wing along Warkworth Street. */
export const guest = {
  f: frame(guestId, 0),
  front: 0.5,
  side: 1.2,
  from: 7.3,
  to: 20.9,
  deep: 9.5,
  middle: 14.1,
  bays: [10.2, 18],
  bay: { half: 1.3, front: 0.8, out: 0.75 },
  floor: 1.1,
}
export const guestWalls: Vec2[] = [
  [0, guest.side],
  [guest.from, guest.side],
  [guest.from, guest.front],
  [guest.to, guest.front],
  [20.3, 15.62],
  [12.7, 15.4],
  [13.9, 9],
  [0, 9],
]
const guestRing: Vec2[] = [
  ...guestWalls.slice(0, 3),
  ...guest.bays.flatMap((s) => bayRing(s, guest.bay).map(([u, v]): Vec2 => [u, guest.front + v])),
  ...guestWalls.slice(3),
]
/** Low wall along Warkworth Terrace and round the corner, open at the steps. */
export const guestFence: Vec2[][] = [
  [
    [0.1, -1.36],
    [12.85, -1.36],
  ],
  [
    [15.35, -1.36],
    [22.95, -1.36],
    [22.35, 13.2],
  ],
]

/** Shrubs between its wall and the house: place along and behind the outline, height, width */
export const guestShrubs: [s: number, d: number, high: number, wide: number][] = [
  [1.6, -0.5, 1.3, 1.2],
  [4.4, -0.6, 1.1, 1.2],
  [7.2, -0.6, 1.5, 1.3],
  [12.2, -0.75, 1.2, 0.9],
  [16.1, -0.75, 1.2, 0.9],
  [21.6, -0.5, 3.4, 1.9],
  [21.9, 3.4, 1.6, 1.3],
  [21.7, 8, 1.4, 1.3],
]

/** 43 Warkworth Street stands about a metre behind its outline. */
export const cottage = { f: frame(cottageId, 3), front: 0.9, back: 7.4 }
const cottageWalls: Vec2[] = [
  [0, cottage.front],
  [cottage.f.w, cottage.front],
  [cottage.f.w, cottage.back],
  [0, cottage.back],
]
/** Green railings before its window, open at the door. */
export const cottageRail: Vec2[] = [
  [0.1, cottage.front],
  [0.1, 0.1],
  [4.45, 0.1],
  [4.45, cottage.front],
]

// The Old Maltings. The map still has the outline of the building that was pulled down. The survey
// shows two houses: one within that outline, one beside it at the corner of Prospect Row.
// S runs along Warkworth Street from Mud Lane, D from its middle.
const [cornerA, cornerB]: [Vec2, Vec2] = [
  [845.1, -67.7],
  [859.3, -90.8],
]
export const yard = axes(cornerA, cornerB)
export type Box = [l: number, near: number, r: number, far: number]
export const malting = {
  /** Brick house along Prospect Row, with a gable to Warkworth Street. */
  house: [16.8, 10.6, 22.4, 20.2] as Box,
  /** Two bronze boxes over a brick base and an open porch. */
  first: [16.2, 5.9, 20, 12.4] as Box,
  second: [12.2, 5.9, 16.2, 12.4] as Box,
  floor: 2.65,
  gate: 8.2,
  /** Inner house, with its long roof down to the north. */
  inner: [2.3, 17.5, 12.5, 28.3] as Box,
}
const square = ([l, n, r, f]: Box): [Vec2, Vec2, Vec2, Vec2] => [
  [l, n],
  [r, n],
  [r, f],
  [l, f],
]
const place = (f: { map: (p: Vec2) => Vec2 }, line: Vec2[]) => line.map((p) => f.map(p))
/** Brick walls round the gardens: along Warkworth Street, then along the path to Melbourne Place. */
export const gardenWalls: { line: Vec2[]; high: number }[] = [
  { line: [yard.map([2.35, 5.25]), yard.map([10.35, 5.3])], high: 2.05 },
  { line: [[834.5, -70.95], [829.6, -72.95], [813.95, -79.25]], high: 2 },
]
/** Green gate between the garden wall and the porch. */
export const gardenGate: Vec2[] = [yard.map([10.35, 5.35]), yard.map([11.35, 5.4])]
export const gatePiers: Vec2[] = [yard.map([11.6, 6]), yard.map([12.55, 6.1])]
/** White railings round the bed at the corner. */
export const cornerRail: Vec2[] = place(yard, [
  [20.05, 6.15],
  [22.75, 6.3],
  [23.15, 6.75],
  [23.15, 13.4],
  [22.45, 13.4],
])
/** Pale boards from the house to the yard wall of The Cricketers. */
export const gardenFence: Vec2[] = [yard.map([22.38, 19.95]), [837.1, -101.45]]
export const houseDoor = 15.4
/** Round shrub beside that door */
export const doorShrub: Vec2 = [23.4, 18.6]

export const warkworthRings: [string, Vec2[]][] = [
  [guestId, place(guest.f, guestRing)],
  [cottageId, place(cottage.f, cottageWalls)],
  [maltingId, place(yard, square(malting.inner))],
]

const box = (id: string, f: { map: (p: Vec2) => Vec2 }, b: Box, height: number): Solid =>
  solidQuad(id, square(b).map((p) => f.map(p)) as [Vec2, Vec2, Vec2, Vec2], height)
const { house, first, second, gate } = malting
export const warkworthSolids: Solid[] = [
  ...stepWalls.flatMap(({ id, line }) => solidLine('steps-' + id, line, stairs.thick + 0.04, stairs.floor + 0.3)),
  ...guestFence.flatMap((line, i) => solidLine('guest-wall-' + i, place(guest.f, line), 0.26, 0.85)),
  box('guest-steps', guest.f, [guest.middle - 1.1, -1.1, guest.middle + 1.1, guest.front], guest.floor),
  ...[-1.05, 1.05].map((s, i) =>
    solidPost('guest-pier-' + i, guest.f.map([guest.middle + s, -1.2]), 0.4, 1.3)
  ),
  ...guestShrubs.map(([s, d, high, wide], i) => solidPost('guest-shrub-' + i, guest.f.map([s, d]), wide * 0.75, high)),
  solidPost('malting-shrub', yard.map(doorShrub), 1.2, 1.7),
  ...solidLine('cottage-rail', place(cottage.f, cottageRail), 0.1, 1.05),
  box('malting-house', yard, house, 5.4),
  box('malting-box', yard, [first[0], first[1], first[2], house[1] + 0.05], 5.4),
  // The porch below the second box is open as far as its gate.
  box('malting-porch', yard, [second[0], gate, second[2] + 0.02, second[3]], 5.4),
  ...gatePiers.map((p, i) => solidPost('malting-pier-' + i, p, 0.4, 2.5)),
  ...gardenWalls.flatMap(({ line, high }, i) => solidLine('malting-wall-' + i, line, 0.26, high)),
  ...solidLine('malting-gate', gardenGate, 0.1, 2),
  ...solidLine('malting-fence', gardenFence, 0.1, 1.9),
  ...solidLine('malting-rail', cornerRail, 0.1, 1.1),
].map((s) => ({ ...s, id: 'warkworth-' + s.id }))

/** Lamp of cast iron painted green at the corner of No. 43, and three bollards across Mud Lane. */
export const lamp: Vec2 = cottage.f.map([5.55, -0.75])
export const bollards: Vec2[] = [
  [839.1, -64.7],
  [839.75, -62.6],
  [840.3, -60.9],
]
export const posts: Solid[] = [
  solidPost('warkworth-lamp', lamp, 0.24, 3.6),
  ...bollards.map((p, i) => solidPost('warkworth-bollard-' + i, p, 0.16, 1)),
]
