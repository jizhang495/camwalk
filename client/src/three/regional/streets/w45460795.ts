import type { StreetStudy } from '../streetStudies'

// Milton Road at Mitcham’s Corner. The larger houses step up beside Herbert Street.
// Cambridge City Council, Mitcham’s Corner Development Framework (2017), p19
// https://www.cambridge.gov.uk/media/7100/mitchams-corner-development-framework-spd.pdf#page=19
// The 113 m terrace w1286884079 is interpreted as eleven pairs with shared stacks.
// At w166075646 the third level is in the pitched roof given the survey eaves.
//
// The Fellows House w694577791 (Milton / Gilbert) has a brick base and recessed metal
// top. The highest slope reaches 14.9 m. Bay rhythm, lobby and courtyard are estimates.
// https://www.cambridge2000.com/cambridge2000/html/2021/P53020219.html
// https://studiomoren.co.uk/media/pages/about-us/334b373579-1692014183/dexter-moren-associates-annual-2020-2021.pdf#page=26
// Cambridge Manor w96443924, three mapped levels. Roof breaks and finishes inferred.
// https://www.tlccare.co.uk/homes/cambridge-manor/
// https://www.carechoices.co.uk/wp-content/uploads/2014/11/Cambridgeshire-Care-Directory-2015.pdf#page=52
// Footprints and mapped levels from the regional OSM extract (16 December 2026).
// Eaves and ridges use the regional Environment Agency survey where available.
// Flight date unverified. Party lines, doors, individual finishes, boundaries
// and unseen rear elevations are estimates.

