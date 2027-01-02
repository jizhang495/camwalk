import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// The guesthouse at 82 frames the paired red roofs on its right and
// the white detached house on its left. In the two undated views
// the rooflight, stack, pale fencing and upper casements are visible.
// https://www.expedia.co.uk/Cambridge-Hotels-Arbury-Manor.h48518327.Hotel-Information
// https://www.klook.com/en-US/hotels/detail/323556-north-cambridge-guesthouse/
// The survey shows the long loft at 78 and a small return to 84.
// Door colours and openings behind the fence are estimates.
const red = 'brick:#9d553d'
const cream = 'render:#efece4'
const brown = 'concrete:#6a5a4e'

// Six pairs opposite 143–105. The public sales brochure for 100 shows
// a buff gable, pebble-dash over brick on the front, tile sills, a flat
// hood and a side drive to the garage. The opposite approach in the
// Cambridge Independent shows the repeated pale fronts and clipped hedges.
// Roof heights and stagger follow the EA 1 m composite TL4560. Treatment
// of the other doorways, panel widths, drives and colours is estimated.
// https://media.onthemarket.com/properties/8878348/1305359323/document-0.pdf#page=1
// https://arera.org.uk/the-bid-for-new-zebra-crossing-is-simply-the-latest-effort-to-get-safety-improved-on-arbury-road-east/
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const pairs: HomeRow = {
  type: 'estateRow',
  edge: 3,
  roof: 'gable',
  eaves: 5.29,
  ridge: 7.58,
  cover: 'concrete:#524a42',
  crest: '#685748',
  trim: '#e7e0cd',
  pipe: '#c7c0b1',
  gutter: '#ded6c5',
  wall: 'gault:#c4a174',
  upper: 'dash:#e0d8c8',
  sides: 'gault:#cfa572',
  split: 2.57,
  patches: [[0.165, 2.17, 0.07, 2.59, 'dash:#ded7c9']],
  door: 1.3,
  porch: 'hood',
  porchSize: [1.42, 0.51],
  hood: '#988f83',
  doorStyle: 'half',
  frame: '#edece7',
  glazing: 'top',
  sill: '#814237',
  lower: [[0.632, 2.35, 3, 2.37, 1.39]],
  upperWindows: [
    [0.169, 1.22, 2, 4.91, 1.25],
    [0.637, 2.33, 3, 4.91, 1.26],
  ],
  stack: 'door',
  stackIn: 3.21,
  stackHigh: 0.72,
  stackWall: 'gault:#bc9871',
  pots: 1,
  garden: 'hedge',
  drive: 'side',
  paving: 'concrete',
  footway: 8.58,
  crossing: 6.05,
  homes: [
    ['w162277043', 'L', { paint: '#e4ddd1', eaves: 5.23, ridge: 7.22, leaves: '#385633' }],
    [
      'w176655756',
      'R',
      { paint: '#614d42', eaves: 5.23, ridge: 7.22, upper: 'dash:#ece5d7', garden: 'privet' },
    ],
    ['w162277044', 'L', { paint: '#38454b', paving: 'block', leaves: '#4a6030' }],
    [
      'w176655751',
      'R',
      { paint: '#495448', upper: 'dash:#d9d0b8', garden: 'privet', drive: 'front', leaves: '#658b3b' },
    ],
    [
      'w162277046',
      'L',
      {
        paint: '#f1eee6',
        bins: false,
        garden: 'open',
        walls: {
          left: {
            door: 0.19,
            lower: [],
            upper: [
              [0.217, 0.64, 1, 4.8, 1.26],
              [0.37, 0.6, 1, 4.8, 1.26],
            ],
          },
        },
        patches: [
          [0.059, 0.4, 0.07, 2.59, 'dash:#ded7c9'],
          [0.297, 0.59, 0.07, 2.59, 'dash:#ded7c9'],
          [0.171, 1.31, 2.26, 2.59, 'dash:#ded7c9'],
        ],
      },
    ],
    [
      'w176655750',
      'R',
      { paint: '#e9e6d8', leaves: '#628334', divider: 'hedge', dividerHigh: 0.99, upper: 'dash:#e2d9c8' },
    ],
    ['w162274348', 'L', { paint: '#233b43', garden: 'privet', leaves: '#50642e' }],
    ['w176655754', 'R', { paint: '#763e32', upper: 'dash:#ede8dc', paving: 'flags' }],
    ['w162274349', 'L', { paint: '#445043', paving: 'tarmac', leaves: '#394f2e' }],
    ['w176655755', 'R', { paint: '#edece3', upper: 'dash:#d2c9b8', garden: 'open' }],
    ['w162274345', 'L', { paint: '#374353', paving: 'block', leaves: '#3e5227' }],
    ['w176655753', 'R', { paint: '#6f3931', upper: 'dash:#e8e1cd', garden: 'wall' }],
  ],
}

