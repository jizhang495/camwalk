import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Seymour Street by the access into the court. The Council report of
// 14 Dec 2011, sections 1 and 2, places a pair of houses next to the
// apartment block on the bend, opposite the lower council terraces.
// https://democracy.cambridge.gov.uk/documents/s8344/11-0970-FUL%20Seymour%20Court.pdf
// The architects' 2016 portfolio gives the standing seams, yellow brick,
// grey cladding and balconies.
// https://chbc-architecture.co.uk/wp-content/uploads/2016/02/CHBC-Portfolio-2016-Web.pdf#page=17
// December 2026 outlines and EA 2022 composite (flight unknown) for the
// built heights. The junction with the lower link is simplified to store
// doors under the first floor. Roof breaks, openings, house subdivisions,
// door sides, finishes on the older rows and paths are estimates.
const older = {
  road: 'w3959621',
  eaves: 5.4,
  ridge: 6.44,
  roof: 'gable',
  wall: 'brick:#a07559',
  cover: 'concrete:#5e544b',
  glazing: 'plain',
  flatBacks: true,
  drive: 'none',
  paving: 'flags',
  garden: 'open',
  gutter: '#424038',
  frame: '#f0ede6',
  trim: '#e3e1d9',
  lower: [[0.68, 2.15, 3]],
  upperWindows: [
    [0.22, 1.06, 2],
    [0.68, 1.97, 3],
  ],
  walls: {
    rear: {
      lower: [
        [0.23, 1.33, 2],
        [0.7, 1.86, 3, 2.2, 1.84],
      ],
      upper: [
        [0.26, 1.05, 2],
        [0.73, 1.8, 3],
      ],
    },
  },
} satisfies HomeChange

export default {
  homes: [
    // Two three-house terraces framing the opening to the east.
    {
      type: 'lowSemi',
      ...older,
      edge: 3,
      depth: 7.1,
      plot: 5.42,
      porch: 'hood',
      homes: [
        [
          'w133620898',
          'RLR',
          {
            each: {
              0: { paint: '#554234' },
              1: { paint: '#ebebdf', paving: 'block' },
              2: { paint: '#36585b', porch: 'none' },
            },
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      ...older,
      edge: 1,
      depth: 7.03,
      ridge: 6.5,
      plot: 5.48,
      wall: 'brick:#aa8066',
      panels: 'board:#d5d3c7',
      homes: [
        [
          'w133620905',
          'LRL',
          {
            each: {
              0: { paint: '#52595c', garden: 'beds' },
              1: { paint: '#75342a' },
              2: { paint: '#34504e', paving: 'concrete' },
            },
          },
        ],
      ],
    },
    // The 3.3 m step separates the four frontages on wall 4 from the
    // three on wall 6. The two shallow ridges follow that offset.
    {
      type: 'steppedRow',
      ...older,
      edge: [4, 6],
      depth: 7.25,
      panels: 'board:#dcd8cc',
      homes: [
        [
          'w133620904',
          'RLRLLRL',
          {
            at: [5.84, 11.68, 17.52, 23.39, 29.53, 35.68],
            each: {
              0: { paint: '#484441', porch: 'hood' },
              1: { paint: '#314953', drive: 'front', paving: 'block' },
              2: { paint: '#733d36', garden: 'beds' },
              3: { paint: '#eae6da', panels: 'board:#7a7771', doorStyle: 'fan' },
              4: { paint: '#50565a', wall: 'brick:#a7785e', porch: 'hood' },
              5: { paint: '#3a554b', panels: 'board:#edeade', garden: 'beds' },
              6: { paint: '#584331', paving: 'concrete', drive: 'front' },
            },
          },
        ],
      ],
    },
    // The tall two-storey pair on the west side has a common ridge.
    {
      type: 'flushRow',
      edge: 0,
      road: 'w3959621',
      depth: 9.65,
      eaves: 6.95,
      ridge: 9.15,
      wall: 'gault:#cdb27e',
      cover: 'zinc:#626a6e',
      trim: '#484e50',
      lower: [[0.69, 2.17, 3]],
      upperWindows: [
        [0.23, 1.12, 2],
        [0.69, 2.1, 3],
      ],
      heads: [2.5, 5.88],
      tall: [1.84, 1.75],
      doorStyle: 'tall',
      paving: 'block',
      walls: {
        rear: {
          lower: [
            [0.27, 1.95, 2, 2.44, 2.34],
            [0.74, 1.62, 2],
          ],
          upper: [
            [0.26, 1.57, 2],
            [0.71, 1.68, 2],
          ],
        },
      },
      garden: 'open',
      drive: 'none',
      flatBacks: true,
      panels: 'zinc:#686e70',
      homes: [
        ['w245291299', 'L', { paint: '#494b4c', garden: 'beds' }],
        ['w245291296', 'R', { paint: '#313c44' }],
      ],
    },
  ],
  blocks: [
    [
      'w245291295',
      'gardenCourt',
      {
        floors: 3,
        front: 4,
        eaves: 8.69,
        ridge: 11.28,
        roof: 'gable',
        ridges: 'along',
        bars: [
          { edge: 2, deep: 7.88, more: [0, 0.48] },
          { edge: 4, deep: 8.92, more: [0.45, 0.45] },
          { edge: 5, deep: 8.29, more: [0.34, 0.45] },
          { edge: 7, deep: 9.79, more: [0.69, 0] },
        ],
        wall: 'gault:#cbb27d',
        cover: 'zinc:#636b70',
        trim: '#42484b',
        overhang: 0.09,
        glazing: 'plain',
        frame: '#44484a',
        sill: '#656c71',
        canopy: 'slab',
        rail: 'glass',
        slab: '#858b8c',
        balcony: [0.97],
        door: '#364047',
        sizes: { w: [1.29, 1.5, 2], W: [2.07, 1.57, 3] },
        usual: ['.'],
        walls: {
          0: ['n.'],
          2: ['wn', 'LL'],
          4: ['JBwW', 'FwDW'],
          5: ['wg', 'Fg'],
          7: ['WwBJ', 'WFwF'],
          8: ['.w.', 'wJW', 'wWW', 'wFW'],
          9: ['wWnwW', 'wFnwW'],
          10: ['Wn'],
          12: ['w'],
        },
        clad: { 4: ['.zz.', '.zz.', '....'], 7: ['..zz', '..zz', '....'], 8: ['.z.', '.z.', '...'] },
        finishes: { z: 'zinc:#6d7375' },
      },
    ],
  ],
} satisfies StreetStudy
