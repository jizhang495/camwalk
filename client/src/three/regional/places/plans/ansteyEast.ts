import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, farm, type Range } from './ansteyFarm'

// Three separate ridges give the turns in the yard. The mapped outlines
// predate the new glazing and retain a building across the Stables garden.
// Follow the EA roof edges at the house walls, clear of both service drives.
export const east = axis(farm.at(-12.232, -97.501), farm.yaw - 1.46853)
export const yard = axis(farm.at(1.236, -37.121), farm.yaw + 1.63819)
export const old = axis(farm.at(-39.54, -68.945), farm.yaw + 0.2473)

export const granary = {
  annexe: [0, 16.309, -6.45, 0],
  link: [16.309, 16.964, -6.215, -1.388],
  central: [16.964, 21.443, -23.097, 0.896],
  upper: [16.338, 33.989, -27.822, -22.936],
  low: [7.233, 16.338, -28.071, -23.376],
} satisfies Record<string, Range>

export const stables = {
  screen: [0, 13.862, -2.011, 0],
  centre: [-4.736, 20.537, -6.963, -2.011],
  north: [-5.759, 0, -2.011, 16.297],
  rear: [-15.483, -5.68, -1.834, 3.719],
  south: [13.862, 21.409, -2.011, 18.759],
} satisfies Record<string, Range>

export const rectory = {
  wing: [0.025, 4.821, 5.106, 34.382],
  turn: [3.4, 26.022, 33.958, 38.38],
  oak: [-8.665, -2.571, -0.688, 26.163],
  link: [-2.571, 0.025, 8.506, 12.06],
  second: [-2.571, 0.025, 22.827, 25.972],
} satisfies Record<string, Range>

export const tall: Range = [-0.428, 22.45, -4.976, 5.106]
export const wing: Range = [16.042, 21.561, 5.106, 13.352]

function walls(frame: typeof farm, [l, r, b, f]: Range) {
  return boxAt(frame.at((l + r) / 2, (b + f) / 2), frame.yaw, r - l, f - b)
}
function closed(solid: OpenFloor['solid']): OpenFloor {
  return { solid, ceilings: [], walks: [] }
}
// Two pairs of new houses face inwards. Each sits on a stepped plan.
// The steeper garden roof extends beyond the ends of the court eaves.
export const timber = [
  {
    stair: false,
    frame: axis([-649.229, 3407.998], -1.55233),
    front: [0.122, 28.742, -3.986, 0],
    back: [0, 30.361, -8.36, -3.986],
  },
  {
    stair: true,
    frame: axis([-653.846, 3434.4], 3.039),
    front: [2.934, 30.19, -3.986, 0],
    back: [0, 31.69, -8.265, -3.986],
  },
] satisfies { stair: boolean; frame: typeof farm; front: Range; back: Range }[]

const [lane, green] = timber
const e = lane.frame.at,
  s = green.frame.at
export const screen = [
  s(33.612, -6.844),
  s(32.937, -10.419),
  s(31.545, -13.578),
  s(28.121, -16.362),
  s(24.05, -17.42),
  s(16.983, -18.024),
]
export const gate = [e(0.126, 0.014), e(0.126, 4.831), e(3.869, 5.814)]
export const seat = e(10.657, 0.531)
export const pots = [
  e(5.131, 0.646),
  e(6.124, 0.712),
  e(8.235, 0.686),
  e(8.817, 0.674),
  s(10.282, 2.734),
  s(12.686, 2.614),
]
type Solid = NonNullable<PlacePlan['solids']>[number]
function timberFloor({ frame, front, back }: typeof lane) {
  return closed([walls(frame, front), walls(frame, back)])
}

export const ansteyEastGround = new Map<string, OpenFloor>([
  ['w179316477', closed(Object.values(granary).map((part) => walls(east, part)))],
  [
    'w133489276',
    closed([
      ...Object.values(stables).map((part) => walls(yard, part)),
      ...Object.values(rectory).map((part) => walls(old, part)),
    ]),
  ],
  ['w179316459', closed([walls(old, tall)])],
  ['w694358216', timberFloor(lane)],
  ['w694358217', timberFloor(green)],
])

export default {
  bounds: [-709, 3360, -648, 3451],
  // Behind the slate return in the architect's Stables photograph.
  // Locate crowns from EA peaks. Species are unknown.
  trees: [
    [...yard.at(-15.565, -13.757), 10.947, 7.625],
    [...yard.at(-10.353, -19.575), 11.605, 6.614],
    [...yard.at(-4.39, -13.38), 10.307, 6.482],
  ],
  homes: [...ansteyEastGround.keys()],
  // The lower return behind the tall barn reaches a separate map cell.
  solids: [
    ['rear-wing', walls(old, wing), 4.786],
    ['bench', boxAt(seat, lane.frame.yaw, 1.784, 0.568), 1.178],
    ...pots.map(
      (p, i): Solid => [
        'planter-' + i,
        boxAt(p, i < 4 ? lane.frame.yaw : green.frame.yaw, i < 4 ? 0.393 : 0.636, i < 4 ? 0.393 : 0.636),
        i < 4 ? 0.41 : 0.612,
      ]
    ),
  ],
  walls: [
    ['slats', screen, 0.127, 1.796],
    ['side', gate, 0.124, 1.763],
  ],
} satisfies PlacePlan
