import type { StreetStudy } from '../streetStudies'

// North fronts in the garden plots at Cranmer Road. Red brick, roof tile
// and substantial chimneys from the character of the road in the West
// Cambridge Conservation Area Appraisal (2011) pp 28–31. EA composite for
// heights. Door positions, light patterns and tile hanging estimated.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
export default {
  blocks: [
    [
      'w148617044',
      'gardenCourt',
      {
        front: 9,
        floors: 2,
        eaves: 7.1,
        ridge: 10,
        roof: 'gable',
        wall: 'brick:#a5644a',
        cover: 'plain:#704b3e',
        glazing: 'bars',
        frame: '#eee7d7',
        walls: { 9: ['wwwwWw', 'wwDwWw'], 15: ['ww'], 16: ['wwwn'], 3: ['wWww'], 8: ['www'], 4: ['www'] },
        usual: ['w'],
        bars: [
          { at: [-0.15, 18.89, 0, 9.84] },
          { at: [5.44, 18.94, 3.42, 13.65], ridges: 'across' },
          { at: [18.66, 26, 3.53, 6.89], ridge: 8.6 },
          { at: [22.44, 31.34, -0.54, 13.11], ridges: 'across' },
        ],
        gablets: [
          [9, 0.2, 5, 2.54],
          [9, 0.753, 5.27, 2.54],
        ],
        stacks: [
          [5, 4.95, 4],
          [15, 5, 4],
          [26.86, 8.31, 3],
        ],
        door: '#364941',
        paths: false,
      },
    ],
    [
      'w148617070',
      'gardenCourt',
      {
        front: 5,
        floors: 2,
        eaves: 7.9,
        ridge: 9.8,
        wall: 'brick:#ad6b51',
        cover: 'plain:#72493e',
        glazing: 'bars',
        walls: { 5: ['WwwwW', 'WwDwW'], 4: ['ww.ww'], 6: ['nwwn'], 1: ['wWw'] },
        usual: ['.'],
        gablets: [[5, 0.16, 4.16, 2.24]],
        clad: { 5: ['a....', '.....'] },
        finishes: { a: 'tile:#894d39' },
        stacks: [
          [2.84, 6, 4],
          [10.7, 6.61, 3],
        ],
        door: '#3b454d',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
