import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Small trees with bronze leaves between the parking spaces of the row of 2005 on
// Malta Road. Their look and height come from https://www.geograph.org.uk/photo/6927553
// (October 2020), where the crowns stand before the middle of the row. The map lacks
// them, so the number and the exact places are estimates.
export const maltaWay = 'w4196800'
export const maltaTrees: { at: Vec2; h: number; r: number }[] = [
  { at: [2157.5, 832.4], h: 4.3, r: 1.8 },
  { at: [2151.8, 849.5], h: 4.7, r: 2 },
  { at: [2146.2, 866.6], h: 4.1, r: 1.7 },
]
export const maltaGirth = 0.09
export const maltaEdges = maltaTrees.map(({ at: [x, z] }, i) => ({
  ...boundarySpan([x - maltaGirth, z], [x + maltaGirth, z], 'square'),
  id: maltaWay + '-tree-' + i,
  height: 3,
}))
