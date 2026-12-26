import type { StreetStudy } from '../streetStudies'

// Broadmeadows, 3 floors in OSM (Dec 2026), flat at 8.6 m in the EA
// composite. Let the mapped cutbacks form loggias. Avoid adding balconies
// over the narrow intervening strips. Window groups and colours inferred.
export default {
  blocks: [
    [
      'w170216414',
      'cityFlats',
      {
        front: 5,
        eaves: 8.6,
        ridge: 8.6,
        floors: 3,
        wall: 'gault:#b29e7d',
        frame: '#e9e5dd',
        trim: '#625d54',
        rail: '#545b5e',
        parapet: 0.23,
        slab: '#d7d0c1',
        bands: [
          [2.79, 0.17, 'render:#d8cfbd'],
          [5.64, 0.17, 'render:#d8cfbd'],
        ],
        sizes: { W: [2.35, 1.42, 3], w: [1.45, 1.38, 2] },
        usual: ['.'],
        canopy: 'hood',
        walls: {
          2: ['Wn'],
          3: ['w'],
          5: ['Wgn', 'WDn'],
          7: ['J', 'W'],
          10: ['W'],
          12: ['wn'],
          14: ['Wn'],
          17: ['ngW', 'nDW'],
          19: ['W'],
          22: ['J', 'W'],
          24: ['W'],
          26: ['WwnW'],
          27: ['w'],
          29: ['Wn'],
        },
      },
    ],
    // Freestanding low shed towards Lovers Walk. No surveyed roof.
    [
      'w170216458',
      'store',
      {
        front: 0,
        eaves: 2.56,
        ridge: 3.3,
        roof: 'gable',
        cover: 'felt:#514d48',
        wall: 'brick:#88634b',
        garageDoor: '#657064',
        walls: { 0: ['GGLs'], 2: ['.s.s'] },
      },
    ],
  ],
} satisfies StreetStudy
