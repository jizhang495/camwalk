import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Brampton Road, grouped at its northern service lane. Face the residential
// road over both sets of gardens. Party walls and depths follow OSM, with
// a continuous roof at the local EA 1 m eaves and ridge for each terrace.
// City planning committee, 7 Aug 2019, pp 181–182, 187 and 189, records the
// two northern pairs, painted render, bay projections and the corner hedge.
// https://democracy.cambridge.gov.uk/documents/g3632/Public%20reports%20pack%2007th-Aug-2019%2010.00%20Planning.pdf?T=10#page=181
// Local bay proportions and rear access also informed by https://www.onthemarket.com/details/17597892/
// Door handing, loft changes, rear windows, shades and most boundaries are estimates.

const redBrick = 'brick:#975f4c'
const buffBrick = 'gault:#bda476'
const cream = 'render:#e8ddc2'
const warmWhite = 'render:#eeeade'
const white = 'render:#f0f0e9'
const soot = '#373a38'
// Garden walls stand behind a road of 8 m and a narrow footway, see w307506876.
const brampton = { road: 'w307506876', footway: 5.7 }

const landing: WallPlan = { lower: [[0.68, 0.76, 1]], upper: [[0.52, 0.86, 1]] }
const endWindows: WallPlan = {
  lower: [[0.34, 1.22, 2]],
  upper: [
    [0.28, 0.84, 1],
    [0.67, 0.96, 2],
  ],
}
const rearDoorLeft: WallPlan = {
  door: 0.23,
  lower: [[0.68, 1.6, 3]],
  upper: [
    [0.24, 0.96, 2],
    [0.7, 1.42, 2],
  ],
}
const rearDoorRight: WallPlan = {
  door: 0.77,
  lower: [[0.32, 1.6, 3]],
  upper: [
    [0.76, 0.96, 2],
    [0.3, 1.42, 2],
  ],
}

