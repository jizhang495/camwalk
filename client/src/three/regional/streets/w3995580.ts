import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Sterne Close. Appeal APP/Q0505/D/25/3359828, 4 June 2025, §3,
// describes the semi-detached houses, regular line and central green.
// https://acp.planninginspectorate.gov.uk/ViewDocument.aspx?fileid=62563445
// The arc of the garden fronts is the footpath w170450276. Laying the
// drives out from the straight road instead would cut across both lawns.
// Carry the shallow pitch across each pair from the EA 1 m survey. Use
// the other half where missing, including the anomalous 4.1 m eave by
// Fanshawe Road and the level 7.5 m return on the next bend. Individual
// finishes, replacements, porches and drives estimated
// by comparison with the neighbouring estate on Bancroft Close.
const buff = 'brick:#ae805d'
const russet = 'brick:#995e48'
const cream = 'render:#e0d5bf'
const warm = 'concrete:#6c5549'
const close = {
  road: 'w170450276',
  wall: buff,
  sides: buff,
  cover: 'concrete:#62544d',
  stackWall: russet,
  trim: '#eae6d9',
  gutter: '#454340',
  glazing: 'plain',
  porch: 'hood',
  garden: 'beds',
  divider: 'hedge',
  drive: 'front',
  paving: 'gravel',
  screen: true,
  flatBacks: true,
} satisfies HomeChange
const east = { ...close, edge: 2 } satisfies HomeChange
const west = { ...close, edge: 0 } satisfies HomeChange

