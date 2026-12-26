import type { Vec2 } from '../../../../geo'
import { bushSolids, storeSolids, type Store } from '../../cromwellStoresPlan'
import type { PlacePlan } from '../../places'
import { guards, type Yard } from '../../yardPlan'

// Behind the odd side of Cromwell Road from 39 to 83B, up to the lane w359825691.
//
// Behind 47 to 53 the stores, sheds and the tree over the garden of 49 are read from a photograph
// taken from straight above (https://www.rightmove.co.uk/properties/166484015, September 2025), to
// about half a metre. The stores behind 43 to 47, their heights, the bushes and the other trees are
// measured in the Environment Agency 1 m height survey flown on 11 December 2019. The tall tree behind 69 is also
// in https://www.rightmove.co.uk/properties/169347572 (November 2025), and trees still line the lane
// in a view from the air of April 2025 (https://www.rightmove.co.uk/properties/160092956). The
// bare tree and the shrubs beside 77 are in https://www.geograph.org.uk/photo/7122638 (19 March 2022).
// Doors, colours and the boards behind 77 to 83B are estimates.
const lane = -1.88,
  street = 1.21
/**
 * The way from Cromwell Road to Clara Rackham Street, w102777189, between 53 and 55. That photograph shows tarmac
 * up to the hedge of 53 and a strip of blocks in it, 20 by 3.2 m. The road there runs 3 m nearer to 53 than the mapped
 * line, with planting and parked cars under that line. The line stays open here, so those are left out.
 */
const line: [from: Vec2, to: Vec2] = [
    [1996.5, 133.7],
    [1938.8, 110.4],
  ],
  long = Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1])
/** Metres along that way and to its right, which is the north side. */
const beside = (along: number, off: number): Vec2 => {
  const [x, z] = [(line[1][0] - line[0][0]) / long, (line[1][1] - line[0][1]) / long]
  return [line[0][0] + x * along - z * off, line[0][1] + z * along + x * off]
}
export const tarmac = [
    [3, -1.7],
    [3, -5.4],
    [20, -5.8],
    [22.5, -6.6],
    [41.6, -6.6],
    [41.6, -1.7],
  ].map(([a, b]) => beside(a, b)),
  strip = [
    [15, -1.4],
    [15, -4.6],
    [35, -4.6],
    [35, -1.4],
  ].map(([a, b]) => beside(a, b)),
  kerb = [
    [3, -4.75],
    [3, -4.88],
    [41.6, -4.88],
    [41.6, -4.75],
  ].map(([a, b]) => beside(a, b))
export const stores: Store[] = [
  // 49, across the foot of the garden, and the one at the lane beside it
  {
    at: [1960.8, 147.1],
    yaw: -0.363,
    size: [8.9, 4.4, 2.5],
    wall: 'render:#b9b4a8',
    doors: 0,
    paint: '#e4e1d8',
  },
  { at: [1959.7, 138.6], yaw: lane, size: [3.3, 6, 3], wall: 'render:#dcd8cd', doors: 1, paint: '#e4e1d8' },
  // 47 and 45, both open to the lane
  {
    at: [1957.4, 160],
    yaw: -Math.PI / 2,
    size: [11, 5, 2.8],
    wall: 'gault:#b7a076',
    doors: 4,
    paint: '#8d9a94',
  },
  {
    at: [1958.2, 170.6],
    yaw: -1.4,
    size: [5.6, 5.4, 2.5, 3.1],
    wall: 'render:#d9d4c6',
    doors: 2,
    paint: '#5f6f63',
  },
  // 43, turned to the house
  { at: [1964.6, 179.2], yaw: 1.1, size: [4.4, 6.2, 2.5], wall: 'gault:#b7a076', doors: 1, paint: '#e4e1d8' },
]
export const yard: Yard = {
  sheds: [
    {
      at: [1969.7, 146.4],
      yaw: -0.363,
      size: [4.2, 2.2, 2, 2.35],
      walls: 'matte:#6f6354',
      roof: 'matte:#4c4d4e',
    },
    // Boarded, with a flat roof, at the lane beside the stores of 49
    {
      at: [1956.9, 141.5],
      yaw: lane,
      size: [2.6, 3.6, 2.3, 2.5],
      walls: 'matte:#75695a',
      roof: 'matte:#4c4d4e',
    },
    {
      at: [1957.9, 130.7],
      yaw: street,
      size: [2.1, 3.3, 2, 2.4],
      walls: 'matte:#5d554a',
      roof: 'matte:#4c4d4e',
    },
  ],
  edges: [
    // Growth between the back gardens of Clara Rackham Street and the lane
    { kind: 'leaves', line: [[1949.5, 160.5], [1948.6, 178], [1947.4, 193.5]], height: 2.7, depth: 0.8, tint: '#4f6b3c' }, // prettier-ignore
    // Shrubs along the north side of Clara Rackham Street, from the gable of 77 to 81
    { kind: 'leaves', line: [[2007.2, 60.1], [1999, 56.6], [1991.4, 53.3]], height: 1.6, depth: 1.3, tint: '#6b7a48' }, // prettier-ignore
    { kind: 'board', line: [[2003.8, 43.9], [1997.2, 42.3]], height: 1.8, tint: '#8a7558' }, // prettier-ignore
    // Behind 83 to 83B
    { kind: 'board', line: [[1970.3, 42.2], [1967, 40.8], [1966.6, 35.6]], height: 1.8, tint: '#7d6c56' }, // prettier-ignore
    { kind: 'board', line: [[1970.1, 24.3], [1965.2, 26.8]], height: 1.8, tint: '#8a7558' }, // prettier-ignore
  ],
  shrubs: [
    [2013.2, 62.5, 1, '#aab39a'],
    [2011.2, 61.7, 0.8, '#8a9470'],
    // Bushes in the back gardens
    [1986.3, 75.2, 1.8, '#5d7f45'],
    [1978.5, 83, 1.8, '#6f8a45'],
    [1973.7, 81, 1.7, '#4f7038'],
    [1982.2, 90.2, 1.6, '#7f9061'],
    [1979, 100, 1.4, '#5d7f45'],
    [1968.5, 150, 2, '#6f8a45'],
    [1967, 157, 1.9, '#5d7f45'],
    [1967.5, 170.2, 1.7, '#7f9061'],
    [1979, 184, 1.3, '#6f8a45'],
    [1971, 189, 1.8, '#4f7038'],
    [1976, 190.2, 1.5, '#8c9a55'],
    [1967.5, 192.3, 1.4, '#5d7f45'],
  ],
}

export default {
  bounds: [1946, 23, 2015, 195],
  ways: ['w102777189'],
  trees: [
    [1986, 86.4, 11, 3.6],
    [1980.6, 79, 11, 3.4],
    [1979.4, 72.2, 8.2, 3.4],
    [2003, 56, 7.6, 4.4, 'Betula'],
    [1955, 144.6, 13.6, 4.4],
    [1965, 144.5, 5, 5.6],
    [1953.9, 183.4, 10.3, 3.6],
    [1953.8, 189.4, 9.1, 3.4],
    [1980.4, 194, 6.2, 3.4],
    [1979.8, 189, 4.2, 2.6],
  ],
  walls: guards(yard).walls,
  solids: [...guards(yard).solids, ...storeSolids(stores), ...bushSolids(yard)],
} satisfies PlacePlan
