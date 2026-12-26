import type { StreetStudy } from '../streetStudies'

// Tripos Court behind the curve of Homerton Street. OSM b4224293 marks
// the drive private. MPW International Prospectus, 2024–25, residence
// photos, p. 8, for the red brick and the pale base.
// https://www.mpw.ac.uk/wp-content/uploads/2024/01/MPW_InternationalProspectus_2024-25_Revised1_WebReady.pdf#page=8
// EA 11 December 2019 range. Ridge lines on the curved part, stair bays,
// finishes and private thresholds are estimates. The use of the separate
// taller square block at the far end is uncertain.
export default {
  blocks: [
    [
      'w159692924',
      'studentRooms',
      {
        front: 18,
        floors: 3,
        eaves: 8.8,
        ridge: 11.9,
        roof: 'hip',
        cover: 'slate:#565958',
        wall: 'brick:#a36a55',
        base: 'render:#d1bd98',
        frame: '#e5dfce',
        glazing: 'top',
        trim: '#d7d4c9',
        bands: [[2.87, 0.18, 'render:#c1b192']],
        pitch: 3.2,
        usual: ['w'],
        panel: 'zinc:#626965',
        bars: [
          { edge: 20, deep: 14.2, more: [0.7, 2] },
          { edge: 18, deep: 13.9, more: [1.8, 1.4], eaves: 8.55, ridge: 10.9 },
          { edge: 16, deep: 14.6, more: [3.2, 1.3] },
          { edge: 14, deep: 14.3, more: [7.4, 8.9] },
          { edge: 13, deep: 14.6, more: [6.8, 4.3] },
          { edge: 11, deep: 14.8, more: [0.7, 2] },
        ],
        walls: {
          0: ['wwwWwwww'],
          2: ['wggw', 'wDDw'],
          9: ['wwwwWwwwwWw'],
          10: ['ww.ww'],
          11: ['wwwgwwwwgwwwww'],
          12: ['wWw'],
          13: ['www'],
          14: ['wnw'],
          15: ['wwwW'],
          16: ['wwwwwww'],
          18: ['wwgww', 'wwDww'],
          20: ['wwWwwWww'],
          21: ['.ww.'],
        },
        sizes: { w: [1.14, 1.56, 2], W: [1.93, 1.53, 3] },
        paths: false,
      },
    ],
    [
      'w159692926',
      'cityFlats',
      {
        front: 1,
        eaves: 14.6,
        floors: 5,
        wall: 'gault:#c2ad84',
        base: 'brick:#97715e',
        upper: 'zinc:#8b9191',
        parapet: 0.28,
        frame: '#494d4f',
        glazing: 'top',
        canopy: 'slab',
        walls: { 0: ['wWww'], 1: ['wwgww', 'wwDww'], 2: ['nwwn'], 3: ['wwWw'] },
        sizes: { w: [1.4, 1.55, 2], W: [2.18, 1.54, 3] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
