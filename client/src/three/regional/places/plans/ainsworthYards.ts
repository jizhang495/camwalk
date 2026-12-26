import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'
import { trunks } from '../../yorkPlanting'

// The yards round 72A Ainsworth Street and the ground beside Chancellors Court.
//
// Undated photographs of the flats, https://www.rightmove.co.uk/properties/167440616 (online on
// 26 December 2026), show the upright blue-green boards south of them, a grey lamp, wheeled bins,
// a car along the front and the garden to the east: slabs through a lawn up to a blue-green door,
// and a tall hedge. The Environment Agency 1 m height survey of 11 December 2019 shows both yards
// flat and open, with one low stack in the east one. It has no hedge in the garden yet.
// A photograph of the gate at 78 on https://capturingcambridge.org (online by 2021) shows the
// yard behind it and the pipes on the end wall of 80.
// Surfaces, the gate beside 72A and the cars in the yards are estimates.
const tar = 'asphalt:#9d9a96',
  slabs = 'flags:#b9b2a5',
  teal = '#4497a6'

export const yard: Yard = {
  paving: [
    // From the gate at 78 to the yard which ../../../blocks/w37654910.ts lays
    { ring: [[1684.4, 226.9], [1690.6, 224.9], [1700.35, 224.2], [1700.1, 233.3], [1689.4, 232.15], [1684.25, 231.65]], finish: tar, y: 0.01 }, // prettier-ignore
    // East of 72A as far as the railway
    {
      ring: [
        [1727, 224.7],
        [1741.2, 225.6],
        [1740.3, 236.6],
        [1725.6, 235.2],
      ],
      finish: tar,
      y: 0.01,
    },
    { ring: [[1725.6, 235.2], [1740.3, 236.6], [1739.4, 248], [1724.6, 246.1], [1725, 240.6]], finish: tar, y: 0.01 }, // prettier-ignore
    {
      ring: [
        [1741.2, 225.6],
        [1755.8, 227],
        [1750.2, 238.4],
        [1740.3, 236.6],
      ],
      finish: tar,
      y: 0.01,
    },
    {
      ring: [
        [1740.3, 236.6],
        [1750.2, 238.4],
        [1745.2, 248.6],
        [1739.4, 248],
      ],
      finish: tar,
      y: 0.01,
    },
    // Garden of the flats
    { ring: [[1756.75, 207.75], [1759.3, 208], [1759.2, 209], [1756.65, 208.75]], finish: slabs, y: 0.012 }, // prettier-ignore
    { ring: [[1757.6, 208.85], [1758.4, 208.93], [1757.3, 218.2], [1756.5, 218.1]], finish: slabs, y: 0.012 }, // prettier-ignore
  ],
  edges: [
    { kind: 'palings', line: [[1726.75, 224.4], [1734, 225.55], [1741.3, 225.45], [1743.2, 225.3], [1756.1, 226.8]], height: 2.05, tint: teal }, // prettier-ignore
    {
      kind: 'leaves',
      line: [
        [1760.6, 208.6],
        [1759.6, 218],
      ],
      height: 2.6,
      depth: 1.2,
      tint: '#48673a',
    },
  ],
  shrubs: [
    [1756.9, 210.6, 0.8, '#6d8a4a'],
    [1756.2, 215.8, 0.9, '#7f9061'],
    // South of the flats, before the boards
    [1746.2, 224.5, 1.1, '#5d7f45'],
    [1750.4, 224.9, 1, '#6f8a45'],
    // Inside the yard behind 78, and along the end of the garden of 72
    [1687.4, 226, 1.5, '#587a4c'],
    [1697.6, 211.4, 2.3, '#5d7f45'],
    [1700.2, 211.6, 2.1, '#6f8a45'],
    [1702.6, 211.4, 2.2, '#4f7038'],
  ],
  cars: [
    parked([1745.05, 209.3], [1743.9, 219], 0, 0.94),
    parked([1692.7, 230.9], [1700, 231.75], 6),
    parked([1730.9, 239.4], [1730.4, 246], 1),
    parked([1734.3, 239.7], [1733.8, 246], 6, 0.94),
  ],
  bins: [
    [1747.55, 204.6, -Math.PI / 2 - 0.11, '#2f5f97'],
    [1747.63, 203.95, -Math.PI / 2 - 0.11, '#4f7f45'],
  ],
}
/** A stack under a sheet against nothing in the east yard, 1.7 m high. */
export const stack: { at: Vec2; yaw: number; size: [number, number, number] } = {
  at: [1735.4, 235],
  yaw: -0.09,
  size: [1.8, 8.4, 1.7],
}
export const lamp: Vec2 = [1742.3, 221.3]
/** Ground between the lane and the bed before the flats, in the blocks of the lane. */
export const wedge: Vec2[] = [
  [1741.7, 212.7],
  [1743.4, 212.9],
  [1742, 222.7],
  [1740.4, 220.2],
  [1738.5, 218.8],
]
const { walls, solids } = guards(yard)

export default {
  bounds: [1680, 203, 1763, 250],
  walls,
  solids: [
    ...solids,
    ...trunks(yard.shrubs!),
    ['stack', [[1734.1, 239.1], [1735.9, 239.3], [1736.7, 230.9], [1734.9, 230.7]], 1.7], // prettier-ignore
  ],
} satisfies PlacePlan
