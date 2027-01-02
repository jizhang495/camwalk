import type { StreetStudy } from '../streetStudies'

// Arbury Road, odd side. Different from the long line of matched pairs
// further west. The long shared ridge is at 213/211 and the low one at
// 195/193. The detached homes between them have separate roof lines.
// https://www.geograph.org.uk/photo/5695053 (3 February 2018)
// https://www.geograph.org.uk/photo/5127223 (April 2016)
// https://www.zoopla.co.uk/house-prices/cambridgeshire/cambridge/arbury-road/cb4-2jj/
// The EA 1 m composite gives the orientation of the ridges, the cut-down
// rear on 225, and the high tree cover either side of 209. Estimate the
// openings, individual finishes and drives. Keep the whole public walk
// w121300263 clear and recess the front boundaries at the Mere Way stop.
const red = 'brick:#985f48'
const clay = 'plain:#654d41'
const buff = 'brick:#ae845d'
const tint = 'render:#dfd09d'

export default {
  tarmac: true,
  homes: [
    {
      type: 'postWarSemi',
      edge: 1,
      ridges: 'across',
      eaves: 5.09,
      ridge: 7.13,
      stack: 'none',
      wall: buff,
      cover: clay,
      trim: '#e1dace',
      gutter: '#54504a',
      porch: 'hood',
      garden: 'hedge',
      footway: 8.15,
      paving: 'block',
      lower: [[0.69, 1.67, 2]],
      upperWindows: [
        [0.28, 0.83, 1],
        [0.7, 1.56, 2],
      ],
      homes: [
        ['w146378412', 'R', { paint: '#4b5853', flank: 'hedge', leaves: '#586935' }],
        [
          'w146378451',
          'R',
          { paint: '#e5ddce', lower: [[0.69, 1.35, 2]], upperWindows: [[0.64, 1.93, 3]], garden: 'wall' },
        ],
        [
          'w146378426',
          'L',
          { paint: '#724739', footway: 8.36, lower: [[0.69, 2.38, 3]], stack: 'door', porch: 'gable' },
        ],
      ],
    },
    {
      type: 'lowSemi',
      edge: 1,
      eaves: 5.19,
      ridge: 7.3,
      wall: red,
      cover: clay,
      trim: '#d9d6c9',
      gutter: '#4e4642',
      glazing: 'top',
      garden: 'hedge',
      drive: 'front',
      footway: 7.77,
      screen: 'some',
      stackWall: red,
      upperWindows: [
        [0.24, 1.37, 2],
        [0.7, 2.04, 3],
      ],
      homes: [
        [
          'w146378420',
          'L',
          { ridge: 6.99, footway: 10.1, crossing: 7.2, paving: 'concrete', paint: '#3e5f6b', wall: buff },
        ],
        ['w146378453', 'R', { footway: 8.53, paving: 'block', stack: 'far', porch: 'lean', paint: '#e8ddd1' }],
        [
          'w146378409',
          'L',
          { ridge: 7.9, stack: 'far', porch: 'gable', paint: '#314b50', cover: 'plain:#705748' },
        ],
        [
          'w146378434',
          'L',
          {
            depth: 7.42,
            rear: 2.89,
            ridges: 'across',
            stack: 'door',
            paving: 'gravel',
            wall: buff,
            paint: '#63393d',
          },
        ],
        ['w146378435', 'R', { porch: 'glazed', garden: 'open', drive: 'full', paint: '#e7e3d9' }],
        [
          'w146378455',
          'L',
          { roof: 'hip', garden: 'privet', paving: 'block', paint: '#374442', leaves: '#4c622f' },
        ],
        [
          'w146378429',
          'R',
          {
            ridges: 'across',
            wall: 'brick:#916c4e',
            stack: 'far',
            porch: 'canopy',
            garden: 'beds',
            paint: '#415875',
          },
        ],
        [
          'w146378449',
          'L',
          { ridges: 'across', roof: 'half', porch: 'gable', wall: buff, paint: '#604138', paving: 'concrete' },
        ],
        [
          'w146378419',
          'R',
          {
            wall: 'brick:#9d644b',
            roof: 'hip',
            porch: 'arch',
            paving: 'block',
            paint: '#4a635a',
            stack: 'door',
          },
        ],
        // The driveway at 209 is wider than the adjoining house paths.
        // https://rah.co.uk/property/arbury-road-cambridge/
        // https://www.rightmove.co.uk/properties/173726420 (2026 listing)
        // Two gate leaves folded back, leaving the approach open.
        [
          'w146378442',
          'C',
          {
            wall: 'brick:#96634c',
            stack: 'middle',
            porch: 'recess',
            paving: 'gravel',
            garden: 'open',
            drive: 'front',
            paint: '#9c332b',
            fences: [
              ['hedge', [0.05, -9.43], [2.23, -9.46], 1.39],
              ['wall', [2.26, -9.44], [2.79, -9.43], 1.33],
              ['fence', [2.73, -9.32], [2.42, -7.22], 1.21],
              ['fence', [7.21, -9.31], [7.48, -7.2], 1.21],
              ['wall', [7.18, -9.42], [7.72, -9.41], 1.33],
              ['hedge', [7.76, -9.42], [9.82, -9.39], 1.43],
            ],
            lower: [
              [0.19, 1.88, 3],
              [0.8, 1.93, 3],
            ],
            upperWindows: [
              [0.17, 1.25, 2],
              [0.5, 0.87, 1],
              [0.8, 1.71, 2],
            ],
          },
        ],
        [
          'w146378440',
          'R',
          { wall: tint, ridge: 6.86, roof: 'gable', leaves: '#465636', paving: 'gravel', paint: '#724636' },
        ],
        [
          'w146378417',
          'L',
          { ridge: 7.62, stack: 'door', wall: buff, porch: 'canopy', garden: 'wall', paint: '#435554' },
        ],
        ['w146378447', 'R', { ridge: 7.08, paving: 'block', garden: 'privet', paint: '#713d32' }],
        ['w146378411', 'L', { wall: 'brick:#9c6a4c', paving: 'shingle', porch: 'lean', paint: '#eee6dc' }],
        [
          'w146378436',
          'L',
          { ridges: 'across', ridge: 7.86, stack: 'door', garden: 'beds', wall: buff, paint: '#37435a' },
        ],
        [
          'w146378424',
          'R',
          { ridge: 7.47, stack: 'far', paving: 'concrete', porch: 'canopy', paint: '#415058' },
        ],
        [
          'w146378427',
          'L',
          {
            ridges: 'across',
            ridge: 8.27,
            stack: 'door',
            wall: 'brick:#a37753',
            paving: 'block',
            paint: '#463c34',
          },
        ],
        [
          'w146378432',
          'R',
          {
            ridge: 7.06,
            roof: 'hip',
            porch: 'glazed',
            garden: 'privet',
            wall: 'render:#d6c6a3',
            paint: '#e6dfd2',
          },
        ],
        [
          'w146378454',
          'R',
          { ridge: 7.92, porch: 'gable', stack: 'far', garden: 'wall', wall: buff, paint: '#5f322e' },
        ],
        ['w146378423', 'L', { ridge: 7.52, porch: 'hood', garden: 'beds', paint: '#48554a', paving: 'block' }],
      ],
    },
    {
      type: 'postWarSemi',
      edge: 1,
      footway: 7.72,
      wall: red,
      cover: 'plain:#5e463a',
      trim: '#564c43',
      gutter: '#373230',
      eaves: 5.32,
      ridge: 8.22,
      porch: 'arch',
      garden: 'hedge',
      paving: 'block',
      stack: 'far',
      stackWall: red,
      lower: [[0.69, 2.23, 3]],
      upperWindows: [
        [0.18, 0.92, 1],
        [0.5, 1.65, 2],
        [0.82, 0.94, 1],
      ],
      homes: [
        ['w146378439', 'R', { paint: '#3e4e4e', leaves: '#43592e' }],
        ['w146378450', 'L', { paint: '#774636', loft: ['light'], paving: 'concrete' }],
      ],
    },
    {
      type: 'lowSemi',
      edge: 1,
      footway: 7.59,
      wall: buff,
      cover: 'concrete:#67594b',
      eaves: 5.25,
      ridge: 6.82,
      porch: 'canopy',
      garden: 'hedge',
      stack: 'none',
      homes: [
        ['w146378422', 'R', { paint: '#546359', paving: 'gravel' }],
        ['w146378438', 'L', { paint: '#eef0e7', paving: 'block', garden: 'open' }],
      ],
    },
    // Nicholson Way terraces behind the parking and the roadside hedge.
    // Hugh Venables, 31 July 2019. https://www.geograph.org.uk/photo/6387298
    // Carry the low pantile line over the party walls. Individual stores,
    // glazing, hedge breaks and doors are estimates below the treetops.
    // The more recent listing describes white frames and varied buff brick.
    // https://www.onthemarket.com/details/20590473/
    {
      type: 'estateRow',
      edge: 3,
      road: 'w4072530',
      footway: 5.11,
      eaves: 5.06,
      ridge: 6.62,
      cover: 'pantile:#865942',
      wall: 'brick:#ac7e55',
      upperWindows: [
        [0.21, 0.83, 1],
        [0.69, 1.5, 2],
      ],
      frame: '#efeee6',
      trim: '#c6b397',
      gutter: '#635249',
      garden: 'hedge',
      divider: 'fence',
      paving: 'flags',
      drive: 'none',
      bins: true,
      homes: [
        ['w128796351', 'L', { paint: '#603b38', garden: 'fence' }],
        ['w881757774', 'L', { paint: '#eee7d6' }],
        ['w881757773', 'R', { paint: '#455650', garden: 'picket' }],
        ['w881757772', 'L', { paint: '#345267' }],
        ['w881757771', 'R', { paint: '#f1e9de', garden: 'privet' }],
        ['w881757770', 'R', { paint: '#703833', leaves: '#546537' }],
      ],
    },
    {
      type: 'estateRow',
      edge: 3,
      road: 'w1572012118',
      footway: 5.71,
      eaves: 5.07,
      ridge: 6.53,
      cover: 'pantile:#7e5946',
      wall: 'brick:#aa805d',
      upperWindows: [
        [0.19, 0.79, 1],
        [0.73, 1.46, 2],
      ],
      trim: '#cec6b6',
      gutter: '#453e37',
      garden: 'fence',
      paving: 'concrete',
      drive: 'none',
      bins: true,
      homes: [
        ['w881298496', 'L', { paint: '#4b5958' }],
        ['w881298497', 'R', { paint: '#ece5da', garden: 'picket' }],
        ['w881298498', 'L', { paint: '#813a2c', garden: 'hedge' }],
        ['w881298499', 'L', { paint: '#445f6b' }],
        ['w881298500', 'R', { paint: '#48604f' }],
        ['w881298501', 'L', { paint: '#e5dcd4', garden: 'hedge' }],
        ['w881298502', 'R', { paint: '#455454', garden: 'privet' }],
        ['w881298503', 'L', { paint: '#3d4a68' }],
        ['w159074212', 'R', { paint: '#6b3534', garden: 'hedge' }],
      ],
    },
  ],
} satisfies StreetStudy
