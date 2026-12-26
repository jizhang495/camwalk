import type { StreetStudy } from '../streetStudies'

// Trinity Place, east of Clerk Maxwell Road. The three short arms run between
// different pairs. The 11 Dec 2019 EA survey predates all of these houses.
// OSM 16 Dec 2026 has the stepped garage walls and the angle of the house at
// the elbow. Match them to Hill's June 2022 plan and elevations, plots 15–35.
// https://www.hill.co.uk/sites/default/files/2022-06/TRINITY_GATE_FINAL%20BROCHURE%20WEB_RES.pdf
// The Council's 2023 lettings plan puts the flats on three levels. The two
// irregular outlines north of the first arm are interpreted together. The
// split of the wings, roof levels, bays and private drives are estimates.
// https://www.cambridge.gov.uk/media/xohnkahi/trinity-place-local-lettings-plan.pdf
// https://www.cambridge.gov.uk/media/i2jlx20e/city-homes-tro-amendment-1.pdf#page=10
// Finishes follow the brochure (grey/red brick, tile hanging, red clay roofs).
// The plot matches, door handing, dormer heights and rear windows are estimates.
const clay = 'plain:#984f3e'
const metal = '#424244'
const brick = 'brick:#a06650'
const house = {
  type: 'flushRow',
  wall: brick,
  cover: clay,
  crest: '#904937',
  frame: metal,
  trim: metal,
  paint: '#36393b',
  hood: '#48484a',
  porch: 'hood',
  doorStyle: 'tall',
  paving: 'block',
  garden: 'beds',
  drive: 'front',
} as const

const garage = { eaves: 2.65, garage: true, paint: metal, trim: metal } as const

