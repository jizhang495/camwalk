import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// East side of Hardwick Street, w3997882. Measure south from the centre
// of Newnham Croft Street. The mapped north gable blocks the junction and
// the west wall reaches into the footway. Follow the roof edges and rear
// returns on the EA 1 m composite (2022), allowing for the eaves.
const at = frameAt([-585.3, 881.6], Math.atan2(-82.9, -7.8))
export const start = 7.56,
  end = 87.38,
  front = 5.22,
  back = 12.81

// From and to along the street, depth from its axis, estimated low eaves.
export const returns = [
  [10.96, 13.83, 21.34, 2.91],
  [17.67, 20.72, 16.01, 4.68],
  [23.7, 26.28, 16.59, 4.49],
  [28.85, 34.53, 17.43, 4.66],
  [37.75, 42.54, 15.67, 4.71],
  [47.23, 50.85, 16.95, 3.17],
  [51.4, 55.12, 14.78, 4.84],
  [55.87, 59.12, 16.72, 4.48],
  [63.66, 66.68, 16.36, 4.57],
  [67.04, 69.62, 18.12, 4.69],
  [72.7, 75.29, 16.51, 4.19],
  [79.66, 85.65, 16.34, 4.33],
]

export const terrace = [
  at(start, -front),
  at(end, -front),
  at(end, -back),
  ...returns
    .slice()
    .reverse()
    .flatMap(([a, b, depth]) => [at(b, -back), at(b, -depth), at(a, -depth), at(a, -back)]),
  at(start, -back),
]
export const hardwickTerraceWalls = { corners: 50, ring: terrace.flat() }

export default { homes: ['w174759673'] } satisfies PlacePlan
