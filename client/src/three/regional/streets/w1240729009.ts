import type { StreetStudy } from '../streetStudies'

// Filling-station and industrial plots on the east side, identified in
// the De Freville appraisal §5.77 (2020) and Dec 2026 OSM. Leave uses
// and operators unsigned. Heights from the EA 2022 composite. The two
// narrow matching footprints suggest twin service bays with a common
// party wall. Openings and roof covering estimated throughout.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
export default {
  blocks: [
    [
      // Single high workshop bay, with 3.8 m vehicle shutters.
      'w131416876',
      'store',
      {
        front: 0,
        roof: 'gable',
        ridges: 'across',
        eaves: 5.2,
        ridge: 7.4,
        cover: 'zinc:#787a7a',
        wall: 'zinc:#babbb5',
        base: 'brick:#976850',
        frame: '#435159',
        garageDoor: '#697b81',
        trim: '#49545a',
        roofLights: 5.6,
        walls: { 0: ['GGGX'], 1: ['.ss.ss.'], 2: ['wwsww'], 3: ['.'] },
        sizes: { G: [3.56, 3.8, 0], s: [1.56, 0.87, 2] },
      },
    ],
    [
      'w179632987',
      'store',
      {
        front: 7,
        roof: 'hip',
        eaves: 3.4,
        ridge: 4.3,
        wall: 'brick:#aa7458',
        cover: 'zinc:#605f5d',
        trim: '#e0ddd2',
        frame: '#495455',
        bars: [
          { edge: 6, deep: 10.86, more: [6.6, 0.34] },
          { edge: 8, deep: 18.44, more: [0.24, 4.28] },
          { edge: 13, deep: 8.09, more: [10.3, 0.23], roof: 'lean', eaves: 3.42, ridge: 4.17 },
        ],
        bands: [[3.1, 0.36, 'render:#e8e5d9']],
        door: '#42505b',
        canopy: 'none',
        walls: {
          0: ['L'],
          3: ['.L'],
          4: ['ww'],
          6: ['XXXDXX'],
          7: ['XXwX'],
          8: ['.'],
          10: ['s.'],
          11: ['w.s'],
          13: ['nL.'],
        },
      },
    ],
    [
      // Three adjacent 1.35 m strips centre a 4.05 m apron on each
      // shutter. The uphill ends follow the bend on w42287830, tucking
      // under the raised flags at the 4.43 m back line. Width estimated.
      'w179632998',
      'store',
      {
        front: 0,
        roof: 'gable',
        ridges: 'across',
        eaves: 4.07,
        ridge: 5.57,
        cover: 'zinc:#716f68',
        wall: 'brick:#98674f',
        garageDoor: '#8b9696',
        sizes: { G: [3.6, 3.1, 0] },
        walls: { 0: ['G'], 2: ['G'], 3: ['.ss.'] },
        paths: [
          [
            [1.35, -0.02],
            [1.35, -10.8],
          ],
          [
            [2.7, -0.02],
            [2.7, -10.4],
          ],
          [
            [4.05, -0.02],
            [4.05, -10],
          ],
        ],
      },
    ],
    [
      'w1425812830',
      'store',
      {
        front: 0,
        roof: 'gable',
        ridges: 'across',
        eaves: 4.07,
        ridge: 5.57,
        cover: 'zinc:#716f68',
        wall: 'brick:#98674f',
        garageDoor: '#8b9696',
        sizes: { G: [3.6, 3.1, 0] },
        walls: { 0: ['G'], 1: ['.ss.'], 2: ['G'] },
        paths: [
          [
            [1.35, -0.02],
            [1.35, -9.12],
          ],
          [
            [2.7, -0.02],
            [2.7, -8.63],
          ],
          [
            [4.05, -0.02],
            [4.05, -8.14],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
