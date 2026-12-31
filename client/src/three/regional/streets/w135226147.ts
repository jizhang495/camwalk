import type { StreetStudy } from '../streetStudies'

// D08 B216. The White House beside the Cam, across from Ditton Meadows.
// John Sutton, 10 December 2025. The balcony stands between the cross
// gable and the tiled roof with panels. The eastern end drops to one
// storey. Estimate the obscured walls and entrances from EA TL4560.
// https://www.geograph.org.uk/photo/8210210
// https://www.geograph.org.uk/photo/8052233
export default {
  blocks: [
    [
      'w131037276',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        roof: 'gable',
        wall: 'render:#f4f0e7',
        cover: 'slate:#47464c',
        eaves: 4.91,
        ridge: 7,
        overhang: 0.125,
        bars: [
          { at: [-0.17, 5.65, 0, 10.63], ridges: 'across', ridge: 7.04 },
          { at: [5.65, 11.72, 0, 9], ridges: 'along', ridge: 6.96, ridgeAt: 3.13 },
          { at: [11.72, 21.65, 0, 8.15], ridges: 'along', ridge: 6.75, ridgeAt: 3.55, rearEaves: 3.44 },
          { at: [21.65, 26.57, 0, 8.17], ridges: 'across', eaves: 2.59, ridge: 4.73 },
        ],
        crest: '#9a6041',
        trim: '#514641',
        gutter: '#332e2d',
        frame: '#51362b',
        sill: '#c9c3b4',
        door: '#4a3028',
        slab: '#48312a',
        rail: '#55332b',
        balcony: [1.24, true],
        canopy: 'gable',
        stacks: [[18.15, 3.98, 3]],
        stackWall: 'render:#ece9df',
        solar: 16,
        openProfiles: true,
        sheetFrames: true,
        usual: ['.'],
        walls: {
          0: ['wBnn.', 'wFnDw'],
          1: ['..', 'ns'],
          2: ['...', 'wnw'],
          4: ['wn', 'wd'],
          6: ['ww', 'nw'],
          7: ['wnw', 'wdw'],
        },
        widths: { 0: [5.65, 6.07, 4.55, 5.38, 4.77] },
        head: 2.17,
        sizes: {
          B: [4.22, 2.1, 4],
          F: [3.18, 2.1, 3],
          w: [1.08, 1.46, 2],
          n: [0.87, 1.48, 1],
        },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
