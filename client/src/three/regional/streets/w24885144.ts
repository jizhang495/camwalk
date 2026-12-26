import type { StreetStudy } from '../streetStudies'

// Sandy Lane at De Freville Avenue. OSM outlines and storey counts,
// heights from EA 1 m composite (flight unknown), averaged by pair.
// Walled gardens, tiled paths, red dressings and slate on the avenue
// from the De Freville Conservation Area Appraisal, 2020, pp.17–18.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// Context of small buildings behind Chesterton Road and two and
// two-and-a-half storeys to the avenue, 2022 committee report §2.
// https://democracy.cambridge.gov.uk/documents/s60526/21-01065-FUL%20Sandy%20Lane.pdf
// Estimate joinery, door positions, planting and the heights of the
// two narrow infill houses and westernmost house of the short row.
// Keep the mapped layout where planning proposals differ.
const buff = 'gault:#bda882'
const red = 'brick:#9b5a47'
const slate = 'slate:#65676c'
export default {
  homes: [
    // Two pairs at right angles to the lane. The side wall nearest it
    // has a smaller set of sashes above the wall.
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      edge: 2,
      eaves: 7.3,
      ridge: 9,
      depth: 8.45,
      wall: buff,
      band: red,
      bandAt: [3.4, 4.25, 6.52],
      heads: [3.02, 6.5],
      tall: [1.88, 1.78],
      bay: { at: 0.68, wide: 2.65, shape: 'square', lights: 2 },
      garden: 'privet',
      gardenWall: buff,
      piers: 'cap',
      crested: true,
      homes: [
        [
          'w161576965',
          'R',
          {
            paint: '#33424c',
            garden: 'open',
            walls: {
              left: {
                lower: [[0.26, 0.92, 1]],
                upper: [
                  [0.26, 0.92, 1],
                  [0.68, 0.92, 1],
                ],
              },
            },
          },
        ],
        ['w430319438', 'L', { paint: '#78392e', garden: 'wall', loft: ['light'] }],
      ],
    },
    {
      type: 'verandaVilla',
      road: 'w513368397',
      edge: 2,
      eaves: 7.6,
      ridge: 9.3,
      depth: 8.95,
      wall: buff,
      band: red,
      heads: [3.1, 6.7],
      tall: [1.97, 1.84],
      bandAt: [3.54, 4.18, 6.86],
      bay: { wide: 2.91, at: 0.68 },
      upperWindows: [
        [0.19, 0.95, 1],
        [0.68, 1.85, 2],
      ],
      garden: 'wall',
      gardenWall: red,
      piers: 'cap',
      homes: [
        ['w161576979', 'R', { paint: '#375454', garden: 'hedge' }],
        ['w430319557', 'L', { paint: '#3c3531' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      road: 'w513368397',
      edge: 2,
      eaves: 6.6,
      ridge: 8.7,
      depth: 9.47,
      wall: red,
      band: buff,
      stackWall: red,
      bay: { at: 0.68, wide: 3, lights: 2 },
      upperWindows: [[0.2, 1.05, 1]],
      garden: 'privet',
      rear: [5.3, 6.74, 'cross'],
      piers: 'ball',
      homes: [
        ['w161580426', 'RL', { each: { 0: { paint: '#733729' }, 1: { paint: '#325345', garden: 'wall' } } }],
      ],
    },
    // The stepped front is one joined pair on the back lane.
    {
      type: 'gabledVilla',
      edge: [0, 2],
      eaves: 6.3,
      ridge: 9.6,
      depth: 7.3,
      wall: buff,
      band: red,
      bay: { wide: 2.8, at: 0.68, lights: 2 },
      upperWindows: [[0.23, 1.15, 1]],
      garden: 'wall',
      plot: 2.7,
      screen: false,
      front: [5.52, 6.65, 'hip'],
      homes: [
        [
          'w161611528',
          'RL',
          {
            each: {
              0: { paint: '#294449' },
              1: {
                paint: '#714037',
                garden: 'beds',
                bay: false,
                gables: [],
                lower: [[0.67, 1.6, 2]],
                upperWindows: [
                  [0.2, 1, 1],
                  [0.67, 1.65, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    // Two narrow plots, retaining the extensions behind their first roofs.
    {
      type: 'cottage',
      edge: 2,
      eaves: 5.3,
      ridge: 7.48,
      depth: 8.65,
      wall: buff,
      lintel: red,
      band: red,
      stackWall: buff,
      cover: slate,
      porch: 'round',
      rear: [
        [2.15, [4.25, 5.36, 'cross']],
        [5.86, 2.82],
      ],
      garden: 'wall',
      paving: 'flags',
      homes: [['w161609104', 'L', { paint: '#364844' }]],
    },
    {
      type: 'infill',
      edge: 0,
      eaves: 5.2,
      ridge: 7.28,
      depth: 8.9,
      wall: 'brick:#a1715c',
      cover: slate,
      lower: [[0.69, 1.58, 2]],
      upperWindows: [
        [0.22, 0.78, 1],
        [0.7, 1.49, 2],
      ],
      rear: [2.55, 3.63, 'lean'],
      garden: 'beds',
      drive: 'none',
      paving: 'block',
      homes: [['w161609106', 'R', { paint: '#344a57' }]],
    },
    // The southern three are almost flush to the edge of the lane.
    {
      type: 'lowSemi',
      edge: 1,
      eaves: 4.9,
      ridge: 7.2,
      depth: 8.58,
      wall: 'gault:#b79e73',
      cover: 'concrete:#645248',
      lower: [[0.66, 1.76, 3]],
      upperWindows: [
        [0.2, 0.82, 1],
        [0.66, 1.6, 2],
      ],
      tall: [1.22, 1.04],
      porch: 'hood',
      garden: 'beds',
      drive: 'none',
      plot: 1.55,
      screen: false,
      homes: [
        ['w892206849', 'L', { paint: '#334b49', rear: 2.5 }],
        ['w892206850', 'R', { paint: '#dfded5', garden: 'open', rear: 2.5, upper: 'render:#d8d1c0' }],
        ['w179632988', 'L', { paint: '#784738', garden: 'picket', paving: 'flags' }],
      ],
    },
    {
      type: 'buffHouse',
      edge: 0,
      eaves: 5.6,
      ridge: 7.5,
      depth: 7.5,
      wall: buff,
      cover: slate,
      porch: 'none',
      garden: 'none',
      drive: 'none',
      screen: false,
      homes: [['w166372167', 'RL', { each: { 0: { paint: '#324b41' }, 1: { paint: '#6d3533' } } }]],
    },
    // Low, flat-topped house set across the back of the gardens.
    {
      type: 'lowBungalow',
      edge: 0,
      eaves: 4,
      ridge: 4,
      parapet: 0.19,
      cover: 'felt:#535757',
      wall: 'gault:#b6a47e',
      frame: '#3d4346',
      lower: [
        [0.42, 1.1, 1],
        [0.77, 1.8, 2],
      ],
      tall: [1.85, 1.18],
      heads: [2.82, 5],
      garden: 'none',
      screen: false,
      bins: false,
      porch: 'none',
      homes: [['w161609107', 'L', { paint: '#43534f' }]],
    },
  ],
} satisfies StreetStudy
