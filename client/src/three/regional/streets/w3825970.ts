import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Fanshawe Road from Rustat to the path by Coleridge Rec and the short
// group beyond the new access. Planning report at No. 5 (20 January 2005,
// §1.1) describes public housing, tiled pitched roofs and parking in the
// gardens. The roof changes below follow the 2022 EA 1 m composite,
// with one consistent ridge across each mapped 2026 party wall.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20050120/Agenda/Item%207.2%20-%205%20Fanshawe%20Road%20Cambridge%20Cambridgeshire%20CB1%203QX.pdf
// Housing Scrutiny Committee, 26 September 2019, p.47, records post-war
// Easiform construction here. Use pale roughcast and render on these runs.
// https://democracy.cambridge.gov.uk/documents/g3615/Public%20reports%20pack%2026th-Sep-2019%2017.30%20Housing%20Scrutiny%20Committee.pdf?T=10#page=47
// Finish, doors, fenestration, stacks, planting and garden divisions
// estimated. The separate footway runs along the back of the verge.
// Keep the two short frontages at the ends of the walks open.
const red = 'brick:#a56d52'
const buff = 'brick:#af805e'
const pale = 'render:#e3dbca'
const north = {
  edge: 3,
  road: 'w170450273',
  crossing: 0.7,
  wall: 'dash:#d6cbb7',
  plinth: 'render:#878075',
  cover: 'plain:#695249',
  gutter: '#403e3b',
  stackWall: 'brick:#945f48',
  pots: 4,
  porch: 'hood',
  glazing: 'top',
  lower: [[0.65, 2.08, 3]],
  upperWindows: [
    [0.21, 1.01, 2],
    [0.66, 1.85, 3],
  ],
  screen: true,
  garden: 'hedge',
  drive: 'front',
  paving: 'flags',
  divider: 'fence',
  flatBacks: true,
} satisfies HomeChange
const beyond = { ...north, road: 'w208868434', cover: 'plain:#604b42', wall: buff } satisfies HomeChange
const returnWall = {
  lower: [
    [0.25, 1.36, 2],
    [0.75, 1.57, 2],
  ],
  upper: [
    [0.26, 1.14, 2],
    [0.64, 1.24, 2],
  ],
} satisfies NonNullable<HomeChange['walls']>['left']

// The first pair inside Bancroft Close looks over its own curved footway.
// Continue the gravel and broad hoods in w3995581. Only the SW roof of
// these three has a fit. The other two take their heights from their mates.
const bancroft = {
  road: 'w1023388916',
  cover: 'concrete:#615048',
  stackWall: 'brick:#9c604b',
  wall: 'brick:#aa7959',
  gutter: '#4a4844',
  glazing: 'plain',
  porch: 'hood',
  garden: 'beds',
  drive: 'front',
  paving: 'gravel',
  divider: 'hedge',
  screen: true,
  flatBacks: true,
} satisfies HomeChange

