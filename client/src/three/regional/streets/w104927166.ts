import type { StreetStudy } from '../streetStudies'

// No. 203 seen from both ends. The gable facing 201A has a
// filled opening. The wide casements and boarded porch on the
// red front follow David Howard's view from the pub side.
// https://www.geograph.org.uk/photo/5560763
// https://www.tripadvisor.co.id/Hotel_Review-g186225-d2225636-Reviews-The_Cambridge_Guest_House_by_Tas-Cambridge_Cambridgeshire_England.html
const gold = 'gault:#be976a'

export default {
  homes: [
    {
      type: 'estateRow',
      edge: 2,
      wall: 'brick:#864733',
      sides: gold,
      trim: '#e6dcc6',
      frame: '#eae9e4',
      gutter: '#443f38',
      pipe: '#49382e',
      cover: 'slate:#514f50',
      roof: 'gable',
      depth: 8.351,
      eaves: 5.527,
      ridge: 7.994,
      ridgeAt: 3.648,
      lintel: 'brick:#9a5440',
      camber: true,
      sill: '#e1d2bb',
      stack: 'both',
      stackHigh: 0.909,
      stackWall: gold,
      pots: 2,
      door: 6.735,
      paint: '#223c4e',
      doorStyle: 'panel',
      glazing: 'leaded',
      lower: [
        [0.214, 2.022, 3, 2.296, 1.526],
        [0.806, 2.073, 3, 2.314, 1.55],
      ],
      upperWindows: [
        [0.214, 2.057, 3, 4.981, 1.406],
        [0.806, 2.088, 3, 4.988, 1.438],
      ],
      walls: {
        left: { upper: [[0.246, 1.214, 0, 5.364, 1.493]], lower: [] },
        right: { upper: [[0.342, 1.181, 2, 4.987, 1.615]], lower: [] },
      },
      rear: false,
      add: [
        {
          at: [5.291, 8.179, -1.514, 0],
          wing: {
            eaves: 2.327,
            ridge: 3.528,
            roof: 'gable',
            cover: 'slate:#453c3c',
            wall: 'board:#ebe9e6',
            trim: '#e9e6df',
            paint: '#273143',
            walls: {
              front: {
                door: 0.5,
                lower: [
                  [0.156, 0.517, 1, 1.87, 0.978],
                  [0.844, 0.517, 1, 1.87, 0.978],
                ],
              },
              right: { lower: [[0.5, 1.161, 2, 1.891, 0.982]] },
              left: { lower: [[0.5, 1.161, 2, 1.891, 0.982]] },
              rear: {},
            },
          },
        },
        { at: [4.346, 8.838, 8.351, 17.555], wing: 2.868 },
        {
          at: [8.838, 12.726, 8.351, 17.556],
          wing: {
            eaves: 4.613,
            ridge: 5.913,
            roof: 'gable',
            wall: 'brick:#a86d5c',
            cover: 'slate:#493c36',
            walls: { right: { upper: [[0.271, 1.107, 1, 4.361, 0.683]] } },
          },
        },
      ],
      garden: 'none',
      drive: 'none',
      bins: false,
      homes: [['w104927157', 'L']],
    },
  ],
} satisfies StreetStudy
