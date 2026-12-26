import type { Kit } from '../kit'
import { broadTree } from './castleEndTrees'
import { maltaGirth, maltaTrees, maltaWay } from './maltaEdges'

// Crowns of the trees on Malta Road. Their places and trunks are in maltaEdges.ts,
// where walkers find them before the street is drawn.
const leaf = ['#8d5b49', '#7f7a4e', '#9c6750', '#878256']

export function paintMaltaTrees(k: Kit, way: string) {
  if (way !== maltaWay) return
  for (const { at, h, r } of maltaTrees)
    broadTree(k, {
      at,
      h,
      r,
      girth: maltaGirth,
      clear: 1.95,
      tints: leaf,
      bark: '#645a50',
      limbs: 13,
      sprays: 46,
      size: 0.42,
      tight: 0.85,
    })
}
