import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Hawthorn Way from the Chesterton Road corner to the bend beside
// Chestnut Grove. Continue the finish of the row on w28403916 beyond.
// City reports on the houses, 31 August 2016 §§1 and 8.5–8.6 (brick
// below render, varied porches) and 19 May 2011 §§1.1–1.3 (pairs,
// extensions and long plots with stores at the turning head).
// https://democracy.cambridge.gov.uk/documents/s35653/160824FUL%20-%20Report.pdf
// https://democracy.cambridge.gov.uk/documents/s4607/11-0078-FUL.pdf
// OSM, 16 December 2026, for footprints and access. Take common eaves
// and ridges for each run from the EA 1 m composite, 2022 edition.
// Glazing, door sides, garden lines, stacks and colours are estimates.
const brick = 'brick:#985f48'
const cream = 'render:#dad3be'
const chalk = 'render:#e7e4d8'
const terrace = {
  wall: brick,
  upper: cream,
  split: 2.72,
  cover: 'plain:#76513f',
  crest: '#744632',
  roof: 'gable',
  glazing: 'top',
  stackWall: brick,
  stack: 'door',
  pots: 3,
  pipes: 'stack',
  garden: 'picket',
  paving: 'flags',
  drive: 'none',
  porch: 'hood',
  door: 1.47,
  lower: [[0.67, 2.38, 3]],
  upperWindows: [
    [0.23, 1.27, 2],
    [0.67, 2.04, 3],
  ],
  tall: [1.47, 1.32],
  screen: false,
  flatBacks: true,
} satisfies HomeChange

