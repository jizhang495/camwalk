import type { StreetStudy } from '../streetStudies'

// Cherry Hinton Road from Rock Road past Derby Road and, further east,
// the north frontage between Coleridge Road and Palgrave Terrace.
// The local history contrasts the smaller northern cottages with the
// houses south of the road. The numbered histories and the photograph
// at Derby Road indicate former shops in the rows. Keep uncertain ones unsigned.
// https://capturingcambridge.org/coleridge/cherry-hinton-road/cherry-hinton-road-history/
// https://capturingcambridge.org/projects/coleridge/cherry-hinton-road/
// https://capturingcambridge.org/coleridge/cherry-hinton-road/125-cherry-hinton-road/
// EA 1 m composite, 2022. Average the roof samples on pairs
// and carry them across gaps. Door positions, frontage divisions,
// current shop widths, finishes, paving and rear profiles are estimates.
const stock = 'gault:#bba680'
const red = 'brick:#a5644d'
const grey = 'slate:#57585a'
const east = 'w436110096'
export default {
  homes: [
    // Rock Road corner, looking south. A mixed frontage with the wider
    // displays towards Rock Road and the former cycle shop end. The
    // mapped building narrows at the back behind the middle units.
    {
      type: 'bandedRow',
      edge: 8,
      eaves: 6.4,
      ridge: 8.8,
      depth: 9.03,
      wall: stock,
      band: red,
      cover: grey,
      bandAt: [3.18],
      heads: [2.57, 5.54],
      tall: [1.68, 1.6],
      garden: 'open',
      rear: [
        [4.86, [5.13, 6.19, 'gable']],
        [6.9, 2.91],
      ],
      homes: [
        [
          'w172228396',
          'RLRLRLR',
          {
            at: [4.93, 9.71, 14.12, 18.74, 23.36, 27.92],
            each: {
              0: { paint: '#374e54', shop: { paint: '#314548', door: 'middle', stall: 0.42 } },
              1: { garden: 'wall', paint: '#583a32' },
              2: { paint: '#424840', garden: 'rail', doorStyle: 'fan' },
              3: { paint: '#704738', coat: 'painted:#e8e1ce' },
              4: { paint: '#335055', garden: 'beds', loft: ['light'] },
              5: { paint: '#3b4740', shop: { paint: '#3d554c', door: 'right', awning: '#b8ab8c' } },
              // No. 102, John Sutton, 28 March 2019. The pharmacy has
              // its own display on the first return in places/rockRoadShops.
              // https://www.geograph.org.uk/photo/6103026
              6: {
                paint: '#596062',
                doorStyle: 'none',
                lower: [],
                shop: { paint: '#62686a', fascia: '#f6f5ed', door: 'right', stall: 0.2, high: 3.08 },
                walls: { right: { door: 0.135 } },
              },
            },
          },
        ],
      ],
    },
    // Opposite, the nine narrower plots before the angled shop entrance.
    {
      type: 'lintelRow',
      edge: 21,
      eaves: 5.9,
      ridge: 8.5,
      depth: 9.12,
      wall: 'gault:#b3a179',
      heads: [2.51, 5.08],
      cover: grey,
      garden: 'beds',
      rear: [
        [4.4, [4.95, 5.81, 'gable']],
        [5.3, 2.64],
      ],
      homes: [
        [
          'w172298785',
          'RLRLRLRLR',
          {
            at: [4.11, 8.89, 13.09, 17.48, 22.04, 26.41, 30.93, 35.43],
            each: {
              0: { paint: '#5a3931', doorStyle: 'fan', garden: 'open' },
              1: { paint: '#34413a', garden: 'rail' },
              2: { paint: '#46474b', coat: 'painted:#e7dfd2' },
              3: { paint: '#2b4648', garden: 'wall' },
              4: { paint: '#613730', loft: ['light'] },
              5: { paint: '#364554', garden: 'rail', doorStyle: 'long' },
              6: { paint: '#454439', garden: 'open' },
              7: { paint: '#694033', garden: 'wall' },
              8: { paint: '#304442', loft: ['light'] },
            },
          },
        ],
      ],
    },
    // Beauclare Terrace west of Derby Road. The splayed shop at 105
    // has a separate outline. Model the east end with a shop window
    // below the rooms by the turning, as in the post office photograph.
    {
      type: 'redArchRow',
      edge: 25,
      outrigger: false,
      eaves: 6,
      ridge: 8.2,
      depth: 8.98,
      wall: stock,
      heads: [2.49, 5.2],
      lower: [[0.68, 1.35, 2]],
      upperWindows: [
        [0.21, 0.82, 1],
        [0.69, 1.11, 1],
      ],
      cover: 'slate:#5e5e60',
      garden: 'beds',
      paving: 'tiles',
      // A flat single-storey end can turn the three metre dogleg
      // behind the second house without a low, projecting eaves corner.
      rear: [
        [4.74, [5.04, 5.87, 'gable']],
        [6.01, 2.68],
      ],
      homes: [
        [
          'w172298792',
          'RLRLRLRLRL',
          {
            at: [5.83, 11.54, 17.08, 22.31, 27.67, 33.44, 39.04, 44.36, 49.82],
            each: {
              0: { paint: '#244049', garden: 'wall' },
              1: { paint: '#533931', garden: 'rail', doorStyle: 'fan' },
              2: { paint: '#434943', garden: 'open', coat: 'painted:#dcd6c8' },
              3: { paint: '#3f4853', loft: ['light'] },
              4: { paint: '#6c3933', garden: 'privet' },
              5: { paint: '#394f48', garden: 'rail' },
              6: { paint: '#2f3d4f', loft: ['lights'], garden: 'wall' },
              7: { paint: '#76503b', doorStyle: 'fan', garden: 'open' },
              8: { paint: '#455152', garden: 'beds' },
              9: {
                paint: '#2c4247',
                garden: 'open',
                shop: { paint: '#33494b', door: 'right', stall: 0.37, round: 1.99, awning: '#9b8c75' },
              },
            },
          },
        ],
      ],
    },
    // Victoria Terrace and its ends. Set the red courses a little higher
    // than the alternating heads west of the junction.
    {
      type: 'bandedRow',
      edge: 19,
      eaves: 6.1,
      ridge: 9.4,
      depth: 9.09,
      wall: 'gault:#b6a37c',
      band: red,
      bandAt: [3.15],
      heads: [2.53, 5.32],
      cover: grey,
      garden: 'wall',
      rear: [
        [5.14, [5.1, 6.03, 'gable']],
        [4.12, 2.73],
        [5.25, 2.51],
      ],
      homes: [
        [
          'w172298791',
          'LRLRLRLR',
          {
            at: [5.24, 10.52, 15.72, 20.73, 25.99, 31.01, 36.16],
            each: {
              0: { paint: '#334349', garden: 'open', shop: { paint: '#4c4943', door: 'left', stall: 0.46 } },
              1: { paint: '#723b33', garden: 'rail' },
              2: { paint: '#394d43', loft: ['light'] },
              3: { paint: '#30404b', garden: 'beds', doorStyle: 'long' },
              4: { paint: '#5e4437', garden: 'rail', coat: 'painted:#eee6d4' },
              5: { paint: '#2d4449', loft: ['lights'] },
              6: { paint: '#434845', doorStyle: 'fan', garden: 'privet' },
              7: { paint: '#503732', garden: 'beds' },
            },
          },
        ],
      ],
    },

    // East of Coleridge Road. Three pairs with quite different depths
    // along the return. Use their mapped steps for the lower roofs.
    {
      type: 'lintelRow',
      road: east,
      eaves: 5.56,
      ridge: 7.27,
      depth: 8.65,
      wall: stock,
      cover: grey,
      garden: 'beds',
      rear: 2.48,
      homes: [
        ['w171762848', 'R', { edge: 1, paint: '#375454', garden: 'open' }],
        ['w171762842', 'L', { edge: 5, paint: '#554038', doorStyle: 'fan' }],
      ],
    },
    {
      type: 'stoneBayRow',
      road: east,
      edge: 5,
      eaves: 6.24,
      ridge: 8.16,
      depth: 7.72,
      wall: 'gault:#bfac84',
      heads: [2.61, 5.41],
      bay: { wide: 2.13 },
      paving: 'tiles',
      rear: [2.63, 3.13, 'lean'],
      homes: [
        ['w171762846', 'R', { garden: 'rail', paint: '#32403d' }],
        ['w171762841', 'L', { paint: '#773c31', garden: 'wall' }],
      ],
    },
    {
      type: 'redBayRow',
      road: east,
      edge: 5,
      eaves: 6.36,
      ridge: 7.68,
      depth: 7.45,
      wall: stock,
      heads: [2.64, 5.48],
      bay: { wide: 2.06 },
      rear: 2.7,
      homes: [
        ['w171762838', 'R', { paint: '#314155', garden: 'wall' }],
        ['w171762839', 'L', { paint: '#52372d', garden: 'privet' }],
      ],
    },
    // The two pairs of Bleak Cottages step up towards Coniston Road.
    // White bays with little slate roofs only on the taller pair. The low
    // palings follow the corner and give way to hedges towards No. 193.
    // https://www.geograph.org.uk/photo/7913576
    {
      type: 'roundDoorRow',
      road: east,
      edge: 3,
      depth: 7.66,
      eaves: 5.24,
      ridge: 8.46,
      wall: 'gault:#ac9f7d',
      heads: [2.29, 4.77],
      tall: [1.47, 1.52],
      pots: 4,
      stackRows: 1,
      stackHigh: 0.96,
      stackLong: 1.24,
      garden: 'picket',
      footway: 6.94,
      pickets: '#8f8068',
      divider: 'hedge',
      dividerHigh: 1.01,
      flank: 'hedge',
      rear: [4.58, 5.45, 'gable'],
      homes: [
        ['w171762847', 'R', { paint: '#433b36', garden: 'hedge' }],
        ['w171762845', 'L', { paint: '#465151' }],
      ],
    },
    {
      type: 'stoneBayRow',
      road: east,
      edge: 5,
      depth: 7.29,
      eaves: 6.46,
      ridge: 8.11,
      wall: 'gault:#b1a682',
      heads: [2.64, 5.54],
      paving: 'tiles',
      bay: { wide: 2.37, out: 0.74, top: 'hip', hipRise: 0.46, lights: 2, paint: '#eeeee9' },
      stack: 'door',
      pots: 4,
      stackRows: 1,
      stackHigh: 0.83,
      stackLong: 1.16,
      potColour: '#a78260',
      footway: 6.94,
      garden: 'picket',
      flank: 'picket',
      divider: 'picket',
      pickets: '#918370',
      rear: [4.85, 5.64, 'gable'],
      homes: [
        ['w171762840', 'R', { paint: '#2a453d', loft: ['light'] }],
        ['w171762843', 'L', { paint: '#775b46', loft: ['light'], bins: true }],
      ],
    },
    // Five narrow Palgrave fronts and the deeper end, estimated from
    // the 2016 group view and the step behind the west end.
    // https://capturingcambridge.org/coleridge/cherry-hinton-road/palgrave-terrace-207-215-cherry-hinton-road/
    {
      type: 'redArchRow',
      road: east,
      edge: 5,
      eaves: 5.4,
      ridge: 7.4,
      depth: 7.43,
      wall: stock,
      heads: [2.31, 4.86],
      cover: grey,
      garden: 'wall',
      rear: [
        [3.93, [4.64, 5.57, 'gable']],
        [4.1, 2.56],
      ],
      homes: [
        [
          'w171768718',
          'RLRLRL',
          {
            at: [5.37, 10.07, 14.78, 19.48, 24.19],
            each: {
              0: { paint: '#304449', garden: 'beds' },
              1: { paint: '#7d4235', doorStyle: 'fan' },
              2: { paint: '#343f47', garden: 'rail' },
              3: { paint: '#445343', garden: 'open' },
              4: { paint: '#493832', loft: ['light'] },
              5: { paint: '#374e57', garden: 'rail' },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    // The old showroom has a cut entrance corner. The company named
    // in the map filed 105 as its address in December 2022. A winding-up
    // order followed in January 2023. Keep the glazing without a name.
    // https://find-and-update.company-information.service.gov.uk/company/07930526/filing-history
    [
      'w172298790',
      'store',
      {
        front: 4,
        eaves: 3.9,
        ridge: 5.6,
        roof: 'gable',
        ridges: 'across',
        wall: 'painted:#e7deca',
        cover: 'slate:#505456',
        bands: [[3.39, 0.37, 'board:#36464b']],
        walls: { 0: ['nDn'], 4: ['XXX'], 2: ['sLs'] },
        door: '#344448',
        frame: '#48525a',
        glazing: 'top',
        canopy: 'none',
      },
    ],
    // Backland buildings at the service road and behind the row.
    [
      'w172298787',
      'store',
      {
        front: 3,
        eaves: 3.8,
        ridge: 5.5,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#9e7057',
        cover: 'concrete:#605751',
        garageDoor: '#50565a',
        door: '#445452',
        walls: { 0: ['.s.s'], 2: ['s.s.'], 3: ['GdGs'] },
        sizes: { G: [2.65, 2.88, 0] },
      },
    ],
    [
      'w172298794',
      'councilFlats',
      {
        front: 3,
        eaves: 5.3,
        ridge: 7.5,
        floors: 2,
        roof: 'gable',
        ridges: 'across',
        wall: stock,
        cover: grey,
        walls: { 3: ['wnw', 'wdw'], 1: ['ww', 'sw'] },
        usual: ['.'],
        paths: false,
        door: '#55453b',
      },
    ],
    // The cedar-clad third floor stands well back from the slate hip
    // over the entrance. The 2021 view also shows the hedge and the
    // change of material at the first floor on the east return.
    // https://www.geograph.org.uk/photo/6916737
    // https://democracy.cambridge.gov.uk/documents/s8383/11-0664-EXP%20187%20Cherry%20Hinton%20Rd.pdf
    [
      'w172294698',
      'gardenCourt',
      {
        front: 3,
        floors: 2,
        eaves: 5.78,
        ridge: 7.87,
        overhang: 0.61,
        roof: 'hip',
        cover: 'slate:#4d4e52',
        wall: 'gault:#b5a185',
        upper: 'board:#ccaa72',
        clad: { 3: ['bdb', '.d.'] },
        finishes: { b: 'gault:#b5a185', d: 'zinc:#46403b' },
        trim: '#353538',
        frame: '#3b3836',
        glazing: 'plain',
        door: '#393636',
        canopy: 'none',
        sizes: {
          g: [2.17, 2.12, 3],
          W: [2.72, 1.65, 3],
          w: [1.19, 1.56, 2],
          n: [0.57, 1.15, 1],
          D: [1.98, 2.45, 2],
        },
        walls: { 3: ['WgW', 'WDW'], 0: ['.n.w', '.s.w'], 2: ['w.n.'], 1: ['wwWw'] },
        widths: { 3: [3.71, 2.6, 3.71] },
        top: {
          back: 3.16,
          keep: [0, 1, 2],
          high: 2.99,
          overhang: 0.36,
          wall: 'board:#d3b174',
          walls: { 3: ['.X.'], 0: ['n.w'], 1: ['wwWw'], 2: ['w.n'] },
        },
        paths: false,
      },
    ],
    // Bleak House, 193. The front gable rises between the short lean-to
    // and the single-storey crenellated wing. Its stonework, bay and
    // half-timbered return are in places/bleakCottages.ts.
    // https://capturingcambridge.org/coleridge/cherry-hinton-road/bleak-house-193-cherry-hinton-road/
    [
      'w171768709',
      'councilFlats',
      {
        front: 7,
        floors: 2,
        ground: 3.21,
        eaves: 6.52,
        ridge: 10.44,
        overhang: 0.12,
        roof: 'hip',
        wall: 'gault:#cdb887',
        cover: grey,
        trim: '#827667',
        gutter: '#393533',
        bars: [
          { at: [2.64, 8.17, 0, 10.69], roof: 'gable', ridges: 'across' },
          { at: [-0.04, 2.84, 0, 2.43], roof: 'mono', eaves: 4.97, ridge: 5.86 },
          { at: [-0.04, 3.78, 2.22, 10.69], roof: 'gable', ridges: 'along', eaves: 7.79, ridge: 8.83 },
          { at: [8.05, 9.92, -0.13, 2.39], roof: 'flat', eaves: 3.15, ridge: 3.15, parapet: 0.36 },
          { at: [8.08, 9.88, 2.24, 10.69], roof: 'gable', ridges: 'across', eaves: 4.72, ridge: 5.4 },
          { at: [4.16, 9.88, 10.31, 24.57], roof: 'gable', eaves: 5.05, ridge: 6.41 },
          { at: [-1.11, 9.88, 16.53, 24.59], eaves: 5.05, ridge: 6.41 },
        ],
        glazing: 'top',
        sizes: { w: [1.15, 1.48, 2], W: [1.96, 1.71, 3], s: [1.02, 0.96, 1], D: [2.08, 2.82, 2] },
        head: 2.57,
        widths: { 7: [2.78, 5.37, 1.55] },
        walls: {
          7: ['...', 'D.s'],
          0: ['.w.w', '..ww'],
          1: ['ww.', 'w.d'],
          2: ['ww'],
          4: ['wn'],
          6: ['s.w'],
        },
        usual: ['.'],
        door: '#3c2d26',
        canopy: 'none',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
