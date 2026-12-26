import type { StreetStudy } from '../streetStudies'

// Fanshawe Road, the last hundred metres before Coleridge Road. The homes at the mouth are in
// w3301612.ts. The road and its wide grass verges with limes: photograph by John Sutton, 25 May
// 2025, CC BY-SA 2.0, https://www.geograph.org.uk/photo/8056257. The pavements behind the grass
// follow the footways that the map has on both sides. The limes are in ../coleridgeRoadPlan.ts.
export default {
  footway: 4,
  tarmac: true,
  verges: [
    [2, -1, 16, 53.3],
    [2, -1, 57.3, 84.2],
    [2, -1, 88.2, 98.5],
    [2, 1, 6.5, 83],
    [2, 1, 87, 98.5],
  ],
} satisfies StreetStudy
