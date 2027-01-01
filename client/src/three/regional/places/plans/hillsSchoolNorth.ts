import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The gate between the short hedges remains clear. The arched
// entrance is set back from the private porch opening.
export const yaw = Math.atan2(11.4, -4.6)
export const porch = frameAt([1522.6, 2368.6], yaw)
export const garden = frameAt([1511.8, 2345.7], Math.atan2(16.3, -6.8))
export const path = [
  garden(11.022, 0.054),
  garden(12.457, 0.084),
  garden(12.312, 13.91),
  garden(10.839, 13.881),
]
export const door = 6.412
export const c = 10.174
export const projection = 0.678
export const frontEdges = [
  [porch(0.774, 1.304), porch(4.756, 1.312), porch(5.271, 1.974)],
  [porch(8.175, 2.059), porch(11.922, 2.058)],
]
export const sideHedge = [porch(-3.813, 1.191), porch(-3.82, 5.437), porch(-3.584, 9.627)]
export const divider = [porch(13.141, 1.261), porch(13.242, 10.75)]
export const drive = [
  porch(-3.798, -2.377),
  porch(0.017, -2.371),
  porch(0.056, 0.012),
  porch(12.896, 0.013),
  porch(13.18, 11.861),
  porch(9.632, 11.717),
  porch(9.615, 7.279),
  porch(0.078, 7.311),
  porch(-0.13, 11.432),
  porch(-3.605, 11.316),
]
export default {
  homes: ['w172139029', 'w172139059'],
  bounds: [1506, 2327, 1536, 2374],
  solids: [
    ['timber-wing', plot(porch(c, 0.317), yaw, 4.151, projection + 0.067), 6.428],
    ['porch-left', plot(porch(door - 0.967, 0.191), yaw, 0.285, 0.435), 2.163],
    ['porch-right', plot(porch(door + 0.967, 0.191), yaw, 0.285, 0.435), 2.163],
  ],
  walls: [
    ['south-privet', frontEdges[0], 0.632, 0.691],
    ['north-privet', frontEdges[1], 0.646, 0.779],
    ['southern-hedge', sideHedge, 1.136, 2.147],
    ['side-fence', divider, 0.089, 1.571],
  ],
  // EA 1 m last-return heights, aligned to the nearby roof edges.
  // Both trees overhang part of a neighbour or a path. Locating the
  // stems from the crown centres alone would put the beech on the path.
  trees: [
    [...porch(15.344, 2.486), 24.7, 14.3, 'Pinus'],
    [...porch(-23.927, 9.152), 17.4, 12.3, 'Fagus'],
    [...garden(4.73, 9.227), 13.6, 5.9],
    [...garden(9.779, -22.534), 14.3, 8.8],
    [...garden(-0.833, -22.788), 6.4, 5.1],
  ],
} satisfies PlacePlan
