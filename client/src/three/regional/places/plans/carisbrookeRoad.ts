import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// At No. 22 a blue car faces the red garage beneath the canopy.
// Size and occupancy are estimates. The access path remains beside the car.
// https://www.rightmove.co.uk/house-prices/details/5e9e357e-c4d8-46be-854d-39f86971bdc7
export const drive = {
  cars: [parked([-548.45, -2251.27], [-551.64, -2253.68], 1, 0.86)],
  bins: [[-550.11, -2254.41, 0.922, '#304148']],
} satisfies Yard

// Schedule 02225 records the Sorbus along this frontage. Trunks are
// estimated within the crowns in TL4060's 2022 first returns. Keep the
// mapped footpaths, existing drives and verge crossings clear.
// https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=31
// The two smaller garden trees are estimates from the older photos
// of Nos. 16 and 26. Their exact species are unknown.
export default {
  ...guards(drive),
  bounds: [-573, -2317, -475, -2216],
  trees: [
    [-556.19, -2226.23, 4.06, 3.07, 'Sorbus'], // No. 26, 120712
    [-556.7, -2230.19, 4.91, 3.72, 'Prunus'], // Garden at No. 26
    [-523.05, -2254.59, 5.2, 3.91, 'Sorbus'], // No. 18, 120636
    [-511.03, -2260.9, 6.78, 4.35, 'Sorbus'], // No. 16, 120644
    [-511.47, -2265.89, 5.62, 4.94, 'Prunus'], // Garden at No. 16
    [-503.05, -2270.74, 7.24, 4.81, 'Sorbus'], // No. 14, 120716
    [-487.4, -2292.8, 8.91, 6.93, 'Sorbus'], // No. 10, 120652
    [-479.86, -2305, 7.25, 5.13, 'Sorbus'], // No. 8, 120660
  ],
} satisfies PlacePlan
