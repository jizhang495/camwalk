import { paired, rightLight } from '../milneHouses'
import type { StreetStudy } from '../streetStudies'

// The older, detached house has a drive on its NE side. EA flight P_10771
// (11 Dec 2019) gives 5.5 m to eaves and 8.6 m to ridge. Hips, entrances,
// stacks and the spacing of the windows are estimates. No public approach.
//
// To the south the last three Ayrton houses complete the north side of the
// bend. Continue the 4.8 m gables and paired flat wings of w1302322125.
// Jo Cowen, 15 Nov 2021, sheets 22–30 and council elevations 17 Aug 2022.
// https://eddington-cambridge.co.uk/wp-content/uploads/211115_CG_Present-Made_S1S2_web.pdf
// https://democracy.cambridge.gov.uk/documents/s60042/Eddington%20S1S2%20drawing%20Pack%201.pdf
// These houses postdate the height flight. Doors, paving and tints estimated.
export default {
  blocks: [
    [
      'w119245450',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        roof: 'hip',
        eaves: 5.5,
        ridge: 8.6,
        cover: 'plain:#755244',
        wall: 'brick:#b88668',
        frame: '#e7e2d2',
        door: '#334841',
        canopy: 'gable',
        stacks: [
          [4.8, 5, 3],
          [14.45, 5, 3],
        ],
        walls: {
          0: ['w.w', 'wws'],
          1: ['wwwww', 'wwDww'],
          2: ['.sw', 's.w'],
          3: ['wwsww', 'WwwwW'],
        },
      },
    ],
  ],
  homes: [
    {
      ...paired,
      road: 'w1360908054',
      garden: 'paved',
      homes: [
        ['w1302322124', 'L', { edge: 1, walls: rightLight }],
        ['w1302322122', 'R', { edge: 7 }],
        ['w1302322123', 'L', { edge: 1, paint: '#926939', walls: rightLight }],
      ],
    },
  ],
} satisfies StreetStudy
