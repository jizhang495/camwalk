import { rigid, terrain, type Kit } from '../kit'
import { bedWide, bramptonBeds, bramptonWay, clippedHedge, gardenTree, girth, kerbAt } from './bramptonEdges'
import { broadTree } from './castleEndTrees'
import { hedge } from './placeParts'
import { roadSection } from './roadSection'
import { strip } from './ruralParts'
import { region } from '../../geo/region'

// Trees of Brampton Road in their kerbed beds. Places and sizes are in bramptonEdges.ts, where
// walkers find them before the street is drawn. The crowns are upright and part low into a few
// steep boughs.
const leaf = ['#6a8450', '#5b7545', '#79935c', '#628049'],
  shrub = ['#47603b', '#557044', '#3d5535', '#637a4c'],
  bark = '#6a6257',
  kerb = 'stone:#b7b2a7',
  soil = 'matte:#5b4b3d'

const blocks = 'setts:#a08a7a',
  white = 'marking:#dddbd1'

/**
 * Bays of brown block beside the bed of 131 (rightmove 160884524) and a flat-topped hump of the same
 * block with white arrowheads in front of 61 and 66: https://www.geograph.org.uk/photo/6755382.
 * How far the bays run is an estimate. All of it lies flush, so that nothing stops a foot.
 */
function paintBlocks(k: Kit, segment: number) {
  const f = region.roads.find((road) => road.id === bramptonWay)!
  const s = roadSection(f, segment)
  const bay = (side: number, from: number, to: number) =>
    strip(k, s, side * (kerbAt - 2), side * (kerbAt - 0.03), blocks, -0.002, from / s.d, to / s.d)
  terrain(k, () => {
    if (segment === 0) bay(1, 11.9, s.d)
    if (segment === 1) bay(1, 0, s.d)
    if (segment !== 5) return
    for (const [side, from, to] of [
      [1, 120.5, 127],
      [-1, 123.4, 127],
    ])
      bay(side, from, to)
    const [low, high] = [127, 130.6]
    strip(k, s, -kerbAt + 0.03, kerbAt - 0.03, blocks, -0.002, low / s.d, high / s.d)
    // Points towards the top of the hump, for traffic from either end.
    for (const side of [-1, 1])
      for (const r of [0.75, 1.65]) {
        const [foot, tip] = side < 0 ? [low + 0.1, low + 1.15] : [high - 0.1, high - 1.15]
        const [a, b, c] = [
          s.point(foot / s.d, side * (r - 0.34), 0.004),
          s.point(foot / s.d, side * (r + 0.34), 0.004),
          s.point(tip / s.d, side * r, 0.004),
        ]
        k.tri(a, b, c, white)
      }
  })
}

/** Beds and trees along one mapped segment of the road. */
export function paintBramptonTrees(k: Kit, way: string, segment: number) {
  if (way !== bramptonWay) return
  paintBlocks(k, segment)
  if (segment === 0) hedge(k, clippedHedge, 0.86, 1.36, '#5f8a3a')
  for (const { segment: own, long, centre, yaw, shrubs, trees } of bramptonBeds) {
    if (own !== segment) continue
    const [x, z] = centre
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.02, 0, long - 0.2, 0.2, bedWide - 0.2, soil)
        for (const s of [-1, 1]) {
          k.box(0, 0.05, s * (bedWide / 2 - 0.06), long - 0.24, 0.24, 0.12, kerb)
          // The corners are cut off towards the road and the parked cars.
          k.box(s * (long / 2 - 0.06), 0.05, 0, 0.12, 0.236, bedWide - 0.5, kerb)
          for (const t of [-1, 1])
            k.box(s * (long / 2 - 0.16), 0.05, t * (bedWide / 2 - 0.16), 0.12, 0.238, 0.34, kerb, 0, s * t * 0.78)
        }
      })
    )
    shrubs.forEach((at, i) =>
      broadTree(k, {
        at,
        // One is clipped lower than the next.
        h: 0.62 + 0.09 * ((i * 5) % 4),
        r: 0.5,
        girth: 0.016,
        clear: 0.05,
        tints: shrub.slice(i % 2, (i % 2) + 3),
        bark: '#5b5145',
        limbs: 6,
        sprays: 34,
        size: 0.17,
        tight: 1.15,
      })
    )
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