// Opposite the pale pairs the 2021 approach shows white bays under black
// timber and a taller, straight row of gault gables beyond. The stepped
// gable and light pair of roof windows are visible through the traffic.
// The five divisions, lower doors, garden openings and rear returns of
// 117–125 are estimates from the boundary survey and the roof returns.
const timber: HomeRow = {
  type: 'timberedSemi',
  edge: 1,
  eaves: 5.54,
  ridge: 7.97,
  roof: 'gable',
  cover: 'plain:#644b40',
  trim: '#44352e',
  pipe: '#3b302b',
  gutter: '#39312d',
  wall: 'gault:#b29474',
  quoins: 'brick:#794a38',
  upper: 'gault:#be9d78',
  glazing: 'top',
  porch: 'recess',
  stack: 'door',
  bay: { out: 0.76, wide: 2.83, apron: 'dash:#c2ab8e', base: 'brick:#895741' },
  gables: [{ wide: 3.22, out: 0.83, top: 7.58, wall: 'render:#eee7d9', timber: '#352824' }],
  footway: 7.83,
  crossing: 7.44,
  drive: 'none',
  homes: [
    ['w170756186', 'R', { paint: '#536769', garden: 'hedge', leaves: '#46632a' }],
    ['w176654192', 'L', { paint: '#554541', garden: 'wall', bay: { apron: 'render:#e4dac9' } }],
  ],
}

const terrace: HomeRow = {
  type: 'gaultBay',
  edge: 7,
  eaves: 5.72,
  ridge: 8.01,
  depth: 7.97,
  rear: { eaves: 3.06, ridge: 3.88, roof: 'shed' },
  roof: 'gable',
  wall: 'gault:#baab8d',
  sides: 'gault:#b5a683',
  stackWall: 'gault:#99876b',
  stackHigh: 0.88,
  stack: 'far',
  pots: 6,
  footway: 7.79,
  crossing: 7.47,
  porch: 'none',
  cover: 'slate:#686867',
  garden: 'wall',
  drive: 'none',
  homes: [
    [
      'w162274346',
      'LRLRL',
      {
        each: {
          0: { paint: '#5a6458', garden: 'hedge', bins: false },
          1: { paint: '#b2b6b2', wall: 'gault:#b2a482' },
          2: { paint: '#77483b', garden: 'wall', bins: false, roofLights: [0.71] },
          3: { paint: '#3c505c', garden: 'hedge' },
          4: { paint: '#5c3936', bins: false, roofLights: [0.37, 0.68] },
        },
      },
    ],
  ],
}

