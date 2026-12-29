import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Argyle Street, both sections at Hope Street. See the street survey in
// Borough Architects, 51–53 Argyle Street, Oct 2019, pp. 3–7
// https://capturingcambridge.org/wp-content/uploads/2024/02/51-53_DAS-191019.pdf
// The area's narrow gault frontages have low slate eaves, stone or brick
// heads, two-over-two sashes and doors straight onto the pavement. The
// cottage roofs at the bend step down from the Cockburn Street end.
//
// Groups and widths follow the OSM party lines at 774e0cc2a. The EA 1 m
// composite gives a consistent ridge within each group, even where the
// returns on a single eave jump by a metre. Fit each run together. The
// allocation of brick details, alterations, paint and back additions is
// estimated. No change to the footways at the junction.
// The regional composite does not give a flight date for these plots.
const argyle = {
  wall: 'gault:#bbaa87',
  cover: 'slate:#616469',
  stackWall: 'gault:#a18f70',
  stackBand: 'brick:#865543',
  crest: '#726563',
  panes: [2, 1],
  doorStyle: 'long',
  garden: 'paved',
  outrigger: { two: 2.85, one: 2.25, wide: 2.48 },
} satisfies HomeChange

// South side. In street view the houses in each row read east to west.
// Leave the lane behind the last gable open.
const lowEaves = {
  ...argyle,
  edge: 1,
  eaves: 5.35,
  ridge: 7.25,
  depth: 6.62,
  wall: 'gault:#b6a27c',
  cover: 'slate:#65666a',
  door: 0.82,
  pots: 6,
  heads: [2.34, 4.8],
  tall: [1.53, 1.38],
  outrigger: { two: 2.55, one: 2.15, wide: 2.28 },
} satisfies HomeChange

