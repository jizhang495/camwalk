import type { StreetStudy } from '../streetStudies'
import { tavistock } from '../tavistockRoad'

// McManus estate, Tavistock Road. The estate turns through a right angle
// between these pairs. TL4060 last returns put the long crests 7.0–7.2 m
// above the gardens. The long slope comes down over the ground floor.
// At No. 50 the brochure gives the front hall, high WC light, garden
// room and continuous flat-topped dormer (30 September 2025).
// https://www.onthemarket.com/details/17955636/
// See the individual records for measured sections and estimated details.
const tiles = 'concrete:#62584c'
const brick = 'brick:#9e654f'
const white = 'board:#e5e5da'
export default {
  tarmac: true,
  homes: [
    ...tavistock,
    // Nos. 54 and 56 turn gable-end to the road. TL4060 places their
    // transverse crests near 4.6 m. A separate low brick wing contains
    // each entrance, facing the road at No. 54 and the drive at No. 56.
    // https://www.rightmove.co.uk/house-prices/details/09e3d5c5-5b24-45e9-b8bc-561a71d498ad
    // https://www.rightmove.co.uk/house-prices/details/9eaec2e4-d996-4c4b-9621-bf3b44fed121
    {
      type: 'lowBungalow',
      ridge: 4.71,
      eaves: 2.59,
      roof: 'gable',
      ridges: 'across',
      overhang: 0.18,
      wall: brick,
      cover: tiles,
      crest: '#726353',
      trim: '#f1eade',
      gutter: '#dfdccc',
      sides: brick,
      split: 2.17,
      stack: 'none',
      glazing: 'top',
      garden: 'open',
      porch: 'none',
      doorStyle: 'none',
      homes: [
        [
          'w163036894',
          'R',
          {
            edge: 5,
            main: [0, 6.64],
            upper: 'board:#4b4c4b',
            patches: [[0.688, 4.97, 0.07, 2.17, 'render:#e9e4dd']],
            lower: [
              [0.829, 1.81, 3, 2.12, 1.17],
              [0.54, 1.79, 3, 2.12, 1.17],
            ],
            side: {
              eaves: 2.61,
              roof: 'flat',
              wall: brick,
              trim: '#e9e3db',
              paint: '#333535',
              walls: { front: { door: 0.187, lower: [[0.666, 1.86, 3, 2.16, 1.28]] } },
            },
            door: 3.32,
            drive: 'front',
            paving: 'gravel',
            fences: [
              ['hedge', [9.98, -0.63], [9.98, -3.92], 1.58, '#556735'],
              ['hedge', [0.16, -0.51], [0.16, -2.38], 0.84, '#53623e'],
            ],
          },
        ],
        [
          'w163036853',
          'R',
          {
            edge: 3,
            main: [0, 6.23],
            // The second, broader gable rises behind the boarded one.
            depth: 5.82,
            rear: { eaves: 2.69, ridge: 4.77, roof: 'gable', wall: brick },
            upper: 'board:#864231',
            patches: [[0.636, 4.87, 0.08, 2.17, 'render:#e4e4dc']],
            lower: [
              [0.792, 1.8, 3, 2.12, 1.19],
              [0.449, 1.74, 3, 2.12, 1.19],
            ],
            side: {
              eaves: 2.67,
              roof: 'flat',
              wall: 'brick:#935840',
              trim: '#e9e6df',
              paint: '#5d382b',
              walls: { front: { lower: [] }, right: { door: 0.74, lower: [[0.32, 0.85, 1, 2.12, 1.2]] } },
            },
            drive: 'side',
            paving: 'block',
            garden: 'beds',
          },
        ],
      ],
    },
    // The floor plan and garden of No. 42 show the single-storey utility
    // extension and detached brick garage, with their doors on the returns.
    // The pair at No. 44 faces the other arm. The 2026 listing for
    // No. 42 shows its stepped frontage and a pale shutter on No. 44.
    // https://www.rightmove.co.uk/house-prices/details/decc614f-0d23-4f00-9d20-e419b851c57e
    // https://homes.bidwells.co.uk/properties/tavistock-road-cambridge/rps_bid-CAM250243/
    {
      type: 'lowBungalow',
      edge: 2,
      setBack: 1.09,
      depth: 6.74,
      eaves: 3.86,
      rearEaves: 4.76,
      floors: 2,
      upperWindows: [],
      ridgeAt: 3.87,
      ridge: 7.17,
      overhang: 0.19,
      wall: 'render:#e1e0d4',
      sides: brick,
      cover: tiles,
      crest: '#75685d',
      gutter: '#d5d3c4',
      trim: '#eeeade',
      glazing: 'mixed',
      porch: 'hood',
      porchSize: [1.6, 0.68],
      paving: 'block',
      drive: 'front',
      garden: 'open',
      crossing: 4.43,
      plot: 7.1,
      bins: false,
      doorStyle: 'half',
      paint: '#403938',
      lower: [[0.358, 0.73, 1, 3.62, 0.93]],
      patches: [[0.247, 3.43, 0.08, 3.81, 'plank:#66463d']],
      dormers: [[0.718, 3.28, 3, 5.02, 1.26]],
      dormerWall: white,
      homes: [
        [
          'w190443590',
          'L',
          {
            // Leave space for the shared vehicle drive beside the gable.
            stretch: [-0.7, 0.24],
            paint: '#ebeae2',
            glazing: 'plain',
            porch: 'none',
            drive: 'none',
            paving: 'concrete',
            walls: {
              left: { lower: [[0.44, 1.06, 2, 2.12, 1.02]], gable: [[0.402, 1.13, 2, 5.22, 1.05]] },
              rear: {
                lower: [[0.751, 1.27, 2, 2.18, 1.22]],
                upper: [
                  [0.314, 2.16, 3, 4.59, 1.02],
                  [0.764, 1.25, 2, 4.59, 1.02],
                ],
              },
            },
            add: [
              {
                at: [3.18, 6.7, -1.09, 0],
                wing: {
                  eaves: 2.79,
                  ridge: 3.85,
                  roof: 'lean',
                  wall: 'render:#e3dfd6',
                  walls: { front: { lower: [[0.51, 2.27, 3, 2.2, 1.29]] } },
                },
              },
              {
                at: [3.02, 6.65, 6.74, 10.12],
                wing: {
                  eaves: 2.58,
                  ridge: 3.42,
                  roof: 'lean',
                  wall: brick,
                  cover: tiles,
                  trim: '#eeeade',
                  walls: {
                    rear: { lower: [[0.529, 1.56, 2, 2.15, 1.19]] },
                    left: { door: 0.386 },
                    right: {},
                  },
                },
              },
              {
                at: [-2.89, 0, 13.38, 18.93],
                wing: {
                  eaves: 2.39,
                  roof: 'flat',
                  wall: brick,
                  trim: '#d9d9d4',
                  garage: true,
                  paint: '#d6cdc1',
                  walls: {
                    right: { door: 0.8, lower: [[0.535, 1.13, 2, 2.08, 0.61]] },
                    rear: { lower: [[0.505, 1.32, 2, 2.1, 0.71]] },
                    left: {},
                  },
                },
              },
            ],
          },
        ],
        [
          'w163036855',
          'R',
          {
            edge: 4,
            stretch: [-0.24, 0],
            main: [0, 7.15],
            side: { garage: true, eaves: 2.64, roof: 'flat', wall: brick, paint: '#dedbd4', trim: '#e8e8dc' },
            stack: 'left',
            stackIn: 0.38,
            stackHigh: 0.59,
            stackWall: brick,
            pots: 2,
            paint: '#aeb3b1',
            doorStyle: 'panel',
            door: 3.81,
            porchSize: [2.61, 0.51],
            lower: [
              [0.552, 1.17, 1, 2.09, 0.34],
              [0.423, 0.66, 1, 3.71, 0.72],
            ],
            add: [
              {
                at: [0, 3.51, -1.09, 0],
                wing: {
                  eaves: 2.79,
                  ridge: 3.85,
                  roof: 'lean',
                  wall: 'render:#e3dfd6',
                  walls: { front: { lower: [[0.49, 2.22, 3, 2.18, 1.36]] } },
                },
              },
            ],
            patches: [[0.576, 2.04, 0.07, 2.79, 'plank:#70534a']],
            dormers: [[0.82, 3.33, 3, 5.02, 1.26]],
            dormerWall: 'plank:#786053',
            walls: {
              right: { gable: [[0.64, 1.17, 2, 5.21, 1.02]] },
              // Mirror the two upper rooms of No. 42. The window widths here are estimates.
              rear: {
                lower: [
                  [0.282, 1.64, 2, 2.12, 2],
                  [0.715, 1.18, 2, 2.12, 1.17],
                ],
                upper: [
                  [0.234, 1.25, 2, 4.59, 1.02],
                  [0.685, 2.16, 3, 4.59, 1.02],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      type: 'lowBungalow',
      edge: 3,
      eaves: 2.87,
      rearEaves: 4.78,
      ridgeAt: 5.35,
      ridge: 7.18,
      roof: 'gable',
      wall: 'render:#e0d8b9',
      sides: brick,
      cover: tiles,
      crest: '#64574a',
      frame: '#e8e9e0',
      gutter: '#55534b',
      trim: '#d8d5c8',
      stack: 'middle',
      stackWall: brick,
      stackHigh: 0.68,
      pots: 1,
      doorStyle: 'half',
      glazing: 'mixed',
      garden: 'beds',
      drive: 'side',
      paving: 'concrete',
      crossing: 4.41,
      porch: 'none',
      lower: [
        [0.307, 0.92, 1, 2.14, 0.4],
        [0.691, 2.31, 3, 2.17, 1.27],
      ],
      patches: [[0.202, 2.78, 0.08, 2.83, white]],
      dormers: [[0.691, 3.22, 3, 5.1, 1.22]],
      dormerWall: white,
      homes: [
        [
          'w163036872',
          'L',
          {
            wall: 'render:#d9d6c8',
            paint: '#683c30',
            drive: 'front',
            paving: 'block',
            patches: [[0.204, 2.94, 0.08, 2.82, 'board:#6b5147']],
            add: [{ at: [3.1, 7.2, 8.91, 11.98], wing: 2.69 }],
          },
        ],
        [
          'w190443589',
          'R',
          {
            edge: [5, 1],
            ridgeAt: 4.35,
            eaves: 3.65,
            upperWindows: [],
            front: {
              eaves: 2.84,
              roof: 'lean',
              ridge: 3.71,
              wall: 'render:#e9e4d5',
              walls: { front: { lower: [[0.5, 2.24, 3]] } },
            },
            lower: [[0.316, 0.92, 1, 2.1, 0.42]],
            paint: '#934631',
            patches: [[0.199, 2.59, 0.08, 3.58, 'board:#653e33']],
            garden: 'open',
            stack: 'none',
            dormers: [[0.688, 2.96, 3, 5.1, 1.21]],
          },
        ],
        [
          'w163036871',
          'L',
          {
            paint: '#e8e6dc',
            drive: 'none',
            stack: 'right',
            pots: 2,
            dormers: [
              [0.309, 0.63, 1, 3.66, 0.68],
              [0.735, 3.56, 3, 4.82, 1.12],
            ],
            leaves: '#55612e',
            add: [{ at: [3.12, 6.76, 8.64, 11.42], wing: { eaves: 2.7, roof: 'flat', glazed: true } }],
          },
        ],
        [
          'w190443593',
          'R',
          {
            paint: '#5b4640',
            stack: 'none',
            garden: 'open',
            paving: 'block',
            wall: 'render:#ddd7c9',
            dormers: [[0.734, 3.38, 3, 4.82, 1.12]],
            add: [{ at: [0.11, 4.29, 8.7, 11.32], wing: 2.72 }],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
