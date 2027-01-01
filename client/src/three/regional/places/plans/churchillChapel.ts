import type { PlacePlan } from '../../places'

// Churchill Chapel, north approach. Jim Barton, February 2019
// https://www.geograph.org.uk/photo/6067669. Crown centres and spreads
// estimated from the Environment Agency 1 m composite (TL4055, 2022,
// OGL v3). Heights use 90th percentile first returns above terrain.
// Omit ambiguous stems along the paths. The east tree replaces a mapped stem.
export default {
  trees: [
    // D02 B403, beside w148248070 and w1072261614
    [-1420.5, -1165.1, 21.1, 12],
    [-1407.5, -1163.7, 11.2, 6],
    [-1393.2, -1175.3, 15.1, 8],
    [-1389, -1158, 19.4, 16],
    [-1446.1, -1146.8, 19, 6],
    [-1428.7, -1148.5, 6.4, 4],
    // West belt on the two sides of w23441939 by D02 B357-01
    [-1436.4, -1168.6, 24.6, 8],
    [-1448.5, -1165.9, 20.7, 12],
    [-1459.8, -1157.2, 23.3, 14],
    [-1466.6, -1130.4, 17.4, 14],
  ],
} satisfies PlacePlan
