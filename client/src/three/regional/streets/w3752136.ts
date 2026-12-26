import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West fronts of the two Brooks Road bends, above and below Wycliffe Road.
// The particulars for 126 show yellow brick, white multi-light casements,
// brown tiled roofs, stacks, a deep front garden with a gravel parking space,
// and wide garden doors. The 2015 sale suggests the date of the undated
// particulars. Treat them as a street reference. Door numbers are unknown.
// https://media.onthemarket.com/properties/1558866/doc_0_0.pdf
// https://www.myfirstproperty.co.uk/postcode-houseprices/CB1-3HR
// 16 Dec 2026 OSM and EA 2022 composite, flight date uncertain. The short
// walls face east. Give each attached run one ridge based on the best nearby
// fits. Wall finishes, which doors pair, glazing, drives and fences estimated.
// Missing heights in the upper pairs follow the house on the same ridge.
const yellow = {
  edge: 0,
  flatBacks: true,
  cover: 'plain:#69493a',
  wall: 'gault:#c3a876',
  stackWall: 'gault:#b69b6e',
  stackHigh: 1.04,
  pots: 3,
  glazing: 'top',
  frame: '#eeeae1',
  sill: '#e5dbcb',
  doorStyle: 'half',
  lower: [[0.68, 1.97, 3]],
  upperWindows: [
    [0.21, 1.06, 2],
    [0.68, 1.71, 3],
  ],
  walls: {
    rear: {
      lower: [
        [0.27, 1.28, 2],
        [0.71, 1.91, 3, 2.16, 2.03],
      ],
      upper: [
        [0.26, 1.14, 2],
        [0.69, 1.6, 3],
      ],
    },
  },
  drive: 'front',
  paving: 'gravel',
  garden: 'open',
} satisfies HomeChange

