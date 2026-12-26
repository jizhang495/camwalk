import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'
import { trunks } from '../../yorkPlanting'

// The car court west of Bury Court, the paths to its doors and what grows round it.
//
// No photograph was found. The Environment Agency 1 m height survey of 11 December 2019 shows
// the open court, the two groups of trees, the shrubs before the west front and between the flats
// and the railway, and the line of boards along the west side. The survey lies about 1.5 m
// further east than the outlines and is moved by that here. The mapped lane into the court and
// the doors of ../../streets/w3987065.ts give the paths. The surface, the bays, the cars, the bins
// and the kind of each plant are estimates.

/** Metres along the lane into the court from its west end, then to the south of it. */
export const court = (s: number, t: number): Vec2 => [
  1732 + 0.9967 * s - 0.0811 * t,
  147.2 + 0.0811 * s + 0.9967 * t,
]
const [grey, blue] = ['#3d4246', '#2f5f97']

export const yard: Yard = {
  paving: [
    {
      ring: [court(0.6, -3), court(21.2, -3), court(21, 7.8), court(0.4, 7.8)],
      finish: 'asphalt:#aaa7a1',
      y: -0.004,
    },
    {
      ring: [court(21.2, -2.6), court(23, -2.6), court(23, 2.6), court(21.1, 2.6)],
      finish: 'asphalt:#aaa7a1',
      y: -0.004,
    },
    // From the pavement to the doors on the west side, then to the one on Stone Terrace
    { ring: [[1760.6, 138.5], [1774.7, 139.4], [1774.6, 140.9], [1760.5, 140]], finish: 'flags:#bdb6a8', y: 0.006 }, // prettier-ignore
    { ring: [[1759.2, 151.1], [1770.5, 152.2], [1770.3, 153.7], [1759, 152.6]], finish: 'flags:#bdb6a8', y: 0.006 }, // prettier-ignore
    { ring: [[1777.3, 122.8], [1778.8, 123], [1778.6, 124.9], [1777.1, 124.7]], finish: 'flags:#bdb6a8', y: 0.006 }, // prettier-ignore
  ],
  edges: [
    { kind: 'board', line: [[1725.6, 130.6], [1724.3, 156.4], [1733.9, 157.7]], height: 1.8, tint: '#857359' }, // prettier-ignore
    { kind: 'hedge', line: [[1794.6, 134.5], [1791.4, 145], [1787, 155]], height: 1.9, tint: '#5a7740', depth: 1.3 }, // prettier-ignore
  ],
  shrubs: [
    // West front, on both sides of the paths
    [1766.6, 142.6, 2, '#587a4c'],
    [1765.2, 144.6, 1.5, '#6f8a45'],
    [1773.3, 133.4, 1.1, '#7f9061'],
    [1772.7, 137, 1.3, '#5d7f45'],
    [1772.1, 143.4, 1, '#7a8d3c'],
    [1769.2, 149.4, 1.3, '#5d7f45'],
    [1768.6, 156.2, 1.1, '#7f9061'],
    // Between the court and Stone Street, below the tall tree
    [1748, 132.4, 1.7, '#5d7f45'],
    // Between the garden fence and the pavement
    [1749.6, 135.4, 1.5, '#587a4c'],
    [1751.75, 131, 1.6, '#4f7038'],
    [1750.9, 137.6, 2, '#6f8a45'],
    [1736.6, 137, 2.1, '#6f8a45'],
    [1732, 151.8, 1.4, '#7f9061'],
    // East side, towards the railway
    [1786.6, 136.4, 1.6, '#5d7f45'],
    [1784.4, 149.6, 1.4, '#7f9061'],
  ],
  cars: [
    parked(court(3.6, 5.3), court(3.6, 9), 1),
    parked(court(8.6, 5.4), court(8.6, 9), 6, 0.94),
    parked(court(16.1, 5.3), court(16.1, 1), 3),
  ],
  bins: [0, 0.75, 1.5, 2.25].map((s, i) => [...court(18.2 + s, -2.4), Math.PI + 0.08, i % 2 ? blue : grey]),
}
const { walls, solids } = guards(yard)

export default {
  bounds: [1723, 121, 1796, 160],
  ways: ['w933247722'],
  trees: [
    [1728.4, 143.4, 10.8, 6.4],
    [1724.9, 142.4, 7, 4.2],
    [1732.2, 136.4, 5.6, 4.6],
    [1731.6, 142.2, 6.6, 3.8],
    [1750, 139.6, 10.2, 6.6],
    [1752.2, 143.6, 7.4, 4],
    [1725.8, 156, 6.6, 4],
  ],
  walls,
  solids: [...solids, ...trunks(yard.shrubs!)],
} satisfies PlacePlan
