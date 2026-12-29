import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// North path, Homerton. OSM 16 Dec 2026 and EA composite ranges on
// each mapped volume. Cavendish uses the red brick and Bath dressings
// in Woodcock (2023). The 2024.1 college plan distinguishes the two
// lawn doors, the Great Hall and Queen’s Wing. Window counts, chimneys,
// roof junctions, wing colours and service elevations are estimates.
// https://www.esc.cam.ac.uk/files/woodcock2023buildingstones.pdf#page=6
// https://www.homerton.cam.ac.uk/sites/default/files/2025-02/homerton_site_plan_2025.pdf
const cavendish: BlockOptions = {
  floors: 4,
  roof: 'gable',
  overhang: 0.14,
  parapet: 0,
  wall: 'brick:#aa5c48',
  cover: 'slate:#595866',
  frame: '#ded0b8',
  lintel: 'render:#dbc6a5',
  sill: '#ddcbae',
  trim: '#b5aa97',
  glazing: 'top',
  door: '#533e2d',
  usual: ['w'],
  street: ['wwn'],
  pitch: 3.28,
  sizes: { w: [1.39, 1.93, 2], n: [0.81, 1.75, 1], W: [2.07, 1.88, 3] },
  bands: [
    [0.48, 0.14, 'render:#c7ae8e'],
    [3.42, 0.14, 'render:#d0b693'],
    [9.77, 0.14, 'render:#d0b693'],
  ],
  canopy: 'none',
  paths: false,
}
export default {
  blocks: [
    // No glazing against the Hall or its neighbours. The long eastern
    // range has the recessed Cavendish Door over w148114015.
    [
      'w148113981',
      'studentRooms',
      {
        ...cavendish,
        front: 5,
        eaves: 12.9,
        ridge: 16.3,
        // Marathon, 18 Sep 2011, https://www.geograph.org.uk/photo/2608795
        // The brighter right gable still reads red-brown against Bath stone.
        // Mortar tint and small warm roof tiles are estimates. Leave edge 5
        // clear for the four-light bay in blocks/w148113981.ts.
        wall: 'brick:#83422e:#9b7d62:0.85',
        cover: 'plain:#704c40',
        // The fine courses are less prominent than the projecting bay.
        bands: [
          [0.48, 0.1, 'render:#9c806b'],
          [3.42, 0.11, 'render:#af9173'],
          [6.42, 0.09, 'render:#9c806b'],
          [9.77, 0.1, 'render:#af9173'],
        ],
        widths: { 5: [3.2, 4.04, 3.2] },
        sizes: { ...cavendish.sizes, X: [1.82, 2.76, 2] },
        walls: {
          0: ['.'],
          1: ['ww'],
          2: ['wnw'],
          3: ['wnwwnw'],
          5: ['...', '...', 'n.n', 'X.X'],
          7: ['www'],
          9: ['.'],
          18: ['nnw'],
          19: ['wwn'],
          25: ['www', 'wdw'],
          27: ['.'],
          28: ['.'],
          29: ['www', 'wdw'],
        },
        // Local X follows the south door. EA P_10771 (11 Dec 2019) shows
        // the two levels of the link crossing into Queen’s Wing and a low
        // north return behind the court gable. Keep the passage solid.
        bars: [
          { at: [-23.59, 27.02, 17.6, 26.63] },
          { at: [-23.59, -16.71, 7.35, 43.41] },
          { at: [-23.59, -13.8, 17.61, 43.41] },
          { at: [-0.06, 10.45, -0.05, 26.63] },
          { at: [17.58, 27.02, 17.61, 42.05] },
          { at: [20.2, 27.02, 7.6, 42.05] },
          { at: [20.2, 35.45, 12.58, 20.25], ridge: 15.7 },
          { at: [20.2, 26.45, -0.5, 7.6], roof: 'flat', eaves: 7.15, cover: 'felt:#777675' },
          { at: [26.45, 31, -0.5, 8.9], roof: 'flat', eaves: 4.2, cover: 'felt:#777675' },
          { at: [26.95, 36.2, 20.25, 24.15], roof: 'flat', eaves: 4.7, cover: 'felt:#777675' },
        ],
        gablets: [[3, 0.46, 4.6, 2.77]],
        stacks: [
          [1.25, 12.74, 3],
          [8.7, 12.7, 3],
          [2.07, 22.55, 2],
        ],
      },
    ],
    // Harrison Drive returns, falling in height behind the hall.
    [
      'w148113978',
      'courtFlats',
      {
        ...cavendish,
        front: 6,
        eaves: 6.5,
        ridge: 11,
        floors: 2,
        gablePosts: false,
        bands: [[3.22, 0.11, 'render:#d0b693']],
        walls: { 1: ['.'], 2: ['.'], 3: ['.'], 5: ['nnww'], 6: ['wwWww', 'wwdww'] },
      },
    ],
    // No EA fit on the narrow centre bay. Carry the adjacent string
    // course through it but keep the three party walls closed.
    [
      'w148113980',
      'courtFlats',
      {
        ...cavendish,
        front: 2,
        eaves: 9.1,
        ridge: 13.22,
        floors: 3,
        bands: [[3.42, 0.14, 'render:#d0b693']],
        walls: { 0: ['.'], 1: ['.'], 2: ['wWw', 'wnw'], 3: ['.'] },
      },
    ],
    [
      'w148113982',
      'courtFlats',
      {
        ...cavendish,
        front: 2,
        eaves: 9.1,
        ridge: 13.6,
        floors: 3,
        bands: [[3.42, 0.14, 'render:#d0b693']],
        walls: { 0: ['.'], 1: ['wwwnw'], 2: ['wwWww', 'wnWnw'], 3: ['.'] },
        roofLights: 4.4,
      },
    ],
    // West of Great Hall. The tower above the east return of this
    // lawn frontage has its own masonry in blocks/w148113994.ts.
    [
      'w148113994',
      'studentRooms',
      {
        ...cavendish,
        front: 5,
        eaves: 13.1,
        ridge: 16.8,
        ground: 3.5,
        head: 2.84,
        wall: 'brick:#90583f:#a58468:0.94',
        cover: 'plain:#714f45',
        trim: '#796455',
        frame: '#806948',
        lintel: 'render:#c8a673',
        sill: '#d1b586',
        sheetFrames: true,
        sizes: { ...cavendish.sizes, n: [0.82, 1.84, 1], F: [1.08, 2.76, 1], D: [1.43, 2.96, 1] },
        bands: [
          [0.48, 0.11, 'render:#92725b'],
          [3.39, 0.11, 'render:#9c8067'],
          [6.55, 0.11, 'render:#9c8067'],
          [9.72, 0.11, 'render:#9c8067'],
        ],
        // Keep the later service range in the survey, even where it
        // obscures the older court in the 2017 Harrison Drive view.
        bars: [
          { at: [-0.04, 38.95, 0, 11.32], ridge: 16.8 },
          { edge: 12, deep: 10.15, more: [0.17, 14], eaves: 11.85, ridge: 17.05 },
          { at: [-0.05, 16.62, 15, 25.02], eaves: 11.45, ridge: 15.86 },
          { at: [6.45, 14.8, 8.4, 19.6], eaves: 11.4, ridge: 15.5 },
          { at: [-3.98, 16.62, 11.32, 27.4], roof: 'flat', eaves: 5.55 },
        ],
        walls: {
          // The planner joins edges 1 and 2. Keep the Ibberson party wall closed.
          1: ['...', 'ww.'],
          // West end from the Ibberson lawn, 20 Apr 2022. The top pair of
          // timbered dormers and end stack are detailed in cavendishRear.ts.
          4: ['wn.', 'w..', 'w.n'],
          5: ['....WwwwWwww', 'wwwwWwwwWwww', 'wwwdWwwwWwww'],
          8: ['.'],
          9: ['.'],
          // Only the end beyond w148113978 is exposed. The dormer,
          // chimney and stone dressings are in cavendishRear.ts.
          10: ['....', '.w.w', '.w.w'],
          11: ['..nFn..', '.n.F.n.', '.n.D.n.'],
          12: ['......', 'nwnwnw', 'nwnwnw'],
          13: ['....', 'wwww', 'wwww'],
          14: ['..W.', '.wWw', 'wwww'],
          15: ['www'],
          16: ['.', 'w'],
          17: ['...', 'nWn'],
          18: ['.', 'W'],
        },
        widths: {
          1: [2.89, 2.89, 6.51],
          4: [3.77, 4.5, 3.05],
          // Two pairs of casements. Preserve the third bay's door axis
          // at 2.5/11 and every opening beyond the first three bays.
          5: [0.85, 0.575, 0.575, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          10: [21.15, 2.28, 1.54, 2.48],
          11: [1.31, 1.17, 1.27, 2.62, 1.27, 1.17, 1.31],
          12: [2.1, 2.07, 3.05, 2.1, 2.9, 2.67],
        },
        gablets: [[5, 0.72, 4.15, 2.44]],
      },
    ],
    // The private tunnel w148114078 is under Cavendish alongside edge 5.
    // EA P_10771 (11 Dec 2019) shows a lower north link, a broad roof
    // crown and a low strip on the lawn side of the 2017 conversion.
    // Keep the glass on the mapped line to leave w148114020 clear.
    // https://www.homerton.cam.ac.uk/history-homerton-college
    // https://www.cambridge2000.com/cambridge2000/html/2018/P41819705.html
    [
      'w148113996',
      'studentRooms',
      {
        front: 6,
        eaves: 10.3,
        ridge: 12.2,
        roof: 'hip',
        bars: [
          { at: [3.8, 39.43, -0.05, 10.45], crown: 2.2 },
          { at: [-0.1, 3.8, -0.05, 6.6], roof: 'flat', eaves: 7.15 },
          { at: [-0.1, 3.8, 6.6, 10.45], roof: 'flat', eaves: 4.2 },
        ],
        cover: 'plain:#72594b',
        parapet: 0,
        floors: 3,
        canopy: 'none',
        wall: 'brick:#b27153',
        frame: '#e9e4d8',
        glazing: 'top',
        sill: '#d2c4ae',
        bands: [
          [3.58, 0.16, 'render:#dfd3bf'],
          [6.98, 0.13, 'render:#dfd3bf'],
        ],
        // The ends of the private spurs w148114044 and w148114020
        // project to 3.94 and 10.30 m along the east and west walls.
        widths: {
          1: [2.59, 2.7, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.23],
          6: [3.8, 2.5, 2.45, 3.1, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.34],
        },
        walls: {
          0: ['.ww.'],
          1: ['wwWwwWwwWwww', 'wdWwwwwwWwww'],
          5: ['.'],
          6: ['wwwwwgwwwwwW', 'wwXDXXXXXXXW'],
        },
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
