import type { StreetStudy } from '../streetStudies'

// Wellbrook Way, facing the green by the bend. White casements and
// variegated buff walls as in w1369938892 and the 2010 view by Keith Edkins
// https://www.geograph.org.uk/photo/1849491 . EA 1 m envelope of 7.8–9.6 m
// on the eastern block. Other heights, divisions and doorways estimated.
export default {
  blocks: [
    [
      'w486142384',
      'gardenCourt',
      {
        front: 2,
        floors: 3,
        eaves: 7.8,
        ridge: 9.6,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#ae926c',
        cover: 'concrete:#51483e',
        glazing: 'plain',
        frame: '#efeeea',
        walls: { 2: ['wnw', 'wDw'], 1: ['wnww'], 3: ['w.nw'], 0: ['ww'] },
        usual: ['.'],
        door: '#374849',
        // Estimated flags from the existing step, turning square to the bend.
        mitrePaths: true,
        paths: [
          [
            [3.74, 0],
            [3.74, -1.15],
            [3.01, -2.33],
          ],
        ],
      },
    ],
    [
      'w486142385',
      'gardenCourt',
      {
        front: 3,
        floors: 2,
        eaves: 5.62,
        ridge: 8.03,
        wall: 'gault:#a18661',
        cover: 'concrete:#544b42',
        glazing: 'plain',
        frame: '#efeeea',
        walls: { 3: ['wwnw', 'wwdw'], 4: ['wnwww', 'wdwww'], 0: ['wnw'], 2: ['ww'], 5: ['ww'] },
        usual: ['.'],
        door: '#374849',
        // A short return under the step facing the same bend.
        paths: [
          [
            [6.875, -0.3],
            [7.07, -1.21],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
