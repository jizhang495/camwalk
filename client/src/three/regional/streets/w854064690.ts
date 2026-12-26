import type { StreetStudy } from '../streetStudies'
import type { HomeChange } from '../homeTypes'
import type { BlockOptions } from '../homeBlocks'

// Ironworks. Completed early 2023. Rock Townsend distinguishes the low
// mews against Kingston Street, pitched roofs opposite Hooper Street,
// and taller housing towards the railway.
// https://www.rocktownsend.co.uk/residential-projects/phase-1-mill-road-cambridge
// Flat pale fronts to the mews (Cambridge 2000, June 2021) and the
// industrial steelwork and balcony palette in Hill's 2022 brochure.
// https://www.cambridge2000.com/cambridge2000/html/2021/P60520268.html
// https://www.hill.co.uk/sites/default/files/2022-01/Ironworks%20Apartment%20Brochure.pdf
// The height survey predates completion. Use the mapped storeys where
// only part of the height registered. Entrances, glazing and balcony
// spacing, internal court elevations and colours are estimates.
const mews: HomeChange = {
  edge: 0,
  garden: 'paved',
  drive: 'none',
  depth: 7.5,
  wall: 'gault:#c3af90',
  parapet: 0.25,
  cover: 'felt:#686866',
  trim: '#827a70',
  porch: 'recess',
  lower: [
    [0.33, 1.1, 1],
    [0.51, 0.78, 1],
    [0.79, 2.52, 0],
  ],
  upperWindows: [
    [0.13, 0.74, 1],
    [0.34, 1.46, 2],
    [0.6, 1.52, 2],
    [0.84, 1.28, 2],
  ],
  heads: [2.36, 5.46],
  tall: [1.76, 1.84],
  flatBacks: true,
}
const town: HomeChange = {
  cover: 'felt:#665e56',
  wall: 'gault:#ad9474',
  trim: '#7d7168',
  frame: '#463f3b',
  parapet: 0.3,
  lower: [[0.7, 1.7, 2]],
  juliet: '#5f514b',
  garden: 'open',
  paving: 'block',
  drive: 'none',
  flatBacks: true,
}
const iron: BlockOptions = {
  wall: 'gault:#bca58b',
  panel: 'brick:#967458',
  trim: '#645b52',
  sill: '#594e44',
  frame: '#433f3c',
  door: '#563e33',
  slab: '#7b4a39',
  rail: '#88513f',
  balcony: [1.24],
  parapet: 0.36,
  canopy: 'slab',
  sizes: { F: [1.38, 2.22, 2], P: [1.04, 1.92, 1] },
  pitch: 3.26,
  usual: ['wF'],
  paths: false,
}
export default {
  homes: [
    {
      ...mews,
      type: 'flushRow',
      eaves: 6.2,
      ridge: 6.2,
      homes: [
        ['w854064695', 'R'],
        ['w854064694', 'L', { paint: '#5f4d42' }],
        ['w854064693', 'R'],
      ],
    },
    {
      ...mews,
      type: 'flushRow',
      eaves: 6.34,
      ridge: 6.34,
      wall: 'gault:#c9b796',
      homes: [
        ['w854064718', 'L'],
        ['w854064717', 'R', { paint: '#54423b' }],
        ['w854064716', 'L', { eaves: 6.48, ridge: 6.48 }],
        ['w854064715', 'R', { eaves: 6.48, ridge: 6.48 }],
      ],
    },
    // The three separate 7.8 m fronts look north across the green.
    {
      type: 'flushRow',
      edge: 1,
      eaves: 6.05,
      ridge: 7.44,
      depth: 9.78,
      wall: 'gault:#baa181',
      garden: 'open',
      drive: 'none',
      paving: 'block',
      flatBacks: true,
      lower: [
        [0.43, 1.06, 1],
        [0.79, 1.86, 2],
      ],
      upperWindows: [
        [0.16, 0.78, 1],
        [0.45, 1.18, 1],
        [0.79, 1.86, 2],
      ],
      homes: [
        ['w854064696', 'L'],
        ['w854064697', 'R', { paint: '#5c4b45' }],
        ['w854064698', 'L'],
      ],
    },
    {
      ...town,
      type: 'cubeTown',
      edge: 2,
      eaves: 8.87,
      ridge: 8.87,
      depth: 8.72,
      homes: [
        ['w854064700', 'R'],
        ['w854064699', 'L', { paint: '#5a4539' }],
      ],
    },
    {
      ...town,
      type: 'cubeTown',
      edge: 1,
      eaves: 8.85,
      ridge: 8.85,
      depth: 9.28,
      wall: 'brick:#a16e56',
      homes: [
        ['w860622271', 'R'],
        ['w860622270', 'L'],
      ],
    },
    {
      ...town,
      type: 'cubeTown',
      road: 'w1183800810',
      edge: 0,
      eaves: 8.85,
      ridge: 8.85,
      wall: 'brick:#98624b',
      homes: [['w1072429755', 'L', { paint: '#453a36' }]],
    },
  ],
  blocks: [
    // Long gallery facing the path along the north edge of the green.
    [
      'w1119260503',
      'cityFlats',
      {
        ...iron,
        front: 3,
        floors: 3,
        eaves: 9.05,
        ridge: 9.05,
        walls: { 3: ['JFFgFFJFFgFFJ', 'FFFDFFFFFDFFF'], 1: ['nwwwnwwwnwwwnn'], 2: ['wF', 'wF'] },
        piers: 0.09,
        wall: 'gault:#c8af8b',
        rail: 'bars',
      },
    ],
    // Turn the stair entrances to the west footways. Keep balconies
    // clear of the ends close to the cycle crossing.
    [
      'w860622274',
      'cityFlats',
      {
        ...iron,
        front: 2,
        eaves: 12.9,
        ridge: 12.9,
        walls: { 2: ['FPFgFFJPF', 'FFFDFwFww'], 0: ['FBFPFFPBF', 'FFFFwFFFF'], 3: ['FBFF', 'FwFF'] },
        plant: [[14, 6.2, 4.1, 2.9, 0.81]],
        piers: 0.09,
      },
    ],
    [
      'w914709751',
      'cityFlats',
      {
        ...iron,
        front: 2,
        eaves: 12.65,
        ridge: 12.65,
        wall: 'gault:#c2aa8c',
        walls: {
          2: ['BFFgFF', 'FFFDFw'],
          3: ['FFJ', 'FFF'],
          0: ['FFBPFPBFF', 'FFwFFFwFF'],
          4: ['FPBF', 'FFwF'],
        },
        plant: [[9, 6.3, 3.9, 2.65, 0.85]],
        bands: [[3.02, 0.16, 'brick:#8c5944']],
      },
    ],
    [
      'w914709752',
      'cityFlats',
      {
        ...iron,
        front: 4,
        floors: 4,
        eaves: 12.45,
        ridge: 12.45,
        wall: 'brick:#9e6952',
        panel: 'brick:#805342',
        rail: '#593b33',
        walls: {
          4: ['FFgFF', 'FFDFF'],
          5: ['PFFBFFBFP', 'FFwFFFwFF'],
          3: ['FFPFFPF', 'FFwFFwF'],
          0: ['FFJFF', 'FFwFF'],
        },
        piers: 0.11,
        plant: [[7.9, 12.8, 5.1, 3, 0.88]],
      },
    ],
    [
      'w1197056472',
      'store',
      {
        front: 2,
        eaves: 2.91,
        ridge: 2.91,
        wall: 'brick:#975d49',
        walls: { 2: ['LL'] },
        door: '#494443',
        trim: '#574d46',
      },
    ],
  ],
} satisfies StreetStudy
