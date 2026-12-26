import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Pretoria Road, Edwardian pairs and short terraces in gault brick.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves, ridges,
// the depth of the main roofs, the rear wings with their heights, the loft rooms behind the ridge
// and the places of the parked cars.
//
// Seen in photographs: https://www.geograph.org.uk/photo/4839849 of 25 February 2016, looking north
// from Aylestone Road, and estate agents' pictures on https://www.rightmove.co.uk/house-prices/ of
// 2 (2024), 4 (2009), 6 (2026), 10 (2020), 14 (2008), 14a (2015), 16 (2019), 28 (2025), 30 (2018),
// 34 (2010), 44 (2011), 9 (2012), 15 and 17 (2025), 19 (2009), 23 (2016), 29 (2020), 41 (2018) and
// 45 (2026). They give bays, doors, colours, roof lights and front walls of these houses and of
// most of their neighbours.
//
// Estimates: everything on the fronts of 1, 3, 5, 13, 20 to 26 and 40 beyond their heights. Their
// doors stand before the higher rear wing, as at every house with a photograph. The windows at the
// back, the colours of the doors which no picture shows, the lamps and all poles but the one before
// 37 are estimates too. Roof lights and doors may have changed since the pictures.
const edwardian = {
  type: 'battlementVilla',
  rear: false,
  band: 'brick:#a0604a',
  bandOn: 'front',
  dentil: 'brick:#a0604a',
  crest: '#a4523c',
  gardenWall: 'gault:#b3a27c',
  screen: true,
} satisfies Omit<HomeRow, 'homes'>

