import type { BlockOptions } from '../homeBlocks'
import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coldhams Lane either side of the way into The Paddocks. December 2026
// OSM outlines, eaves and ridges rounded by attached run from EA's 2022
// regional composite (individual flight date unknown). No fit on w133058847
// and w133058865: borrow the adjoining half's roof. The Council's planning
// report of 4 November 2020 describes brick, render and two-storey dwellings
// near no.523, further along the lane. Fronts, door sides, garden treatments, roof ends
// and openings are estimates. The shorter side street is not a through road.
// https://democracy.cambridge.gov.uk/documents/g3836/Public%20reports%20pack%2004th-Nov-2020%2010.00%20Planning.pdf?T=10#page=151
const lane = {
  road: 'w36884360',
  flatBacks: true,
  wall: 'gault:#bda473',
  cover: 'plain:#6b4d3f',
  stackWall: 'gault:#aa936a',
  gutter: '#3d3934',
  frame: '#eeeae1',
  drive: 'front',
  paving: 'gravel',
  garden: 'open',
} satisfies HomeChange

// Two narrow houses either side of a jog in the party wall.
const stepped = {
  floors: 2,
  eaves: 6.1,
  ridge: 7.9,
  roof: 'gable',
  ridges: 'along',
  cover: 'plain:#66473c',
  wall: 'gault:#bda376',
  trim: '#e5dfcf',
  glazing: 'top',
  frame: '#e6e3d9',
  lintel: 'brick:#985d45',
  sill: '#e5dfcf',
  stacks: [[2.05, 4.94, 3]],
} satisfies BlockOptions

