import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Kendal Way at the southern bend. Fronts and shared roof lines fitted to
// the EA 1 m survey and John Sutton's view of 22 April 2019.
// https://www.geograph.org.uk/photo/6128683
// Both halves belong under one hip. Individual high returns on the ends
// include the slope of that roof. Side additions and garden depths estimated.
const stock: HomeChange = {
  depth: 7.84,
  wall: 'gault:#d6c79d:#cbbf9d:0.32',
  upper: 'gault:#d6c79d:#cbbf9d:0.32',
  quoins: false,
  cover: 'agedClay:#5e564e',
  crest: '#806953',
  stackWall: 'gault:#ab9266',
  stackLong: 1.14,
  stackHigh: 1.05,
  pots: 4,
  gutter: '#e0ddd2',
  trim: '#e6e2d6',
  pipes: 'stack',
  glazing: 'top',
  heads: [2.3, 5.23],
  tall: [1.46, 1.29],
  upperWindows: [
    [0.2, 1.49, 2],
    [0.68, 1.63, 2],
  ],
  door: 1.08,
  bay: { shape: 'square', at: 0.69, wide: 2.31, out: 0.7, hipRise: 0.59 },
  garden: 'picket',
  pickets: '#978f7c',
  drive: 'side',
  paving: 'gravel',
  divider: 'hedge',
  dividerHigh: 0.91,
  bins: true,
}
const dash = 'dash:#9c9077'
const sand = 'dash:#d1c0a4'

