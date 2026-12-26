import type { StreetStudy } from '../streetStudies'
import { dormers, longBack, narrowHouse, steepBack, townHouse, townRow } from '../matthewsRow'

// St Matthew's Gardens, the loop road and the northern half of its town houses:
// 17 to 25, 10 and 12, 22 to 26, 54 to 58, 68 to 72, 41 to 47, 63 to 67 and 87
// to 111. The southern half is in w4678126, the flats and the hipped end houses
// are models of their own.
//
// The estate was built about 2000 round a lawn seventy metres across, over a
// car park. Seen in photographs:
// - north side of the lawn: https://www.geograph.org.uk/photo/7354502 (December 2022).
//   22 and 24, 56 and 58 have three dormers and two sashes. 26 and 54 beside the
//   cream block have two dormers and one shorter sash.
// - the east side from the entrance: https://www.geograph.org.uk/photo/4025583 (April 2014)
// - town houses and pavement close up: https://www.geograph.org.uk/photo/7354497 (December 2022)
// - 103 to 109: https://www.rightmove.co.uk/properties/150469961 (October 2024)
// - 68 to 72: https://www.rightmove.co.uk/properties/159955655 (June 2025)
// - 17 to 25: https://www.rightmove.co.uk/properties/174888791 (April 2026)
//
// Heights follow the Environment Agency survey flown on 11 December 2019, taken
// over the pavement: ridge 9.3 m, front wall 6.5 m. Its bare ground lies in the
// sunk yards here, two metres too low. The backs of 10 to 72 are a second steep
// slope, all the others one long one.
//
// No photograph shows the fronts of 10, 12, 41 to 47 and 63 to 67. The store
// stands towards the middle of each side of the square, as in every row that
// was photographed. Colours of doors not named above are estimates.

// Back gardens: 17 to 25 end at the lane, those of the northern court are shallow.
const lane = { deep: 5.5 }
const court = { deep: 5.1, end: 'hedge' } as const
const back = { deep: 7 }

