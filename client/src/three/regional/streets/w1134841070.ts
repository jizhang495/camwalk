import type { StreetStudy } from '../streetStudies'

// Four small structures along the private approach to Rustat Avenue.
// OSM outlines at b4224293, read 26 Dec 2026. No EA returns in the regional
// roof table. Heights, utilitarian finishes and door leaves are estimates.
// Keep the side towards the adjacent cabin blind on w1337816025.
export default {
  blocks: [
    [
      'w1337816025',
      'store',
      {
        front: 0,
        eaves: 2.85,
        wall: 'zinc:#9ba3a8',
        cover: 'zinc:#858c8e',
        walls: { 0: ['LL.d'], 2: ['s..s'] },
        door: '#354d62',
      },
    ],
    [
      'w1337816026',
      'store',
      {
        front: 3,
        eaves: 2.65,
        wall: 'brick:#92614d',
        parapet: 0.12,
        walls: { 3: ['L'], 0: ['s'] },
        door: '#476350',
      },
    ],
    [
      'w1337816028',
      'store',
      {
        front: 0,
        eaves: 2.75,
        wall: 'brick:#a97960',
        roof: 'mono',
        ridge: 3,
        walls: { 0: ['L'] },
        door: '#5c6964',
      },
    ],
    [
      'w1337816029',
      'store',
      {
        front: 0,
        eaves: 2.6,
        wall: 'board:#657472',
        cover: 'felt:#505855',
        walls: { 0: ['d.'], 3: ['s'] },
        door: '#3d5351',
      },
    ],
  ],
} satisfies StreetStudy
