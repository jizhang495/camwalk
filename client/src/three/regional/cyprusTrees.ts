import type { Kit } from '../kit'
import { broadTree } from './castleEndTrees'
import { cyprusTrees } from './cyprusEdges'

// Crowns of the garden trees of Cyprus Road and Marmora Road. Their places and trunks are in
// cyprusEdges.ts, where walkers find them before the street is drawn.
const leaf = ['#6f8a55', '#5f7a49', '#7f9863', '#76904f'],
  needles = ['#4f6646', '#465c40', '#5a7150']

export function paintCyprusTrees(k: Kit, way: string) {
  for (const tree of cyprusTrees)
    if (tree.way === way)
      broadTree(k, {
        at: tree.at,
        h: tree.h,
        r: tree.r,
        clear: tree.clear,
        girth: tree.girth,
        tints: tree.narrow ? needles : leaf,
        bark: '#675d51',
        limbs: tree.narrow ? 13 : 12,
        sprays: tree.r > 3 ? 62 : 44,
        size: tree.r > 3 ? 0.68 : 0.48,
        tight: 0.8,
      })
}
