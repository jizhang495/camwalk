import type { StreetStudy } from '../streetStudies'

// Trumpington House, 178 Hills Road. Historic England TL 46130 56454
// falls inside this outline. The listing and March 2012 survey describe
// two storeys, sashes with glazing bars and a plain door on the right.
// The three-bay front faces w148114077.
// The 16 December 2026 outline has an EA roof range of 9.7–11.4 m.
// Bay widths, stacks, colours and rear windows are estimates.
// https://historicengland.org.uk/listing/the-list/list-entry/1331852
// https://greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf#page=39
export default {
  blocks: [
    [
      'w148114000',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        eaves: 9.7,
        ridge: 11.4,
        wall: 'gault:#c6b089',
        cover: 'slate:#62656d',
        frame: '#f1eee3',
        sill: '#e1d4b7',
        glazing: 'bars',
        door: '#273e39',
        canopy: 'none',
        usual: ['w'],
        walls: { 0: ['wwwww'], 1: ['www', 'wwd'], 2: ['ww'], 4: ['ww'], 7: ['www'] },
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
