import type { PlacePlan } from '../../places'

// Street trees of Humberstone Road and of the east side of De Freville Avenue,
// with those front garden trees which stand up in the survey: X, Z, height, crown.
export default {
  trees: [
    // Limes at the kerb of Humberstone Road.
    [1000.8, -1071.8, 10, 6.4, 'Tilia'],
    [1028.4, -1068.4, 8.2, 5.2, 'Tilia'],
    [1053.2, -1065.3, 14.6, 8, 'Tilia'],
    [1082.8, -1061.7, 13.2, 7, 'Tilia'],
    [1007.9, -1063.9, 6.4, 4.2, 'Tilia'],
    // Whitebeams at the kerb of the avenue.
    [984.5, -1213.4, 5.3, 4, 'Sorbus'],
    [966, -1031, 5.8, 4.4, 'Sorbus'],
    [959, -978.2, 5.8, 4.2, 'Sorbus'],
    [956.2, -955.6, 5.4, 4.2, 'Sorbus'],
    [950.5, -904, 5.2, 4, 'Sorbus'],
    [944.4, -846.4, 6, 4, 'Sorbus'],
    // In the front gardens of 10, 20, 46, 48, 58 and 72.
    [988.6, -1209.4, 5.5, 4.2],
    [984.6, -1154.6, 5.2, 3.8],
    [970.2, -1032.4, 7, 4.4],
    [970.6, -1022.4, 11.6, 3.6],
    [962.8, -957, 7, 4.2],
    [955.6, -901.6, 7, 4.2],
  ],
} satisfies PlacePlan