export default {
  tarmac: true,
  // The narrow grass strip breaks at the corner beside 95. Parking is
  // illustrative, leaving the drives either side of the bend open.
  verges: [[2, 1, 12.4, 30.16]],
  parking: [
    [11, 3.64, 1.925, 2, true],
    [14, 4.17, -1.927, 1],
  ],
  posts: [
    [13, -1, 3.39, 'lamp', 0.24, 4.89],
    [13, 1, 3.27, 'pole', 0.23, 9.58],
    [15, -1, 5.94, 'lamp', 0.24, 5.18],
  ],
  homes: [
    // On the straight, survey sections show a shared hip with a short
    // ridge across each pair. The view past Shirley Grove shows the
    // closer corner of 166/168. Other casements, bays and gates here
    // are estimates from the better exposed pairs around the bend.
    {
      type: 'hoodedRow',
      ...stock,
      edge: 3,
      depth: 7.5,
      levels: [9.21, 11.46],
      gutter: '#45423e',
      pipe: '#45423e',
      homes: [
        [
          'w131105910',
          'L',
          {
            paint: '#4b5c52',
            paving: 'flags',
            garden: 'beds',
            walls: { left: { lower: [], upper: [[0.44, 0.7, 1]] } },
          },
        ],
        ['w430102142', 'R', { paint: '#754a38', doorStyle: 'half', pickets: '#aba18e', screen: true }],
      ],
    },
    {
      type: 'hoodedRow',
      ...stock,
      edge: 1,
      levels: [9.12, 11.42],
      garden: 'hedge',
      leaves: '#6a8545',
      paving: 'concrete',
      homes: [
        [
          'w430102144',
          'L',
          {
            paint: '#444d48',
            screen: true,
            walls: { left: { lower: [], upper: [[0.5, 0.77, 1, 5.24, 1.34]] } },
          },
        ],
        ['w131054956', 'R', { paint: '#6e6052', garden: 'picket', doorStyle: 'tall' }],
      ],
    },
    {
      type: 'hoodedRow',
      ...stock,
      edge: 3,
      levels: [9.02, 11.19],
      wall: 'gault:#cbbf9d:#c7ba98:0.31',
      upper: 'gault:#cbbf9d:#c7ba98:0.31',
      homes: [
        [
          'w131105997',
          'L',
          { paint: '#444f52', garden: 'open', paving: 'block', drive: 'front', screen: true },
        ],
        ['w430102156', 'R', { paint: '#826a5c', garden: 'hedge', leaves: '#748449', paving: 'flags' }],
      ],
    },
    // Nos 172 and 170, west of the road. One high, narrow landing light.
    {
      type: 'hoodedRow',
      ...stock,
      edge: 1,
      levels: [8.92, 11.16],
      homes: [
        [
          'w430102158',
          'L',
          {
            walls: { left: { lower: [], upper: [[0.41, 0.68, 1, 5.27, 1.45]] } },
            paint: '#555b5b',
          },
        ],
        ['w131054974', 'R', { paint: '#71674d' }],
      ],
    },
    // Nos 173 and 175. The dark red joinery and the newer hood belong
    // to the near half only. Keep its flank window clear of the lean-to.
    {
      type: 'hoodedRow',
      ...stock,
      depth: 8.36,
      edge: 3,
      levels: [8.79, 10.87],
      gutter: '#34312c',
      pipe: '#34312c',
      bay: { ...stock.bay, wide: 2.44, out: 0.76, at: 0.72, hipRise: 0.72 },
      garden: 'privet',
      leaves: '#75954b',
      homes: [
        ['w131105995', 'L', { paint: '#59554f' }],
        [
          'w430102159',
          'R',
          {
            frame: '#612d27',
            paint: '#633024',
            sill: '#6e4538',
            hood: 'plain:#9b4c35',
            walls: { right: { lower: [], upper: [[0.56, 0.82, 1, 5.2, 1.43]] } },
            add: [
              {
                at: [6.43, 8.76, 3.62, 8.1],
                wing: {
                  eaves: 2.43,
                  ridge: 3.41,
                  roof: 'hip',
                  wall: 'gault:#cdbf9a:#c4b89e:0.34',
                },
              },
            ],
          },
        ],
      ],
    },
    // Front gardens turn progressively towards the south. No. 178
    // received an application for side and rear additions in 2017.
    // Retain the paired roof recorded in both the height and map data.
    // https://democracy.cambridge.gov.uk/documents/s41204/171481FUL%20-%20Report.pdf
    {
      type: 'hoodedRow',
      ...stock,
      edge: 1,
      levels: [8.72, 11.01],
      homes: [
        ['w430102161', 'L', { paint: '#5c3f39', garden: 'privet', leaves: '#778f50', drive: 'none' }],
        [
          'w131055001',
          'R',
          {
            paint: '#3c4942',
            paving: 'concrete',
            walls: { right: { lower: [], upper: [[0.52, 0.7, 1, 5.24, 1.28]] } },
          },
        ],
      ],
    },
    {
      type: 'hoodedRow',
      ...stock,
      edge: 2,
      levels: [8.59, 10.87],
      gutter: '#4b4942',
      pipe: '#48453f',
      cover: 'agedClay:#635549',
      homes: [
        ['w430102167', 'L', { paint: '#494845', garden: 'picket', doorStyle: 'tall', screen: true }],
        // Keep the short hedge behind the turning footway.
        [
          'w131054965',
          'R',
          { paint: '#30454c', garden: 'hedge', footway: 4.94, leaves: '#717e45', paving: 'block' },
        ],
      ],
    },
    // Nos 95 and 97. Hugh Venables, 20 August 2014. Omit the temporary
    // building works. No new outline next to 97 in the December 2026 map.
    // https://www.geograph.org.uk/photo/4337850
    {
      type: 'hoodedRow',
      edge: 3,
      depth: 7.95,
      levels: [8.31, 10.61],
      wall: dash,
      upper: dash,
      plinth: 'brick:#805644',
      quoins: false,
      cover: 'plain:#624d3a',
      stackWall: 'brick:#855e4b',
      stackLong: 1.15,
      stackHigh: 0.99,
      pots: 3,
      pipes: 'stack',
      pipe: '#a6a397',
      door: 1.32,
      bay: { shape: 'square', wide: 2.34, out: 0.66, at: 0.67, hipRise: 0.57, lights: 3 },
      heads: [2.29, 5.18],
      tall: [1.45, 1.4],
      upperWindows: [
        [0.22, 1.29, 2],
        [0.67, 1.39, 2],
      ],
      garden: 'picket',
      pickets: '#9b9177',
      plot: 6.46,
      drive: 'none',
      paving: 'concrete',
      homes: [
        ['w430102660', 'L', { wall: sand, upper: sand, paint: '#e9e7dc' }],
        [
          'w131105998',
          'R',
          {
            paint: '#4f554e',
            doorStyle: 'long',
            bins: true,
            walls: { right: { lower: [], upper: [[0.34, 0.66, 1]] } },
            add: [
              {
                at: [6.04, 8.44, 3.39, 7.77],
                wing: {
                  eaves: 2.41,
                  ridge: 3.39,
                  roof: 'hip',
                  wall: dash,
                  walls: { front: { lower: [] }, right: { lower: [[0.29, 0.8, 1]] } },
                },
              },
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
