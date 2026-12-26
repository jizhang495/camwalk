import type { StreetStudy } from '../streetStudies'

// Girton College, Tower Drive. The mapped drive cuts edge 7 at 9.89 m and leaves
// across 17 at 10.30 m (distance along 7). The five-stage tower stands over a
// vaulted carriageway, Historic England 1331334, listed 14 September 1984.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
// Give walking and the provisional building the same clear span as the stone
// jambs in blocks/w155223719.ts. Width and heights under the vault are estimates.
// No change to the access tags. The EA 2022 range 10.3–13.9 m is for the wing.
export default {
  blocks: [
    [
      'w155223719',
      'courtFlats',
      {
        front: 7,
        floors: 3,
        ground: 4.35,
        eaves: 10.3,
        ridge: 13.9,
        paths: false,
        wall: 'brick:#ac5942',
        cover: 'concrete:#925345',
        frame: '#ece3d5',
        walls: { 7: ['ww.wwwWWwww', 'wwTwwWWwwww'] },
        widths: { 7: [3.6, 3.6, 5.6, 3.55, 3.55, 3.55, 3.55, 3.55, 3.55, 3.55, 3.55] },
        sizes: { T: [4.6, 4.1, 0] },
        arch: true,
      },
    ],
  ],
} satisfies StreetStudy
