import type { Marker } from './index'
import { centreTrees } from './centreTrees'
import westernCrowns from '../three/vegetation/westCanopy.json'
import districtCrowns from '../three/vegetation/districtCanopy.json'

export {
  canopySizes,
  centreTrees,
  grantaTrees,
  regionalBranchRadius,
  regionalTree,
  regionalTreePoint,
  trinityTrees,
} from './centreTrees'

/** Use a surveyed stem width for the bark and the space left around it. */
export function trunkRadius(tags: Marker['tags'], fallback: number) {
  return Number(tags.trunk_radius) || fallback
}

// Both surveys store X, Z, height and crown radius in decimetres. Preserve
// the original western seeds. The wider district map needs five digits per
// coordinate, as in placeTrees. New peaks leave earlier branch directions intact.
function crown([x, z, height, radius]: number[], source: 'v' | 'd'): Marker {
  const seed = source === 'v' ? (x & 0xffff) * 65536 + (z & 0xffff) : (x + 50000) * 100000 + z + 50000
  // The highest return on Grantchester Green lies towards the pub.
  // Fit the actual trunk beside the worn path to the two opposite
  // views, retaining the survey identity and measured crown height.
  // https://www.geograph.org.uk/photo/7077248 and /5716423
  if (source === 'd' && x === -15580 && z === 26560)
    return {
      id: source + seed,
      point: [-1560.57, 2654.04],
      tags: { height: String(height / 10), diameter_crown: '9.8', trunk_radius: '0.445', crown_lean_x: '0.24' },
    }
  return {
    id: source + seed,
    point: [x / 10, z / 10],
    tags: { height: String(height / 10), diameter_crown: String(radius / 5) },
  }
}
export const westernTrees = westernCrowns.map((row) => crown(row, 'v'))
export const districtTrees = districtCrowns.map((row) => crown(row, 'd'))
export const surveyedTrees = [...westernTrees, ...districtTrees]
// Rendering streams the surveyed trees separately. Keep every trunk in the
// same fixed collision, pedestrian, walking and atlas lists during travel.
export const allTrees = [...centreTrees, ...surveyedTrees]
