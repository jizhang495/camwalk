import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Mount Pleasant Halls, 2019. Names here follow the finished buildings.
// In application 16/1389/FUL the three smaller blocks A, B and G were
// B1, B2 and B3. The long main range was A. Its two street fronts rise
// from higher ground, hiding most of the courtyard's lowest storey.
// https://democracy.cambridge.gov.uk/documents/s37606/161389FUL%20-%20Report.pdf
// https://commons.wikimedia.org/wiki/File:Mount_Pleasant_Halls.jpg
// https://www.st-edmunds.cam.ac.uk/college-life/accommodation/
// https://www.howard-ventures.com/projects/our-projects/mount-pleasant-halls/
// See the corresponding site records for dated views and estimates.

const iron = '#222c34'
const red = 'brick:#9e533d:#d6b599:0.95'
const court = 'gault:#b4a48f:#eedfca:1'
const street = 'gault:#897d6c:#dbd0bd:1'
const cream = 'painted:#e6d7bc'
const reveal = { deep: 0.204, sill: 0.02 }
const sizes = {
  w: [1.873, 1.925, 1],
  F: [1.873, 2.253, 1],
  n: [0.761, 2.066, 1],
  D: [1.897, 2.42, 2],
} satisfies BlockOptions['sizes']
const rooms = {
  roof: 'flat',
  cover: 'felt:#545657',
  parapet: 0.089,
  overhang: 0.052,
  sill: iron,
  frame: iron,
  trim: '#3c454b',
  gutter: iron,
  sheetFrames: true,
  openProfiles: true,
  head: 2.39,
  pitch: 2.93,
  door: iron,
  canopy: 'none',
  sizes,
  recesses: { 0: reveal, 1: reveal, 2: reveal, 3: reveal },
  paths: false,
} satisfies BlockOptions

// The December 2019 EA survey steps up from 14.3 m to 17.3 m only
// about 19 m along the arms. The lower ends have unobstructed parapets.
const timber = {
  ...rooms,
  floors: 1,
  wall: 'board:#5e4539',
  above: 14.172,
  eaves: 17.171,
  ridge: 17.171,
  head: 2.328,
  sizes: { w: [1.764, 1.933, 2] },
} satisfies BlockOptions & { above: number }

