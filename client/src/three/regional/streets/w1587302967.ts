import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The development at 21–23 Milton Road turns onto Westbrook Drive.
// https://www.nparchitects.co.uk/portfolios/21-23-milton-road/
// The flat roofs sit behind the high brickwork. The windows above it
// remain visible from across both roads, including in the 2024 GCP view.
// Treat each half of a pair separately to retain both front doors.
const westbrook: BlockOptions = {
  front: 1,
  floors: 2,
  eaves: 5.85,
  parapet: 1.04,
  roof: 'flat',
  wall: 'gault:#b6ab9f',
  cover: 'zinc:#474340',
  frame: '#343739',
  trim: '#57524c',
  gutter: '#363331',
  door: '#242323',
  sill: '#464342',
  canopy: 'none',
  paths: undefined,
  sizes: { n: [0.94, 1.39, 1], d: [1.12, 2.21, 1] },
  sheetFrames: true,
  openProfiles: true,
}

// Dark metal spandrels link the windows vertically. The flats have
// deeper bronze bays, the houses have slim charcoal panels with a
// taller kick panel below the ground floor lights.
function windowStack(left: number, bay: boolean): NonNullable<BlockOptions['add']>[number] {
  return {
    at: [left, left + (bay ? 2.85 : 1.82), bay ? -0.62 : -0.15, 0.13],
    floors: 2,
    overhang: 0.01,
    eaves: bay ? 6.44 : 5.25,
    ground: bay ? 2.97 : 2.76,
    head: bay ? 2.72 : 2.23,
    wall: bay ? 'zinc:#6c564b' : 'zinc:#4e4f4d',
    walls: { 0: ['W', 'w'] },
    glazing: 'top',
    sizes: { W: [bay ? 2.03 : 1.52, 2.13, 2], w: [bay ? 2.03 : 1.52, bay ? 2.13 : 1.16, 2] },
  }
}

function driveHouse(width: number, door: 'L' | 'R'): BlockOptions {
  const left = door === 'L'
  return {
    ...westbrook,
    head: 2.24,
    widths: { 1: left ? [1.64, width - 1.64] : [width - 1.64, 1.64] },
    walls: { 1: left ? ['n.', 'd.'] : ['.n', '.d'], 3: ['Ww'] },
    add: [windowStack(left ? width - 3.21 : 1.39, false)],
    fences: [['beds', [left ? 1.68 : 0.14, -0.85], [width - (left ? 0.14 : 1.68), -0.85], 0.44]],
    top: {
      back: 1.03,
      high: 2.48,
      overhang: 0.72,
      wall: 'zinc:#504842',
      keep: [left ? 0 : 2],
      walls: { 1: ['XX'], 3: ['XX'] },
      usual: ['.'],
    },
  }
}

