import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Hills Road over the guided busway. N Chadwick, 16 February 2019.
// https://www.geograph.org.uk/photo/6538019
// Measure along w89356175 from its junction with w89356182. Positive r
// faces the railway. The toe of the east wing meets the changing bearing
// of the busway 12 m south of the junction, 3.90 m from the carriage axis.
export const hillsRoadSoffit = 14.4
export const buswayYaw = -Math.atan2(17.7, 33.4)
const cos = Math.cos(buswayYaw)
const sin = Math.sin(buswayYaw)
const map = (s: number, r: number): Vec2 => [1184.5 + r * cos - s * sin, 1481.1 - r * sin - s * cos]

// Inside face stations and estimated upper edges. Stop under the skew
// north kerb. The left wall follows the slight divergence of w507356339.
type Station = [s: number, r: number, top: number]
export const cheeks: Station[][] = [
  [
    [-9.6, -5.6, 10.97],
    [0, -6.4, 13.68],
    [6, -5.85, 15.37],
    [16.3, -6.15, hillsRoadSoffit],
    [25, -6.37, hillsRoadSoffit],
    [34.65, -6.56, hillsRoadSoffit],
  ],
  [
    [-11.536, 5.111, 10.89],
    [0, 3.9, 13.91],
    [6, 3.9, 15.49],
    [8.4, 3.9, hillsRoadSoffit],
    [17, 3.9, hillsRoadSoffit],
    [26.79, 3.9, hillsRoadSoffit],
  ],
]

export const cheekDepth = 0.78
// At the upper crossing keep these ground-level solids below the deck.
const solids: NonNullable<PlacePlan['solids']> = []
cheeks.forEach((line, side) => {
  const depth = side ? cheekDepth : -cheekDepth
  line.slice(1).forEach(([t, v], i) => {
    const [s, r] = line[i]
    solids.push([
      (side ? 'east' : 'west') + i,
      [map(s, r), map(t, v), map(t, v + depth), map(s, r + depth)],
      i === 0 ? 2.24 : 3.85,
      'ground',
    ])
  })
})

// Keep landings and the lower walk out of the earth behind the wing.
// The adjacent rail reserve and the upper deck have their own guards.
solids.push(
  ['east-bank1', [map(-11.536, 5.78), map(-6, 5.27), map(-6, 11.55), map(-11.536, 11.55)], 1.45, 'ground'],
  ['east-bank2', [map(-6, 5.27), map(0, 4.61), map(0, 11.55), map(-6, 11.55)], 3.12, 'ground'],
  ['east-bank3', [map(0, 4.61), map(7.8, 4.61), map(2.1, 11.55), map(0, 11.55)], 4.2, 'ground']
)

export default { solids } satisfies PlacePlan
