import type { StreetStudy } from '../streetStudies'

// The council records Trumpington House as a gault villa in March 2012.
// OSM dated 16 December 2026, EA range 9.7–11.4 m. The hipped slate roof,
// sash arrangement, stacks and the position of the east door are estimates.
// https://greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf#page=25
export default {
  blocks: [
    [
      'w148114000',
      'gardenCourt',
      {
        front: 1,
        eaves: 9.7,
        ridge: 11.4,
        wall: 'gault:#c6b089',
        cover: 'slate:#62656d',
        frame: '#f1eee3',
        sill: '#e1d4b7',
        glazing: 'bars',
        door: '#273e39',
        canopy: 'hood',
        usual: ['w'],
        walls: { 0: ['wwwww'], 1: ['www', 'wdw'], 2: ['ww'], 4: ['ww'], 7: ['www'] },
        sizes: { w: [1.28, 1.84, 2] },
        stacks: [
          [1.9, 2.8, 3],
          [2.2, 14.8, 3],
        ],
        paths: false,
      },
    ],
    // Low unidentified structure behind the Faculty. No EA height fit.
    // The access side, screening and flat roof are estimates.
    [
      'w546087995',
      'store',
      { front: 0, eaves: 2.73, wall: 'plank:#75644c', cover: 'felt:#575750', walls: { 0: ['.LL.'], 3: ['L'] } },
    ],
  ],
} satisfies StreetStudy
