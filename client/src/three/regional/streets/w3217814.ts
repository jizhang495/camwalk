import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Devonshire Road, west side, from Mill Road to the curve beside the mews.
// OSM footprint fronts and the Environment Agency 1 m composite (2022).
// Cambridge City Council, Mill Road and St Matthew's appraisal (2011), p.33:
// stock brick, red eaves, canted ground-floor bays and slates with large stacks.
// https://democracy.cambridge.gov.uk/documents/s4070/Mill%20Road%20and%20St%20Matthews%20CAA.pdf
// Devonshire Road heritage assessment, §6.46 and Fig. 17: painted fronts,
// stone surrounds, low walls and parked cars on this side of the street.
// https://oc2.greatercambridgeplanning.org/download/attachment/1795112#page=48
// Estimates: party lines by frontage width and rear returns, door and paint
// sequence, shop openings, garden planting, parking stations and rear roof steps.
// The mapped fronts run nearly up to the pavement. Allow for the depth
// of the bays and a strip of planting behind the footway on those rows.
// Keep the two small businesses by Mill Road unlettered.
const stock = 'gault:#b49e76'
const light = 'gault:#c4b087'
const red = 'brick:#a4563f'
const slate = 'slate:#585e66'
const white = '#ebe8de'
const navy = '#233b51'
const iron = '#383d42'
const pine = '#305044'
const wine = '#793b36'

// N Chadwick, 17 July 2023, looking south past Angus Close.
// https://www.geograph.org.uk/photo/7845198
// The near run has plain white heads over paired doors, buff cogged
// eaves and short slate hips. Keep the existing canted bay footprints.
// Four pots are visible along the length of each broad shared stack.
// A second bank, the colours behind the glass and the exact house
// numbers along this oblique view are estimates.
// The hips rise about a quarter of the height of an upstairs sash.
// The stone between the front and splay is wider than the sash frames.
const hip = { top: 'hip', hipRise: 0.36, fascia: '#e7e6de', pier: 0.19, lights: 1 } satisfies HomeChange['bay']
const partyStack = {
  stackWall: 'gault:#94846c',
  stackBand: 'gault:#b9a681',
  stackLong: 1.72,
  pots: 8,
  potColour: '#bda17b',
} satisfies HomeChange
const angus = {
  ...partyStack,
  porch: 'none',
  lintel: 'render:#f3f1e8',
  dentil: 'gault:#cbb995',
  wall: 'gault:#beac8d',
  cover: 'slate:#403e3c',
  hood: 'slate:#514f4b',
  sill: '#edece4',
  upperWindows: [
    [0.22, 0.9, 1],
    [0.7, 0.98, 1],
  ],
  panes: [1, 1],
  bay: hip,
} satisfies HomeChange