export default {
  homes: [
    // From the square north along the west side. The fronts continue
    // straight as the street swings away. Finish the gardens together
    // at the common lawn along the inside of the bend.
    {
      type: 'postWarSemi',
      ...terrace,
      edge: 1,
      eaves: 5.46,
      ridge: 7.84,
      depth: 8.35,
      plot: 5.65,
      cover: 'concrete:#64524a',
      homes: [
        [
          'w49302951',
          'R',
          { paint: '#354d4c', upper: chalk, garden: 'open', drive: 'front', paving: 'concrete' },
        ],
        ['w430319435', 'L', { paint: '#743e36', garden: 'fence', porch: 'glazed', porchBase: brick }],
        ['w430319446', 'R', { paint: '#565c62', upper: 'dash:#c4b79c', garden: 'hedge' }],
        ['w430319458', 'L', { paint: '#e7e7dc', upper: chalk, porch: 'canopy' }],
        ['w430319466', 'R', { paint: '#31505f', porch: 'glazed', garden: 'fence' }],
        ['w430319473', 'L', { paint: '#4c443b', upper: chalk, garden: 'hedge', loft: ['light'] }],
      ],
    },
    // Four broader houses below the south entrance to the square.
    {
      type: 'postWarSemi',
      ...terrace,
      edge: 1,
      eaves: 5.44,
      ridge: 8.08,
      depth: 7.6,
      upper: chalk,
      stack: 'far',
      garden: 'fence',
      door: 1.6,
      lower: [[0.67, 2.56, 4]],
      homes: [
        ['w49303650', 'L', { paint: '#e1e1d6', drive: 'front', paving: 'block', upper: cream }],
        ['w430319530', 'R', { paint: '#7e3e34', garden: 'picket', porch: 'canopy' }],
        ['w430319584', 'L', { paint: '#3e5657', porch: 'glazed', porchBase: brick }],
        ['w430319336', 'R', { paint: '#424954', upper: 'dash:#c7bca4', garden: 'hedge' }],
      ],
    },
    // On the other side the gravel drive separates two short blocks.
    // Their fronts face the outer green, clear of the drive between
    // their gable ends. The last house turns to follow the next pitch.
    {
      type: 'postWarSemi',
      ...terrace,
      edge: 2,
      eaves: 5.52,
      ridge: 7.93,
      depth: 9.96,
      plot: 5.2,
      homes: [
        ['w430319431', 'L', { paint: '#4d6355', upper: chalk, porch: 'canopy' }],
        ['w430319428', 'R', { paint: '#ecebe1', garden: 'hedge' }],
        ['w26986864', 'L', { paint: '#3b4a5c', upper: 'dash:#c1b29d', garden: 'open' }],
        ['w430319420', 'R', { paint: '#813e34', garden: 'open', porch: 'glazed', porchBase: brick }],
        ['w430319412', 'L', { paint: '#e6e4d9', garden: 'fence', upper: chalk }],
        ['w49302948', 'R', { paint: '#46564e', garden: 'hedge', porch: 'canopy' }],
      ],
    },
    {
      type: 'postWarSemi',
      ...terrace,
      edge: 2,
      depth: 9.5,
      eaves: 5.48,
      ridge: 7.77,
      stack: 'far',
      homes: [['w26986865', 'R', { paint: '#524536', garden: 'fence', roof: 'hip', upper: chalk }]],
    },
    // Six fronts barely five metres wide. Bring the doors closer to
    // their party walls and continue their paths across the verge.
    {
      type: 'postWarSemi',
      ...terrace,
      edge: 3,
      depth: 8.78,
      eaves: 5.49,
      ridge: 7.89,
      door: 1.03,
      lower: [[0.66, 1.99, 3]],
      upperWindows: [
        [0.21, 0.95, 1],
        [0.67, 1.73, 3],
      ],
      tall: [1.38, 1.27],
      cover: 'concrete:#65534b',
      footway: 8.45,
      crossing: 3.2,
      homes: [
        ['w430319400', 'R', { paint: '#4e5b5a', porch: 'none', upper: chalk, garden: 'hedge' }],
        ['w430319395', 'L', { paint: '#ebe6dc', garden: 'fence' }],
        ['w430319383', 'R', { paint: '#804035', upper: 'dash:#d0c0a4', porch: 'glazed' }],
        ['w430319365', 'L', { paint: '#3e4a56', upper: chalk }],
        ['w430319359', 'R', { paint: '#3b5a50', garden: 'fence', porch: 'canopy' }],
        ['w26986884', 'L', { paint: '#e2e1dc', upper: chalk, garden: 'open' }],
      ],
    },
    // Southern trio. No. 6 has a mostly blind flank facing the drive
    // to the garage court (09/0319/FUL §8.18).
    {
      type: 'postWarSemi',
      ...terrace,
      edge: 3,
      depth: 9.28,
      eaves: 5.84,
      ridge: 7.89,
      footway: 8.45,
      crossing: 3.2,
      garden: 'fence',
      homes: [
        ['w430319327', 'L', { paint: '#e7e5da', garden: 'open', upper: chalk }],
        ['w430319558', 'R', { paint: '#475467', porch: 'glazed', porchBase: brick }],
        [
          'w26986885',
          'L',
          {
            paint: '#783934',
            garden: 'picket',
            upper: chalk,
            walls: { right: { lower: [], upper: [[0.68, 0.69, 1]] } },
          },
        ],
      ],
    },
    // A house tag in the garden beside the end of the gravel drive.
    // Only 5.9 by 4.6 m on the map. Assume a low one-room annexe.
    {
      type: 'lowBungalow',
      edge: 2,
      road: 'w223426057',
      eaves: 2.5,
      ridge: 3.36,
      depth: 4.61,
      wall: 'brick:#a2765f',
      cover: 'concrete:#675c52',
      porch: 'none',
      garden: 'none',
      lower: [[0.66, 1.66, 2]],
      homes: [['w272127274', 'L', { paint: '#556360' }]],
    },
  ],
  // The L on the corner of Chesterton Road matches the existing
  // building at 253–255 in the 2 July 2009 report, §§1.1–1.3.
  // Two shops facing south and a separate entrance on Hawthorn Way.
  // Use the mapped two storeys and flat roof. Tenants not verified.
  // https://democracy.cambridge.gov.uk/Data/North%20Area%20Committee/20090702/Agenda/Item%206.3%20-%20253-255%20Chesterton%20Road.pdf
  blocks: [
    [
      'w26986880',
      'councilFlats',
      {
        front: 0,
        roof: 'flat',
        floors: 2,
        eaves: 6,
        ridge: 6,
        ground: 3.14,
        parapet: 0.24,
        cover: 'felt:#62625f',
        overhang: 0.05,
        wall: 'brick:#9f6b53',
        bands: [
          [2.67, 0.36, 'render:#ddd7c8'],
          [5.78, 0.13, 'render:#d5cdc0'],
        ],
        frame: '#e3e0d6',
        trim: '#cbc5b7',
        door: '#445c5a',
        canopy: 'slab',
        slab: '#bfb9ad',
        sizes: { w: [1.56, 1.4, 2], W: [2.02, 1.38, 3], n: [0.85, 1.35, 1] },
        walls: {
          0: ['WwnWWnwW', 'XXdXXdXX'],
          2: ['s.'],
          3: ['nwwn', 'dssL'],
          4: ['WwnwW', 'wwsww'],
          5: ['WwwnwWWww', 'WwwDwWWwX'],
        },
        widths: { 0: [1.3, 1.3, 0.72, 1.48, 1.48, 0.72, 1.3, 1.3] },
        usual: ['.'],
      },
    ],
    // Behind the shops the 30 m court in §1.3 has a stepped front.
    // Door count and height estimated. Keep the north wall blank.
    [
      'w166372203',
      'store',
      {
        front: 2,
        eaves: 2.72,
        ridge: 2.72,
        wall: 'brick:#a3765f',
        garageDoor: '#697576',
        cover: 'felt:#61605e',
        walls: { 0: ['GG'], 2: ['GGGGGGG'], 3: ['s.L'] },
      },
    ],
    // On the return the EA gives a low pitched roof. The map calls
    // this a house but gives no subdivision or use of the rear.
    [
      'w28410627',
      'councilFlats',
      {
        front: 3,
        roof: 'hip',
        floors: 1,
        eaves: 3.6,
        ridge: 5.5,
        wall: 'gault:#b8a07d',
        cover: 'concrete:#60534d',
        gutter: '#4d4b47',
        head: 2.4,
        glazing: 'top',
        sizes: { W: [2.2, 1.49, 3], w: [1.51, 1.41, 2] },
        door: '#454f53',
        canopy: 'none',
        walls: { 3: ['WwwdwwW'], 4: ['wW'], 2: ['n.s'] },
        usual: ['.'],
      },
    ],
  ],
} satisfies StreetStudy
