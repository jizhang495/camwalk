import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Lower Corrie Road and the crossing with Davy Road. Council records
// describe semi-detached houses on Corrie Road (East Area Committee,
// 17 June 2010) and mid-century pairs towards Rustat Road (04/1286/REM,
// 23 February 2005). They give context, not individual elevations.
// https://democracy.cambridge.gov.uk/documents/g275/Public%20reports%20pack%2017th-Jun-2010%2019.00%20East%20Area%20Committee.pdf?T=10#page=145
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// The Housing Scrutiny report of 26 September 2019, p.47, lists Easiform
// concrete houses on both streets. Compare the pale finish, screened
// front lawn and side gate in Pocock & Shaw's Corrie Road particulars.
// https://democracy.cambridge.gov.uk/documents/g3615/Public%20reports%20pack%2026th-Sep-2019%2017.30%20Housing%20Scrutiny%20Committee.pdf?T=10#page=47
// https://media.onthemarket.com/properties/10639955/1357479101/document-0.pdf
// Map at 16 December 2026. Share the 2022 EA 1 m composite heights
// across each pair. Davy Road roofs lack fits, estimated from Corrie.
// Divisions within the long terrace, finishes, openings and drives inferred.
const corrie = {
  cover: 'concrete:#5d4d46',
  wall: 'render:#e1dacb',
  plinth: 'render:#8a8277',
  garden: 'hedge',
  drive: 'front',
  divider: 'fence',
  screen: true,
  paving: 'concrete',
  flatBacks: true,
  stack: 'far',
  stackWall: 'brick:#905743',
  pots: 4,
  lower: [[0.64, 2.15, 3]],
  upperWindows: [
    [0.2, 1.05, 2],
    [0.65, 1.96, 3],
  ],
} satisfies HomeChange
const davy = {
  road: 'w3709354',
  edge: 3,
  wall: 'dash:#d2c7b0',
  plinth: 'brick:#8d5945',
  cover: 'concrete:#67544c',
  gutter: '#494444',
  paving: 'flags',
  garden: 'hedge',
  drive: 'none',
  flatBacks: true,
} satisfies HomeChange

