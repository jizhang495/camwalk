import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

type Border = NonNullable<PlacePlan['walls']>[number]

// Ben Harris, 7 November 2008. The hedge tops run towards the pair of
// columns at D017-A (w28364196). Ends, heights and planting depths estimated.
// https://www.geograph.org.uk/photo/1037550
// Stop short of the private cross path w28342801 and leave the footway
// w131625113, the steps w131625086 and both column bases clear.
export const flanks: Border[] = [
  [
    'north',
    [
      [281.99, 304.62],
      [279.22, 305.78],
    ],
    0.8,
    1.18,
  ],
  [
    'south',
    [
      [283.49, 308.18],
      [280.8, 309.31],
    ],
    0.94,
    1.2,
  ],
]
export const recess: Border = [
  'recess',
  [
    [282.25, 303.03],
    [279.72, 297],
  ],
  1.16,
  2.32,
]
// Only the end of the mapped lawn w131625123 is visible beyond the tower.
export const lawn: Border = [
  'lawn',
  [
    [283.51, 308.68],
    [284.3, 310.55],
  ],
  1.26,
  2.06,
]

// Smb1001, 19 March 2022, looking across Tennis Court Road towards D017-A.
// https://commons.wikimedia.org/wiki/File:Fence_and_gates_to_Downing_Site,_Tennis_Court_Road,_Cambridge.jpg
// The approach w131625113 sets the axis. Local +x runs south and +z faces the
// road. Sweep back from the pavement, keeping the stop [277.2,310.8] clear.
export const gateCentre: Vec2 = [277.47, 308.36]
export const gateTurn = -1.177
function point([x, z]: Vec2): Vec2 {
  const c = Math.cos(gateTurn),
    s = Math.sin(gateTurn)
  return [gateCentre[0] + c * x + s * z, gateCentre[1] - s * x + c * z]
}

export const gateWings = [-1, 1].map((side) => {
  const line: Vec2[] = [
    [side * 1.326, 0],
    [side * 1.77, 0.035],
    [side * 2.13, 0.14],
    [side * 2.48, 0.31],
    [side * 2.74, 0.53],
    [side * 2.94, side > 0 ? 0.8 : 0.86],
    [side * 5.8, side > 0 ? 0.69 : 1.05],
  ]
  // Fold the photographed leaves back into the garden, short of w28342801.
  const hinge: Vec2 = [side * 0.93, -0.23],
    tip: Vec2 = [side * 1.79, -0.56]
  // Meet the existing tennisCourtApproach rail to the north. The southern
  // run is estimated and stops short of the next opening at [294.11,340.3].
  const join = point(line[line.length - 1])
  const tail: Vec2[] = side < 0 ? [[265.94, 287.68], join] : [join, point([33, -0.38])]
  return { side, line, hinge, tip, tail }
})
const boundary = gateWings.flatMap(({ side, line, hinge, tip, tail }): Border[] => {
  const name = side < 0 ? 'north' : 'south'
  return [
    [name + '-sweep', [point([hinge[0], 0]), ...line.map(point)], 0.4, 2.38],
    [name + '-leaf', [point(hinge), point(tip)], 0.074, 2.35],
    [name + '-rail', tail, 0.39, 2.38],
  ]
})

export default {
  bounds: [265, 287, 291, 340],
  walls: [...flanks, recess, lawn, ...boundary],
} satisfies PlacePlan