export default {
  homes: [
    // Three pairs. The asphalt walk takes the drives before they reach
    // the carriageway, including on the first bend from the roundabout.
    {
      type: 'councilPlain',
      ...yellow,
      road: 'w941094395',
      footway: 1.42,
      crossing: 1.03,
      homes: [
        ['w132571508', 'R', { eaves: 5.3, ridge: 7.6, depth: 7.32, paint: '#5b3927', garden: 'beds' }],
        ['w430755351', 'L', { eaves: 5.3, ridge: 7.6, depth: 7.32, paint: '#833d31', paving: 'flags' }],
        [
          'w132571525',
          'L',
          { eaves: 5.05, ridge: 7.8, depth: 7.97, porch: 'hood', paint: '#f2eae0', wall: 'gault:#bda479' },
        ],
        [
          'w430755357',
          'R',
          { eaves: 5.05, ridge: 7.8, depth: 7.97, paint: '#2d444e', garden: 'hedge', paving: 'block' },
        ],
        [
          'w132571523',
          'R',
          { eaves: 5.08, ridge: 7.86, depth: 7.71, wall: 'render:#e2dfd3', paint: '#476056' },
        ],
        ['w430755373', 'L', { eaves: 5.08, ridge: 7.86, depth: 7.71, paint: '#65453c', paving: 'concrete' }],
      ],
    },
    // Six almost equal door widths. The footway splits at its south end.
    {
      type: 'councilPlain',
      ...yellow,
      road: 'w941094395',
      footway: 1.43,
      crossing: 1.02,
      depth: 7.73,
      eaves: 5.14,
      ridge: 7.9,
      wall: 'gault:#bea376',
      heads: [2.25, 4.68],
      tall: [1.39, 1.18],
      homes: [
        ['w132571506', 'L', { paint: '#7b4434', garden: 'hedge', drive: 'none', paving: 'flags' }],
        ['w430755380', 'R', { paint: '#2f4547', paving: 'block' }],
        ['w430755383', 'L', { paint: '#e6e1d6', porch: 'hood', glazing: 'plain' }],
        ['w430755386', 'R', { paint: '#4b5153', wall: 'painted:#e3d7bf', doorStyle: 'fan' }],
        ['w430755389', 'L', { road: 'w1419931584', paint: '#455c54', paving: 'flags' }],
        ['w430755392', 'R', { road: 'w1419931584', paint: '#8e4038', porch: 'hood', paving: 'block' }],
      ],
    },
    // Short pairs above the longer blocks. Frontages here meet the
    // pavement of the main road directly. Keep the corner drive open.
    {
      type: 'councilPlain',
      ...yellow,
      road: 'w3752135',
      wall: 'gault:#c5ad80',
      doorStyle: 'fan',
      homes: [
        ['w132571526', 'R', { depth: 7.63, eaves: 5.3, ridge: 7.65, paint: '#775744', paving: 'concrete' }],
        ['w430755410', 'L', { depth: 7.63, eaves: 5.3, ridge: 7.65, paint: '#2f4f54' }],
        [
          'w132571509',
          'L',
          { depth: 7.35, eaves: 5.2, ridge: 7.8, paint: '#594237', garden: 'beds', paving: 'flags' },
        ],
        ['w430755416', 'R', { depth: 7.35, eaves: 5.2, ridge: 7.8, paint: '#8b3434', garden: 'hedge' }],
        [
          'w132571511',
          'R',
          { depth: 7.36, eaves: 5.2, ridge: 7.7, paint: '#f2ebde', porch: 'hood', paving: 'block' },
        ],
        [
          'w430755422',
          'L',
          {
            depth: 7.36,
            eaves: 5.2,
            ridge: 7.7,
            paint: '#354946',
            garden: 'hedge',
            drive: 'none',
            paving: 'flags',
          },
        ],
      ],
    },
    // Broader pair set back at the service entrance opposite.
    {
      type: 'postWarSemi',
      ...yellow,
      road: 'w3752135',
      depth: 7.61,
      eaves: 5.93,
      ridge: 7.73,
      lower: [[0.65, 2.36, 4]],
      upperWindows: [
        [0.2, 1.3, 2],
        [0.66, 2.21, 3],
      ],
      screen: false,
      porch: 'hood',
      homes: [
        ['w132571520', 'R', { paint: '#f2eee7', paving: 'block', wall: 'gault:#b39970' }],
        ['w430755432', 'L', { paint: '#5e4837', paving: 'gravel', garden: 'beds' }],
      ],
    },
    {
      type: 'councilPlain',
      ...yellow,
      road: 'w3752135',
      depth: 7.54,
      eaves: 5.88,
      ridge: 7.72,
      wall: 'gault:#b79d73',
      roof: 'gable',
      upperWindows: [
        [0.22, 1.11, 2],
        [0.69, 1.66, 3],
      ],
      homes: [
        ['w132571527', 'L', { garden: 'hedge', paint: '#3c524d' }],
        ['w430755439', 'R', { glazing: 'plain', paint: '#573e36', porch: 'hood', paving: 'flags' }],
        ['w430755443', 'L', { paint: '#7b2e24', doorStyle: 'tall', garden: 'beds' }],
        ['w430755451', 'R', { paint: '#444948', paving: 'concrete' }],
      ],
    },
    // Six slightly wider houses on the near straight, followed by a
    // stepped row of three at the end of the assignment.
    {
      type: 'councilPlain',
      ...yellow,
      road: 'w3752135',
      depth: 8.05,
      eaves: 6.01,
      ridge: 7.9,
      heads: [2.49, 5.34],
      wall: 'gault:#c1a676',
      cover: 'plain:#64483c',
      lower: [[0.67, 2.2, 3]],
      homes: [
        ['w132571519', 'R', { paint: '#554237', paving: 'gravel', garden: 'beds' }],
        ['w430755456', 'L', { paint: '#45605b', paving: 'block', doorStyle: 'panel' }],
        ['w430755461', 'R', { paint: '#eae5dc', wall: 'render:#ded5bf', porch: 'hood' }],
        ['w430755466', 'L', { paint: '#44352b', garden: 'hedge', paving: 'flags', drive: 'none' }],
        ['w430755471', 'R', { paint: '#284655', paving: 'concrete' }],
        ['w430755476', 'L', { paint: '#754134', doorStyle: 'fan', garden: 'beds' }],
      ],
    },
    {
      type: 'councilPlain',
      ...yellow,
      road: 'w3752135',
      eaves: 5.89,
      ridge: 7.66,
      depth: 7.89,
      roof: 'gable',
      wall: 'gault:#bba47b',
      lower: [[0.68, 1.8, 3]],
      porch: 'hood',
      homes: [
        ['w132571504', 'L', { paint: '#443731', paving: 'flags' }],
        ['w430755486', 'R', { paint: '#455550', garden: 'hedge' }],
        ['w132571532', 'L', { paint: '#7f4836', paving: 'block', porch: 'none' }],
      ],
    },
  ],
} satisfies StreetStudy
