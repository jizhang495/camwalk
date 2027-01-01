import type { StreetStudy } from '../streetStudies'

// Homes south of Madingley Road, on the gravel drive beyond Wilberforce Road, Cambridge.
// No. 35 and the adjoining studio are drawn in places/brockStudio.ts.
// Outlines, storeys and the kind of each roof: OpenStreetMap. Eaves and ridges:
// Environment Agency 1 m lidar, December 2019.
// Estimated: brick, tiles, frames and every opening, after other houses of the road.
const brick = 'brick:#8b6452',
  tiles = 'plain:#6b4c40',
  frame = '#ece8de'

export default {
  blocks: [
    // House in an L around a drive
    [
      'w169843804',
      'councilFlats',
      {
        floors: 2,
        front: 4,
        eaves: 4.9,
        ridge: 7.6,
        roof: 'hip',
        wall: brick,
        cover: tiles,
        frame,
        bars: [
          { at: [0, 13.1, 0, 5.7], ridge: 7.2 },
          { at: [-2, 6.3, 0, 13.7] },
          { at: [0.5, 8.6, 7.5, 22.4] },
        ],
        walls: {
          4: ['W.w.W', 'W.d.W'],
          1: ['W', 'F'],
          3: ['W', 'F'],
          11: ['W.W', 'F.W'],
          9: ['w.w.w', 'w.s.w'],
          10: ['w', 'w'],
          5: ['w', 'W'],
          6: ['w.w', 'W.w'],
          0: ['.', '.'],
          2: ['.', '.'],
          7: ['w', 'w'],
          8: ['.', '.'],
        },
        paths: false,
      },
    ],
    // Flats of three storeys, with a low gable at each end
    [
      'w169843797',
      'councilFlats',
      {
        front: 0,
        eaves: 8.3,
        ridge: 9.6,
        roof: 'gable',
        wall: 'brick:#957361',
        frame,
        walls: {
          0: ['W.w.w.W.w.w.W', 'W.w.w.W.w.w.W', 'W.D.w.W.w.D.W'],
          2: ['B.w.W.w.B.w.B', 'B.w.W.w.B.w.B', 'F.w.W.w.F.w.F'],
          1: ['.w.', '.w.', '.w.'],
          3: ['.w.', '.w.', '.w.'],
        },
      },
    ],
  ],
} satisfies StreetStudy
