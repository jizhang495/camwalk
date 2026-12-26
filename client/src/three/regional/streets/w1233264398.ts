import type { StreetStudy } from '../streetStudies'

// Signal box north-east of the Hills Road bridge. Compact gabled brick
// shell with small openings facing the tracks. John Sutton, 13 Nov 2011:
// https://www.geograph.org.uk/photo/2691516
// OSM b4224293 shows one level on the main outline, but the EA 11 Dec
// 2019 fit is 11.3/16.9 m. The three bands below represent the service
// base and upper windows, not a confirmed floor count. Tints, roof runs,
// service doors and the two low ancillary buildings' openings estimated.
// The access road is private. No public arrival or route into the yard.
export default {
  blocks: [
    [
      'w45675963',
      'store',
      {
        front: 5,
        roof: 'gable',
        ridges: 'across',
        floors: 3,
        eaves: 11.3,
        ridge: 16.9,
        wall: 'brick:#966046',
        cover: 'concrete:#655a55',
        trim: '#c1baaa',
        frame: '#dad9d1',
        door: '#596260',
        bands: [
          [3.6, 0.12, 'brick:#743e33'],
          [7.39, 0.18, 'brick:#75473a'],
        ],
        walls: {
          0: ['.ss.ss.', '..s..s.', '..L....'],
          2: ['.'],
          3: ['ss.ss.s', '.......', '.......'],
          4: ['.s...s.', '.......', '..ss...'],
          5: ['.ws.sww.', '..s..s..', '.L...d..'],
        },
        sizes: { s: [0.93, 0.78, 1], w: [1.26, 1.18, 2] },
      },
    ],
    [
      'w521578233',
      'store',
      {
        front: 3,
        eaves: 3.6,
        ridge: 5.1,
        roof: 'gable',
        wall: 'brick:#a3664d',
        cover: 'concrete:#6a6261',
        door: '#4e5d53',
        walls: { 1: ['.sss.'], 3: ['dwwL'], 2: ['.s.'] },
      },
    ],
    [
      'w521578234',
      'store',
      {
        front: 0,
        eaves: 3.6,
        ridge: 5.1,
        roof: 'gable',
        wall: 'brick:#a57056',
        cover: 'concrete:#666360',
        bars: [
          { edge: 4, deep: 11.4, more: [0.5, 0.5] },
          { edge: 3, deep: 9.4, more: [0.7, 0.6] },
        ],
        walls: { 0: ['Lwsd'], 1: ['.s.'], 2: ['Ld'], 3: ['ww.ww.'], 4: ['.ss.ss.'], 5: ['L.s'] },
      },
    ],
  ],
} satisfies StreetStudy
