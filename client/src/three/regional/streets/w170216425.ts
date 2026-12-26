import type { StreetStudy } from '../streetStudies'

// Rear parking for Acrefield (Dec 2026 map). Opposing banks, set by the
// 4.7–5.4 m depths. Door counts from a 2.65 m module, finishes estimated.
export default {
  blocks: [
    [
      'w170216398',
      'store',
      {
        front: 0,
        eaves: 2.61,
        ridge: 2.61,
        wall: 'brick:#9b715a',
        garageDoor: '#d9d9d3',
        walls: { 0: ['GGGGGGGGGGGGGGGGG'] },
      },
    ],
    [
      'w170216468',
      'store',
      {
        front: 2,
        eaves: 2.61,
        ridge: 2.61,
        wall: 'brick:#9b715a',
        garageDoor: '#adb5b2',
        walls: { 2: ['GGGGGGGGGGGGGGG'] },
      },
    ],
    // Small utility enclosure on the Woodvale side, use EA flat top as surveyed.
    [
      'w1377441697',
      'store',
      { front: 1, eaves: 3, ridge: 3, wall: 'brick:#af8568', door: '#475948', walls: { 0: ['.s.'], 1: ['L'] } },
    ],
  ],
} satisfies StreetStudy
