import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// South side of Fanshawe Road along its separately mapped footway.
// East Area Committee, 20 January 2005, §1.1 at No. 5, public housing,
// pitched tiles, front garden parking. Appeal APP/Q0505/D/25/3359828
// §§3, 5, 8 describes the pairs, gaps, verges, brick boundaries and
// hedges towards Sterne Close.
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20050120/Agenda/Item%207.2%20-%205%20Fanshawe%20Road%20Cambridge%20Cambridgeshire%20CB1%203QX.pdf
// https://acp.planninginspectorate.gov.uk/ViewDocument.aspx?fileid=62563445
// The city's 26 September 2019 stock report p.47 lists Easiform houses
// on this road. As opposite, use roughcast alongside smoother render.
// https://democracy.cambridge.gov.uk/documents/g3615/Public%20reports%20pack%2026th-Sep-2019%2017.30%20Housing%20Scrutiny%20Committee.pdf?T=10#page=47
// Preserve the setbacks and unequal front lengths on the map of
// 16 December 2026. No accepted EA heights here. Compare the 2022 EA
// 1 m composite fits opposite and inside Bancroft Close. Finishes,
// lean-tos, windows, doors, stacks and planting are estimates.
const red = 'brick:#9c614b'
const cream = 'render:#e2d9c5'
const south = {
  edge: 1,
  footway: 1.15,
  crossing: 0.71,
  wall: 'dash:#cdc1ab',
  plinth: 'render:#8d8579',
  cover: 'plain:#635046',
  gutter: '#42413f',
  stack: 'far',
  pots: 4,
  stackWall: red,
  porch: 'hood',
  garden: 'hedge',
  gardenWall: red,
  drive: 'front',
  paving: 'gravel',
  screen: true,
  divider: 'hedge',
  flatBacks: true,
} satisfies HomeChange
const wide = {
  ...south,
  lower: [[0.66, 2.43, 3]],
  upperWindows: [
    [0.21, 1.24, 2],
    [0.67, 2.06, 3],
  ],
  glazing: 'top',
  drive: 'side',
  roof: 'hip',
} satisfies HomeChange
const east = {
  ...south,
  lower: [[0.65, 2.04, 3]],
  upperWindows: [
    [0.21, 1.02, 2],
    [0.65, 1.78, 3],
  ],
  cover: 'plain:#695149',
  garden: 'wall',
  paving: 'block',
} satisfies HomeChange
const corner = {
  lower: [
    [0.24, 1.31, 2],
    [0.67, 1.49, 2],
  ],
  upper: [
    [0.24, 1.24, 2],
    [0.68, 1.32, 2],
  ],
} satisfies NonNullable<HomeChange['walls']>['left']

