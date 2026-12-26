import type { PlacePlan } from '../../places'

// Mariner's Way looking towards Capstan Close, October 2015. Estimate the
// low returns from the gaps beside the flower bed and the adjoining drive.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5YNJYK7uYdCBFtyaXCmvMw&heading=64.18&pitch=-6.30&fov=90
// Environment Agency 2022 1 m composite, TL4555, P_10771, 11 Dec 2019.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
// Heights use the 90th percentile of first returns above bare ground
// within 2 m of each stem. Gaps to the last returns suggest foliage.
// Stem positions, crown widths and counts under joined canopies are estimates.
export default {
  // Only the hedges are painted here. Trees stream in their own tiles.
  bounds: [1384, -945, 1390, -919],
  walls: [
    [
      'flower-bed',
      [
        [1384.55, -940.21],
        [1388.05, -942.73],
        [1389.25, -943.62],
        [1388.74, -944.49],
      ],
      0.64,
      1.08,
    ],
    [
      'drive',
      [
        [1386.52, -926.94],
        [1388.45, -920.08],
        [1389.48, -920.34],
      ],
      0.58,
      1.16,
    ],
  ],
  trees: [
    // Western part of the crown shared with the verge birch.
    [1383.8, -942.25, 9.2, 4.2],
    // A lower crown, then the tall group over the w131419448 drive.
    // Keep a single stem in the lawn clear of the drive and garage.
    [1388.45, -926.55, 5.5, 4.2],
    [1398.95, -929.38, 12, 7.2],
    // Set back from the corner so the footways can meet below it.
    [1402.6, -938.45, 7, 5.2],
  ],
} satisfies PlacePlan