// Looking back from Austin Court, 5 September 2017. The four yellow
// brick stacks are on alternate party lines above pale fronts. The
// lowest windows are hidden by clipped hedges. The survey shows the
// long rear additions at the two ends. Door colours and sash widths
// are estimates. https://www.geograph.org.uk/photo/5527969
const leys: HomeRow = {
  type: 'flatFront',
  edge: 5,
  eaves: 5.69,
  ridge: 7.97,
  roof: 'gable',
  depth: 7.83,
  rear: { eaves: 5.44, ridge: 6.81, roof: 'shed' },
  overhang: 0.19,
  wall: 'painted:#ece8db',
  sides: 'gault:#b6a183',
  trim: '#dfdacb',
  cover: 'concrete:#66584a',
  crest: '#6e5244',
  stack: 'far',
  stackHigh: 0.97,
  stackWall: 'gault:#b59d75',
  stackBand: 'gault:#c1ab83',
  potColour: '#9b5b43',
  pots: 4,
  frame: '#f2f0e8',
  lower: [[0.681, 1.42, 2, 2.51, 1.67]],
  upperWindows: [
    [0.243, 0.84, 1, 5.18, 1.49],
    [0.695, 1.31, 2, 5.18, 1.52],
  ],
  tall: [1.58, 1.48],
  lintel: 'painted:#ddd9cf',
  sill: '#bab3a7',
  garden: 'privet',
  leaves: '#54702d',
  divider: 'hedge',
  footway: 6.63,
  crossing: 6.14,
  homes: [
    ['w877217077', 'L', { paint: '#405063', upper: 'gault:#b6a27d', wall: 'gault:#b6a27d', garden: 'hedge' }],
    ['w877217076', 'R', { paint: '#f1eddf', wall: 'gault:#b49d7a', garden: 'wall' }],
    ['w877217075', 'L', { paint: '#473934', wall: 'painted:#dbd4c0', drive: 'front' }],
    ['w877217074', 'R', { paint: '#504c40', wall: 'gault:#bfad8c', garden: 'wall' }],
    ['w877217073', 'R', { paint: '#634d42', wall: 'gault:#bda982', garden: 'hedge' }],
    ['w877217067', 'R', { paint: '#334a49' }],
    ['w28410574', 'L', { paint: '#8a483a', garden: 'wall', drive: 'front' }],
    ['w877217068', 'R', { paint: '#25445b', leaves: '#64782d' }],
    ['w877217069', 'L', { paint: '#ebebda', wall: 'painted:#ddd8c6' }],
    ['w877217070', 'R', { edge: 7, paint: '#355d53', garden: 'hedge', drive: 'front' }],
    ['w877217071', 'L', { paint: '#49313a', wall: 'render:#e4dccb', leaves: '#52672c' }],
    ['w877217072', 'R', { paint: '#41515e', wall: 'gault:#b9a47d', garden: 'hedge' }],
  ],
}

// The two five-house ranges opposite Arbury Lodge and the Maio Road
// mouth. The WSP frontage survey shows the long sequence of garden
// plots ending at three driveways. In the westward Cambridge News view
// a pale pair precedes brick terraces with low white bays. Use this
// for the local palette, as individual front doors cannot be identified.
// Rear wings and bay sizes are estimates from the EA surface.
// https://i2-prod.cambridge-news.co.uk/incoming/article25324453.ece/ALTERNATES/s615/0_JS281199265.jpg
// https://arera.org.uk/wp-content/uploads/2025/06/MRA-RPS-190625.pdf#page=2
const lodge: HomeRow = {
  type: 'gaultBay',
  edge: 11,
  depth: 7.67,
  eaves: 5.77,
  ridge: 8.13,
  cover: 'slate:#706f64',
  wall: 'gault:#baa682',
  sides: 'gault:#bfaf8f',
  rear: { eaves: 5.64, ridge: 6.7, roof: 'shed' },
  stackHigh: 0.88,
  pots: 4,
  footway: 6.23,
  crossing: 5.62,
  bay: { wide: 2.42, out: 0.77, top: 'flat', base: 'painted:#e5dece' },
  bins: false,
  homes: [
    [
      'w162274049',
      'RLRLR',
      {
        each: {
          0: { paint: '#4b3b33' },
          1: { paint: '#763933', garden: 'hedge', wall: 'gault:#bca583' },
          2: { paint: '#edeadd', upper: 'painted:#e0dcc9' },
          3: { paint: '#444854', garden: 'privet' },
          4: { paint: '#3f583e', bay: { top: 'hip' } },
        },
      },
    ],
    [
      'w162274055',
      'LRLRL',
      {
        cover: 'slate:#6b6662',
        each: {
          0: { paint: '#4a4e50', garden: 'hedge' },
          1: { paint: '#784949', glazing: 'top' },
          2: { paint: '#cfd0c3', garden: 'privet' },
          3: { paint: '#354747', wall: 'gault:#b19d79' },
          4: { paint: '#33495a', garden: 'hedge' },
        },
      },
    ],
  ],
}