export default {
  homes: [
    // West side. The northern half continues beyond this set of plots.
    {
      ...corrie,
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.5,
      ridge: 7.1,
      depth: 7.09,
      homes: [['w173054746', 'L', { paint: '#36535a', garden: 'wall', porch: 'hood' }]],
    },
    {
      ...corrie,
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.56,
      ridge: 7.26,
      depth: 7.02,
      upper: 'dash:#d6c9b2',
      split: 2.82,
      homes: [
        ['w172658470', 'R', { paint: '#724138', paving: 'gravel' }],
        ['w173054757', 'L', { paint: '#324743', garden: 'picket', drive: 'none', porch: 'glazed' }],
      ],
    },
    {
      ...corrie,
      type: 'postWarSemi',
      edge: 0,
      eaves: 5.97,
      ridge: 7.31,
      depth: 6.68,
      wall: 'dash:#d6cbb7',
      heads: [2.22, 5.13],
      porch: 'lean',
      gutter: '#504945',
      homes: [
        ['w172658455', 'R', { paint: '#405464', wall: 'render:#eee9dd', garden: 'hedge', paving: 'block' }],
        ['w173054744', 'L', { paint: '#e0d8c9', garden: 'privet', paving: 'flags', porch: 'hood' }],
      ],
    },
    // Much lower free-standing roof just before the corner.
    {
      type: 'bungalow',
      edge: 0,
      eaves: 3.2,
      ridge: 5.2,
      depth: 6.83,
      cover: 'plain:#735046',
      wall: 'brick:#a46853',
      porch: 'gable',
      paint: '#35524d',
      lower: [
        [0.22, 1.76, 3],
        [0.78, 1.76, 3],
      ],
      garden: 'beds',
      drive: 'front',
      paving: 'gravel',
      homes: [['w1000934592', 'C']],
    },
    // Across the avenue. These pairs have shallower plans and wider ends.
    {
      ...corrie,
      type: 'postWarSemi',
      edge: 2,
      eaves: 5.65,
      ridge: 7.3,
      depth: 6.61,
      roof: 'hip',
      wall: 'dash:#bdb19d',
      lower: [[0.64, 2.36, 3]],
      homes: [
        ['w172658575', 'L', { paint: '#364758', garden: 'fence', drive: 'none' }],
        ['w173055030', 'R', { paint: '#883e34', paving: 'block', porch: 'glazed', upper: 'render:#e4dbca' }],
      ],
    },
    {
      ...corrie,
      type: 'lowSemi',
      edge: 2,
      eaves: 5.51,
      ridge: 7.12,
      depth: 6.11,
      panels: 'board:#d9d4c8',
      lower: [[0.67, 2.48, 4]],
      stack: 'none',
      homes: [
        ['w172658580', 'L', { paint: '#423f39', garden: 'open', paving: 'gravel' }],
        ['w173055027', 'R', { paint: '#2c5255', garden: 'fence', porch: 'lean' }],
      ],
    },
    {
      ...corrie,
      type: 'postWarSemi',
      edge: 2,
      eaves: 5.52,
      ridge: 7.22,
      depth: 6.54,
      cover: 'plain:#725444',
      upper: 'dash:#d9cdb9',
      split: 2.72,
      homes: [
        ['w172658578', 'L', { paint: '#e5decf', paving: 'flags', drive: 'none', garden: 'picket' }],
        [
          'w173055026',
          'R',
          {
            paint: '#4a4041',
            garden: 'wall',
            flank: 'hedge',
            porch: 'glazed',
            walls: { right: { lower: [[0.62, 1.23, 2]], upper: [[0.49, 0.82, 1]] } },
          },
        ],
      ],
    },
    // The narrow plan on the corner backs directly onto the Davy end house.
    {
      type: 'lowSemi',
      edge: 0,
      eaves: 5.1,
      ridge: 6.1,
      depth: 4.53,
      door: 3.87,
      lower: [
        [0.15, 1.8, 3],
        [0.57, 1.25, 2],
        [0.83, 1.91, 3],
      ],
      upperWindows: [
        [0.15, 1.8, 3],
        [0.36, 0.85, 1],
        [0.57, 1.25, 2],
        [0.83, 1.91, 3],
      ],
      walls: { rear: { lower: [], upper: [] }, right: { lower: [[0.5, 1.65, 2]], upper: [[0.5, 1.4, 2]] } },
      garden: 'beds',
      drive: 'none',
      wall: 'brick:#a66e54',
      cover: 'concrete:#594842',
      paint: '#344751',
      homes: [['w1000934591', 'L']],
    },
    // Davy Road, terrace with its short west gable to Rustat. The map
    // gives one 46.6 m ring. Six equal fronts fit the adjoining 7–8 m rhythm.
    {
      ...davy,
      type: 'steppedRow',
      eaves: 5.38,
      ridge: 7.03,
      depth: 5.99,
      divider: 'fence',
      panels: 'board:#d5d0c1',
      lower: [[0.65, 2.68, 4]],
      upperWindows: [
        [0.22, 1.34, 2],
        [0.67, 2.2, 3],
      ],
      homes: [
        [
          'w173049691',
          'LRLRLR',
          {
            each: {
              0: {
                paint: '#31434a',
                flank: 'hedge',
                drive: 'front',
                paving: 'gravel',
                walls: { left: { lower: [[0.57, 1.29, 2]], upper: [[0.44, 0.82, 1]] } },
              },
              1: { paint: '#794036', wall: 'render:#e7e0d3', porch: 'glazed', garden: 'picket' },
              2: { paint: '#414839', panels: 'board:#7d6758', porch: 'hood' },
              3: { paint: '#364950', wall: 'dash:#c1b49e', drive: 'front', paving: 'concrete', garden: 'open' },
              4: { paint: '#693336', garden: 'fence', panels: 'board:#c0c6bc' },
              5: { paint: '#dfd8c7', drive: 'front', paving: 'block', porch: 'hood' },
            },
          },
        ],
      ],
    },
    {
      ...davy,
      type: 'postWarSemi',
      eaves: 5.44,
      ridge: 7.38,
      depth: 9.31,
      stack: 'middle',
      lower: [[0.68, 1.98, 3]],
      upperWindows: [
        [0.2, 0.88, 1],
        [0.68, 1.86, 3],
      ],
      porch: 'hood',
      homes: [
        [
          'w173049700',
          'R',
          { paint: '#465242', walls: { left: { lower: [], upper: [] }, right: { lower: [], upper: [] } } },
        ],
        [
          'w173049701',
          'L',
          {
            paint: '#71413b',
            garden: 'wall',
            flank: 'hedge',
            drive: 'front',
            paving: 'block',
            walls: {
              left: {
                lower: [
                  [0.23, 1.44, 2],
                  [0.68, 1.67, 3],
                ],
                upper: [
                  [0.26, 1.21, 2],
                  [0.69, 1.56, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      ...davy,
      type: 'postWarSemi',
      edge: 1,
      eaves: 5.53,
      ridge: 7.49,
      depth: 7.27,
      roof: 'hip',
      drive: 'front',
      stack: 'far',
      pots: 4,
      wall: 'brick:#9f6850',
      split: 2.78,
      upper: 'dash:#e0d5c2',
      lower: [[0.66, 2.65, 4]],
      upperWindows: [
        [0.2, 1.3, 2],
        [0.65, 2.34, 3],
      ],
      homes: [
        ['w172658574', 'R', { paint: '#384853', garden: 'privet', paving: 'gravel' }],
        ['w173049695', 'L', { paint: '#67362e', porch: 'lean', paving: 'block' }],
      ],
    },
  ],
} satisfies StreetStudy