// Milton Road west side, between the student courts and Westbrook Drive.
// OSM gives paired rear wings and gabled and side-hipped ends, with
// Environment Agency 1 m regional roof ranges (774e0cc2a, 26 Dec 2026).
// The bayed Edwardian house and deep drives on this street are also seen
// in https://www.onthemarket.com/details/16583320/ . Use as a local type
// only. Paired ridge levels adjusted together. Finishes, doors, drive
// positions, loft conversions, garden edges and rear rooflines estimated.
export default {
  homes: [
    {
      type: 'tallBaySemi',
      roof: 'hip',
      depth: 7.95,
      eaves: 5.47,
      ridge: 7.86,
      edge: 2,
      wall: 'brick:#9b6452',
      upper: 'render:#e6dcc7',
      split: 2.93,
      heads: [2.43, 4.94],
      drive: 'front',
      paving: 'gravel',
      garden: 'open',
      rear: [4.95, 6.02, 'hip'],
      flatBacks: true,
      bay: { wide: 2.23, out: 0.73, lights: 3 },
      porch: 'arch',
      homes: [
        ['w176772097', 'R', { edge: 0, paint: '#51504b' }],
        ['w176772101', 'L', { paint: '#293b39', paving: 'block' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 2,
      eaves: 6.18,
      ridge: 8.28,
      depth: 8.6,
      drive: 'front',
      garden: 'wall',
      rear: [5.13, 6.41, 'gable'],
      paving: 'gravel',
      roof: 'gable',
      flatBacks: true,
      homes: [
        ['w176772094', 'L', { paint: '#264052', bay: { wide: 2.85 }, garden: 'privet', loft: ['light'] }],
        ['w176772103', 'R', { edge: 0, paint: '#5d3829', wall: 'gault:#b29a71', paving: 'block' }],
      ],
    },
    {
      type: 'roofedBayRow',
      edge: 2,
      depth: 8.65,
      eaves: 5.9,
      ridge: 8.2,
      heads: [2.57, 5.18],
      garden: 'wall',
      drive: 'front',
      outrigger: false,
      rear: [4.98, 6.12, 'gable'],
      paving: 'gravel',
      wall: 'gault:#bba984',
      stack: 'door',
      bay: { wide: 2.65, out: 0.75, lights: 2 },
      homes: [
        ['w176772090', 'L', { paint: '#603335', garden: 'privet', sideLight: true }],
        [
          'w176772102',
          'R',
          {
            edge: 0,
            paint: '#193c39',
            rear: [
              [7, [5.1, 6.15, 'gable']],
              [8, [2.67, 3.24, 'lean']],
            ],
            loft: ['light'],
          },
        ],
        ['w176772099', 'L', { paint: '#283545', depth: 8.2, paving: 'block', eaves: 5.84, ridge: 8.12 }],
        [
          'w176772095',
          'R',
          { edge: 0, depth: 8.2, paint: '#693a2e', eaves: 5.84, ridge: 8.12, garden: 'open' },
        ],
      ],
    },
    {
      type: 'quoinedSemi',
      edge: 0,
      eaves: 5.7,
      ridge: 7.7,
      depth: 9.59,
      roof: 'hip',
      rear: [4.65, 5.78, 'hip'],
      garden: 'open',
      drive: 'front',
      paving: 'block',
      stack: 'both',
      homes: [
        [
          'w176772098',
          'L',
          { paint: '#254835', wall: 'gault:#b9a484', bay: { wide: 3.08, out: 0.91 }, loft: ['light'] },
        ],
      ],
    },
  ],
  blocks: [
    ['w485473184', 'store', driveHouse(5.89, 'R')],
    ['w485473185', 'store', driveHouse(5.35, 'L')],
    ['w485473187', 'store', driveHouse(5.57, 'L')],
    ['w485473188', 'store', driveHouse(5.76, 'R')],
    [
      'w485473186',
      'store',
      {
        ...westbrook,
        front: 0,
        eaves: 6.48,
        // Raise the stacks above the setback. The flat roof stays at the eaves.
        ridge: 8.65,
        parapet: 1.05,
        ground: 2.97,
        head: 2.71,
        glazing: 'top',
        sizes: { n: [0.72, 2.15, 1], F: [0.94, 2.16, 1] },
        widths: { 0: [2.78, 3.47, 2.87, 3.38] },
        walls: { 0: ['n.n.'], 1: ['FnFnw', 'FnDnw'], 2: ['wwWww'], 3: ['s..s'] },
        add: [windowStack(2.37, true), windowStack(8.86, true)],
        top: {
          back: 1.18,
          high: 2.56,
          overhang: 0.71,
          wall: 'zinc:#504842',
          walls: { 0: ['XXXXX'], 1: ['XXXX'], 2: ['XXwX'] },
        },
        stacks: [
          [1.14, 3.42],
          [11.39, 3.49],
        ],
        fences: [
          ['wall', [-0.42, -2.68], [15.75, -2.68], 1.08, '#8d8278'],
          ['wall', [15.75, -2.68], [15.75, 6.1], 1.08, '#8d8278'],
          ['wall', [15.75, 9.17], [15.75, 15.19], 1.08, '#8d8278'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
