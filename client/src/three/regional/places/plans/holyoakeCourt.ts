import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, bushes, post, thicketEnds, type Yard } from '../../yardPlan'

// Positive v points towards Whitehill Road from the line of the
// projecting wing. The pavement climbs about a metre to Elfleda Road.
export const yaw = Math.atan2(38, 21.6)
const s = Math.sin(yaw),
  c = Math.cos(yaw)
export const at = (u: number, v: number): Vec2 => [2718.4 + c * u + s * v, -797.1 - s * u + c * v]
export const steps = [
  [9.26, 1.63, 2.61, 0.005],
  [22.98, 1.61, 0.89, 0.094],
  [28.83, 1.56, 0.54, 0.094],
] as const
export const sign = at(49.69, 2.69)
export const street = at(50.05, 1.46)
export const back = at(43.15, 7.4)
// The lamp stands on the lawn behind the pavement, at the first steps.
export const lawnLamp: Vec2 = [2726.9453, -804.0252]
const cream = '#b2baa2'

export const yard: Yard = {
  paving: [
    {
      ring: [at(8.43, -0.946), at(10.13, -0.95), at(10.17, 5.22), at(8.43, 5.22)],
      finish: 'flags:#a09382',
      y: -0.014,
    },
    {
      ring: [at(21.98, -0.92), at(23.87, -0.91), at(23.92, 5.33), at(22.01, 5.26)],
      finish: 'flags:#ada399',
      y: -0.014,
    },
    {
      ring: [at(27.96, -0.92), at(29.68, -0.92), at(29.71, 5.29), at(27.93, 5.3)],
      finish: 'flags:#ac9f8b',
      y: -0.013,
    },
    {
      ring: [at(35.88, -0.92), at(37.69, -0.92), at(37.68, 5.32), at(35.88, 5.31)],
      finish: 'flags:#b2a893',
      y: -0.012,
    },
  ],
  // The short wall closes against the drive. The almost silver
  // shrubs turn the corner and the smaller red leaves show through.
  edges: [
    {
      kind: 'wall',
      line: [at(2.68, 2.42), at(-0.13, 1.85), at(-0.82, -3.16)],
      depth: 0.196,
      height: 0.698,
      tint: 'brick:#b7825b',
    },
    {
      kind: 'privet',
      line: [at(1.98, 1.34), at(0.19, 1.08), at(-0.21, -3.21)],
      height: 1.35,
      depth: 1.03,
      tint: '#657531',
    },
    { kind: 'leaves', line: [at(14.96, 0.01), at(19.73, 0.12)], height: 1.13, depth: 1.39, tint: '#70863e' },
    { kind: 'leaves', line: [at(30.44, 0.43), at(33.94, 0.43)], height: 0.81, depth: 1.11, tint: '#83a63d' },
    {
      kind: 'leaves',
      line: [at(38.56, 1.44), at(44.45, 1.37), at(46.73, 0.22)],
      depth: 1.28,
      height: 0.87,
      tint: cream,
    },
  ],
  shrubs: [
    [...at(20.44, 0.28), 0.91, '#87a14e'],
    [...at(24.12, 0.07), 1, '#79883e'],
    [...at(26.12, 0.16), 1.1, '#764439'],
    [...at(27.13, 0.24), 0.71, '#6c833c'],
    [...at(38.84, 0.09), 1.62, '#758056'],
    [...at(40.73, 0.34), 1.26, '#849063'],
    [...at(43.22, 0.41), 1.34, '#763f35'],
    [...at(44.93, 0.33), 1.27, '#8c875f'],
  ],
}
const fixed = guards(yard)
export default {
  bounds: [2714, -841, 2749, -795],
  trees: [
    // Young tree in the verge at the Elfleda Road corner.
    [2746.86, -832.12, 3.58, 2.24],
    [...at(42.53, 3.59), 10.18, 3.77],
    [...at(45.4, 3.18), 10.61, 3.4],
    [...at(47.56, 1.48), 10.84, 3.96],
  ],
  walls: fixed.walls,
  solids: [
    ...fixed.solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    ...steps.map(([u, w, v], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'steps-' + i,
      [at(u - w / 2, 0.02), at(u + w / 2, 0.02), at(u + w / 2, v), at(u - w / 2, v)],
      0.68,
    ]),
    ['restriction', post(sign), 3.44],
    ['lawn-lamp', post(lawnLamp, 0.16), 4.73],
    ['back', post(back), 2.82],
    ['name-left', post([street[0] - 0.17, street[1] + 0.46]), 1.11],
    ['name-right', post([street[0] + 0.17, street[1] - 0.46]), 1.11],
  ],
} satisfies PlacePlan
