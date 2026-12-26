import type { Vec2 } from '../../geo'
import { storeWidths } from '../regional/defrevilleYardsPlan'
import type { Plane } from '../regional/homePlan'
import {
  cover,
  oriel,
  pipe,
  rect,
  side,
  stairs,
  windowsOn,
  type Side,
  type Stair,
} from '../regional/beaulandsFlats'
import { frameOn, onPlan } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// The west block of Beaulands Close, beside the end of De Freville Avenue.
// Four arms of three storeys round one long ridge, and a lower wing of two
// storeys at the west end. See regional/beaulandsFlats.ts for the pictures.
// They show the sister blocks, which repeat this plan. Storeys, slopes and the
// steps between the roofs come from the 2019 survey. The places of the windows
// follow the same walls of the sister blocks, and are an estimate here.
//
// U runs along the wall towards the avenue from its west end, V to the north.
const north: Plane = [0, -0.34, 8.17],
  south: Plane = [0, 0.27, 10.824]
const main = [north, south]
/** The south arm: a rake up from the west, a step, and a rake down to the east. */
const up: Plane = [0.235, 0, 9.43],
  down: Plane = [-0.307, 0, 9.942]
const tower: Plane = [-0.277, 0, 7.205]
const low: Plane = [0.34, 0, 10.625],
  west: Plane[] = [
    [0, -0.3, 5.36],
    [0, 0.3, 8.54],
  ]
const back = -3.76

const outside: Side[] = [
  // Two storeys at the west end.
  { from: [-14.84, -8.45], to: [-14.84, -9.45], under: west, floors: 2 },
  {
    from: [-14.84, -9.45],
    to: [-11.45, -9.45],
    under: 5.705,
    floors: 2,
    gutter: true,
    lights: [
      ['left', 'corner'],
      [2.75, 'slot'],
    ],
  },
  { from: [-11.45, -9.45], to: [-11.45, -10.87], under: main, floors: 3, lights: [['right', 'return']] },
  {
    from: [-11.45, -10.87],
    to: [-7.235, -10.87],
    under: 7.889,
    floors: 3,
    gutter: true,
    lights: [
      ['left', 'corner'],
      [3.2, 'pane'],
    ],
  },
  { from: [-7.235, -10.87], to: [-7.235, -8.4], under: main, floors: 3, lights: [[1.2, 'slot']] },
  { from: [-7.235, -8.4], to: [-3.72, -8.4], under: 8.556, floors: 3, gutter: true, lights: [[1.7, 'pane', '01']] },
  { from: [-3.72, -8.4], to: [-3.72, -12.65], under: 8.556, floors: 3, lights: [['right', 'return'], [1.5, 'slot']] },
  { from: [-3.72, -12.65], to: [0.3, -12.65], under: [up], floors: 3, lights: [['left', 'corner']] },
  { from: [0.3, -12.65], to: [0.3, -14.03], under: 9.85, floors: 3 },
  {
    from: [0.3, -14.03],
    to: [3.855, -14.03],
    under: [down],
    floors: 3,
    lights: [
      [1.15, 'pane', '02'],
      [2.55, 'slot', '02'],
      [0.75, 'slot', '1'],
      [2.25, 'pane', '1'],
    ],
  },
  {
    from: [3.855, -14.03],
    to: [3.855, -7.66],
    under: 8.758,
    floors: 3,
    gutter: true,
    lights: [
      [1.7, 'slot'],
      [4.6, 'pane'],
    ],
  },
  { from: [3.855, -7.66], to: [6.97, -7.66], under: 8.756, floors: 3, gutter: true, lights: [[1.6, 'wide']] },
  { from: [6.97, -7.66], to: [6.97, -5.1], under: main, floors: 3, lights: [[1.3, 'slot']] },
  { from: [6.97, -5.1], to: [8.76, -5.1], under: 9.447, floors: 3 },
  {
    from: [8.76, -5.1],
    to: [8.76, 0],
    under: main,
    floors: 3,
    lights: [
      [1.5, 'slot'],
      [3.6, 'pane'],
    ],
  },
  {
    from: [8.76, 0],
    to: [0, 0],
    under: 8.17,
    floors: 3,
    gutter: true,
    lights: [
      [7.35, 'pane'],
      [5.55, 'high', '02'],
      [5.2, 'slot', '1'],
      [1.1, 'slot'],
    ],
  },
  { from: [0, 0], to: [0, back], under: main, floors: 3 },
  { from: [0, back], to: [-3.41, back], under: 9.448, floors: 3, boarded: 8.62 },
  { from: [-3.41, back], to: [-3.41, 0.02], under: 8.15, floors: 3 },
  { from: [-3.41, 0.02], to: [-7.745, 0.02], under: [tower], floors: 3, lights: [[2.2, 'pane']] },
  { from: [-7.745, 0.02], to: [-7.745, back], under: 9.35, floors: 3, lights: [[1.5, 'slot', '2']] },
  { from: [-7.745, back], to: [-10.51, back], under: 9.448, floors: 3, boarded: 8.62 },
  { from: [-10.51, back], to: [-10.51, 0.3], under: 7.05, floors: 2 },
  {
    from: [-10.51, 0.3],
    to: [-15.22, 0.3],
    under: [low],
    floors: 2,
    lights: [
      [1.35, 'pane'],
      [3.2, 'slot'],
    ],
  },
  { from: [-15.22, 0.3], to: [-15.22, -4.36], under: 5.45, floors: 2, gutter: true, lights: [[3.5, 'slot']] },
  { from: [-15.22, -4.36], to: [-18.53, -4.36], under: 6.668, floors: 2, lights: [[1.6, 'pane']] },
  {
    from: [-18.53, -4.36],
    to: [-18.53, -8.45],
    under: west,
    floors: 2,
    lights: [
      [1.2, 'slot'],
      [2.6, 'pane'],
    ],
  },
  { from: [-18.53, -8.45], to: [-14.84, -8.45], under: 6.005, floors: 2, gutter: true, lights: [[1.9, 'wide']] },
]
/** Brick which stands on a lower roof beside it. */
const above: Side[] = [
  { from: [-11.45, back], to: [-11.45, -9.45], under: main, floors: 0, foot: 5.3 },
  { from: [-10.51, back], to: [-11.45, back], under: 9.448, floors: 0, foot: 6.6 },
  { from: [-3.41, back], to: [-7.745, back], under: 9.448, floors: 0, foot: 7.9, boarded: 9.36 },
  { from: [0.3, -4.36], to: [0.3, -12.65], under: 9.85, floors: 0, foot: 9.2 },
  { from: [-11.45, -4.36], to: [-15.22, -4.36], under: 6.668, floors: 0, foot: 5.2 },
]
export const walls = [...outside, ...above]
export const recesses: Stair[] = [
  { from: [0, 0], to: [-3.41, 0], depth: 3.76, flight: 1.9, store: storeWidths[0], hand: 'left', floors: 3, hood: [8.5, 7.72] },
  { from: [-7.745, 0], to: [-10.51, 0], depth: 3.76, flight: 1.55, store: storeWidths[1], hand: 'left', floors: 2, hood: [5.75, 5.05] },
]
export const origin: [Vec2, Vec2] = [
  [925.6, -834.4],
  [933.8, -831.4],
]
export { windowsOn }

