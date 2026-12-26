import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Set back on the south-west side of Huntingdon Road, opposite Tower
// Drive. Girton's September 2020 plan places Girton Gate over the road.
// https://www.girton.cam.ac.uk/sites/default/files/2020-09/Household-Plan-Bottom-Floor-with-Access-Restrictions_compressed.pdf
// The College describes a two-storey house with attached flats.
// https://www.girton.cam.ac.uk/accommodation/girton-gate
// OSM rings and EA regional 1 m ranges at b4224293, checked 26 Dec 2026.
// Model the branched group as linked ranges without assigning a name
// or house number. Roof layout, stacks, joinery, colours and private
// forecourts inferred. No survey fit for the small west range w171764966.
// Continue each estimated walk to the back of the 1.88 m footway on
// w1328845510 or its continuation w53166350. No access through the houses.
const gault = 'gault:#c0a67d'
const red = 'brick:#965743'
const slate = 'slate:#52585f'
const house = {
  floors: 2,
  wall: gault,
  cover: slate,
  glazing: 'bars',
  gutter: '#363939',
  trim: '#dedad0',
  lintel: red,
  canopy: 'hood',
  usual: ['w'],
  stackWall: red,
  pitch: 3.35,
  paths: false,
  sizes: { w: [1.12, 1.46, 2], W: [1.88, 1.42, 3] },
} satisfies BlockOptions
export default {
  blocks: [
    // A long gable on the road with a short, set-back eastern return.
    [
      'w171764978',
      'councilFlats',
      {
        ...house,
        front: 5,
        eaves: 5.7,
        ridge: 8.0,
        door: '#3b514b',
        bars: [{ at: [0, 17.35, 0, 8.45] }, { at: [-5.4, 11.67, 1.35, 10.93], ridge: 7.84 }],
        walls: { 5: ['wwnww', 'wwDww'], 6: ['.n.', 'w.w'], 3: ['nw', 'dw'], 1: ['wwsww', 'WwwWW'], 7: ['s.'] },
        stacks: [
          [1.7, 4.12, 3],
          [15.95, 4.12, 2],
        ],
        bands: [[2.8, 0.1, red]],
        paths: [
          [
            [8.67, 0],
            [8.67, -34.34],
          ],
        ],
      },
    ],
    [
      'w171764966',
      'store',
      {
        front: 1,
        eaves: 2.85,
        ridge: 4.75,
        roof: 'gable',
        wall: 'brick:#a36c50',
        cover: 'plain:#735447',
        walls: { 0: ['s.s.'], 1: ['Gd'], 2: ['.s.s'] },
        widths: { 1: [2, 1] },
        garageDoor: '#494f44',
        door: '#3a4943',
      },
    ],
    // Projecting cross range. A lower kitchen at the rear fills the
    // last 5.6 m of the northern return under a separate roof.
    [
      'w171764971',
      'councilFlats',
      {
        ...house,
        front: 5,
        eaves: 6.3,
        ridge: 9.7,
        wall: 'brick:#995945',
        upper: 'render:#ece2cc',
        cover: 'plain:#724438',
        door: '#394b42',
        lintel: 'gault:#dab98c',
        bars: [
          { at: [-12.55, 7.55, 6.2, 16], roof: 'hip' },
          { at: [-0.1, 9.05, 0, 11.1], ridges: 'across' },
          { at: [3.75, 9.4, 15, 20.8], eaves: 3.2, ridge: 5.25 },
        ],
        walls: {
          5: ['.n.', 'www', 'WwW'],
          3: ['wnww', 'wDww'],
          2: ['wWw', 'wwW'],
          1: ['wwwnw', 'Wwwdw'],
          4: ['nw', 'wn'],
          6: ['.w.', 's..'],
          8: ['.sw', 'nw.'],
          9: ['.'],
          10: ['sw'],
          11: ['w.'],
          0: ['.s'],
        },
        stacks: [
          [-8.75, 11.1, 4],
          [4.5, 5.1, 3],
        ],
        bands: [[3.15, 0.17, red]],
        paths: [
          [
            [-7.9, 6.28],
            [-7.9, -27.71],
          ],
        ],
      },
    ],
    [
      'w171764964',
      'councilFlats',
      {
        ...house,
        front: 3,
        eaves: 6.6,
        ridge: 8.7,
        roof: 'hip',
        wall: 'brick:#ae7659',
        door: '#333f4f',
        frame: '#eeeadf',
        lintel: 'gault:#d3bd9e',
        walls: {
          3: ['wwnwnww', 'wWdwdWw'],
          4: ['wnw', 'w.w'],
          2: ['nw', 'ws'],
          5: ['wwsww', 'WwWww'],
          1: ['s.'],
        },
        stacks: [
          [6.1, 4.8, 3],
          [15.5, 4.8, 3],
        ],
        bands: [[3.18, 0.16, gault]],
        mitrePaths: true,
        paths: [
          [
            [7.26, 0],
            [7.26, -7.1],
            [13.07, -7.1],
            [13.07, 0],
          ],
          [
            [10.16, -7.77],
            [10.16, -29.37],
          ],
        ],
      },
    ],
    [
      'w171764983',
      'councilFlats',
      {
        ...house,
        front: 1,
        eaves: 6.4,
        ridge: 9.4,
        wall: 'gault:#b9a27d',
        door: '#6d3733',
        bars: [
          { at: [-0.1, 18.77, 0, 9.25], roof: 'hip' },
          { at: [10.35, 15.9, -2.52, 5.05], ridge: 8.98, ridges: 'across' },
        ],
        walls: {
          1: ['wnw', 'wDW'],
          3: ['.s.', 'w.w', 'W.W'],
          4: ['n'],
          2: ['.'],
          5: ['n'],
          6: ['wsw', 'w.w'],
          0: ['w.w', 'wnw'],
          7: ['wwnwww', 'wWwwWw'],
        },
        stacks: [
          [4.9, 4.6, 3],
          [14.3, 4.6, 3],
        ],
        bands: [[3.1, 0.12, red]],
        paths: [
          [
            [5.2, 0],
            [5.2, -28.65],
          ],
        ],
      },
    ],
    // The small block by Orchard Drive looks south-east. The mapped
    // path w155223776 ends on the recessed wall of the entrance.
    [
      'w67028483',
      'councilFlats',
      {
        ...house,
        front: 0,
        eaves: 5.2,
        ridge: 7.0,
        cover: 'plain:#684a3e',
        wall: red,
        lintel: 'brick:#763c32',
        door: '#354344',
        trim: '#744133',
        bars: [
          { at: [-0.25, 8.75, 2.5, 9.75], roof: 'hip' },
          { at: [-0.2, 4.52, 0, 6], ridge: 6.85 },
        ],
        walls: {
          0: ['wn', 'ww'],
          1: ['.'],
          2: ['nw', 'dw'],
          3: ['ws', 'ww'],
          4: ['s.w', 'w.w'],
          5: ['wwn', 'wWw'],
        },
        stacks: [[5.44, 6.2, 3]],
      },
    ],
  ],
} satisfies StreetStudy
