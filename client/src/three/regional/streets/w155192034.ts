import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Western edge of Lawrence Weaver Road from the lights at Huntingdon
// Road. The 2013 junction view https://www.geograph.org.uk/photo/3536019
// and November 2024 particulars for the block at Yeoman Drive
// https://media.onthemarket.com/properties/15944582/1513370284/document-0.pdf
// inform the brick and cream vertical strips, Juliet rails, glass balconies,
// low hedges and tiled gables. Surveyed EA heights and mapped outlines,
// approximate openings, rear treatment and hedge lengths. Local flight
// dates are not established. Keep the footpath in front of the low block.
const stone = 'render:#e8e1d1'
const brick = 'brick:#c0a17b'
const flats = {
  roof: 'gable',
  cover: 'plain:#765042',
  wall: brick,
  glazing: 'plain',
  frame: '#ebeae1',
  gutter: '#3d4145',
  rail: 'glass',
  balcony: [1.2],
  canopy: 'slab',
  slab: '#666769',
  overhang: 0.22,
  finishes: { c: stone },
  usual: ['wnw'],
  sizes: { w: [1.28, 1.27, 2], J: [1.5, 2.05, 2] },
} satisfies BlockOptions

// Stanley Howe's corner view, 29 June 2013,
// https://www.geograph.org.uk/photo/3536028. The two projecting ends
// and the centre of each lower range are buff brick with tall, dark
// top lights. Estimate the boarding and projection of the oriels from
// the same view. These stand above the paths, clear of the ground.
const kings = {
  ...flats,
  wall: 'brick:#a28f73:#978e83:0.83',
  cover: 'plain:#6d4d40',
  frame: '#363537',
  sill: '#6e6761',
  glazing: 'top',
  sizes: { w: [1.1, 1.91, 1], W: [1.81, 1.89, 2], F: [2.23, 2.1, 3] },
} satisfies BlockOptions
const oriel = {
  type: 'oriel',
  above: 2.44,
  floors: 2,
  eaves: 8.61,
  wall: 'board:#766a63',
  trim: '#585553',
  overhang: 0.05,
  street: ['.'],
  sizes: { w: [1.38, 1.88, 1], W: [1.77, 1.93, 2] },
} satisfies BlockOptions & { type: 'oriel'; above: number }

// John Sutton, 8 May 2022. The two blocks framing Yeoman Drive have pale
// buff bricks, dark joinery and warm white trim. The left one is in shade.
// https://www.geograph.org.uk/photo/7167359
const yeoman = {
  ...flats,
  wall: 'brick:#c7b7a3:#b3a69a:0.64',
  frame: '#465159',
  trim: '#eeeae2',
  finishes: { c: 'render:#eee9de' },
} satisfies BlockOptions