// Shorter roofs before Leys Road. Leave the surveyed drives opposite
// the division between the two sets of north terraces.
const southPairs: HomeRow = {
  type: 'gaultBay',
  edge: 1,
  roof: 'hip',
  eaves: 5.37,
  ridge: 7.67,
  cover: 'concrete:#665647',
  upper: 'render:#dddbcb',
  stack: 'far',
  pots: 4,
  glazing: 'top',
  garden: 'hedge',
  footway: 6.17,
  crossing: 5.58,
  bay: { wide: 2.6, out: 0.62, shape: 'square', top: 'flat' },
  homes: [
    ['w176653068', 'R', { paint: '#4a594d' }],
    ['w176653069', 'L', { paint: '#eae2d6', garden: 'wall', drive: 'front' }],
    [
      'w162273090',
      'L',
      {
        edge: 3,
        roof: 'gable',
        eaves: 5.78,
        ridge: 8.57,
        depth: 7.9,
        upper: 'gault:#c0ae8c',
        drive: 'front',
        paint: '#344459',
      },
    ],
    ['w176652003', 'R', { paint: '#864237', cover: 'plain:#814632', drive: 'front' }],
    ['w176652004', 'L', { paint: '#634943', cover: 'plain:#814632', garden: 'wall', drive: 'front' }],
    ['w162273095', 'R', { paint: '#4c4e50', garden: 'privet', upper: 'render:#eee7d8' }],
    ['w176652002', 'L', { paint: '#3d4e59', garden: 'wall', upper: 'render:#e9e3d3' }],
  ],
}

// The other side of the September 2017 speed-limit photograph has a
// low wall, iron rails under a garden tree and a broad pale bay beyond.
// The crown sizes and higher roof over the end pair follow the survey.
// https://www.geograph.org.uk/photo/5527969
const austin: HomeRow = {
  type: 'gaultBay',
  edge: 1,
  depth: 7.91,
  eaves: 5.85,
  ridge: 8.37,
  cover: 'slate:#655f58',
  garden: 'wall',
  gardenWall: 'gault:#b9a67f',
  stack: 'far',
  pots: 4,
  rear: { eaves: 5.17, ridge: 6.63, roof: 'shed' },
  footway: 6.39,
  crossing: 5.93,
  homes: [
    [
      'w162273091',
      'LR',
      {
        edge: 3,
        depth: 7.16,
        paint: '#795b50',
        garden: 'hedge',
        each: { 1: { paint: '#415e66', garden: 'wall' } },
      },
    ],
    [
      'w1112591904',
      'R',
      { paint: '#f1ede0', bay: { top: 'flat', storeys: 2 }, upperWindows: [[0.186, 0.77, 1]] },
    ],
    [
      'w1112591905',
      'L',
      {
        edge: 3,
        paint: '#313947',
        garden: 'fence',
        bay: { top: 'flat', storeys: 2 },
        upperWindows: [[0.186, 0.77, 1]],
      },
    ],
    ['w1112591906', 'L', { paint: '#e5dfce', garden: 'hedge' }],
    [
      'w162273093',
      'R',
      { paint: '#334954', ridge: 8.68, bay: { wide: 1.92, top: 'flat' }, garden: 'rail', railFoot: 0.61 },
    ],
    ['w176646726', 'L', { paint: '#462f32', ridge: 8.68, garden: 'rail', railFoot: 0.61 }],
  ],
}

