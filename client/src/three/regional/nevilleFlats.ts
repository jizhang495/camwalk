import type { Feature } from '../../geo'
import { terrain, type Kit } from '../kit'
import { broadTree } from './castleEndTrees'
import { paintFlats } from './estateFlats'
import { nevilleTrees } from './nevilleGrounds'

const leaf = ['#6f8a55', '#5f7a49', '#7f9863', '#8ba073'],
  bark = '#726a5e'

/** One of the six blocks on Neville Road with the trees in the grass beside it. */
export function paintNeville(k: Kit, site: Feature) {
  paintFlats(k, site)
  if (k.scope === 'building') return true
  terrain(k, () => {
    for (const { block, at, h, r, clear, girth } of nevilleTrees) {
      if (block !== site.id) continue
      const tall = h > 10
      broadTree(k, {
        at,
        h,
        r,
        clear,
        girth,
        tints: leaf,
        bark,
        stems: tall ? 3 : 2,
        limbs: tall ? 18 : 11,
        sprays: tall ? 64 : 42,
        size: 0.3 + h * 0.045,
      })
    }
  })
  return true
}
