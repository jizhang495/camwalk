import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West side from Radegund Road to the pair beyond Perne Avenue.
// Match the neighbouring long verge, red stack on the party wall and
// contrasting apron under the upper lights. The southward continuation
// has these features in David Howard's photograph of 12 Sep 2021.
// https://www.geograph.org.uk/photo/8204365
// The planning report for 67 gives the local tile and brick finishes.
// https://democracy.cambridge.gov.uk/documents/s49173/190866FUL%20-%20Report.pdf
// OSM Dec 2026. EA 1 m ranges from the 2022 composite, shared within
// pairs where one half is missing or a low extension dominates the range.
// Bay caps, conversion dates, paint, planting, private entrances and the
// divisions of the deeper roofs are estimates.
const warm = 'brick:#945f4c'
const pale = 'render:#e1ded1'
const red = 'tile:#8e513b'
const cap = 'plain:#645045'
const row = {
  road: 'w4040907',
  edge: 0,
  wall: warm,
  cover: cap,
  stackWall: 'brick:#885542',
  crest: '#765343',
  bay: { wide: 2.38, at: 0.71, apron: pale },
  porch: 'arch',
  doorStyle: 'panel',
  gutter: '#41403e',
  drive: 'front',
  paving: 'block',
  footway: 9.5,
  crossing: 6.13,
  screen: false,
  bins: false,
  garden: 'wall',
  gardenWall: 'brick:#925c49',
} satisfies HomeChange
export default {
  homes: [
    {
      type: 'tiledSemi',
      ...row,
      eaves: 6.09,
      ridge: 8.24,
      depth: 8.83,
      homes: [
        ['w172791686', 'R', { paint: '#5a3933', garden: 'open', bay: { apron: red }, paving: 'concrete' }],
        ['w172932766', 'L', { paint: '#26373c', garden: 'hedge', bay: { apron: red }, loft: ['light'] }],
        ['w172791721', 'R', { paint: '#514232', depth: 9.1, eaves: 6.45, ridge: 8.5, drive: 'side' }],
        [
          'w172932773',
          'L',
          {
            paint: '#323b3c',
            depth: 9.1,
            eaves: 6.45,
            ridge: 8.5,
            loft: ['box'],
            cover: 'concrete:#474846',
            garden: 'open',
          },
        ],
      ],
    },
    {
      type: 'detached',
      ...row,
      depth: 8.65,
      eaves: 6.12,
      ridge: 8.1,
      stack: 'both',
      homes: [
        [
          'w172791708',
          'L',
          { wall: pale, paint: '#325148', rear: [2.64, 3.5, 'lean'], garden: 'privet', drive: 'side' },
        ],
        // Both faces address a street. Keep the corner lawn free of a hedge.
        [
          'w172791825',
          'R',
          {
            depth: 8.75,
            paint: '#762f2b',
            garden: 'open',
            walls: {
              left: {
                lower: [
                  [0.29, 1.74, 3],
                  [0.73, 1.05, 2],
                ],
                upper: [
                  [0.29, 1.4, 2],
                  [0.73, 0.94, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'gabletSemi',
      ...row,
      eaves: 5.94,
      ridge: 7.79,
      depth: 8.3,
      homes: [
        ['w172791785', 'R', { paint: '#233847', rear: 2.74, drive: 'side', garden: 'hedge' }],
        ['w172932765', 'L', { paint: '#553b2e', rear: [2.5, 3.28, 'lean'], paving: 'gravel', garden: 'open' }],
        ['w172791749', 'R', { eaves: 6.09, ridge: 8.04, upper: pale, paint: '#374852', rear: 2.8 }],
        [
          'w172932758',
          'L',
          {
            eaves: 6.09,
            ridge: 8.04,
            upper: pale,
            paint: '#60382b',
            rear: 2.69,
            drive: 'side',
            garden: 'privet',
          },
        ],
      ],
    },
    // Langham Road corner. Its first north wall lies 3 m from the road
    // axis. Pull it inside the back of the pavement and keep the side open.
    {
      type: 'tiledSemi',
      ...row,
      depth: 8.15,
      eaves: 5.86,
      ridge: 7.94,
      homes: [
        [
          'w172791799',
          'R',
          {
            edge: 2,
            setBack: 0.32,
            stretch: [0, -2.6],
            garden: 'open',
            paint: '#25424f',
            walls: {
              right: {
                lower: [[0.37, 1.12, 2]],
                upper: [
                  [0.36, 1.04, 2],
                  [0.78, 0.79, 1],
                ],
              },
            },
          },
        ],
        ['w172926447', 'L', { paint: '#743532', rear: 2.86, drive: 'side', paving: 'gravel' }],
        [
          'w172791830',
          'R',
          {
            edge: 2,
            paint: '#2a4644',
            garden: 'open',
            rear: [
              [3.4, [5.1, 6.43, 'gable']],
              [6, 2.75],
            ],
          },
        ],
        ['w172926435', 'L', { edge: 2, paint: '#593737', rear: 2.83, loft: ['lights'] }],
        [
          'w172791734',
          'R',
          {
            edge: 2,
            depth: 7.7,
            eaves: 6.02,
            ridge: 8.07,
            paint: '#393d40',
            rear: [2.45, 3.12, 'lean'],
            garden: 'hedge',
          },
        ],
        [
          'w172926443',
          'L',
          { depth: 7.7, eaves: 6.02, ridge: 8.07, paint: '#633d34', cover: 'concrete:#504f4a' },
        ],
        [
          'w172791688',
          'R',
          { depth: 7.79, eaves: 5.72, ridge: 7.7, paint: '#454f52', garden: 'privet', bay: { apron: red } },
        ],
        [
          'w172926419',
          'L',
          { depth: 7.79, eaves: 5.72, ridge: 7.7, paint: '#334236', garden: 'open', bay: { apron: red } },
        ],
      ],
    },
    {
      type: 'baySemi',
      ...row,
      eaves: 5.85,
      ridge: 7.9,
      depth: 8.05,
      homes: [
        [
          'w172791700',
          'R',
          { edge: 2, paint: '#333336', upper: pale, rear: [2.43, 3.25, 'lean'], garden: 'hedge' },
        ],
        ['w172926450', 'L', { edge: 2, paint: '#6b2929', upper: pale, rear: 2.62, garden: 'open' }],
      ],
    },
    // The approach tightens south of Perne Avenue and the ridges step down.
    {
      type: 'tiledSemi',
      ...row,
      eaves: 5.39,
      ridge: 7.38,
      depth: 7.8,
      homes: [
        ['w172791735', 'R', { paint: '#384a3e', garden: 'open', paving: 'gravel' }],
        ['w172921997', 'L', { paint: '#212f41', garden: 'hedge', porch: 'glazed' }],
        ['w172791817', 'R', { paint: '#573931', depth: 8.26, wall: 'brick:#9b705b', drive: 'side' }],
        ['w172921996', 'L', { paint: '#295361', depth: 8.26, wall: 'brick:#9b705b', garden: 'open' }],
        [
          'w172791838',
          'R',
          { paint: '#702f2a', depth: 8.02, wall: pale, bay: { apron: red }, garden: 'open', footway: 8.4 },
        ],
        [
          'w172922035',
          'L',
          { paint: '#3c454c', depth: 8.02, wall: pale, bay: { apron: red }, garden: 'open', footway: 8.4 },
        ],
      ],
    },
    // Perne Avenue. Mapped fronts sit 5.05–5.18 m from the axis. Trim
    // them to the back of the 2.5 m footway at 5.45 m. Recess both
    // entries and leave the grass and birch clear of private paving.
    {
      type: 'postWarSemi',
      road: 'w4196883',
      edge: 3,
      garden: 'none',
      drive: 'none',
      screen: false,
      porch: 'recess',
      wall: 'brick:#98674b',
      setBack: 0.44,
      depth: 8.19,
      eaves: 5.57,
      ridge: 7.63,
      roof: 'hip',
      stack: 'far',
      cover: cap,
      homes: [
        [
          'w172926433',
          'L',
          {
            paint: '#30493c',
            upperWindows: [
              [0.18, 1.27, 2],
              [0.5, 1.22, 2],
              [0.82, 1.82, 3],
            ],
          },
        ],
        [
          'w172926421',
          'R',
          {
            paint: '#29404c',
            upperWindows: [
              [0.18, 1.14, 2],
              [0.5, 1.14, 2],
              [0.82, 1.78, 3],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // The chamfered three-storey corner on the west side of the splitter.
    [
      'w511767827',
      'gardenCourt',
      {
        front: 3,
        floors: 3,
        eaves: 9.5,
        ridge: 11.8,
        roof: 'hip',
        // A flat crown keeps the estimated pitch near 26 degrees across this deep plan.
        crown: 4.8,
        wall: 'brick:#a66650',
        base: 'brick:#8e5545',
        cover: 'slate:#595653',
        frame: '#eeede7',
        rail: '#454441',
        door: '#384642',
        walls: {
          1: ['wJwJ', 'wWwW'],
          2: ['wJ', 'ww'],
          3: ['wJJnw', 'wWwDW'],
          4: ['wJwW', 'wWwW'],
          0: ['Wnw', 'Wnw'],
          5: ['wwgw', 'wwDw'],
        },
        usual: ['wnW'],
        bands: [
          [3.05, 0.15, 'gault:#c0ae92'],
          [6.19, 0.13, 'gault:#c0ae92'],
        ],
      },
    ],
  ],
} satisfies StreetStudy
