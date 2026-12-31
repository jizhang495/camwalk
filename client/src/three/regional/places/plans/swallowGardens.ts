import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, type Yard } from '../../yardPlan'

// Measured along the paved, unkerbed stretch of w306837101, positive across
// towards the even numbers. The last 10 m form a narrow turning court.
// https://www.geograph.org.uk/photo/7201330
// https://www.saundersboston.co.uk/our-work/view%2Cswallow-gardens_48.htm
const lane: Vec2[] = [
  [1718.5, -1546.3],
  [1694.2, -1585.1],
]
const at = (s: number, side: number) => offset(lane, s, side)
const apron = (a: number, b: number, l: number, r: number) => ({
  ring: [at(a, l), at(b, l), at(b, r), at(a, r)],
  finish: 'herringbone:#ada097',
  y: -0.0115,
})
export const court: Yard = {
  paving: [
    apron(2.8, 14.35, -3.63, 3.88),
    apron(14.35, 22.61, -11.52, 11.67),
    apron(22.61, 31.62, -11.52, 5.92),
    apron(31.62, 34.21, -4.42, 5.28),
    apron(34.21, 43.08, -4.24, 14.89),
    apron(43.08, 55.36, -3.49, 3.16),
  ],
  edges: [
    { kind: 'board', line: [at(13.7, -12.95), at(13.7, -4.19)], height: 1.76, tint: '#746252' },
    { kind: 'board', line: [at(14.44, 4.93), at(14.44, 12.1)], height: 1.76, tint: '#6f594a' },
    {
      kind: 'board',
      line: [at(55.71, -3.16), at(55.71, 3.13), at(50.66, 3.13)],
      height: 1.83,
      tint: '#705c49',
    },
    { kind: 'hedge', line: [at(15.18, 5.08), at(21.72, 5.08)], depth: 0.77, height: 0.83, tint: '#536038' },
  ],
  shrubs: [
    [...at(9.94, -3.46), 1.31, '#757343'],
    [...at(12.19, -3.99), 1.12, '#685d45'],
    [...at(30.78, -5.91), 1.64, '#687f38'],
    [...at(30.74, -4.7), 1.18, '#76843d'],
    [...at(23.05, 5.04), 1.45, '#583e2d'],
    [...at(23.92, 4.92), 1.09, '#67763e'],
    [...at(28.07, 4.52), 0.78, '#778541'],
    [...at(54.98, -2.41), 1.83, '#70843e'],
  ],
  cars: [
    parked(at(25.01, -5.83), at(25.01, -10.56), 4, 0.96),
    parked(at(38.28, 11.92), at(33.96, 11.92), 7, 0.98),
  ],
  bins: [[...at(54.16, 0.05), Math.atan2(24.3, 38.8), '#343a37']],
}
export default {
  bounds: [1686, -1597, 1722, -1545],
  ways: ['w306837101'],
  // EA composite, scattered first returns around 7.8 m beside the west bays.
  // The smaller tree seen in both street photos stands in the planting strip
  // beside No. 1. Its location, species and spread are estimates.
  trees: [
    [1692.69, -1562.82, 7.78, 6.85],
    [...at(28.71, -4.57), 5.61, 5.83],
  ],
  ...guards(court),
} satisfies PlacePlan
