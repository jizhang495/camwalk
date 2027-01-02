import type { StreetStudy } from '../streetStudies'

// South side of Cherry Hinton Road to Hartington Grove. See the three
// building records and blocks for sources, the carved stonework, openings
// and notice boards. The EA 1 m ranges cover whole roofs, so wing heights,
// internal breaks, rear openings and the use of outbuildings are estimates.
// OSM 16 Dec 2026. The small road runs to the rear of the street frontage,
// with the separate approach to Friends from Hartington Grove itself.
export default {
  blocks: [
    // St Athanasios. The high nave runs right to Cherry Hinton Road.
    // A long tiled slope drops to the east aisle beside Hartington Grove.
    // EA 1 m returns and N Chadwick, 26 June 2021, Geograph 7163664.
    [
      'w143733426',
      'store',
      {
        front: 7,
        floors: 1,
        eaves: 6.36,
        ridge: 9.14,
        roof: 'gable',
        bars: [
          {
            at: [-3.15, 11.1, -0.05, 28.05],
            eaves: 2.92,
            rearEaves: 5.38,
            ridgeAt: 7.35,
            ridge: 9.14,
            ridges: 'across',
          },
          {
            at: [-4.17, 12.52, 11.45, 19.24],
            eaves: 6.21,
            ridge: 8.94,
            ridges: 'along',
            cover: 'agedClay:#49362b',
          },
        ],
        wall: 'brick:#714d40',
        // The nave has a dark brown cast even beside the exposed clay.
        // Keep the staggered joints and firing variation in the shared finish.
        cover: 'agedClay:#423327',
        trim: '#494037',
        overhang: 0.13,
        street: ['.'],
        usual: ['.'],
        // The side doorway and step are modelled on edge 6. Keep the
        // existing north footway between the two visible buttresses.
        paths: [
          [
            [4.2, 0],
            [4.2, -10.81],
          ],
        ],
      },
    ],
    // Hall on the Hartington Grove side of the church. No public pin.
    [
      'w172228389',
      'store',
      {
        front: 0,
        eaves: 4.86,
        ridge: 6.93,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#ab6c50',
        cover: 'plain:#765041',
        trim: '#ddd0b4',
        walls: { 0: ['wDw'], 1: ['wwwwww'], 2: ['nw.'], 3: ['wWwwWw'] },
        sizes: { w: [1.28, 1.86, 2] },
        head: 3.05,
        canopy: 'slab',
        door: '#3b474f',
      },
    ],
    // Meeting room at the front right. Former house and stair behind
    // the recess, yellow single-pitch extension at the north-west.
    [
      'w143733420',
      'store',
      {
        front: 4,
        floors: 2,
        eaves: 5.56,
        ridge: 7.64,
        roof: 'hip',
        wall: 'brick:#ae7055',
        upper: 'render:#e1d9c7',
        cover: 'plain:#775444',
        bars: [
          { at: [-7.52, 0.35, 6.56, 14.42] },
          { at: [-0.04, 8.05, -0.03, 10.22], roof: 'gable', ridges: 'across', eaves: 3.42, ridge: 5.98 },
          { at: [7.6, 10.47, 2.58, 7.69], roof: 'lean', eaves: 2.85, ridge: 3.61 },
          { at: [0, 4.6, 8.9, 14.23], roof: 'flat', eaves: 5.48 },
          { at: [-8.9, -0.35, 13.8, 21.65], roof: 'mono', eaves: 3.02, ridge: 4.08, cover: 'zinc:#736f64' },
        ],
        door: '#374942',
        canopy: 'slab',
        frame: '#ede7d7',
        glazing: 'top',
        walls: {
          1: ['ww', 'nw'],
          2: ['wwn', 'wDw'],
          3: ['..', 'WW'],
          4: ['...', 'WWW'],
          7: ['..', 'ww'],
          9: ['.', 's'],
          10: ['.', 'w'],
          11: ['w', 'w'],
          12: ['ww', 'wn'],
          14: ['.', 'w'],
          16: ['..', 'ww'],
          17: ['..', 'Ww'],
        },
        clad: { 14: ['y'], 16: ['y'], 17: ['y'] },
        finishes: { y: 'gault:#c3ac80' },
        paths: [
          [
            [-3.65, 6.78],
            [-3.65, -2],
          ],
        ],
      },
    ],
    // Constitutional Club. Its old villa continues into the other half
    // as a separate footprint at no. 146. Keep their shared wall blind.
    // Edge 5 retains the square-headed club windows. The arched villa,
    // stone entrance, pediment and projecting bay are in w172228374.ts.
    // https://www.geograph.org.uk/photo/7831969
    [
      'w172228374',
      'store',
      {
        front: 5,
        floors: 2,
        eaves: 6.62,
        ridge: 9.12,
        roof: 'gable',
        bars: [
          { at: [0, 6.5, 0, 9.45], ridges: 'along' },
          { at: [6.05, 17.73, 0, 20.05], roof: 'flat', eaves: 6.64, parapet: 0.48 },
          { at: [0, 3.38, 8.4, 19.07], eaves: 4.56, ridge: 6.1, ridges: 'across' },
        ],
        wall: 'gault:#a99472',
        cover: 'slate:#626062',
        trim: '#d8cdb6',
        door: '#34494c',
        usual: ['w'],
        street: ['.'],
        canopy: 'none',
        head: 2.85,
        ground: 3.23,
        glazing: 'top',
        frame: '#dfdace',
        sizes: { w: [1.056, 1.607, 2] },
        walls: { 5: ['..wwwww', '..w.www'], 8: ['wwwW', 'wwLw'], 0: ['nnn', 'nww'], 3: ['w', 's'] },
        widths: { 5: [2.67, 3.66, 2.39, 2.47, 2.57, 1.76, 1.85] },
        // The whole yard is paved. Keep the straight approach clear
        // between the cycle stands and the street-food trailer.
        paths: false,
      },
    ],
    [
      'w172228395',
      'store',
      {
        front: 3,
        eaves: 6.83,
        ridge: 9.17,
        roof: 'gable',
        ridges: 'along',
        floors: 2,
        wall: 'gault:#bfaa87',
        cover: 'slate:#595d62',
        trim: '#dcd6c9',
        frame: '#373d44',
        bars: [
          { at: [0, 6.72, 0, 9.36] },
          { at: [2.9, 6.76, 8.86, 19.1], ridges: 'across', eaves: 5.59, ridge: 7.1 },
        ],
        walls: { 3: ['www', 'XXD'], 0: ['wwn', 's.w'], 2: ['n', 's'], 4: ['..', '..'] },
        sizes: { w: [1.29, 1.61, 2] },
        canopy: 'slab',
      },
    ],
    // Flats, old shops and neighbouring wings. The 2017 planning
    // report confirms a counter at no. 146, not its current occupant.
    [
      'w173294295',
      'gardenCourt',
      {
        front: 3,
        floors: 2,
        eaves: 6.96,
        ridge: 9.5,
        wall: 'gault:#c6ad7e',
        cover: 'slate:#5b5e64',
        walls: { 3: ['wwww', 'WwDw'], 2: ['.', '.'], 1: ['nwn', 'wss'] },
        lintel: 'brick:#945942',
        glazing: 'top',
        usual: ['w'],
      },
    ],
    [
      'w172228393',
      'cityFlats',
      {
        front: 5,
        eaves: 10.37,
        parapet: 0.24,
        ground: 2.79,
        wall: 'gault:#c9b898',
        panel: 'zinc:#6f7577',
        upper: 'zinc:#85898b',
        walls: { 5: ['FwPwF', 'WwDwW'], 1: ['JFJ', 'wFw'], 2: ['wnw', 'wss'] },
        usual: ['wn'],
      },
    ],
    [
      'w172228391',
      'store',
      {
        front: 2,
        eaves: 3.57,
        ridge: 5.5,
        roof: 'gable',
        wall: 'brick:#9b7155',
        cover: 'concrete:#685850',
        walls: { 2: ['GwD'], 1: ['wswss'], 3: ['sssws'], 0: ['s.w'] },
        garageDoor: '#656967',
        door: '#415450',
      },
    ],
  ],
} satisfies StreetStudy
