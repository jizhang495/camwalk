import type { StreetStudy } from '../streetStudies'

// Causewayside, 1930s. The 2016 Fen Causeway appraisal describes the
// flat parapet with pantile coping and three-storey white bays set
// against brown brick. The companion range turns along the leat.
// https://www.greatercambridgeplanning.org/media/1498/historic-core-appraisal-2016-fen-causeway.pdf
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf
// OSM alignment and EA 2022 height. Window rhythm, stair placements and
// bay projections are estimates. The walking plan uses splays under
// the curved bows of each building.
// The service way meets a change in wall angle. Keep the passage
// inside the straight eastern stretch, slightly east of the survey node
// at (-231.8, 642.2). Its precise width and clear height are unknown.
export default {
  blocks: [
    [
      'w87043727',
      'cityFlats',
      {
        front: 6,
        eaves: 8.6,
        ridge: 8.6,
        floors: 3,
        wall: 'render:#eee9dc',
        cover: 'pantile:#90513b',
        frame: '#e9e8df',
        trim: '#804631',
        parapet: 0.42,
        door: '#394846',
        balcony: [0.78],
        canopy: 'slab',
        usual: ['wWw'],
        pitch: 3.39,
        // Five six-flat staircases here and two on the rear range.
        // https://www.darwin.cam.ac.uk/study/accommodation/flats/
        // Match the rows either side of the red door and the turn east in
        // N Chadwick, 12 March 2016, Geograph 5024288 and 5024289.
        bay: [3.08, 0.58],
        finishes: { b: 'brick:#875a43', r: 'brick:#ae7a62:#c9b9a8:0.86' },
        clad: { 1: ['r'], 2: ['r'], 5: ['r'], 6: ['r'] },
        usualClad: ['b'],
        streetClad: ['b'],
        sizes: { w: [1.44, 1.36, 2], W: [2.21, 1.42, 3], T: [3.54, 2.54, 0] },
        paths: false,
        walls: {
          1: ['WCWnWC', 'TCWDWC'],
          2: ['.sw'],
          3: ['wWgwww', 'wWDwww'],
          4: ['wwgwWwwwgwWwwgwww', 'wwDwWwwwDwWwwDwww'],
          5: ['w..'],
          6: ['wnwCCCCnCCCCnCCCwnw', 'wDwCCCCDCCCCDCCCwDw'],
        },
        widths: {
          // Keep the existing T opening and total exactly. Fit the
          // eastern bows between the passage and end wall.
          1: [3.98, 3.28, 2.44, 2.45, 2.44, 3.28],
          2: [2.37, 3.19, 3.58],
          6: [3.05, 3.1, 3.15, ...Array(13).fill(3.325), 4.3, 3.95, 4.76],
        },
        bands: [[8.51, 0.19, 'tile:#894c37']],
      },
    ],
    [
      'w119612809',
      'cityFlats',
      {
        front: 3,
        eaves: 8.6,
        ridge: 8.6,
        floors: 3,
        wall: 'render:#eee9dc',
        cover: 'pantile:#90513b',
        frame: '#e9e8df',
        trim: '#804631',
        parapet: 0.42,
        door: '#394846',
        balcony: [0.78],
        canopy: 'slab',
        usual: ['wWw'],
        pitch: 3.39,
        // Mr Ignavy, 1 Aug 2023, https://www.geograph.org.uk/photo/7559601
        // Allow a strip of brick between the central bows. Split the spare
        // width either side of the 2.51 m rear bow to keep the entrances fixed.
        bay: [3.08, 0.58],
        widths: {
          1: [3.49, 3.09, 3.49, 3.49, 3.89, 3.89, 3.49, 3.49, 3.09, 3.49],
          3: [3.49, 3.49, 3.49, 3.88, 2.71, 3.88, 3.49, 3.49, 3.49, 3.49],
        },
        finishes: { b: 'brick:#875a43', r: 'brick:#bc957f:#d2c4ba:0.86' },
        clad: { 1: ['r'] },
        usualClad: ['b'],
        streetClad: ['b'],
        sizes: { w: [1.44, 1.36, 2], W: [2.21, 1.42, 3], T: [3.54, 2.54, 0] },
        paths: false,
        walls: { 0: ['Www'], 1: ['CWnWCCWnWC'], 2: ['wnw'], 3: ['wWgwCwwgwW', 'wWDwCwwDwW'] },
        bands: [[8.51, 0.19, 'tile:#894c37']],
      },
    ],
  ],
} satisfies StreetStudy
