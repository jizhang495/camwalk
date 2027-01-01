import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// ARU, from the short Broad Street facets to the campus side.
// The Science Centre uses the three-storey Broad Street datum, a lower
// ground floor and set-back top behind it. Preserve the alternating
// solid and glazed returns, and the inward arcs of the Ashcroft range.
// https://www.aru.ac.uk/about-us/new-spaces/cambridge-new-developments/science-centre
// Science Centre opened 2018. Roof plant, dormer details and
// unphotographed doors and colours are estimates.
const faculty: BlockOptions = {
  paths: false,
  frame: '#4b4d50',
  trim: '#777777',
  wall: 'gault:#c2ad8b',
  parapet: 0.29,
  base: 'render:#b8b1a3',
  panel: 'zinc:#808686',
  sizes: { W: [2.41, 2.07, 3], P: [1.73, 2.03, 2] },
  pitch: 3.31,
  usual: ['P'],
}
// TL4555, EA 1 m composite 2022. Shared low drum line, set-back
// teaching wings and a single-height link back to the dining room.
// https://commons.wikimedia.org/wiki/File:Lord_Ashcroft_Building_at_ARU_Cambridge.jpg
const ashcroft: BlockOptions = {
  ...faculty,
  eaves: 15.02,
  ridge: 15.02,
  parapet: 0.25,
  wall: 'gault:#dacfb2',
  base: 'gault:#c5b999',
  frame: '#414854',
  head: 2.86,
  usual: ['.'],
}
export default {
  blocks: [
    [
      'w135077615',
      'studentRooms',
      {
        ...faculty,
        // Broad Street is half a floor above the offices. The 7.15 m
        // eaves rise in three pitches to the 15.3 m high ridge. Survey
        // samples (TL4555) put the side of the lab at about 13 m.
        // https://www.richardmurphyarchitects.co.uk/viewItem.php?id=7494
        front: 7,
        floors: 4,
        eaves: 12.97,
        ridge: 15.28,
        roof: 'flat',
        ground: 3.33,
        storey: 3.17,
        base: 'brick:#985946',
        wall: 'brick:#a26451',
        frame: '#282e32',
        trim: '#42474f',
        parapet: 0.25,
        cover: 'zinc:#565b64',
        bars: [
          { at: [-7, 71, -5, -0.52], eaves: 6.91, parapet: 0.09 },
          { at: [-7, 71, -0.52, 4.3], roof: 'mono', eaves: 7.491, ridge: 10.19 },
          { at: [-7, 71, 4.3, 9.58], roof: 'mono', eaves: 10.78, ridge: 12.94 },
          { at: [-7, 71, 9.58, 15.06], roof: 'mono', eaves: 13.48, ridge: 15.27 },
          { at: [-7, 71, 15.06, 16.29], eaves: 15.24, parapet: 0.09 },
          { at: [9.62, 43.94, 16.29, 20.46], eaves: 15.17, parapet: 0.12 },
          { at: [-7, 71, 16.29, 47] },
        ],
        sizes: { W: [2.8, 1.54, 3] },
        head: 2.695,
        usual: ['.'],
        walls: {
          2: ['.'],
          3: ['WnWnWnn'],
          4: ['WW.W'],
          5: ['.'],
          6: ['n.n'],
          7: ['WWgWWWWgWW', 'WWdWWWWdWW'],
          8: ['.'],
          15: ['..nnWWW.'],
          16: ['XWXXgXWXXgXX', 'XWXXDXWXXDXX'],
        },
      },
    ],
    [
      'w135077616',
      'studentRooms',
      {
        ...ashcroft,
        front: 14,
        bars: [
          { at: [-2, 55, -1, 38], eaves: 7.55, parapet: 0.17 },
          { at: [-2, 55, -1, 24.67] },
          { at: [-2, 11, 24.67, 32] },
          { at: [41.03, 55, 24.67, 38] },
        ],
        walls: {
          0: ['FF'],
          1: ['X'],
          2: ['X'],
          3: ['X'],
          4: ['X'],
          5: ['X'],
          6: ['X'],
          7: ['ggg', 'gDg'],
          12: ['.'],
          13: ['WWggWWWW', 'WWDDWWWW'],
          14: ['PPPPWPPgPPWPPPP', 'PPPPWPPdPPWPPPP'],
          15: ['WWPPWWPPWWP'],
          16: ['XggX', 'XDDX'],
        },
        plant: [
          [12, 8, 8.3, 4.73, 2.11],
          [31, 8, 9.7, 4.88, 2.21],
        ],
      },
    ],
    [
      'w1211304442',
      'studentRooms',
      {
        ...ashcroft,
        front: 3,
        bars: [
          { at: [-25, 32, -2, 65], eaves: 3.79, parapet: 0.17 },
          { at: [-25, 7.5, 18.5, 35], eaves: 7.41, parapet: 0.18 },
          { at: [-25, -12, 35, 48], eaves: 6.23 },
          { at: [-11, 17, -2, 19.66], eaves: 10.25 },
          { at: [15.2, 32, -2, 65] },
        ],
        walls: {
          0: ['n.n'],
          1: ['Wn'],
          2: ['WgW', 'WDW'],
          3: ['WWgWW', 'XXDXX'],
          4: ['WnW'],
          5: ['.'],
          6: ['.'],
          7: ['FF'],
          8: ['XX'],
          9: ['.'],
          15: ['FFgFF', 'FFdFF'],
          16: ['WgW', 'WDW'],
          17: ['WW'],
          18: ['gg', 'gD'],
          20: ['F'],
          22: ['X'],
          23: ['X'],
          24: ['X'],
          25: ['X'],
          26: ['X'],
          28: ['F'],
          31: ['XFXFXF'],
          32: ['FFggFF', 'FFDDFF'],
          33: ['.'],
          34: ['WWWW'],
        },
      },
    ],
    [
      'w1211304443',
      'studentRooms',
      {
        ...faculty,
        // Three levels face the laboratory. A short open bay shelters
        // the first two spans at the north end of the passage.
        // https://otherfabrications.com/annie-cattrell-transformation/
        front: 2,
        floors: 3,
        eaves: 8.9,
        ridge: 8.9,
        ground: 2.836,
        storey: 2.813,
        wall: 'brick:#9b5a42',
        base: 'brick:#8c4f3b',
        trim: '#766459',
        frame: '#c4b8a1',
        head: 2.155,
        parking: 2.32,
        sizes: { W: [2.631, 1.466, 2], n: [0.624, 1.662, 1], U: [6, 2.472, 0] },
        usual: ['.'],
        recesses: { 2: { deep: 0.187, sill: 0.064 } },
        widths: {
          2: [3.276, 3.367, 3.367, 3.367, 3.367, 3.661, 3.661, 3.367, 3.367, 3.367, 3.367, 0.948, 0.948, 1.827],
          4: [2.314, 2.314, 2.963, 3.649, 3.649, 3.649, 3.649, 3.649, 3.649, 3.649, 1.712],
        },
        walls: {
          0: ['WW.nn'],
          2: ['XWWWWggWWWWnn.', 'XWWWWDDWWWWXX.'],
          4: ['..WWWW..WW.', 'UU.WWW..WW.'],
          7: ['.nn.'],
          8: ['WWgWW.gWWgWW', 'WWdWW.dWWdWW'],
        },
        plant: [
          [7, 8, 11.35, 5.71, 1.93],
          [30, 12.6, 8.45, 4.39, 1.86],
        ],
      },
    ],
    [
      'w134557064',
      'councilFlats',
      {
        // The original waterworks has a gabled return. A much lower
        // clad wing meets it at the barrel of the glass stair.
        // https://woodvineblog.wordpress.com/locations/ (photo 14 May 2016)
        front: 9,
        eaves: 6.722,
        ridge: 9.986,
        floors: 2,
        ground: 3.129,
        storey: 3.106,
        paths: false,
        wall: 'gault:#c9af7c',
        cover: 'pantile:#8c5842',
        trim: '#574c3e',
        frame: '#514339',
        roof: 'flat',
        bars: [
          { at: [-2, 8.78, -1, 29], eaves: 5.785, parapet: 1.405, cover: 'zinc:#847b67' },
          { at: [5.73, 8.795, 7.36, 24.712], eaves: 7.406, parapet: 0.052, cover: 'zinc:#525e62' },
          { at: [8.766, 14.295, 11, 21.016], roof: 'gable', ridges: 'across', eaves: 6.716, ridge: 8.683 },
          { at: [8.766, 31.862, 19.69, 29.02], roof: 'hip', eaves: 6.762, ridge: 8.916 },
        ],
        glazing: 'bars',
        usual: ['w'],
        walls: { 5: ['wWwWw', 'wWDWw'], 7: ['wwnwwnwwnw', 'wdnwwnwwnw'], 8: ['wWwwWwwW'], 9: ['.'] },
      },
    ],
    [
      'w135077612',
      'studentRooms',
      {
        // Keep the measured flat roof, existing studios and paired
        // approaches. The Swinhoe view looks along the passage to edge 8.
        ...faculty,
        front: 4,
        eaves: 9.9,
        ridge: 9.9,
        floors: 3,
        wall: 'brick:#a16047',
        base: 'brick:#94523f',
        frame: '#dfdacf',
        trim: '#714335',
        sizes: { W: [1.697, 2.145, 4] },
        head: 2.72,
        glazing: 'bars',
        recesses: { 4: { deep: 0.172, sill: 0.054 } },
        usual: ['W'],
        walls: { 4: ['WWWWgWWWWgWWW', 'WWWWDWWWWdWWW'], 5: ['nWn.'], 8: ['WWWWgWWWWgWWWW', 'WWWWdWWWWdWWWW'] },
        plant: [
          [14, 5, 7, 4, 0.86],
          [34, 5, 6, 4, 0.77],
        ],
      },
    ],
    [
      'w135077613',
      'councilFlats',
      {
        // The two returns and the narrower light well at the entrance
        // have gables, all close to 14 m in the 2022 EA composite.
        // https://www.aru.ac.uk/student-life/accommodation/accommodation-in-cambridge/swinhoe-hall
        front: 7,
        eaves: 9.37,
        ridge: 14.017,
        ground: 2.94,
        storey: 3.124,
        floors: 3,
        paths: false,
        roof: 'gable',
        bars: [
          { at: [-10.69, 44.61, 0, 11.402], ridges: 'along', ridgeAt: 4.993 },
          { at: [-10.684, 0.416, -2.395, 15.297], ridges: 'across', eaves: 9.316, ridge: 14.084 },
          { at: [33.028, 44.593, -2.395, 15.297], ridges: 'across', eaves: 9.316, ridge: 13.981 },
          { at: [11.84, 21.17, -0.15, 11.46], ridges: 'across', eaves: 9.379, ridge: 14.29 },
          {
            at: [-10.684, 0.584, 14.1, 23.721],
            ridges: 'across',
            roof: 'hip',
            gableEnd: 'front',
            eaves: 6.815,
            ridge: 10.816,
          },
          {
            at: [32.918, 44.61, 14.1, 23.721],
            ridges: 'across',
            roof: 'hip',
            gableEnd: 'front',
            eaves: 6.815,
            ridge: 10.822,
          },
        ],
        wall: 'gault:#c3a883',
        base: 'brick:#9d513c',
        sizes: { w: [1.107, 1.419, 1] },
        head: 2.187,
        cover: 'slate:#5f626a',
        usual: ['w'],
        frame: '#f0e9d7',
        trim: '#dfd7c7',
        walls: {
          1: ['wwwwgwwwwww', 'wwwwdwwwwww'],
          4: ['wwwwnwwww'],
          6: ['n'],
          7: ['wwwwwggwwwww', 'wwwwwDDwwwww'],
          8: ['n'],
          9: ['nwn', 'ndn'],
          10: ['wwwwgwwww', 'wwwwdwwww'],
        },
        roofLights: 5.76,
        glazing: 'top',
        bands: [
          [2.73, 0.17, 'brick:#9b604e'],
          [5.675, 0.17, 'brick:#9b604e'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
