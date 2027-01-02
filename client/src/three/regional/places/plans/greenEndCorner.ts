import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// D10 B185, Nos 1–5. Facing the homes, u runs from No 3 towards
// No 1. The wall is set obliquely, parallel to the new cycle track.
// Estimate depths from the diagonals and the roof spacing in
// https://www.geograph.org.uk/photo/5289306 JThomas, 18 Feb 2017.
export const yaw = Math.atan2(5, -5.1)
export const at = frameAt([1950.8, -2523.9], yaw)
export const wall = (u: number) => at(u, 12.62 + u * 0.119)
const red = 'brick:#a35c4b'
export const yards: Yard = {
  paving: [
    {
      ring: [at(-9.08, 1.11), at(-1.72, 1.47), at(-1.43, 0.72), wall(-1.43), wall(-9.08)],
      finish: 'herringbone:#966d52',
    },
    { ring: [at(-1.43, -0.08), at(7.14, -0.08), wall(7.14), wall(-1.43)], finish: 'aggregate:#aa9c8d' },
    {
      ring: [at(7.14, -0.08), at(13.59, -0.08), at(13.63, -6.37), at(15.64, -6.37), wall(15.64), wall(7.14)],
      finish: 'castConcrete:#948e83',
    },
    { ring: [at(15.64, -6.3), at(19.05, -6.3), wall(19.05), wall(15.64)], finish: 'aggregate:#a2978a' },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(-9.19, 0.59), wall(-9.19), wall(-6.11)],
      height: 1.41,
      depth: 0.74,
      tint: '#415635',
    },
    { kind: 'wall', line: [wall(2.53), wall(10.43)], height: 0.9, tint: red, coping: 'brick:#955040' },
    { kind: 'wall', line: [wall(14.69), wall(15.46)], height: 0.93, tint: red, coping: 'brick:#965341' },
    { kind: 'palings', line: [wall(15.44), at(15.41, 8.87)], height: 1.19, tint: '#806049' },
    { kind: 'board', line: [at(15.41, 8.87), at(15.41, -3.09)], height: 1.61, tint: '#866148' },
    {
      kind: 'wall',
      line: [wall(19.06), at(19.13, -4.67)],
      height: 1.18,
      tint: 'render:#d5c6ac',
      coping: 'brick:#b4775b',
    },
  ],
  // Both cars stand on the drives. Keep a route from each entrance
  // past the wall ends and onto the continuous public walk.
  cars: [
    { at: at(2.49, 7.53), yaw: yaw - 0.09, paint: 6, scale: 0.93 },
    { at: at(12.13, 5.89), yaw: yaw + Math.PI + 0.084, paint: 4, scale: 0.92 },
  ],
}
export default {
  bounds: [1930, -2555, 1978, -2516],
  ...guards(yards),
  trees: [[...at(4.82, 14.99), 6.26, 3.17, 'Betula']],
} satisfies PlacePlan
