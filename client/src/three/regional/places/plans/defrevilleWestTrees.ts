import type { PlacePlan } from '../../places'

// Trees on the west side of De Freville Avenue and one before 5 and 7 Montague
// Road: X, Z, height, crown. Places and heights are from the Environment Agency
// survey flown on 11 December 2019. The whitebeams stood at both kerbs in a
// count of 2017, and each is moved up to 2 m on to its line. Crowns are estimates.
export default {
  trees: [
    [976.3, -1219.1, 5, 3.4, 'Sorbus'],
    [971.4, -1163, 5.3, 3.8, 'Sorbus'],
    // 3.8 m in the winter survey. In leaf it stands about a metre taller, clear of the footway.
    [970.1, -1151, 4.8, 2.6, 'Sorbus'],
    [968.6, -1136, 7.2, 4.6, 'Sorbus'],
    [959.8, -1055, 6.6, 4.4, 'Sorbus'],
    [958.4, -1044, 5.2, 3.8, 'Sorbus'],
    [952.3, -993.5, 5.6, 4, 'Sorbus'],
    [947.9, -957.2, 6, 4, 'Sorbus'],
    [947.3, -951.4, 6.3, 4, 'Sorbus'],
    [944.7, -927.5, 5.3, 4, 'Sorbus'],
    // In front gardens.
    [967.8, -1168.9, 5, 3],
    [966.3, -1180.4, 8.5, 5],
    [945.6, -978.4, 5.6, 4.4],
    [1061.4, -1171.8, 5.8, 4.2, 'Prunus'],
  ],
} satisfies PlacePlan
