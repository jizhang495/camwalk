import type { StreetStudy } from '../streetStudies'

// Thoday Street north of St Philip's Road, the west side: 63 to 131, the later
// 133 to 139, 1 to 6 Antwerp Cottages and the pairs of the 1930s from 147 to 167,
// with the sheds behind them. Left is south, so the numbers rise from left to
// right. The east side is in w220401881.ts, the south end in w143755564.ts.
//
// Measured in the Environment Agency 1 m height survey, flown on 11 December 2019:
// eaves, ridges, chimneys, rooms behind the houses and boxes on the rear roofs. It
// lies up to 3.5 m east of the outlines at the north end.
// Seen in photographs:
//   https://www.geograph.org.uk/photo/4956311, 63 in white render at night, the
//   low brick wall before it, bollards and planted islands at the crossing
//   https://www.geograph.org.uk/photo/5688452, 80 to 100 opposite from afar: sooty
//   gault, a red course between the floors, two sashes beside a single one
//   https://www.geograph.org.uk/photo/6499520, 34 to 42 closely, the same builder:
//   three narrow sashes below, heads painted white or of yellow bricks
// Estimated: every front from 65 on, which no free photograph shows. The banded
// fronts follow the houses across the street. A front door stands on the side of
// the rooms behind the house and away from the chimney, as on every house of the
// street in the photographs. Doors, colours, front walls, 121A to 121C, 147 to 151
// and the pairs of the 1930s are by type. One house in six is painted, because the
// conservation area appraisal of 2010 calls that common.
const white = 'render:#efede6',
  yellow = 'gault:#cda75f'
const brown = 'gault:#9d8f71',
  sooty = 'gault:#8a7d63',
  clean = 'gault:#bdab7f'
const red = 'brick:#9a513d'
const black = '#1e2023',
  navy = '#26384d',
  green = '#2b4537',
  wine = '#7c2528',
  pale = '#e9e8e3',
  teal = '#7fa5a0',
  grey = '#5d7484'
type Row = NonNullable<StreetStudy['homes']>[number]

/** 67 to 103: red courses over the lower heads and at the sills above, and a cogged cornice. */
const banded = {
  type: 'bandedRow',
  edge: 0,
  wall: brown,
  sides: brown,
  lintel: white,
  sill: '#eceae2',
  frame: '#f1f0ea',
  gutter: '#26282a',
  cover: 'slate:#66686c',
  band: red,
  bandAt: [2.72, 2.9, 3.24],
  bandHigh: [0.075, 0.075, 0.15],
  bandOn: 'front',
  dentil: red,
  cogged: 'eaves',
  heads: [2.46, 4.86],
  tall: [1.66, 1.46],
  lower: [[0.67, 1.6, 3]],
  upperWindows: [
    [0.2, 0.66, 1],
    [0.69, 1.22, 2],
  ],
  door: 0.72,
  stackRows: 1,
  pots: 5,
  garden: 'wall',
} satisfies Partial<Row>
/** 63, 65, 105 to 131 and Antwerp Cottages: white heads and one sash over another. */
const plain = {
  type: 'lintelRow',
  edge: 0,
  wall: brown,
  sides: brown,
  lintel: white,
  sill: '#eceae2',
  frame: '#f1f0ea',
  gutter: '#26282a',
  cover: 'slate:#66686c',
  heads: [2.42, 4.85],
  tall: [1.6, 1.46],
  lower: [[0.66, 0.98, 1]],
  upperWindows: [[0.66, 0.98, 1]],
  door: 0.7,
  scraper: true,
  stackRows: 1,
  pots: 5,
} satisfies Partial<Row>
/** Board fences and a gate to the lane behind 63 to 89, which is in sight of St Philip's Road. */
const yard: Row['yard'] = { deep: 19, gate: 'left', kind: 'fence' }
/** From 91 on they end half way to the gardens of Catharine Street. Their lines are estimates. */
const plot = (deep: number): Row['yard'] => ({ deep, gate: 'none', kind: 'fence' })
/** Yellow gauged bricks over the openings and down their sides, as at 36 and 40. */
const unpainted = { lintel: yellow, arch: 'gauged' } as const
/** 147 to 167: gault pairs of the 1930s under brown tiles, as in Catharine Street. */
const pair = {
  type: 'councilPlain',
  roof: 'hip',
  eaves: 5.5,
  ridge: 7.9,
  wall: 'gault:#b9a67c',
  cover: 'plain:#5e4a40',
  crest: '#6a4a3c',
  gutter: '#26282a',
  frame: '#f0efea',
  sill: '#c9bfa6',
  porch: 'hood',
  hood: 'plain:#8c4a37',
  doorStyle: 'half',
  lower: [[0.67, 1.75, 3]],
  upperWindows: [
    [0.3, 0.8, 1],
    [0.74, 1.5, 3],
  ],
  heads: [2.3, 4.75],
  stackWall: 'gault:#a8966e',
  pots: 4,
} satisfies Partial<Row>
/** Rooms on two floors under a falling roof with a scullery behind, 5.3 m high at the house. */
const wing = (two: number, one: number, other = 0): Row['outrigger'] =>
  other
    ? [
        { side: 'door', two, one },
        { side: 'far', one: other },
      ]
    : { two, one }

