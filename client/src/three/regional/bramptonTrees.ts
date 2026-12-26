import { rigid, type Kit } from '../kit'
import { bedWide, bramptonBeds, bramptonWay, gardenTree, girth } from './bramptonEdges'
import { broadTree } from './castleEndTrees'

// Trees of Brampton Road in their kerbed beds. Places and sizes are in bramptonEdges.ts, where
// walkers find them before the street is drawn. The crowns are upright and part low into a few
// steep boughs.
const leaf = ['#6a8450', '#5b7545', '#79935c', '#628049'],
  shrub = ['#47603b', '#557044', '#3d5535', '#637a4c'],
  bark = '#6a6257',
  kerb = 'stone:#b7b2a7',
  soil = 'matte:#5b4b3d'

/** Beds and trees along one mapped segment of the road. */
export function paintBramptonTrees(k: Kit, way: string, segment: number) {
  if (way !== bramptonWay) return
  for (const { segment: own, long, ends, centre, yaw, trees } of bramptonBeds) {
    if (own !== segment) continue
    const [x, z] = centre
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.02, 0, long - 0.2, 0.2, bedWide - 0.2, soil)
        for (const s of [-1, 1]) {
          k.box(0, 0.05, s * (bedWide / 2 - 0.06), long, 0.24, 0.12, kerb)
          k.box(s * (long / 2 - 0.06), 0.05, 0, 0.12, 0.236, bedWide - 0.24, kerb)
        }
      })
    )
    const [a, b] = ends
    const count = Math.floor((long - 0.3) / 0.52)
    for (let i = 0; i < count; i++) {
      const t = (0.42 + (i * (long - 0.84)) / (count - 1)) / long
      const at: [number, number] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      if (trees.some((tree) => Math.hypot(tree.at[0] - at[0], tree.at[1] - at[1]) < 0.3)) continue
      broadTree(k, {
        at,
        h: 0.66 + 0.08 * (i % 2),
        r: 0.42,
        girth: 0.016,
        clear: 0.05,
        tints: shrub,
        bark: '#5b5145',
        limbs: 7,
        sprays: 40,
        size: 0.14,
        tight: 1.15,
      })
    }
    for (const { at, h, r } of trees)
      broadTree(k, {
        at,
        h,
        r,
        girth,
        clear: 1.9,
        tints: leaf,
        bark,
        stems: 3,
        limbs: 16,
        sprays: 42,
        size: 0.3 + h * 0.03,
        tight: 0.9,
      })
  }
  if (segment === 1)
    broadTree(k, {
      ...gardenTree,
      girth: 0.26,
      clear: 2.2,
      tints: leaf,
      bark,
      stems: 3,
      limbs: 18,
      sprays: 60,
      size: 0.72,
    })
}
