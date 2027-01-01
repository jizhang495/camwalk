import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Bradmore Street. Place the older, pale terrace across the narrow
// walk from the church, with the college elevation and its glazed
// links on the far side. Service backs face Bradmore Lane.
// Kite appraisal, 2014, East Road and Petersfield, pp. 43–45.
// https://www.greatercambridgeplanning.org/media/zjzh4vxb/the-kite-conservation-area-appraisal.pdf#page=43
// ARU panels, internal elevations, division of the rear court and plant
// are estimated from mapped envelopes and the EA roof survey.
const campus: BlockOptions = {
  floors: 4,
  roof: 'flat',
  wall: 'gault:#b99e78',
  base: 'brick:#8c684e',
  frame: '#3d4141',
  trim: '#797f7d',
  panel: 'zinc:#867d6e',
  usual: ['W'],
  paths: false,
  parapet: 0.23,
  sizes: { W: [2.49, 1.82, 3] },
  pitch: 3.32,
  bands: [
    [3.47, 0.19, 'render:#cfc6b3'],
    [7.02, 0.17, 'render:#d0c7b5'],
    [10.55, 0.17, 'render:#d0c7b5'],
  ],
}
export default {
  blocks: [
    // Petersfield Terrace. The tall pair at 6–7 breaks the shared
    // roofline, with a chimney against each of its two exposed gables.
    // 2022 Environment Agency TL4555 1 m surface and terrain composites.
    // https://www.greatercambridgeplanning.org/media/zjzh4vxb/the-kite-conservation-area-appraisal.pdf#page=42
    [
      'w134555062',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 6.369,
        ridge: 8.741,
        paths: false,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#928575',
        cover: 'slate:#666461',
        trim: '#e6ddc7',
        gutter: '#343333',
        frame: '#e8e4d8',
        door: '#344544',
        glazing: 'bars',
        sizes: { w: [1.112, 1.592, 2] },
        lintel: 'gault:#a9987c',
        sill: '#ddd3b9',
        overhang: 0.127,
        bars: [
          { at: [-0.14, 26.433, 0, 11.241], ridgeAt: 4.711, rearEaves: 5.884 },
          { at: [26.433, 36.951, 0, 10.313], eaves: 9.027, ridge: 11.428, ridgeAt: 4.836, rearEaves: 8.643 },
          { at: [36.951, 52.13, 0, 10.09], eaves: 6.356, ridge: 8.621, ridgeAt: 4.783, rearEaves: 5.939 },
        ],
        walls: {
          3: ['.'],
          0: ['.w.'],
          1: ['......wwww..........', 'nwwnnwwnnwwnnwwnnwwn', 'dwwddwwddwwddwwddwwd'],
          2: ['n.n'],
        },
        stackWall: 'gault:#847460',
        stacks: [
          [1.1, 4.72, 3],
          [10.43, 4.79, 4],
          [20.82, 4.71, 4],
          [26.75, 4.69, 3],
          [31.81, 4.86, 4],
          [36.639, 4.79, 4],
          [41.885, 4.81, 4],
          [46.591, 4.815, 3],
          [51.644, 4.786, 2],
        ],
      },
    ],
    // Bradmore Court, Palmers Walk. Three rows of white-framed lights above
    // closely spaced dark header courses. Rear openings remain estimates.
    // https://www.geograph.org.uk/photo/8389316 (21 August 2026)
    [
      'w134555064',
      'councilFlats',
      {
        front: 5,
        floors: 3,
        eaves: 7.915,
        ridge: 10.667,
        paths: false,
        wall: 'painted:#c6b795',
        cover: 'slate:#656664',
        frame: '#e4e2d9',
        trim: '#efece4',
        gutter: '#d2d1ca',
        roof: 'hip',
        glazing: 'top',
        usual: ['w'],
        walls: {
          4: ['wwWgwWww', 'wwWgwWww', 'wwWDwWww'],
          3: ['n.'],
          5: ['.'],
          6: ['wwn'],
          0: ['wnwwnww'],
          1: ['wnwwnw', 'wnwwnw', 'wdwwnw'],
        },
        overhang: 0.251,
        bands: [
          [0.752, 0.076, 'brick:#58524c'],
          [1.383, 0.076, 'brick:#58524c'],
          [2.135, 0.079, 'brick:#58524c'],
          [2.237, 0.136, 'portland:#a49b8e'],
        ],
        // The 2022 EA TL4555 composite puts the two ridges at 18.64 and
        // 18.78 above the game datum, at right angles over the two arms.
        bars: [
          { at: [0, 32.26, 0, 9.481], ridges: 'along', ridgeAt: 4.742 },
          { at: [-0.259, 9.699, 0, 31.538], ridges: 'across', ridgeAt: 5.111, ridge: 10.806 },
        ],
      },
    ],
    [
      'w936814442',
      'store',
      {
        front: 0,
        eaves: 3.3,
        ridge: 6.9,
        roof: 'gable',
        ridges: 'along',
        wall: 'brick:#a97150',
        cover: 'plain:#864f42',
        door: '#49483c',
        walls: { 0: ['.LL.'], 1: ['.s'], 3: ['d.'] },
      },
    ],
    // University Eye Clinic. The 2022 EA TL4555 points fall towards
    // Bradmore Lane at 0.14 m per metre. Keep the higher north edge
    // on Bradmore Street. Rear materials after 10/1272/FUL §2.9.
    // https://democracy.cambridge.gov.uk/documents/s4704/10-1272%20ARU%20Cycle%20Shed%20Bradmore%20St.pdf#page=6
    [
      'w548862198',
      'councilFlats',
      {
        front: 3,
        paths: false,
        floors: 2,
        levels: [13.304, 14.688],
        roof: 'mono',
        ridges: 'along',
        overhang: 0.073,
        cover: 'felt:#73736c',
        wall: 'gault:#bfab8c',
        base: 'render:#b6b2a7',
        frame: '#515356',
        trim: '#7b7d78',
        panel: 'board:#897960',
        walls: { 0: ['.'], 1: ['.'], 2: ['nWn'], 3: ['WWgWWWWgWWW', 'WWDWWWWDWWW'] },
        bands: [
          [3.21, 0.27, 'gault:#b5a187'],
          [5.78, 0.236, 'gault:#c9b595'],
        ],
      },
    ],
    // Existing Helmore wings along Bradmore Street. The EA 1 m roof
    // sections and August 2026 view match the East Road corner height.
    // https://www.geograph.org.uk/photo/8389178
    [
      'w135077614',
      'studentRooms',
      {
        ...campus,
        front: 3,
        eaves: 14.06,
        ridge: 14.06,
        bands: [],
        wall: 'gault:#b59877',
        cover: 'felt:#65645e',
        walls: { 0: ['.'], 1: ['WgWWW', 'WdWWW'], 2: ['.'], 3: ['.'] },
      },
    ],
    [
      'w135077618',
      'studentRooms',
      {
        ...campus,
        front: 3,
        eaves: 14.21,
        ridge: 14.21,
        bands: [],
        wall: 'gault:#b59877',
        cover: 'felt:#65645e',
        walls: { 0: ['.'], 1: ['.'], 2: ['.'], 3: ['.'] },
      },
    ],
    [
      'w225249052',
      'studentRooms',
      {
        ...campus,
        front: 3,
        // Opus One has a low rendered wing, two steps of taller
        // timber cladding and a southern return against Bradmore Street.
        // https://timberdevelopment.uk/case-studies/opus-one-building-anglia-ruskin-university-cambridge/
        eaves: 12.473,
        ridge: 15.148,
        wall: 'render:#cec4b3',
        base: 'render:#cec4b3',
        bands: [],
        cover: 'felt:#686864',
        bars: [
          { at: [-18, 16, -0.5, 46], eaves: 6.297 },
          { at: [-0.12, 15.582, -0.5, 14.707], eaves: 12.473, parapet: 0.133 },
          { at: [4.579, 15.68, 13.94, 45.41], eaves: 15.148, parapet: 0.106 },
          { at: [-17.416, 5.182, 13.77, 19.427], eaves: 7.726, parapet: 0.175 },
        ],
        usual: ['.'],
        walls: {
          3: ['.'],
          4: ['.'],
          7: ['nw'],
          9: ['WWWgWWW', 'WWWdWWW'],
          10: ['WWPWWPWW'],
        },
      },
    ],
  ],
} satisfies StreetStudy