// Fanshawe Road, the last hundred metres before Coleridge Road. The homes at the mouth are in
// w3301612.ts. The road and its wide grass verges with limes: photograph by John Sutton, 25 May
// 2025, CC BY-SA 2.0, https://www.geograph.org.uk/photo/8056257. The pavements behind the grass
// follow the footways that the map has on both sides. The limes are in ../coleridgeRoadPlan.ts.
export default {
  footway: 4,
  tarmac: true,
  verges: [
    [2, -1, 16, 53.3],
    [2, -1, 57.3, 84.2],
    [2, -1, 88.2, 98.5],
    [2, 1, 6.5, 83],
    [2, 1, 87, 98.5],
  ],
  homes: [
    // Staggered houses at the western entrance. The long one stands almost
    // two metres nearer the pavement than its neighbour.
    {
      ...north,
      type: 'postWarSemi',
      depth: 9.2,
      eaves: 5.6,
      ridge: 7.4,
      ridges: 'across',
      roof: 'hip',
      garden: 'beds',
      drive: 'none',
      flank: 'hedge',
      walls: { left: returnWall },
      homes: [['w170448795', 'L', { paint: '#34464c' }]],
    },
    {
      ...north,
      type: 'postWarSemi',
      depth: 6.3,
      eaves: 5.7,
      ridge: 7.3,
      stack: 'middle',
      wall: buff,
      garden: 'open',
      paving: 'concrete',
      upper: 'dash:#dbcfb6',
      split: 2.83,
      homes: [['w430040952', 'R', { paint: '#684039', porch: 'glazed' }]],
    },
    {
      ...north,
      type: 'postWarSemi',
      depth: 8.34,
      eaves: 5.46,
      ridge: 7.36,
      cover: 'concrete:#5c4c45',
      porch: 'canopy',
      homes: [
        ['w430040938', 'L', { paint: '#844132', garden: 'fence', drive: 'none' }],
        ['w170448734', 'R', { paint: '#3d5355', garden: 'privet', paving: 'block', wall: pale }],
      ],
    },
    {
      ...north,
      type: 'councilPlain',
      depth: 8.3,
      eaves: 5.16,
      ridge: 7.38,
      homes: [
        ['w430040928', 'L', { paint: '#e5dece', paving: 'gravel', porch: 'glazed' }],
        ['w170448738', 'R', { paint: '#304155', upper: 'dash:#d2c2aa', drive: 'none' }],
      ],
    },
    // The four 6.6 m fronts share three party walls. A longer garden and
    // lower eaves distinguish this row from the pairs on either side.
    {
      ...north,
      type: 'councilPlain',
      depth: 8.47,
      eaves: 4.97,
      ridge: 7.61,
      wall: 'dash:#c5b9a3',
      cover: 'plain:#705345',
      heads: [2.12, 4.55],
      tall: [1.25, 1.13],
      lower: [[0.66, 1.96, 3]],
      upperWindows: [
        [0.23, 1.04, 2],
        [0.67, 1.61, 2],
      ],
      homes: [
        ['w430040915', 'L', { paint: '#364350', wall: pale, garden: 'wall', gardenWall: red, paving: 'block' }],
        ['w430040899', 'R', { paint: '#714138', garden: 'hedge', porch: 'lean', drive: 'none' }],
        ['w430040890', 'L', { paint: '#404d3d', garden: 'picket', drive: 'none', porch: 'lean' }],
        ['w170448747', 'R', { paint: '#534543', upper: 'dash:#e4d9c1', garden: 'open', paving: 'gravel' }],
      ],
    },
    {
      ...north,
      type: 'councilPlain',
      depth: 8.31,
      eaves: 5.07,
      ridge: 7.31,
      homes: [
        ['w430040866', 'L', { paint: '#5b3d38', paving: 'concrete', garden: 'beds', porch: 'glazed' }],
        ['w170448750', 'R', { paint: '#e1dbcc', upper: pale, drive: 'none' }],
      ],
    },
    {
      ...north,
      type: 'councilPlain',
      depth: 8.14,
      eaves: 5.27,
      ridge: 7.3,
      wall: buff,
      split: 2.68,
      upper: 'dash:#dbceb7',
      homes: [
        ['w430040838', 'L', { paint: '#274843', drive: 'none', garden: 'picket', porch: 'gable' }],
        ['w170448760', 'R', { paint: '#344854', paving: 'block', garden: 'wall', gardenWall: red }],
      ],
    },
    // Lower transverse roof at the footpath by the recreation ground.
    {
      ...north,
      type: 'councilPlain',
      depth: 6.55,
      eaves: 4.5,
      ridge: 7.5,
      heads: [2, 4.12],
      tall: [1.18, 1.02],
      wall: pale,
      stack: 'middle',
      garden: 'hedge',
      drive: 'none',
      homes: [['w430040820', 'L', { paint: '#713c36' }]],
    },
    {
      ...north,
      type: 'councilPlain',
      depth: 9.43,
      eaves: 5,
      ridge: 7.4,
      ridges: 'across',
      stack: 'middle',
      garden: 'open',
      drive: 'none',
      porch: 'none',
      walls: { right: returnWall },
      homes: [['w170448790', 'R', { paint: '#3a514a' }]],
    },
    // East of the redevelopment the end houses repeat in reverse.
    {
      ...beyond,
      type: 'councilPlain',
      depth: 9.4,
      eaves: 5.3,
      ridge: 7.6,
      ridges: 'across',
      garden: 'open',
      drive: 'none',
      porch: 'none',
      stack: 'middle',
      walls: { left: returnWall },
      homes: [['w170448775', 'L', { paint: '#403d38' }]],
    },
    {
      ...beyond,
      type: 'councilPlain',
      depth: 6.82,
      eaves: 5,
      ridge: 7.8,
      wall: pale,
      drive: 'none',
      garden: 'wall',
      gardenWall: red,
      stack: 'middle',
      homes: [['w430041000', 'R', { paint: '#2e4955', porch: 'lean' }]],
    },
    {
      ...beyond,
      type: 'councilPlain',
      depth: 8.18,
      eaves: 4.96,
      ridge: 7.54,
      wall: red,
      heads: [2.11, 4.53],
      tall: [1.26, 1.14],
      homes: [
        ['w430040945', 'L', { paint: '#894738', garden: 'beds', paving: 'concrete' }],
        ['w170448754', 'R', { paint: '#3a484e', garden: 'hedge', upper: pale, drive: 'none', porch: 'glazed' }],
      ],
    },
    {
      ...bancroft,
      type: 'postWarSemi',
      edge: 0,
      depth: 8.4,
      eaves: 5.7,
      ridge: 7.6,
      homes: [
        [
          'w430040803',
          'R',
          { paint: '#425854', wall: pale, garden: 'hedge', crossing: 0.62, walls: { right: returnWall } },
        ],
        ['w170446905', 'L', { paint: '#784135', crossing: 0.57, porch: 'canopy', paving: 'concrete' }],
      ],
    },
    {
      ...bancroft,
      type: 'postWarSemi',
      edge: 3,
      depth: 8.55,
      eaves: 5.8,
      ridge: 7.4,
      crossing: 0.42,
      homes: [['w170446909', 'L', { paint: '#713835', garden: 'hedge', walls: { left: returnWall } }]],
    },
  ],
} satisfies StreetStudy
