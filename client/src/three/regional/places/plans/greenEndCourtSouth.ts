import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// D10 B291, the older terrace faces the new house across a narrow gate.
// Use the visible gap, stepped front and depth of the mapped side wall.
// The boards on the pavement side turn with the bend in Green End Road.
// https://www.onthemarket.com/details/15752959/
// https://media.onthemarket.com/properties/9997945/1337734220/document-0.pdf
export const origin: Vec2 = [1999.3, -1753.5]
export const yaw = Math.atan2(15.2, -13.5)
const at = frameAt(origin, yaw)
export const left = -7.142,
  step = -4.415,
  right = -1.18,
  back = -7.294
export const recess = -0.543,
  front = 0.583
export const greenEndSouthWalls = {
  w1302276753: {
    corners: 6,
    ring: [
      at(left, back),
      at(left, recess),
      at(step, recess),
      at(step, front),
      at(right, front),
      at(right, back),
    ].flat(),
  },
}
const boards = '#bc926e'
export const pickets = [at(5.071, 1.842), at(5.061, 7.117)]
export const gardens: Yard = {
  paving: [
    {
      ring: [at(-12.677, -9.732), at(-12.625, 1.397), at(-8.351, 3.531), at(-7.273, 2.781), at(-7.273, -9.746)],
      finish: 'herringbone:#af9071',
    },
    {
      ring: [at(-3.435, front), at(-3.448, 5.518), at(-2.251, 5.939), at(-2.013, front)],
      finish: 'flags:#b69d7f',
    },
    {
      ring: [at(-1.096, -0.174), at(-1.091, 6.251), at(-0.065, 6.612), at(-0.071, -0.172)],
      finish: 'flags:#9e917b',
    },
    {
      ring: [at(-0.04, 0.132), at(-0.04, 6.616), at(4.8, 8.248), at(4.793, 0.133)],
      finish: 'looseGravel:#b9a277',
    },
    {
      ring: [at(-0.044, 1.28), at(-0.044, 1.811), at(3.601, 1.811), at(3.601, 1.28)],
      finish: 'flags:#a79b83',
      y: -0.006,
    },
    {
      ring: [at(3.579, 0.02), at(3.758, 8.239), at(4.779, 8.243), at(4.777, 0.026)],
      finish: 'flags:#a79b83',
      y: -0.007,
    },
  ],
  edges: [
    { kind: 'palings', line: [at(-8.209, 3.333), at(-3.527, 4.884)], height: 1.043, tint: boards },
    { kind: 'palings', line: [at(-2.166, 5.326), at(-1.101, 5.666)], height: 1.043, tint: boards },
    { kind: 'palings', line: [at(-1.104, 5.684), at(-1.196, 0.671)], height: 1.679, tint: '#947c60' },
    { kind: 'board', line: [at(-1.16, -0.238), at(-0.018, -0.238)], height: 1.956, tint: '#46543b' },
    {
      kind: 'privet',
      line: [at(5.094, 0.435), at(5.077, 1.947)],
      height: 2.023,
      depth: 0.559,
      tint: '#4e6127',
    },
  ],
  shrubs: [
    [...at(1.355, 0.984), 0.343, '#657b37'],
    [...at(2.845, 0.997), 0.46, '#656a2d'],
    [...at(5.014, 1.608), 1.243, '#617634'],
    [...at(5.206, 3.381), 0.712, '#899034'],
    [...at(4.934, 2.374), 0.324, '#7c763e'],
    [...at(4.921, 4.527), 0.279, '#54652f'],
    [...at(4.887, 5.387), 0.304, '#657341'],
    [...at(7.301, 2.633), 0.569, '#4f6d35'],
  ],
}
const garden = guards(gardens)
export default {
  bounds: [1993, -1765, 2011, -1735],
  homes: ['w1302276753'],
  walls: [...garden.walls, ['pickets', pickets, 0.086, 1.036]],
  solids: [...garden.solids, ...bushes(gardens)],
} satisfies PlacePlan