export default {
  homes: [
    // East side from Fanshawe Road down to the head of the close.
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.8,
      ridge: 7.6,
      depth: 8.35,
      homes: [
        ['w170445990', 'L', { paint: '#345052', garden: 'hedge', paving: 'flags' }],
        ['w430040725', 'R', { paint: '#76423a', upper: cream, porch: 'glazed', paving: 'block' }],
      ],
    },
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.48,
      ridge: 7.17,
      depth: 8.52,
      wall: cream,
      cover: warm,
      homes: [
        ['w170446001', 'L', { paint: '#50453e', porch: 'lean', garden: 'wall' }],
        [
          'w430040858',
          'R',
          { paint: '#627167', porch: 'canopy', drive: 'none', garden: 'privet', paving: 'flags' },
        ],
      ],
    },
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.84,
      ridge: 7.75,
      depth: 8.27,
      upper: cream,
      homes: [
        ['w170446012', 'L', { paint: '#435664', paving: 'concrete', garden: 'open' }],
        ['w430040949', 'R', { paint: '#6b2b2f', glazing: 'top', porch: 'gable', garden: 'hedge' }],
      ],
    },
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.7,
      ridge: 7.54,
      depth: 8.32,
      wall: russet,
      sides: russet,
      homes: [
        ['w170445997', 'L', { paint: '#4d594c', porch: 'glazed', paving: 'block', garden: 'open' }],
        ['w430041005', 'R', { paint: '#333e48', panels: 'board:#e8e2d2', paving: 'concrete' }],
      ],
    },
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.7,
      ridge: 7.5,
      depth: 8.6,
      cover: warm,
      homes: [
        ['w170446003', 'L', { paint: '#324144', garden: 'privet', drive: 'none', paving: 'flags' }],
        ['w430040615', 'R', { paint: '#854c38', porch: 'canopy', garden: 'picket', wall: 'render:#e7e1d2' }],
      ],
    },
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.9,
      ridge: 7.5,
      depth: 8.98,
      wall: cream,
      homes: [
        ['w170445992', 'L', { paint: '#405165', paving: 'block', garden: 'wall', gardenWall: buff }],
        ['w430040637', 'R', { paint: '#485543', porch: 'glazed', porchBase: buff, garden: 'open' }],
      ],
    },
    {
      ...east,
      type: 'postWarSemi',
      eaves: 5.67,
      ridge: 7.4,
      depth: 7.98,
      homes: [
        ['w170445986', 'L', { paint: '#683436', glazing: 'top', porch: 'canopy' }],
        ['w430040655', 'R', { paint: '#4b535c', porch: 'gable', paving: 'block', garden: 'open' }],
      ],
    },
    // West side. The southernmost block turns to follow the cycleway.
    {
      ...west,
      type: 'postWarSemi',
      eaves: 5.8,
      ridge: 7.56,
      depth: 8.51,
      wall: cream,
      homes: [
        ['w170445988', 'L', { paint: '#514438', garden: 'hedge', paving: 'flags', drive: 'none' }],
        ['w430040807', 'R', { paint: '#54675d', porch: 'lean', paving: 'concrete' }],
      ],
    },
    {
      ...west,
      type: 'postWarSemi',
      eaves: 5.66,
      ridge: 7.23,
      depth: 8.54,
      wall: russet,
      sides: russet,
      cover: warm,
      homes: [
        ['w170445994', 'L', { paint: '#374652', garden: 'wall', paving: 'block', gardenWall: russet }],
        ['w430040794', 'R', { paint: '#783833', upper: cream, porch: 'glazed' }],
      ],
    },
    {
      ...west,
      type: 'postWarSemi',
      eaves: 5.7,
      ridge: 7.6,
      depth: 8.46,
      homes: [
        ['w170445995', 'L', { paint: '#556356', garden: 'privet', porch: 'gable' }],
        ['w430040783', 'R', { paint: '#514039', garden: 'hedge', paving: 'concrete', glazing: 'top' }],
      ],
    },
    {
      ...west,
      type: 'postWarSemi',
      eaves: 5.9,
      ridge: 7.5,
      depth: 8.29,
      upper: cream,
      homes: [
        ['w170445999', 'L', { paint: '#633130', garden: 'beds', porch: 'canopy', paving: 'block' }],
        ['w430040770', 'R', { paint: '#444a52', garden: 'open', porch: 'glazed', porchBase: buff }],
      ],
    },
    {
      ...west,
      type: 'postWarSemi',
      eaves: 5.6,
      ridge: 7.5,
      depth: 8.25,
      wall: cream,
      cover: warm,
      homes: [
        ['w170446014', 'L', { paint: '#475956', garden: 'picket', drive: 'none', paving: 'flags' }],
        ['w430040755', 'R', { paint: '#344353', garden: 'hedge', porch: 'gable' }],
      ],
    },
    {
      ...west,
      type: 'postWarSemi',
      eaves: 5.47,
      ridge: 7.2,
      depth: 8.77,
      homes: [
        ['w170446009', 'L', { paint: '#633f35', garden: 'open', paving: 'concrete', porch: 'lean' }],
        ['w430040736', 'R', { paint: '#4a4b46', garden: 'wall', gardenWall: russet, paving: 'block' }],
      ],
    },
    {
      ...west,
      type: 'postWarSemi',
      edge: 1,
      eaves: 5.92,
      ridge: 7.5,
      depth: 8.4,
      homes: [
        [
          'w170446007',
          'L',
          { paint: '#395353', porch: 'glazed', paving: 'block', garden: 'open', screen: false },
        ],
        ['w430040710', 'R', { paint: '#773c30', wall: cream, porch: 'canopy', garden: 'privet' }],
      ],
    },
    // Wider pair facing up the close. Leave open verges on the path bend.
    {
      ...close,
      type: 'lowSemi',
      edge: 1,
      eaves: 5.7,
      ridge: 7.1,
      depth: 7.1,
      plot: 5.75,
      drive: 'none',
      paving: 'flags',
      screen: false,
      garden: 'open',
      homes: [
        ['w170446005', 'L', { paint: '#494c56', porch: 'canopy' }],
        ['w430040689', 'R', { paint: '#536a5f', panels: 'board:#e5ddc3' }],
      ],
    },
    // North-facing pair on the outer road, east of the mouth of Sterne Close.
    {
      ...close,
      type: 'postWarSemi',
      edge: 1,
      road: 'w1023388915',
      eaves: 5.9,
      ridge: 7.5,
      depth: 8.45,
      wall: cream,
      cover: warm,
      homes: [
        ['w170443955', 'L', { paint: '#415967', garden: 'hedge', porch: 'canopy' }],
        ['w430040909', 'R', { paint: '#663539', paving: 'concrete', garden: 'wall', gardenWall: buff }],
      ],
    },
  ],
} satisfies StreetStudy
