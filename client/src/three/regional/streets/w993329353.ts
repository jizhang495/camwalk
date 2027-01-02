import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Garden backs behind the floating bus stops at Carisbrooke. The EA
// composite gives two storeys and short connecting roofs to each cross
// wing. Follow the nearby green for the partly screened stair glazing.
// Rear openings, finishes and precise head heights are estimates.
// https://www.geograph.org.uk/photo/5470874
// https://www.geograph.org.uk/photo/5936239
// https://www.geograph.org.uk/photo/5223124
const flights: BlockOptions = {
  floors: 2,
  eaves: 5.24,
  ridge: 6.75,
  roof: 'gable',
  overhang: 0.19,
  wall: 'gault:#b7956d',
  cover: 'concrete:#594e46',
  head: 2.29,
  frame: '#e7e6df',
  trim: '#efece2',
  gutter: '#55514a',
  sill: '#ddd5bf',
  glazing: 'top',
  usual: ['Wn'],
  street: ['WwnFnwW', 'WwnRnwW'],
  sizes: { W: [2.21, 1.36, 3], w: [1.53, 1.34, 2], n: [0.76, 1.37, 1], F: [2.39, 2.22, 5], R: [2.39, 2.22, 3] },
  canopy: 'none',
  paths: false,
}

// Langham House at the bend. The 2016 council report distinguishes
// the original two-storey flat roof from the set-back third storey of
// its newer neighbour. The curved corner follows the mapped footprint.
// Window widths, colour and horizontal courses are estimates.
// https://democracy.cambridge.gov.uk/documents/s33954/152378FUL%20-%20Report.pdf
// https://www.cambridge2000.com/cambridge2000/html/0012/PC283030.html
const langham: BlockOptions = {
  floors: 2,
  eaves: 5.39,
  ridge: 5.39,
  roof: 'flat',
  parapet: 0.26,
  wall: 'render:#ddd8c7',
  cover: 'zinc:#656668',
  sill: '#e4dfca',
  bands: [
    [0.36, 0.09, 'render:#afa898'],
    [2.55, 0.135, 'render:#f0eedf'],
    [5.19, 0.14, 'render:#ebe6dd'],
  ],
  trim: '#e5e3da',
  frame: '#eeebe3',
  glazing: 'top',
  sizes: { W: [2.49, 1.48, 4], w: [1.58, 1.45, 3] },
  usual: ['w'],
  street: ['WWwWW', 'WWDWW'],
}
export default {
  blocks: [
    ['w175730261', 'councilFlats', { ...flights, front: 10, walls: { 11: ['Wn'], 4: ['wW'] } }],
    ['w175730279', 'councilFlats', { ...flights, front: 0, walls: { 11: ['nW'], 6: ['.'] }, ridge: 6.88 }],
    [
      'w121300361',
      'councilFlats',
      { ...flights, front: 10, walls: { 11: ['wn'], 4: ['Ww'] }, wall: 'gault:#bba47c' },
    ],
    ['w163147177', 'councilFlats', { ...flights, front: 4, walls: { 10: ['Ww'], 11: ['Wnw'] }, ridge: 6.85 }],
    ['w163147178', 'councilFlats', { ...langham, front: 6, walls: { 0: ['Ww'], 4: ['wW'] } }],
    [
      'w969275224',
      'councilFlats',
      {
        ...langham,
        front: 6,
        wall: 'render:#e4e1d7',
        top: { back: 1.45, high: 2.74, keep: [4], usual: ['w'], wall: 'render:#d4d1c4' },
      },
    ],
  ],
} satisfies StreetStudy