export default {
  footway: 1.7,
  // The lamps beside 17 and between 149 and 151 are in the photographs. The others are spaced like them.
  posts: [
    [0, 1, 33.4, 'lamp'],
    [0, 1, 84, 'lamp'],
    [1, 1, 26, 'lamp'],
    [3, 1, 12, 'lamp'],
    [3, 1, 42, 'lamp'],
    // Two at the corner by 157, one with a sign: https://www.geograph.org.uk/photo/8287743 (3 April 2026)
    [4, 1, 1.2, 'lamp'],
    [5, 1, 2.2, 'limit'],
    [6, 1, 17, 'lamp'],
    [6, 1, 47, 'lamp'],
    [6, 1, 68, 'lamp'],
    [6, 1, 107, 'lamp'],
    [6, 1, 137, 'lamp'],
    [9, 1, 14, 'lamp'],
    [9, 1, 44, 'lamp'],
  ],
  // Double yellow lines keep the outer side free. Cars stand along the lawn and the two courts, where
  // the survey of 2019 has them and https://www.geograph.org.uk/photo/7354497 (December 2022) shows two.
  parking: [
    [3, 6.6, -1.9, 2],
    [3, 12.6, -1.9, 5],
    [3, 41.2, -1.9, 0],
    [3, 47, -1.9, 4],
    [6, 64, -1.9, 3],
    [6, 71, -1.9, 1],
    [6, 108, -1.9, 6],
    [9, 9.8, -1.9, 0],
    [9, 15.6, -1.9, 3],
    [9, 40, -1.9, 5],
    [9, 46, -1.9, 2],
  ],
  homes: [
    // 17 to 25, facing the lawn from the west. The survey has these fronts behind the mapped line.
    {
      ...townRow,
      ...longBack,
      edge: 1,
      setBack: 0.7,
      dormers: dormers(false),
      homes: [
        townHouse('w884149436', 'L', 5, {
          plot: lane,
          deep: 0.88,
          door: '#26292c',
          store: '#25282a',
          change: { depth: 6.6 },
        }),
        townHouse('w884149435', 'L', 5.06, { plot: lane, deep: 0.88, change: { depth: 6.6 } }),
        townHouse('w884149434', 'L', 4.96, {
          plot: lane,
          deep: 0.88,
          store: '#2b2f63',
          change: { depth: 6.6 },
        }),
        townHouse('w884149433', 'L', 4.96, { plot: lane, deep: 0.88, change: { depth: 6.6 } }),
        townHouse('w884149432', 'L', 5.09, { plot: lane, deep: 0.88, change: { depth: 6.6 } }),
      ],
    },
    // 10 and 12.
    {
      ...townRow,
      ...steepBack,
      edge: 3,
      dormers: dormers(true),
      homes: [
        townHouse('w884149361', 'L', 4.84, { plot: { deep: 5.1, left: false, end: 'hedge' }, deep: 0.88 }),
        townHouse('w884149360', 'L', 4.96, { plot: { deep: 5.1, end: false }, deep: 0.88 }),
      ],
    },
    // 22 to 26 and 54 to 58 on the paved walk along the lawn.
    {
      ...townRow,
      ...steepBack,
      road: 'w884149318',
      edge: 0,
      heads: [2.5, 4.95],
      dormers: dormers(false),
      homes: [
        townHouse('w884149356', 'L', 4.87, {
          plot: { deep: 5.1, left: false, end: false, halved: true },
          change: { heads: [2.5, 4.95] },
        }),
        townHouse('w884149357', 'L', 4.96, { plot: court, change: { heads: [2.5, 4.95] } }),
        narrowHouse('w884149358', 'L', 3.79, court),
      ],
    },
    {
      ...townRow,
      ...steepBack,
      road: 'w884149318',
      edge: 0,
      heads: [2.5, 4.95],
      dormers: dormers(false),
      homes: [
        narrowHouse('w884149354', 'R', 3.73, { deep: 5.1, left: false, end: 'hedge' }),
        townHouse('w884149353', 'R', 4.96, { plot: court, change: { heads: [2.5, 4.95] } }),
        townHouse('w884149352', 'R', 4.96, {
          plot: { deep: 5.1, end: false, halved: true },
          change: { heads: [2.5, 4.95] },
        }),
      ],
    },
    // 68 to 72.
    {
      ...townRow,
      ...steepBack,
      edge: 1,
      dormers: dormers(true),
      homes: [
        townHouse('w884149350', 'R', 5.09, { change: { depth: 7.5 } }),
        townHouse('w884149349', 'R', 4.96, { plot: court, change: { depth: 7.5 }, store: '#767c84' }),
        townHouse('w884149348', 'R', 5.09, {
          plot: court,
          change: { depth: 7.5 },
          door: '#6d93b0',
          store: '#7aa6c4',
        }),
      ],
    },
    // 41 to 47. 41 has no lower ground floor.
    {
      ...townRow,
      ...longBack,
      edge: 0,
      dormers: dormers(true),
      homes: [
        townHouse('w884149418', 'L', 4.83, { plot: back, deep: 1.6, yard: false }),
        townHouse('w884149419', 'L', 5.1, { plot: back, deep: 1.6 }),
        townHouse('w884149420', 'L', 5.14, { plot: back, deep: 1.6 }),
        townHouse('w884149421', 'L', 5.01, { plot: { ...back, right: true }, deep: 1.6 }),
      ],
    },
    // 63 to 67. The row runs on into 69.
    {
      ...townRow,
      ...longBack,
      edge: 0,
      dormers: dormers(true),
      homes: [
        townHouse('w884149414', 'R', 5.1, { plot: back, deep: 1.6 }),
        townHouse('w884149413', 'R', 5.1, { plot: back, deep: 1.6 }),
        townHouse('w884149415', 'R', 5.05, { plot: back, deep: 1.6 }),
      ],
    },
    // 87 to 111. 87 and 89 have no lower ground floor.
    {
      ...townRow,
      ...longBack,
      edge: 3,
      dormers: dormers(true),
      homes: [
        townHouse('w884149397', 'L', 4.96, { plot: back, yard: false }),
        townHouse('w884149398', 'L', 5.09, { plot: back, yard: false }),
        townHouse('w884149399', 'L', 4.96, { plot: back }),
        townHouse('w884149400', 'L', 4.96, { plot: back }),
        townHouse('w884149401', 'L', 5, { plot: back }),
        townHouse('w884149402', 'L', 5.06, { plot: back }),
        townHouse('w884149403', 'L', 5, { plot: back }),
        townHouse('w884149404', 'L', 4.96, { plot: back }),
        townHouse('w884149405', 'L', 4.96, { plot: back }),
        townHouse('w884149406', 'L', 5.09, { plot: back, door: '#8a4a2e' }),
        townHouse('w884149407', 'L', 4.96, { plot: back, door: '#9db0ab' }),
        townHouse('w884149408', 'L', 4.96, { plot: back, door: '#8fa79a' }),
        townHouse('w884149409', 'L', 5, { plot: back }),
      ],
    },
    // Terrace off York Street, one of the pale groups of the late 1980s there. The survey has cars and
    // the paved lane on the north side and fenced gardens on the south side, so the doors face north. No
    // photograph shows it. The fronts follow the pair in
    // https://www.geograph.org.uk/photo/4868858 (March 2016) next door.
    {
      type: 'infill',
      road: 'w134662687',
      edge: 2,
      eaves: 5,
      ridge: 7.5,
      wall: 'gault:#b39a6c',
      cover: 'concrete:#51463f',
      crest: '#4c423c',
      trim: '#5a4434',
      gutter: '#3a332e',
      porch: 'lean',
      paint: '#4b3a2f',
      lower: [[0.68, 1.55, 2]],
      patches: [[0.68, 1.55, 0.55, 0.85, 'brick:#8f5b47']],
      upperWindows: [
        [0.22, 0.9, 1],
        [0.68, 1.25, 2],
      ],
      drive: 'none',
      homes: [['w134662683', 'LRLR']],
    },
    // Substation York Street No. 2.
    {
      type: 'garage',
      edge: 3,
      eaves: 2.4,
      ridge: 3.4,
      roof: 'gable',
      wall: 'brick:#8b6552',
      cover: 'concrete:#5a4b43',
      trim: '#5a4434',
      gutter: '#4a3a2f',
      paint: '#3f5a48',
      homes: [['w1149451458', 'C']],
    },
  ],
} satisfies StreetStudy
