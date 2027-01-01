import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Quad, type Yard } from '../../yardPlan'
import { institute, newtonYaw } from './mathsCentre'

// Newton Institute w12861842, September 2024. The opening in the north
// face is 2.33 m east of the end of w135774065. Carry the paving across
// the gap. Leave the whole 1.64 m way open beside the first flower bed.
export const fence = [
  institute(6.41, -13.49),
  institute(6.41, -16.91),
  institute(12.8, -16.91),
  institute(12.8, -13.49),
]
export const tabletWall = [institute(0.34, 18.13), institute(0.34, 21.66), institute(5.89, 21.66)]
const shrub = (u: number, v: number, s: number, tint: string): [number, number, number, string] => [
  ...institute(u, v),
  s,
  tint,
]

export const borders: Yard = {
  shrubs: [
    shrub(-12.53, -14.39, 0.82, '#486336'),
    shrub(-11.73, -14.24, 1.13, '#ac9c52'),
    shrub(-10.9, -14.35, 0.93, '#698042'),
    shrub(-10.22, -14.36, 1.06, '#879150'),
    shrub(-9.47, -14.25, 0.85, '#55673e'),
    shrub(-6.03, -14.49, 0.81, '#768046'),
    shrub(-5.22, -14.47, 1.17, '#687e40'),
    shrub(-4.28, -14.36, 0.92, '#526b44'),
    shrub(-3.52, -14.32, 1.13, '#60703e'),
    shrub(-2.71, -14.34, 0.87, '#556935'),
    shrub(-0.07, -14.38, 0.9, '#506337'),
    shrub(0.83, -14.3, 0.99, '#a99035'),
    shrub(1.31, -14.65, 0.72, '#7a9035'),
  ],
  bins: [7.22, 8.14, 9.06, 10.94].map((u, i): [number, number, number, string] => [
    ...institute(u, -14.31),
    newtonYaw + Math.PI,
    i === 3 ? '#474d4c' : '#344a3a',
  ]),
  edges: [
    {
      kind: 'hedge',
      line: [institute(-7.56, 13.38), institute(-4.98, 13.38)],
      depth: 1,
      height: 0.97,
      tint: '#566a37',
    },
    {
      kind: 'hedge',
      line: [institute(3.59, 13.701), institute(5.64, 13.701)],
      depth: 0.407,
      height: 1.06,
      tint: '#627344',
    },
  ],
}

// Faulkes Gatehouse w31775561, August 2024. All stands and light
// columns are outside the mapped paths w31775522, w135774065 and cycle way.
export const gateYaw = -0.178,
  gate = frameAt([-974.87, -653.5], gateYaw)
export const rackYaw = gateYaw - Math.PI / 2
export const rack = [-3.95, -5.04, -6.13, -7.22, -8.31].map((v) => gate(10.69, v))
export const bike = gate(10.98, -4.19)
export const posts = [gate(8, -0.189), gate(14.62, -3.36), gate(-7.703, 0.084)]
export const call = gate(7.91, -5.03)
const yard = guards(borders)

export default {
  bounds: [-1009, -664, -956, -602],
  trees: [
    [...institute(-6.02, 15.08), 5.2, 4.7],
    [...institute(6.17, 18.46), 9.8, 7.9],
    [...institute(-9.27, -25.1), 2.4, 1.2],
    [...gate(10.24, 1.17), 5.61, 4.27],
    [...gate(12.17, 1.29), 5.36, 4.43],
  ],
  walls: [...yard.walls, ['bins', fence, 0.086, 2.14], ['inscription', tabletWall, 0.25, 1.4]],
  solids: [
    ...bushes(borders),
    ...yard.solids,
    ...rack.map((p, i): [string, Quad, number] => ['rack-' + i, plot(p, rackYaw, 0.05, 0.79), 0.81]),
    ['bicycle', plot(bike, rackYaw, 0.33, 1.81), 1.09],
    ...posts.map((p, i): [string, Quad, number] => ['light-' + i, plot(p, gateYaw, 0.21, 0.21), 0.99]),
    ['call', plot(call, gateYaw, 0.21, 0.21), 3.36],
  ],
} satisfies PlacePlan
