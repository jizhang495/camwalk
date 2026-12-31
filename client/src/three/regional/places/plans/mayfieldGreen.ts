import type { PlacePlan } from '../../places'

// The grass on either side of 61–65 Carisbrooke Road. City Council
// schedule 02225 lists a Norway maple beside No. 63 (120200, p. 17)
// and a cockspur thorn opposite No. 61 (120400, p. 27).
// https://www.cambridge.gov.uk/media/sqjbrirj/tree-work-schedule-2225-compressed.pdf
// TL4060 first returns, 2022, give two isolated crowns. Trunk positions
// and spreads are estimates within them. The east trunk in the 2025
// view of No. 65 stands clear of the fork in w932155229.
// https://www.rightmove.co.uk/house-prices/details/bb2bfc26-f38a-4955-bbe6-3659431ee509
export default {
  bounds: [-489, -2022, -458, -2014],
  trees: [
    [-459.44, -2020.24, 8.71, 9.38, 'Acer'],
    [-487.84, -2015.01, 4.16, 4.43, 'Crataegus'],
  ],
} satisfies PlacePlan
