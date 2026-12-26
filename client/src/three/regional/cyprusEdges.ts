import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Trees in the gardens of Cyprus Road and Marmora Road which the map lacks. Places, heights and
// spreads come from the Environment Agency 1 m height survey flown on 11 December 2019. No
// photograph shows them and no source names the species. `narrow` ones are taken for conifers,
// because they are dense and pointed in a winter survey.
type GardenTree = {
  at: Vec2
  h: number
  r: number
  clear: number
  girth: number
  narrow?: boolean
  way: string
}
export const cyprusTrees: GardenTree[] = [
  // Behind 13 and 15 Cyprus Road, the tallest of the block, and two behind 34.
  { at: [2247.4, 846.1], h: 13.6, r: 3.5, clear: 2.6, girth: 0.24, way: 'w4196803' },
  { at: [2192.1, 872.9], h: 9.6, r: 1.6, clear: 1, girth: 0.12, narrow: true, way: 'w4196803' },
  { at: [2187.9, 871.7], h: 8.9, r: 1.5, clear: 1, girth: 0.12, narrow: true, way: 'w4196803' },
  // Front gardens of 6 and 2 Marmora Road.
  { at: [2144.3, 937.9], h: 5.9, r: 2.5, clear: 1.7, girth: 0.12, way: 'w4196801' },
  { at: [2134.4, 932.6], h: 4.3, r: 1.7, clear: 1.6, girth: 0.09, way: 'w4196801' },
]
export const cyprusEdges = cyprusTrees.map(({ at: [x, z], girth, way }, i) => ({
  ...boundarySpan([x - girth, z], [x + girth, z], 'square'),
  id: way + '-garden-tree-' + i,
  height: 3,
}))
