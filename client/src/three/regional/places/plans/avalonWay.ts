import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'

// Local +Z faces the street. Measure the side of the bay from the
// garage, positive for a door to the right when looking at the house.
type Kind = 'solar' | 'red' | 'dormer' | 'chimney' | 'gable' | 'stock' | 'pair' | 'court' | 'russet'
export function home(
  origin: Vec2,
  yaw: number,
  width: number,
  depth: number,
  garage: number,
  kind: Kind,
  seed: number,
  lift = 0
) {
  const side = garage > 0 ? 1 : -1
  const joined = kind === 'dormer' || kind === 'chimney' || kind === 'pair'
  const bay = side * (joined ? width * 0.266 : kind === 'court' ? 2.368 : 1.299)
  const door = -side * (joined ? width / 2 - 1.231 : kind === 'gable' && width > 6.3 ? 1.47 : 1.292)
  const outer = joined ? 1.11 : Math.min(1.39, width / 2 - 1.328)
  const reach =
    kind === 'solar' ? 0.634 : kind === 'gable' ? 0.827 : kind === 'pair' && width < 6 ? 0.689 : 1.172
  return { ...axis(origin, yaw), width, depth, garage, kind, seed, lift, bay, door, outer, reach, side }
}
export type House = ReturnType<typeof home>
export const garageCentre = (h: House) => (Math.sign(h.garage) * h.width + h.garage) / 2
export const wing = { x: -1.472, w: 5.412, d: 5.023 }

function plots(h: House) {
  const { at, yaw, width, depth, bay, side, outer, door, reach } = h
  const solid = [
    plot(at(0, -depth / 2), yaw, width, depth),
    plot(at(bay, 0.249), yaw, 1.537, 0.518),
    plot(at(door - side * (outer - 0.025), reach / 2), yaw, 0.121, reach),
    plot(at(door + side * (outer - 0.239), reach - 0.066), yaw, 0.119, 0.119),
  ]
  if (h.garage) solid.push(plot(at(garageCentre(h), -3.126), yaw, Math.abs(h.garage), 6.026))
  if (h.kind === 'court') solid.push(plot(at(wing.x, -depth - wing.d / 2), yaw, wing.w, wing.d))
  return solid
}

// Keep the three unpartitioned houses under their one mapped ID.
export type Fronts = Record<string, House | House[]>
export function closed(houses: Fronts) {
  return new Map<string, OpenFloor>(
    Object.entries(houses).map(([id, h]) => [
      id,
      { solid: Array.isArray(h) ? h.flatMap(plots) : plots(h), walks: [], ceilings: [] },
    ])
  )
}

// Fitted to the 2023 view from Otter Close, the reverse at Bead Road
// and the one-metre surface survey. The eastern finger wings point north.
export const lane = axis([-800.7, 3517], -0.515)
const p = lane.at
const y = lane.yaw
const reverse = y + Math.PI
const court = axis(p(36.172, -0.142), -0.456)

export const houses = {
  w389554544: home(p(3.012, -0.391), y, 6.114, 9.767, -3.422, 'solar', 12),
  w389554556: home(p(12.416, -0.286), y, 6.114, 9.867, -3.29, 'solar', 10),
  w389554566: home(p(21.82, -0.245), y, 6.114, 9.833, -3.29, 'solar', 8),
  w389554563: [0, 1, 2].map((i) =>
    home(court.at(4.178 + 8.457 * i, 0), court.yaw, 8.457, 5.419, 0, 'court', i)
  ),
  // The dormer pair shares one ridge despite the fall of the land.
  w389554554: home(p(3.057, 11.582), reverse, 6.04, 9.106, 3.38, 'dormer', 7, 0.098),
  w389554552: home(p(9.097, 11.582), reverse, 6.04, 9.106, -3.38, 'dormer', 5),
  w389554547: home(p(45.167, 13.197), reverse, 5.821, 8.769, -2.674, 'stock', 3),
  w389554545: home(p(53.877, 12.933), reverse, 6.251, 8.86, 0, 'stock', 1),
}
export const avalonWayGround = closed(houses)

