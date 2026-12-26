import { rigid, type Kit } from '../kit'
import { bramptonSouthWay, centreLine, southPosts, southTrees } from './bramptonSouthEdges'
import { dashes } from './laidPavement'
import { broadTree } from './castleEndTrees'

/** Upright street trees and posts with a red band by Fairfax Road. Places are in bramptonSouthEdges.ts. */
export function paintBramptonSouth(k: Kit, way: string, segment: number) {
  if (way !== bramptonSouthWay || segment !== 1) return
  // White dashes down the middle, bending out into Fairfax Road. The same photograph has them.
  dashes(k, centreLine, 2, 3.4, 0.1)
  for (const tree of southTrees)
    broadTree(k, {
      ...tree,
      clear: 2,
      tints: ['#6a8450', '#5b7545', '#79935c', '#628049'],
      bark: '#6f6a52',
      stems: 3,
      limbs: 15,
      sprays: 40,
      size: 0.3 + tree.h * 0.03,
      tight: 0.9,
    })
  for (const [x, z] of southPosts)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.44, z, 0.072, 0.075, 0.96, '#8d8560', 10)
      k.cyl(x, 0.84, z, 0.076, 0.076, 0.09, '#a43c2c', 10)
      k.cyl(x, 0.965, z, 0.02, 0.071, 0.09, '#d9d3b6', 10)
    })
}
