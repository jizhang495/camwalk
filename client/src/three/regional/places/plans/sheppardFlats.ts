import type { PlacePlan } from '../../places'

// Private homes. Keep the narrow approaches and the stepped corners
// of the mapped building clear of additional walls and furniture.
export default {
  homes: ['w148247875'],
  bounds: [-1335, -1191, -1305, -1169],
  // Beside w148315424 and w148315449. Crown and height estimates from
  // EA first returns, TL4055 (2022, OGL v3), and the Purcell cover view.
  trees: [
    [-1309.92, -1170.59, 5.1, 5.85],
    [-1310.5, -1181.36, 5.18, 7.05],
  ],
} satisfies PlacePlan
