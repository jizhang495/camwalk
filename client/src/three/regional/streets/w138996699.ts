import type { StreetStudy } from '../streetStudies'

// Between the west drive and Selwyn Gardens. North entrance range,
// two long wings and splayed rear bay at Tyndale House traced from OSM.
// Heights from the EA 1 m composite where present. Tile, red brick,
// dormers, light patterns and entrances are estimates informed by the
// 2011 West Cambridge Conservation Area Appraisal, pp 29–32.
// https://www.greatercambridgeplanning.org/media/qr1e3jq4/west-cambridge-conservation-area-appraisal.pdf
export default {
  blocks: [
    [
      'w138155517',
      'gardenCourt',
      {
        front: 25,
        floors: 2,
        eaves: 7.1,
        ridge: 10.7,
        wall: 'brick:#ad6b4d',
        cover: 'plain:#744837',
        glazing: 'bars',
        frame: '#eee8da',
        head: 2.53,
        sizes: { w: [1.25, 1.64, 2], W: [1.91, 1.64, 3] },
        lintel: 'brick:#954931',
        bands: [
          [0.54, 0.15, 'brick:#884b38'],
          [3.41, 0.12, 'brick:#bc7650'],
        ],
        door: '#2f4546',
        usual: ['.'],
        walls: {
          3: ['www'],
          9: ['ww'],
          14: ['ww'],
          15: ['ww'],
          16: ['www'],
          17: ['ww'],
          19: ['wwwWwww', 'wwwdwww'],
          20: ['w.wWw'],
          23: ['wwwwwww', 'wwwDwww'],
          25: ['wwwwwwwwww', 'wWwwDwwwWw'],
          26: ['wwnw'],
          27: ['wn'],
        },
        bars: [
          { at: [-24.1, 0.22, -2.67, 13.44] },
          { at: [-0.26, 30, 0, 14.04], ridge: 10.45 },
          { at: [-6.9, 4.28, 7.64, 20.93], ridges: 'across' },
          { turret: [-1.26, 18.24, 5.63], sides: 6, ridge: 10.82 },
        ],
        gablets: [
          [23, 0.5, 5.15, 2.7],
          [25, 0.16, 4.33, 2.34],
          [25, 0.85, 4.33, 2.34],
        ],
        stacks: [
          [-18.27, 5.32, 4],
          [-5, 5.18, 3],
          [11, 6.94, 4],
          [25, 6.9, 3],
        ],
        // Two estimated flag walks across the lawn. Start under the
        // steps on 23 and 25 and meet the south footway of w3997890,
        // 4.43 m from its centreline. The east wing stands further out.
        paths: [
          [
            [-10.935, -2.86],
            [-10.945, -7.59],
          ],
          [
            [13.464, -0.35],
            [13.447, -7.65],
          ],
        ],
      },
    ],
    [
      'w161867961',
      'gardenCourt',
      {
        front: 4,
        eaves: 8.3,
        ridge: 9.8,
        wall: 'brick:#a87153',
        cover: 'plain:#73544a',
        walls: { 4: ['wwwww', 'wdwww'], 5: ['w.ww'], 0: ['wWw'] },
        usual: ['w'],
        stacks: [[10.8, 6, 3]],
        door: '#43595b',
        paths: false,
      },
    ],
    [
      'w161867962',
      'gardenCourt',
      {
        front: 2,
        eaves: 7.7,
        ridge: 9.5,
        wall: 'brick:#af7654',
        cover: 'plain:#785344',
        walls: { 2: ['wwW', 'wdW'], 4: ['ww', 'dw'], 5: ['wnww'], 1: ['wWw'] },
        usual: ['n'],
        stacks: [
          [5.1, 5.5, 3],
          [10.55, 12.1, 4],
        ],
        door: '#374a46',
        paths: false,
      },
    ],
    [
      'w206268584',
      'councilFlats',
      {
        front: 4,
        floors: 2,
        eaves: 5.9,
        ridge: 7.9,
        wall: 'gault:#c5a57c',
        walls: { 4: ['WwW', 'WdW'], 2: ['wWww'], 3: ['wwn'], 5: ['nw'] },
        usual: ['.'],
        door: '#3f474c',
        paths: false,
      },
    ],
    [
      'w161868331',
      'gardenCourt',
      {
        front: 2,
        floors: 2,
        eaves: 6.81,
        ridge: 10.15,
        wall: 'brick:#a35a46',
        cover: 'plain:#71483e',
        glazing: 'bars',
        walls: { 2: ['wwww', 'wDww'], 1: ['wwwwn'], 3: ['w.ww..wnw'], 4: ['www'] },
        usual: ['w'],
        gablets: [[2, 0.74, 4.8, 2.4]],
        stacks: [
          [5.1, 5.46, 4],
          [5.1, 13.04, 4],
          [7.19, 22.36, 3],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
