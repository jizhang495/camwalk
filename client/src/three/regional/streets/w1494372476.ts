import type { StreetStudy } from '../streetStudies'

// Gwen Raverat House. The 2023–24 Darwin handbook, p.14, shows the
// glazed stair, pitched canopy and buff/brown brick of this 1996 block
// and reports three floors of eighteen rooms each.
// https://www.darwin.cam.ac.uk/wp-content/uploads/2023/09/Accommodation-Handbook-23_24_0.pdf#page=14
// EA 2022 and OSM set the heights and stepped wings. The division of
// the eaves line into three levels, bay counts, entrance position,
// canopy material and returns around the enclosed garden are estimates.
export default {
  blocks: [
    [
      'w119612805',
      'courtFlats',
      {
        front: 21,
        eaves: 6.9,
        ridge: 10.3,
        floors: 3,
        roof: 'hip',
        bars: [
          { edge: 21, deep: 11.76, more: [0.5, 10.6] },
          { edge: 0, deep: 15.04, more: [0.6, 2.4], ridge: 10.3 },
          { edge: 2, deep: 17.15, more: [1.6, 1.6], ridge: 10.2 },
          { edge: 5, deep: 11.79, more: [0.3, 0.72], ridge: 9.44 },
          { edge: 7, deep: 10.93, more: [0.98, 0.62], ridge: 9.72 },
          { edge: 16, deep: 8.9, more: [5.29, 2.72], ridge: 9.79 },
          { edge: 10, deep: 8.4, more: [0.48, 0.49], ridge: 8.45 },
        ],
        wall: 'gault:#b69568',
        frame: '#ece8da',
        door: '#355047',
        canopy: 'gable',
        cover: 'plain:#82513e',
        pitch: 3.49,
        head: 2.01,
        gablePosts: false,
        walls: {
          0: ['wwnwwnw', 'wwdwwnw'],
          2: ['wwnw', 'wwwd'],
          16: ['wnwwn', 'wwdww'],
          17: ['wwnww', 'wwwFw'],
          21: ['wwwwwgwwwww', 'wwwwwDwwwww'],
          23: ['wwnw', 'wwww'],
        },
        usual: ['wws', 'wsw'],
        gablets: [[21, 0.5, 4.47, 2.52]],
        bands: [
          [2.27, 0.12, 'brick:#955238'],
          [4.5, 0.11, 'brick:#955238'],
        ],
        sizes: { w: [1.42, 1.32, 2], n: [0.85, 1.32, 1], D: [2.24, 2.06, 2] },
        roofLights: 6.7,
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
