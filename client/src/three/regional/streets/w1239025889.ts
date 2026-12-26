import type { StreetStudy } from '../streetStudies'

// Railway service road, between its two northern spurs and the tracks.
// OSM b4224293 has no building class or operator. Retain the two low
// profiles from the EA 1 m survey (11 December 2019), with estimated
// maintenance doors, vents and flat caps facing the private service road.
export default {
  blocks: [
    [
      'w1337816000',
      'store',
      {
        front: 0,
        eaves: 3.48,
        parapet: 0.12,
        wall: 'brick:#916449',
        cover: 'felt:#595c5b',
        door: '#5d695f',
        walls: { 0: ['LL'], 1: ['.s'], 2: ['s.s'], 3: ['.'] },
        bands: [[3.15, 0.13, 'brick:#604b43']],
      },
    ],
    [
      'w1337816001',
      'store',
      {
        front: 0,
        eaves: 3.4,
        parapet: 0.1,
        wall: 'board:#838884',
        cover: 'zinc:#636968',
        door: '#515c57',
        walls: { 0: ['LLs.LL'], 1: ['.s'], 2: ['s.s.s'], 3: ['L.'] },
        bands: [[0.12, 0.35, 'render:#908d81']],
      },
    ],
  ],
} satisfies StreetStudy
