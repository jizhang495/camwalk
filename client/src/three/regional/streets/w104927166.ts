import type { StreetStudy } from '../streetStudies'

// No. 203, seen end-on from the guesthouse at 201A. The front door
// and sash divisions follow the earlier house. The golden gable and
// low return follow the undated exterior, heights from EA TL4560.
// https://www.tripadvisor.co.id/Hotel_Review-g186225-d2225636-Reviews-The_Cambridge_Guest_House_by_Tas-Cambridge_Cambridgeshire_England.html
const gold = 'gault:#be976a'

export default {
  homes: [
    {
      type: 'estateRow',
      edge: 2,
      wall: gold,
      trim: '#e6dcc6',
      frame: '#e9deca',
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
      door: 11.645,
      paint: '#223c4e',
      doorStyle: 'panel',
      glazing: 'sash',
      lower: [
        [0.109, 1.216],
        [0.304, 1.247],
        [0.499, 1.203],
        [0.694, 1.196],
      ],
      upperWindows: [
        [0.109, 1.142],
        [0.304, 1.147],
        [0.499, 1.164],
        [0.694, 1.113],
        [0.901, 1.111],
      ],
      // The former opening facing the guesthouse has been filled.
      walls: { left: { upper: [[0.246, 1.214, 0, 5.364, 1.493]], lower: [] } },
      rear: false,
      add: [
        { at: [4.346, 8.838, 8.351, 17.555], wing: 2.868 },
        { at: [8.838, 12.726, 8.351, 17.556], wing: [4.613, 5.913, 'gable'] },
      ],
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      plot: 8.492,
      bins: false,
      homes: [['w104927157', 'L']],
    },
  ],
} satisfies StreetStudy
