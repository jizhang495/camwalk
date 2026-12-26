import type { PlacePlan } from '../../places'

// Street trees of Lichfield Road west of Cowper Road, in the grass at the kerb:
// narrow upright crowns of three ages, the oldest nearly as high as the ridges. The
// kind is not verified. The survey flown on 11 December 2019 found the three at
// (2034.5, 1612), (2046.1, 1592.1) and (2058.7, 1591.5). The others are placed to a
// few metres from views of 2018 to 2024, and all sizes are estimates:
// https://www.geograph.org.uk/photo/5673628
// https://www.geograph.org.uk/photo/7786134
// https://www.geograph.org.uk/photo/7815384
// https://www.geograph.org.uk/photo/7037310
// The silver birch stands in the front garden of 34 (photo 6194155, June 2019) and
// the clipped yew in that of 41 (photo 7815384, July 2024).
export default {
  trees: [
    // North side, from the west
    [1986.8, 1628.1, 5, 1.5],
    [2034.7, 1601.7, 6.8, 2.4],
    [2046.1, 1592.1, 8.8, 3.8],
    [2061.9, 1578.7, 5.6, 1.7],
    [2071.3, 1570.8, 9, 3.8],
    [2095.7, 1550.2, 5.4, 2.2],
    [2107, 1544.3, 5.2, 1.7],
    [2129.7, 1549.4, 5.4, 1.7],
    // The young cherry between two stakes in front of 7 and 9, in blossom in April 2026:
    // https://www.geograph.org.uk/photo/8287163
    [2005.2, 1622.9, 3.9, 1.6, 'Prunus'],
    // South side
    [1989.5, 1635.4, 5.2, 1.6],
    [2017.7, 1625.2, 6.6, 2.4],
    [2034.5, 1612, 5.6, 2],
    [2058.7, 1591.5, 8.8, 3.8],
    [2076.4, 1576.6, 5.3, 1.6],
    [2092.1, 1563.3, 5, 1.5],
    [2115.6, 1553.2, 5, 1.5],
    // The lime on the lawn between 67 and the flats, higher than the ridges in December 2025. It was
    // bare then, and the survey of 2019 has lost it. Its place is good to about 2 m, its size is an estimate:
    // https://www.geograph.org.uk/photo/8215463
    [2209.8, 1574.8, 15, 8.5, 'Tilia'],
    // Front gardens
    [2135.7, 1564.1, 8.2, 4.6, 'Betula'],
    [2100.6, 1538.6, 3, 1.9, 'Taxus'],
  ],
} satisfies PlacePlan
