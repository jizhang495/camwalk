import type { StreetStudy } from '../streetStudies'

// Looking across Park Parade from Jesus Green. The 2016 Historic Core
// Appraisal records the two-storey bays, red bands, gault, dwarf walls,
// gabled dormers and change from sashes to casements towards the west.
// https://www.greatercambridgeplanning.org/media/qsupefan/park-parade.pdf
// https://www.greatercambridgeplanning.org/media/p5zd5zfi/portugal-street.pdf
// OSM outlines and EA regional 1 m heights at 774e0cc2a (26 Dec 2026).
// Use the two visible storeys and attic despite the one-level map hints.
// The east ridge is fitted in groups. Door colours and sides, rear wing
// roofs, end gables (including the Dutch gable profiles) and paving are
// estimates. The three western outlines reach nearly to the road. Allow
// for the projecting bays within that line and keep a walking strip clear.
const red = 'brick:#9c5342'
export default {
  homes: [
    {
      type: 'tallBayRow',
      edge: 3,
      depth: 8.87,
      ridgeAt: 4.4,
      eaves: 5.97,
      ridge: 9.7,
      bay: { wide: 2.55, out: 0.6, lights: 2, brick: red, apron: 'gault:#b8aa87' },
      rear: [5.15, 6.38, 'gable'],
      outrigger: false,
      wall: 'gault:#bdad8e',
      band: red,
      bandAt: [2.95, 5.54],
      bandHigh: 0.15,
      dentil: red,
      porch: 'round',
      lintel: red,
      heads: [2.57, 5.27],
      paint: '#384750',
      panes: [2, 1],
      paving: 'tiles',
      garden: 'wall',
      divider: 'wall',
      dormers: [{ at: 0.66, wide: 1.94, lights: 2, roof: 'gable', up: 0.52 }],
      homes: [
        [
          'w100421541',
          'R',
          {
            edge: 1,
            depth: 8.66,
            eaves: 5.75,
            ridge: 9.79,
            dormers: [],
            gables: [{ wide: 3.25, top: 9.18, window: [1.36, 2], wall: red }],
            paint: '#232e37',
          },
        ],
        ['w100421551', 'L', { depth: 8.66, eaves: 5.75, ridge: 9.79, paint: '#354c36', bay: { wide: 2.27 } }],
        ['w100421528', 'R', { edge: 1, paint: '#6d3526', frame: '#f5ede2' }],
        ['w100421533', 'L', { paint: '#473e36', stackBand: red, loft: ['light'] }],
        ['w100421535', 'R', { edge: 1, paint: '#263a50', paving: 'flags', bay: { wide: 2.39 } }],
        [
          'w100421538',
          'L',
          { paint: '#672e2e', panes: [1, 1], dormers: [{ at: 0.68, wide: 2.2, lights: 3, up: 0.67 }] },
        ],
        ['w100421540', 'R', { edge: 1, paint: '#30393e', wall: 'gault:#bdad82' }],
        ['w100421543', 'L', { paint: '#364e55', rear: [5.31, 6.24, 'hip'] }],
        ['w100421545', 'R', { edge: 1, eaves: 6.2, ridge: 9.94, depth: 8.67, paint: '#27362b', piers: 'cap' }],
        [
          'w100421552',
          'L',
          { eaves: 6.2, ridge: 9.94, depth: 8.67, paint: '#60463e', bay: { wide: 2.31 }, garden: 'paved' },
        ],
        [
          'w100421531',
          'R',
          {
            edge: 1,
            eaves: 6.4,
            ridge: 9.7,
            depth: 7.94,
            paint: '#283f54',
            dormers: [],
            bay: { wide: 2.99, at: 0.66 },
            upperWindows: [[0.18, 1.1, 1]],
            gables: [{ wide: 3.53, top: 9.29, window: [1.5, 2], wall: red }],
          },
        ],
      ],
    },
    {
      type: 'gabledVilla',
      edge: 3,
      wall: 'gault:#bfab84',
      eaves: 6.27,
      ridge: 9.95,
      depth: 9.8,
      rear: [5.43, 6.8, 'gable'],
      cover: 'slate:#52555b',
      roof: 'gable',
      band: red,
      bandAt: [3.1, 5.65],
      lintel: red,
      garden: 'paved',
      drive: 'none',
      glazing: 'top',
      setBack: 1.55,
      bay: { wide: 2.61, out: 0.61, lights: 3 },
      gables: [{ wide: 3.1, wall: 'gault:#c9b992', window: [1.52, 3] }],
      homes: [
        ['w100421530', 'R', { paint: '#724137', stack: 'door' }],
        ['w100421553', 'L', { edge: 1, paint: '#233944', stack: 'door' }],
        [
          'w100421546',
          'R',
          { paint: '#3f493e', gables: [{ wide: 3.25, wall: 'render:#e1daca', window: [1.72, 3] }] },
        ],
        [
          'w100421554',
          'L',
          {
            edge: 1,
            setBack: 0.79,
            eaves: 7.1,
            ridge: 9.9,
            paint: '#363c42',
            roof: ['gable', 'hip'],
            lintel: 'render:#e3d6bf',
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      road: 'w45827771',
      edge: 4,
      eaves: 5.6,
      ridge: 7.1,
      depth: 7.18,
      rear: [2.48, 3.47, 'lean'],
      outrigger: false,
      homes: [
        // 44 Lower Park Street. Four upper lights across the tall pair
        // from Jesus Green, https://www.geograph.org.uk/photo/4027559
        // (23 May 2014). Spacing estimated. No. 43 in lowerPark.ts
        // already builds the four-pot stack on the shared party wall.
        [
          'w100417647',
          'L',
          {
            wall: 'gault:#a19489:#bdb3a9:0.89',
            lintel: 'gault:#b3a597',
            trim: '#827d78',
            frame: '#faf9f4',
            sill: '#f0ede6',
            stack: 'none',
            paint: '#315146',
            panes: [3, 2],
            heads: [2.38, 5.26],
            tall: [1.61, 1.61],
            upperWindows: [
              [0.21, 1.06, 1],
              [0.68, 1.06, 1],
            ],
            porch: 'round',
            garden: 'wall',
          },
        ],
      ],
    },
    // The long return on Portugal Street. Keep the gate lines parallel to
    // the mapped pavement, with the New Park Street end wall free.
    {
      type: 'tallTownRow',
      floors: 2,
      edge: [3, 5],
      road: 'w3992984',
      eaves: 8.65,
      ridge: 11.7,
      depth: 9.45,
      wall: 'gault:#b4a27f',
      stackWall: 'gault:#958566',
      garden: 'rail',
      outrigger: false,
      heads: [3.66, 7.22],
      tall: [2.18, 2.06],
      raise: 0.93,
      porch: 'round',
      lintel: 'render:#e3ddcf',
      panes: [3, 2],
      homes: [
        [
          'w172403414',
          'RLRLRLRL',
          {
            each: {
              0: { paint: '#2a3632' },
              1: { paint: '#7a3430' },
              2: { loft: ['light'] },
              3: { paint: '#334c62' },
              4: { paint: '#33473f', loft: ['lights'] },
              5: { paint: '#373737' },
              6: { paint: '#49372c' },
              7: { paint: '#2e473e', porch: 'hood' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
