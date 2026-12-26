import type { Vec2 } from '../../geo'
import { frameAt, type Frame } from './solidSpans'

// Lines shared by the painters and the route planner for the south and east terraces of New
// Square and for Jesus Terrace. Distances run from the left end of a front as seen from the
// street, then out from it. This file holds no drawing code, because the planner loads it first.
const frame = ([x, z]: Vec2, [u, v]: Vec2): Frame => frameAt([x, z], Math.atan2(z - v, u - x))

/** 20 to 5 New Square, from the east. */
export const south = { id: 'w171465018', edge: 43, w: 90.05, centre: 45.02, half: 6.17, plot: 5.55 }
export const southAt = frame([774.4, -225.4], [691.9, -261.5])
/** 32 to 21 New Square, from the north: four houses, the pair under the pediment, then six. */
export const east = { id: 'w171465015', edge: 14, w: 68.57, centre: 26.9, half: 6.5, north: 5.1, plot: 5.862 }
export const eastAt = frame([809.4, -284], [783.5, -220.5])

/** A house with one bay for its door and one for its window, or the pair in the middle. */
export type Plot = { l: number; w: number; doors: number[]; lights: number[] }
const single = (l: number, w: number, door: number, light: number): Plot => ({
  l,
  w,
  doors: [door],
  lights: [light],
})
const middle = ({ centre, half }: { centre: number; half: number }, door: number, lights: number[]): Plot => ({
  l: centre - half,
  w: 2 * half,
  doors: [half - door, half + door],
  lights: lights.map((v) => half + v),
})
const seven = Array.from({ length: 7 }, (_, i) => i)
export const southPlots: Plot[] = [
  ...seven.map((i) => single(i * south.plot, south.plot, 4.75, 1.8)),
  middle(south, 5.42, [-2.8, 0, 2.8]),
  ...seven.map((i) => {
    const l = south.centre + south.half + i * south.plot
    return single(l, i === 6 ? south.w - l : south.plot, 0.82, 3.75)
  }),
]
export const eastPlots: Plot[] = [
  ...[0, 1, 2, 3].map((i) => single(i * east.north, east.north, 1.25, 3.8)),
  middle(east, 5.4, [-2.3, 2.3]),
  ...[0, 1, 2, 3, 4, 5].map((i) => {
    const l = east.centre + east.half + i * east.plot
    return single(l, i === 5 ? east.w - l : east.plot, i === 5 ? 4.85 : 4.4, 1.5)
  }),
]

/** Front gardens end at a low wall with rails, so many metres out. */
export const garden = { south: (u: number) => 1.4 + 0.01 * u, east: (_: number) => 1.32 }

/** The wall at Jesus Terrace stands behind the mapped line, by the 2022 survey. */
export const inset = 1.1
const step = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [x + inset * u, z + inset * v]
/** Fronts of 1 to 9 from the north and of 10 from the south. */
export const jesus = {
  id: 'w171465020',
  a: step([780.5, -217.6], [0.9083, 0.4187]),
  b: step([762.2, -177.9], [0.9083, 0.4187]),
}
export const ten = {
  id: 'w171465019',
  a: step([757.9, -184], [-0.922, -0.3871]),
  b: step([763.4, -197.1], [-0.922, -0.3871]),
}
export const jesusAt = frame(jesus.a, jesus.b)
export const tenAt = frame(ten.a, ten.b)
/** Length cut from both walls at the door of No. 1, on the ground floor only. */
export const corner = 1.15
/** Outlines for walkers with those two fronts set back. */
export const jesusRings: [string, Vec2[]][] = [
  [
    jesus.id,
    [
      [772.7, -173.3],
      [782, -194.5],
      [785.4, -193],
      [786.6, -195.8],
      [783.3, -197.2],
      [786.9, -205.3],
      [793.7, -202.3],
      [795.3, -205.9],
      [797.9, -204.8],
      [800.2, -209.9],
      jesusAt(-0.05, -corner),
      jesusAt(corner, 0),
      jesus.b,
    ],
  ],
  [ten.id, [ten.a, ten.b, tenAt(14.2, -4.05), tenAt(5.42, -4.05), tenAt(5.42, -6.05), tenAt(0, -6.05)]],
]