export default {
  homes: [
    {
      type: 'stoneBayRow',
      homes: [
        [
          'w1286884079',
          'RLRLRLRLRLRLRLRLRLRLRL',
          {
            edge: 2,
            eaves: 6.1,
            ridge: 8.8,
            depth: 8.5,
            wall: 'gault:#b49e78',
            cover: 'slate:#66676c',
            garden: 'wall',
            divider: 'wall',
            scraper: true,
            panes: [2, 1],
            stack: 'far',
            outrigger: { two: 3.2, one: 2.5 },
            each: {
              '0': { paint: '#374740', garden: 'privet' },
              '1': { paint: '#77302a', garden: 'rail', loft: ['light'] },
              '2': { coat: 'painted:#ebe6d7', paint: '#375062', garden: 'hedge' },
              '3': { paint: '#272d31', panes: [1, 1] },
              '4': { paint: '#374953', loft: ['lights'], garden: 'privet' },
              '5': { paint: '#78413c', garden: 'rail' },
              '6': { coat: 'painted:#dfd8c7', paint: '#30413a' },
              '7': { paint: '#2c4255', garden: 'beds', outrigger: { two: 3.9, one: 2.2 } },
              '8': { paint: '#644033', panes: [1, 1], garden: 'privet' },
              '9': { paint: '#763432', loft: ['light'] },
              '10': { paint: '#2c403a', garden: 'rail' },
              '11': { paint: '#3a4558', frame: '#d2cfbf' },
              '12': { paint: '#732e29', garden: 'hedge' },
              '13': { paint: '#2d3339', coat: 'painted:#eeeadd' },
              '14': { paint: '#29413f', garden: 'privet', loft: ['lights'] },
              '15': { paint: '#303335', panes: [1, 1] },
              '16': { paint: '#42535e', garden: 'beds' },
              '17': { paint: '#4d3531', garden: 'hedge' },
              '18': { paint: '#294841', loft: ['light'] },
              '19': { paint: '#32465b', garden: 'none', bins: false },
              '20': { paint: '#753831', garden: 'none', panes: [1, 1], bins: false },
              '21': { paint: '#353936', coat: 'painted:#e0dfd5', garden: 'none', bins: false },
            },
          },
        ],
      ],
    },
    {
      type: 'tallBaySemi',
      homes: [
        [
          'w176772091',
          'R',
          {
            edge: 2,
            eaves: 5.8,
            ridge: 7.9,
            depth: 9.7,
            garden: 'privet',
            drive: 'front',
            wall: 'gault:#b19b73',
            upper: 'dash:#dbd6c4',
            cover: 'plain:#6b4f44',
            rear: [2.6, 3.7, 'lean'],
            paint: '#293e43',
          },
        ],
        [
          'w176772100',
          'L',
          {
            edge: 0,
            eaves: 6,
            ridge: 8.1,
            depth: 9.7,
            garden: 'wall',
            drive: 'front',
            wall: 'gault:#b19b73',
            upper: 'dash:#e2dece',
            cover: 'plain:#6b4f44',
            rear: 2.85,
            paint: '#6c352f',
          },
        ],
      ],
    },
    {
      type: 'baySemi',
      homes: [
        [
          'w176772104',
          'L',
          {
            edge: 2,
            eaves: 5.7,
            ridge: 7.5,
            depth: 9.7,
            garden: 'hedge',
            drive: 'side',
            paint: '#38463c',
            rear: [
              [5.2, [4.9, 6.2, 'gable']],
              [5.8, 2.8],
            ],
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      homes: [
        [
          'w166075662',
          'RLRL',
          {
            edge: 10,
            eaves: 4.8,
            ridge: 7,
            depth: 7.5,
            heads: [2.15, 4.35],
            tall: [1.3, 1.2],
            garden: 'wall',
            divider: 'rail',
            wall: 'gault:#ac946b',
            arch: 'segment',
            outrigger: false,
            rear: [
              [4.2, [4.45, 5.55, 'shed']],
              [3, 2.7],
            ],
            each: {
              '0': { paint: '#2c4541' },
              '1': { paint: '#6b302b', garden: 'rail' },
              '2': { coat: 'painted:#e8e2d1', paint: '#35373b' },
              '3': { garden: 'hedge', paint: '#374c65' },
            },
          },
        ],
      ],
    },
    {
      type: 'gabledVilla',
      homes: [
        [
          'w166075638',
          'RL',
          {
            edge: 2,
            eaves: 5.9,
            ridge: 9.3,
            depth: 9.1,
            garden: 'privet',
            divider: 'wall',
            wall: 'gault:#b49e77',
            rear: [5.4, 6.7, 'shed'],
            each: { '0': { paint: '#612e29' }, '1': { garden: 'rail', paint: '#2d403a' } },
          },
        ],
      ],
    },
    {
      type: 'tallTownRow',
      homes: [
        [
          'w1434599568',
          'L',
          {
            edge: 2,
            eaves: 8.9,
            ridge: 11.5,
            depth: 8.7,
            wall: 'gault:#b8a07a',
            paint: '#2f3e39',
            porch: 'round',
            motif: true,
            loft: ['light'],
          },
        ],
        [
          'w166075650',
          'R',
          {
            edge: 2,
            eaves: 8.9,
            ridge: 11.2,
            depth: 8.7,
            wall: 'gault:#b8a07a',
            paint: '#623027',
            porch: 'round',
            motif: true,
            garden: 'wall',
          },
        ],
        [
          'w166075655',
          'RLRL',
          {
            edge: 10,
            eaves: 9,
            ridge: 11.7,
            depth: 9.35,
            wall: 'gault:#ae9975',
            porch: 'round',
            doorStyle: 'long',
            keys: true,
            band: 'render:#e3dcc7',
            bandAt: [3.45],
            rear: [5.7, 6.65, 'shed'],
            outrigger: false,
            each: {
              '0': { paint: '#2e4037' },
              '1': { paint: '#31383e', garden: 'privet', loft: ['lights'] },
              '2': { paint: '#743832', coat: 'painted:#ece6d5' },
              '3': { paint: '#2e3f57', garden: 'wall' },
            },
          },
        ],
      ],
    },
    {
      type: 'roundDoorRow',
      homes: [
        [
          'w166075646',
          'R',
          {
            edge: 2,
            eaves: 6.8,
            ridge: 9.7,
            depth: 9.5,
            wall: 'gault:#b09871',
            garden: 'none',
            paint: '#2c423c',
            heads: [2.7, 5.8],
            tall: [1.7, 1.65],
            dormers: [[0.48, 1.5, 2]],
            dormerRoof: 'gable',
            outrigger: false,
            rear: [
              [8, [5.7, 7, 'gable']],
              [8, 3.1],
            ],
            walls: {
              left: {
                lower: [
                  [0.27, 1.1, 2],
                  [0.72, 1.1, 2],
                ],
                upper: [
                  [0.27, 1.1, 2],
                  [0.72, 1.1, 2],
                ],
                gable: [[0.5, 1.04, 2]],
              },
            },
            bins: false,
          },
        ],
      ],
    },
    {
      type: 'stoneBayVilla',
      homes: [
        [
          'w166364340',
          'RL',
          {
            edge: 2,
            eaves: 6.6,
            ridge: 8.5,
            depth: 9.4,
            garden: 'rail',
            divider: 'wall',
            wall: 'gault:#ad9876',
            rear: [5.35, 6.9, 'shed'],
            each: { '0': { paint: '#314438', garden: 'privet' }, '1': { paint: '#6b3330' } },
          },
        ],
      ],
    },
    {
      type: 'flatFront',
      homes: [
        [
          'w166364363',
          'R',
          {
            edge: 4,
            eaves: 5.5,
            ridge: 6.9,
            depth: 7,
            garden: 'hedge',
            paint: '#394555',
            wall: 'gault:#bca67f',
            rear: [2.6, 3.45, 'lean'],
            lower: [
              [0.45, 1.6, 2],
              [0.76, 1.6, 2],
            ],
            upperWindows: [
              [0.18, 1.2, 2],
              [0.45, 1.6, 2],
              [0.76, 1.6, 2],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w468508057',
      'courtFlats',
      {
        front: 2,
        eaves: 7.2,
        ridge: 8.8,
        floors: 2,
        roof: 'hip',
        wall: 'gault:#b9a784',
        cover: 'slate:#626364',
        bands: [[3.6, 0.13, 'brick:#9e6150']],
        walls: { '0': ['wwswwsw', 'wwdwwsw'], '1': ['nwWwn', 'nwWwn'], '2': ['WwwWwwW', 'WwwDwwW'] },
        usual: ['ws'],
        canopy: 'hood',
        door: '#2a4540',
      },
    ],
    [
      'w96443924',
      'gardenCourt',
      {
        front: 6,
        eaves: 9,
        ridge: 12,
        wall: 'gault:#bdab89',
        cover: 'plain:#715647',
        sill: '#e5e2dc',
        bands: [
          [3.02, 0.15, 'brick:#925746'],
          [6.03, 0.15, 'brick:#925746'],
        ],
        pitch: 3.15,
        usual: ['wsw'],
        walls: {
          '1': ['wwwnwww', 'wwwdwww'],
          '5': ['nwWwwn'],
          '6': ['wwWwwwnwwwwWww', 'wwWwwwDwwwwWww'],
          '7': ['wWwwwwgwwwwgwwwwW', 'wWwwwwgwwwwgwwwwW'],
          '8': ['wwWwwn'],
        },
        gablets: [
          [6, 0.178, 5.8],
          [6, 0.82, 5.8],
          [7, 0.09, 5.7],
          [7, 0.91, 5.7],
        ],
        gablePosts: true,
        canopy: 'gable',
        door: '#39433b',
      },
    ],
    [
      'w694577791',
      'cityFlats',
      {
        front: 6,
        eaves: 10.4,
        ridge: 10.4,
        floors: 3,
        ground: 4,
        parapet: 0.45,
        wall: 'brick:#905a45',
        base: 'brick:#734839',
        panel: 'zinc:#4c5054',
        frame: '#363d42',
        sill: '#57595a',
        slab: '#474849',
        trim: '#494c4e',
        door: '#393e43',
        piers: 0.12,
        pitch: 3.55,
        canopy: 'slab',
        sizes: { F: [1.95, 2.25, 2], P: [1.45, 2.25, 2] },
        usual: ['FFP', 'FFw'],
        walls: {
          '1': ['FFFPFFFFF', 'FFFPFFPFF'],
          '3': ['FFFFPFFF', 'XXXDPFFF'],
          '6': ['FFFFF', 'XXDXX'],
          '7': ['FFFFPFFFFFPFFFFFPFFFFFPF', 'XXXXXFFPFFPFFPFFPFFPFFPF'],
          '8': ['FPFFPFFPFFF', 'wPwwgPwwPww'],
        },
        finishes: { a: 'zinc:#45494b', b: 'brick:#64473a' },
        clad: { '6': ['.aaa.', 'aaaaa'], '7': ['....a.....a.....a.....a.', 'aaaaab............b.....'] },
        top: {
          back: 1.5,
          high: 3.05,
          wall: 'zinc:#55595b',
          usual: ['FFP'],
          walls: { '6': ['FFF'], '7': ['FFFPFFFPFFFPFFFPFFFPFFF'] },
          roof: 'lean',
          rise: 1.45,
          overhang: 0.25,
        },
      },
    ],
    [
      'w166075648',
      'store',
      {
        front: 4,
        eaves: 3.3,
        ridge: 4.3,
        roof: 'gable',
        wall: 'gault:#a89471',
        cover: 'slate:#626265',
        walls: { '0': ['ssw'], '2': ['wn'], '4': ['wd'] },
        door: '#485548',
      },
    ],
    [
      'w166075627',
      'courtFlats',
      {
        front: 6,
        eaves: 8.5,
        ridge: 10.9,
        roof: 'gable',
        wall: 'gault:#b9a27e',
        cover: 'slate:#606269',
        bands: [
          [2.82, 0.14, 'brick:#94543d'],
          [5.63, 0.14, 'brick:#94543d'],
        ],
        walls: { '3': ['www'], '5': ['.'], '6': ['wwnww', 'wwDww'], '7': ['wsw'] },
        canopy: 'hood',
        door: '#343e47',
      },
    ],
    [
      'w166364343',
      'councilFlats',
      {
        front: 14,
        eaves: 5.6,
        ridge: 7,
        floors: 2,
        wall: 'gault:#bca786',
        cover: 'concrete:#685750',
        walls: { '10': ['wWwswWw'], '12': ['WwnwW', 'WwdwW'], '14': ['WwnwwW', 'WwDwwW'], '15': ['wnw'] },
        usual: ['ws'],
        canopy: 'slab',
        door: '#37494a',
      },
    ],
    [
      'w166075636',
      'courtFlats',
      {
        front: 8,
        eaves: 8.2,
        ridge: 10.1,
        roof: 'hip',
        wall: 'gault:#bca889',
        cover: 'plain:#695245',
        bands: [
          [2.8, 0.12, 'brick:#965b46'],
          [5.45, 0.12, 'brick:#965b46'],
        ],
        walls: { '0': ['wnww'], '5': ['wsw'], '6': ['wWw'], '8': ['wwww', 'wDww'], '9': ['wsw'] },
        canopy: 'hood',
        door: '#3a4943',
      },
    ],
  ],
} satisfies StreetStudy