const block: BuildingDetail = {
  id: 'w191209734',
  name: 'Beaulands Close flats, west block',
  view: [936.5, -842.5, 927.5, -834, 4.4],
  mass(k, b) {
    onPlan(k, b, frameOn(...origin), 5, (bed) => {
      for (const s of walls) side(bed, s)
      cover(
        bed,
        rect(0, 8.82, -5.1, 0.06),
        main,
        [[[8.76, -5.1], [8.76, 0]]],
        [
          [-11.45, -4.35],
          [8.8, -4.35],
        ]
      )
      cover(bed, rect(3.855, 7.03, -7.72, -5.1), [south], [[[6.97, -7.66], [6.97, -5.1]]])
      cover(bed, rect(6.97, 8.82, -5.16, -5.1), [south])
      cover(bed, rect(0, 3.855, -7.66, -5.1), [south])
      cover(bed, rect(-11.51, 0, -8.46, back + 0.02), main, [[[-11.45, back], [-11.45, -10.87]]])
      cover(bed, rect(-11.51, -7.18, -10.93, -8.46), [south], [[[-7.235, -10.87], [-7.235, -8.4]]])
      cover(bed, rect(-3.78, 0.3, -12.71, -4.36), [up], [[[-3.72, -12.65], [0.3, -12.65]]])
      cover(bed, rect(0.24, 3.915, -14.09, -4.36), [down], [[[0.3, -14.03], [3.855, -14.03]]])
      cover(bed, rect(-7.8, -3.36, back, 0.08), [tower], [[[-3.41, 0.02], [-7.745, 0.02]]])
      cover(bed, rect(-15.28, -10.46, -4.36, 0.36), [low], [[[-10.51, 0.3], [-15.22, 0.3]]])
      cover(bed, rect(-18.59, -11.45, -8.51, -4.32), west, [[[-18.53, -4.36], [-18.53, -8.45]]], [
        [-18.55, -5.3],
        [-11.47, -5.3],
      ])
      cover(bed, rect(-14.9, -11.45, -9.51, -8.51), [west[1]])
      for (const r of recesses) stairs(bed, r)
      oriel(bed, [-7.235, -8.4], [-3.72, -8.4], 1.7, 2, 8.556)
      pipe(bed, [-7.235, -8.4], [-3.72, -8.4], 0.3, 8.4)
      pipe(bed, [3.855, -14.03], [3.855, -7.66], 6.2, 8.6)
      pipe(bed, [8.76, 0], [0, 0], 8.6, 8.05)
      pipe(bed, [-18.53, -8.45], [-14.84, -8.45], 3.5, 5.9)
      pipe(bed, [-15.22, 0.3], [-15.22, -4.36], 0.2, 5.35)
      // Vents and a flue near the ridge.
      const ridge = (u: number, v: number, h: number) =>
        k.cyl(u, 9.65 - Math.abs(v + 4.35) * 0.3 + h / 2 - 0.1, -v, 0.06, 0.06, h, '#7b7872', 8)
      ridge(5.2, -2.9, 0.45)
      ridge(-6.1, -5.6, 0.45)
      ridge(-9.4, -5.4, 0.6)
    })
    return true
  },
}
export default block
