import type { PlacePlan } from '../../places'

// The west side of Station Square by Nos 3 and 4. The January 2017 report
// (§6.12) calls for eleven trees in hard paving. CB1's 2024 views show the
// young trees outside the new shops. Follow the mapped stems, including the
// one beside the passage to Mill Park. Sizes for the new trees are estimates.
// https://democracy.cambridge.gov.uk/documents/g2989/Public%20reports%20pack%2004th-Jan-2017%2010.00%20Planning.pdf?T=10#page=49
// https://www.cb1cambridge.co.uk/offices/three-and-four-station-square
export default {
  trees: [
    // w1523588207. Estimate a small crown like those across Mill Park.
    [1269.2, 1126.8, 6.5, 3.8],
    // w1442892782. The older tree by the south edge is visible in the
    // Environment Agency 1 m composite, TL4555, flight P_10771, 11 Dec 2019.
    // Height from the 90th percentile of first returns above ground within
    // 3.6 m of the stem. Diameter from 16 rays at half height.
    [1298.6, 1145, 9.1, 4],
    // The flight predates the new paving. Use the height of the older tree
    // as a guide for the plaza rows, with slimmer crowns and a clear stem.
    // Estimate the north end of the row across from [1302.1, 1093.5].
    // The opposite row runs (-3.6, 9) to [1298.5, 1102.5]. Keep the mapped x
    // and take z from the perpendicular, 1093.5 + 14.4 × 0.4. That puts the
    // trunk 0.9 m north of the marker, clear of the station approach.
    // Keep a slightly narrower crown here over the diagonal walk.
    [1316.5, 1099.3, 9, 3.2],
    [1313.2, 1109, 9, 3.5],
    [1309.5, 1116.6, 9, 3.5],
    [1307, 1123.6, 9, 3.5],
    [1302.3, 1113.7, 9, 3.5],
    [1298.2, 1121.9, 9, 3.5],
    [1302.1, 1093.5, 9, 3.5],
    [1298.5, 1102.5, 9, 3.5],
    [1291.1, 1118.5, 9, 3.5],
  ],
} satisfies PlacePlan
