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
])

export default {
  bounds: [-709, 3360, -674, 3399],
  homes: [...ansteyEastGround.keys()],
  // The lower return behind the tall barn reaches a separate map cell.
  solids: [['rear-wing', walls(old, wing), 4.786]],
} satisfies PlacePlan