export default {
  // The drawn carriageway is 1.6 m narrower than the real one. The pavements take the rest, so
  // that the garden walls stand 6 m from the axis.
  footway: 2.8,
  tarmac: true,
  posts: [
    [0, 1, 121, 'pole'],
    [0, 1, 76, 'pole'],
    [0, 1, 31, 'pole'],
    [0, 1, 104, 'lamp'],
    [0, -1, 67, 'lamp'],
    [0, 1, 6.8, 'limit'],
  ],
  parking: [
    [0, 14.5, -1.92, 1],
    [0, 20.2, -1.92, 4],
    [0, 31.5, -1.92, 2],
    [0, 39.5, -1.92, 0],
    [0, 45.2, -1.92, 5],
    [0, 53, -1.92, 3],
    [0, 61, -1.92, 1],
    [0, 74, -1.92, 2],
    [0, 80, -1.92, 4],
    [0, 91, -1.92, 0],
    [0, 97, -1.92, 1],
    [0, 107, -1.92, 5],
    [0, 118, -1.92, 2],
    [0, 12, 1.92, 0],
    [0, 21.5, 1.92, 3],
    [0, 27.2, 1.92, 1],
    [0, 40, 1.92, 4],
    [0, 50.5, 1.92, 2],
    [0, 62, 1.92, 5],
    [0, 67.7, 1.92, 0],
    [0, 82, 1.92, 1],
    [0, 87.5, 1.92, 4],
    [0, 102.5, 1.92, 2],
  ],
  homes: [
    // 2 and 4, tall square-cut stone bays with a low slate cap, flat stone heads over the doors.
    {
      ...edwardian,
      porch: 'none',
      doorLintel: true,
      keystone: false,
      doorStyle: 'panel',
      eaves: 5.6,
      ridge: 8,
      depth: 9.3,
      bandAt: [3.19, 4.86],
      wall: 'gault:#998867',
      bay: {
        paint: '#d2c5a6',
        base: 'gault:#998867',
        storeys: 2,
        top: 'turret',
        rise: 0.95,
        lights: 2,
        apron: 'gault:#998867',
      },
      upperWindows: [[0.2, 0.85, 1]],
      homes: [
        // 2
        [
          'w879810947',
          'R',
          {
            edge: 5,
            paint: '#dfe4e6',
            garden: 'hedge',
            flank: 'hedge',
            roofLights: [0.25, 0.7],
            loft: ['light'],
            add: [
              { at: [2.7, 5.7, 9.3, 14], wing: [5.1, 7.3, 'shed'] },
              { at: [2.7, 5.7, 14, 16.4], wing: [2.5, 3.8, 'lean'] },
              { at: [0, 2.7, 9.3, 12.5], wing: 2.7 },
              { at: [-2.9, 2.7, 12.5, 17.1], wing: [2.8, 3.9, 'lean'] },
            ],
          },
        ],
        // 4
        [
          'w879810948',
          'L',
          {
            edge: 5,
            wall: 'gault:#8f7f62',
            paint: '#e0b83f',
            lintel: 'render:#ebe8df',
            bay: { paint: '#ebe8df' },
            loft: ['box', 'light'],
            add: [
              { at: [0, 3.9, 9.3, 14.2], wing: [5.2, 7.3, 'shed'] },
              { at: [0, 3.9, 14.2, 18.6], wing: [2.6, 3.7, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 6 was built later than its neighbours: painted brick, a tall box bay in black timber and red
    // tiles with half hips.
    {
      type: 'detached',
      eaves: 5.6,
      ridge: 8.2,
      depth: 8.3,
      rear: false,
      roof: 'half',
      cover: 'plain:#8f5139',
      crest: '#9a573d',
      overhang: 0.2,
      wall: 'painted:#efece3',
      upper: 'painted:#efece3',
      sides: 'painted:#e6e2d7',
      quoins: false,
      trim: '#2f2c2a',
      gutter: '#2f2c2a',
      frame: '#e9e6dc',
      glazing: 'top',
      panes: [2, 2],
      bay: {
        shape: 'square',
        storeys: 2,
        wide: 2.3,
        out: 0.4,
        top: 'flat',
        lights: 4,
        at: 0.66,
        paint: '#2f2c2a',
        apron: 'painted:#efece3',
        base: 'painted:#efece3',
      },
      upperWindows: [[0.2, 0.95, 2]],
      porch: 'gable',
      hood: 'plain:#8f5139',
      doorStyle: 'half',
      paint: '#d8cfb8',
      stack: 'far',
      stackWall: 'gault:#94805f',
      stackLong: 0.8,
      pots: 2,
      garden: 'wall',
      gardenWall: 'gault:#c0ab7a',
      paving: 'tiles',
      drive: 'none',
      screen: true,
      homes: [
        [
          'w879810949',
          'R',
          {
            edge: 5,
            add: [
              { at: [2.3, 5.6, 8.3, 13], wing: [5.2, 7, 'shed'] },
              { at: [2.3, 5.6, 13, 16.4], wing: [2, 3.4, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 8 to 14a, one long roof over five houses in dark brick with white bays.
    {
      ...edwardian,
      eaves: 5.7,
      ridge: 8.05,
      depth: 9.3,
      bandAt: [3.29, 4.96],
      wall: 'gault:#94805f',
      lintel: 'render:#ebe8df',
      bay: { paint: '#ebe8df', base: 'gault:#94805f' },
      homes: [
        // 8
        [
          'w879810950',
          'L',
          {
            edge: 3,
            paint: '#26333a',
            garden: 'privet',
            loft: ['box', 'light'],
            roofLights: [0.37, 0.7],
            add: [
              { at: [0, 3.1, 9.3, 14.4], wing: [4.9, 7, 'shed'] },
              { at: [3.1, 4.9, 9.3, 14.4], wing: 2.9 },
              { at: [0, 4.9, 14.4, 20], wing: [2.7, 3.6, 'gable'] },
            ],
          },
        ],
        // 10
        [
          'w879810951',
          'R',
          {
            edge: 5,
            paint: '#3b3e44',
            loft: ['box', 'light'],
            roofLights: [0.42, 0.8],
            add: [
              { at: [2, 5.3, 9.3, 14], wing: [4.9, 7, 'shed'] },
              { at: [0, 2, 9.3, 14], wing: 2.8 },
              { at: [0, 5.3, 14, 19.3], wing: [2.5, 3.1, 'gable'] },
            ],
          },
        ],
        // 12
        [
          'w879810952',
          'L',
          {
            edge: 5,
            paint: '#33363b',
            loft: ['box', 'light'],
            roofLights: [0.15, 0.52],
            add: [
              { at: [0, 2.9, 9.3, 14], wing: [4.9, 7, 'shed'] },
              { at: [0, 3.9, 14, 19.3], wing: [2.7, 3.3, 'gable'] },
            ],
          },
        ],
        // 14
        [
          'w879810953',
          'R',
          {
            edge: 5,
            wall: 'gault:#c3ad78',
            paint: '#201d1c',
            garden: 'rail',
            add: [
              { at: [1.6, 4.3, 9.3, 14], wing: [5, 6.8, 'shed'] },
              { at: [0, 1.6, 9.3, 12.4], wing: 2.6 },
              { at: [1.6, 4.3, 14, 15.6], wing: [2.2, 3.1, 'lean'] },
            ],
          },
        ],
        // 14a
        [
          'w879810954',
          'L',
          {
            edge: 5,
            paint: '#4fb0cc',
            garden: 'privet',
            loft: ['box', 'light'],
            add: [
              { at: [0, 2.7, 9.3, 14], wing: [4.7, 6.8, 'shed'] },
              { at: [0, 3.3, 14, 19], wing: [2.5, 3, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 16 and 18.
    {
      ...edwardian,
      eaves: 5.6,
      ridge: 8.1,
      depth: 8.6,
      bandAt: [3.19, 4.86],
      wall: 'gault:#b0a37e',
      lintel: 'render:#ebe8df',
      bay: { paint: '#ebe8df', base: 'gault:#b0a37e' },
      homes: [
        // 16
        [
          'w879810946',
          'R',
          {
            edge: 3,
            paint: '#1f4436',
            garden: 'hedge',
            add: [
              { at: [1.7, 5.2, 8.6, 13.4], wing: [4.9, 7.1, 'shed'] },
              { at: [0, 1.7, 8.6, 13.4], wing: 2.5 },
            ],
          },
        ],
        // 18
        [
          'w879810945',
          'L',
          {
            edge: 3,
            paint: '#e6e4dc',
            garden: 'privet',
            loft: ['box', 'light'],
            roofLights: [0.16],
            add: [
              { at: [0, 3.5, 8.6, 13.4], wing: [4.9, 7.1, 'shed'] },
              { at: [3.5, 5.3, 8.8, 13], wing: 2.7 },
              { at: [0, 3.5, 13.4, 16], wing: [1.9, 3.4, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 20 and 22. No photograph: like the pairs beside them.
    {
      ...edwardian,
      eaves: 5.6,
      ridge: 8.1,
      depth: 8.3,
      bandAt: [3.19, 4.86],
      wall: 'gault:#aa9a75',
      lintel: 'render:#ebe8df',
      bay: { paint: '#ebe8df', base: 'gault:#aa9a75' },
      homes: [
        // 20
        [
          'w879810943',
          'R',
          {
            edge: 5,
            paint: '#2d3a4c',
            loft: ['box'],
            add: [
              { at: [2, 5.6, 8.3, 13.4], wing: [5.6, 7.6, 'hip'] },
              { at: [0, 2, 8.3, 12.8], wing: 2.9 },
            ],
          },
        ],
        // 22
        [
          'w879810944',
          'L',
          {
            edge: 5,
            paint: '#5b2f2f',
            loft: ['box'],
            add: [
              { at: [0, 3.3, 8.3, 13.9], wing: [4.9, 6.9, 'shed'] },
              { at: [3.3, 5.4, 11.6, 13.9], wing: 3.1 },
              { at: [0, 5.4, 13.9, 16.2], wing: 2.8 },
            ],
          },
        ],
      ],
    },
    // 24 and 26. The front of 26 is seen at the edge of the picture of 28.
    {
      ...edwardian,
      eaves: 5.4,
      ridge: 8.2,
      depth: 8.3,
      bandAt: [2.99, 4.66],
      wall: 'gault:#b19a6e',
      lintel: 'render:#ebe8df',
      bay: { paint: '#e0d9c6', base: 'gault:#b19a6e' },
      homes: [
        // 24
        [
          'w879810942',
          'R',
          { edge: 5, paint: '#33473f', add: [{ at: [2, 5.4, 8.3, 17.7], wing: [4.8, 6.6, 'shed'] }] },
        ],
        // 26
        [
          'w879810941',
          'L',
          {
            edge: 5,
            paint: '#3b3e44',
            garden: 'rail',
            loft: ['box'],
            add: [
              { at: [0, 3.1, 8.3, 13.8], wing: [4.8, 6.6, 'shed'] },
              { at: [3.1, 5.2, 9.6, 13.8], wing: 2.9 },
              { at: [0, 3.6, 13.8, 17.5], wing: 3.1 },
            ],
          },
        ],
      ],
    },
    // 28 stands alone, with a single sash on either side of the front.
    {
      ...edwardian,
      doorStyle: 'panel',
      eaves: 6,
      ridge: 8.7,
      depth: 8,
      bandAt: [3.59, 5.26],
      wall: 'gault:#a3957a',
      lintel: 'render:#d2c5a6',
      bay: { paint: '#e0d8c2', base: 'gault:#a3957a' },
      upperWindows: [
        [0.2, 0.95, 1],
        [0.72, 0.95, 1],
      ],
      homes: [
        // 28
        [
          'w166374897',
          'L',
          {
            edge: 5,
            paint: '#26324f',
            garden: 'rail',
            loft: ['box', 'light'],
            roofLights: [0.18],
            add: [
              { at: [0, 3.8, 8, 13.4], wing: [5, 7, 'shed'] },
              { at: [3.8, 5.7, 8, 13.4], wing: 3.2 },
              { at: [0, 4.6, 13.4, 16.2], wing: [1.9, 3.2, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 30 and 32, bare stone bays and one slate roof over bays and doors.
    {
      ...edwardian,
      type: 'verandaVilla',
      doorStyle: 'stained',
      quoins: false,
      dentil: 'brick:#a0604a',
      upperWindows: [
        [0.2, 0.78, 1],
        [0.72, 1.7, 2],
      ],
      eaves: 5.7,
      ridge: 8.5,
      depth: 9.2,
      bandAt: [3.29, 4.96],
      wall: 'gault:#b5a57e',
      lintel: 'render:#d2c5a6',
      bay: { paint: '#d2c0a0', base: 'gault:#b5a57e' },
      homes: [
        // 30
        [
          'w879810939',
          'R',
          {
            edge: 3,
            paint: '#8b9470',
            loft: ['box', 'light'],
            roofLights: [0.48, 0.85],
            add: [
              { at: [1.8, 5.4, 9.2, 14.2], wing: 7.5 },
              { at: [0, 1.8, 9.2, 14.2], wing: 3.4 },
              { at: [1.2, 5.4, 14.2, 17.2], wing: [2.8, 4.1, 'lean'] },
              { at: [0.6, 5.4, 17.2, 21], wing: [2.8, 3.8, 'gable'] },
            ],
          },
        ],
        // 32
        [
          'w879810940',
          'L',
          {
            edge: 5,
            paint: '#24508f',
            add: [
              { at: [0, 2.4, 9.2, 13.8], wing: [5.6, 7.1, 'shed'] },
              { at: [0, 2.9, 13.8, 16.4], wing: [2.2, 3.7, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 34 and 36, the same with white bays.
    {
      ...edwardian,
      type: 'verandaVilla',
      doorStyle: 'stained',
      quoins: false,
      dentil: 'brick:#a0604a',
      upperWindows: [
        [0.2, 0.78, 1],
        [0.72, 1.7, 2],
      ],
      eaves: 5.7,
      ridge: 8.4,
      depth: 8.9,
      bandAt: [3.29, 4.96],
      wall: 'gault:#bfa677',
      lintel: 'render:#ebe8df',
      bay: { paint: '#ebe8df', base: 'gault:#bfa677' },
      homes: [
        // 34
        [
          'w879810937',
          'R',
          {
            edge: 4,
            paint: '#cfccbf',
            loft: ['box', 'light'],
            roofLights: [0.3, 0.62],
            add: [
              { at: [1.9, 5.2, 8.9, 13.2], wing: 7.4 },
              { at: [1.8, 5.2, 13.2, 17.4], wing: [1.9, 3.7, 'lean'] },
            ],
          },
        ],
        // 36
        [
          'w879810938',
          'L',
          {
            edge: 2,
            paint: '#b3282d',
            garden: 'rail',
            loft: ['box', 'light'],
            roofLights: [0.3, 0.55],
            add: [
              { at: [0, 2.5, 8.9, 13.4], wing: [5.4, 7.3, 'shed'] },
              { at: [0, 3, 13.4, 17.4], wing: [1.9, 3.7, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 38 and 40, broad pair with red brick round the windows and brick bays. Only the
    // north half of 38 is in a photograph. The door arches and 40 are estimates.
    {
      ...edwardian,
      eaves: 6.2,
      ridge: 8.6,
      depth: 8.4,
      bandAt: [3.79, 5.46],
      wall: 'gault:#a88c68',
      lintel: 'brick:#a0604a',
      jambs: 'brick:#a0604a',
      bay: { walls: 'brick:#a0604a', top: 'flat', wide: 3, paint: '#a0604a' },
      upperWindows: [
        [0.2, 0.95, 1],
        [0.7, 1.5, 2],
      ],
      homes: [
        // 38
        [
          'w879810936',
          'R',
          {
            edge: 3,
            paint: '#33473f',
            garden: 'rail',
            loft: ['box', 'light'],
            roofLights: [0.15, 0.42],
            add: [
              { at: [2.7, 7, 8.4, 10], wing: [6, 7.5, 'gable'] },
              { at: [0, 7, 10, 15.6], wing: [2.3, 3.3, 'lean'] },
            ],
          },
        ],
        // 40
        [
          'w879810935',
          'L',
          {
            edge: 3,
            paint: '#2d3a4c',
            add: [
              { at: [0, 4.4, 8.4, 10.6], wing: [5, 6.3, 'lean'] },
              { at: [0, 5.4, 10.6, 13.8], wing: 2.7 },
            ],
          },
        ],
      ],
    },
    // 42 to 46, a terrace of three at the corner of Aylestone Road, dark brick with bare stone bays.
    {
      ...edwardian,
      doorStyle: 'panel',
      eaves: 5.9,
      ridge: 8.1,
      depth: 8.2,
      bandAt: [3.49, 5.16],
      wall: 'gault:#7f7159',
      sides: 'gault:#bfae84',
      lintel: 'render:#d2c5a6',
      bay: { paint: '#d2c5a6', base: 'gault:#7f7159' },
      homes: [
        // 42
        [
          'w879810934',
          'R',
          {
            edge: 5,
            paint: '#2a4f96',
            add: [
              { at: [2.1, 5.1, 8.2, 14], wing: [5.2, 7.2, 'shed'] },
              { at: [2.1, 5.1, 14, 15.8], wing: [2.3, 3.7, 'lean'] },
            ],
          },
        ],
        // 44
        [
          'w879810933',
          'L',
          {
            edge: 5,
            paint: '#e8e6de',
            add: [
              { at: [0, 3.3, 8.2, 15.4], wing: [5, 7.2, 'shed'] },
              { at: [3.3, 5.1, 9.8, 15.2], wing: 3.1 },
            ],
          },
        ],
        // 46
        [
          'w879810932',
          'L',
          {
            edge: 3,
            paint: '#33363b',
            garden: 'privet',
            flank: 'hedge',
            add: [{ at: [0.7, 4.7, 8.2, 15.2], wing: [4.9, 6.3, 'gable'] }],
          },
        ],
      ],
    },
    // 1 and 3. No photograph: like the pairs beside them.
    {
      ...edwardian,
      eaves: 5.6,
      ridge: 8.45,
      depth: 9.2,
      bandAt: [3.19, 4.86],
      wall: 'gault:#ad9c75',
      lintel: 'render:#ebe8df',
      bay: { paint: '#ebe8df', base: 'gault:#ad9c75' },
      homes: [
        // 3
        [
          'w879810974',
          'R',
          {
            edge: 3,
            paint: '#33473f',
            loft: ['box'],
            add: [
              { at: [1.9, 5.5, 9.2, 14.8], wing: [4.9, 7.2, 'shed'] },
              { at: [0, 1.9, 9.2, 14.8], wing: 3.2 },
            ],
          },
        ],
        // 1
        [
          'w879810975',
          'L',
          {
            edge: 1,
            paint: '#2d3a4c',
            flank: 'wall',
            add: [{ at: [0, 3.1, 9.2, 15], wing: [4.9, 7.2, 'shed'] }],
          },
        ],
      ],
    },
    // 5 stands alone. No photograph.
    {
      ...edwardian,
      eaves: 5.5,
      ridge: 8.6,
      depth: 8.5,
      bandAt: [3.09, 4.76],
      wall: 'gault:#b3a27a',
      lintel: 'render:#ebe8df',
      bay: { paint: '#ebe8df', base: 'gault:#b3a27a' },
      homes: [
        // 5
        [
          'w879810973',
          'R',
          {
            edge: 1,
            paint: '#2f3f3a',
            garden: 'hedge',
            loft: ['box'],
            add: [
              { at: [2, 5.7, 8.5, 15.3], wing: [5, 6.8, 'shed'] },
              { at: [0, 2, 8.5, 14.4], wing: 2.9 },
            ],
          },
        ],
      ],
    },
    // 7 and 9, red heads over the windows and red arches over the doors.
    {
      ...edwardian,
      eaves: 5.6,
      ridge: 8.2,
      depth: 8.4,
      bandAt: [3.19, 4.86],
      lintel: 'brick:#ab563f',
      bay: { paint: '#ebe8df', base: 'gault:#b3a27a' },
      homes: [
        // 9
        [
          'w879810972',
          'R',
          {
            edge: 0,
            wall: 'gault:#c9b88c',
            paint: '#17191b',
            loft: ['box'],
            add: [
              { at: [2.1, 5.3, 8.4, 15], wing: [4.7, 7.2, 'shed'] },
              { at: [0, 2.1, 12, 15], wing: 2.5 },
              { at: [0, 5.3, 15, 18.6], wing: [2.2, 3.3, 'lean'] },
            ],
          },
        ],
        // 7
        [
          'w879810971',
          'L',
          {
            edge: 0,
            wall: 'gault:#a89a7d',
            paint: '#25323c',
            garden: 'privet',
            loft: ['box'],
            add: [
              { at: [0, 3.5, 8.4, 14.4], wing: [5.2, 7.2, 'shed'] },
              { at: [0, 5.3, 14.4, 18.6], wing: [2.6, 3.9, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 11 and 13. 11 is seen at the edge of the picture of 9, 13 is an estimate.
    {
      ...edwardian,
      eaves: 5.6,
      ridge: 8.3,
      depth: 8.6,
      bandAt: [3.19, 4.86],
      wall: 'gault:#b7a37a',
      lintel: 'brick:#ab563f',
      bay: { paint: '#e4dcc6', base: 'gault:#b7a37a' },
      homes: [
        // 13
        [
          'w879810969',
          'R',
          {
            edge: 1,
            paint: '#5b2f2f',
            loft: ['box'],
            add: [
              { at: [1.9, 5.6, 8.6, 14.3], wing: [4.9, 7.1, 'shed'] },
              { at: [0, 1.9, 11.3, 14.3], wing: 2.8 },
              { at: [0, 5.6, 14.3, 16.8], wing: 2.8 },
            ],
          },
        ],
        // 11
        [
          'w879810970',
          'L',
          {
            edge: 1,
            paint: '#33363b',
            garden: 'privet',
            loft: ['box'],
            add: [
              { at: [0, 3.1, 8.6, 14.3], wing: [4.9, 7.1, 'shed'] },
              { at: [3.1, 5.5, 12.4, 16.3], wing: 2.9 },
            ],
          },
        ],
      ],
    },
    // 15 and 17, clean yellow brick, cream bays and red arches. The window heads are cream
    // in the photograph, but the kit has one finish for them and the arch.
    {
      ...edwardian,
      eaves: 5.4,
      ridge: 8.35,
      depth: 7.7,
      bandAt: [2.99, 4.66],
      wall: 'gault:#cbb886',
      lintel: 'brick:#ab563f',
      bay: { paint: '#e6dfcb', base: 'gault:#cbb886' },
      homes: [
        // 17
        [
          'w879810967',
          'R',
          {
            edge: 2,
            paint: '#4b6379',
            loft: ['box', 'light'],
            roofLights: [0.35, 0.72],
            add: [
              { at: [2.6, 5.5, 7.7, 13], wing: 7.6 },
              { at: [2.6, 5.5, 13, 14.6], wing: [1.95, 3, 'lean'] },
            ],
          },
        ],
        // 15
        [
          'w879810968',
          'L',
          {
            edge: 1,
            paint: '#2c4a6c',
            loft: ['light'],
            roofLights: [0.6],
            add: [
              { at: [0, 3.2, 7.7, 13], wing: [5.2, 7.4, 'shed'] },
              { at: [0, 3.2, 13, 15], wing: [1.95, 3, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 19 and 21, the same family.
    {
      ...edwardian,
      eaves: 5.4,
      ridge: 8.5,
      depth: 7.6,
      bandAt: [2.99, 4.66],
      wall: 'gault:#c2b48c',
      lintel: 'brick:#ab563f',
      bay: { paint: '#e6dfcb', base: 'gault:#c2b48c' },
      homes: [
        // 21
        [
          'w879810965',
          'R',
          {
            edge: 2,
            paint: '#7db4cd',
            loft: ['box', 'light'],
            roofLights: [0.28],
            add: [
              { at: [2, 5.4, 7.6, 12.9], wing: 8 },
              { at: [0, 2, 7.6, 12.9], wing: 3.1 },
              { at: [0, 5.4, 12.9, 17.5], wing: 3.1 },
            ],
          },
        ],
        // 19
        [
          'w879810966',
          'L',
          {
            edge: 0,
            paint: '#2f3f3a',
            garden: 'privet',
            bay: { paint: '#ebe8df' },
            loft: ['box'],
            add: [
              { at: [0, 3.1, 7.6, 12.7], wing: 7.7 },
              { at: [0, 3.1, 12.7, 14.6], wing: [1.95, 3.2, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 23 and 25, narrow, with tall stone bays under low slate caps.
    {
      ...edwardian,
      eaves: 5.6,
      ridge: 8.55,
      depth: 9.4,
      bandAt: [3.19, 4.86],
      wall: 'gault:#b0a07a',
      lintel: 'render:#d2c5a6',
      bay: {
        paint: '#d2c0a0',
        base: 'gault:#b0a07a',
        storeys: 2,
        top: 'turret',
        rise: 1.1,
        lights: 1,
        apron: 'render:#d2c0a0',
      },
      upperWindows: [[0.2, 0.8, 1]],
      homes: [
        // 25
        [
          'w879810963',
          'R',
          {
            edge: 1,
            wall: 'gault:#c0aa74',
            paint: '#2a62b8',
            loft: ['box'],
            add: [
              { at: [1.3, 4.5, 9.4, 16.4], wing: [4.9, 7.1, 'shed'] },
              { at: [0, 1.3, 9.4, 16.4], wing: 2.7 },
              { at: [0, 4.5, 16.4, 18.8], wing: 3.1 },
            ],
          },
        ],
        // 23
        [
          'w879810964',
          'L',
          {
            edge: 1,
            wall: 'gault:#a89b7a',
            paint: '#3e4450',
            lintel: 'render:#ebe8df',
            bay: { paint: '#ebe8df', apron: 'render:#ebe8df' },
            loft: ['box'],
            add: [
              { at: [0, 3.2, 9.4, 16.5], wing: 7.8 },
              { at: [3.2, 4.6, 9.4, 16], wing: 3.4 },
            ],
          },
        ],
      ],
    },
    // 27 to 35, five under one roof with tall bays at both ends.
    {
      ...edwardian,
      eaves: 5.5,
      ridge: 8.5,
      depth: 9.4,
      bandAt: [3.09, 4.76],
      wall: 'gault:#b8a478',
      lintel: 'render:#ebe8df',
      bay: { paint: '#d2c5a6', base: 'gault:#b8a478' },
      homes: [
        // 35
        [
          'w879810958',
          'R',
          {
            edge: 3,
            bay: { storeys: 2, top: 'turret', rise: 1.1, lights: 1, paint: '#ebe8df', apron: 'render:#ebe8df' },
            upperWindows: [[0.2, 0.75, 1]],
            paint: '#2d3a4c',
            loft: ['box'],
            add: [
              { at: [2.5, 5.2, 9.4, 11.6], wing: 7.8 },
              { at: [2.5, 5.2, 11.6, 15.4], wing: [5.3, 7, 'shed'] },
            ],
          },
        ],
        // 33
        [
          'w879810959',
          'L',
          {
            edge: 1,
            paint: '#3b3e44',
            bay: { paint: '#e6e0cc' },
            cover: 'slate:#5a616b',
            loft: ['box', 'light'],
            roofLights: [0.6],
            add: [
              { at: [0, 3.6, 9.4, 16], wing: [5.2, 7.6, 'shed'] },
              { at: [3.6, 5.4, 12.3, 15.7], wing: 3.4 },
            ],
          },
        ],
        // 31
        [
          'w879810960',
          'R',
          {
            edge: 3,
            paint: '#1c1c1e',
            bay: { paint: '#ebe8df' },
            garden: 'privet',
            loft: ['box', 'light'],
            roofLights: [0.35, 0.65],
            add: [
              { at: [2.1, 5.1, 9.4, 15.6], wing: [5.2, 7.3, 'shed'] },
              { at: [0, 2.1, 12.2, 15.6], wing: 3.3 },
              { at: [2.1, 5.1, 15.6, 18.2], wing: [2.5, 3.4, 'lean'] },
            ],
          },
        ],
        // 29
        [
          'w879810961',
          'L',
          {
            edge: 1,
            paint: '#8fae9f',
            bay: { paint: '#ebe8df' },
            loft: ['box', 'light'],
            roofLights: [0.5],
            add: [
              { at: [0, 3.2, 9.4, 15.8], wing: [5, 7.3, 'shed'] },
              { at: [0, 3.2, 15.8, 18.4], wing: [2.8, 3.5, 'lean'] },
            ],
          },
        ],
        // 27
        [
          'w879810962',
          'R',
          {
            edge: 3,
            bay: { storeys: 2, top: 'turret', rise: 1.1, lights: 1, apron: 'render:#d2c5a6' },
            upperWindows: [[0.2, 0.75, 1]],
            paint: '#2f3f3a',
            cover: 'slate:#5a616b',
            loft: ['box', 'light'],
            roofLights: [0.25, 0.75],
            add: [
              { at: [2.7, 5.6, 9.4, 14.4], wing: [5.4, 6.8, 'shed'] },
              { at: [2.7, 5.6, 14.4, 16], wing: [2.8, 4.5, 'lean'] },
            ],
          },
        ],
      ],
    },
    // 41 to 45 beside the path to Ferry Path. Flat red heads with keystones and a light over the
    // door. 43 is painted white.
    {
      ...edwardian,
      porch: 'none',
      doorLintel: true,
      doorStyle: 'panel',
      eaves: 5.7,
      ridge: 8.4,
      depth: 8.6,
      bandAt: [3.29, 4.96],
      wall: 'gault:#c6b07c',
      lintel: 'brick:#b0553a',
      bay: { paint: '#cdb98f', base: 'gault:#c6b07c' },
      upperWindows: [
        [0.2, 0.85, 1],
        [0.71, 1.4, 3],
      ],
      homes: [
        // 45
        [
          'w879810955',
          'R',
          {
            edge: 5,
            paint: '#5b2f2f',
            // Double gates and a side gate in tongue and groove between brick piers.
            fences: [
              ['wall', [-2.3, -3.7], [-1.6, -3.74], 1.95],
              ['fence', [-6.4, -3.54], [-2.3, -3.76], 1.75, '#857a6c'],
              ['wall', [-7.2, -3.45], [-6.4, -3.47], 1.95],
              ['fence', [-8.7, -3.47], [-7.2, -3.52], 1.75, '#857a6c'],
            ],
            add: [
              { at: [-2.8, 6, 8.4, 13.8], wing: [5.9, 7.4, 'cross'] },
              { at: [1.1, 6, 13.8, 18.5], wing: 2.7 },
            ],
          },
        ],
        // 43
        [
          'w879810956',
          'L',
          {
            edge: 1,
            wall: 'painted:#ebe8e0',
            lintel: 'painted:#ebe8e0',
            band: 'painted:#e4e1d8',
            dentil: 'painted:#e4e1d8',
            bay: { paint: '#ebe8df', base: 'painted:#ebe8e0' },
            paint: '#3b3e44',
            garden: 'privet',
            loft: ['box', 'light'],
            roofLights: [0.5],
            add: [
              { at: [0, 3.3, 8.6, 13.4], wing: [5, 7.2, 'shed'] },
              { at: [0, 3.3, 13.4, 15], wing: [1.8, 3.4, 'lean'] },
            ],
          },
        ],
        // 41
        [
          'w879810957',
          'R',
          {
            edge: 3,
            paint: '#2c7076',
            garden: 'rail',
            flank: 'rail',
            loft: ['box', 'light'],
            roofLights: [0.3, 0.55],
            add: [{ at: [2.3, 5.3, 8.6, 13.6], wing: [6.6, 8.3, 'gable'] }],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
