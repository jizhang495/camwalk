import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// Nos.33–41 stand along the west side. April Cottage looks up Green End
// from the inside of the bend. Keep the signed paths past both ends open.
export const pair: Vec2 = [3535.36, -2427.97]
export const pairYaw = Math.atan2(7.94, 5.05)
export const harvest: Vec2 = [3541.79, -2437.95]
export const harvestYaw = Math.atan2(14.86, 8.77)
export const north: Vec2 = [3552.14, -2455.74]
export const northYaw = Math.atan2(6.54, 3.68)
export const april: Vec2 = [3544.59, -2409.71]
export const aprilYaw = Math.atan2(2.44, -12.83)
export const wing: Vec2 = [3555.23, -2463.96]
export const wingYaw = Math.atan2(5.55, 3.82)
export const second: Vec2 = [3528.26, -2404.75]
export const secondYaw = Math.atan2(-9.79, -10.26)
const w = frameAt(wing, wingYaw),
  s = frameAt(second, secondYaw)
export const buddleia = w(1.813, 0.938)
const p = frameAt(pair, pairYaw),
  h = frameAt(harvest, harvestYaw)
const n = frameAt(north, northYaw),
  a = frameAt(april, aprilYaw)
const flags = 'flags:#afa08f'
export const yard: Yard = {
  paving: [
    { ring: [p(-0.041, 0.021), p(9.373, 0.029), p(9.424, 1.884), p(-0.056, 0.571)], finish: flags, y: -0.012 },
    {
      ring: [h(0.041, 0.022), h(17.174, 0.024), h(17.172, 1.626), h(0.034, 1.496)],
      finish: 'aggregate:#9a9283',
      y: -0.015,
    },
    { ring: [n(0.022, 0.017), n(7.334, 0.026), n(7.113, 1.881), n(0.002, 1.689)], finish: flags, y: -0.011 },
    {
      ring: [a(2.275, 0.014), a(3.216, 0.015), a(3.116, 3.932), a(2.325, 3.947)],
      finish: 'flags:#b1ada0',
      y: -0.014,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [w(1.213, 2.216), w(8.973, 2.267)],
      height: 1.693,
      depth: 0.234,
      tint: 'stock:#dabd89',
      coping: 'stone:#8a745b',
    },
    {
      kind: 'leaves',
      line: [s(0.31, 3.512), s(3.781, 3.765), s(6.332, 3.694)],
      height: 1.837,
      depth: 1.12,
      tint: '#3b542c',
      sprays: 3.547,
    },
    {
      kind: 'wall',
      line: [p(9.558, -0.072), p(11.736, 0.036)],
      depth: 0.232,
      height: 1.71,
      tint: 'stock:#af6b4c',
      coping: 'stone:#896b5d',
    },
    {
      kind: 'board',
      line: [h(17.386, -0.116), h(20.382, -0.173)],
      depth: 0.11,
      height: 1.613,
      tint: '#bdbdb7',
    },
    {
      kind: 'wall',
      line: [a(13.481, -4.514), a(13.457, -8.095)],
      height: 0.617,
      depth: 0.207,
      tint: 'stock:#b0936f',
    },
    {
      kind: 'leaves',
      line: [a(13.083, -4.729), a(12.992, -8.326), a(11.116, -10.132)],
      height: 1.744,
      depth: 1.073,
      tint: '#38542a',
      sprays: 4.31,
    },
  ],
  shrubs: [
    [...buddleia, 1.846, '#597538'],
    [...w(3.112, 1.235), 1.492, '#476135'],
    [...s(4.961, 1.734), 1.627, '#466235'],
    [...p(10.179, -1.388), 2.036, '#506733'],
    [...p(11.089, -1.581), 2.399, '#445e27'],
    [...h(18.727, -1.316), 1.723, '#597336'],
    [...a(7.782, 0.949), 1.597, '#537135'],
    [...a(9.346, 0.924), 1.993, '#425d30'],
    [...a(12.227, 0.536), 0.796, '#4e672c'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3519, -2471, 3564, -2399],
  homes: ['w607106573', 'w211724289', 'w211724320', 'w211724317', 'w211724283', 'w211724318', 'w211724309'],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard)],
  trees: [
    [...h(18.89, -2.933), 6.838, 4.629],
    [...a(6.096, 1.699), 6.541, 5.396],
  ],
} satisfies PlacePlan
