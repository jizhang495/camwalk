import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Street trees of Cromwell Road which the map lacks. Each stands behind the east kerb
// in a bed of low shrubs. The third one and its bed are seen in
// https://www.geograph.org.uk/photo/6744157 (2012), and one by 60, which the map has, in
// https://www.rightmove.co.uk/properties/90063207 (2026).
// The Environment Agency 1 m height survey flown on 11 December 2019 gives the places. It
// misses the bare twigs at the top, so the heights are estimates.
export const cromwellTrees: { way: string; segment: number; at: Vec2; h: number; r: number }[] = [
  { way: 'w824240993', segment: 9, at: [2054.2, 13.3], h: 7.6, r: 2.7 },
  { way: 'w1014648364', segment: 0, at: [2024.9, 78], h: 5.8, r: 1.9 },
  { way: 'w1014648364', segment: 0, at: [2010.2, 111.2], h: 7.3, r: 2.7 },
]
export const girth = 0.15
export const cromwellEdges = cromwellTrees.map(({ at: [x, z] }, i) => ({
  ...boundarySpan([x - girth, z], [x + girth, z], 'square'),
  id: 'w824240993-tree-' + i,
  height: 3,
}))
