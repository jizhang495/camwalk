import { brunswickMansards, tile, type Front } from './brunswickMansards'
import type { BuildingDetail } from './types'

// Three plots on the 2016 Council plan, set ahead of the two adjoining
// houses at the east end. Use the same material at the party wall.
// https://cambridge.gov.uk/media/1752/midsummer-common-site-map.pdf
const fronts: Front[] = [
  { lower: [0.21, 0.69], upper: [0.24, 0.73], frame: '#e8e6dc', door: '#495665', pair: [1.35, 1.38] },
  { lower: [0.25, 0.75], upper: [0.19, 0.74], frame: '#b9b8ad', door: '#654e41', pair: [1.45, 1.37] },
  { lower: [0.28, 0.63, 0.81], upper: [0.26, 0.69], frame: '#dfded9', door: '#444e45', pair: [1.24, 1.41] },
]
const wall = 'stock:#eed1ba',
  eaves = 8.1

export default {
  id: 'w158060959',
  name: 'North Terrace east mansards',
  partOf: 'w158060967',
  view: [932.42, -604.004, 935.613, -589.491, 3.8],
  wall,
  roof: tile,
  eaves,
  roofRise: 0,
  mass: (k, b) => brunswickMansards(k, b, wall, eaves, fronts),
} satisfies BuildingDetail
