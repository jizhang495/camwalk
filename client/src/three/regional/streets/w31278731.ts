import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Newmarket Road east of Whitehill Road. Hugh Venables, 30 July 2017,
// https://www.geograph.org.uk/photo/5480397. The 2019 EA surface on TL4555
// resolves the individual roofs and the gap between the two bungalows.
const red = 'brick:#894f38:#70442d:0.41'
const slate = 'slate:#544d48'
const bungalow = {
  type: 'bungalow',
  edge: 3,
  eaves: 2.91,
  ridge: 5.21,
  cover: slate,
  crest: '#9d5c45',
  trim: '#e2ded3',
  gutter: '#33312f',
  glazing: 'top',
  tall: [1.55, 1.31],
  heads: [2.55, 5.09],
  doorStyle: 'none',
  porch: 'none',
  garden: 'wall',
  gardenWall: red,
  drive: 'side',
  paving: 'concrete',
  walls: { left: { door: 0.69, lower: [[0.34, 0.86, 1]] } },
} satisfies Omit<HomeRow, 'homes'>

const corner = {
  type: 'detached',
  edge: 5,
  eaves: 5.44,
  ridge: 7.42,
  stackWall: 'gault:#98816a',
  pots: 2,
  cover: 'plain:#514b40',
  gutter: '#33302e',
  trim: '#e8e2d9',
  wall: 'gault:#a07a5b:#835f4a:0.45',
  bay: false,
  porch: 'hood',
  garden: 'hedge',
  drive: 'front',
  paving: 'tarmac',
  glazing: 'top',
} satisfies Omit<HomeRow, 'homes'>

// John Sutton, 13 September 2025, https://www.geograph.org.uk/photo/8147646.
// A brick pier separates the front and side casements on the pale bay.
// The trees mask most of the houses beyond it.
const east = {
  type: 'detached',
  eaves: 5.41,
  ridge: 7.77,
  wall: 'render:#ece7db',
  cover: 'slate:#595656',
  trim: '#f1ece1',
  gutter: '#3e3935',
  stackWall: 'gault:#9d8566',
  pots: 4,
  potColour: '#bd734f',
  stackBand: 'gault:#c4af8b',
  stack: 'middle',
  frame: '#f0eee5',
  porch: 'recess',
  garden: 'hedge',
  drive: 'side',
  paving: 'block',
} satisfies Omit<HomeRow, 'homes'>

