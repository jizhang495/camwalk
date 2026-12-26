import type { PlacePlan } from '../../places'

// Churchyard of St Clement's. Its railings, tombs and street furniture stop
// walkers in clementPlan.ts. Crowns and heights follow the 2022 lidar surface.
// The holly beside Portugal Place overhangs its railings:
// https://www.geograph.org.uk/photo/6224637 (30 July 2019)
export default {
  bounds: [11, -598, 64, -553],
  trees: [
    [59.6, -586.9, 11, 6.5, 'Ilex'],
    [44.2, -589.6, 12, 7.5],
    [19.4, -594.2, 12.5, 6.5],
    [16.4, -586.6, 6.5, 4.2, 'Taxus'],
  ],
} satisfies PlacePlan
