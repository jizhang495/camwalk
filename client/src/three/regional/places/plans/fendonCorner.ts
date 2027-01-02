import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// The directly facing side of Fendon Road from the western zebra.
// Stations run southwest along the mapped pavement. Estimates from
// https://www.geograph.org.uk/photo/6564545 (9 August 2020).
const at = frameAt([2143.1, 2772.5], -2.15216)
const brick = 'brick:#985d45'
export const verge: Yard = {
  edges: [
    {
      kind: 'board',
      line: [[2156.97, 2770.93], [2152.23, 2772.48], at(-0.86, -2.24), at(4.88, -2.24)],
      height: 1.56,
      tint: '#ab7f59',
    },
    { kind: 'privet', line: [at(9.15, -2.41), at(14.1, -2.41)], height: 1.55, tint: '#566039' },
    { kind: 'palings', line: [at(14.26, -2.38), at(15.61, -2.38)], height: 1.33, tint: '#e8e6dd' },
    {
      kind: 'wall',
      line: [at(15.8, -2.35), at(22.52, -2.35)],
      height: 1.16,
      tint: brick,
      coping: 'brick:#785a4a',
    },
    {
      kind: 'privet',
      line: [at(22.53, -2.61), at(24.75, -2.61), at(29.3, -10.81)],
      height: 1.66,
      tint: '#44512c',
    },
    { kind: 'leaves', line: [at(31.72, -3.01), at(38.24, -3.24)], height: 1.48, tint: '#49542e' },
    { kind: 'wall', line: [at(32.61, -2.28), at(38.64, -2.28)], height: 0.61, tint: brick },
  ],
  paving: [
    {
      ring: [at(4.99, -1.04), at(8.86, -1.04), at(16.27, -11.81), at(10.58, -12.53)],
      finish: 'herringbone:#ac9480',
    },
    {
      ring: [at(14.16, -2.41), at(15.76, -2.41), at(22.68, -12.39), at(20.85, -12.47)],
      finish: 'flags:#b3ada6',
    },
    {
      ring: [
        at(24.91, -1.04),
        at(31.49, -1.04),
        at(35.63, -9.84),
        at(34.4, -9.89),
        at(34.62, -15.54),
        at(30.24, -15.31),
      ],
      finish: 'aggregate:#8b877e',
    },
  ],
  cars: [parked(at(30.62, -6.22), at(29.3, -3.56), 1, 0.88)],
}
export default {
  bounds: [2123, 2770, 2158, 2811],
  homes: ['w172946395', 'w172946404', 'w172946393'],
  ...guards(verge),
  trees: [
    [2152.27, 2775.81, 6.52, 5.37, 'Acer'],
    [2156.16, 2772.93, 8.17, 6.62, 'Acer'],
    [2148.82, 2776.62, 4.82, 4.21, 'Acer'],
    [2127.34, 2804.53, 7.02, 6.71, 'Acer'],
  ],
} satisfies PlacePlan
