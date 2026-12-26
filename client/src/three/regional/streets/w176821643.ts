import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cherry Hinton Road at Old Swiss. Capturing Cambridge's street index
// identifies the two villas before the lane and the six addresses on
// Middleton Terrace beyond. Use the ground through the shop's eastern
// arch, as described by East Area Committee, 18 February 2010 §§1.1–2.
// https://capturingcambridge.org/projects/coleridge/cherry-hinton-road/
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20100218/Agenda/Item%2010.1%20-%20091017EXP%20-%20163-167%20Cherry%20Hinton%20Road%2C%20Cambridge.pdf
// OSM, 16 December 2026, gives gabled roofs and storeys along the east
// stretch. EA 1 m roof ranges, sharing the missing half of each pair.
// Shop extent, sash widths, rear wings and garden layouts estimated.
// No assumption that the original shop use or occupier survives.
const slate = 'slate:#5e6065'
const brick = 'gault:#baa17b'
const red = 'brick:#a36245'
const front = {
  wall: brick,
  cover: slate,
  roof: 'gable',
  lintel: red,
  drive: 'none',
  garden: 'wall',
  paving: 'flags',
  gardenWall: 'gault:#a79069',
  outrigger: false,
  gutter: '#323434',
  dentil: red,
  flatBacks: true,
} satisfies HomeChange
const south = { ...front, road: 'w44367572' } satisfies HomeChange