export default {
  homes: [
    pairs,
    timber,
    terrace,
    leys,
    lodge,
    southPairs,
    austin,
    {
      type: 'estateRow',
      edge: 3,
      eaves: 5.269,
      ridge: 7.988,
      ridgeAt: 5.912,
      roof: 'hip',
      depth: 11.632,
      cover: brown,
      crest: '#6a5245',
      gutter: '#e3e2d8',
      trim: '#eeebe3',
      pipe: '#453b37',
      wall: red,
      sill: '#f1ebe3',
      frame: '#f0eee8',
      doorStyle: 'half',
      glazing: 'plain',
      heads: [2.252, 4.947],
      garden: 'open',
      paving: 'concrete',
      drive: 'none',
      bins: false,
      homes: [
        [
          'w162274053',
          'L',
          {
            plot: 13.024,
            paint: '#334c43',
            door: 4.111,
            stack: 'right',
            stackWall: 'brick:#954d36',
            pots: 2,
            stackHigh: 0.917,
            lower: [
              [0.178, 1.288, 2],
              [0.742, 2.759, 3],
            ],
            upperWindows: [
              [0.142, 1.417, 2],
              [0.472, 1.142, 2],
              [0.763, 2.637, 2],
            ],
            roofLights: [0.597],
            rearDormers: [[0.558, 4.611, 4, 7.544, 1.086]],
            dormerWall: red,
            dormerRoof: 'flat',
            rear: { eaves: 2.927, ridge: 3.533, roof: 'lean' },
            fences: [
              ['fence', [-0.557, -10.162], [-0.497, 4.911], 1.759, '#b19369'],
              ['fence', [-0.552, -10.162], [2.959, -10.528], 1.713, '#b19369'],
              ['fence', [5.348, -10.782], [8.503, -11.115], 1.748, '#b19369'],
            ],
          },
        ],
        [
          'w176655752',
          'L',
          {
            plot: 13.811,
            paint: '#304452',
            door: 1.109,
            wall: 'brick:#a35c41',
            lower: [
              [0.426, 1.634, 2],
              [0.784, 2.445, 3],
            ],
            upperWindows: [
              [0.179, 1.624, 2],
              [0.474, 1.286, 2],
              [0.792, 2.088, 2],
            ],
            rear: { eaves: 2.683, ridge: 3.33, roof: 'lean' },
            fences: [['hedge', [2.374, -11.944], [7.923, -12.092], 1.318]],
          },
        ],
      ],
    },
    {
      type: 'estateRow',
      edge: 5,
      wall: cream,
      trim: '#2f353c',
      pipe: '#282e35',
      cover: 'slate:#576372',
      gutter: '#272d35',
      frame: '#36383a',
      roof: 'hip',
      ridges: 'across',
      eaves: 5.186,
      ridge: 7.459,
      depth: 9.794,
      rear: { eaves: 4.641, ridge: 6.428, roof: 'hip' },
      glazing: 'top',
      sill: '#e1ddd7',
      door: 5.689,
      doorStyle: 'panel',
      paint: '#39445c',
      upperWindows: [
        [0.278, 2.092, 3],
        [0.748, 2.136, 3],
      ],
      lower: [[0.283, 2.19, 3]],
      garden: 'open',
      drive: 'none',
      paving: 'flags',
      plot: 4.321,
      bins: false,
      fences: [['hedge', [0.067, -2.488], [3.871, -2.808], 1.465]],
      homes: [['w162274341', 'L']],
    },
  ],
} satisfies StreetStudy
