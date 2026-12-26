import type { HomeChange, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Greville Road either side of the Carter Bridge link. Mill Road History
// Society, Greville Road building report (2024), pp. 11–17: Crown & Cox's
// 1936 type A and B elevations, 2023 survey of bays, shop conversion,
// roof lights, rear entries and changes to gable ends.
// https://capturingcambridge.org/wp-content/uploads/2024/04/Greville_Road_building_report_2024.pdf
// OSM at 774e0cc2a supplies the four-house groups and the party walls.
// EA 2022 composite, levelled in pairs. Two isolated 10.4 m readings
// above the south pairs are high against the shared roof and the drawings.
// Plot correspondence, paint, door hands, rear openings and walls inferred.
const brick = 'brick:#985c48'
const cream = 'render:#e8e4d8'
const tiles = 'plain:#714d40'
const local = {
  road: 'w101836401',
  wall: brick,
  sides: 'brick:#a46a50',
  upper: cream,
  split: 2.72,
  cover: tiles,
  crest: '#784b3c',
  roof: 'hip',
  stackWall: 'brick:#895641',
  pots: 4,
  doorStyle: 'stained',
  door: 1.14,
  porch: 'hood',
  trim: '#ece7dd',
  gutter: '#393634',
  garden: 'wall',
  gardenWall: brick,
  drive: 'none',
  paving: 'flags',
  screen: false,
  glazing: 'top',
  flatBacks: true,
  bay: { shape: 'canted', storeys: 1, wide: 2.57, out: 0.64, at: 0.68, top: 'hip', base: brick, lights: 3 },
  upperWindows: [
    [0.2, 1.04, 2],
    [0.68, 1.94, 3],
  ],
} satisfies HomeChange

// One end of each passage occupies part of the middle plot. Keep the
// kitchen window clear of the opening on the back wall as well.
const entry = {
  passage: [0.888, 1.04],
  bay: { at: 0.53, wide: 2.21 },
  garden: 'open',
  door: 0.94,
  upperWindows: [
    [0.18, 0.86, 1],
    [0.58, 1.82, 3],
  ],
  walls: {
    rear: {
      door: 0.23,
      lower: [[0.54, 1.42, 2]],
      upper: [
        [0.25, 1.1, 2],
        [0.67, 1.65, 3],
      ],
    },
  },
} satisfies HomeChange

const plain = {
  bay: false,
  lower: [[0.66, 2.49, 3]],
  upperWindows: [
    [0.22, 0.98, 2],
    [0.66, 2.1, 3],
  ],
  porch: 'lean',
} satisfies HomeChange

// Carry the outer front rooms forward, keeping the head of the
// through passage on the actual surveyed building line.
const end = {
  bay: false,
  lower: [],
  upperWindows: [[0.2, 0.98, 2]],
  porch: 'hood',
} satisfies HomeChange
const room = {
  eaves: 4.96,
  ridge: 5.24,
  roof: 'lean',
  wall: brick,
  walls: { front: { lower: [[0.5, 2.37, 3]], upper: [[0.5, 1.94, 3]] } },
} satisfies Wing

export default {
  homes: [
    // 88 to 82. Broad plain projections outside the two canted bays.
    // At the corner the former shop now has domestic glazing.
    {
      ...local,
      type: 'rowOfFour',
      edge: 3,
      depth: 8.1,
      eaves: 5.24,
      ridge: 7.8,
      homes: [
        [
          'w133968085',
          'RLRL',
          {
            at: [5.67, 12.09, 17.83],
            each: {
              0: {
                ...end,
                paint: '#435752',
                add: [{ at: [0, 3.49, -0.52, 0], wing: room }],
                garden: 'open',
                walls: { left: { lower: [[0.35, 1.94, 3]], upper: [[0.42, 1.21, 2]] } },
              },
              1: { ...entry, paint: '#543935' },
              2: { paint: '#773435', doorStyle: 'half' },
              3: {
                ...end,
                paint: '#303e51',
                paving: 'block',
                // No drive: a maple of the height survey stands before it, in the verge of Greville Road.
                add: [{ at: [2.15, 5.76, -0.52, 0], wing: room }],
              },
            },
          },
        ],
      ],
    },
    // 80 to 74 have a straight building line, with a bay to each
    // house. Repeat the treatment on the west end of the next terrace.
    {
      ...local,
      type: 'hoodedRow',
      edge: 3,
      depth: 8.25,
      eaves: 5.93,
      ridge: 8.03,
      homes: [
        ['w430041006', 'R', { paint: '#315149', drive: 'front', paving: 'concrete' }],
        ['w430040996', 'L', { ...entry, paint: '#6f4139' }],
        ['w430040994', 'R', { paint: '#405269', upper: 'dash:#ddd7c6', garden: 'hedge' }],
        ['w133968088', 'L', { paint: '#f0ece2', loft: ['light'], porch: 'lean' }],
      ],
    },
    {
      ...local,
      // The hip runs on into w430040989, which contains the passage.
      type: 'paleSemi',
      edge: 3,
      depth: 8.27,
      eaves: 5.65,
      ridge: 8,
      cover: 'plain:#674d41',
      crest: '#814e39',
      wall: 'brick:#935b49',
      upper: 'render:#e7e3d8',
      split: 2.73,
      stack: 'far',
      stackWall: 'brick:#895744',
      stackBand: 'brick:#754435',
      stackRows: 2,
      pots: 6,
      homes: [['w430040991', 'L', { paint: '#713a33', gardenWall: 'gault:#c5ac80' }]],
    },
    // North-facing front, read from the east. The narrow later 81A
    // has no street entrance. Leave the approach by the cycle path open.
    {
      ...local,
      type: 'rowOfFour',
      edge: 1,
      depth: 8.15,
      eaves: 5.7,
      ridge: 8,
      homes: [
        [
          'w133973399',
          'LRLR',
          {
            at: [5.87, 11.84, 17.65],
            each: {
              0: { paint: '#3c4c40', porch: 'lean', drive: 'front', paving: 'block' },
              1: { paint: '#76473a', garden: 'privet' },
              2: { ...plain, paint: '#354860', porch: 'hood' },
              3: {
                wall: 'brick:#ac785c',
                upper: 'brick:#ac785c',
                bay: false,
                porch: 'none',
                stack: 'none',
                garden: 'none',
                doorStyle: 'none',
                lower: [[0.5, 2.1, 3]],
                upperWindows: [[0.5, 1.8, 3]],
                walls: { rear: { door: 0.26, lower: [[0.69, 1.57, 2]], upper: [[0.6, 1.8, 3]] } },
              },
            },
          },
        ],
      ],
    },
    // The next pair has a taller bay over both storeys.
    {
      ...local,
      type: 'tallBaySemi',
      edge: 1,
      depth: 8.12,
      eaves: 5.97,
      ridge: 8.51,
      bay: { storeys: 2, at: 0.68, wide: 2.61, out: 0.71, apron: cream, base: brick, top: 'hip' },
      upperWindows: [[0.21, 1.06, 2]],
      homes: [
        ['w133973373', 'L', { paint: '#443e3c', doorStyle: 'half', loft: ['light'], garden: 'open' }],
        ['w430040993', 'R', { paint: '#5d3830', garden: 'beds' }],
      ],
    },
    // A: full lower bays. Both hips rebuilt as gables.
    {
      ...local,
      type: 'hoodedRow',
      edge: 1,
      depth: 7.71,
      eaves: 5.85,
      ridge: 8.5,
      roof: 'gable',
      homes: [
        ['w133973371', 'L', { paint: '#455745', loft: ['light'], garden: 'hedge' }],
        ['w430040990', 'R', { paint: '#374557', loft: ['light'], paving: 'block' }],
      ],
    },
    // B: a single run of tiling over a shallower bay and the entrance.
    // Here the eastern hip survives and the western end has a roof light.
    {
      ...local,
      type: 'hoodedRow',
      edge: 1,
      depth: 8.11,
      eaves: 6,
      ridge: 8.15,
      porch: 'lean',
      hood: tiles,
      bay: { wide: 2.59, out: 0.46, at: 0.68, top: 'flat', base: brick },
      homes: [
        ['w133973365', 'L', { paint: '#6c3934', drive: 'front', paving: 'gravel' }],
        ['w430040977', 'R', { paint: '#394f45', roof: 'gable', loft: ['light'] }],
      ],
    },
  ],
} satisfies StreetStudy
