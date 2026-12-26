import type { Vec2 } from '../../geo'
import type { Plane } from '../regional/homePlan'
import { cover, pipe, rect, side, stairs, type Side, type Stair } from '../regional/beaulandsFlats'
import { frameOn, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// The Beaulands Close block which joins the end of the row at 88 De Freville
// Avenue. Three storeys to the avenue with the ridge along it, lower wings to
// the south and the east, and the stairs between the two. The survey of 2019
// has the same shallow slopes, storeys and steps as the five other blocks, so
// brick, windows and roofs follow them. See regional/beaulandsFlats.ts.
// The only view found is the background of a garden picture of 89 across the
// road: a brown roof over a white eaves board with a second, lower one before
// it. https://www.rightmove.co.uk/properties/164982050 (listed 26 July 2025,
// looking only). All windows and doors are an estimate.
//
// U runs along the wall to 88 away from the avenue, V to the north.
const front: Plane[] = [
  [0.22, 0, 8.184],
  [-0.24, 0, 10.622],
]
const foot: Plane = [0.36, 0, 5.6]
const south: Plane[] = [
  [0.3, 0, 3.88],
  [-0.4, 0, 11.16],
]
const rear: Plane[] = [
  [0.41, 0, -0.9],
  [-0.41, 0, 15.5],
  [0, 0.41, 8.83],
]
const link = -2.36,
  mouth = -5.66

export const walls: Side[] = [
  // The avenue, from the corner at 88.
  {
    from: [0, 0],
    to: [0, -4.8],
    under: 8.184,
    floors: 3,
    gutter: true,
    lights: [
      [1.35, 'wide'],
      [3.7, 'pane'],
    ],
  },
  { from: [0, -4.8], to: [0, -7.6], under: 5.6, floors: 2, gutter: true, lights: [['right', 'corner']] },
  { from: [0, -7.6], to: [3.75, -7.6], under: [foot], floors: 2, lights: [['left', 'return'], [2.4, 'slot']] },
  { from: [3.75, -7.6], to: [6.4, -7.6], under: front, floors: 3, lights: [[1.35, 'pane']] },
  { from: [0, -4.8], to: [3.75, -4.8], under: front, floors: 0, foot: 5.4 },
  { from: [3.75, -4.8], to: [3.75, -7.6], under: 9.009, floors: 0, foot: 6.7 },
  { from: [6.4, -7.6], to: [10.35, -7.6], under: front, floors: 0, foot: 5.6 },
  { from: [10.35, -7.6], to: [10.35, link], under: 8.138, floors: 0, foot: 5.9, gutter: true },
  // The wing to the south.
  {
    from: [6.4, -7.6],
    to: [6.4, -12.75],
    under: 5.8,
    floors: 2,
    gutter: true,
    lights: [
      [1.5, 'slot'],
      [3.4, 'pane'],
    ],
  },
  {
    from: [6.4, -12.75],
    to: [13.6, -12.75],
    under: south,
    floors: 2,
    lights: [
      ['right', 'corner'],
      [1.4, 'pane'],
      [3.1, 'slot'],
    ],
  },
  {
    from: [13.6, -12.75],
    to: [13.6, mouth],
    under: 5.72,
    floors: 2,
    gutter: true,
    lights: [
      ['left', 'return'],
      [3.3, 'pane'],
      [5.4, 'slot'],
    ],
  },
  { from: [13.6, mouth], to: [13.6, link], under: 5.72, floors: 2 },
  // The rear block.
  { from: [15.95, link], to: [15.95, -7.8], under: 5.64, floors: 2, lights: [[4.4, 'slot']] },
  {
    from: [15.95, -7.8],
    to: [24.08, -7.8],
    under: 5.632,
    floors: 2,
    gutter: true,
    lights: [
      [1.6, 'pane'],
      [3.4, 'slot'],
      ['right', 'corner'],
    ],
  },
  {
    from: [24.08, -7.8],
    to: [24.08, -0.3],
    under: 5.627,
    floors: 2,
    gutter: true,
    lights: [
      ['left', 'return'],
      [3.4, 'pane'],
      [5.7, 'slot'],
    ],
  },
  {
    from: [24.08, -0.3],
    to: [15.95, -0.3],
    under: rear.slice(0, 2),
    floors: 2,
    lights: [
      [2.4, 'pane'],
      [5.6, 'slot'],
    ],
  },
  { from: [15.95, -0.3], to: [15.95, link], under: 5.64, floors: 2 },
  { from: [15.95, link], to: [13.6, link], under: 6.1, floors: 2, boarded: 5.72 },
  { from: [13.6, link], to: [10.35, link], under: [south[1]], floors: 2, lights: [[1.7, 'pane']] },
  { from: [10.35, link], to: [10.35, 0], under: 8.138, floors: 3, gutter: true, lights: [[1.2, 'slot']] },
  { from: [10.35, 0], to: [0, 0], under: front, floors: 3, lights: [[1.8, 'slot']] },
]
export const recess: Stair = {
  from: [13.6, mouth],
  to: [15.95, mouth],
  depth: 3.3,
  flight: 1.3,
  store: 1.26,
  hand: 'right',
  floors: 2,
  hood: [6, 5.3],
}
export const origin: [Vec2, Vec2] = [
  [952.7, -844.8],
  [963, -844.1],
]

const block: BuildingDetail = {
  id: 'w882173876',
  name: 'Beaulands Close flats beside 88 De Freville Avenue',
  view: [942.4, -836, 952.4, -840.5, 4.2],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 5, (bed) => {
      for (const s of walls) side(bed, s)
      cover(bed, rect(-0.06, 10.41, -4.86, 0.06), front, [[[10.35, 0], [0, 0]]], [
        [5.3, 0.06],
        [5.3, -7.66],
      ])
      cover(bed, rect(3.69, 10.41, -7.66, -4.86), front, [[[3.75, -7.6], [10.35, -7.6]]])
      cover(bed, rect(-0.06, 3.75, -7.66, -4.8), [foot], [[[0, -7.6], [3.75, -7.6]]])
      cover(bed, rect(6.34, 13.66, -12.81, -7.6), south, [[[6.4, -12.75], [13.6, -12.75]]], [
        [10.4, -12.8],
        [10.4, -7.6],
      ])
      cover(bed, rect(10.35, 13.66, -7.6, link + 0.06), [south[1]])
      cover(bed, rect(15.89, 24.14, -7.86, -0.24), rear, [[[24.08, -0.3], [15.95, -0.3]]], [
        [20, -0.25],
        [20, -3.75],
      ])
      stairs(bed, recess)
      pipe(bed, [0, 0], [0, -4.8], 4.66, 8.05)
      pipe(bed, [13.6, -12.75], [13.6, mouth], 6.4, 5.6)
      pipe(bed, [15.95, -7.8], [24.08, -7.8], 4.6, 5.5)
      for (const [u, v] of [
        [6.8, -2.4],
        [21, -5],
      ])
        k.cyl(u, u > 15 ? 7 : 9.2, -v, 0.06, 0.06, 0.5, '#7b7872', 8)
    })
    return true
  },
}
export default block