export default {
  // Asphalt round the Charles Street corner and up to the paired
  // 2021 houses. N Chadwick, 16 July 2023, Geograph 7836135.
  walks: [
    [0, -1, 'asphalt:#aaa6a0'],
    [0, 1, 'asphalt:#aaa6a0'],
    [1, -1, 'asphalt:#aaa6a0'],
    [1, 1, 'asphalt:#aaa6a0'],
    [2, -1, 'asphalt:#aaa6a0'],
    [2, 1, 'asphalt:#aaa6a0'],
  ],
  homes: [
    // Four opposite the mouth of Cockburn Street, then two slightly
    // higher fours with alleys between the plain brick gables.
    {
      ...argyle,
      type: 'lintelRow',
      edge: 1,
      eaves: 5.5,
      ridge: 7.6,
      depth: 7.35,
      motif: true,
      lintel: 'render:#ede6d9',
      dentil: 'gault:#c2b38e',
      cogged: 'eaves',
      homes: [
        [
          'w1446978988',
          'R',
          {
            paint: '#254942',
            scraper: true,
            loft: ['light'],
            upperWindows: [
              [0.2, 0.84, 1],
              [0.69, 1.07, 1],
            ],
          },
        ],
        ['w1446978989', 'L', { paint: '#3b495d', plinth: 'painted:#635e56' }],
        ['w1446978990', 'R', { paint: '#7b3836', coat: 'painted:#e6dfcf', doorStyle: 'fan', panes: [1, 1] }],
        [
          'w1446978991',
          'L',
          { paint: '#253f52', scraper: true, outrigger: { two: 3.1, one: 1.65, wide: 2.48 } },
        ],
      ],
    },
    {
      ...argyle,
      type: 'redArchRow',
      edge: 1,
      eaves: 5.6,
      ridge: 7.9,
      depth: 7.35,
      wall: 'gault:#bfaf8b',
      bandAt: [2.82, 4.98],
      bandHigh: 0.12,
      keys: true,
      homes: [
        ['w133170639', 'R', { paint: '#3b4b50', doorStyle: 'panel', plinth: 'painted:#5c574d' }],
        ['w1446978999', 'L', { paint: '#7d352e', scraper: true }],
        ['w1446978998', 'R', { paint: '#243634', frame: '#e2dac9', loft: ['lights'] }],
        ['w1446978997', 'L', { paint: '#586f74', coat: 'painted:#efe9dd', doorStyle: 'panel' }],
      ],
    },
    {
      ...argyle,
      type: 'bandedRow',
      edge: 1,
      eaves: 5.6,
      ridge: 8,
      depth: 7.28,
      bandOn: 'front',
      band: 'brick:#995945',
      lintel: 'render:#dcd5c7',
      outrigger: { two: 3, one: 2.4, wide: 2.43 },
      homes: [
        ['w133170645', 'R', { paint: '#2a414d', doorStyle: 'fan', scraper: true }],
        ['w1446978996', 'L', { paint: '#485644', panes: [1, 1], loft: ['light'], coat: 'painted:#d8d5be' }],
        ['w1446978995', 'R', { paint: '#863e31', scraper: true, plinth: 'brick:#835242' }],
        ['w1446978994', 'L', { paint: '#263e38', frame: '#ebe5d6', doorStyle: 'panel' }],
      ],
    },
    {
      ...lowEaves,
      type: 'plainRow',
      depth: 6.77,
      ridge: 7.3,
      dentil: 'gault:#c0ae86',
      yard: { deep: 9.3, kind: 'fence', gate: 'none', high: 1.58 },
      homes: [
        ['w133170654', 'R', { paint: '#722f2e', scraper: true }],
        ['w1446979006', 'L', { paint: '#303a40', coat: 'render:#e3ddd1', doorStyle: 'half' }],
        ['w1446979005', 'R', { paint: '#314c4a', frame: '#eee9df' }],
        [
          'w1446979004',
          'L',
          {
            paint: '#435473',
            loft: ['light'],
            panes: [1, 1],
            upperWindows: [
              [0.22, 0.73, 1],
              [0.67, 1, 1],
            ],
          },
        ],
      ],
    },
    // Eight in a single run across the Hope Street sightline. The wider
    // end front has room for a second sash above its door.
    {
      ...lowEaves,
      type: 'plainRow',
      lintel: 'brick:#98614e',
      arch: 'segment',
      dentil: 'brick:#905c49',
      cogged: 'eaves',
      yard: { deep: 9.5, kind: 'wall', gate: 'none', high: 1.45 },
      homes: [
        ['w133170652', 'R', { paint: '#223f52', doorStyle: 'fan', plinth: 'painted:#514a44' }],
        ['w1446979013', 'L', { paint: '#617063', coat: 'painted:#e9e3d5', scraper: true }],
        [
          'w1446979012',
          'R',
          { paint: '#6b322a', loft: ['light'], outrigger: { two: 2.55, one: 3.2, wide: 2.28 } },
        ],
        ['w1446979011', 'L', { paint: '#32423a', doorStyle: 'panel', frame: '#ece8dc' }],
        ['w1446979010', 'R', { paint: '#3e5463', scraper: true, panes: [1, 1] }],
        ['w1446979009', 'L', { paint: '#293135', coat: 'painted:#cecbbd', doorStyle: 'panel' }],
        ['w1446979008', 'R', { paint: '#7f3435', sill: '#d1cab8' }],
        [
          'w1446979007',
          'L',
          {
            paint: '#234c48',
            scraper: true,
            upperWindows: [
              [0.18, 0.78, 1],
              [0.66, 1.02, 1],
            ],
            lower: [[0.66, 1.16, 1]],
          },
        ],
      ],
    },
    {
      ...lowEaves,
      type: 'lintelRow',
      eaves: 5.4,
      ridge: 7.35,
      wall: 'gault:#baa880',
      lintel: 'render:#e1d9c8',
      upperWindows: [
        [0.21, 0.69, 1],
        [0.68, 0.91, 1],
      ],
      homes: [
        [
          'w133170638',
          'L',
          {
            paint: '#324553',
            outrigger: false,
            walls: { left: { lower: [[0.51, 0.88, 1]], upper: [[0.51, 0.82, 1]] } },
          },
        ],
        ['w1446979017', 'R', { paint: '#344a3d', scraper: true, outrigger: { two: 2.3, one: 0 } }],
        ['w1446979016', 'L', { paint: '#713530', coat: 'render:#e4ded3', panes: [1, 1] }],
        ['w1446979015', 'R', { paint: '#425f72', doorStyle: 'panel' }],
        ['w1446979014', 'L', { paint: '#303535', loft: ['light'], plinth: 'painted:#645a50' }],
      ],
    },
    // North side, west to east. The first four fronts here are only
    // 3.7–3.8 m wide. East of Hope the rooms are nearly half as wide again.
    {
      ...argyle,
      type: 'plainRow',
      edge: 3,
      eaves: 5.5,
      ridge: 8.1,
      depth: 7.04,
      door: 0.77,
      lower: [[0.66, 0.98, 1]],
      upperWindows: [[0.66, 0.98, 1]],
      heads: [2.39, 4.92],
      dentil: 'gault:#c2ae8c',
      outrigger: { two: 2.7, one: 1.9, wide: 2.12 },
      homes: [
        ['w1446979000', 'R', { paint: '#42505a', doorStyle: 'panel' }],
        ['w1446979001', 'L', { paint: '#80463a', coat: 'painted:#dddcd1', loft: ['light'] }],
        ['w1446979002', 'R', { paint: '#2f453f', scraper: true }],
        ['w1446979003', 'L', { paint: '#465967', panes: [1, 1], plinth: 'painted:#645e56' }],
        [
          'w133169123',
          'R',
          {
            paint: '#762f31',
            upperWindows: [
              [0.19, 0.74, 1],
              [0.68, 0.98, 1],
            ],
            outrigger: { two: 2.6, one: 1.5, wide: 2.4 },
          },
        ],
      ],
    },
    {
      ...argyle,
      type: 'lintelRow',
      edge: 3,
      depth: 7.02,
      eaves: 5.3,
      ridge: 7.4,
      cover: 'slate:#686a6c',
      band: 'brick:#905845',
      bandAt: [2.8],
      bandHigh: 0.15,
      heads: [2.35, 4.78],
      tall: [1.54, 1.35],
      lower: [[0.67, 1.42, 2]],
      upperWindows: [
        [0.21, 0.91, 1],
        [0.67, 1.16, 1],
      ],
      door: 1.12,
      outrigger: { two: 2.94, one: 2.6, wide: 3.04 },
      homes: [
        ['w133169139', 'L', { paint: '#733937', loft: ['light'], doorStyle: 'fan' }],
        ['w1446979020', 'R', { paint: '#30494a', scraper: true, coat: 'painted:#e6decf' }],
        ['w1446979019', 'L', { paint: '#455670', panes: [1, 1], plinth: 'painted:#766d5d' }],
        ['w1446979018', 'R', { paint: '#313636', doorStyle: 'panel', motif: true }],
      ],
    },
  ],
} satisfies StreetStudy
