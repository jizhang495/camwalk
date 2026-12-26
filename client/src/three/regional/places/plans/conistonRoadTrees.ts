import type { PlacePlan } from '../../places'

// The six round-headed trees in the grass at the kerbs of Coniston Road. Places,
// heights and crowns come from the Environment Agency survey flown on 11 December
// 2019. The views of February 2021 show dense dark evergreen heads on short
// straight stems. The kind is not verified. Four stand up to half a metre further from
// the road than the middle of their crown, so that the stem is behind the kerb.
// The one opposite the middle of the east side is drawn 0.2 m taller to keep its branches off the road:
// https://www.geograph.org.uk/photo/6745102
// https://www.geograph.org.uk/photo/6745106
// Those of Lichfield Road come from the same survey. The birch before 48 stands in
// https://www.geograph.org.uk/photo/8215463 (December 2025). The other two are moved
// off the footway and their kind is unknown. The trees round the corner block of
// flats are in nevilleRoad.ts.
export default {
  trees: [
    // East side, from the south
    [2010.1, 1746.9, 5, 3.4],
    [2015.6, 1725.7, 6.2, 4],
    [2020.4, 1707.2, 5.1, 3.6],
    // West side
    [2002.7, 1748, 6.4, 3.6],
    [2009.1, 1722.9, 4.4, 3.2],
    [2018.6, 1687.1, 4.9, 3.4],
    // Lichfield Road east of Cowper Road
    // The birch before 48 was 8.6 m high in the survey. Photographs of December 2025 show it well
    // above the ridges, as in Geograph 8215463. Its present height and crown are estimates.
    [2195, 1584.6, 13.5, 7.5, 'Betula'],
    [2212.4, 1591.3, 5.6, 2.8],
    [2255, 1593.3, 6, 3],
  ],
} satisfies PlacePlan