export const lamps = [p(-5.29, 11.6), p(29.36, 10.65)]
export const cabinet = p(21.441, 10.463)
export const bead = p(25.391, 0.124)
export const yards: Yard = {
  paving: [
    { ring: plot(p(-1.634, 10.466), y, 3.004, 2.376), finish: 'castConcrete:#a89a86', y: 0.011 },
    { ring: plot(p(13.871, 10.636), y, 3.014, 2.045), finish: 'castConcrete:#ada18d', y: 0.011 },
    { ring: plot(p(6.05, 10.614), y, 12.173, 2.048), finish: 'aggregate:#856f55', y: 0.009 },
    { ring: plot(p(9.97, 0.123), y, 27.53, 1.141), finish: 'flags:#a79b86', y: 0.011 },
    { ring: plot(p(49.413, 11.915), y, 2.602, 2.694), finish: 'castConcrete:#b6a993', y: 0.01 },
  ],
  edges: [
    {
      kind: 'wall',
      line: [p(-3.427, 11.63), p(-9.884, 11.62)],
      height: 1.185,
      tint: '#ab8870',
      coping: '#b49476',
    },
    {
      kind: 'wall',
      line: [p(19.058, 0.341), p(22.182, 0.423)],
      height: 0.649,
      tint: '#c4a678',
      coping: '#d6b37d',
    },
    {
      kind: 'wall',
      line: [p(25.453, -0.553), p(25.412, -9.61)],
      height: 0.826,
      tint: '#dcbd87',
      coping: '#d8b990',
    },
    {
      kind: 'privet',
      line: [p(21.964, 10.651), p(30.965, 11.258)],
      height: 0.578,
      depth: 0.612,
      tint: '#657535',
    },
  ],
  shrubs: [
    [...p(1.028, 9.787), 0.619, '#65743d'],
    [...p(2.613, 9.849), 0.866, '#5d7933'],
    [...p(3.397, 9.834), 0.698, '#677a36'],
    [...p(4.157, 9.913), 0.791, '#79963d'],
    [...p(5.37, 10.128), 0.975, '#728637'],
    [...p(6.776, 10.04), 0.881, '#75803e'],
    [...p(8.045, 10.007), 0.79, '#656b35'],
    [...p(10.294, 10.14), 0.71, '#6e853d'],
    [...p(-4.37, 10.339), 0.807, '#94a64c'],
    [...p(-5.35, 10.41), 0.884, '#92986d'],
    [...p(24.354, 0.604), 0.473, '#8984a0'],
    [...p(25.086, -0.666), 1.01, '#618653'],
    [...p(7.573, 0.427), 0.53, '#6c714e'],
    [...p(14.974, 0.495), 0.47, '#8b849b'],
    [...p(43.687, 11.923), 1.578, '#637634'],
    [...p(45.342, 11.664), 0.852, '#7d8446'],
  ],
}
const { walls, solids } = guards(yards)
export const margins = { [-1]: [2.71, 4.013], 1: [3.19, 4.67] } as const
const way = 'w375514456'
export default {
  bounds: [-814, 3508, -753, 3555],
  homes: [...avalonWayGround.keys()],
  ways: [way],
  unraised: [way],
  kerbs: { [way]: { [-1]: [[0, ...margins[-1]]], 1: [[0, ...margins[1]]] } },
  walls,
  solids: [
    ...solids,
    ...bushes(yards),
    ['lamp-west', post(lamps[0], 0.193), 5.571],
    ['lamp-east', post(lamps[1], 0.193), 5.571],
    ['cabinet', plot(cabinet, y, 0.627, 0.363), 1.135],
    ['bead', plot(bead, y, 0.098, 1.171), 1.019],
  ],
  trees: [[...p(-4.281, 11.168), 5.501, 3.43]],
} satisfies PlacePlan
