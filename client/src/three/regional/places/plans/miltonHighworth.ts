import type { Vec2 } from '../../../../geo'
import { ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { centre } from './highworthIsland'

// Distances run away from the roundabout. Positive offsets are to the right.
export const highworth = ruler([centre, [973.8, -1716]])

// The crossings over each half of the road meet at a shallow angle in
// the refuge. Set out the splitter and signal columns from those points.
function approach(
  tip: Vec2,
  stage: number,
  left: number,
  right: number,
  outside: Vec2,
  crossing: Vec2,
  green: boolean
) {
  const { at, long, yaw } = ruler([centre, tip])
  const angle = yaw(0)
  const poles = [-1, 1].flatMap((side, i) => {
    const verge = outside[i] + side * 0.34
    const refuge = (side < 0 ? left : right) - side * 0.38
    const head = angle + (side * Math.PI) / 2
    return [
      { at: at(crossing[i] - (i ? 2.28 : 0.65), verge), head, green },
      { at: at(stage + (i ? 3.3 : -1.44), refuge), head, green },
    ]
  })
  const button = at(crossing[0] + 3.91, outside[0] * 0.95)
  return { at, long, angle, stage, left, right, outside, crossing, poles, button }
}
export const north = approach([1023, -1713.7], 29.04, -2.07, 0.34, [-6.38, 5.48], [30.66, 30.82], true)
export const east = approach([1025.2, -1654.3], 29.78, -3.06, 0.65, [-7.82, 5.67], [30.47, 29.11], false)
const south = approach([962.7, -1667.2], 24.17, -2.66, 0.31, [-6.95, 6.92], [25.8, 26.62], true)
export const arms = [north, east, south]
export type Approach = typeof south

export const lamps: Vec2[] = [
  [983.42, -1716.69],
  [968, -1685.14],
  [1018.69, -1679.85],
  [1006.66, -1715.29],
  [965.52, -1714.59],
  [1018.33, -1698.87],
  [1004.25, -1660.58],
  [984.47, -1666.99],
  [960.03, -1671.12],
]
export const beacons = [highworth.at(32.4, -4.11), highworth.at(39.71, 3.38)]
export const posts = [
  highworth.at(26.29, -7.13),
  highworth.at(27.88, -6.07),
  highworth.at(30.18, -4.8),
  highworth.at(32.3, -6.63),
]
export const keepLeft = [
  highworth.at(28.69, 0.28),
  highworth.at(26.1, -0.33),
  ...arms.map((a) => a.at(a.stage + 5.97, (a.left + a.right) * 0.41)),
]
const streets = [
  'w3994626',
  'w567520621',
  'w567520622',
  'w567520623',
  'w768799139',
  'w1327239737',
  'w1327239738',
  'w3994631',
  'w768799134',
  'w768799140',
  'w768799141',
  'w31478873',
  'w53019939',
  'w768799138',
  'w768799144',
]
const crossings = [
  'w1286884087',
  'w1286884088',
  'w1327239729',
  'w1327239730',
  'w1327239731',
  'w1327239732',
  'w1327239733',
  'w1327239734',
  'w1327239735',
  'w1327239736',
]

export default {
  bounds: [956, -1725, 1033, -1650],
  ways: [...streets, ...crossings],
  mouths: { w1113776309: 3.15, w31152413: 0.32 },
  unraised: streets,
  solids: [
    ...solids.posts(
      'signal',
      arms.flatMap(({ poles }) => poles.map((p) => p.at)),
      0.145,
      3.95
    ),
    ...solids.posts(
      'button',
      arms.map((a) => a.button),
      0.118,
      1.36
    ),
    ...solids.posts('lamp', lamps, 0.166, 9.92),
    ...solids.posts('beacon', beacons, 0.14, 3.1),
    ...solids.posts('post', posts, 0.158, 0.98),
    ...solids.posts('keep-left', keepLeft, 0.34, 1.09),
  ],
} satisfies PlacePlan
