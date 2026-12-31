import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The two long rows meet Chieftain Way at the flat-roofed stair blocks.
// Stations follow the mapped party walls. Align their front edges in each
// row so the eaves remain continuous over separate building footprints.
const west = { origin: [13.6, -3390.5] as Vec2, yaw: Math.atan2(9.4, -0.9) }
const east = { origin: [64.8, -3407.5] as Vec2, yaw: Math.atan2(-9.6, 1.1) }
const court = { origin: [97, -3459.6] as Vec2, yaw: Math.atan2(-5.3, 0.4) }
const w = frameAt(west.origin, west.yaw)
const e = frameAt(east.origin, east.yaw)

export const doorColours = {
  red: '#b12b23',
  blue: '#243968',
  white: '#f2eae1',
  green: '#255247',
  sage: '#92916c',
}

type Form = 'dormer' | 'pair' | 'timber' | 'render'
type Lot = [
  id: string,
  width: number,
  door: 'left' | 'right',
  colour: keyof typeof doorColours,
  form: Form,
  garden: number,
]

function row({ origin, yaw }: typeof west, station: number, lots: Lot[]) {
  const align = frameAt(origin, yaw)
  return lots.map(([id, width, side, colour, form, garden]) => {
    const start = align(station, 0)
    station += width
    const at = frameAt(start, yaw)
    const left = side === 'left'
    const fromDoor = (x: number, z: number) => at(left ? x : width - x, z)
    const offset = form === 'pair' ? 1.217 : width * 0.297
    return { id, at, fromDoor, yaw, width, form, garden, left, colour, offset }
  })
}
export type House = ReturnType<typeof row>[number]

// No. 7 sees down the west side. The two oblique views of 15 and 17
// locate the turn from dormers to the paired white projections.
// https://www.rightmove.co.uk/house-prices/details/ef8c744d-1047-46fd-a7b2-cd5ea5f2d478
// https://www.rightmove.co.uk/house-prices/details/d97d55a0-60d7-488c-b8a3-0b48d331f1ee
export const houses = [
  ...row(west, 9.44, [
    ['w721265459', 5.33, 'right', 'red', 'dormer', 1.8], // 9
    ['w721265460', 5.22, 'right', 'blue', 'dormer', 1.72], // 11
    ['w721265461', 5.22, 'left', 'green', 'dormer', 1.55], // 13
    ['w721265462', 5.12, 'left', 'white', 'pair', 1.38], // 15
    ['w721265463', 5.22, 'right', 'white', 'pair', 1.25], // 17
    ['w721265464', 5.13, 'right', 'green', 'dormer', 1.08], // 19
    ['w721265465', 5.22, 'left', 'blue', 'dormer', 0.91], // 21
    ['w721265466', 5.23, 'left', 'red', 'timber', 0.96], // 23
  ]),
  // The opposite group repeats the arrangement across the green.
  // https://www.rightmove.co.uk/house-prices/details/93d17ac5-23f8-45fc-b48d-7fdb1b1cc926
  // https://www.rightmove.co.uk/house-prices/details/365c5a16-290a-4e52-95dd-a7cb4aa4e3e4
  ...row(east, -40.06, [
    ['w721265475', 5.03, 'right', 'red', 'timber', 1.22], // 24
    ['w721265474', 5.04, 'right', 'blue', 'dormer', 1.46], // 22
    ['w721265473', 5.02, 'left', 'green', 'dormer', 1.43], // 20
    ['w721265472', 5.04, 'left', 'white', 'pair', 1.4], // 18
    ['w721265471', 5.03, 'right', 'white', 'pair', 1.36], // 16
    ['w721265470', 5.04, 'right', 'green', 'dormer', 1.32], // 14
    ['w721265468', 5.02, 'left', 'blue', 'dormer', 1.26], // 12
    ['w721265467', 4.84, 'left', 'red', 'dormer', 1.21], // 10
  ]),
  // The short return is across the service lane. No. 28 shows the
  // different end finish and bracketed hoods. No. 32 is an estimate.
  // https://street.co.uk/platform/properties/2a426272-44cf-4eb0-bd65-643357cc61f3
  ...row(court, 0, [
    ['w869928412', 5.32, 'right', 'red', 'render', 1.81], // 26
    ['w721265476', 5.3, 'left', 'red', 'dormer', 1.81], // 28
    ['w721265477', 5.32, 'right', 'sage', 'dormer', 1.81], // 30
    ['w721265478', 5.31, 'left', 'blue', 'dormer', 1.81], // 32
  ]),
]

export const apartments = [
  { id: 'w721265458', ...west, width: 9.44, depth: 10.96, stairRight: true },
  { id: 'w721265469', ...east, width: 9.66, depth: 11.46, stairRight: false },
]

export const stores = [
  { id: 'w870583534', origin: [-3.4, -3390.1] as Vec2, yaw: Math.atan2(0.6, 5.9), width: 5.93, depth: 4.14 },
  { id: 'w870583537', origin: [77.3, -3399.2] as Vec2, yaw: Math.atan2(0.7, 6.2), width: 6.24, depth: 4.69 },
]

// The outer two plots face turning traffic at w490876679 and w490876680.
// Their low walls end at the door. Leave both garden paths and corners clear.
type Wall = NonNullable<PlacePlan['walls']>[number]
export const lowWalls = houses.flatMap(({ id, offset, garden, fromDoor: at, form }) => {
  const walls: Wall[] = [
    [id + '-coping', [at(0.09, 0.19), at(0.09, garden), at(offset - 0.685, garden)], 0.19, 0.94],
  ]
  if (form !== 'timber')
    walls.push([id + '-pier', [at(offset + 0.685, garden), at(offset + 1.424, garden)], 0.19, 0.935])
  return walls
})

// The view from No. 2 (8 August 2022) shows the one-way exit and a
// break in the hedge. The posts are estimates from the door positions.
// https://www.rightmove.co.uk/house-prices/details/b801fc89-c572-47c8-a2b0-08bf60eda242
export const hedges: Wall[] = [
  ['east-corner', [e(3.51, 0.94), e(11.21, 0.94), e(11.21, -1.157)], 0.59, 1.46],
  ['east-return', [e(11.21, -2.976), e(11.21, -11.57)], 0.73, 1.419],
  ['west-corner', [w(7.65, 1.92), w(-2.11, 1.92), w(-2.11, -1.17)], 0.845, 1.362],
  ['west-return', [w(-2.11, -2.98), w(-2.11, -10.92)], 0.78, 1.37],
]
export const seat = {
  id: 'w721265477',
  at: frameAt(court.origin, court.yaw)(12.318, 0.813),
  yaw: court.yaw,
}
export const lamps = [w(24.411, 1.51), e(-14.19, 1.326)]
export const exit = e(11.34, 1.139)
export const exitYaw = east.yaw + Math.PI / 2

export default {
  bounds: [-5, -3461, 109, -3383],
  homes: [...houses, ...apartments, ...stores].map(({ id }) => id),
  walls: [...lowWalls, ...hedges],
  solids: [
    ['west-lamp', plot(lamps[0], west.yaw, 0.132, 0.132), 6.4],
    ['east-lamp', plot(lamps[1], east.yaw, 0.132, 0.132), 6.4],
    ['seat', plot(seat.at, seat.yaw, 1.29, 0.604), 0.953],
    ['no-entry', plot(exit, exitYaw, 0.088, 0.088), 2.79],
  ],
} satisfies PlacePlan
