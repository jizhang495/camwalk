import type { PlacePlan } from '../../places'

// Mature trees in the shared gardens, described in 2025:
// https://fs-02.apex27.co.uk/data_f3d5/listing_74971_0037_78a531b9.pdf
// EA TL4060, 11 Dec 2019. A broad crown on the island between the
// two arms peaks at 7.19 m, with two lower ones on the approach.
// Estimate stems from first returns and allow room for both walks.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
export default {
  bounds: [-475, -1928, -453, -1900],
  trees: [
    [-467.9, -1929.4, 7.2, 6.5],
    [-487.4, -1921, 5.2, 4.05],
    [-486.55, -1907.23, 5.2, 4.1],
  ],
} satisfies PlacePlan
