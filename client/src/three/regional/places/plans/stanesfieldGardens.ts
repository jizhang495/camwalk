import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, type Yard } from '../../yardPlan'

// Distances along a front then towards the street. The matched views
// place the side gates, meter boxes and rails. Tree sizes and the
// continuation of the garden edges out of shot are estimates.
function front(x: number, z: number, dx: number, dz: number) {
  const yaw = Math.atan2(-dz, dx)
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return Object.assign((u: number, v: number): Vec2 => [x + c * u + s * v, z - s * u + c * v], { yaw })
}

export const eight = front(2725.8, -679.4, -6.5, 0.5)
export const row = front(2757.1, -706.9, 6.6, -0.6)
export const garage = front(2768.2, -683.2, -6.5, 0.7)
export const passage = front(2807.3, -711.2, 26.5, -2.4)
export const extension = front(2846.9, -690.3, -6.6, 0.6)
export const casement = front(2845, -714.8, 6.6, -0.7)
export const door = front(2871.6, -692.7, -6.4, 0.6)
const stores = front(2881.2, -718.1, 6.6, -0.7)
export const terrace = front(2892.4, -719.3, 26.4, -2.4)
const end = front(2923.7, -721.9, 6.4, -0.7)
const close = front(2785, -754.3, 6.6, -0.6)
export const court = front(2894.5, -649.1, -4.9, 0.4)

// Light timber rails beside both doors on 44 and 46. The taller
// plants alternate with a low clipped line under the casements.
export const rails: [number, number, number][] = [
  [-12.63, -9.27, 1.99],
  [-6.29, -2.87, 1.99],
  [0.16, 3.59, 2.14],
  [6.29, 9.91, 2.14],
]
const sage = '#bfc674'
const burgundy = '#804832'
const brown = '#76604d'
const brick = 'brick:#a56145:#d49363:0.27'

