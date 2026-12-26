import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Looking from Parker's Piece. Historic Core Appraisal (2016), pp. 3–4.
// https://www.greatercambridgeplanning.org/media/jayhhjxz/parkside.pdf#page=4
// Mapped corners constrain the order of doors. Estimated rear wings,
// sash spacing and stack positions. The side entry to York House faces
// Melbourne Place, leaving just two doors on the Parkside elevation.
// Estimated flag walks start under each doorstep and finish just under
// the back of the raised footway, 4.43 m off the Parkside centreline.
// Keep them independent of the entrances on the rear elevations.
const house: BlockOptions = {
  floors: 3,
  wall: 'gault:#c2b393',
  cover: 'slate:#555b64',
  frame: '#f6f1e3',
  glazing: 'bars',
  trim: '#e1d5bd',
  sizes: { w: [1.21, 1.85, 2], n: [0.84, 1.63, 2] },
  door: '#293c43',
  canopy: 'hood',
  usual: ['w'],
  pitch: 2.78,
  overhang: 0.14,
  gutter: '#323435',
  sill: '#e1d4b7',
  bands: [[3.24, 0.13, 'render:#e4d9c2']],
  paths: false,
}
export default {
  blocks: [
    [
      'w171421255',
      'councilFlats',
      {
        ...house,
        front: 3,
        floors: 2,
        eaves: 7.5,
        ridge: 9.7,
        roof: 'mansard',
        knee: [1.62, 0.67],
        dormers: [4.5, 0.87, 1.03],
        wall: 'gault:#b4a27f',
        paths: [
          [
            [-1.35, -2.44],
            [-1.37, -3.43],
          ],
        ],
        walls: { 1: ['w', 'd'], 3: ['ww'], 4: ['.'], 7: ['wn'], 10: ['w.'], 11: ['w'] },
        stacks: [[1.24, 3.24, 2]],
      },
    ],
    [
      'w171421257',
      'councilFlats',
      {
        ...house,
        front: 1,
        eaves: 9,
        ridge: 10.5,
        roof: 'hip',
        wall: 'gault:#c7b796',
        paths: [
          [
            [3.82, -0.35],
            [3.82, -1.55],
          ],
          [
            [-1.3, 1.12],
            [-1.29, -1.38],
          ],
        ],
        walls: {
          1: ['www', 'wdw'],
          2: ['w'],
          3: ['n'],
          5: ['n'],
          8: ['nw'],
          12: ['wn'],
          13: ['.'],
          14: ['www', 'wwd'],
        },
        stacks: [
          [0.99, 3, 4],
          [6.6, 3.2, 3],
        ],
      },
    ],
    [
      'w172008808',
      'councilFlats',
      {
        ...house,
        front: 4,
        eaves: 10.1,
        ridge: 12.6,
        paths: [
          [
            [7.37, -0.35],
            [7.37, -3.13],
          ],
          [
            [16.22, -0.35],
            [16.22, -3.38],
          ],
        ],
        walls: { 4: ['wwwwww', 'wwdwwd'], 3: ['nw.w', 'nd.w'], 1: ['.'], 2: ['wwwnww', 'wdwnwd'] },
        stacks: [
          [0.82, 5.26, 3],
          [5.99, 5.24, 4],
          [11.74, 5.25, 4],
          [16.87, 5.24, 3],
        ],
      },
    ],
    [
      'w171421252',
      'councilFlats',
      {
        ...house,
        front: 5,
        eaves: 10.4,
        ridge: 11.4,
        roof: 'hip',
        door: '#522f2d',
        paths: [
          [
            [4.07, -0.35],
            [4.07, -4.8],
          ],
        ],
        walls: { 5: ['wwww', 'wDww'], 0: ['n.'], 2: ['wn'], 3: ['wWw'], 4: ['.'] },
        stacks: [
          [1.32, 5.2, 4],
          [8.43, 5.2, 4],
        ],
      },
    ],
    [
      'w170821094',
      'councilFlats',
      {
        ...house,
        front: 1,
        roof: 'hip',
        bars: [{ at: [-0.02, 7.03, 0, 14.78] }, { at: [-2.53, 11.57, 1.5, 13.66] }],
        floors: 2,
        eaves: 7.8,
        ridge: 9.7,
        paths: [
          [
            [1.75, -0.35],
            [1.75, -5.34],
          ],
        ],
        walls: { 1: ['ww', 'dw'], 3: ['ww'], 4: ['.'], 5: ['n'], 7: ['ww'], 10: ['w.w'], 11: ['n'] },
        stacks: [[5.34, 4.94, 3]],
      },
    ],
    [
      'w1192465483',
      'store',
      {
        front: 3,
        eaves: 4.4,
        ridge: 6.8,
        wall: 'gault:#b8a67d',
        cover: 'slate:#606265',
        roof: 'gable',
        glazing: 'bars',
        walls: { 3: ['nw'], 1: ['wd'] },
      },
    ],
    [
      'w172008806',
      'councilFlats',
      {
        ...house,
        front: 3,
        eaves: 10.1,
        ridge: 11.8,
        roof: 'hip',
        wall: 'gault:#bdad8e',
        paths: [
          [
            [1.14, -0.35],
            [1.14, -8.21],
          ],
          [
            [12.54, -0.35],
            [12.54, -8.5],
          ],
        ],
        walls: { 3: ['wwwwww', 'dwwwwd'], 0: ['wnw'], 1: ['wwnww', 'wdndw'], 2: ['.'] },
        stacks: [
          [1.57, 4.7, 3],
          [6.83, 4.7, 4],
          [12.01, 4.7, 3],
        ],
      },
    ],
    [
      'w170821102',
      'mansardFlats',
      {
        ...house,
        front: 3,
        eaves: 11.8,
        ridge: 15.3,
        roof: 'mansard',
        knee: [2.28, 1.02],
        dormers: [3.47, 1.07, 1.43],
        dormerWall: 'zinc:#747475',
        head: 2.87,
        balcony: [0.77],
        rail: 'bars',
        slab: '#d4c9b5',
        // At the corner the right-hand path meets the next Parkside
        // segment. The third walk serves the Warkworth Terrace door.
        paths: [
          [
            [3.87, -0.35],
            [3.87, -3.21],
          ],
          [
            [16.77, -0.35],
            [16.77, -2.94],
          ],
          [
            [21, 6.65],
            [22.17, 6.65],
          ],
        ],
        walls: {
          3: ['wwwwwwww', 'wwBBBBww', 'wdwwwwdw'],
          0: ['wnnw', 'wnDw'],
          1: ['wwwnnwww', 'wwdnndww'],
          2: ['w..w'],
        },
        bands: [
          [3.89, 0.17, 'render:#ded6c0'],
          [11.41, 0.22, 'render:#d4c8ae'],
        ],
        stacks: [
          [1.14, 5.32, 4],
          [6.44, 5.32, 3],
          [14.16, 5.32, 3],
          [19.61, 5.32, 4],
        ],
      },
    ],
  ],
} satisfies StreetStudy