export default {
  homes: [
    // The returns step back different distances from the central hip.
    // Split at the eastern step so the two doors and their paths start
    // on the actual wall lines. The internal division is uncertain.
    {
      ...south,
      type: 'wingPair',
      edge: [3, 7],
      depth: 6.18,
      eaves: 5.46,
      ridge: 7.7,
      front: [5.25, 6.91, 'hip'],
      rear: [2.46, 3.18, 'lean'],
      door: 1.3,
      upper: 'dash:#ddcdb4',
      quoins: false,
      flank: 'hedge',
      drive: 'front',
      homes: [
        [
          'w170448741',
          'LR',
          {
            at: [6.01],
            each: {
              0: {
                paint: '#394950',
                paving: 'block',
                garden: 'wall',
                lower: [[0.67, 1.93, 3]],
                upperWindows: [
                  [0.21, 1.05, 2],
                  [0.67, 1.87, 3],
                ],
              },
              1: {
                paint: '#763c34',
                porch: 'lean',
                walls: { right: corner },
                lower: [[0.3, 1.74, 3]],
                upperWindows: [
                  [0.11, 1.08, 2],
                  [0.3, 1.62, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    // Long plots opposite the western half of the recreation ground.
    {
      ...wide,
      type: 'councilPlain',
      depth: 7.32,
      eaves: 5.24,
      ridge: 7.72,
      homes: [
        ['w430040925', 'R', { paint: '#3c534d', garden: 'privet', paving: 'flags' }],
        ['w170448788', 'L', { paint: '#7e3b32', drive: 'front', wall: cream, porch: 'glazed' }],
      ],
    },
    {
      ...wide,
      type: 'postWarSemi',
      depth: 7.35,
      eaves: 5.41,
      ridge: 7.52,
      porch: 'canopy',
      upper: 'dash:#dacdb7',
      split: 2.75,
      cover: 'concrete:#66534a',
      homes: [
        ['w430040904', 'R', { paint: '#6c3730', drive: 'none', garden: 'fence' }],
        ['w170448792', 'L', { paint: '#424c58', paving: 'block', garden: 'wall' }],
      ],
    },
    {
      ...wide,
      type: 'postWarSemi',
      depth: 7.21,
      eaves: 5.43,
      ridge: 7.46,
      wall: 'brick:#ad795b',
      lower: [[0.65, 2.53, 4]],
      upperWindows: [
        [0.21, 1.34, 2],
        [0.65, 2.24, 3],
      ],
      homes: [
        ['w430040886', 'R', { paint: '#e1dbc9', porch: 'lean', garden: 'hedge', paving: 'concrete' }],
        [
          'w170448772',
          'L',
          { paint: '#344e55', upper: cream, drive: 'front', paving: 'flags', garden: 'beds' },
        ],
      ],
    },
    {
      ...wide,
      type: 'councilPlain',
      depth: 7.17,
      eaves: 5.25,
      ridge: 7.6,
      cover: 'plain:#64493e',
      homes: [
        ['w430040862', 'R', { paint: '#4a403d', wall: cream, garden: 'wall', paving: 'block' }],
        ['w170448745', 'L', { paint: '#31475a', drive: 'none', porch: 'glazed' }],
      ],
    },
    {
      ...wide,
      type: 'postWarSemi',
      depth: 6.96,
      eaves: 5.49,
      ridge: 7.42,
      wall: red,
      drive: 'front',
      homes: [
        ['w430040832', 'R', { paint: '#723737', garden: 'open', paving: 'concrete', porch: 'canopy' }],
        ['w170448756', 'L', { paint: '#374f43', upper: 'dash:#ded0b6', garden: 'picket', drive: 'none' }],
      ],
    },
    // Flanking Bancroft Close, each pair ends in a deeper transverse
    // roof. Windows in the long end walls face the greens in the close.
    {
      ...east,
      type: 'councilPlain',
      depth: 6.24,
      eaves: 5.12,
      ridge: 7.43,
      stack: 'middle',
      homes: [['w430040816', 'R', { paint: '#464b4a', garden: 'open', wall: cream }]],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 9.05,
      eaves: 5.23,
      ridge: 7.51,
      ridges: 'across',
      flank: 'hedge',
      drive: 'none',
      garden: 'privet',
      walls: { left: corner },
      homes: [['w170448774', 'L', { paint: '#803d35', porch: 'lean' }]],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 9.35,
      eaves: 5.24,
      ridge: 7.57,
      ridges: 'across',
      flank: 'wall',
      drive: 'none',
      garden: 'hedge',
      walls: { right: corner },
      homes: [['w170446902', 'R', { paint: '#334955' }]],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 6.08,
      eaves: 5.09,
      ridge: 7.45,
      stack: 'middle',
      homes: [['w430040784', 'L', { paint: '#72433a', porch: 'glazed', paving: 'gravel', upper: cream }]],
    },
    // Three deep pairs between the two closes.
    {
      ...east,
      type: 'postWarSemi',
      depth: 9.1,
      eaves: 5.48,
      ridge: 7.73,
      roof: 'hip',
      wall: 'brick:#ac7a59',
      cover: 'concrete:#604e45',
      homes: [
        ['w430040772', 'R', { paint: '#414944', garden: 'beds', paving: 'concrete' }],
        ['w170446895', 'L', { paint: '#6d3a36', garden: 'privet', porch: 'canopy', drive: 'none' }],
      ],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 8.55,
      eaves: 5.13,
      ridge: 7.6,
      wall: red,
      homes: [
        ['w430040742', 'R', { paint: '#354b58', upper: cream, garden: 'wall', paving: 'flags' }],
        ['w170446901', 'L', { paint: '#e1dccc', garden: 'hedge', paving: 'gravel', porch: 'lean' }],
      ],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 8.64,
      eaves: 5.14,
      ridge: 7.69,
      cover: 'plain:#6a4b41',
      homes: [
        ['w430040697', 'R', { paint: '#854538', garden: 'picket', drive: 'none' }],
        ['w170446907', 'L', { paint: '#32534a', porch: 'glazed', garden: 'wall', wall: cream }],
      ],
    },
    // The same change of roof at the entrance to Sterne Close, with a
    // shallower wing to the east. Keep the gaps at the corner footways.
    {
      ...east,
      type: 'councilPlain',
      depth: 6.8,
      eaves: 5.04,
      ridge: 7.6,
      homes: [['w430040629', 'R', { paint: '#454139', paving: 'gravel', garden: 'hedge', wall: cream }]],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 9.31,
      eaves: 5.25,
      ridge: 7.61,
      ridges: 'across',
      flank: 'hedge',
      drive: 'none',
      walls: { left: corner },
      homes: [['w170446906', 'L', { paint: '#354259', garden: 'privet' }]],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 9.11,
      eaves: 5.28,
      ridge: 7.64,
      ridges: 'across',
      flank: 'hedge',
      drive: 'none',
      walls: { right: corner },
      homes: [['w170443938', 'R', { paint: '#6f3432', garden: 'hedge', upper: 'dash:#ded3be' }]],
    },
    {
      ...east,
      type: 'councilPlain',
      depth: 5.46,
      eaves: 5.02,
      ridge: 7.22,
      stack: 'middle',
      homes: [['w430040983', 'L', { paint: '#384741', porch: 'lean', garden: 'open', paving: 'concrete' }]],
    },
  ],
} satisfies StreetStudy
