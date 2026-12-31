import type { StreetStudy } from '../streetStudies'

// High Street, Chesterton. A single roof covers three addresses. In OSM
// n1434338981, n9175592037, n7313008157 run west to east. The long edge
// looks towards w42222553, the short return onto the service lane.
// See chestertonHighShops for the photographed return and estimated fittings.
// EA TL4555 puts most of the deck near 3.15 m above the street. Allow
// another 0.37 m for the parapet instead of adding upper-storey windows.
export default {
  parade: [
    [
      'w130141743',
      {
        edge: 0,
        shops: ['ink', 'damson', 'bottle'],
        wall: 'stock:#e0ccb2:#b7a595:0.42',
        floors: 1,
        heights: [3.52, 3.52],
      },
    ],
  ],
  // High Street side of Mordell Court. Follow the two facets across
  // the existing stair and the wall past the service lane. The higher
  // block is here, the lower one at w108259555. Door locations retain
  // the previous layout. Window sizes, colours and finishes are estimates.
  blocks: [
    [
      'w130141756',
      'gardenCourt',
      {
        front: 0,
        eaves: 7.892,
        ridge: 9.54,
        floors: 3,
        overhang: 0.282,
        ridges: 'along',
        canopy: 'slab',
        door: '#334849',
        wall: 'gault:#c6aa83:#b6a893:0.38',
        cover: 'concrete:#695b4c',
        trim: '#544e43',
        gutter: '#454540',
        frame: '#eae7db',
        sill: '#d8c7ac',
        bands: [[0.312, 0.136, 'brick:#8a6850']],
        street: ['Wg', 'WD'],
        widths: { 0: [0.485, 0.515] },
        walls: { 1: ['WW'], 2: ['nsw'], 3: ['WnwnW'], 4: ['wnw'] },
        sizes: { W: [1.998, 1.256, 3], w: [1.494, 1.211, 2], n: [0.818, 1.217, 1] },
        recesses: { 0: { deep: 0.142, sill: 0.074 }, 1: { deep: 0.142, sill: 0.074 } },
        paths: [
          [
            [5.661, 0],
            [5.661, -5.31],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
