import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Young Street, the south side from the car park to 76. 78 at the corner of
// Sturton Street is a model of its own with the same bricks, courses and levels.
//
// Seen on photographs:
// https://www.geograph.org.uk/photo/5995654 (12 May 2018, from Sturton Street)
// 40 to 46 on pictures of the campus by its architects, Richard Murphy
// Architects, shown in April 2016.
//
// Measured: eaves, ridges and the lines of the walls, Environment Agency 1 m
// height survey flown on 11 December 2019.
//
// Estimated: the backs, door colours not named in the pictures, and whether the
// old shop front belongs to 68 or to 70.
const gault = 'gault:#b9ab84',
  sooty = 'gault:#9c8a6c',
  red = 'brick:#a8573c',
  white = 'render:#eeece4',
  bare = 'render:#cdb281',
  slate = 'slate:#5b5c60'

/** The front of Petworth Street. */
const front: Omit<HomeRow, 'homes'> = {
  type: 'bandedRow',
  wall: gault,
  stackWall: gault,
  band: red,
  bandAt: [2.24, 3.2, 5],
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
  pots: 5,
  stackRows: 1,
  potColour: '#b98b5e',
  garden: 'wall',
  divider: 'wall',
  rear: false,
}

/** The older pairs: white round door heads with keystones, no courses. */
const older: Omit<HomeRow, 'homes'> = {
  type: 'roundDoorRow',
  wall: sooty,
  stackWall: sooty,
  arch: 'flat',
  lintel: white,
  keystone: true,
  // The rings of a pair touch.
  door: 0.75,
  imposts: '#eeece4',
  sill: '#e8e5da',
  frame: '#f0efea',
  gutter: '#24262a',
  cover: slate,
  heads: [2.4, 4.85],
  tall: [1.6, 1.5],
  lower: [[0.7, 1.15, 1]],
  upperWindows: [[0.7, 1.15, 1]],
  panes: [2, 1],
  pots: 4,
  garden: 'paved',
  rear: false,
}

export default {
  footway: 1.2,
  tarmac: true,
  posts: [
    [0, 1, 83.8, 'lamp'],
    [0, 1, 22.6, 'lamp'],
    [0, 1, 102, 'pole'],
    // Behind the wall of the campus. The place is measured in the photograph of 2018, to about 4 m.
    [0, -1, 88, 'pole', 1.5],
  ],
  // On the south side only. The north side has double yellow lines.
  parking: [
    [0, 28.4, 1.95, 1],
    [0, 34.6, 1.93, 4],
    [0, 41, 1.95, 2],
    [0, 53.2, 1.92, 0],
    [0, 59.5, 1.95, 3],
    [0, 71.8, 1.94, 5],
    [0, 81, 1.95, 2],
  ],
  homes: [
    // 76 to 52, one roof.
    {
      ...front,
      edge: 2,
      setBack: 0.6,
      depth: 8,
      yard: { deep: 12, kind: 'fence' },
      levels: [11.05, 13.02],
      outrigger: { two: 3.3, one: 0, wide: 2.2, eaves: 4.9, ridge: 6, roof: 'shed' },
      homes: [
        ['w48519466', 'L', { paint: '#eceae2', pipe: '#e8e6de', bins: true }],
        ['w48519465', 'R', { lintel: bare, paint: '#b5251f' }],
        ['w48519464', 'L', { paint: '#eceae2' }],
        ['w48519463', 'R', { paint: '#c9cbc8', bins: true }],
        // The front of a shop that has become part of the home.
        [
          'w48519462',
          'L',
          { shop: { paint: '#eceae2', door: 'none', high: 2.95 }, lower: [], paint: '#eceae2' },
        ],
        ['w48519447', 'R', { lintel: bare, paint: '#33413c' }],
        ['w48519461', 'L', { lintel: bare, paint: '#26282a', bins: true }],
        ['w48519460', 'R', { lintel: 'render:#5f8a6c', paint: '#2f5a43' }],
        ['w48519459', 'L', { lintel: bare, paint: '#7a2f2b' }],
        ['w48519458', 'R', { paint: '#2b3d57' }],
        ['w48519457', 'L', { paint: '#eceae2', bins: true }],
        ['w48519456', 'R', { paint: '#33413c' }],
        ['w48519455', 'L', { paint: '#26384d' }],
      ],
    },
    // 50 and 48.
    {
      ...older,
      edge: 2,
      setBack: 0.8,
      depth: 7.9,
      yard: { deep: 11, kind: 'fence' },
      levels: [10.85, 13.15],
      outrigger: { two: 2.7, one: 0, wide: 2.3, eaves: 5, ridge: 5.4, roof: 'shed' },
      homes: [
        ['w48519449', 'R', { paint: '#33413c' }],
        ['w48519450', 'L', { paint: '#eceae2' }],
      ],
    },
    // 46 and 44, with small panes.
    {
      ...older,
      edge: 2,
      setBack: 0.8,
      depth: 7.9,
      yard: { deep: 11, kind: 'fence' },
      levels: [11.1, 13.48],
      panes: [3, 2],
      outrigger: { two: 2.7, one: 0, wide: 2.3, eaves: 5, ridge: 5.4, roof: 'shed' },
      homes: [
        ['w48519451', 'R', { paint: '#6b2326' }],
        ['w48519452', 'L', { paint: '#2f5583' }],
      ],
    },
    // 42 and 40, which is wider and has a window over the door.
    {
      ...older,
      edge: 2,
      setBack: 0.8,
      depth: 7.9,
      yard: { deep: 11, kind: 'fence' },
      levels: [11.35, 13.69],
      outrigger: { two: 2.7, one: 0, wide: 2.3, eaves: 5, ridge: 5.4, roof: 'shed' },
      homes: [
        ['w48519453', 'R', { paint: '#23402f' }],
        [
          'w48519454',
          'L',
          {
            paint: '#eceae2',
            doorStyle: 'half',
            upperWindows: [
              [0.18, 1, 1],
              [0.72, 1.15, 1],
            ],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
