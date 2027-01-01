import { bayedMaisonettes } from '../chatsworthFlats'
import type { StreetStudy } from '../streetStudies'

// Two pairs of four flats. The doors on the short returns meet the
// existing paths w1005437536–43. The March 2023 garden photograph
// shows the light hanging tiles of the western pair. The eastern
// pair has darker red tiles and two low hedges along the pavement.
// https://www.rightmove.co.uk/house-prices/details/baec0404-f301-4d5a-9fbe-bdd3f956ccf3
// https://www.rightmove.co.uk/house-prices/details/281b0e25-a06e-4700-b1fe-591bbdbfec47
const straw = 'tile:#a88662'
const russet = 'tile:#874b39'
const brown = 'board:#74483a'

export default {
  tarmac: true,
  blocks: [
    [
      'w1005437544',
      'councilFlats',
      {
        ...bayedMaisonettes('right', 3, 6.84, brown, straw),
        ridge: 7.54,
        gutter: '#e1ded2',
        fences: [['fence', [0.04, -7.28], [9.28, -7.19], 1.64, '#8b7153']],
      },
    ],
    [
      'w1005437545',
      'councilFlats',
      {
        ...bayedMaisonettes('left', 5, 6.84, 'board:#693d2d', straw),
        ridge: 7.54,
        gutter: '#e1ded2',
        door: '#e7e7e0',
        fences: [['hedge', [3.33, -6.2], [6.51, -6.17], 1.56, '#485729']],
      },
    ],
    [
      'w1005437546',
      'councilFlats',
      {
        ...bayedMaisonettes('right', 3, 6.88, 'board:#633e30', russet),
        ridge: 7.42,
        wall: 'brick:#a35943',
        fences: [['hedge', [0.03, -6.58], [8.02, -6.45], 1.48, '#506231']],
      },
    ],
    [
      'w1005437547',
      'councilFlats',
      {
        ...bayedMaisonettes('left', 5, 6.82, brown, russet),
        ridge: 7.42,
        wall: 'brick:#a45d47',
        fences: [
          ['hedge', [2.68, -6.5], [6.68, -6.58], 1.19, '#593c28'],
          ['hedge', [-1.94, -3.02], [0.58, -3.01], 1.35, '#495929'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
