import { broadTree } from '../castleEndTrees'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { alongParts, gardenWall } from '../placeParts'
import { corner, east, fence, tree, wall } from './plans/grantCottages'

// Dark open pickets in front of the small, pale garden tree. The
// 2022 EA first return is 7.49 m over the lower garden surface.
export default {
  *paint(k) {
    gardenWall(k, wall, 0.544, 'stock:#baaa90', 'stone:#a69582', 0.196)
    yield* alongParts(k, fence, 1.94, (w, _, last) => {
      const tint = 'matte:#52483c'
      for (const h of [0.228, 0.632]) k.box(0, h, 0, w, 0.071, 0.066, tint)
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.367, 0, 0.111, 1.017, 0.108, tint)
      const n = Math.round(w / 0.169)
      for (let i = 1; i < n; i++) k.box(w * (i / n - 0.5), 0.443, 0.051, 0.083, 0.797, 0.045, 'matte:#665a4e')
    })
    clippedHedge(k, east, 1.148, 0.638, '#869d5e')
    clippedHedge(k, corner, 2.942, 1.106, '#88a84f')
    yield
    broadTree(k, {
      at: tree,
      h: 7.81,
      r: 3.014,
      clear: 2.232,
      girth: 0.105,
      tints: ['#c9bf84', '#acc37d', '#b8b474', '#a1b36c'],
      bark: '#c9c0a7',
      limbs: 14,
      sprays: 31,
      size: 0.457,
      lean: [1.718, -0.729],
      stems: 2,
      weep: 0.19,
    })
  },
} satisfies Place
