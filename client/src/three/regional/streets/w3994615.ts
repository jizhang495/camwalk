import type { StreetStudy } from '../streetStudies'

// Chesterton Road, 167 to 177 behind the junction with Trafalgar Road.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves, ridges,
// depth of the main roofs, rear wings, loft rooms and the hedges 5 m in front of the houses.
//
// There is no photograph of these fronts. The gault brick, the low bays, the windows and the
// colours follow the small houses of the same age nearby and are estimates. The doors stand
// before the higher rear wing, as in Pretoria Road.
export default {
  homes: [
    {
      type: 'gaultBay',
      road: 'w3994614',
      crossing: 6.1,
      edge: 0,
      rear: false,
      wall: 'gault:#b3a078',
      crest: '#8f4c3a',
      garden: 'wall',
      gardenWall: 'gault:#ad9c76',
      divider: 'hedge',
      paving: 'concrete',
      screen: true,
      homes: [
        // 167 to 169, two storeys and a room in the roof.
        [
          'w179632984',
          'L',
          {
            footway: 9.7,
            eaves: 5.6,
            ridge: 8.2,
            depth: 9.2,
            loft: ['box', 'light'],
            paint: '#2d3a4c',
            add: [
              { at: [0, 2.6, 9.2, 12.6], wing: [4, 5.3, 'shed'] },
              { at: [0, 3.4, 12.6, 16.4], wing: [2.4, 2.9] },
            ],
          },
        ],
        [
          'w179632973',
          'R',
          {
            footway: 9.7,
            eaves: 5.5,
            ridge: 8,
            depth: 8.3,
            wall: 'gault:#bba77d',
            loft: ['light'],
            paint: '#5b2f2f',
            add: [
              { at: [3.1, 5.9, 8.3, 13], wing: [4, 5.4, 'shed'] },
              { at: [2.6, 5.9, 13, 16.4], wing: [2.3, 2.9] },
            ],
          },
        ],
        // 171 and 173, a pair under one roof. The wings slope down from the house.
        [
          'w179632959',
          'R',
          {
            footway: 10.6,
            eaves: 5.4,
            ridge: 7.5,
            depth: 8.2,
            garden: 'privet',
            paint: '#33473f',
            add: [{ at: [1.2, 4.6, 8.2, 12.8], wing: [4.4, 5.6] }],
          },
        ],
        [
          'w179632992',
          'L',
          {
            footway: 11.5,
            eaves: 5.4,
            ridge: 7.5,
            depth: 8.2,
            garden: 'privet',
            paint: '#33363b',
            add: [
              { at: [0, 3.1, 8.2, 12.6], wing: [4.4, 5.6] },
              { at: [0, 5.6, 12.6, 15.4], wing: 2.6 },
            ],
          },
        ],
        [
          'w179632955',
          'R',
          {
            edge: 2,
            footway: 12.4,
            eaves: 5.6,
            ridge: 7.7,
            depth: 8.6,
            wall: 'gault:#a8966f',
            paint: '#e2dfd4',
            add: [{ at: [1.1, 4.9, 8.6, 12.4], wing: [4.7, 5.7] }],
          },
        ],
        [
          'w179632981',
          'L',
          {
            road: 'w3994615',
            footway: 12.9,
            eaves: 5.5,
            ridge: 7.5,
            depth: 8.2,
            paint: '#24508f',
            add: [
              { at: [0, 3.2, 8.2, 12.4], wing: [4.5, 5.6] },
              { at: [0, 5.8, 12.4, 15.6], wing: 2.4 },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