export default {
  homes: [
    // Tall pair west of the laundry entrance. Slate over the main range.
    {
      ...front,
      type: 'tallTownRow',
      depth: 8.29,
      eaves: 7.66,
      ridge: 9.13,
      raise: 0,
      cellar: [],
      heads: [2.39, 4.97],
      tall: [1.48, 1.42],
      upperWindows: [
        [0.19, 0.91, 1],
        [0.69, 1.21, 1],
      ],
      lower: [[0.66, 1.52, 2]],
      arch: 'segment',
      porch: 'round',
      panes: [2, 1],
      garden: 'rail',
      homes: [
        [
          'w173294301',
          'L',
          {
            edge: 5,
            paint: '#3a484f',
            rear: [
              [5.8, [5.46, 6.57, 'gable']],
              [3.7, [2.53, 3.12, 'lean']],
            ],
            paving: 'tiles',
          },
        ],
        [
          'w172298789',
          'R',
          {
            edge: 7,
            paint: '#364b43',
            rear: [
              [7.9, [5.46, 6.57, 'gable']],
              [8.6, 2.93],
            ],
            garden: 'privet',
          },
        ],
      ],
    },
    // Middleton Terrace. Split the first ring into three frontages. The
    // shallow rear returns are already in the survey.
    {
      ...front,
      type: 'redArchRow',
      edge: 11,
      depth: 7.59,
      eaves: 5.4,
      ridge: 7.8,
      rear: [4.65, 5.96, 'gable'],
      wall: 'gault:#bca57e',
      upperWindows: [
        [0.19, 0.82, 1],
        [0.66, 1.08, 1],
      ],
      at: [5.15, 10.4],
      band: red,
      bandOn: 'front',
      cogged: 'eaves',
      homes: [
        [
          'w172294601',
          'LRL',
          {
            each: {
              0: { paint: '#385055', porch: 'round', garden: 'rail', paving: 'tiles' },
              1: { paint: '#663537', doorStyle: 'stained', garden: 'privet' },
              2: { paint: '#403f3c', glazing: 'top', paving: 'block' },
            },
          },
        ],
      ],
    },
    {
      ...front,
      type: 'redArchRow',
      edge: 5,
      depth: 7.89,
      eaves: 5.6,
      ridge: 7.7,
      rear: [4.88, 5.97, 'gable'],
      garden: 'wall',
      homes: [['w172294598', 'L', { paint: '#324c5b', porch: 'round', doorStyle: 'fan', paving: 'tiles' }]],
    },
    {
      ...front,
      type: 'detached',
      edge: 3,
      eaves: 5.3,
      ridge: 7.3,
      depth: 11.51,
      crown: 3.6,
      quoins: red,
      porch: 'arch',
      drive: 'front',
      paving: 'gravel',
      homes: [['w172294562', 'R', { paint: '#33463d', garden: 'beds', bay: { wide: 2.71, top: 'hip' } }]],
    },
    {
      ...front,
      type: 'stoneBayRow',
      eaves: 6.5,
      ridge: 8.2,
      depth: 9.53,
      wall: 'gault:#c5ad82',
      band: red,
      bandOn: 'front',
      homes: [
        [
          'w172294704',
          'L',
          {
            edge: 3,
            paint: '#713531',
            garden: 'rail',
            rear: [
              [6.2, [5.3, 6.74, 'gable']],
              [4.9, 2.97],
            ],
          },
        ],
        [
          'w173294296',
          'R',
          { edge: 5, paint: '#424548', paving: 'tiles', rear: [5.3, 6.74, 'gable'], bay: { paint: '#e8e2cf' } },
        ],
      ],
    },
    // South pavement, to either side of the club and the corner flats.
    {
      ...south,
      type: 'stoneBayRow',
      edge: 1,
      eaves: 5.9,
      ridge: 7.9,
      depth: 8.43,
      wall: 'gault:#b8a477',
      garden: 'privet',
      homes: [['w172228383', 'R', { paint: '#364553', doorStyle: 'stained', bay: { moulded: true } }]],
    },
    {
      ...south,
      type: 'tallTownRow',
      edge: 3,
      eaves: 10.5,
      ridge: 12.3,
      depth: 9.64,
      lintel: 'render:#e8ddcb',
      garden: 'rail',
      rear: [
        [5.86, [6.15, 7.48, 'gable']],
        [4.67, [3.07, 3.98, 'lean']],
      ],
      lower: [[0.69, 1.45, 2]],
      upperWindows: [
        [0.21, 1.1, 1],
        [0.69, 1.32, 1],
      ],
      porch: 'round',
      keys: true,
      band: 'render:#e3d6bc',
      bandOn: 'front',
      homes: [
        ['w173294297', 'L', { paint: '#524039', paving: 'tiles' }],
        ['w172228384', 'R', { paint: '#384546', garden: 'wall', loft: ['light'] }],
      ],
    },
  ],
  blocks: [
    // The eastern 2.68 m bay lines up with a clear exit 14.8 m back.
    // Lead from the pavement across the forecourt, leaving the way open
    // past the old range of five lock-ups facing east.
    [
      'w172294710',
      'store',
      {
        front: 9,
        floors: 2,
        ground: 3.05,
        eaves: 5.62,
        ridge: 7.78,
        roof: 'gable',
        bars: [
          { at: [-0.04, 12.73, -0.02, 8.2], ridges: 'along' },
          { at: [2.25, 12.72, 7.88, 14.84], roof: 'flat', eaves: 5.29, parapet: 0.18 },
          { at: [2.25, 10.1, 14.48, 17.99], roof: 'lean', eaves: 2.65, ridge: 3.17 },
          {
            at: [2.24, 8.62, 17.72, 29.53],
            roof: 'mono',
            eaves: 2.51,
            ridge: 3.15,
            ridges: 'across',
            cover: 'zinc:#676662',
          },
        ],
        wall: brick,
        cover: slate,
        trim: '#e7e2d1',
        door: '#314b44',
        garageDoor: '#676e6a',
        arch: true,
        frame: '#efede3',
        lintel: red,
        glazing: 'top',
        canopy: 'none',
        walls: {
          9: ['wwnww', 'XXDXT'],
          4: ['.....', 'GGGGG'],
          6: ['.......', 'sss..ss'],
          1: ['.', '.'],
          2: ['.', 's'],
          7: ['n', 'w'],
        },
        widths: { 9: [2.65, 2.57, 1.82, 2.96, 2.68] },
        sizes: { T: [2.32, 2.64, 0], G: [2.08, 2.14, 0] },
        paths: [
          [
            [11.34, 0],
            [11.34, -8.01],
          ],
          // Splay the shop approach west towards the Cherry Hinton
          // Road arrival on the centre line of the mapped footway.
          [
            [6.13, 0],
            [5.2, -8.72],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