export default {
  // Grey tarmac beside the lower Carter Bridge ramp. Estimate the tint in
  // shared shade, from John Sutton, https://www.geograph.org.uk/photo/7328404
  // (1 November 2022). The opposite walk remains flagged.
  walks: [
    [8, -1, 'asphalt:#b2aba4'],
    [9, -1, 'asphalt:#b2aba4'],
  ],
  parking: [
    [1, 31, 1.9, 1],
    [1, 38, 1.9, 6],
    [1, 74, 1.9, 4],
    [1, 89, 1.9, 7],
    [1, 163, 1.9, 3],
    [1, 170, 1.9, 2],
    [2, 17, 1.9, 5],
  ],
  blocks: [
    [
      'w134663918',
      'store',
      {
        front: 0,
        wall: 'painted:#e1dccd',
        eaves: 3.6,
        ridge: 5.7,
        roof: 'gable',
        cover: slate,
        walls: { 0: ['WWdWW'], 1: ['.s.'], 2: ['sd.s'], 3: ['s.s'] },
        head: 2.8,
        frame: iron,
        door: pine,
        sizes: { W: [2.24, 2.15, 2] },
        bands: [[3.12, 0.42, 'board:#304a48']],
      },
    ],
    [
      'w134666172',
      'store',
      {
        front: 0,
        wall: stock,
        roof: 'gable',
        ridges: 'across',
        eaves: 4.1,
        ridge: 5.4,
        cover: 'slate:#62656a',
        walls: { 0: ['W'], 1: ['d'], 2: ['s..s'], 3: ['ds'] },
        frame: iron,
        door: navy,
        head: 2.6,
        displayWindows: { 0: 'clear', 1: 'clear', 2: 'clear' },
        sizes: { W: [2.54, 2.05, 3] },
        bands: [[3.12, 0.27, red]],
        lintel: red,
      },
    ],
  ],
  homes: [
    {
      type: 'stoneBayRow',
      wall: stock,
      cover: slate,
      lintel: 'render:#e5ddc8',
      dentil: red,
      cogged: 'eaves',
      bay: { at: 0.69, out: 0.64, wide: 2.29, lights: 2, paint: white },
      stackWall: stock,
      stackRows: 2,
      pots: 6,
      stackBand: red,
      doorStyle: 'long',
      heads: [2.56, 5.26],
      tall: [1.76, 1.59],
      outrigger: false,
      gardenWall: stock,
      divider: 'wall',
      paving: 'tiles',
      drive: 'none',
      homes: [
        // The pair immediately north of the former Mission Hall.
        [
          'w134666153',
          'RL',
          {
            edge: 0,
            depth: 7.84,
            eaves: 5.6,
            ridge: 7.4,
            garden: 'paved',
            heads: [2.44, 4.99],
            bay: false,
            lower: [[0.67, 1.27, 2]],
            each: { 0: { paint: navy }, 1: { paint: pine, coat: 'painted:#eae4d5' } },
          },
        ],
        [
          'w134666179',
          'RLRLR',
          {
            edge: 0,
            setBack: 1.1,
            depth: 7.4,
            eaves: 5.8,
            ridge: 8.3,
            each: {
              0: { paint: iron, garden: 'rail' },
              1: { paint: pine, wall: light },
              2: { paint: wine, garden: 'privet' },
              3: { paint: navy, loft: ['box'] },
              4: { paint: iron, coat: 'painted:#e5e2d7' },
            },
          },
        ],
        [
          'w134666176',
          'LRLRLRLRLRL',
          {
            edge: 0,
            setBack: 0.85,
            depth: 7.25,
            eaves: 6.1,
            ridge: 8.1,
            at: [5.1, 10.15, 15.25, 20.35, 25.4, 30.5, 35.6, 40.7, 45.8, 50.95],
            each: {
              0: { paint: pine, wall: light, garden: 'rail' },
              1: { paint: navy, loft: ['lights'] },
              2: { paint: white, coat: 'painted:#d3d1bc' },
              3: { paint: wine, garden: 'privet' },
              4: { paint: '#336469', wall: light },
              5: { paint: iron, bay: { top: 'hip' } },
              6: { paint: pine, coat: 'painted:#ece6d9', loft: ['box'] },
              7: { paint: navy, garden: 'open' },
              8: { paint: wine, wall: 'gault:#a79070' },
              9: { paint: iron, loft: ['light'] },
              10: { paint: pine, garden: 'rail' },
            },
          },
        ],
        // Taller break in the roofline, still tagged as two floors.
        [
          'w134666161',
          'RLRL',
          {
            edge: 0,
            depth: 7.45,
            eaves: 7.6,
            ridge: 10.2,
            heads: [3.04, 6.47],
            tall: [2.15, 2.02],
            bay: { wide: 2.56, paint: '#e9dbbc' },
            band: red,
            bandAt: [3.62, 6.94],
            bandOn: 'front',
            each: {
              0: { paint: iron },
              1: { paint: wine, garden: 'privet' },
              2: { paint: navy, loft: ['lights'] },
              3: { paint: pine },
            },
          },
        ],
        [
          'w134666188',
          'LRL',
          {
            edge: 2,
            setBack: 1.25,
            depth: 6.5,
            outrigger: { two: 3, one: 0, wide: 2.9, eaves: 4.9, ridge: 6.1 },
            eaves: 6,
            ridge: 8.1,
            each: {
              0: { paint: pine, garden: 'privet' },
              1: { paint: navy, coat: 'painted:#ebebe2' },
              2: { paint: iron },
            },
          },
        ],
        [
          'w134666137',
          'RL',
          {
            edge: 2,
            setBack: 1.25,
            depth: 6.55,
            outrigger: { two: 3, one: 0, wide: 3.4, eaves: 5, ridge: 6.15 },
            eaves: 6.1,
            ridge: 8,
            each: { 0: { paint: wine, garden: 'rail' }, 1: { paint: navy, wall: light } },
          },
        ],
        // One long outline opposite the mews. Include the short return
        // where the pavement starts to swing towards the station.
        [
          'w134666152',
          'RLRLRLRLRLRLRLRLRLRL',
          {
            edge: [2, 3],
            setBack: 1.25,
            depth: 6.9,
            eaves: 5.9,
            ridge: 8.2,
            outrigger: { two: 4.4, one: 1.65, wide: 3.4, eaves: 5.1, ridge: 6.38 },
            at: [
              5.65, 11.4, 17, 22.65, 28.3, 33.9, 39.55, 45.1, 50.75, 56.4, 62.05, 67.65, 73.25, 78.85, 84.45,
              90, 95.55, 101.15, 106.8,
            ],
            each: {
              0: { paint: iron, bay: { top: 'hip' } },
              1: { paint: navy, garden: 'privet' },
              2: { paint: pine, wall: light, loft: ['box'] },
              3: { paint: iron, wall: light },
              4: { paint: wine, coat: 'painted:#eae7df' },
              5: { paint: pine, garden: 'rail' },
              6: { paint: navy, garden: 'privet' },
              7: { paint: '#3a6460', loft: ['lights'] },
              8: { paint: iron, bay: { top: 'hip' } },
              9: { paint: wine, garden: 'open' },
              10: { paint: navy, wall: light },
              // The pale break and dark front dormer line up near the change
              // in the 1 m survey. Its date and precise span are uncertain.
              // Keep the party wall and fit the box below the existing ridge.
              11: {
                ...partyStack,
                paint: pine,
                coat: 'painted:#efeee7',
                dormers: [[0.5, 3.36, 3, 7.89, 1.46]],
                dormerWall: 'board:#3e4044',
              },
              12: { ...angus, paint: iron, loft: ['box'] },
              13: { ...angus, paint: wine, garden: 'privet' },
              14: { ...angus, paint: '#476467', bay: { ...hip, lowerGlass: '#a2a9aa' } },
              15: { ...angus, paint: iron },
              16: { ...angus, paint: navy, garden: 'privet' },
              17: { ...angus, paint: pine, wall: light, bay: { ...hip, lowerGlass: '#c7c5ba' } },
              18: { ...angus, paint: '#a13539', bay: { ...hip, hipRise: 0.4, lowerGlass: '#d0cdc3' } },
              19: { ...angus, paint: '#932c31', garden: 'rail', bay: { ...hip, lowerGlass: '#b1b5b2' } },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
