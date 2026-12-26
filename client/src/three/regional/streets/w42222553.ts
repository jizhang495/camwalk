import type { StreetStudy } from '../streetStudies'

// From the east corner of Chapel Street to the bend in High Street.
// Chesterton and Ferry Lane appraisal, May 2022 §§4.4.7–10, 4.4.21–23.
// https://www.greatercambridgeplanning.org/media/5zpfllyt/chesterton-ferry-lane-conservation-area-appraisal-final-may-2022.pdf#page=19
// The listed rendered house is followed by the three 20th-century
// houses on Chapel Street. Plain paired windows for the later terraces
// and a lower line of cottages where the road turns into Church Street.
// Roof ranges from the EA composite. Door spacing, the number of homes
// in the long terrace, boundaries and finishes are inferred.
const slate = 'slate:#60666c'
const buff = 'gault:#b9a37e'
export default {
  homes: [
    {
      type: 'lowSemi',
      road: 'w4008114',
      edge: 3,
      eaves: 6,
      ridge: 7.8,
      depth: 8.25,
      cover: 'concrete:#605048',
      wall: buff,
      stack: 'far',
      stackWall: 'gault:#a89270',
      pots: 3,
      gutter: '#413d39',
      glazing: 'top',
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      bins: false,
      porch: 'hood',
      lower: [[0.67, 1.97, 3]],
      upperWindows: [
        [0.23, 1.02, 2],
        [0.67, 1.78, 3],
      ],
      homes: [
        [
          'w131312096',
          'LRL',
          {
            each: {
              0: { paint: '#33514e' },
              1: { paint: '#43423b', wall: 'painted:#e5dfd0' },
              2: { paint: '#714737' },
            },
          },
        ],
      ],
    },
    {
      type: 'infill',
      edge: 2,
      eaves: 6,
      ridge: 8.85,
      depth: 10.19,
      cover: slate,
      wall: 'gault:#c0a879',
      frame: '#eeede5',
      porch: 'hood',
      doorStyle: 'panel',
      glazing: 'top',
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      bins: false,
      lower: [[0.67, 1.96, 3]],
      upperWindows: [
        [0.23, 0.95, 2],
        [0.66, 1.72, 3],
      ],
      homes: [
        ['w135745820', 'R', { paint: '#435248', stack: 'far', stackWall: buff, pots: 2 }],
        ['w430319534', 'L', { paint: '#575451', loft: ['light'] }],
      ],
    },
    // Short front at the Maltsters Way corner, then the angled row.
    {
      type: 'lintelRow',
      edge: 1,
      eaves: 5.3,
      ridge: 6.6,
      depth: 5.96,
      rear: [2.58, 3.41, 'lean'],
      wall: buff,
      cover: slate,
      outrigger: false,
      stackWall: buff,
      pots: 3,
      heads: [2.32, 4.75],
      tall: [1.54, 1.33],
      garden: 'open',
      paving: 'flags',
      bins: false,
      lower: [[0.66, 1.49, 2]],
      upperWindows: [
        [0.2, 0.93, 1],
        [0.66, 1.42, 2],
      ],
      homes: [
        ['w135745821', 'R', { paint: '#304642', stack: 'none', wall: 'render:#e1dfd5', glazing: 'top' }],
        ['w878027587', 'L', { paint: '#444a44', wall: 'painted:#e5dfcb', glazing: 'top' }],
        ['w878027586', 'R', { eaves: 5.3, ridge: 7, depth: 7.95, paint: '#523535', wall: 'render:#e7dfd0' }],
        [
          'w878027585',
          'L',
          {
            eaves: 5.3,
            ridge: 7,
            depth: 7.95,
            // Stop at the playable corner before the oblique kerb.
            plot: 3.22,
            paint: '#30484a',
            walls: { left: { lower: [[0.4, 1.17, 1]], upper: [[0.4, 1.07, 1]], gable: [[0.5, 0.69, 1]] } },
          },
        ],
      ],
    },
  ],
  blocks: [
    // No. 1 Chapel Street. Two windows either side of the hooded door
    // at ground level and five above on the long, nearly symmetrical face.
    // https://historicengland.org.uk/listing/the-list/list-entry/1126236
    [
      'w131312098',
      'councilFlats',
      {
        front: 5,
        eaves: 5.8,
        ridge: 8.6,
        ridges: 'along',
        floors: 2,
        wall: 'render:#e3dec9',
        cover: 'plain:#85523c',
        glazing: 'bars',
        door: '#384740',
        canopy: 'hood',
        gutter: '#3a3937',
        frame: '#edeadf',
        trim: '#dfded1',
        sill: '#d8d5c6',
        overhang: 0.16,
        walls: { 5: ['wwwww', 'wwDww'], 0: ['wnw'], 1: ['wwn'], 2: ['.'], 3: ['ww'], 4: ['wwn.'] },
        sizes: { w: [1.22, 1.53, 3] },
        dormers: [5.21, 1.21, 1.11],
        dormerWall: 'render:#ded8c6',
        stacks: [
          [0.59, 4.39, 3],
          [14.28, 4.5, 3],
        ],
        stackWall: 'brick:#985844',
        bars: [
          { at: [-0.07, 15.19, 0, 9.1] },
          { at: [-0.06, 5.74, 8.49, 11.97], eaves: 4.96, ridge: 6.73, ridges: 'across' },
        ],
      },
    ],
    // One outline follows the bend. The eastern arm returns under its
    // own roof. The garages stand behind it facing Maltsters Way.
    [
      'w135745819',
      'councilFlats',
      {
        front: 6,
        eaves: 5.7,
        ridge: 8.7,
        ridges: 'along',
        floors: 2,
        wall: 'gault:#c3ad86',
        cover: slate,
        door: '#384c4e',
        canopy: 'hood',
        gutter: '#46423f',
        frame: '#edeae1',
        glazing: 'top',
        trim: '#e3dfd6',
        bars: [
          { at: [-0.15, 42.93, 0, 9.09] },
          { edge: 5, deep: 7.68, more: [0.28, 2.03], eaves: 5.7, ridge: 8.53 },
        ],
        walls: {
          6: ['wnnwwnnwwnnwwnnw', 'WddWWddWWddWWddW'],
          5: ['wnnw', 'WddW'],
          4: ['.'],
          3: ['WwwW'],
          2: ['Wn'],
          1: ['.'],
          0: ['wWWwwWwwWWwwWw'],
          7: ['.w.'],
        },
        sizes: { n: [0.92, 1.2, 2], w: [1.66, 1.26, 3], W: [1.95, 1.35, 3] },
        bands: [[2.77, 0.135, 'brick:#986246']],
        stacks: [
          [10.65, 4.46, 3],
          [21.35, 4.46, 3],
          [32, 4.46, 3],
        ],
        stackWall: buff,
      },
    ],
    [
      'w135745818',
      'store',
      {
        front: 3,
        eaves: 3.1,
        ridge: 6,
        roof: 'gable',
        ridges: 'along',
        cover: slate,
        wall: buff,
        door: '#51605e',
        walls: { 3: ['GGG'], 0: ['.'], 1: ['.s.'] },
        bars: [{ at: [-1.83, 8.6, -0.08, 5.29] }],
      },
    ],
  ],
} satisfies StreetStudy
