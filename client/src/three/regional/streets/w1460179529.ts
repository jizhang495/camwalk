import type { StreetStudy } from '../streetStudies'

// The court between Whitehouse Lane and Yeoman Drive. December 2026 OSM
// locates the shared entrance walk w1460179528 and the recessed service
// road w1460179529. The EA 1 m regional composite (2022, local flight
// unconfirmed) gives 5.4/7.8, 9.1/11.3 and 8.6/12.5 m respectively.
// First range has a fitted gable. Other slopes, use of the lower wing,
// landing arrangement, finish and all windows estimated. Keep the footway
// w1434600807 beside the long return clear of projections at ground level.

export default {
  blocks: [
    [
      'w1460179532',
      'courtFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.4,
        ridge: 7.8,
        ridges: 'along',
        overhang: 0.18,
        wall: 'gault:#c4a982',
        cover: 'concrete:#695346',
        frame: '#e4e2d8',
        door: '#485352',
        canopy: 'hood',
        bands: [[2.67, 0.12, 'brick:#965b49']],
        walls: { 0: ['WwnwW', 'WwdwW'], 1: ['sn'], 2: ['wsWw'], 3: ['.'] },
        paths: [
          [
            [5.62, 0],
            [5.62, -6.65],
          ],
        ],
      },
    ],
    [
      'w1460179533',
      'courtFlats',
      {
        front: 0,
        eaves: 9.1,
        ridge: 11.3,
        roof: 'hip',
        overhang: 0.2,
        cover: 'concrete:#665148',
        wall: 'gault:#c8b18b',
        door: '#405657',
        canopy: 'none',
        frame: '#ece9e0',
        walls: { 0: ['Wgw', 'WDw'], 1: ['s'], 2: ['wnW', 'wLW'], 3: ['.'], 4: ['wwWsww'], 5: ['Wnw'] },
        paths: [
          [
            [4.23, 0],
            [4.23, -1.25],
          ],
        ],
      },
    ],
    [
      'w261889885',
      'gardenCourt',
      {
        front: 0,
        eaves: 8.6,
        ridge: 12.5,
        overhang: 0.24,
        // Two hips overlap at the corner. The short return (edges 3–4)
        // has a lower roof in the valley between the wings.
        bars: [
          { at: [-0.23, 19.58, -0.04, 6.68] },
          { at: [-0.24, 8.54, -0.04, 19.06] },
          { at: [7.3, 9.97, 5.48, 8.69], ridge: 10.05 },
        ],
        cover: 'concrete:#6d5045',
        wall: 'gault:#cbb691',
        trim: '#ece8de',
        frame: '#e8e6db',
        rail: '#42474a',
        door: '#42585d',
        canopy: 'hood',
        bands: [
          [2.91, 0.14, 'brick:#9d624b'],
          [5.79, 0.13, 'brick:#9d624b'],
        ],
        walls: {
          0: ['WwJgwJW', 'WwFDwFW'],
          1: ['.'],
          2: ['wwn'],
          3: ['.'],
          4: ['.'],
          5: ['wWsw', 'wWsw'],
          6: ['ngW', 'nDW'],
          7: ['wJwWwJw', 'wFwWwFw'],
        },
        paths: [
          [
            [9.76, 0],
            [9.76, -2.94],
          ],
          [
            [4.1, 18.99],
            [4.1, 20.49],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
