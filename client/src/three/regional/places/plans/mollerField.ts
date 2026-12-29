import type { PlacePlan } from '../../places'

// Møller Institute from the playing field, Jim Barton, 6 July 2024.
// https://www.geograph.org.uk/photo/7819016 (CC BY-SA 2.0).
// Heights use the 90th percentile of EA 1 m first returns above ground
// within 4 m (3 m beside the steps). Stems and July spreads are estimates.
// The holm oak preset gives the dark rounded crowns in the photograph.
// Species unconfirmed.
export default {
  bounds: [-1443, -1070, -1325, -944],
  trees: [
    // Two isolated crowns on w148248124, north of the mapped r552.
    [-1362.3, -1097.8, 8.6, 8, 'Quercus ilex'],
    [-1339.1, -1096.7, 4, 4.4],
    // Either side of w148315437, north of the steps w148247981.
    [-1331.7, -1140.3, 4.6, 6.5],
    [-1332, -1129.9, 6.7, 9.5, 'Quercus ilex'],
    [-1318.4, -1132.4, 7.2, 9],
    [-1306.7, -1127.7, 6.3, 9.5, 'Quercus ilex'],
    // Taller trees beyond Churchill Road, visible above the west wing.
    [-1245.4, -1200.1, 17.1, 13, 'Quercus ilex'],
    [-1231.4, -1198.7, 16.4, 12, 'Quercus ilex'],
    [-1227.5, -1194.5, 16.2, 14, 'Quercus ilex'],
  ],
} satisfies PlacePlan
