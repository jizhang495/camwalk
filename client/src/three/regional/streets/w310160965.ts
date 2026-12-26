import type { StreetStudy } from '../streetStudies'

// Clifton Road, narrow range on the west side of the uphill service drive
// and two detached service buildings towards the railway. OSM outlines
// at b4224293 and Environment Agency 1 m regional survey, read 26 Dec 2026.
// w143731153 has an unusually high top return. Estimate a steep roof over
// two floors. w707588590 has a level 3.3 m roof. w1246981727 lacks a fit.
// Uses, doors, vents, subdivision and colour are uncertain.
export default {
  blocks: [
    [
      'w143731153',
      'store',
      {
        front: 0,
        eaves: 6.4,
        ridge: 9.8,
        floors: 2,
        roof: 'gable',
        cover: 'concrete:#5c5552',
        wall: 'brick:#a37058',
        frame: '#dde0db',
        door: '#305374',
        canopy: 'slab',
        walls: {
          0: ['WWwWgWWwW', 'WWwWDWWwW'],
          1: ['ss', '..'],
          2: ['w.ww.ww.w', 'L..s..s.L'],
          3: ['ww', 'Wd'],
        },
        bands: [[3.08, 0.18, 'render:#bcb4a7']],
        sizes: { W: [2.3, 1.46, 3] },
      },
    ],
    [
      'w707588590',
      'store',
      {
        front: 3,
        eaves: 3.3,
        wall: 'brick:#986957',
        cover: 'zinc:#939b99',
        walls: { 3: ['dWW.LGG'], 1: ['ss..ss.'], 0: ['.n'] },
        garageDoor: '#758693',
        door: '#594e4c',
      },
    ],
    [
      'w1246981727',
      'store',
      {
        front: 2,
        eaves: 2.95,
        roof: 'lean',
        ridge: 3.22,
        wall: 'zinc:#a4a4a1',
        cover: 'zinc:#898c89',
        walls: { 2: ['GGL.LGG'], 3: ['d.'] },
        garageDoor: '#53646b',
      },
    ],
  ],
} satisfies StreetStudy
