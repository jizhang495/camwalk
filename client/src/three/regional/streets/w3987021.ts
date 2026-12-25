import type { StreetStudy } from '../streetStudies'

// Petworth Street, 34 houses of one build. Flat fronts of yellow-grey gault
// brick with three red courses, red toothed eaves, thick stone heads and one
// sash above another. Late Victorian by type, no date was found.
//
// Seen on photographs, 5 and 3 September 2019 and later:
// https://www.geograph.org.uk/photo/8140155 (both sides, looking east)
// https://www.geograph.org.uk/photo/6559158 (30 and its porch)
// https://www.geograph.org.uk/photo/6334489 (the corner of Sturton Street)
//
// Measured: eaves and ridges of each group and the lines of its walls,
// Environment Agency 1 m height survey flown on 11 December 2019. The mapped
// fronts stand up to 1.35 m too near the street, so `setBack` moves them.
//
// Estimated: all windows and doors at the back, the west ends of 1 and 2, and
// the colours of doors which the photographs do not name.
const gault = 'gault:#b9ab84',
  red = 'brick:#a8573c',
  white = 'render:#eeece4',
  bare = 'render:#cdb281',
  ochre = 'render:#c79f63',
  slate = 'slate:#5b5c60',
  newSlate = 'slate:#4a4e57'

/** The front which all houses share, and rooms of half the width behind it. */
const front = {
  type: 'bandedRow',
  wall: gault,
  stackWall: gault,
  band: red,
  bandAt: [2.35, 3.2, 5],
  bandHigh: [0.15, 0.22, 0.15],
  dentil: red,
  cogged: 'eaves',
  stackBand: red,
  lintel: white,
  sill: '#e8e5da',
  frame: '#f0efea',
  gutter: '#24262a',
  crest: '#8a5644',
  cover: slate,
  heads: [2.4, 5.1],
  tall: [1.85, 1.6],
  lower: [[0.72, 0.95, 1]],
  upperWindows: [[0.72, 0.9, 1]],
  panes: [1, 1],
  pots: 4,
  stackRows: 1,
  potColour: '#a4532f',
  garden: 'wall',
  divider: 'wall',
  rear: false,
} as const