export default {
  homes: [
    // West side, north end. The first garden fans out at the bend.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 0,
      depth: 7.5,
      eaves: 5.75,
      ridge: 7.8,
      wall: 'brick:#935a46',
      upper: warmWhite,
      split: 2.7,
      sides: buffBrick,
      bay: { wide: 2.16, out: 0.53, apron: cream },
      cover: 'plain:#705247',
      gutter: soot,
      stackWall: redBrick,
      garden: 'hedge',
      paving: 'flags',
      drive: 'none',
      homes: [
        [
          'w132045674',
          'R',
          {
            paint: '#2d5048',
            doorStyle: 'stained',
            garden: 'privet',
            walls: { right: endWindows, rear: rearDoorLeft },
          },
        ],
        [
          'w430755366',
          'L',
          { paint: '#314650', drive: 'front', paving: 'block', garden: 'open', upper: white, loft: ['light'] },
        ],
        [
          'w430755405',
          'R',
          { paint: '#763a30', garden: 'wall', gardenWall: redBrick, walls: { rear: rearDoorLeft } },
        ],
        ['w430755447', 'L', { paint: '#3e4a54', doorStyle: 'panel', glazing: 'plain', frame: '#dfddd6' }],
        ['w430755175', 'R', { paint: '#868e77', garden: 'picket', upper: 'dash:#cdc3ab', paving: 'gravel' }],
        [
          'w430755223',
          'L',
          { paint: '#3a3936', drive: 'front', paving: 'gravel', garden: 'beds', porch: 'hood' },
        ],
        [
          'w430755259',
          'R',
          {
            paint: '#855142',
            wall: cream,
            bay: { base: cream },
            doorStyle: 'fan',
            walls: { rear: rearDoorLeft },
          },
        ],
        [
          'w430755275',
          'L',
          {
            paint: '#344f5c',
            garden: 'wall',
            doorStyle: 'stained',
            walls: { left: landing, rear: rearDoorRight },
          },
        ],
      ],
    },
    // West side, second run. Slightly higher eaves, with painted aprons between the lights.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 0,
      depth: 7.55,
      eaves: 5.9,
      ridge: 7.8,
      wall: 'render:#e3dfce',
      sides: 'gault:#b8a27b',
      bay: { wide: 2.12, out: 0.55, base: redBrick, apron: warmWhite },
      cover: 'plain:#63483d',
      pipe: soot,
      garden: 'wall',
      gardenWall: redBrick,
      drive: 'none',
      homes: [
        [
          'w132045671',
          'R',
          {
            paint: '#43504b',
            drive: 'front',
            paving: 'block',
            garden: 'open',
            walls: { right: landing, rear: rearDoorLeft },
          },
        ],
        ['w430755301', 'L', { paint: '#79473a', garden: 'picket', wall: white, paving: 'flags' }],
        [
          'w430755323',
          'R',
          { paint: '#29404e', glazing: 'mixed', doorStyle: 'stained', loft: ['lights'], garden: 'privet' },
        ],
        [
          'w430755337',
          'L',
          {
            paint: '#535d4c',
            wall: cream,
            bay: { base: cream },
            paving: 'gravel',
            walls: { rear: rearDoorRight },
          },
        ],
        [
          'w430755339',
          'R',
          {
            paint: '#262a30',
            drive: 'front',
            paving: 'concrete',
            garden: 'open',
            doorStyle: 'panel',
            glazing: 'plain',
          },
        ],
        [
          'w430755341',
          'L',
          { paint: '#913f34', wall: 'dash:#cbc2ad', garden: 'hedge', bay: { apron: 'tile:#884a36' } },
        ],
        ['w430755347', 'R', { paint: '#505a65', doorStyle: 'fan', garden: 'hedge', loft: ['light'] }],
        [
          'w430755350',
          'L',
          {
            paint: '#e7e4da',
            drive: 'front',
            paving: 'gravel',
            walls: { left: endWindows, rear: rearDoorRight },
            garden: 'fence',
          },
        ],
      ],
    },
    // West side, deeper eight. Low tiled caps over the ground-floor bays.
    {
      type: 'hoodedRow',
      ...brampton,
      edge: 0,
      depth: 8,
      eaves: 5.55,
      ridge: 7.65,
      upper: 'render:#e4ddc9',
      sides: buffBrick,
      bay: { wide: 2.15, out: 0.55 },
      cover: 'plain:#735043',
      gutter: soot,
      porch: 'recess',
      garden: 'wall',
      gardenWall: redBrick,
      paving: 'flags',
      homes: [
        [
          'w132045668',
          'R',
          { paint: '#233d3e', garden: 'hedge', walls: { right: endWindows, rear: rearDoorLeft } },
        ],
        ['w430755356', 'L', { paint: '#6d302c', doorStyle: 'fan', glazing: 'bars' }],
        [
          'w430755361',
          'R',
          { paint: '#34475a', drive: 'front', paving: 'block', garden: 'open', upper: white },
        ],
        [
          'w430755372',
          'L',
          {
            paint: '#7d8268',
            upper: 'dash:#c6b594',
            garden: 'privet',
            bay: { base: cream },
            walls: { rear: rearDoorRight },
          },
        ],
        ['w430755376', 'R', { paint: '#873929', wall: 'brick:#a86950', doorStyle: 'panel', garden: 'rail' }],
        [
          'w430755379',
          'L',
          {
            paint: '#4d4c46',
            drive: 'front',
            paving: 'gravel',
            loft: ['light'],
            garden: 'open',
            frame: '#c8c9bd',
          },
        ],
        [
          'w430755382',
          'R',
          { paint: '#2a3e56', doorStyle: 'stained', wall: cream, upper: cream, garden: 'picket' },
        ],
        [
          'w430755385',
          'L',
          { paint: '#354e40', garden: 'hedge', walls: { left: landing, rear: rearDoorRight } },
        ],
      ],
    },
    // The terrace continues to the south. Keep that end square.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 0,
      depth: 7.4,
      eaves: 5.95,
      ridge: 7.9,
      roof: ['gable', 'hip'],
      wall: redBrick,
      upper: cream,
      split: 2.72,
      bay: { wide: 2.08, out: 0.52 },
      sides: buffBrick,
      garden: 'wall',
      cover: 'plain:#644b40',
      homes: [
        [
          'w132045653',
          'R',
          {
            paint: '#65634d',
            doorStyle: 'panel',
            garden: 'privet',
            walls: { right: landing, rear: rearDoorLeft },
          },
        ],
        [
          'w430755391',
          'L',
          {
            paint: '#23394e',
            drive: 'front',
            paving: 'block',
            garden: 'open',
            glazing: 'plain',
            loft: ['light'],
          },
        ],
        ['w430755394', 'R', { paint: '#84483e', upper: white, paving: 'flags', garden: 'picket' }],
      ],
    },
    // Opposite, by the triangular plot. Model the two mapped shells only. The corner extension and balcony are uncertain.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 2,
      depth: 8.35,
      eaves: 6,
      ridge: 7.6,
      bay: { wide: 2.25, out: 0.58 },
      wall: warmWhite,
      sides: buffBrick,
      cover: 'concrete:#625b56',
      garden: 'hedge',
      gutter: soot,
      drive: 'none',
      homes: [
        [
          'w132045679',
          'L',
          {
            paint: '#475355',
            glazing: 'plain',
            porch: 'hood',
            walls: { left: endWindows, rear: rearDoorRight },
            paving: 'flags',
            frame: '#545b5c',
          },
        ],
        [
          'w430376416',
          'R',
          {
            paint: '#793829',
            wall: cream,
            doorStyle: 'fan',
            garden: 'wall',
            gardenWall: redBrick,
            walls: { rear: rearDoorLeft },
          },
        ],
      ],
    },
    // Second pair. White paint around the northern return and a darker brick base next door.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 2,
      depth: 7.15,
      eaves: 5.95,
      ridge: 7.6,
      bay: { wide: 2.25, out: 0.58 },
      cover: 'plain:#675043',
      gutter: soot,
      garden: 'wall',
      gardenWall: redBrick,
      homes: [
        [
          'w132045654',
          'L',
          {
            paint: '#30454d',
            wall: white,
            sides: white,
            quoins: false,
            walls: { left: landing, rear: rearDoorRight },
          },
        ],
        [
          'w430376444',
          'R',
          {
            paint: '#314a38',
            wall: redBrick,
            upper: cream,
            split: 2.7,
            garden: 'privet',
            paving: 'flags',
            doorStyle: 'stained',
          },
        ],
      ],
    },
    // East side. The backs of these eight taper towards the southern end.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 2,
      depth: 7.7,
      eaves: 6.05,
      ridge: 7.7,
      wall: redBrick,
      upper: 'render:#e3ddcf',
      split: 2.75,
      sides: buffBrick,
      bay: { wide: 2.18, out: 0.56, apron: warmWhite },
      cover: 'plain:#675049',
      garden: 'hedge',
      gutter: soot,
      stackBand: redBrick,
      homes: [
        [
          'w132045670',
          'L',
          {
            paint: '#28494a',
            walls: { left: landing, rear: rearDoorRight },
            garden: 'picket',
            paving: 'flags',
          },
        ],
        [
          'w430755355',
          'R',
          { paint: '#80372e', doorStyle: 'fan', garden: 'wall', gardenWall: redBrick, loft: ['light'] },
        ],
        [
          'w430755359',
          'L',
          {
            paint: '#343b43',
            drive: 'front',
            paving: 'block',
            frame: '#545553',
            glazing: 'plain',
            garden: 'open',
          },
        ],
        [
          'w430755364',
          'R',
          { paint: '#4c5a61', upper: 'dash:#c6b696', walls: { rear: rearDoorLeft }, doorStyle: 'panel' },
        ],
        [
          'w430755375',
          'L',
          { paint: '#772e30', wall: cream, upper: cream, garden: 'privet', bay: { apron: cream } },
        ],
        [
          'w430755378',
          'R',
          { paint: '#294b5a', drive: 'front', paving: 'concrete', garden: 'beds', loft: ['lights'] },
        ],
        [
          'w430755381',
          'L',
          { paint: '#37433a', doorStyle: 'stained', garden: 'wall', gardenWall: buffBrick, glazing: 'bars' },
        ],
        [
          'w430755384',
          'R',
          { paint: '#7a5948', upper: white, garden: 'fence', walls: { right: endWindows, rear: rearDoorLeft } },
        ],
      ],
    },
    // East side beside the next break. The southern continuation is outside this study.
    {
      type: 'renderedRow',
      ...brampton,
      edge: 2,
      depth: 7.65,
      eaves: 5.95,
      ridge: 7.65,
      roof: ['hip', 'gable'],
      wall: 'render:#e1dccb',
      sides: buffBrick,
      bay: { wide: 2.18, out: 0.55, base: redBrick },
      cover: 'plain:#62493f',
      garden: 'wall',
      gardenWall: redBrick,
      drive: 'none',
      pipe: soot,
      homes: [
        [
          'w132045663',
          'L',
          { paint: '#693831', garden: 'hedge', walls: { left: endWindows, rear: rearDoorRight } },
        ],
        [
          'w430755390',
          'R',
          { paint: '#2b454e', glazing: 'plain', bay: { apron: 'tile:#995743' }, paving: 'gravel' },
        ],
        [
          'w430755393',
          'L',
          {
            paint: '#48543e',
            drive: 'front',
            paving: 'block',
            wall: white,
            garden: 'open',
            doorStyle: 'panel',
          },
        ],
        [
          'w430755395',
          'R',
          { paint: '#998665', paving: 'flags', doorStyle: 'half', walls: { rear: rearDoorLeft } },
        ],
        ['w430755397', 'L', { paint: '#323c4b', doorStyle: 'stained', garden: 'privet', glazing: 'bars' }],
        ['w430755402', 'R', { paint: '#7b3836', wall: cream, garden: 'picket', loft: ['light'] }],
      ],
    },
  ],
} satisfies StreetStudy
