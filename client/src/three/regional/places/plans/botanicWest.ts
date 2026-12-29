import type { PlacePlan } from '../../places'

type Vec2 = [number, number]
type Quad = [Vec2, Vec2, Vec2, Vec2]
/** Metres along the main glasshouses from the west, then south of their north side. */
export const range = (u: number, v: number): Vec2 => [
  +(548 + 0.991 * u + 0.134 * v).toFixed(2),
  +(1054 - 0.134 * u + 0.991 * v).toFixed(2),
]
const block = (west: number, north: number, east: number, south: number) => {
  const sw = range(west, south),
    se = range(east, south),
    ne = range(east, north),
    nw = range(west, north)
  const outline: Quad = [sw, se, ne, nw]
  return { west, north, east, south, sw, se, ne, nw, outline }
}
/** Low houses on the south side of the corridor: middle, half width, eaves and ridge. */
export const low: [at: number, half: number, eaves: number, ridge: number][] = [
  [26, 2.35, 1.9, 3.1],
  [31, 2.35, 1.9, 3.1],
  [36, 2.35, 1.9, 3.2],
  [45, 2.9, 1.9, 3.3],
  [70, 2.6, 1.9, 3.1],
  [79, 2.7, 1.8, 2.9],
  [88, 2.7, 1.8, 3],
]
export const front = 27.7
/** Top of the ventilator over the western house, EA first returns 7.07–7.15 m. */
export const teakPeak = 7.1
// The projecting porch and round-headed doorway share the middle bay.
export const tropicalCentre = 58.5
export const porchHalfWidth = 2.9

const corridor = block(10, 9, 91, 13)
const teak = block(9.8, 12.8, 18.8, 26.6)
const tropical = block(50, corridor.south, 67, 25)
const porch = block(tropicalCentre - porchHalfWidth, tropical.south, tropicalCentre + porchHalfWidth, 28.3)
const sheds = block(58, 5, 76, corridor.north)
const houses = low.map(([at, half]) => block(at - half, corridor.south, at + half, front))

// Trace the outside of the same surveyed houses used for collision. The teak
// house overlaps the corridor by 20 cm. Keep the gaps between the low houses.
const bays = [...houses, tropical].sort((a, b) => a.west - b.west)
export const glasshouseOutline = [
  teak.sw,
  teak.se,
  range(teak.east, corridor.south),
  ...bays.flatMap((bay) => [
    bay.nw,
    bay.sw,
    ...(bay === tropical ? [porch.nw, porch.sw, porch.se, porch.ne] : []),
    bay.se,
    bay.ne,
  ]),
  corridor.se,
  corridor.ne,
  sheds.se,
  sheds.ne,
  sheds.nw,
  sheds.sw,
  corridor.nw,
  range(corridor.west, teak.north),
  teak.nw,
]

export default {
  bounds: [557, 1045, 645, 1091],
  homes: [
    'w138142283',
    'w138142289',
    'w138142290',
    'w138142291',
    'w138142292',
    'w138142293',
    'w138142294',
    'w138142295',
    'w141329838',
    'w141329903',
    'w141329916',
  ],
  solids: [
    ['corridor', corridor.outline, 4.4],
    ['teak', teak.outline, teakPeak],
    ['tropical', tropical.outline, 8],
    ['tropical-porch', porch.outline, 5],
    ['sheds', sheds.outline, 2.4],
    ...houses.map(({ outline }, i): [string, Quad, number] => ['low-' + i, outline, low[i][3]]),
  ],
} satisfies PlacePlan
