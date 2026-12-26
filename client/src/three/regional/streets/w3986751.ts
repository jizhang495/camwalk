import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// The lodges and isolated pair step down from the two ranges of six.
// Cambridge Historic Core Appraisal, 2016, Park Terrace, p. 5.
// https://www.greatercambridgeplanning.org/media/1529/historic-core-appraisal-2016-park-terrace.pdf#page=5
// The hipped end by Camden Court has no reliable EA sample. Match the
// next house's two floors. Rear lights and the link roof are estimated.
const lodge: BlockOptions = {
  wall: 'gault:#c7b491',
  cover: 'slate:#585d65',
  frame: '#f8f5eb',
  door: '#30464d',
  gutter: '#31373c',
  roof: 'hip',
  floors: 2,
  glazing: 'bars',
  sizes: { w: [1.18, 1.85, 2], n: [0.81, 1.59, 1] },
  trim: '#e2d5ba',
  canopy: 'hood',
  usual: ['w'],
  sill: '#e1d5b9',
  paths: false,
  bands: [[3.56, 0.14, 'render:#e1d3b9']],
}
export default {
  blocks: [
    [
      'w161131068',
      'councilFlats',
      {
        ...lodge,
        front: 5,
        eaves: 7.56,
        ridge: 9.68,
        wall: 'gault:#c1b597',
        paths: [
          [
            [8.41, -0.35],
            [8.41, -6.5],
          ],
        ],
        walls: {
          5: ['wwwww', 'wwDww'],
          6: ['n.n'],
          7: ['ww'],
          9: ['wwwd'],
          10: ['nw.w'],
          11: ['wwww'],
          12: ['wnnww'],
        },
        bars: [
          { at: [0, 16.86, 0, 14.94] },
          { at: [10.14, 16.58, 10.64, 28.16] },
          { at: [1.56, 16.5, 23.22, 40.4] },
        ],
        stacks: [
          [2.65, 5.4, 3],
          [13.52, 5.4, 3],
        ],
      },
    ],
    [
      'w161131038',
      'councilFlats',
      {
        ...lodge,
        front: 2,
        eaves: 7.1,
        ridge: 9.1,
        // Camden House. The second strip continues w161131127 from its
        // mapped end at (588, 122.9). The last 2.18 m are inferred.
        paths: [
          [
            [7.87, -0.35],
            [7.87, -8.07],
          ],
          [
            [-1.526, -5.814],
            [-1.495, -8],
          ],
        ],
        walls: {
          2: ['wwwww', 'wwDww'],
          3: ['nwnw', 'nwdw'],
          5: ['ww'],
          7: ['.wn'],
          9: ['wwnww'],
          0: ['.ww'],
          1: ['ww.w'],
        },
        bars: [{ edge: 2, deep: 13.15 }, { at: [9.53, 16.2, 7, 29.5] }],
        stacks: [
          [2.4, 6.5, 4],
          [13.6, 6.5, 4],
        ],
      },
    ],
    [
      'w172008804',
      'councilFlats',
      {
        ...lodge,
        front: 0,
        roof: 'gable',
        floors: 3,
        eaves: 10,
        ridge: 11.4,
        door: '#53393b',
        paths: [
          [
            [1.36, -0.35],
            [1.36, -6.34],
          ],
          [
            [12.27, -0.35],
            [12.27, -6.02],
          ],
        ],
        walls: { 0: ['wwwww', 'dwwwd'], 2: ['wn'], 3: ['.nn'], 4: ['wwwwwnw', 'wwdwwnw'], 6: ['.'] },
        stacks: [
          [1, 4.22, 4],
          [10.1, 4.3, 4],
          [17.5, 4.41, 2],
        ],
        dormers: [5.7, 0.99, 1.03],
        dormerWall: 'zinc:#819288',
        bands: [
          [3.2, 0.13, 'render:#dbcdb2'],
          [9.71, 0.18, 'render:#e8dec9'],
        ],
      },
    ],
    [
      'w1192465482',
      'councilFlats',
      {
        ...lodge,
        front: 0,
        eaves: 8.2,
        ridge: 11.2,
        roof: 'gable',
        ridges: 'along',
        walls: { 0: ['ww', 'Ww'], 1: ['.'], 2: ['wn', 'wd'], 3: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
