import { bushSolids, storeSolids, type Store } from '../../cromwellStoresPlan'
import type { PlacePlan } from '../../places'
import { guards, type Yard } from '../../yardPlan'

// Back gardens of 48 to 70 Cromwell Road, up to the lane w27047642, and trees behind 72 to 114.
// Garages, sheds, trees and bushes are measured in the Environment Agency 1 m height survey flown on
// 11 December 2019. The store behind 70 stands 1.5 m south of its place there, or it would reach
// into the mapped lane. The three bushes before 62 are in a view from above the street
// (https://www.rightmove.co.uk/properties/90063207, listing of November 2026). The survey shows no
// fences, so the boards run halfway between two pairs from the rooms behind the houses to the lane.
// They and the garage doors are estimates.
const lane = 1.17
export const stores: Store[] = [
  { at: [2040.4, 136.9], yaw: 2.7, size: [8, 3.6, 2.8], wall: 'gault:#b7a076', doors: 2, paint: '#7f8f86' },
  {
    at: [2041.2, 143],
    yaw: Math.PI / 2,
    size: [6.4, 5.2, 2.5],
    wall: 'render:#d5d0c2',
    doors: 2,
    paint: '#e4e1d8',
  },
  {
    at: [2046.5, 163.9],
    yaw: 1.825,
    size: [3, 12, 2.8, 3.2],
    wall: 'gault:#a8946c',
    doors: 1,
    paint: '#5d7166',
  },
  { at: [2048.4, 167], yaw: 1.825, size: [2.7, 5.6, 2.2], wall: 'render:#d9d4c6', doors: 1, paint: '#e4e1d8' },
  { at: [2059.2, 173.9], yaw: 2.356, size: [5.2, 5, 2.4], wall: 'gault:#b7a076', doors: 2, paint: '#8d9a94' },
]
const [oak, pale, grey] = ['#8a7558', '#96836a', '#7d6c56']
const boards = (tint: string, line: [number, number][], height = 1.75) => ({
  kind: 'board' as const,
  line,
  height,
  tint,
})
export const yard: Yard = {
  edges: [
    // 70, 68, 66 and 64, from the lane beside 70
    boards(oak, [[2020.6, 129.6], [2021.9, 126.5], [2036.3, 133.2]], 1.8), // prettier-ignore
    boards(grey, [
      [2021.2, 135.5],
      [2037.6, 142.4],
    ]),
    boards(oak, [
      [2019.6, 140.3],
      [2038.4, 147.3],
      [2046.2, 146.8],
    ]),
    boards(pale, [
      [2022.6, 146.8],
      [2047, 148.7],
    ]),
    boards(oak, [
      [2020.4, 152.4],
      [2048.4, 153.6],
    ]),
    // 62, 60, 58 and 56
    boards(grey, [
      [2023.2, 158.8],
      [2050.3, 156.7],
    ]),
    boards(oak, [
      [2022.9, 163.7],
      [2024.6, 166.3],
      [2051.4, 159.6],
    ]),
    boards(pale, [
      [2030, 170.1],
      [2053.6, 164.1],
    ]),
    boards(oak, [
      [2030.1, 176.2],
      [2055.6, 168.9],
    ]),
    // 54, 52, 50 and 48
    boards(grey, [
      [2033.6, 181.7],
      [2055.6, 170.5],
    ]),
    boards(oak, [
      [2033, 190],
      [2053.4, 175.5],
    ]),
    boards(grey, [
      [2043.8, 188.6],
      [2056.4, 176],
    ]),
    boards(oak, [
      [2046.9, 191.7],
      [2060.6, 178],
    ]),
  ],
  sheds: [
    {
      at: [2047.4, 155.2],
      yaw: lane + 0.4,
      size: [2.2, 3, 2, 2.3],
      walls: 'matte:#8f7a5c',
      roof: 'matte:#5c5a56',
    },
  ],
  shrubs: [
    // Three clipped bushes before the windows of 62
    [2005.5, 157.6, 0.95, '#6b8a3e'],
    [2005.3, 158.9, 1, '#6b8a3e'],
    [2003.9, 159.4, 1.05, '#6b8a3e'],
    // Back gardens
    [2024.5, 134.4, 0.9, '#7f9061'],
    [2032.5, 136.6, 1.3, '#5d7f45'],
    [2023.5, 140.3, 1.4, '#6f8a45'],
    [2026, 149.2, 1.5, '#4f7038'],
    [2047.6, 150.4, 1.6, '#5d7f45'],
    [2043.5, 159.2, 1, '#8c9a55'],
    [2033.2, 162.5, 1.6, '#6f8a45'],
    [2035.8, 162.3, 1.5, '#5d7f45'],
    [2037.5, 182.3, 1.2, '#7f9061'],
    [2047.5, 176.2, 1.2, '#5d7f45'],
    [2043, 185.1, 1.2, '#6f8a45'],
  ],
}

export default {
  bounds: [2001, 126, 2063, 193],
  trees: [
    [2077.1, 55, 10.7, 3],
    [2045, 118, 4.8, 2.8],
    [2034.6, 117.6, 4.1, 2.8],
    [2077.6, 35, 4.5, 2.8],
    [2028, 157.5, 4.6, 3],
    [2022.2, 156, 4.2, 2.6],
    [2039.6, 171.2, 5.2, 3.2],
    [2036, 190, 3.2, 2.6],
    [2044.5, 81.5, 3.3, 2.6],
    [2060, 43.5, 3.2, 2.4],
    [2067.5, 41.5, 3.1, 2.4],
    [2033.5, 109.5, 3.2, 2.4],
  ],
  walls: guards(yard).walls,
  solids: [...guards(yard).solids, ...storeSolids(stores), ...bushSolids(yard)],
} satisfies PlacePlan
