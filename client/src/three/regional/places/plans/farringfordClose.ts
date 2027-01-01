import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// In the photograph of No. 8 the lamp stands back level with the
// hedge, on the far side of the entrance path w1005437541.
// https://www.rightmove.co.uk/house-prices/details/281b0e25-a06e-4700-b1fe-591bbdbfec47
export const gardenLamp: Vec2 = [-448.68, -2249.72]

// The two trees opposite No. 3 are listed in order 02225. Heights
// and positions are estimates from the sparse first returns on the
// north verge. The evergreen forms at the corner and by the garages
// are fitted to photographs, not botanically identified.
// https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=38
// Schedule 02225 records the Sorbus along this frontage. Trunks are
// estimated within the crowns in TL4060's 2022 first returns. Keep the
// mapped footpaths, existing drives and verge crossings clear.
// https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf#page=31
export default {
  bounds: [-485, -2333, -424, -2236],
  solids: solids.posts('lamp', [gardenLamp], 0.07, 5.32),
  trees: [
    [-465.91, -2275.03, 2.72, 2.13, 'Sorbus'],
    [-454.59, -2268.94, 3.11, 2.52, 'Sorbus'],
    [-462.78, -2251.15, 11.07, 6.37, 'Cupressus nootkatensis'],
    [-438.54, -2322.03, 8.38, 3.75, 'Cupressus'],
    [-440.96, -2323.54, 7.55, 4.19, 'Cupressus'],
    [-443.54, -2324.92, 7.88, 4.58, 'Cupressus'],
    [-471.97, -2293.24, 4.44, 2.96, 'Sorbus'], // No. 9, 120656
    [-463.96, -2303.19, 5.88, 4.56, 'Sorbus'], // No. 7, 120664
  ],
} satisfies PlacePlan
