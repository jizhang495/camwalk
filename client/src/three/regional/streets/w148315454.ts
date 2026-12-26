import type { StreetStudy } from '../streetStudies'

// Two unnamed buildings just east of the drive to the chapel. OSM outlines
// on b4224293. EA 2022 composite gives 4.5 m for the larger L. The narrower
// roof, brick colours, storage bays and all openings are estimates.
export default {
  blocks: [
    [
      'w148247794',
      'store',
      {
        front: 0,
        eaves: 4.5,
        head: 3.15,
        wall: 'brick:#866956',
        door: '#4e5c53',
        parapet: 0.14,
        cover: 'felt:#676862',
        walls: { 0: ['wDLw'], 1: ['sw'], 2: ['L.'], 3: ['ssss.'], 4: ['..ss.'], 5: ['sL.'] },
      },
    ],
    [
      'w148247798',
      'store',
      {
        front: 0,
        eaves: 2.8,
        ridge: 3.36,
        roof: 'mono',
        cover: 'zinc:#687375',
        wall: 'plank:#856a54',
        door: '#4d514b',
        walls: { 0: ['LLLLL'], 2: ['..s.s'] },
      },
    ],
  ],
} satisfies StreetStudy
