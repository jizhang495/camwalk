import type { PlacePlan } from '../../places'

// Trees inside the walls of Westminster College. Places, heights and crowns
// come from the public laser survey, moved off the walls and drives. The four
// pollarded limes, the dark evergreens at the corner and the yew west of the
// gates show in photographs of 14 April 2008 and 27 April 2024. Other kinds are open.
// https://www.geograph.org.uk/photo/784838
// https://www.geograph.org.uk/photo/783938
// https://www.geograph.org.uk/photo/7796794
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
    [-402, -701.4, 10, 8, 'Taxus'],
    [-409.6, -703.9, 6, 4.4],
    [-420.4, -712.2, 5.6, 4],
  ],
} satisfies PlacePlan
