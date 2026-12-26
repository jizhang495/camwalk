import type { PlacePlan } from '../../places'

// The six round-headed trees in the grass at the kerbs of Coniston Road. Places,
// heights and crowns come from the Environment Agency survey flown on 11 December
// 2019. The views of February 2021 show dense dark evergreen heads on short
// straight stems. The kind is not verified:
// https://www.geograph.org.uk/photo/6745102
// https://www.geograph.org.uk/photo/6745106
// Those of Lichfield Road come from the same survey. The birch before 48 stands in
// https://www.geograph.org.uk/photo/8215463 (December 2025). The other two are moved
// off the footway and their kind is unknown. The trees round the corner block of
// flats are in nevilleGrounds.ts.
export default {
  trees: [
    // East side, from the south
    [2010.1, 1746.9, 5, 3.4],
    [2015.4, 1725.6, 6.2, 4],
    [2020.4, 1707.2, 5.1, 3.6],
    // West side
    [2003, 1748.1, 6.4, 3.6],
    [2009.7, 1723, 4.2, 3.2],
    [2019, 1687.2, 4.9, 3.4],
    // Lichfield Road east of Cowper Road
    [2194.5, 1585.6, 8.6, 5, 'Betula'],
    [2212.4, 1591.3, 5.6, 2.8],
    [2255, 1593.3, 6, 3],
  ],
} satisfies PlacePlan
