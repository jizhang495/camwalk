import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cherry Hinton Road, south side from the lane beyond 54 to Rock Road,
// with both sides of the Rathmore Road junction. The footprint steps back
// at the west corner, then forward again east of Rathmore Road. Keep the
// three house plots distinct from the shop parades on either side.
// Evidence: OSM on 774e0cc2a, the EA 2022 lidar composite and the context in
// Cambridge report 23/03389/FUL (54 & 54A, 2024). Compare the early
// distribution of shops in the St John's parish directory:
// https://capturingcambridge.org/coleridge/cherry-hinton-road/the-great-war-in-st-johns-parish-cherry-hinton-road-south-side/
// Cambridge planning report C/04/0676 (2004) documents the convention of
// display fronts around the Rock Road corner. The current map label's
// showroom gives a different number (92), so use the report for context
// only. The exact width of the second display front is an estimate.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20040930/Agenda/Item%207.5%20-%20102%20Cherry%20Hinton%20Road%2C%20Cambridge%2C%20CB1%204AJ.pdf
// https://nolte-kitchens.co.uk/showrooms/cambridge/
// Shop divisions, paint, blinds, stairs and yard extensions inferred.
// No lettering or assumed current traders. No height sample for w172917612.

const parade: HomeChange = {
  road: 'w44367572',
  edge: 1,
  flatBacks: true,
  garden: 'paved',
  paving: 'flags',
  drive: 'none',
  outrigger: false,
  wall: 'gault:#baa886',
  cover: 'slate:#62616a',
  frame: '#f4eddf',
  stackWall: 'gault:#ac9570',
  pots: 4,
  paint: '#3c4443',
  doorStyle: 'none',
  heads: [2.7, 5.42],
  tall: [1.8, 1.42],
  panes: [2, 1],
}
const corners: BlockOptions = {
  roof: 'hip',
  cover: 'slate:#615e63',
  wall: 'gault:#c0ac85',
  floors: 2,
  ground: 3.18,
  frame: '#eee6d8',
  lintel: 'render:#e6dfcc',
  trim: '#ebe5da',
  door: '#424548',
  canopy: 'none',
  paths: false,
  sizes: { w: [1.14, 1.46, 2] },
  usual: ['wnw.', 'wsw.'],
}
export default {
  homes: [
    // Two broad sites west of Rathmore Road. A pitched roof and loft
    // sit over the glazed front. Keep the low roof at the yard end.
    {
      type: 'shopRow',
      ...parade,
      depth: 10.8,
      eaves: 5.7,
      ridge: 9.3,
      roof: 'hip',
      stack: 'far',
      stackIn: 1.67,
      heads: [2.69, 5.22],
      wall: 'brick:#97624b',
      coat: 'painted:#e7dec8',
      rear: [
        [6.4, [4.8, 6.32, 'cross']],
        [12.5, 3.45],
      ],
      upperWindows: [
        [0.15, 1.61, 2],
        [0.39, 1.49, 2],
        [0.61, 1.49, 2],
        [0.85, 1.61, 2],
      ],
      dormers: [
        { at: 0.31, wide: 1.85, roof: 'gable', up: 0.28 },
        { at: 0.69, wide: 1.85, roof: 'gable', up: 0.28 },
      ],
      shop: { paint: '#374449', fascia: '#354d65', stall: 0.36, door: 'middle', high: 3.04, round: 2.25 },
      homes: [['w172917596', 'L']],
    },
    {
      type: 'shopRow',
      ...parade,
      edge: 6,
      depth: 10.52,
      eaves: 4.7,
      ridge: 8.2,
      stack: 'none',
      heads: [2.33, 4.37],
      tall: [1.88, 1.08],
      at: [5.57, 11.81],
      cover: 'plain:#855945',
      coat: 'render:#eee4d0',
      upperWindows: [
        [0.22, 1.28, 2],
        [0.68, 1.86, 3],
      ],
      rear: [
        [8.7, 3.36],
        [16.4, [2.47, 3.61, 'gable']],
      ],
      homes: [
        [
          'w172917616',
          'RLR',
          {
            each: {
              0: { shop: { paint: '#324141', fascia: '#303636', door: 'right', stall: 0.48, high: 2.84 } },
              1: {
                shop: {
                  paint: '#79352d',
                  fascia: '#8f352c',
                  door: 'left',
                  stall: 0.34,
                  high: 2.84,
                  awning: '#e2c9a1',
                },
              },
              2: { shop: { paint: '#ded8c8', fascia: '#3c535a', door: 'middle', stall: 0.37, high: 2.84 } },
            },
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      road: 'w44367572',
      edge: 1,
      eaves: 6.3,
      ridge: 8.3,
      depth: 8.49,
      flatBacks: true,
      rear: [5.51, 6.81, 'shed'],
      outrigger: false,
      stackWall: 'gault:#b6a076',
      wall: 'gault:#c5af85',
      cover: 'slate:#625f64',
      pots: 4,
      bay: { wide: 2.23, out: 0.53 },
      paving: 'tiles',
      garden: 'open',
      panes: [2, 1],
      homes: [
        ['w172917603', 'L', { paint: '#3e534b', garden: 'paved' }],
        ['w172917587', 'R', { edge: 3, paint: '#6b3729', garden: 'rail', gardenWall: 'gault:#ac9770' }],
        ['w172917611', 'L', { paint: '#323e44', coat: 'painted:#e3dfd1', garden: 'paved' }],
      ],
    },
    // By Rock Road the long plots run right back into the yard.
    {
      type: 'shopRow',
      ...parade,
      depth: 9.85,
      eaves: 6.1,
      ridge: 9,
      stack: 'far',
      rear: [
        [5.82, [5.22, 6.75, 'gable']],
        [13.5, [2.8, 3.71, 'lean']],
      ],
      homes: [
        [
          'w172917612',
          'L',
          {
            shop: { paint: '#4c3025', fascia: '#82382c', awning: '#b16946', door: 'left', stall: 0.46 },
            upperWindows: [
              [0.18, 1.24, 1],
              [0.5, 1.24, 1],
              [0.82, 1.24, 1],
            ],
            loft: ['light'],
          },
        ],
        [
          'w172917608',
          'R',
          {
            coat: 'painted:#e0d5bf',
            shop: { paint: '#393535', door: 'right', stall: 0.24, fascia: '#393535' },
          },
        ],
        [
          'w172917614',
          'L',
          {
            wall: 'brick:#a46c51',
            shop: { paint: '#314544', fascia: '#e2d7b8', door: 'middle', stall: 0.39, awning: '#334b47' },
            rear: 3.13,
          },
        ],
      ],
    },
    {
      type: 'shopRow',
      ...parade,
      edge: 3,
      eaves: 6.6,
      ridge: 9.4,
      depth: 9.15,
      stack: 'door',
      rear: [5.44, 6.96, 'shed'],
      wall: 'brick:#9d634c',
      stackWall: 'brick:#945b42',
      band: 'render:#ebdebd',
      bandAt: [3.36],
      homes: [
        [
          'w172917595',
          'L',
          {
            shop: { paint: '#273d4d', door: 'right', stall: 0.3, fascia: '#374d5a', round: 1.35 },
            upperWindows: [
              [0.29, 1.27, 1],
              [0.71, 1.27, 1],
            ],
          },
        ],
        [
          'w172917597',
          'R',
          {
            shop: { paint: '#574435', door: 'left', stall: 0.58, fascia: '#564038', awning: '#d2c09e' },
            coat: 'painted:#d5cbb7',
            doorStyle: 'half',
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w172917600',
      'store',
      {
        ...corners,
        front: 1,
        eaves: 6.3,
        ridge: 8.8,
        base: 'painted:#deceaf',
        bars: [
          { at: [0, 9.92, 0, 19.2], ridges: 'across' },
          { at: [9.9, 22.7, 5.65, 19.2], eaves: 5.71, ridge: 7.33, roof: 'gable', ridges: 'along' },
        ],
        walls: { 0: ['w.wnww', 'w.dnXX'], 1: ['wwww', 'XXdX'], 3: ['WnWW', 'FdwF'], 5: ['wnww.s.', 'wdsw.s.'] },
        bands: [
          [3.01, 0.41, 'board:#354645'],
          [5.96, 0.13, 'render:#ece1c9'],
        ],
        stacks: [[4.75, 11.4, 4]],
      },
    ],
    [
      'w172917598',
      'store',
      {
        ...corners,
        front: 0,
        eaves: 8.4,
        ridge: 11,
        floors: 3,
        ground: 2.8,
        wall: 'brick:#a2694c',
        cover: 'concrete:#624c42',
        canopy: 'gable',
        head: 2.34,
        bars: [
          { at: [0, 10.2, 0, 11.89], ridges: 'across' },
          { at: [-0.1, 7.4, 10.5, 22.3], eaves: 7.88, ridge: 9.87 },
        ],
        walls: { 0: ['WgW', 'WDW'], 1: ['wnww'], 5: ['WwnWnwW', 'WwnwdwW'] },
        bands: [
          [2.82, 0.13, 'gault:#dbc49a'],
          [5.61, 0.13, 'gault:#dbc49a'],
        ],
        paths: [
          [
            [5.1, 0],
            [5.1, -3.78],
          ],
        ],
      },
    ],
    [
      'w174445675',
      'store',
      {
        ...corners,
        front: 4,
        eaves: 6,
        ridge: 7.6,
        bars: [{ at: [-0.06, 7.4, 0, 9.9] }, { edge: 0, deep: 9.1 }],
        wall: 'gault:#c7ac80',
        ground: 3,
        cover: 'plain:#7b4f3d',
        canopy: 'slab',
        walls: { 4: ['wn', 'Dw'], 5: ['Wnw', 'Wnw'], 3: ['WnW', 'Wdw'], 0: ['wwW'] },
        bands: [[3.1, 0.12, 'brick:#a56044']],
        paths: [
          [
            [1.63, 0],
            [1.63, -3.6],
          ],
        ],
      },
    ],
    [
      'w172917609',
      'store',
      {
        ...corners,
        front: 1,
        eaves: 6.8,
        ridge: 8.1,
        roof: 'gable',
        wall: 'painted:#e5ded0',
        bars: [
          { at: [-0.7, 5.25, 0, 12.9], ridges: 'across' },
          { at: [5.1, 11.55, 4.05, 13.1], ridges: 'across' },
          { at: [-1.1, 11.45, 12.8, 21.3], roof: 'flat', eaves: 3.06, ridge: 3.06 },
        ],
        walls: { 1: ['ww', 'Xd'], 3: ['ww', 'XX'], 2: ['w', 'd'], 5: ['swd.'] },
        bands: [[3.18, 0.42, 'board:#53443a']],
        stacks: [[2.62, 7.4, 3]],
        door: '#473a33',
      },
    ],
    // A short splayed doorway in the original outline faces the corner.
    // Estimate pale frames with a continuous row of transoms above the
    // display lights. Leave the fascia blank.
    [
      'w172917602',
      'store',
      {
        ...corners,
        front: 3,
        eaves: 5.9,
        ridge: 7.4,
        wall: 'painted:#e5dbc8',
        ground: 3.04,
        frame: '#dad6c8',
        glazing: 'top',
        head: 2.48,
        sizes: { w: [1.14, 1.46, 2], F: [2.42, 2.22, 2] },
        cover: 'concrete:#62595b',
        bands: [
          [2.95, 0.48, 'board:#38474a'],
          [3.23, 0.08, 'render:#efe8d4'],
          [5.6, 0.12, 'render:#eee2cd'],
        ],
        bars: [{ at: [-5.29, 6.05, 0, 15.58], ridges: 'across' }],
        walls: { 1: ['wwW', 'FFF'], 2: ['n', 'D'], 3: ['ww', 'FF'] },
        door: '#38474a',
        // One strip of flags from Rock Road turns round both displays.
        // The centre line follows walls 1, 2 and 3 at half a path width.
        // Start the Cherry Hinton Road spur at the outer edge of that
        // strip opposite the door, behind the existing raised pavement.
        mitrePaths: true,
        paths: [
          [
            [-11.108, 5.509],
            [-5.372, 7.867],
            [-2.627, 1.19],
            [-0.232, -0.675],
            [5.348, -0.675],
          ],
          [
            [-1.865, -0.259],
            [-3.088, -1.829],
          ],
        ],
      },
    ],
    [
      'w1227789301',
      'store',
      {
        ...corners,
        front: 0,
        eaves: 7.4,
        ridge: 8.9,
        bars: [{ at: [-0.17, 12.14, -0.04, 17.38], ridges: 'across' }],
        ground: 3.41,
        wall: 'brick:#995a41',
        walls: { 0: ['WgW', 'WDW'], 3: ['WwwW', 'WwwW'], 2: ['wwsW'] },
        sizes: { W: [2.54, 1.76, 3] },
        canopy: 'gable',
        gablets: [[0, 0.5, 3.45, 1.25]],
        gablePosts: true,
        glazing: 'top',
        bands: [[3.37, 0.22, 'gault:#d8c599']],
        paths: [
          [
            [6.05, 0],
            [6.05, -3.21],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