export default {
  tarmac: true,
  footway: 4.14,
  // Distances between the private driveways are estimated against the
  // fence ends. The carriageway goes west, so the north verge is +1.
  verges: [
    [4, 1, 10.2, 20.34],
    [4, 1, 22.92, 32.13],
    [1, 1, 8.31, 14.19],
    [0, 1, 49.2, 58.14],
    [0, 1, 35.86, 43.02],
    [0, 1, 14.3, 23.13],
    [0, 1, 2.41, 9.2],
    [0, -1, 26.43, 41.67],
    [0, -1, 45.34, 52.65],
    [0, -1, 13.23, 21.4],
  ],
  // The two mature crowns are across the road from the sapling in
  // September 2025. Trunks stand clear of the cycleway w169994347.
  limes: [
    [0, 57.68, 5.91, 3.72],
    [0, 21.39, 5.02, 4.26],
    [0, 49.19, -4.94, 8.39],
    [0, 17.42, -4.85, 11.28],
    [4, 17.01, 5.09, 9.2],
  ],
  posts: [
    [4, 1, 18.47, 'lamp', 0.82, 9.8],
    [3, 1, 28.16, 'lamp', 0.43, 9.8],
    [2, 1, 61.05, 'lamp', 0.45, 9.8],
    [2, 1, 24.13, 'lamp', 0.46, 9.8],
    [0, 1, 55.73, 'lamp', 1.23, 11.83],
    [0, 1, 31.37, 'lamp', 0.61, 10.48],
    [0, 1, 18.45, 'pole', 1.44, 7.91],
    [0, 1, 3.07, 'lamp', 0.66, 10.42],
  ],
  homes: [
    {
      ...corner,
      // Permission to replace 585 was granted on 5 December 2018. The
      // December 2019 survey and the map retain its L-shaped plan.
      // https://democracy.cambridge.gov.uk/ieDecisionDetails.aspx?ID=4845
      edge: [5, 1],
      depth: 5.18,
      front: {
        roof: 'hip',
        eaves: 5.49,
        ridge: 7.51,
        walls: {
          front: { lower: [[0.47, 2.8, 4]], upper: [[0.47, 2.8, 4]] },
          right: {
            upper: [
              [0.2, 0.6, 1],
              [0.87, 0.61, 1],
            ],
          },
        },
      },
      homes: [
        [
          'w169707441',
          'R',
          {
            door: 1.29,
            lower: [],
            upperWindows: [[0.157, 1.22, 2]],
            walls: { right: { upper: [[0.23, 0.59, 1]], lower: [[0.26, 0.5, 1]] } },
            drive: 'full',
            garden: 'open',
            stack: 'middle',
          },
        ],
      ],
    },
    {
      ...bungalow,
      homes: [
        [
          'w169707447',
          'L',
          {
            wall: 'render:#9d9286',
            garden: 'open',
            lower: [],
            bay: {
              twin: true,
              at: 0.736,
              wide: 1.97,
              out: 0.29,
              shape: 'square',
              top: 'hood',
              lights: 3,
            },
            hood: '#efede8',
            ridges: 'across',
          },
        ],
        [
          'w169707443',
          'L',
          {
            wall: 'render:#e1d6b8',
            ridge: 5.08,
            stack: 'middle',
            stackWall: 'gault:#b49f76',
            pots: 2,
            bins: false,
            piers: 'cap',
            lower: [
              [0.242, 2.41, 5],
              [0.748, 2.22, 4],
            ],
          },
        ],
      ],
    },
    {
      ...corner,
      homes: [
        [
          'w169707444',
          'L',
          {
            main: [0, 5.36],
            depth: 8.97,
            side: { eaves: 4.78, ridge: 5.35, roof: 'shed', wall: red },
            wall: 'render:#ddcfb8',
            ridge: 7.08,
            stack: 'none',
            garden: 'wall',
            gardenWall: red,
            walls: {
              left: {
                upper: [
                  [0.27, 0.58, 1],
                  [0.51, 1.27, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      ...east,
      homes: [
        [
          'w169707454',
          'R',
          {
            edge: 5,
            depth: 10.55,
            side: { roof: 'hip', eaves: 5.15, ridge: 7.15 },
            screen: false,
            garden: 'open',
            drive: 'full',
            bay: {
              shape: 'canted',
              at: 0.72,
              out: 0.63,
              wide: 2.68,
              storeys: 2,
              walls: 'gault:#b7a48c',
              brick: 'brick:#84614d',
              apron: 'gault:#ada288',
              lights: 3,
              top: 'hood',
              skirt: true,
            },
            upperWindows: [[0.229, 1.14, 2]],
            trim: '#f6f0e8',
            stack: 'right',
            stackIn: 1.25,
            stackHigh: 1.12,
          },
        ],
        [
          'w169707450',
          'L',
          {
            edge: 3,
            depth: 10.76,
            ridge: 7.46,
            cover: 'plain:#9e6649',
            gables: [{ wide: 3.71, out: 0.22, at: 0.57, top: 7.31 }],
            stack: 'none',
            wall: 'gault:#b5a893:#907c64:0.36',
            rear: 3.04,
            paint: '#393a36',
            garden: 'hedge',
          },
        ],
        [
          'w169707442',
          'R',
          {
            edge: 7,
            ridge: 7.19,
            depth: 9.16,
            side: 2.63,
            cover: 'plain:#695146',
            wall: 'brick:#906147',
            garden: 'privet',
            drive: 'front',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