export default {
  tarmac: true,
  // Poles and lamps on the west pavement, about every 45 and 35 m. Their places are estimates.
  posts: [
    [7, 1, 49.4, 'pole'],
    [7, 1, 123.4, 'pole'],
    [7, 1, 171.8, 'pole'],
    [8, 1, 24, 'pole'],
    [3, 1, 21.5, 'lamp'],
    [7, 1, 23.8, 'lamp'],
    [7, 1, 86, 'lamp'],
    [7, 1, 152, 'lamp'],
    [8, 1, 46.7, 'lamp'],
  ],
  homes: [
    // 63 and 65, wider than the rest. 63 has its end wall on St Philip's Road.
    {
      ...plain,
      eaves: 5.8,
      ridge: 8,
      depth: 7.8,
      yard,
      garden: 'wall',
      gardenWall: 'gault:#a39372',
      homes: [
        [
          'w133631870',
          'R',
          {
            coat: 'render:#e9e7df',
            sides: 'render:#e9e7df',
            lower: [[0.66, 1.3, 2]],
            upperWindows: [[0.6, 1.1, 1]],
            stack: 'none',
            paint: navy,
            scraper: false,
            walls: { left: { upper: [[0.72, 0.9, 1]] } },
            footway: 5.25,
            outrigger: wing(2.7, 1),
          },
        ],
        [
          'w430813498',
          'L',
          { paint: green, footway: 5.25, lower: [[0.66, 1.3, 2]], stretch: [0, 0.41], outrigger: wing(2.7, 1) },
        ],
      ],
    },
    // 67 to 89.
    {
      ...banded,
      eaves: 5.6,
      ridge: 7.7,
      depth: 7.65,
      yard,
      homes: [
        ['w133631856', 'L', { paint: black, stretch: [0.41, 0], outrigger: wing(2.5, 2) }],
        ['w430813504', 'R', { ...unpainted, paint: wine, outrigger: wing(3.3, 1) }],
        ['w430813509', 'L', { coat: 'painted:#e8e4d8', paint: grey, outrigger: wing(3.3, 1.5, 3.8) }],
        ['w430813511', 'L', { stack: 'both', paint: pale, garden: 'rail', outrigger: wing(2.5, 2) }],
        ['w430813513', 'R', { ...unpainted, wall: sooty, paint: green, outrigger: wing(2.4, 1.5) }],
        ['w430813515', 'L', { paint: navy, outrigger: wing(2.4, 1.5, 2) }],
        ['w430813519', 'R', { wall: clean, paint: black, garden: 'privet', outrigger: wing(3.3, 1) }],
        ['w430813525', 'L', { ...unpainted, paint: teal, outrigger: wing(3.3, 1, 4) }],
        ['w430813530', 'R', { paint: wine, loft: ['light'], outrigger: wing(3, 1) }],
        ['w430813534', 'L', { wall: sooty, paint: pale, garden: 'open', outrigger: wing(3, 1, 1.5) }],
        ['w430813537', 'R', { coat: 'render:#dcd6c6', paint: black, outrigger: wing(2.5, 1.5) }],
        ['w430813541', 'L', { ...unpainted, paint: green, loft: ['box'], outrigger: wing(2.5, 1.5, 4) }],
      ],
    },
    // 91 and 93 stand a metre higher and have no rooms on two floors behind them.
    {
      ...plain,
      eaves: 6.5,
      ridge: 8.7,
      depth: 7.65,
      heads: [2.6, 5.45],
      tall: [1.7, 1.6],
      lower: [[0.66, 1.25, 2]],
      upperWindows: [[0.62, 1.25, 2]],
      wall: 'gault:#a69778',
      garden: 'wall',
      yard: plot(21),
      homes: [
        ['w430813546', 'L', { stack: 'both', paint: navy, outrigger: false }],
        ['w430813550', 'R', { paint: wine, outrigger: { one: 2.5 } }],
      ],
    },
    // 95 to 103. The passage to the back gardens is north of 103.
    {
      ...banded,
      eaves: 5.6,
      ridge: 7.7,
      depth: 7.65,
      yard: plot(21),
      homes: [
        ['w430813556', 'L', { wall: sooty, paint: black, outrigger: wing(2.2, 1.5, 2.5) }],
        ['w430813562', 'R', { paint: grey, garden: 'rail', outrigger: wing(2.2, 1) }],
        ['w430813567', 'L', { ...unpainted, wall: clean, paint: pale, outrigger: wing(2.2, 1.5, 1.5) }],
        ['w430813311', 'R', { ...unpainted, paint: green, outrigger: wing(2.2, 1.5) }],
        ['w430813316', 'L', { coat: 'painted:#e3dccb', paint: navy, stack: 'none', outrigger: wing(2.2, 1.5) }],
      ],
    },
    // 105 to 111. The rooms behind reach across most of the back.
    {
      ...plain,
      eaves: 5.9,
      ridge: 7.9,
      depth: 7.45,
      yard: plot(21),
      garden: 'wall',
      homes: [
        ['w133631862', 'R', { stack: 'none', paint: wine, outrigger: { two: 3, one: 1.5, side: 'both' } }],
        ['w430813326', 'L', { paint: black, loft: ['box'], outrigger: wing(3, 1) }],
        [
          'w430813331',
          'R',
          { wall: sooty, paint: pale, garden: 'rail', outrigger: { two: 3.5, one: 1, side: 'both' } },
        ],
        ['w430813338', 'L', { stack: 'none', paint: teal, loft: ['box'], outrigger: wing(3.5, 0, 2.5) }],
      ],
    },
    // 113 and 115.
    {
      ...plain,
      eaves: 5.7,
      ridge: 7.5,
      depth: 7.5,
      yard: plot(21),
      garden: 'paved',
      homes: [
        [
          'w133631858',
          'R',
          {
            stack: 'none',
            coat: 'painted:#e6e2d6',
            paint: grey,
            outrigger: { two: 3.7, one: 1, side: 'both' },
          },
        ],
        ['w430553185', 'L', { stack: 'none', paint: green, outrigger: wing(3.7, 1.5) }],
      ],
    },
    // 117 to 121, and the later flats 121A to 121C a step behind them. The roof runs on
    // to 115 over a gap in the outlines, so a passage as at 50 is likely there.
    {
      ...plain,
      edge: [0, 2],
      at: [6.1, 10.7, 15.3],
      eaves: 5.8,
      ridge: 8,
      depth: 7.7,
      yard: plot(21),
      garden: 'paved',
      homes: [
        [
          'w133631869',
          'RLRC',
          {
            stretch: [1.5, 0],
            each: {
              0: {
                paint: navy,
                passage: [0.87, 1, 'arch'],
                lower: [[0.5, 0.98, 1]],
                upperWindows: [[0.5, 0.98, 1]],
                outrigger: { two: 2.8, one: 1, wide: 2.8 },
              },
              1: { paint: black, outrigger: wing(2.8, 1) },
              2: { paint: wine, outrigger: wing(2.8, 1) },
              3: {
                eaves: 5.6,
                ridge: 7.3,
                door: 4.23,
                wall: 'gault:#b8a47a',
                sides: 'gault:#b8a47a',
                cover: 'concrete:#584d4b',
                crest: '#4f4643',
                lintel: 'gault:#c4b084',
                arch: 'gauged',
                glazing: 'plain',
                doorStyle: 'half',
                paint: pale,
                scraper: false,
                stack: 'none',
                porch: 'canopy',
                heads: [2.3, 4.8],
                tall: [1.2, 1.15],
                lower: [
                  [0.18, 1.5, 2],
                  [0.82, 1.5, 2],
                ],
                upperWindows: [
                  [0.18, 1.5, 2],
                  [0.5, 0.7, 1],
                  [0.82, 1.5, 2],
                ],
                outrigger: false,
              },
            },
          },
        ],
      ],
    },
    // 123 to 131, narrow, with paired gables behind.
    {
      ...plain,
      eaves: 5.7,
      ridge: 7.8,
      depth: 8,
      yard: plot(20.5),
      garden: 'paved',
      homes: [
        ['w133631852', 'R', { stack: 'none', paint: green, outrigger: { two: 3.5, one: 0.8, roof: 'shed' } }],
        ['w430813374', 'L', { paint: black, outrigger: { two: 3.5, one: 1, roof: 'shed' } }],
        ['w430813381', 'R', { wall: sooty, paint: wine, outrigger: { two: 3.5, one: 0.8, roof: 'shed' } }],
        [
          'w430813387',
          'L',
          { coat: 'painted:#ebe7dc', paint: navy, outrigger: { two: 3.5, one: 0.8, roof: 'shed' } },
        ],
        ['w430813392', 'R', { paint: pale, outrigger: { two: 2, one: 0.8, roof: 'shed' } }],
      ],
    },
    // 133 to 139: deeper, without chimneys, probably late in the twentieth century.
    {
      type: 'infill',
      edge: 0,
      eaves: 5.7,
      ridge: 8.2,
      depth: 9,
      yard: plot(19.5),
      wall: 'gault:#b8a075',
      cover: 'concrete:#594c46',
      frame: '#efeee9',
      porch: 'canopy',
      doorStyle: 'half',
      stack: 'none',
      lower: [[0.68, 1.5, 2]],
      upperWindows: [
        [0.22, 0.8, 1],
        [0.7, 1.4, 2],
      ],
      garden: 'open',
      drive: 'none',
      homes: [
        // The roof runs on to 131 here as well, over a way to the gardens.
        [
          'w133631872',
          'R',
          {
            paint: navy,
            stretch: [1.4, 0],
            passage: [0.86, 1.05],
            lower: [[0.49, 1.5, 2]],
            upperWindows: [
              [0.17, 0.8, 1],
              [0.55, 1.4, 2],
            ],
          },
        ],
        ['w430813413', 'L', { paint: pale }],
        ['w430813424', 'R', { paint: green }],
        ['w430813433', 'L', { paint: wine, garden: 'wall' }],
      ],
    },
    // 1 to 4 Antwerp Cottages, a metre behind 139.
    {
      ...plain,
      eaves: 5.6,
      ridge: 7.5,
      depth: 7.5,
      yard: plot(20.5),
      rear: [4.7, 5.6, 'gable'],
      heads: [2.35, 4.75],
      tall: [1.55, 1.4],
      stackRows: 1,
      garden: 'wall',
      homes: [
        ['w133631861', 'R', { edge: 2, stack: 'none', paint: black }],
        ['w1492563979', 'L', { edge: 0, paint: green }],
        ['w1492563978', 'R', { edge: 2, coat: 'painted:#e8e5da', paint: grey }],
        ['w1492563977', 'L', { edge: 0, stack: 'none', paint: wine, garden: 'privet' }],
      ],
    },
    // 5 and 6. The gap to 4 in the outlines is not in the survey.
    {
      ...plain,
      eaves: 5.7,
      ridge: 7.6,
      depth: 7,
      yard: plot(20.5),
      rear: [4.7, 5.6, 'gable'],
      heads: [2.35, 4.8],
      tall: [1.55, 1.4],
      garden: 'wall',
      homes: [
        ['w172045453', 'R', { edge: 2, stack: 'none', paint: navy, stretch: [0.5, 0] }],
        ['w133631873', 'L', { edge: 0, paint: pale, garden: 'privet' }],
      ],
    },
    // 147, 149 and what is probably its extension, now 151, under one hipped roof.
    {
      ...pair,
      edge: 0,
      ridge: 7.7,
      depth: 7.4,
      stack: 'none',
      homes: [
        [
          'w133631866',
          'LRR',
          {
            each: {
              0: {
                paint: green,
                garden: 'wall',
                drive: 'front',
                add: [{ at: [0.4, 6, 7.4, 10.4], wing: 2.8 }],
              },
              1: { paint: navy, garden: 'hedge', add: [{ at: [1, 5.4, 7.4, 10], wing: 2.9 }] },
              2: {
                paint: pale,
                porch: 'none',
                garden: 'open',
                drive: 'front',
                lower: [[0.62, 1.2, 2]],
                upperWindows: [[0.5, 1.5, 3]],
                add: [{ at: [0.6, 6.2, 7.4, 10], wing: [5.1, 6.1, 'hip'] }],
              },
            },
          },
        ],
      ],
    },
    // 153 and 155.
    {
      ...pair,
      depth: 7.4,
      rear: 2.9,
      homes: [
        ['w133631875', 'L', { edge: 2, paint: wine, garden: 'wall', drive: 'front' }],
        ['w430376275', 'R', { edge: 0, paint: pale, garden: 'hedge', drive: 'side' }],
      ],
    },
    // 157 and 159. A low side part stands south of 157. The pairs of Ross Street mix gault
    // and red bricks, so this one is red.
    {
      ...pair,
      wall: 'brick:#8f6a58',
      stackWall: 'brick:#866355',
      depth: 8.1,
      rear: 2.7,
      homes: [
        ['w133631863', 'L', { edge: 4, side: 2.4, paint: black, garden: 'wall', drive: 'front' }],
        ['w430376280', 'R', { edge: 0, paint: green, garden: 'hedge', drive: 'side' }],
      ],
    },
    // 161 and 163. Rooms on two floors south of 161, a gable and a box on the roof of 163.
    {
      ...pair,
      depth: 7.4,
      homes: [
        [
          'w133631855',
          'L',
          {
            edge: 2,
            main: [2.9, 8.8],
            door: 3.75,
            lower: [
              [0.16, 1.2, 2],
              [0.74, 1.75, 3],
            ],
            upperWindows: [
              [0.16, 1.2, 2],
              [0.44, 0.8, 1],
              [0.76, 1.5, 3],
            ],
            side: [4.9, 6.6, 'hip'],
            rear: [4.5, 5.5, 'hip'],
            paint: navy,
            garden: 'hedge',
            drive: 'front',
          },
        ],
        [
          'w430376290',
          'R',
          { edge: 0, roof: 'gable', loft: ['box'], paint: '#8d9a92', garden: 'open', drive: 'full' },
        ],
      ],
    },
    // 165 and 167, on the corner of Fairfax Road. The rooms south of 165 are not in its outline.
    {
      ...pair,
      depth: 7.8,
      edge: 1,
      homes: [
        [
          'w133631859',
          'L',
          {
            paint: pale,
            garden: 'wall',
            drive: 'front',
            add: [{ at: [-2.2, 0, 0.8, 7.4], wing: [5, 6.5, 'hip'] }],
          },
        ],
        ['w430376296', 'R', { paint: green, garden: 'hedge', flank: 'hedge' }],
      ],
    },
    // Garage and sheds in the gardens. Two of them are newer than the survey.
    {
      type: 'garage',
      homes: [['w1387835808', 'C', { edge: 3, eaves: 2.9, ridge: 2.9, wall: 'brick:#8f6555' }]],
    },
    {
      type: 'shed',
      homes: [
        ['w1387835807', 'C', { edge: 1, eaves: 2, ridge: 2.6 }],
        ['w1387835804', 'C', { edge: 1 }],
        ['w1387835803', 'C', { edge: 0, eaves: 2.2, ridge: 3 }],
        ['w1388007209', 'C', { edge: 0, eaves: 1.9, ridge: 3.1 }],
      ],
    },
  ],
} satisfies StreetStudy
