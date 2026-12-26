import type { StreetStudy } from '../streetStudies'

// Mary Ward House faces the loop off Brooklands Avenue, south of South
// Walk. Three floors and 2017 opening per St Mary's own account.
// https://www.stmaryscambridge.co.uk/boarding/living-at-mary-ward-house/mary-ward-house.htm
// OSM outline at b4224293 and EA 1 m composite 11.4–14.7 m range.
// Window groups, finishes and the division into lower wings are estimates.
// Retain the mapped private approach. No new route or boarding house pin.
export default {
  blocks: [
    [
      'w171040676',
      'gardenCourt',
      {
        front: 20,
        floors: 3,
        eaves: 11.4,
        ridge: 14.7,
        roof: 'hip',
        // Frame starts at the eastern end of the north-facing edge 20.
        bars: [
          { at: [-1.6, 24.8, -0.25, 22.1], ridges: 'across' },
          { at: [3, 24.7, 16.5, 34.4], ridges: 'along', eaves: 10.95, ridge: 14.6 },
          { at: [-20.15, 3.8, 2.22, 15.5], eaves: 9.7, ridge: 12.6 },
          { at: [-11.95, -5.93, -0.2, 9.4], eaves: 9.7, ridge: 12.6 },
          { at: [21.6, 41.65, 7.3, 21.1], eaves: 9.6, ridge: 12.9 },
          { at: [25.35, 41.7, 1.4, 20.9], eaves: 9.6, ridge: 13.2 },
          { at: [0.85, 5.2, 20.3, 27], roof: 'flat', eaves: 6.75, ridge: 6.75 },
        ],
        wall: 'gault:#c6b396',
        cover: 'slate:#555862',
        trim: '#e1dbcf',
        walls: {
          0: ['wwwww'],
          2: ['ww'],
          4: ['www', 'wDw'],
          6: ['ww'],
          12: ['wwwwww'],
          20: ['wwww'],
          22: ['wwww'],
          24: ['wwwww'],
        },
        gablets: [
          [2, 0.5, 5.7, 3.1],
          [6, 0.5, 5.8, 3.1],
        ],
        pitch: 3.22,
        usual: ['w'],
        glazing: 'bars',
        frame: '#e4e0d8',
        sizes: { w: [1.39, 1.91, 2] },
        door: '#36424d',
        canopy: 'hood',
        bands: [
          [3.6, 0.19, 'gault:#aa9779'],
          [7.16, 0.17, 'gault:#aa9779'],
        ],
        stacks: [
          [6.9, 24.4, 4],
          [21, 24.4, 4],
          [34, 11.1, 3],
        ],
      },
    ],
  ],
} satisfies StreetStudy