export default {
  homes: [
    // Eight narrow plots on the north side. Their common rear wall is
    // over nine metres behind the threshold, with the open ends hipped.
    {
      type: 'councilPlain',
      ...lane,
      edge: 3,
      eaves: 6.12,
      ridge: 8.15,
      depth: 9.14,
      glazing: 'top',
      doorStyle: 'fan',
      stack: 'far',
      pots: 3,
      lower: [[0.65, 2.03, 3]],
      upperWindows: [
        [0.19, 1, 2],
        [0.66, 1.73, 3],
      ],
      band: 'brick:#99624a',
      bandAt: [3.07],
      bandHigh: 0.13,
      bandOn: 'front',
      walls: {
        rear: {
          lower: [
            [0.27, 1.36, 2],
            [0.71, 1.58, 2],
          ],
          upper: [
            [0.22, 1.08, 2],
            [0.69, 1.64, 3],
          ],
        },
      },
      homes: [
        ['w133033444', 'L', { paint: '#f2e9d9', doorStyle: 'panel', garden: 'beds' }],
        ['w430376409', 'R', { paint: '#414d48', paving: 'block', porch: 'hood' }],
        ['w430376411', 'L', { paint: '#4e372d', wall: 'render:#e4dbca', paving: 'concrete' }],
        ['w430376412', 'R', { paint: '#894936', drive: 'none', paving: 'flags', garden: 'hedge' }],
        ['w430376414', 'L', { paint: '#553726', garden: 'beds', glazing: 'plain' }],
        ['w430376415', 'R', { paint: '#2c454e', paving: 'block', porch: 'hood' }],
        ['w430376419', 'L', { paint: '#e7dfcf', wall: 'painted:#dfcfb6', drive: 'none', paving: 'flags' }],
        ['w430376420', 'R', { paint: '#574238', paving: 'gravel', porch: 'gable' }],
      ],
    },
    // Wide detached neighbour just before the turn.
    {
      type: 'detached',
      ...lane,
      edge: 3,
      eaves: 5.5,
      ridge: 7.6,
      depth: 8.49,
      wall: 'brick:#9e715b',
      upper: 'render:#e5decd',
      stack: 'both',
      stackIn: 2.6,
      pots: 3,
      bay: false,
      lower: [
        [0.19, 2.84, 4],
        [0.82, 2.5, 3],
      ],
      upperWindows: [
        [0.19, 2.13, 3],
        [0.5, 1.23, 2],
        [0.82, 1.93, 3],
      ],
      screen: false,
      porch: 'arch',
      paint: '#355143',
      homes: [['w133033446', 'C']],
    },
    // Perpendicular to the lane. Fronts look across the open corner
    // towards the southern end of The Paddocks.
    {
      type: 'buffHouse',
      edge: 0,
      depth: 8.54,
      eaves: 5.8,
      ridge: 7.6,
      roof: 'hip',
      wall: 'gault:#c8a879',
      flatBacks: true,
      drive: 'none',
      garden: 'open',
      plot: 5.1,
      paving: 'flags',
      frame: '#f1ece3',
      porch: 'hood',
      homes: [
        [
          'w133035253',
          'RLL',
          { each: { 0: { paint: '#363d45' }, 1: { paint: '#843728' }, 2: { paint: '#305244' } } },
        ],
      ],
    },
    {
      type: 'infill',
      edge: 0,
      depth: 8.12,
      eaves: 6.1,
      ridge: 7.6,
      cover: 'concrete:#624f43',
      flatBacks: true,
      plot: 3.2,
      drive: 'none',
      wall: 'gault:#b99d73',
      doorStyle: 'panel',
      glazing: 'top',
      homes: [
        ['w133035259', 'R', { paint: '#394645' }],
        ['w430376514', 'L', { paint: '#e2ded6' }],
      ],
    },
    // South side. The two deep pairs stand on either side of the
    // residential spur into Coldhams Place.
    {
      type: 'councilPlain',
      ...lane,
      edge: 1,
      eaves: 5.8,
      ridge: 7.6,
      cover: 'plain:#695147',
      glazing: 'top',
      homes: [
        [
          'w856816086',
          'R',
          { paint: '#5d3930', depth: 10.7, rear: [3.6, 5.3, 'lean'], wall: 'render:#e1d4c1', porch: 'hood' },
        ],
        [
          'w133058838',
          'C',
          {
            depth: 10.25,
            paint: '#433328',
            ridge: 7.9,
            porch: 'gable',
            glazing: 'plain',
            lower: [
              [0.2, 1.75, 3],
              [0.8, 1.75, 3],
            ],
            upperWindows: [
              [0.2, 1.56, 3],
              [0.5, 0.89, 1],
              [0.8, 1.56, 3],
            ],
          },
        ],
      ],
    },
    {
      type: 'postWarSemi',
      ...lane,
      edge: 1,
      depth: 9.25,
      eaves: 6.3,
      ridge: 7.7,
      lower: [[0.68, 1.6, 2]],
      upperWindows: [
        [0.22, 0.8, 1],
        [0.69, 1.45, 2],
      ],
      porch: 'hood',
      screen: false,
      drive: 'none',
      paving: 'flags',
      roof: 'gable',
      homes: [
        ['w133058865', 'L', { paint: '#59473c', rear: [2.8, 3.25, 'lean'] }],
        ['w1020327575', 'R', { paint: '#3a5157', rear: [3.13, 4.18, 'cross'] }],
      ],
    },
    {
      type: 'detached',
      ...lane,
      edge: 1,
      depth: 8.08,
      eaves: 5.8,
      ridge: 7.8,
      wall: 'render:#e1d9c9',
      bay: false,
      paint: '#7b3e31',
      screen: false,
      lower: [
        [0.19, 1.96, 3],
        [0.81, 1.96, 3],
      ],
      upperWindows: [
        [0.19, 1.77, 3],
        [0.5, 0.82, 1],
        [0.81, 1.77, 3],
      ],
      homes: [['w133058855', 'C']],
    },
    {
      type: 'councilPlain',
      ...lane,
      edge: 1,
      depth: 7.1,
      eaves: 5.56,
      ridge: 7.75,
      glazing: 'top',
      lower: [[0.65, 2.11, 3]],
      upperWindows: [
        [0.23, 1.22, 2],
        [0.71, 1.92, 3],
      ],
      homes: [
        ['w133058866', 'R', { paint: '#334946', garden: 'beds' }],
        ['w430376459', 'L', { paint: '#613b36', porch: 'hood', paving: 'block' }],
      ],
    },
    {
      type: 'councilPlain',
      ...lane,
      edge: 1,
      depth: 7.68,
      eaves: 5.85,
      ridge: 7.85,
      wall: 'brick:#a77358',
      upper: 'dash:#d8cdb6',
      glazing: 'top',
      lower: [[0.65, 2.4, 3]],
      upperWindows: [
        [0.24, 1.4, 2],
        [0.69, 2.22, 3],
      ],
      homes: [
        ['w133058859', 'L', { paint: '#51423d', paving: 'block', garden: 'hedge' }],
        ['w430376462', 'R', { paint: '#35495d', drive: 'none', paving: 'flags', garden: 'beds' }],
      ],
    },
  ],
  blocks: [
    [
      'w133058847',
      'store',
      {
        ...stepped,
        front: 3,
        door: '#55534c',
        walls: { 2: ['s'], 3: ['nw', 'dw'], 4: ['.s.w'], 5: ['ww'] },
        paths: [
          [
            [1, 0],
            [1, -10.12],
          ],
        ],
      },
    ],
    [
      'w430376438',
      'store',
      {
        ...stepped,
        front: 1,
        door: '#344b59',
        walls: { 0: ['.s.w'], 1: ['wn', 'wd'], 2: ['s'], 5: ['Ww'] },
        paths: [
          [
            [3.08, 0],
            [3.08, -10.16],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
