import type { PlacePlan } from '../../places'

// Cross Street w3241002, looking west from Glisson Road towards Covent Garden.
// https://www.geograph.org.uk/photo/6456048 (John Sutton, 27 April 2020)
// https://www.geograph.org.uk/photo/7873409 (N Chadwick, 28 July 2023)
// Heights from the EA 2022 first-return composite TL4555 minus bare terrain.
// Stems and spreads are estimates within the crowns. Keep the pavement free.
export default {
  trees: [
    // Two lobes west of the south-side pair w134819187.
    [1139.8, 470.4, 13.2, 11.2],
    [1142.1, 465.55, 12.1, 8.1],
    // Behind the low wall beyond the north terrace w134819185.
    [1148.5, 454.75, 8.75, 6.9],
    // By the end wall of w134814869. Keep summer foliage on the tree
    // photographed in blossom in April. The species is uncertain.
    [1159.2, 475.4, 8, 4.8],
  ],
} satisfies PlacePlan
