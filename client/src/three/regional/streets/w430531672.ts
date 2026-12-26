import type { StreetStudy } from '../streetStudies'

// Shop on the north-west edge of the Newnham Road filling station.
// https://www.cambridge2000.com/cambridge2000/html/2014/P60619066.html
// https://find.shell.com/gb/fuel/10019209-shell-newnham/en_GB
// OSM forecourt alignment, EA 2022 flat roof. Estimated glazing, service
// doors, fascia colours and vents. Leave the vehicle aisles clear.
export default {
  blocks: [
    [
      'w206376725',
      'store',
      {
        front: 0,
        eaves: 3.6,
        ridge: 3.6,
        wall: 'brick:#a88363',
        parapet: 0.21,
        frame: '#4a5051',
        trim: '#f3e9d2',
        cover: 'felt:#7d7d78',
        walls: { 0: ['XXDX'], 3: ['XX'], 5: ['.Ls...L'], 6: ['.sL'] },
        bands: [
          [2.76, 0.59, 'board:#eeeada'],
          [3.39, 0.18, 'board:#b62f23'],
        ],
        door: '#515d60',
        canopy: 'slab',
        plant: [
          [3.3, 4.2, 1.64, 1.21, 0.84],
          [6.01, 4.2, 1.42, 1.14, 0.67],
        ],
      },
    ],
  ],
} satisfies StreetStudy
