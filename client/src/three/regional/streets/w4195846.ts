import type { StreetStudy } from '../streetStudies'

// Follow the mapped Institute of Astronomy path north from the observatory
// at b4224293. EA 2022 composite eaves and crest estimates, with no fit
// at Flavaill, Crombie or the shed. Their heights, the pattern of doors and
// windows, roof plant and secondary sides throughout are estimates.
// The 2025–26 Institute site plan identifies the two groups of laboratories.
// https://www.ast.cam.ac.uk/sites/default/files/phd_handbook_2025-26.pdf#page=35
export default {
  blocks: [
    // West of the path, the T-shaped Wolfson Building. The east entrance
    // faces the head of w137226487, rather than the rear service road.
    [
      'w23438977',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 7.5,
        wall: 'brick:#b28a63',
        cover: 'felt',
        parapet: 0.24,
        frame: '#465456',
        trim: '#424d50',
        glazing: 'top',
        canopy: 'slab',
        slab: '#8f9087',
        walls: {
          0: ['WggW', 'WXDW'],
          1: ['WsWW'],
          2: ['WWWWWWWWW'],
          3: ['.ss.', '.LL.'],
          4: ['WWWgWWWWW'],
          6: ['ss.'],
          7: ['WWWWWWWWWW', 'WWW.WW.WWW'],
        },
        sizes: { W: [2.63, 1.72, 3] },
        piers: 0.095,
        bands: [
          [3.56, 0.26, 'render:#c6bca7'],
          [6.91, 0.18, 'render:#cbc3ae'],
        ],
        plant: [
          [6.5, 12, 4.5, 3.1, 1.18],
          [34.4, 21.4, 5.6, 2.4, 1.06],
        ],
      },
    ],
    [
      'w119245554',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 6.41,
        roof: 'flat',
        wall: 'brick:#b0916d',
        frame: '#41484e',
        walls: {
          0: ['WWWWgWWWWW', 'WWWWDWWWWW'],
          1: ['.WWss'],
          4: ['WWWWWWWWW', 'W.WW.WW.W'],
          5: ['sWs', 'sLL'],
        },
        parapet: 0.18,
        bands: [[3.2, 0.26, 'zinc:#778181']],
        glazing: 'top',
        canopy: 'slab',
      },
    ],
    [
      'w137226439',
      'store',
      {
        front: 1,
        eaves: 3.38,
        ridge: 4.29,
        roof: 'mono',
        wall: 'gault:#bda581',
        cover: 'zinc:#848887',
        walls: { 1: ['sDWW'], 0: ['.s'], 3: ['WWs.'], 2: ['L'] },
        frame: '#566363',
      },
    ],
    [
      'w23438972',
      'store',
      {
        front: 1,
        eaves: 3.4,
        ridge: 5.4,
        roof: 'gable',
        wall: 'brick:#b98763',
        cover: 'concrete:#677076',
        walls: { 1: ['wWWw.DWWwW'], 2: ['.GL.'], 3: ['ss.ww.ww.s'], 0: ['w.'], 4: ['.w'] },
        roofLights: 5.8,
        frame: '#d6d7c9',
        door: '#30484a',
        piers: 0.11,
        glazing: 'top',
        overhang: 0.29,
      },
    ],
    // Southeast side of the path. The 1989 Greenwich House complex,
    // refurbished in 2014. The glazed north entrance faces w119245477.
    // https://www.bedwell.uk.com/greenwich-house-cambridge
    // https://www.ast.cam.ac.uk/about/history
    [
      'w137226441',
      'store',
      {
        front: 17,
        floors: 2,
        eaves: 6.7,
        ridge: 9.2,
        roof: 'hip',
        cover: 'slate:#646a6a',
        wall: 'brick:#b97c58',
        bars: [
          { edge: 17, deep: 20.34, more: [0.37, 7.38], crown: 4.4 },
          { edge: 19, deep: 9.5, more: [0.42, 0.42], ridge: 8.46, roof: 'gable', ridges: 'across' },
          { edge: 20, deep: 8.6, more: [0.3, 0.44], ridge: 8.5 },
          { edge: 24, deep: 14.7, more: [4.66, 65.9], ridge: 8.98 },
          { edge: 11, deep: 15.9, more: [0.4, 27.93], ridge: 9.13 },
          { at: [7.6, 46, 79.2, 95], ridge: 8.66 },
          { edge: 6, deep: 13.1, more: [0.46, 0.42], ridge: 8.33 },
        ],
        frame: '#425358',
        door: '#306664',
        usual: ['W'],
        pitch: 3.56,
        walls: {
          0: ['WWWW'],
          1: ['WW...W'],
          9: ['WWWWWgWWWWWW'],
          10: ['sWsW'],
          11: ['WWWWWWWWWW..', 'WWWWWWWWWWLL'],
          17: ['WWWWWWWWgXgW', 'WWWWWWWWXDXW'],
          19: ['gF'],
          20: ['WWWWWgW'],
          28: ['WWWWWWWWWW', 'WWW.WWWsWW'],
        },
        sizes: { W: [2.35, 1.62, 3] },
        bands: [[3.22, 0.125, 'gault:#d5bb92']],
        glazing: 'top',
        // The main entrance facing the car park has no canopy or recess.
        // https://www.accessable.co.uk/university-of-cambridge/madingley-rise/access-guides/greenwich-house
        canopy: 'none',
        overhang: 0.28,
        solar: 10,
      },
    ],
    // Garden cottage and its small, separate lean-to.
    [
      'w137226440',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 5.8,
        ridge: 7.7,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#cba879',
        cover: 'slate:#65666a',
        walls: { 0: ['ww', 'dw'], 1: ['.s', '..'], 2: ['ww', 'ws'], 3: ['s.', '..'] },
        door: '#305f8c',
        glazing: 'bars',
        lintel: 'brick:#ab6d53',
        stacks: [[0.67, 3.61, 2]],
        overhang: 0.21,
      },
    ],
    [
      'w137226456',
      'store',
      {
        front: 2,
        eaves: 2.36,
        ridge: 3.12,
        roof: 'mono',
        wall: 'plank:#604e41',
        cover: 'felt',
        walls: { 2: ['d.'] },
        door: '#544b41',
      },
    ],
    // At the north bend. A slate rainscreen to the fossil store and
    // brickwork to the lower wing. The surface range spans both roof levels.
    // https://www.cupapizarras.com/usa/projects/colin-forbes-building-cambridge-university/
    [
      'w877587871',
      'store',
      {
        front: 2,
        floors: 2,
        eaves: 8.8,
        roof: 'flat',
        wall: 'brick:#af7853',
        cover: 'felt',
        parapet: 0.2,
        bars: [
          { at: [-1, 24, -0.5, 32.8], eaves: 4.1 },
          { at: [23, 43.2, -0.5, 26.1], eaves: 9.62 },
        ],
        walls: {
          1: ['.sssss'],
          2: ['..WgWW.'],
          4: ['gD'],
          6: ['..s..', '.GL..'],
          7: ['..ss..', '......'],
          8: ['....'],
          21: ['.LL.'],
        },
        clad: { 6: ['a'], 7: ['a'], 8: ['a'] },
        finishes: { a: 'tile:#484d50' },
        frame: '#3d484b',
        door: '#475052',
        canopy: 'slab',
        trim: '#505452',
        piers: 0.075,
      },
    ],
    [
      'w119245470',
      'store',
      {
        front: 3,
        eaves: 3,
        ridge: 4.9,
        roof: 'gable',
        cover: 'concrete:#898b84',
        wall: 'brick:#ab8d69',
        walls: { 3: ['WWWWDWWWW'], 2: ['.GW.s'], 1: ['w.ww.ww.w'], 0: ['WsW.W'] },
        trim: '#5b6263',
        glazing: 'top',
        frame: '#dfdfd7',
        piers: 0.088,
      },
    ],
  ],
} satisfies StreetStudy
