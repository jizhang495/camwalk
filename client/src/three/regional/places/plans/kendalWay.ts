import { planted, type Pale } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { bushes, guards, parked, thicketEnds, type Yard } from '../../yardPlan'

// John Sutton, 22 April 2019, https://www.geograph.org.uk/photo/6128683.
// The low timber pales show through the foot of the clipped hedge. Stop
// each run at the drive, outside the front gardens drawn by w4008212.
export const pales: Pale[] = [
  {
    line: [
      [1955, -2118.37],
      [1956.69, -2118.27],
    ],
    tint: '#827662',
  },
  {
    line: [
      [1967.35, -2119.26],
      [1969.1, -2119.73],
      [1971.3, -2120.82],
    ],
    tint: '#988469',
  },
  {
    line: [
      [1930.18, -2117.92],
      [1933.33, -2116.11],
    ],
    tint: '#9b978c',
  },
]

export const yard: Yard = {
  edges: [
    {
      kind: 'privet',
      tint: '#8aaa57',
      height: 1.69,
      depth: 0.84,
      line: [
        [1955.2, -2118.81],
        [1960, -2118.53],
        [1965, -2118.66],
        [1967.42, -2119.52],
      ],
    },
    // The open ground south of 97 in Hugh Venables' August 2014 view.
    // Keep the low boundary. The temporary hoarding has no later support.
    // https://www.geograph.org.uk/photo/4337850
    {
      kind: 'leaves',
      tint: '#708749',
      height: 0.83,
      depth: 0.9,
      line: [
        [2004.34, -2116.11],
        [2006.25, -2114.08],
        [2009.74, -2113.01],
      ],
    },
  ],
  shrubs: [
    [1957.24, -2120.25, 2.83, '#658545'],
    [1957.92, -2121.08, 1.74, '#506937'],
    [1959.54, -2122.38, 2.75, '#938d55'],
    [1967.57, -2120.16, 1.47, '#516435'],
    [1968.58, -2120.38, 0.83, '#7e9345'],
    [1931.4, -2116.03, 1.03, '#566630'],
    [1932.65, -2115.68, 1.36, '#42562c'],
    [1938.55, -2110.32, 3.18, '#713234'],
    [1939.17, -2110.1, 1.75, '#535f37'],
    [2000.79, -2132.1, 1.16, '#6b7c39'],
    [2001.29, -2133.23, 1.61, '#486033'],
    [2007.8, -2114.1, 1.04, '#875840'],
  ],
  cars: [
    parked([1925.97, -2115.75], [1928.76, -2118.61], 4, 0.94),
    parked([1954.81, -2121.82], [1953.58, -2118.02], 0, 0.91),
  ],
}

const { walls, solids } = guards(yard)
export default {
  bounds: [1923, -2135, 2011, -2108],
  walls: [...walls, ...planted([], pales).walls],
  solids: [...solids, ...bushes(yard), ...thicketEnds(yard)],
  // Estimate the individual stems from the photographed crowns. The
  // taller tree on the inside bend also shows in the EA height survey.
  trees: [
    [1966, -2108.35, 12.5, 10.6],
    [1910, -2125, 9.1, 7.8],
    [1914.27, -2128.76, 10.6, 7.4],
    [1907.6, -2137.52, 8.7, 6.8],
    [1922.8, -2139.8, 7.8, 5.5],
    [2004.5, -2134.35, 8.1, 6.3],
  ],
} satisfies PlacePlan
