import type { PlacePlan } from '../../places'

// Trees inside the walls of Westminster College. Places, heights and crowns
// come from the public laser survey, moved off the walls and drives. The four
// pollarded limes, the dark evergreens at the corner and the yew west of the
// gates show in photographs of 14 April 2008 and 27 April 2024. Other kinds are open.
// https://www.geograph.org.uk/photo/784838
// https://www.geograph.org.uk/photo/783938
// https://www.geograph.org.uk/photo/7796794
// https://www.geograph.org.uk/photo/7513258 (3 April 2023, crowns above the wall)
export default {
  trees: [
    [-373.4, -688.4, 8.2, 3.4, 'Tilia'],
    [-368.9, -689.6, 7.4, 3, 'Tilia'],
    [-363.6, -690.6, 8.4, 3.4, 'Tilia'],
    [-355.6, -692.3, 9.6, 3.6, 'Tilia'],
    [-336.6, -699.9, 6.2, 4, 'Taxus'],
    [-327.6, -707, 12.6, 9, 'Taxus'],
    [-315.4, -712.6, 11.2, 7, 'Taxus'],
    [-342.4, -750.4, 12.2, 8.4],
    // Clipped column behind the wall, in a view from the air of 14 August 2025
    [-357.4, -761.3, 6.4, 2.8],
    // Four adjoining crowns in the narrow strip of wood w375865433.
    // The survey peaks at 9.8, 8.0, 7.6 and 7.3 m from east to west.
    // Allow for growth and the broad silhouette in the Queen’s Road view.
    [-402, -701.4, 10.4, 10.6, 'Taxus'],
    [-409.6, -703.9, 8.4, 7.8],
    [-415.4, -707.1, 7.9, 6.5],
    [-420.4, -712.2, 7.5, 5.9],
    // The separate 7.7 m crown between the limes and drive w1133599741.
    [-364.4, -693.9, 7.8, 5.2],
  ],
} satisfies PlacePlan
