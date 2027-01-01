import type { PlacePlan } from '../../places'

// The pair of crowns behind no. 4, the rest of the group and the
// taller tree beyond the gates. Approximate peaks from EA TL4555.
// The council identifies conifers, including a Norway spruce. As in
// the tree survey, Taxus selects the tall pointed evergreen form.
// The closed gate and both garden boundaries belong to w4008108.
export default {
  bounds: [1172, -1550, 1192, -1535],
  trees: [
    [1196, -1557, 13.2, 6.78, 'Taxus'],
    [1200, -1553, 14.4, 7.84, 'Taxus'],
    [1197, -1549.8, 13.1, 7.16, 'Taxus'],
    [1201.8, -1539.5, 16.9, 7.62, 'Taxus'],
  ],
} satisfies PlacePlan
