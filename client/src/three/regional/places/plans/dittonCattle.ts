import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D08 G003, w143619731. John Sutton, 26 March 2026, looking across
// Ditton Meadows from the Chisholm Trail. Estimate the loose groups from
// the line of Fen View Court roofs. Keep well off the two crossing paths.
// https://www.geograph.org.uk/photo/8279205
// https://www.geograph.org.uk/photo/8139468 (John Sutton, 1 September 2025)
type Animal = [
  x: number,
  z: number,
  yaw: number,
  turn: number,
  scale: number,
  coat: 'black' | 'brown' | 'red',
  marking: 'dark' | 'blaze' | 'belt',
  pose?: 'graze' | 'low',
]

export const herd: Animal[] = [
  [2708.44, -1753.11, -0.52, 0.1, 0.84, 'black', 'blaze'],
  [2708.82, -1747.6, 1.04, 0.45, 0.86, 'black', 'blaze', 'low'],
  [2712.44, -1748.09, 1.35, -0.45, 0.78, 'black', 'dark', 'low'],
  [2709.71, -1742.89, -0.28, 0.4, 0.94, 'brown', 'blaze', 'low'],
  [2713.66, -1744.07, -2.03, 0.23, 0.87, 'black', 'blaze'],
  [2710.5, -1734.01, 2.52, -0.38, 0.9, 'black', 'dark'],
  [2725.24, -1744.71, -0.63, 0.42, 0.82, 'black', 'blaze'],
  [2729.62, -1746.78, 0.39, 0.32, 0.87, 'brown', 'dark'],
  [2717.27, -1735.02, 2.05, 0.36, 0.83, 'red', 'blaze', 'low'],
  [2731.58, -1744.35, -0.75, 0.65, 1, 'black', 'belt', 'low'],
  [2709.56, -1730.35, 2.31, -0.42, 0.88, 'black', 'belt'],
  [2716.05, -1732.14, -0.42, 0.05, 1, 'brown', 'blaze'],
  [2730.47, -1736.79, -2.5, 0.18, 1.02, 'black', 'blaze', 'graze'],
  [2717.44, -1728.89, -0.91, -0.44, 0.92, 'brown', 'blaze'],
  [2715.62, -1725.58, -2.06, 0.75, 0.91, 'black', 'blaze', 'low'],
  [2729.23, -1732, 1.76, 0.34, 0.83, 'black', 'blaze'],
  [2737.08, -1734.16, 2.5, -0.37, 0.79, 'red', 'dark', 'low'],
  [2727.12, -1728.84, 0.42, -0.6, 0.96, 'black', 'dark'],
  [2729.74, -1726.26, -1.85, -0.54, 0.93, 'red', 'blaze', 'low'],
  [2719.82, -1722.14, 2.35, 0.41, 0.8, 'black', 'dark', 'low'],
  [2740.11, -1727.74, 2.02, 0.29, 0.93, 'black', 'dark', 'low'],
  [2720.82, -1717.16, -1.92, 0.44, 0.89, 'black', 'blaze', 'low'],
  [2730.59, -1715.19, -0.02, -0.22, 0.89, 'brown', 'dark', 'low'],
  [2724.61, -1712.33, -1.77, 0.46, 0.9, 'black', 'blaze', 'low'],
  // Two grazers on the river edge either side of the timber footbridge.
  // Leave the bankside path, both landings and the ditch open.
  [2805.5, -1803.4, -2.79, 0.04, 1.055, 'black', 'blaze', 'graze'],
  [2828.6, -1807.59, -3.1, -0.07, 1.04, 'black', 'blaze', 'graze'],
]

// Each animal has a small individual footprint. Leave the gaps between
// groups open and follow the head turn at the front of each footprint.
const solids: PlacePlan['solids'] = herd.map(([x, z, yaw, turn, s, , , pose], i) => {
  const at = frameAt([x, z], yaw)
  const centre = at(0.13 * s, -0.11 * s * Math.sin(turn))
  const height = pose === 'graze' ? 1.31 : pose === 'low' ? 0.87 : 1.1
  return ['cattle-' + i, plot(centre, yaw + turn * 0.14, 2.02 * s, 0.74 * s), height * s]
})

export default {
  bounds: [2672, -1809, 2830, -1702],
  solids,
} satisfies PlacePlan