export const yard: Yard = {
  paving: [
    {
      ring: [eight(0.21, 0.02), eight(9.99, 0.04), eight(10.08, 5.28), eight(0.18, 5.33)],
      finish: 'aggregate:#958370',
      y: -0.018,
    },
    {
      ring: [eight(0.28, 0.12), eight(6.34, 0.04), eight(6.34, 0.91), eight(0.2, 1.08)],
      finish: 'flags:#978980',
      y: -0.01,
    },
    {
      ring: [row(-2.04, 0.01), row(0.09, 0.01), row(0.12, 6.81), row(-2.03, 6.86)],
      finish: 'herringbone:#b8946d',
      y: -0.019,
    },
    {
      ring: [garage(-3.97, 0), garage(1.49, 0), garage(1.48, 5.58), garage(-4.02, 5.46)],
      finish: 'herringbone:#a37c61',
      y: -0.016,
    },
    {
      ring: [passage(5.12, 0.03), passage(8.26, 0.03), passage(8.28, 0.96), passage(5.11, 0.94)],
      finish: 'flags:#afa38f',
      y: -0.013,
    },
    {
      ring: [extension(-0.1, 0.02), extension(9.72, 0.02), extension(9.78, 5.49), extension(-0.08, 5.52)],
      finish: 'aggregate:#c4aa8a',
      y: -0.018,
    },
    {
      ring: [casement(6.53, 0.05), casement(10, 0.09), casement(10.18, 6.61), casement(6.52, 6.59)],
      finish: 'flags:#b8ac97',
      y: -0.012,
    },
    {
      ring: [door(-2.66, -0.08), door(2.14, 0.02), door(2.16, 0.9), door(-2.66, 1.04)],
      finish: 'flags:#8a8172',
      y: -0.011,
    },
    {
      ring: [stores(6.52, 0.03), stores(9.22, 0.03), stores(9.19, 6.33), stores(6.54, 6.35)],
      finish: 'herringbone:#ab9273',
      y: -0.012,
    },
    {
      ring: [terrace(-1.46, 0.11), terrace(0.06, 0.08), terrace(0.11, 6.36), terrace(-1.4, 6.36)],
      finish: 'flags:#b19f86',
      y: -0.012,
    },
    // The path curves around the lawn at 47 before reaching the footway.
    {
      ring: [
        end(-1.83, 0.05),
        end(5.51, 0.04),
        end(5.6, 6.42),
        end(3.16, 6.31),
        end(2.84, 4.54),
        end(2.39, 3.59),
        end(1.67, 2.77),
        end(0.69, 2.02),
        end(-1.74, 1.41),
      ],
      finish: 'herringbone:#bd9976',
      y: -0.012,
    },
    // Paving continues past both ends of the mapped turning arm. Keep
    // the texture below the road, and the lighter entrance flags above.
    {
      ring: [court(-14.6, 2.2), court(13.08, 2.2), court(13.1, 18.25), court(-14.6, 18.45)],
      finish: 'herringbone:#b4927a',
      y: -0.02,
    },
    {
      ring: [court(-13.8, -0.18), court(13.08, -0.08), court(13.12, 2.84), court(-13.83, 2.64)],
      finish: 'flags:#c7b9a6',
      y: -0.011,
    },
    {
      ring: [court(12.53, 2.32), court(23.71, 2.28), court(23.66, 6.3), court(12.47, 6.46)],
      finish: 'flags:#bda990',
      y: -0.011,
    },
    {
      ring: [court(13.16, 3.99), court(13.09, 20.02), court(10.79, 20), court(10.88, 3.91)],
      finish: 'flags:#b7ab97',
      y: -0.01,
    },
    {
      ring: [close(-12.5, 5.12), close(25.81, 5.21), close(25.87, 18.96), close(-12.5, 19.3)],
      finish: 'asphalt:#8c8882',
      y: -0.023,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [eight(0.15, 0.37), eight(0.15, 5.25)],
      height: 2.58,
      depth: 0.92,
      tint: '#a4c987',
    },
    {
      kind: 'privet',
      line: [eight(0.29, 5.07), eight(3.57, 5.13)],
      height: 1.43,
      depth: 0.79,
      tint: '#a7c97e',
    },
    { kind: 'palings', line: [eight(9.99, -0.18), eight(10.01, 5.28)], height: 0.87, tint: brown },
    { kind: 'palings', line: [row(-2.18, -0.2), row(-2.08, 6.67)], height: 0.91, tint: '#88735a' },
    { kind: 'board', line: [garage(-5.1, -0.37), garage(-3.85, -0.29)], height: 1.82, tint: '#755240' },
    { kind: 'board', line: [passage(12.1, -0.6), passage(13.32, -0.6)], height: 1.94, tint: '#64432e' },
    {
      kind: 'privet',
      line: [passage(16.66, 0.56), passage(16.82, 4.26)],
      height: 1.49,
      depth: 0.75,
      tint: '#607e49',
    },
    {
      kind: 'privet',
      line: [extension(-0.28, 0.29), extension(-0.26, 5.05)],
      height: 1.55,
      depth: 0.64,
      tint: '#557638',
    },
    {
      kind: 'wall',
      line: [extension(9.84, -2.18), extension(9.81, 5.07)],
      height: 0.95,
      tint: brick,
      coping: '#b3a893',
    },
    { kind: 'board', line: [casement(6.61, 0.14), casement(7.99, -0.1)], height: 2, tint: '#3f3a32' },
    {
      kind: 'privet',
      line: [casement(0.34, 0.41), casement(0.39, 6.39)],
      height: 1.52,
      depth: 0.62,
      tint: '#6e893e',
    },
    { kind: 'board', line: [door(-1.18, -0.17), door(0.04, -0.09)], height: 1.94, tint: '#9f886d' },
    { kind: 'board', line: [stores(9.17, 6.1), stores(10.39, 6.07)], height: 0.95, tint: '#6c594b' },
    { kind: 'palings', line: [stores(10.39, 6.07), stores(11.32, 6.06)], height: 0.95, tint: '#695949' },
    { kind: 'leaves', line: [end(5.89, 0.59), end(5.98, 5.75)], height: 0.84, depth: 0.64, tint: '#8ba854' },
    { kind: 'board', line: [court(-2.84, -0.24), court(-0.43, -0.26)], height: 1.84, tint: '#916748' },
    { kind: 'board', line: [court(10.1, -1.66), court(12.61, -1.66)], height: 1.84, tint: '#825b3d' },
    ...rails.map(([a, b, v]) => ({
      kind: 'privet' as const,
      line: [court(a + 0.19, v - 0.51), court(b - 0.21, v - 0.49)],
      height: 0.59,
      depth: 0.67,
      tint: sage,
    })),
  ],
  shrubs: [
    [...row(0.61, 0.64), 0.61, '#a3a447'],
    [...row(1.35, 0.56), 0.88, '#b2a944'],
    [...row(2.19, 0.62), 0.62, '#968a40'],
    [...row(3.03, 0.56), 0.91, '#849341'],
    [...row(3.76, 0.72), 0.58, '#a69956'],
    [...row(4.36, 0.58), 0.48, '#7e854e'],
    [...casement(3.68, 0.42), 0.63, '#909940'],
    [...door(-3.91, 0.32), 0.7, burgundy],
    [...stores(5.98, 0.32), 0.48, '#9d5655'],
    [...stores(8.39, 0.41), 0.62, '#899048'],
    [...stores(9.15, 0.4), 0.56, '#869751'],
    [...terrace(9.56, 3.41), 2.53, '#587034'],
    [...terrace(8.96, 5.03), 0.71, sage],
    [...end(-2.31, 1.91), 1.83, '#578143'],
    [...end(-0.26, 3.8), 1.37, '#699644'],
    [...end(3.71, 0.59), 0.77, '#829453'],
    [...end(4.82, 0.68), 0.76, '#8f6544'],
    [...end(6.03, 1.78), 1.08, '#809340'],
    ...[0.46, 1.12, 1.82, 2.53, 6.88, 7.61, 9.24].map((u, i): [number, number, number, string] => [
      ...court(u, 1.53),
      0.68 + (i % 3) * 0.078,
      i % 2 ? '#bfb84d' : '#9fb238',
    ]),
    [...court(0.62, 0.94), 0.96, '#869f39'],
    [...court(7.97, 0.81), 0.55, burgundy],
    [...court(9.02, 1.04), 0.91, '#94a649'],
    [...court(-3.91, 0.77), 1.26, '#799344'],
  ],
  bins: [
    [...row(-3.46, 3.8), row.yaw, '#355637'],
    [...row(-2.76, 3.73), row.yaw, '#393c40'],
    [...court(11.58, -0.31), court.yaw, '#343639'],
    [...court(11.63, 0.49), court.yaw, '#1e456b'],
    [...court(11.6, 1.26), court.yaw, '#4e6930'],
  ],
}

const fixed = guards(yard)
export default {
  bounds: [2715, -752, 2932, -646],
  trees: [
    [...passage(8.87, 5.14), 7.6, 5.4],
    [...terrace(10.56, 5.54), 6.22, 4.61],
    [...end(0.92, 4.63), 5.54, 3.89],
    [...close(-3.42, -3.26), 6.86, 4.56],
    [...court(-2.08, -5.87), 8.82, 4.31],
  ],
  walls: [
    ...fixed.walls,
    ...rails.map(([a, b, v], i): [string, Vec2[], number, number] => [
      'rail-' + i,
      [court(a, v), court(b, v)],
      0.096,
      0.56,
    ]),
  ],
  solids: [...fixed.solids, ...bushes(yard)],
} satisfies PlacePlan
