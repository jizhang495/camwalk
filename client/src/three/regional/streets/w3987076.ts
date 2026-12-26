import type { StreetStudy } from '../streetStudies'
import type { BlockOptions } from '../homeBlocks'

// Ditchburn Place and the later courtyard ranges reached from it.
// Cambridge City Council's Mill Road Conservation Area Appraisal (2011),
// pp. 30 and 39, distinguishes the old workhouse's gault and slate from
// newer sheltered housing here. Keep the workhouse palette by the south
// courts and introduce lighter surrounds and brick bands to the north.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/MILL%20CAA.pdf
// EA height ranges, except for the short terraces, court infill and bridge.
// Attribution of individual wings, openings and roof subdivisions estimated.
const court: BlockOptions = {
  wall: 'gault:#c8b48d',
  cover: 'slate:#66676b',
  trim: '#dedaca',
  lintel: 'brick:#965844',
  frame: '#e9e6db',
  sill: '#e0dccc',
  door: '#3c5451',
  bands: [[2.82, 0.16, 'brick:#98624e']],
  canopy: 'hood',
  arch: false,
  gablePosts: false,
  pitch: 3.1,
  glazing: 'top',
  usual: ['wnw'],
  paths: false,
}
const south: BlockOptions = {
  floors: 2,
  ground: 3.21,
  roof: 'hip',
  wall: 'gault:#b49f76',
  cover: 'slate:#63646a',
  frame: '#efece4',
  door: '#364846',
  gutter: '#3e3e40',
  lintel: 'gault:#9d8965',
  bands: [[3.14, 0.13, 'gault:#d1ba90']],
  trim: '#ebe6d6',
  sill: '#d6d0b7',
  usual: ['w'],
  pitch: 2.92,
  glazing: 'bars',
  sizes: { w: [1.05, 1.56, 2] },
  canopy: 'none',
  arch: false,
  gablePosts: false,
  paths: false,
}
export default {
  homes: [
    {
      type: 'buffHouse',
      edge: 0,
      depth: 7.6,
      eaves: 5.5,
      ridge: 7.8,
      wall: 'gault:#c5b286',
      cover: 'slate:#696462',
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      flatBacks: true,
      homes: [
        ['w134563876', 'RL', { each: { 1: { paint: '#4f5142' } } }],
        ['w134563878', 'LRLRL', { each: { 0: { paint: '#36534c' }, 3: { paint: '#743f37' } } }],
      ],
    },
  ],
  blocks: [
    [
      'w134563875',
      'courtFlats',
      {
        ...court,
        front: 1,
        floors: 2,
        eaves: 6.2,
        ridge: 8.5,
        roof: 'hip',
        walls: { 1: ['wwnwFwnw', 'wwnwDwnw'], 6: ['wgnw', 'wgnw'] },
        gablets: [[1, 0.56, 3.54, 1.2]],
      },
    ],
    [
      'w134563879',
      'courtFlats',
      {
        ...court,
        front: 6,
        floors: 3,
        eaves: 8.1,
        ridge: 10.3,
        walls: { 6: ['wwgwwn', 'wwDwwn'], 0: ['wnw', 'wFw'] },
        gablets: [[6, 0.42, 3.12, 1.56]],
        roof: 'hip',
      },
    ],
    [
      'w134563880',
      'courtFlats',
      {
        ...court,
        front: 1,
        floors: 3,
        eaves: 8.2,
        ridge: 11.6,
        roof: 'gable',
        canopy: 'none',
        bands: [
          [2.76, 0.16, 'brick:#98624e'],
          [5.42, 0.1, 'brick:#98624e'],
        ],
        walls: { 1: ['wwwgwwnw', 'wwwDwwnw'], 5: ['wnwwnww', 'wnwwnDw'] },
        gablets: [
          [1, 0.438, 4.05, 1.95],
          [5, 0.786, 3.48, 1.86],
        ],
      },
    ],
    // Narrow overhead connection. The mapped path w134565688 runs between
    // the long walls. Offset the opening slightly on edge 2 to carry
    // the soffit through the skew exit at edge 0.
    [
      'w134921851',
      'store',
      {
        front: 2,
        floors: 2,
        ground: 3.02,
        eaves: 5.75,
        ridge: 5.75,
        wall: 'gault:#b8a481',
        trim: '#e6dece',
        frame: '#ebe7db',
        walls: { 2: ['.w', '.T'], 0: ['w', '.'] },
        widths: { 2: [0.188, 1.65] },
        sizes: { w: [1, 1.2, 2], T: [1.31, 2.65, 0] },
        // Estimate 3.15 m of flags along w134565688 beyond the skew eastern return.
        paths: [
          [
            [1.01, 4.28],
            [0.965, 7.43],
          ],
        ],
      },
    ],
    [
      'w134563881',
      'courtFlats',
      {
        ...court,
        front: 3,
        floors: 2,
        eaves: 6.3,
        ridge: 8,
        wall: 'gault:#bdab83',
        canopy: 'none',
        roof: 'gable',
        walls: { 3: ['wnwwgwwnwwgwwnw', 'wnwwDwwnwwDwwnw'] },
        gablets: [
          [3, 0.3, 3.2, 1.33],
          [3, 0.7, 3.2, 1.33],
        ],
      },
    ],
    // The infill touches the range on four sides. Light from above only.
    [
      'w134921534',
      'store',
      {
        front: 0,
        floors: 1,
        eaves: 3.34,
        ridge: 3.34,
        wall: 'gault:#b7a580',
        street: ['.'],
        plant: [[4, 4.55, 3.4, 1.38, 0.27]],
        cover: 'felt:#756f66',
      },
    ],
    [
      'w134921535',
      'courtFlats',
      {
        ...south,
        front: 26,
        eaves: 6.2,
        ridge: 10.6,
        walls: {
          26: ['wwnwwnww', 'wwnwwnDw'],
          17: ['wwwwwwwww', 'wwwDwwwww'],
          9: ['wwwwww', 'wwDwww'],
          8: ['wwwww', 'wwDww'],
        },
        // The two long spines turn away from the northern court, enclosing
        // open ground at their southern ends. Shorter ridges link across.
        bars: [
          { edge: 26, deep: 7, more: [0.8, 1.4], ridge: 8.75 },
          { edge: 27, deep: 8.3, more: [0.85, 1.3], ridge: 9.5 },
          { edge: 5, deep: 9.1, more: [16.5, 0.5], ridge: 9.3 },
          { edge: 8, deep: 11.9, more: [5, 4.5] },
          { edge: 13, deep: 8, more: [2.2, 0.6], ridge: 9.45 },
          { edge: 18, deep: 10, more: [2.5, 14], ridge: 9.78 },
          { edge: 17, deep: 11.5, more: [0.8, 4] },
          { edge: 21, deep: 7.5, more: [7, 4], ridge: 8.8 },
        ],
      },
    ],
    [
      'w134921531',
      'courtFlats',
      {
        ...south,
        front: 9,
        eaves: 6.7,
        ridge: 10.2,
        walls: { 9: ['wwwwwwwwww', 'wwDwwwwwww'], 1: ['wwwwwnwwwwww', 'wwwwnDwwwwww'] },
        bars: [
          { edge: 9, deep: 6.55, ridge: 9.28, more: [0.6, 0.6] },
          { edge: 8, deep: 4, more: [0.4, 0.5], ridge: 8.4 },
          { edge: 1, deep: 13.4, more: [7.2, 0.7], ridge: 10.2 },
        ],
      },
    ],
  ],
} satisfies StreetStudy