export default {
  blocks: [
    [
      'w695857780',
      'studentRooms',
      {
        ...rooms,
        front: 3,
        eaves: 8.576,
        ridge: 8.576,
        floors: 3,
        ground: 2.991,
        head: 2.426,
        wall: red,
        // The six windows facing the seats stop a full bay short of
        // the corner. A dark grille turns the end below the brick.
        walls: {
          0: ['..'],
          1: ['wwwwww', 'DFDFDF'],
          2: ['.'],
          3: ['..wwwwww', '.D......'],
        },
        widths: { 0: [1.34, 6.76], 3: [1.53, 2.02, ...Array(6).fill(2.21)] },
        finishes: { a: 'zinc:#343335' },
        clad: { 0: ['..', 'a.'], 3: ['.', 'a'] },
      },
    ],
    [
      'w695857781',
      'studentRooms',
      {
        ...rooms,
        front: 0,
        eaves: 11.5,
        ridge: 11.5,
        floors: 4,
        head: 2.451,
        wall: red,
        walls: {
          0: ['wwwwgwwwww', 'wwwFgDwwww'],
          1: ['wwww'],
          2: ['wwwwwwwwww'],
          3: ['wggw', 'FgDF'],
        },
        plant: [[10.2, 8.31, 4.36, 2.73, 0.74]],
      },
    ],
    [
      'w695857782',
      'studentRooms',
      {
        ...rooms,
        front: 3,
        eaves: 5.9,
        ridge: 5.9,
        floors: 2,
        wall: 'gault:#c1a887',
        // No close view of A. Retain the estimated entrance and stair
        // positions and use the framing and reveals of the other two.
        walls: { 3: ['FggF', 'FgDF'], 0: ['wwF'], 1: ['wwFw'], 2: ['wwg'] },
      },
    ],
    [
      'w695857783',
      'studentRooms',
      {
        ...rooms,
        front: 4,
        eaves: 14.191,
        ridge: 14.191,
        floors: 5,
        ground: 3.225,
        // Three upper rows above the street entrance, four on the
        // courtyard. The stair takes the left side of the opening.
        wallLevels: { 5: [0, 4.24, 7.41, 10.58, 13.89] },
        passage: { offset: -1.51, soffit: 3.8 },
        parking: 2.53,
        head: 2.31,
        wall: street,
        sizes: {
          ...sizes,
          g: [0.465, 2.17, 1],
          W: [4.097, 2.283, 4],
          F: [2.755, 2.31, 3],
          s: [4.49, 2.066, 1],
          I: [4.49, 4.21, 1],
          U: [2.46, 3.99, 1],
          T: [4.97, 3.99, 1],
        },
        recesses: { ...rooms.recesses, 4: reveal, 5: reveal, 6: reveal, 7: reveal },
        // The pale stair cores frame the arrival court. Block C has
        // a second, lower strip of four lights facing Block G.
        walls: {
          0: ['..wwwwwww', '..wwwwwww', '..wwwwwww', 'W.wwwwwww', '..wDwXwww'],
          1: ['wwwwwwww', 'wwXDDXww'],
          2: ['.wwwwww..', '.wDwDwD..'],
          3: ['.W.....', '.W...g.', '.W...g.', '.....g.', '.W.....'],
          // The three lights between the pale fins face Mount Pleasant.
          4: ['.nwwwwwwwwww.F.', '.nwwwwwwwwww.F.', '.nwwwwwwwwww.F.', '.nwwwwwwwwww...', '...............'],
          // The September 2025 AccessAble view looks through the gate
          // to the passage (TT) and the sheltered approach to Block D (U).
          5: ['.wnswwwwwwwwsnw.', '.wnswwwwwwwwsnw.', '.wnswwwwwwwwsnw.', '.w.Iwwww.UTTI.w.'],
          6: ['wwwwwwwwwwwww', 'wwwwwwwDwwwww'],
          7: ['..W.', '..W.', '..W.', '....', '..W.'],
        },
        widths: {
          0: [5.84, 2.23, ...Array(7).fill(2.85)],
          2: [1.45, 3.05, 3.05, 3.05, 3.05, 3.05, 3.05, 1.22, 6.96],
          3: [0.82, 4.48, 0.85, 1.27, 3.16, 0.86, 0.57],
          4: [3.75, 1.92, ...Array(10).fill(3.1), 1.22, 3.2, 0.88],
          5: [3.53, 2.79, 1.2, 5.65, ...Array(8).fill(2.8), 6.1, 1.2, 2.79, 4.36],
          7: [8.51, 0.84, 4.48, 0.85],
        },
        finishes: { a: court, b: cream, c: 'gault:#65584d:#a89781:0.9' },
        clad: {
          0: ['bcaaaaaaa'],
          1: ['a'],
          2: ['aaaaaaaab', 'aaaaaaaab', 'aaaaaaaab', 'abbabbabb', 'abbabbabb'],
          3: ['bbbc...'],
          7: ['cbbb'],
        },
        add: [
          { ...timber, at: [18.54, 29.37, 2.99, 10.54], walls: { 0: ['wwww'], 2: ['wwww'], 3: ['www'] } },
          { ...timber, at: [18.54, 29.37, 36.96, 47.12], walls: { 0: ['wwww'], 2: ['wwww'], 3: ['www'] } },
          {
            ...timber,
            at: [29.37, 39.08, 2.99, 47.12],
            walls: { 0: ['wwww'], 1: ['wwwwwwwwwwwwwww'], 2: ['wwww'], 3: ['....wwwwwwww...'] },
          },
        ],
      },
    ],
  ],
} satisfies StreetStudy