export default {
  footway: 1.5,
  homes: [
    // 2 to 12, one roof.
    {
      ...front,
      edge: 0,
      setBack: 1.35,
      depth: 8.6,
      levels: [11.2, 13.15],
      outrigger: { two: 3.6, one: 0, wide: 2.3, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116796', 'R', { paint: '#33413c' }],
        ['w52116795', 'L', { paint: '#7a2f2b' }],
        ['w52116794', 'R', { paint: '#26282a' }],
        ['w52116793', 'L', { paint: '#2b3d57' }],
        ['w52116792', 'R', { paint: '#e6e4dc', bins: true }],
        ['w52116791', 'L', { wall: 'gault:#cbbb8e', lintel: bare, paint: '#26384d' }],
      ],
    },
    // 14 to 30. The roof steps up at 18/20 and 26/28.
    {
      ...front,
      edge: 0,
      setBack: 1,
      depth: 8.3,
      levels: [11.2, 13.16],
      outrigger: { two: 3.9, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116790', 'L', { quoins: red, lintel: bare, upperLintel: ochre, paint: '#4d6b73' }],
        ['w52116776', 'R', { lintel: bare, upperLintel: ochre, paint: '#33413c' }],
        ['w52116775', 'L', { paint: '#26282a' }],
      ],
    },
    {
      ...front,
      edge: 0,
      setBack: 1,
      depth: 8.3,
      levels: [11.45, 13.41],
      outrigger: { two: 3.9, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116774', 'R', { reveals: '#f0ede4', paint: '#2b3d57' }],
        ['w52116773', 'L', { reveals: '#f0ede4', paint: '#e6e4dc' }],
        ['w52116772', 'R', { paint: '#7a2f2b' }],
        ['w52116771', 'L', { paint: '#3d5a47' }],
      ],
    },
    {
      ...front,
      edge: 0,
      setBack: 1,
      depth: 8.3,
      levels: [11.65, 13.61],
      outrigger: { two: 3.9, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116770', 'R', { reveals: '#f0ede4', paint: '#e6e4dc' }],
        // White upper floor over a slate porch across the whole front.
        [
          'w52116769',
          'L',
          {
            quoins: red,
            upper: 'painted:#e9e7df',
            split: 3.2,
            paint: '#a3322a',
            porch: 'lean',
            porchSize: [3.5, 1.3],
            porchAt: 0.5,
            porchFoot: 'both',
            porchBase: 'brick:#8a6a4c',
            hood: slate,
          },
        ],
      ],
    },
    // 32 to 38, a little farther forward.
    {
      ...front,
      edge: 0,
      depth: 7.4,
      levels: [11.9, 13.87],
      outrigger: { two: 3.6, one: 0, wide: 2.3, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        // Flat box across the whole rear slope.
        ['w52116768', 'R', { quoins: red, cover: newSlate, rearDormers: [[0.5, 2.8, 3]], paint: '#26384d' }],
        ['w52116767', 'L', { paint: '#33413c' }],
        ['w52116766', 'R', { lintel: bare, upperLintel: white, cover: newSlate, paint: '#2e2622' }],
        // Corner of Sturton Street: the courses and white heads run on round it.
        [
          'w52116765',
          'L',
          {
            quoins: red,
            cover: newSlate,
            allHeads: true,
            paint: '#c4482a',
            gardenWall: gault,
            flank: 'wall',
            walls: { right: { lower: [[0.2, 0.95, 1]], upper: [[0.2, 0.9, 1]] } },
            outrigger: { two: 3.6, one: 4, wide: 2.3, eaves: 4.9, ridge: 6, roof: 'shed', lowRoof: 'flat' },
          },
        ],
      ],
    },
    // 11 to 1, one roof.
    {
      ...front,
      edge: 2,
      setBack: 1,
      depth: 8.3,
      levels: [11.25, 13.2],
      outrigger: { two: 3, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116789', 'R', { bins: true, paint: '#26282a' }],
        ['w52116788', 'L', { paint: '#e6e4dc' }],
        ['w52116787', 'R', { lintel: bare, paint: '#2b3d57' }],
        ['w52116786', 'L', { paint: '#7a2f2b' }],
        ['w52116785', 'R', { paint: '#33413c' }],
        ['w52116784', 'L', { lintel: bare, paint: '#4d6b73' }],
      ],
    },
    // 29 to 13. The roof steps down at 27/25 and 19/17.
    {
      ...front,
      edge: 2,
      setBack: 1.15,
      depth: 8.4,
      levels: [11.6, 13.57],
      outrigger: { two: 3, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116809', 'R', { lintel: bare, upperLintel: white, paint: '#33413c' }],
        ['w52116808', 'L', { paint: '#2b3d57' }],
      ],
    },
    {
      ...front,
      edge: 2,
      setBack: 1.15,
      depth: 8.4,
      levels: [11.45, 13.41],
      outrigger: { two: 3, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116807', 'R', { paint: '#7a2f2b' }],
        ['w52116806', 'L', { lintel: bare, paint: '#3d5a47' }],
        ['w52116805', 'R', { paint: '#26282a' }],
        ['w52116804', 'L', { paint: '#eceae2' }],
      ],
    },
    {
      ...front,
      edge: 2,
      setBack: 1.15,
      depth: 8.4,
      levels: [11.15, 13.11],
      outrigger: { two: 3, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w52116803', 'R', { lintel: bare, upperLintel: ochre, paint: '#33413c' }],
        ['w52116764', 'L', { paint: '#cfe0da' }],
        ['w52116763', 'R', { quoins: red, paint: '#eceae2' }],
      ],
    },
  ],
} satisfies StreetStudy
