import type { Kit } from '../kit'
import { broadTree } from './castleEndTrees'
import { cromwellTrees, girth } from './cromwellEdges'

// Crowns and shrub beds of the trees on Cromwell Road. Their places and trunks are in
// cromwellEdges.ts, where walkers find them before the street is drawn.
const leaf = ['#5c7a46', '#4f6c3d', '#6a8850', '#587441'],
  shrub = ['#4d6440', '#5f7748', '#41563a']

/** Trees along one mapped segment of the road. */
export function paintCromwellTrees(k: Kit, way: string, segment: number) {
  for (const tree of cromwellTrees) {
    if (tree.way !== way || tree.segment !== segment) continue
    const { at, h, r } = tree
    broadTree(k, {
      at,
      h,
      r,
      girth,
      clear: 2.2,
      tints: leaf,
      bark: '#6b6459',
      limbs: 15,
      sprays: 38,
      size: 0.52,
      tight: 0.85,
    })
    // Along the kerb, which runs the same way at all three.
    for (const s of [-0.75, -0.25, 0.3, 0.8])
      broadTree(k, {
        at: [at[0] - 0.41 * s - 0.05, at[1] + 0.91 * s],
        h: 0.62 + 0.2 * Math.abs(s),
        r: 0.36,
        girth: 0.02,
        clear: 0.08,
        tints: shrub,
        bark: '#5b5145',
        limbs: 4,
        sprays: 13,
        size: 0.24,
      })
  }
}
