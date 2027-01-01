import { planted, type Pale } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, post, thicketEnds, type Yard } from '../../yardPlan'

// Coordinates along each frontage and out into its garden. The views
// across the bend show different sides of the two houses.
export const evenYaw = Math.atan2(-0.1, -6)
export const oddYaw = Math.atan2(-1.9, 6.2)
export const even = frameAt([1956.9, -2101.8], evenYaw)
export const odd = frameAt([1943, -2129.2], oddYaw)

// Cordylines show in both the 2010 listing and the 2019 street view.
// The taller forked head is just behind the clipped hedge.
export const palms = [
  { at: odd(2.68, 1.08), high: 3.32, scale: 1.69 },
  { at: odd(2.34, 5.97), high: 3.05, scale: 2.17 },
  { at: odd(2.95, 5.88), high: 2.73, scale: 2.12 },
  { at: odd(-2.84, -3.35), high: 3.36, scale: 1.65 },
]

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
  paving: [
    {
      ring: [even(3.9, 0.03), even(5.06, 0.03), even(5.06, 7.34), even(3.9, 7.2)],
      finish: 'asphalt:#d4c9b6',
      y: 0.013,
    },
    {
      ring: [even(7.65, -1), even(11.46, -1), even(11.46, 8.34), even(7.65, 7.69)],
      finish: 'pavement:#c7b69f',
    },
  ],
  edges: [
    // No. 178, Radcliffe & Rust. Only the side of the drive is closed.
    // https://www.onthemarket.com/details/14565097/
    {
      kind: 'leaves',
      tint: '#839e4d',
      height: 2.64,
      depth: 0.96,
      sprays: 12,
      line: [even(0.04, 0.06), even(0.04, 6.49)],
    },
    // Continue the hedge down the inside bend up to the gate at No. 173.
    {
      kind: 'privet',
      tint: '#6e8939',
      height: 1.08,
      depth: 0.62,
      line: [
        [1936.34, -2126.26],
        [1940.18, -2123.78],
      ],
    },
    {
      kind: 'board',
      tint: '#8c806e',
      height: 1.82,
      line: [even(6.02, -1), even(6.94, -1)],
    },
    {
      kind: 'board',
      tint: '#a05b37',
      height: 1.76,
      line: [even(6.96, -1), even(7.92, -1)],
    },
    {
      kind: 'board',
      tint: '#938576',
      height: 1.86,
      line: [even(7.95, -1), even(12.15, -1), even(13.5, -0.19)],
    },
    {
      kind: 'board',
      tint: '#867d71',
      height: 1.86,
      line: [odd(-4.56, -1.8), odd(-0.05, -1.8)],
    },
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
    [...even(10.19, -2.07), 3.84, '#71823d'],
    [...even(11.75, -2.76), 2.42, '#566735'],
    [...odd(-2.41, -0.78), 1.08, '#57703b'],
    [...odd(-1.69, -0.91), 1.37, '#615e2d'],
    [...odd(5.47, 1.22), 0.73, '#6b7733'],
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
    parked(even(9.04, 2.4), even(9.06, -1.4), 1, 0.99),
    parked([1925.97, -2115.75], [1928.76, -2118.61], 4, 0.94),
    parked([1954.81, -2121.82], [1953.58, -2118.02], 0, 0.91),
  ],
  bins: [[...even(6.46, 0.02), evenYaw, '#474745']],
}

const { walls, solids } = guards(yard)
export default {
  bounds: [1923, -2135, 2011, -2097],
  walls: [...walls, ...planted([], pales).walls],
  solids: [
    ...solids,
    ...bushes(yard),
    ...thicketEnds(yard),
    ...palms.map(({ at, high }, i): [string, ReturnType<typeof post>, number] => [
      'stem-' + i,
      post(at, 0.16),
      high,
    ]),
    ['trellis-left', plot(odd(0.39, 0.48), oddYaw, 0.053, 0.96), 2.35],
    ['trellis-right', plot(odd(1.81, 0.48), oddYaw, 0.053, 0.96), 2.35],
  ],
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
