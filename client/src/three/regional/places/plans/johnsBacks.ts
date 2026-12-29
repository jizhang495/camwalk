import type { PlacePlan } from '../../places'

// Trees along the river and the lawns of St John's College, some in the place of
// plain ones on the map. Heights and crowns are from the Environment Agency 1 m
// first return survey of December 2019. Kinds are named where a photograph shows them:
// the river yew and the young tree, 22 December 2011: https://www.geograph.org.uk/photo/2741271
// the holm oak, undated: https://www.geograph.org.uk/photo/2830073
export default {
  trees: [
    // By New Court and the bridges
    [-131.2, -484.8, 10.2, 11.5, 'Taxus'],
    // Crown above the gravel. Peak 13.31 m above Cam, ground 2.23 m.
    // Spread estimated from the returns and Sandy Gerrard, 3 April 2023,
    // https://www.geograph.org.uk/photo/7513070 (CC BY-SA 2.0).
    [-135, -462.3, 11.1, 8.8],
    // Beside the long walks to Queens' Road
    [-256.1, -501.7, 11.7, 15.5, 'Taxus'],
    [-238.3, -468.7, 11, 13.5, 'Quercus ilex'],
    [-295.5, -484, 20, 10],
    [-294.6, -466, 12.6, 6.6],
    // The Master's Garden plane. The first-return canopy reaches roughly
    // Y 33.4 on the Castle Mound skyline, over a Y 1.3 lawn in the game.
    [-99.8, -548.1, 32, 23, 'Platanus'],
  ],
} satisfies PlacePlan
