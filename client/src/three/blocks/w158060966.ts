import { brunswickMansards, tile, type Front } from './brunswickMansards'
import type { BuildingDetail } from './types'

// North-facing strips, east to west as seen from Midsummer Common. The west
// end has the widest single panes and a pair of lights in the sloping storey.
// https://midsummercommon.org.uk/wp-content/uploads/2024/02/Midsummer-Common.pdf#page=21
const fronts: Front[] = [
  { lower: [0.22, 0.75], upper: [0.31, 0.73], frame: '#d9d6ca', door: '#845c44', pair: [1.36, 1.43] },
  { lower: [0.29, 0.75], upper: [0.23, 0.7], frame: '#dad9d3', door: '#515f6b', pair: [1.36, 1.3] },
  { lower: [0.37, 0.6], upper: [0.16, 0.88], frame: '#535658', door: '#54392b', pair: [1.33, 1.42] },
  {
    lower: [0.12, 0.61, 0.79],
    upper: [0.16, 0.51, 0.68],
    frame: '#e3e3df',
    door: '#283b39',
    pair: [1.42, 1.38],
  },
  { lower: [0.15, 0.82], upper: [0.14, 0.8], frame: '#85857a', door: '#53412f', pair: [1.45, 1.43] },
]
const wall = 'stock:#ebc8b2',
  eaves = 8.2

export default {
  id: 'w158060966',
  name: 'North Terrace five glazed fronts',
  partOf: 'w158060967',
  view: [907.697, -610.974, 912.764, -589.442, 3.9],
  wall,
  roof: tile,
  eaves,
  roofRise: 0,
  mass: (k, b) => brunswickMansards(k, b, wall, eaves, fronts),
} satisfies BuildingDetail
