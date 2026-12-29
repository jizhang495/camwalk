import type { PlacePlan } from '../../places'

// Shared path opposite the short end of Rubicon E. Leave the gravel
// trail across the meadow (w501347141) and all crossings on their axes.
export default {
  ways: ['w501347209'],
  bounds: [-2093, -1328, -2077, -1307],
  trees: [
    // Edge of the wood w32943264, above the pond. EA 1 m surface minus
    // terrain, TL4055. Use the clustered returns, with estimated stems
    // and widths. The open building site in that survey predates Rubicon.
    [-2126.6, -1320.6, 4.5, 5.8],
    [-2133.7, -1318.8, 4.9, 6.5],
    [-2136.5, -1325.8, 3.5, 5.8],
    [-2140.3, -1332, 4.2, 6.1],
    [-2146.3, -1333.1, 4.2, 6.7],
    [-2149.4, -1336.8, 10, 8.8],
    [-2157.1, -1338.4, 4.2, 5.4],
    [-2160, -1343.5, 4.7, 6.5],
    [-2167.8, -1347.8, 5.1, 6.8],
    [-2176.7, -1354, 4.1, 5.5],
    [-2185.6, -1355.3, 4.9, 6.2],
    [-2189.5, -1360.4, 5.4, 6.8],
    // Two young standards in the new lawn. Estimate their size and
    // position from the December 2022 views cited in the painter.
    [-2096, -1325.5, 4.2, 1.65],
    [-2091.9, -1332.2, 3.4, 1.45],
  ],
} satisfies PlacePlan
