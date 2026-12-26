import type { StreetStudy } from '../streetStudies'

// From the south bank opposite Cutter Ferry. See Cambridge City Council,
// Cambridge Boathouses, April 2010, Clare through Downing, for the number
// of bays, roof sections, doors and upper floors. Detailed front joinery
// is drawn in the individual block files. Keep the landing stages clear.
// https://greatercambridgeplanning-uat.azurewebsites.net/media/3pfasb3v/cambridge-boathouses.pdf#page=23
// The Dec 2026 map gives one footprint per club including the later side
// additions. EA 2022 ridge heights are more reliable than a single eaves
// height here. Estimated partitions, lane entrances and side elevations.
export default {
  blocks: [
    // Lower western annex, then the hipped main range with deep eaves.
    [
      'w13990294',
      'store',
      {
        front: 3,
        eaves: 5.78,
        ridge: 7.6,
        roof: 'hip',
        ground: 3.07,
        floors: 2,
        overhang: 0.51,
        cover: 'pantile:#92503b',
        wall: 'brick:#9b5744',
        trim: '#ece6da',
        bars: [
          { at: [4, 15.34, 0, 23.55] },
          { at: [-0.05, 4.05, 0, 23.55], roof: 'gable', eaves: 3, ridge: 3.97 },
        ],
        stacks: [
          [5.12, 8.1, 2],
          [14.04, 8.1, 2],
        ],
        stackWall: 'brick:#955142',
        widths: { 3: [4, 2.83, 2.83, 2.83, 2.83] },
        sizes: { W: [1.98, 1.49, 3], w: [1.37, 1.46, 2], F: [1.4, 2.18, 2] },
        walls: { 0: ['w.ww.w', 'sn..s.'], 1: ['Wwn.', 'wDdL'], 2: ['.s..s.'], 3: ['.WFwW', '.....'] },
      },
    ],
    // Two full gables on a shared sill, separate lean-to on the left.
    [
      'w13990329',
      'store',
      {
        front: 0,
        eaves: 6,
        ridge: 9.3,
        roof: 'zigzag',
        gables: 2,
        floors: 2,
        ground: 3.1,
        overhang: 0.24,
        cover: 'plain:#735246',
        wall: 'brick:#a66049',
        upper: 'render:#d4cfbe',
        trim: '#ede8dd',
        frame: '#f5f0e3',
        glazing: 'bars',
        bars: [
          { at: [3.5, 16.74, 0, 22.89] },
          { at: [-0.05, 3.6, 0, 22.89], roof: 'mono', ridges: 'across', eaves: 2.84, ridge: 4.47 },
        ],
        widths: { 0: [3.5, 3.3, 3.3, 3.3, 3.3] },
        sizes: { W: [2.22, 1.62, 3] },
        walls: { 0: ['.WWWW', '.....'], 1: ['wWwWw', '..s.s'], 2: ['.wnWw', 'Ldwwn'], 3: ['..s..'] },
      },
    ],
    // The middle gable runs into the long original building. The extensions
    // stop well short of the end of the central wing.
    [
      'w13990426',
      'store',
      {
        front: 0,
        eaves: 6.1,
        ridge: 8.9,
        roof: 'hip',
        floors: 2,
        ground: 3.21,
        cover: 'plain:#a2573b',
        wall: 'brick:#9d5c48',
        upper: 'board:#e6e3db',
        frame: '#f5f0e6',
        trim: '#f5f0e6',
        glazing: 'bars',
        overhang: 0.31,
        stacks: [
          [7.84, 10.45, 2],
          [16.68, 10.45, 2],
        ],
        bars: [
          { at: [0, 24.55, 0, 21.68], ridges: 'along' },
          { at: [6.96, 17.69, 0, 32.48], roof: 'gable', ridges: 'across', ridge: 8.9 },
        ],
        sizes: { W: [2.52, 1.67, 3], w: [1.28, 1.32, 2] },
        walls: {
          0: ['WWWWW', '.....'],
          1: ['.wnWwn', '..s.s.'],
          2: ['ww', 'Ld'],
          3: ['nsn'],
          4: ['Wwn', 'Ldw'],
          5: ['nwn'],
          6: ['Ww', 's.'],
          7: ['wnWwn', '..ss.'],
        },
      },
    ],
    // Off-centre ridge. The eastern slope comes down almost to the boat
    // doors. A roof-room window and the steel stairs are on the block.
    [
      'w13990439',
      'store',
      {
        front: 0,
        eaves: 7.3,
        ridge: 10.4,
        ridgeAt: 6.5,
        rearEaves: 3.3,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#777d80',
        ground: 3.28,
        floors: 2,
        wall: 'brick:#a56d59',
        frame: '#40474b',
        trim: '#4e565c',
        overhang: 0.23,
        walls: {
          0: ['FFFF.', '.....'],
          1: ['.s..s..s.'],
          2: ['w.ns', 'wdL.'],
          4: ['nw', 'wL'],
          7: ['nwwnwwnw', 's...s..s'],
        },
        sizes: { F: [2.66, 2.6, 3] },
        head: 2.63,
      },
    ],
  ],
} satisfies StreetStudy
