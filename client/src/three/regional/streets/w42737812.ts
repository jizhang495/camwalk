import type { StreetStudy } from '../streetStudies'

// Chesterton Road, either side of the cycleway towards the Crescent.
// OSM footprints and EA 1 m composite, flight date unknown. Follow
// the buff brick, red dressings, sash windows and stone bays described
// in the De Freville Conservation Area Appraisal (2020), pp.17–18
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// The survey suggests large villas with several phases of extensions.
// Door positions, gardens, rear heights, subdivision of the wider fronts
// and the colour of individual bays are estimates. Leave names off.
const buff = 'gault:#c3ad82'
const red = 'brick:#955744'
const lime = 'render:#e3dece'
export default {
  homes: [
    // Northern edge. The first house has a sharp taper and is well
    // forward of the rest. Leave its frontage clear of the cycleway.
    {
      type: 'flatFront',
      edge: 5,
      eaves: 5.6,
      ridge: 8.5,
      depth: 5,
      wall: buff,
      lintel: red,
      band: red,
      doorStyle: 'fan',
      porch: 'round',
      garden: 'none',
      rear: [5.2, 7.3, 'cross'],
      side: 3,
      flatBacks: true,
      thrift: true,
      homes: [['w166369134', 'L', { paint: '#38564e' }]],
    },
    {
      type: 'stoneBayVilla',
      edge: 0,
      eaves: 6.4,
      ridge: 8.6,
      depth: 10.2,
      footway: 9.45,
      wall: buff,
      band: red,
      stack: 'both',
      pots: 4,
      stackWall: buff,
      rear: [
        [7.9, [5.6, 7.1, 'gable']],
        [3.2, 2.8],
      ],
      bay: { twin: true, at: 0.78, wide: 2.84, lights: 2 },
      upperWindows: [[0.5, 1.12, 1]],
      garden: 'privet',
      piers: 'cap',
      homes: [['w166369142', 'C', { paint: '#4a342b' }]],
    },
    {
      type: 'gabledVilla',
      edge: 0,
      eaves: 7.3,
      ridge: 9.9,
      depth: 11.7,
      footway: 9.6,
      wall: buff,
      band: red,
      stack: 'both',
      pots: 4,
      bay: { twin: true, at: 0.81, wide: 3.4, lights: 2 },
      lower: [
        [0.37, 1.05, 1],
        [0.63, 1.05, 1],
      ],
      upperWindows: [
        [0.37, 1.05, 1],
        [0.5, 1.05, 1],
        [0.63, 1.05, 1],
      ],
      heads: [2.9, 6.45],
      tall: [1.9, 1.8],
      garden: 'wall',
      drive: 'front',
      paving: 'gravel',
      sideLight: true,
      porch: 'hood',
      rear: [5.7, 7.3, 'gable'],
      homes: [['w166369107', 'C', { paint: '#364451' }]],
    },
    // The next two outlines are close pairs, their rear wings staggered
    // away from one another.
    {
      type: 'verandaVilla',
      edge: 0,
      eaves: 6.3,
      ridge: 8.7,
      depth: 10.5,
      footway: 9.6,
      wall: red,
      quoins: false,
      lintel: lime,
      gardenWall: red,
      upperWindows: [
        [0.2, 1, 1],
        [0.68, 1.98, 2],
      ],
      bay: { at: 0.68, wide: 3.2, lights: 2 },
      garden: 'hedge',
      rear: [
        [2.9, [5.7, 6.8, 'cross']],
        [4.8, 2.85],
      ],
      homes: [
        [
          'w166369121',
          'RL',
          { each: { 0: { paint: '#743f33', loft: ['light'] }, 1: { paint: '#335041', garden: 'wall' } } },
        ],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 0,
      eaves: 6.6,
      ridge: 9,
      depth: 10.5,
      footway: 9.6,
      wall: buff,
      band: red,
      bay: { at: 0.68, wide: 3.1, shape: 'square', lights: 2 },
      upperWindows: [[0.22, 1.18, 1]],
      garden: 'wall',
      rear: [5.6, 7.1, 'gable'],
      homes: [
        ['w166369104', 'RL', { each: { 0: { paint: '#394653' }, 1: { paint: '#68332b', garden: 'beds' } } }],
      ],
    },
    // Southern edge, east of the service way. Preserve the stepped
    // outriggers behind the longer fronts.
    {
      type: 'battlementVilla',
      edge: 4,
      eaves: 6.9,
      ridge: 9.1,
      depth: 10.25,
      wall: buff,
      stack: 'both',
      pots: 4,
      piers: 'cap',
      garden: 'privet',
      bay: { at: 0.78, twin: true, wide: 2.95 },
      upperWindows: [
        [0.22, 1.94, 2],
        [0.5, 1.15, 1],
        [0.78, 1.94, 2],
      ],
      rear: [
        [4.5, [5.4, 6.6, 'cross']],
        [4.5, 2.75],
      ],
      homes: [['w166369128', 'C', { paint: '#374134' }]],
    },
    {
      type: 'gabledVilla',
      edge: 4,
      eaves: 7.1,
      ridge: 10.3,
      depth: 10.6,
      rear: [
        [4.1, [5.8, 7.5, 'cross']],
        [4.7, 2.9],
      ],
      heads: [2.93, 6.34],
      tall: [1.85, 1.74],
      bay: { shape: 'square', wide: 3.28, at: 0.68, lights: 2 },
      upperWindows: [[0.2, 1.2, 1]],
      wall: buff,
      band: red,
      gardenWall: red,
      piers: 'cap',
      garden: 'wall',
      homes: [
        ['w166369136', 'RL', { each: { 0: { paint: '#354b54' }, 1: { paint: '#564437', garden: 'privet' } } }],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 2,
      eaves: 7.6,
      ridge: 10,
      depth: 9,
      heads: [3, 6.75],
      tall: [1.96, 1.87],
      wall: red,
      band: buff,
      stackWall: red,
      stack: 'both',
      pots: 3,
      bay: { at: 0.78, twin: true, wide: 2.54 },
      upperWindows: [[0.5, 1.02, 1]],
      garden: 'wall',
      piers: 'ball',
      homes: [['w166369110', 'C', { paint: '#273c44' }]],
    },
    // East of St Regis the two narrow projecting fronts bring a second
    // storey forward of their side wings. Retain the high two-storey wall
    // in the map, with roof lights rather than a full third storey.
    {
      type: 'stoneBayVilla',
      eaves: 8.3,
      ridge: 10.1,
      depth: 10.7,
      wall: buff,
      band: red,
      bandAt: [3.58, 4.36, 7.32],
      heads: [3.22, 7.12],
      tall: [2.02, 1.95],
      stack: 'far',
      bay: { shape: 'square', at: 0.68, wide: 2.62, lights: 2 },
      upperWindows: [[0.19, 0.94, 1]],
      garden: 'privet',
      side: [7.6, 8.9, 'gable'],
      loft: ['light'],
      homes: [
        [
          'w184012567',
          'L',
          {
            edge: 5,
            paint: '#34444f',
            rear: [
              [3.1, [6.2, 7.5, 'cross']],
              [6, 3.1],
            ],
          },
        ],
        ['w184012564', 'R', { edge: 2, paint: '#623631', rear: [6.2, 7.5, 'cross'], garden: 'wall' }],
      ],
    },
  ],
} satisfies StreetStudy