export default {
  homes: [
    // Newton, at the far end of the north arm. Doors to the south.
    {
      ...house,
      edge: 3,
      depth: 8.4,
      eaves: 5.45,
      ridge: 8.1,
      lower: [[0.69, 1.72, 2]],
      upperWindows: [
        [0.22, 0.92, 1],
        [0.68, 1.63, 2],
      ],
      homes: [
        ['w1263456466', 'L'],
        ['w1263456467', 'R'],
      ],
    },
    // Wren, opposite, with deeper plans and handed paired entrances.
    {
      ...house,
      edge: 1,
      depth: 9.15,
      eaves: 5.65,
      ridge: 8.4,
      wall: 'brick:#995f4d',
      porch: 'recess',
      lower: [[0.66, 1.82, 2]],
      upperWindows: [
        [0.2, 1.05, 1],
        [0.61, 1.79, 2],
      ],
      homes: [
        ['w1262952745', 'L'],
        ['w1262952746', 'R'],
      ],
    },
    // Maxwell and Thackery turn the two corners of the spine road.
    {
      ...house,
      edge: 2,
      eaves: 5.65,
      ridge: 8.65,
      garden: 'paved',
      porch: 'recess',
      dormerWall: 'zinc:#555356',
      lower: [
        [0.42, 1.65, 2],
        [0.78, 2.05, 2],
      ],
      upperWindows: [
        [0.17, 1, 1],
        [0.44, 1.7, 2],
        [0.78, 2.05, 2],
      ],
      dormers: [
        [0.31, 1.36, 2],
        [0.69, 1.36, 2],
      ],
      homes: [
        ['w1262952744', 'L', { panels: 'zinc:#48494a', panelFrom: 1.7 }],
        ['w1262952749', 'R', { wall: 'brick:#945940', loft: ['light'], roofLights: [0.5] }],
      ],
    },
    // Nevile, west-facing pair. Keep the northern return plain beside the bend.
    {
      ...house,
      edge: 2,
      depth: 8.75,
      eaves: 5.55,
      ridge: 8.3,
      garden: 'open',
      drive: 'full',
      porch: 'recess',
      lower: [[0.68, 1.72, 2]],
      upperWindows: [
        [0.24, 1, 1],
        [0.7, 1.55, 2],
      ],
      homes: [
        ['w1262952750', 'L'],
        ['w1262952751', 'R'],
      ],
    },
    // A set-back garage is part of each mapped outline on both sides of
    // the short south-eastern spur. The far pair has two front dormers.
    {
      ...house,
      edge: 1,
      side: garage,
      eaves: 5.7,
      ridge: 8.8,
      dormers: [
        [0.25, 1.12, 2],
        [0.72, 1.12, 2],
      ],
      dormerWall: 'zinc:#55585a',
      homes: [
        ['w1262952748', 'L', { wall: 'brick:#9e6954' }],
        ['w1262952747', 'L', { porch: 'recess' }],
      ],
    },
    {
      ...house,
      side: garage,
      eaves: 5.65,
      ridge: 8.7,
      ridges: 'across',
      gableWindows: [[0.5, 1.04, 1, 7.45, 1.3]],
      porch: 'recess',
      homes: [
        ['w1262952756', 'R', { edge: 1, upper: 'tile:#ac6e56' }],
        ['w1127507680', 'L', { edge: 3, wall: 'brick:#965f4d' }],
      ],
    },
    // Byron, Milne and Rutherford. End the run at Clerk Maxwell Road.
    {
      ...house,
      edge: 1,
      depth: 9.5,
      ridges: 'each',
      eaves: 5.6,
      ridge: 8.45,
      garden: 'open',
      drive: 'full',
      homes: [
        ['w1262952757', 'R', { upper: 'tile:#ab6d59' }],
        ['w1127507678', 'L', { wall: 'brick:#98604b' }],
      ],
    },
    {
      ...house,
      edge: 1,
      ridges: 'each',
      porch: 'recess',
      garden: 'open',
      lower: [[0.65, 1.95, 2]],
      upperWindows: [
        [0.21, 0.82, 1],
        [0.64, 1.72, 2],
      ],
      homes: [
        ['w1127507681', 'L', { eaves: 5.5, ridge: 8.45 }],
        ['w1127507682', 'L', { eaves: 5.5, ridge: 8.45, wall: 'brick:#945945' }],
        ['w1127507683', 'L', { eaves: 5.7, ridge: 8.65, upper: 'tile:#a96350', garden: 'paved' }],
      ],
    },
    // Opposite the Nevile pair. The projecting gables face east. Garages
    // step back on the south for the north pair and vice versa.
    {
      ...house,
      ridges: 'each',
      side: garage,
      eaves: 5.95,
      ridge: 9.2,
      porch: 'recess',
      garden: 'paved',
      wall: 'brick:#925842',
      lower: [[0.65, 1.95, 2]],
      upperWindows: [
        [0.2, 0.85, 1],
        [0.63, 1.95, 2],
      ],
      homes: [
        ['w1262952752', 'L', { edge: 2, gableWindows: [[0.5, 1.35, 2, 7.92, 1.45]] }],
        ['w1262952753', 'L', { edge: 2, upper: 'tile:#995945' }],
        ['w1262952754', 'R', { edge: 0, upper: 'tile:#a36451' }],
        ['w1262952755', 'R', { edge: 0, gableWindows: [[0.5, 1.35, 2, 7.92, 1.45]] }],
      ],
    },
  ],
  blocks: [
    // The western return is the higher of the two ranges on the council plan.
    [
      'w1262952758',
      'cityFlats',
      {
        front: 11,
        floors: 3,
        eaves: 8.6,
        ridge: 8.6,
        parapet: 0.28,
        wall: 'brick:#a36b52',
        upper: 'brick:#a58c77',
        frame: metal,
        walls: {
          1: ['Wnw', 'wnw'],
          3: ['wWw'],
          8: ['ws'],
          9: ['Ww'],
          10: ['wnWwWw', 'wnWwWw', 'wnwwWw'],
          11: ['WgFw', 'Wgww', 'wDww'],
        },
        usual: ['.'],
        canopy: 'slab',
      },
    ],
    [
      'w1262952736',
      'cityFlats',
      {
        front: 7,
        floors: 2,
        eaves: 5.75,
        ridge: 5.75,
        parapet: 0.26,
        wall: 'brick:#9c634c',
        frame: metal,
        usual: ['w'],
        pitch: 3.9,
        street: ['WwFJwWw', 'WwDwWww'],
        walls: { 1: ['.'], 3: ['WwW'], 5: ['wwwW'] },
      },
    ],
  ],
} satisfies StreetStudy
