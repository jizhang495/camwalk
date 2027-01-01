import type { PlacePlan } from '../../places'
import { wayFrame } from '../../sturtonEdges'
import { bushes, guards, type Yard } from '../../yardPlan'

// Only the foregrounds at 48 and 50, recorded in the July 2012
// and August 2010 advertisements. Later kerb and path geometry takes
// precedence. Do not carry the parking strips across the footway.
// https://www.rightmove.co.uk/house-prices/details/be083264-e78c-4b42-9fe9-c602691ae59b
// https://www.rightmove.co.uk/house-prices/details/44d1906d-c28a-402d-a6e4-b0fd088dd87e
const position = wayFrame([
  [2990, -566.3],
  [2977, -565.2],
])
const p = (s: number, d: number) => position(s, d).at
const gravel = 'aggregate:#ba9e77'
const pad = 'flags:#b4a898'
export const yard: Yard = {
  paving: [
    {
      ring: [p(-2.49, -0.88), p(0.406, -0.88), p(0.46, 9.17), p(-2.49, 6.21)],
      finish: 'herringbone:#ac7363',
      y: -0.017,
    },
    {
      ring: [p(0.21, 1.46), p(2.32, 1.37), p(2.31, 9.35), p(0.29, 9.33)],
      finish: 'herringbone:#ac7363',
      y: -0.015,
    },
    { ring: [p(2.4, 1.58), p(6.51, 1.63), p(6.47, 9.37), p(2.48, 9.36)], finish: gravel, y: -0.017 },
    { ring: [p(6.52, 1.64), p(13.17, 1.42), p(13.14, 9.35), p(6.56, 9.37)], finish: gravel, y: -0.017 },
    ...[6.76, 8.41, 10.14].map((x) => ({
      ring: [p(x, 1.53), p(x + 0.62, 1.53), p(x + 0.62, 9.35), p(x, 9.35)],
      finish: pad,
      y: -0.012,
    })),
    {
      ring: [p(12.97, -0.41), p(15.58, -0.47), p(15.72, 9.42), p(12.97, 9.36)],
      finish: 'asphalt:#938778',
      y: -0.014,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [p(-2.17, 1.49), p(-2.21, 5.98), p(-0.52, 7.64)],
      height: 1.69,
      depth: 0.82,
      tint: '#789248',
    },
    { kind: 'privet', line: [p(16.09, 1.81), p(16.12, 9.01)], height: 1.77, depth: 0.87, tint: '#698646' },
  ],
  shrubs: [
    [...p(3.08, 0.77), 0.41, '#709443'],
    [...p(4.63, 0.91), 0.66, '#869c45'],
    [...p(5.47, 0.89), 0.43, '#617739'],
    [...p(6.36, 0.69), 0.44, '#769356'],
    [...p(7.45, 0.82), 0.89, '#5d8231'],
    [...p(8.32, 0.79), 0.61, '#7b9943'],
    [...p(9.16, 0.88), 0.54, '#668948'],
    [...p(9.94, 0.81), 0.61, '#739250'],
  ],
}
const fixed = guards(yard)
export default {
  bounds: [2972, -576, 2993, -564],
  walls: fixed.walls,
  solids: [...fixed.solids, ...bushes(yard)],
} satisfies PlacePlan