export default {
  tarmac: true,
  blocks: [
    // The two high gables meet over the chamfer. A short pitch up
    // from the diagonal gutter joins them below their crossing.
    // Ridge positions from EA 1 m heights, TL4060.
    [
      'w155192065',
      'gardenCourt',
      {
        ...kings,
        front: 13,
        floors: 4,
        eaves: 10.62,
        ridge: 14.12,
        bars: [
          { at: [-0.1, 12.4, 0, 7.5], eaves: 8.86, ridge: 12.4 },
          { at: [12.1, 19.52, 3.5, 19.1], eaves: 8.87, ridge: 12.55 },
          { edge: 1, deep: 13.3, ridges: 'across', ridge: 14.12 },
          { edge: 3, deep: 13.2, ridges: 'across', ridge: 14.12 },
          { edge: 2, deep: 5.88, roof: 'mono', ridge: 14.03 },
        ],
        walls: {
          13: ['...', '.ww', 'Fww'],
          1: ['ww'],
          2: ['F', '.', 'F'],
          3: ['ww'],
          5: ['...', 'ww.', 'wDw'],
          6: ['...', 'wnw', 'wnw'],
        },
        add: [
          { ...oriel, at: [0.55, 3.36, -1.31, 0.18], walls: { 0: ['W'] } },
          { ...oriel, at: [19.1, 20.88, 15.52, 18.14], walls: { 1: ['W'] } },
          {
            ...oriel,
            at: [16.61, 19.87, -0.92, 2.35],
            eaves: 7.93,
            walls: { 0: ['w'], 1: ['w'] },
          },
        ],
        // Meet the surveyed pavement of Lawrence Weaver Road beside the bay.
        paths: [
          [
            [19.8, 13.98],
            [23.9, 14.04],
          ],
        ],
        fences: [['hedge', [0.3, -2.4], [8.4, -2.4], 0.78]],
      },
    ],
    [
      'w155192063',
      'gardenCourt',
      {
        ...kings,
        front: 0,
        eaves: 8.8,
        ridge: 11.3,
        bars: [{ at: [-0.03, 14.52, 0, 8.08] }, { at: [11.39, 17.8, 0, 10.5], ridges: 'across' }],
        roofLights: 3.55,
        walls: { 0: ['Jwwww', 'Fwwww'], 1: ['JgwB', 'wDwF'], 2: ['.'], 4: ['wWnw'] },
        // The side path meets w155192026 just beyond the drive end.
        paths: [
          [
            [18.13, 3.94],
            [21.73, 3.96],
          ],
        ],
        clad: { 0: ['.....', 'c....', 'c....'], 1: ['.c..'] },
      },
    ],
    [
      'w155192067',
      'gardenCourt',
      {
        ...flats,
        front: 9,
        eaves: 8.9,
        ridge: 11,
        walls: { 9: ['BwgJ', 'FwDw'], 0: ['wJ', 'ww'], 4: ['JnB', 'wnF'], 6: ['wnWw'] },
        paths: [
          [
            [6.65, -0.35],
            [6.65, -8.38],
          ],
        ],
        clad: { 9: ['..c.'], 4: ['..c'] },
        fences: [
          ['beds', [0.3, -2.7], [5.3, -2.7], 0.75],
          ['beds', [7.6, -2.7], [10.3, -2.7], 0.75],
        ],
      },
    ],
    // Lower pitched range between the taller blocks. Two exposed brick
    // floors fit below the eaves. The rear drive lies to the north-west.
    [
      'w155192060',
      'gardenCourt',
      {
        ...flats,
        front: 0,
        eaves: 5.1,
        ridge: 8.9,
        floors: 2,
        roofLights: 4.2,
        head: 2.17,
        walls: { 0: ['wJwgwJw', 'wwwDwww'], 1: ['nWn'], 2: ['wwnWnww'], 3: ['nw'] },
        // Reach the hard edge of w1434602138 at both entrances.
        paths: [
          [
            [10.49, -0.35],
            [10.49, -1.84],
          ],
        ],
        clad: { 0: ['.c...c.'] },
      },
    ],
    // The entrance between the opposing tall blocks is Yeoman Drive.
    [
      'w190828042',
      'gardenCourt',
      {
        ...yeoman,
        front: 0,
        eaves: 12.4,
        ridge: 14.7,
        floors: 4,
        walls: { 0: ['BwJgJwB', 'FwWDWwF'], 1: ['nJn', 'nwn'], 5: ['wJw', 'wnw'] },
        paths: [
          [
            [8.98, -0.35],
            [8.98, -2.61],
          ],
        ],
        clad: { 0: ['.c...c.'] },
        widths: { 0: [1.32, 1, 1, 0.93, 1, 1, 1.32] },
        fences: [
          ['hedge', [0.6, -1.8], [7.65, -1.8], 0.85],
          ['hedge', [10.42, -1.8], [17.5, -1.8], 0.85],
        ],
      },
    ],
    [
      'w1460179543',
      'gardenCourt',
      {
        ...yeoman,
        front: 0,
        eaves: 11.5,
        ridge: 13.8,
        floors: 4,
        walls: { 0: ['wBJgnBw', 'wFwDnFw'], 1: ['nJn', 'nwn'], 2: ['wnWnWnw'], 3: ['BJw', 'Fww'] },
        // The cream surrounds stop below the top balconies. A narrower
        // strip picks out the recessed stair between them.
        clad: { 0: ['...c...', '.c.c.c.', '.c.c.c.'], 3: ['c..'] },
        widths: { 0: [0.91, 1.26, 0.96, 0.74, 0.96, 1.26, 0.91] },
        fences: [
          ['hedge', [0.6, -3], [7.6, -3], 0.88],
          ['hedge', [10.4, -3], [17.45, -3], 0.88],
        ],
      },
    ],
  ],
} satisfies StreetStudy
