import type { StreetStudy } from '../streetStudies'

// St Chad's beside the north access. Historic England 1268364, updated
// 2023, describes the 1880s red-brick house, contrasting with the larger
// wing described in the 2011 West Cambridge appraisal, p 30.
// https://historicengland.org.uk/listing/the-list/list-entry/1268364
// Roof heights from the EA 1 m composite. The outline of the modern wing
// steps around the garden. Group its hundred returns into staggered
// ranges, no projecting bays over the paths. Window spacing, doorways,
// cladding colours and roof junctions estimated.
export default {
  blocks: [
    [
      'w157592041',
      'gardenCourt',
      {
        front: 15,
        floors: 2,
        eaves: 7.9,
        ridge: 11.4,
        roof: 'gable',
        cover: 'plain:#774d3e',
        wall: 'brick:#a65e45',
        glazing: 'bars',
        canopy: 'hood',
        door: '#2b4841',
        frame: '#efe9dc',
        lintel: 'brick:#b66b49',
        usual: ['.'],
        head: 3.02,
        sizes: { w: [1.35, 2.08, 2] },
        walls: {
          15: ['www'],
          0: ['ww'],
          2: ['wCw'],
          4: ['.'],
          6: ['wCw'],
          7: ['www'],
          9: ['ww'],
          13: ['wn'],
          14: ['wwWw.', 'wwWwD'],
        },
        bay: [3.46, 0.75],
        bars: [
          { at: [-0.15, 9.54, -0.1, 28.24], ridges: 'across' },
          { at: [-6.87, 6, 14.34, 23.3], ridges: 'along', ridge: 10.7 },
          { at: [-0.06, 10.39, 5.25, 12.8], ridges: 'along' },
          { at: [1.01, 10.61, 20.16, 28.18], ridges: 'along' },
        ],
        bands: [
          [3.82, 0.17, 'brick:#c07a55'],
          [7.62, 0.21, 'painted:#e8dec7'],
        ],
        stacks: [
          [4.6, 12.23, 5],
          [4.6, 20.72, 5],
        ],
        paths: false,
      },
    ],
    [
      'w157592037',
      'gardenCourt',
      {
        front: 33,
        floors: 4,
        eaves: 10.3,
        ridge: 14.1,
        roof: 'hip',
        cover: 'plain:#664942',
        wall: 'brick:#aa745a',
        frame: '#654336',
        pitch: 2.62,
        usual: ['w'],
        // N Chadwick, 26 October 2018, Geograph 6437831. The west
        // face has one off-centre stack of four-light windows, with a
        // dark apron between the top pair. Keep the outer pier solid.
        // The entrance turns into the recess, its precise facet estimated.
        sizes: { W: [2.04, 1.78, 4], F: [2.04, 2.08, 4] },
        widths: { 102: [3.33, 2.38, 1.4] },
        finishes: {
          b: 'brick:#cb8462:#d3b899:0.82',
          // The brown panels read as a quiet band, unlike the folded roof.
          z: 'board:#937764',
          t: 'board:#39454a',
        },
        clad: {
          102: ['ztz', 'btb', 'bbb', 'bbb'],
          0: ['z', 'b', 'b'],
          2: ['z', 'b', 'b'],
          3: ['z', 'b', 'b'],
          4: ['z', 'b', 'b'],
          5: ['z', 'b', 'b'],
          6: ['z', 'b', 'b'],
        },
        walls: {
          0: ['.'],
          2: ['.', 'X', 'X'],
          3: ['.', 'X', 'D'],
          4: ['.', 'X', 'X'],
          5: ['.', '.', 'W', '.'],
          6: ['.', '.', '.', 'W'],
          7: ['.'],
          14: ['wnw'],
          18: ['www', 'wDw'],
          24: ['wn'],
          31: ['ww'],
          33: ['wwgwwwwgww', 'wwDwwwwDww'],
          37: ['wnw'],
          55: ['ww'],
          93: ['wn'],
          102: ['.F.', '.F.', '.W.', '.W.'],
        },
        bars: [
          { at: [-53.4, -38.45, -11.85, 24.7] },
          { at: [-43, -27, 11, 24.7] },
          { at: [-32, -14.5, 7, 22.4] },
          { at: [-16, 1.8, 3.1, 19.85] },
          { at: [-5, 15, -0.5, 12.1] },
          { at: [14.5, 31.9, -1.9, 10.3] },
          // Geograph 6437831 shows a distinct low metal cap south of
          // the entrance. Estimate the short link and hip against the
          // three visible levels. The EA pair applies to the whole wing.
          { at: [-44, -31, -5.4, 3] },
          { at: [-39.05, -36.55, -8.45, -5], roof: 'flat', eaves: 8.68 },
          { at: [-36.7, -31.26, -10.54, -5.05], eaves: 8.68, ridge: 10.38, cover: 'zinc:#8e9e9e' },
        ],
        canopy: 'slab',
        door: '#4f3b34',
        paths: false,
      },
    ],
    [
      'w157592038',
      'store',
      {
        front: 0,
        eaves: 2.4,
        ridge: 2.93,
        roof: 'mono',
        wall: 'plank:#846855',
        walls: { 0: ['LLLLLL'] },
        paths: false,
      },
    ],
    // The two recent timber buildings south of the garden are described at
    // https://ateliercrescendo.ac/st-chads-cambridge/ . The ground relief
    // and survey predate these ranges. Heights and finishes are estimates.
    [
      'w1569861843',
      'studentRooms',
      {
        front: 2,
        floors: 3,
        eaves: 8.42,
        ridge: 9.82,
        roof: 'hip',
        cover: 'zinc:#6c6763',
        wall: 'brick:#b28265',
        panel: 'board:#956e56',
        usual: ['w'],
        walls: { 2: ['PPwPP', 'PPDPP'], 0: ['PwPwP'], 3: ['wPPw'], 1: ['wwww'] },
        paths: false,
      },
    ],
    [
      'w1352390822',
      'studentRooms',
      {
        front: 0,
        floors: 2,
        eaves: 5.74,
        ridge: 7.5,
        roof: 'hip',
        cover: 'zinc:#6c6763',
        wall: 'brick:#b28265',
        panel: 'board:#956e56',
        usual: ['w'],
        walls: { 0: ['PwwP', 'PwDP'], 2: ['PwwP'], 3: ['wPw'] },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
