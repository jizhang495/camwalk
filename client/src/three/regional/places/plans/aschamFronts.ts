import type { PlacePlan } from '../../places'

// Cambridge City Council, West Chesterton works order 2571, May 2026.
// Sheets 2–3 and 46. Cherries on Ascham Road, Portuguese laurel outside
// the last red gable. The last two are the smaller private front trees.
// Heights, spreads and positions beside the crossing cuts are estimates.
// https://www.cambridge.gov.uk/media/pzxaave0/tree-work-schedule-2571-west-chesterton-cambridge-city-council.pdf#page=7
export default {
  bounds: [678, -1647, 754, -1602],
  trees: [
    [682.89, -1651.3, 6.16, 4.56, 'Prunus'],
    [700.54, -1645.85, 4.86, 2.92, 'Prunus'],
    [705.96, -1639.25, 6.23, 4.67, 'Prunus'],
    [735.42, -1613.94, 6.1, 3.93, 'Prunus'],
    [743.98, -1603.51, 5.76, 3.68, 'Prunus'],
    [748.67, -1597.79, 6.72, 5.38, 'Prunus'],
    [739.93, -1616.52, 6.43, 4.62],
    [747.77, -1607.74, 4.13, 2.41],
  ],
} satisfies PlacePlan
