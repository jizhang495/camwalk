import type { StreetStudy } from '../streetStudies'

// St Andrew's Road at the Elizabeth Way end. Follow the pale brick,
// red heads and render of the street to the east. Chesterton and Ferry
// Lane appraisal May 2022 §§4.4.35–40 covers the wider context.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=22
// Dec 2026 map fronts and EA 2022 composite heights where available.
// The corner plots are oblique to one another. Keep the two splayed
// fronts independent with no wall across the wedge. Door hands, bay
// types and finishes here are estimates.
const red = 'brick:#985947'
export default {
  homes: [
    {
      type: 'redBayRow',
      road: 'w42287830',
      edge: 2,
      depth: 8.03,
      eaves: 5.69,
      ridge: 7.73,
      wall: 'gault:#b6a07a',
      outrigger: false,
      cover: 'slate:#61656c',
      rear: [4.9, 6.2, 'shed'],
      garden: 'beds',
      drive: 'none',
      doorStyle: 'fan',
      paving: 'tiles',
      homes: [
        ['w934957282', 'L', { paint: '#344a51' }],
        [
          'w934957283',
          'R',
          {
            edge: 3,
            depth: 9.87,
            eaves: 6.25,
            ridge: 7.83,
            paint: '#763838',
            rear: [2.45, 3.19, 'lean'],
            bay: { top: 'parapet' },
          },
        ],
      ],
    },
    {
      type: 'detached',
      road: 'w42287830',
      edge: 0,
      eaves: 6.7,
      ridge: 8.2,
      depth: 7.4,
      roof: 'hip',
      wall: 'render:#e3daca',
      cover: 'plain:#7a5542',
      quoins: red,
      bay: { twin: true, wide: 2.37, at: 0.77 },
      upperWindows: [
        [0.23, 1.65, 3],
        [0.5, 0.91, 1],
        [0.77, 1.65, 3],
      ],
      doorStyle: 'stained',
      garden: 'open',
      drive: 'none',
      screen: false,
      homes: [['w131416884', 'C', { paint: '#364938' }]],
    },
    {
      type: 'redArchRow',
      road: 'w42287830',
      edge: 0,
      depth: 7.86,
      eaves: 5.92,
      ridge: 8.02,
      outrigger: false,
      wall: 'gault:#bba57f',
      cover: 'slate:#656970',
      garden: 'wall',
      gardenWall: red,
      paving: 'flags',
      doorStyle: 'fan',
      lower: [[0.67, 1.33, 2]],
      homes: [['w131416881', 'L', { paint: '#343e44' }]],
    },
  ],
  // Two-storey flats. Keep projection and paving away from the cycleway.
  blocks: [
    [
      'w131412555',
      'gardenCourt',
      {
        front: 2,
        floors: 2,
        eaves: 6.2,
        ridge: 8.6,
        cover: 'concrete:#6a5a50',
        wall: 'gault:#c2a987',
        lintel: red,
        bands: [[2.98, 0.16, red]],
        trim: '#e2e0d7',
        frame: '#f1eee7',
        door: '#465048',
        canopy: 'hood',
        paths: false,
        walls: { 0: ['WwnwW'], 1: ['wnwn'], 2: ['WgW', 'WDW'], 3: ['s'], 4: ['nw'], 5: ['nwwn'] },
      },
    ],
  ],
} satisfies StreetStudy
