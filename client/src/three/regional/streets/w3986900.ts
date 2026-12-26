import type { StreetStudy } from '../streetStudies'

// Cutter Ferry Lane behind the boathouses. Four storeys on the Dec
// 2026 map, flat 10.9 m EA return. The 7.5 m stepped south fronts read
// as separate flats. Entries, railing and brick colours are estimates.
export default {
  blocks: [
    [
      'w170216404',
      'cityFlats',
      {
        front: 7,
        eaves: 10.9,
        ridge: 10.9,
        floors: 4,
        wall: 'brick:#ad825f',
        frame: '#eeeae3',
        gutter: '#493f38',
        parapet: 0.21,
        rail: '#59534b',
        balcony: [0.87],
        slab: '#d8d1c1',
        pitch: 3.75,
        sizes: { W: [2.52, 1.32, 3], w: [1.35, 1.28, 2] },
        usual: ['.'],
        canopy: 'none',
        walls: {
          1: ['WB', 'WW'],
          3: ['BW', 'WW'],
          7: ['g', 'D'],
          9: ['WB', 'WW'],
          11: ['BW', 'WW'],
          13: ['WB', 'WW'],
          14: ['.ss.'],
          15: ['wnW'],
          17: ['Wnw'],
          19: ['wwn'],
          20: ['s'],
          22: ['ng', 'nD'],
          23: ['Wnw'],
          25: ['wn'],
          27: ['wnW'],
          28: ['.s.'],
          29: ['BW', 'WW'],
        },
      },
    ],
    // Small stores at Cutter Ferry Path and Eights Marina. Only the latter
    // has a measured roof, and neither is identified as a public entrance.
    [
      'w1246836228',
      'store',
      {
        front: 2,
        eaves: 2.36,
        ridge: 2.72,
        roof: 'lean',
        wall: 'plank:#726150',
        cover: 'felt:#5f5c57',
        walls: { 2: ['L.'] },
      },
    ],
    [
      'w1246837246',
      'store',
      {
        front: 1,
        eaves: 3.4,
        ridge: 5.3,
        roof: 'gable',
        ridges: 'across',
        wall: 'board:#ddd8c9',
        cover: 'plain:#74594b',
        trim: '#e1dccc',
        frame: '#4a5d65',
        door: '#2c4359',
        walls: { 0: ['Ww'], 1: ['dw'], 2: ['ws'], 3: ['W'] },
      },
    ],
  ],
} satisfies StreetStudy
