import type { StreetStudy } from '../streetStudies'

// Gusto Mills, at the fork into w119245417 and w119245434. The East West
// Rail 2019 consultation address list places the former shop in this yard.
// https://assets.eastwestrail.co.uk/public/MediaObjectFiles/d34371e0a7/Postcode-informaiton-2019-public-consultation.pdf#page=85
// OSM 16 Dec 2026 has a gable and two levels at w151609816. The EA 2022
// composite (flight unknown) gives 3.6/7 m, so put the second level under
// the roof. The L-shaped neighbour measures 5.8/7.1 m. The other three heights,
// finishes, door positions and roof ends are estimates. No current occupier
// assumed. The service aprons are drawn with the hotel grounds.
export default {
  blocks: [
    [
      'w151609816',
      'store',
      {
        front: 4,
        eaves: 3.6,
        ridge: 7,
        roof: 'gable',
        cover: 'concrete:#60574c',
        wall: 'brick:#ac8062',
        bands: [[0.35, 0.25, 'brick:#886653']],
        piers: 0.12,
        overhang: 0.25,
        trim: '#4a4c49',
        frame: '#414844',
        door: '#384d47',
        canopy: 'hood',
        roofLights: 5.3,
        bars: [
          { edge: 4, deep: 11.8, more: [0.45, 0.3] },
          { edge: 2, deep: 9, roof: 'lean', eaves: 3.15, ridge: 4.7 },
        ],
        walls: {
          0: ['.s.s.s.'],
          1: ['.'],
          2: ['Ls'],
          3: ['..w..', 'XXDXX'],
          4: ['WWXDXWGG'],
          5: ['.w.', 's.s'],
        },
        widths: { 4: [1, 1, 1, 0.85, 1, 1, 1.2, 1.2] },
      },
    ],
    [
      'w151609822',
      'store',
      {
        front: 1,
        floors: 2,
        eaves: 5.8,
        ridge: 7.1,
        roof: 'gable',
        cover: 'plain:#755748',
        wall: 'gault:#bfaa87',
        lintel: 'brick:#99644c',
        frame: '#ece4d6',
        door: '#3d4b43',
        overhang: 0.23,
        bars: [
          { edge: 2, deep: 4.9 },
          { edge: 6, deep: 6.6, ridge: 6.87 },
        ],
        walls: { 0: ['s'], 1: ['ww', 'dw'], 2: ['.ww.'], 3: ['.n'], 5: ['w.'], 6: ['ww'], 7: ['wn', 'ws'] },
      },
    ],
    [
      'w151609807',
      'store',
      {
        front: 3,
        roof: 'gable',
        ridges: 'across',
        eaves: 3.4,
        ridge: 5.1,
        wall: 'plank:#726b59',
        cover: 'zinc:#716f66',
        trim: '#514e44',
        garageDoor: '#5d6355',
        walls: { 0: ['s.s'], 1: ['.s.'], 2: ['...'], 3: ['GGd'] },
        widths: { 3: [1.1, 1.1, 0.56] },
      },
    ],
    [
      'w151609814',
      'store',
      {
        front: 0,
        eaves: 3.25,
        ridge: 4.95,
        roof: 'gable',
        wall: 'brick:#a47c5d',
        upper: 'plank:#6d6556',
        cover: 'concrete:#6b655c',
        garageDoor: '#706659',
        door: '#5a594e',
        piers: 0.1,
        walls: { 0: ['GGdWW'], 1: ['.ss'], 2: ['.s.s.'], 3: ['s.L'] },
        widths: { 0: [1.2, 1.2, 0.55, 1, 1] },
      },
    ],
    [
      'w1308649306',
      'store',
      {
        front: 0,
        eaves: 2.38,
        ridge: 3.63,
        roof: 'gable',
        wall: 'plank:#635c50',
        cover: 'zinc:#676965',
        door: '#454d44',
        trim: '#514e47',
        walls: { 0: ['Ls.L'], 1: ['.'], 2: ['.s.'], 3: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
