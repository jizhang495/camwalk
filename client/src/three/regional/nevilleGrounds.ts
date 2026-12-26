import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Trees in the grounds of the six blocks of flats on Neville Road. The models draw them and
// navigation takes the trunks from here, so keep drawing code out of this file.
//
// The map has none of them. Middles, heights and spreads come from the Environment Agency 1 m
// survey flown on 11 December 2019, which misses bare twigs. No source names the species. Trees
// beside the carriageway belong to the street.

type Tree = { block: string; at: Vec2; h: number; r: number; clear: number; girth: number }
export const nevilleTrees: Tree[] = [
  // Lawn. The survey has the first crown right over path w171774820, so its trunk stands 1.5 m aside.
  { block: 'w171774853', at: [2191.2, 1667.9], h: 6.2, r: 2.6, clear: 1.9, girth: 0.12 },
  { block: 'w171774853', at: [2197, 1681.5], h: 7.8, r: 2.4, clear: 2, girth: 0.13 },
  // Behind the west side.
  { block: 'w171774818', at: [2168.5, 1659], h: 13.3, r: 4, clear: 2.8, girth: 0.24 },
  { block: 'w171774818', at: [2162, 1652.5], h: 14, r: 4.8, clear: 2.8, girth: 0.27 },
  { block: 'w171774818', at: [2174, 1643.5], h: 9.9, r: 2.3, clear: 2.2, girth: 0.15 },
  // North of 51–61 and beside the end unit of 75–85.
  { block: 'w171774854', at: [2178.5, 1618.5], h: 14.5, r: 3.4, clear: 2.8, girth: 0.24 },
  { block: 'w171774854', at: [2186, 1617], h: 14.1, r: 3.3, clear: 2.8, girth: 0.24 },
  { block: 'w171774816', at: [2196, 1621], h: 6.9, r: 2.7, clear: 1.9, girth: 0.13 },
  // Green round the corner block. The slim one is 2 m nearer the kerb in the survey, on the footway.
  { block: 'w171774840', at: [2257.2, 1607.1], h: 11.7, r: 2.2, clear: 2.6, girth: 0.17 },
  { block: 'w171774840', at: [2247, 1606], h: 9.2, r: 1.8, clear: 2.3, girth: 0.14 },
  { block: 'w171774840', at: [2232, 1619.5], h: 7.7, r: 2.4, clear: 2.1, girth: 0.13 },
  { block: 'w171774840', at: [2231.5, 1628.5], h: 8.4, r: 2, clear: 2.1, girth: 0.13 },
]
export const nevilleTrunks = nevilleTrees.map(({ block, at: [x, z], girth }, i) => ({
  ...boundarySpan([x - girth * 0.9, z], [x + girth * 0.9, z], 'square'),
  id: block + '-tree-' + i,
  height: 3,
}))
