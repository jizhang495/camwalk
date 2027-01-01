import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'

// The park houses, Otter Close and the north bend in Bead Road share a
// family of pitched volumes. Keep the setback of each lower wing and
// the cheeks of the small sheltered entrances in the ground plan.
export function range(
  origin: Vec2,
  yaw: number,
  width: number,
  depth: number,
  eaves: number,
  ridge: number,
  lift = 0
) {
  return { ...axis(origin, yaw), width, depth, eaves, ridge, lift }
}
export type Range = ReturnType<typeof range>

export function entry(wall: Range, x: number, side = 1, width = 2.014, reach = 1.037) {
  return { ...axis(wall.at(x, 0), wall.yaw), side, width, reach, lift: wall.lift }
}
export type Entry = ReturnType<typeof entry>

export interface House {
  roofs: Range[]
  doors: Entry[]
  projections?: Vec2[][]
}

export function gardenFronts(houses: Record<string, House>) {
  const result = new Map<string, OpenFloor>()
  for (const [id, { roofs, doors, projections }] of Object.entries(houses)) {
    const solid = roofs.map(({ at, yaw, width, depth }) => plot(at(0, -depth / 2), yaw, width, depth))
    const screens = doors.map(({ at, yaw, width, side, reach }) =>
      plot(at(side * (width / 2 - 0.082), reach / 2), yaw, 0.164, reach)
    )
    result.set(id, { solid: [...solid, ...screens, ...(projections ?? [])], walks: [], ceilings: [] })
  }
  return result
}

export function estateRails(lines: Vec2[][]) {
  return lines.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.053, 0.891])
}

// From the blind north gable to the junction, the measured roofs descend
// almost a metre. The double garages have bedrooms under the lower ridges.
export const street = axis([-788.322, 3452.857], -2.021)
const p = street.at
const y = street.yaw
function villa(x: number, z: number, width: number, link: number) {
  const main = range(p(x, z), y, width, 8.706, 5.485, 9.653)
  const roofs = [main]
  if (link)
    roofs.push(
      range(
        p(x + (Math.sign(link) * (width + Math.abs(link))) / 2, z - 0.469),
        y,
        Math.abs(link),
        8.944,
        3.061,
        7.697
      )
    )
  return { roofs, doors: [entry(main, 0.259, -1, 2.319, 0.829)] }
}
export const houses = {
  w389550489: villa(11.966, 3.052, 9.113, -5.523),
  w389552517: villa(22.981, 2.931, 9.812, 6.507),
  w389552514: villa(40.468, 3.478, 9.153, 6.416),
  w389552511: villa(56.237, 3.696, 8.311, 0),
}
export const avalonMeadowsGround = gardenFronts(houses)

// The exposed gable overlooks the meeting of the gravel paths. The
// new stems stand off the walks and the shared block-paved surface.
export const stakes = [p(-7.562, 4.935), p(-2.315, 13.733), p(-1.934, 19.211)]
export const yards: Yard = {
  paving: [
    ...[4.65, 31.141, 48.26].map((x) => ({
      ring: plot(p(x, 3.924), y, 5.561, 2.761),
      finish: 'herringbone:#b0a597',
      y: 0.008,
    })),
    ...Object.values(houses).map(({ doors: [d] }) => ({
      ring: plot(d.at(0, 0.86), y, 1.464, 1.731),
      finish: 'flags:#b8a797',
      y: 0.011,
    })),
  ],
  shrubs: [
    [...p(8.82, 3.765), 0.619, '#675f39'],
    [...p(13.276, 3.565), 0.781, '#748641'],
    [...p(14.237, 3.622), 0.627, '#596338'],
    [...p(25.107, 3.604), 0.734, '#7e823a'],
    [...p(26.434, 3.512), 0.535, '#657838'],
    [...p(37.148, 4.193), 0.606, '#76813f'],
    [...p(38.177, 3.875), 0.581, '#a88d5a'],
    [...p(42.423, 4.16), 0.704, '#758548'],
    [...p(43.318, 4.105), 0.691, '#637246'],
    [...p(53.346, 4.199), 0.618, '#626937'],
    [...p(59.41, 4.191), 0.781, '#627b4b'],
  ],
}
const { walls, solids } = guards(yards)
export const margins = { [-1]: [2.455, 3.738], 1: [2.821, 4.316] } as const
const way = 'w389548168'
export default {
  homes: [...avalonMeadowsGround.keys()],
  bounds: [-819, 3442, -788, 3506],
  ways: [way],
  unraised: [way],
  kerbs: { [way]: { [-1]: [[0, ...margins[-1]]], 1: [[0, ...margins[1]]] } },
  walls,
  solids: [...solids, ...bushes(yards)],
  trees: [
    ...stakes.map((p, i): [number, number, number, number] => [...p, [4.92, 4.084, 4.521][i], 2.269]),
    [...p(16.178, 14.61), 4.108, 2.762],
    [...p(9.372, 19.018), 3.762, 2.543],
    [...p(42.556, 17.284), 4.895, 2.72],
  ],
} satisfies PlacePlan
