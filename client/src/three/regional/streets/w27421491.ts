import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// 5 to 16 Park Street, a terrace of about 1830 behind front gardens. 5 to 10 are listed and
// alike: https://historicengland.org.uk/listing/the-list/list-entry/1268377. 11 to 16 began in the
// same way and were raised or altered one by one, as the Historic Core Appraisal of the city
// council says (greatercambridgeplanning.org/media/5qrm0ao0/park-street.pdf).
//
// Seen in photographs:
// - 8 to 11 straight on: https://www.geograph.org.uk/photo/5377182 (14 January 2017). Sizes of doors
//   and windows were read from it.
// - 5 to 10 at an angle: https://www.geograph.org.uk/photo/5593764 (10 June 2017)
// - the skyline and all doors from the south: https://www.geograph.org.uk/photo/5509191 (29 April 2017)
// - 9 to 16 from the north: https://www.geograph.org.uk/photo/5626818 (14 December 2017)
// - 13 to 16 from the south: https://www.geograph.org.uk/photo/6384849 (6 February 2020)
// Measured: outlines on the map, and eaves and ridges in the Environment Agency 1 m height survey
// of 2022, which lies 2.5 m east of the outlines here.
// Estimates: doors and windows at the back, which no photograph shows. The survey has rooms of about
// 3 m there behind 7 to 11, and their walls are read from it roughly. Also how high the ground floors of 12
// to 14 stand, the depth of the bays and the exact colours. The garden wall, its gates and the two
// doors to the passages at 13 and 16 are in parkTerrace.ts.
const white = 'render:#ece9df',
  joinery = '#efece3',
  blue = '#1f3a78',
  // Brown and sooty gault, and the cleaner brick of 11 and 12.
  soot = 'gault:#877c68',
  dark = 'gault:#786f5e',
  pale = 'gault:#9b907a',
  slate = 'slate:#605e5c',
  purple = 'slate:#68615f'

/** Rooms of one storey behind the house, on the left or the right as seen from the street. */
const store = (side: 'left' | 'right', one: number): HomeChange => ({
  outrigger: { side, one, wide: 2.5, low: 2.95 },
})

const house: HomeOptions = {
  porch: 'round',
  ring: white,
  imposts: joinery,
  porchSize: [1.04, 0.16],
  door: 1,
  paint: blue,
  stepColour: '#a39b8c',
  arch: 'flared',
  lintel: white,
  // Bricks on end over the upper windows, without paint.
  upperArch: 'gauged',
  reveals: joinery,
  frame: joinery,
  sill: joinery,
  glazing: 'sash',
  panes: [3, 2],
  scraper: false,
  lower: [[0.7, 1.16, 1]],
  upperWindows: [
    [0.19, 1.14, 1],
    [0.7, 1.14, 1],
  ],
  heads: [2.6, 5.5],
  tall: [2, 1.92],
  wall: soot,
  upperLintel: 'gault:#94886f',
  sides: soot,
  cover: slate,
  crest: '#565553',
  trim: '#3a3b3b',
  gutter: '#282a28',
  overhang: 0.12,
  pipes: 'stack',
  dormerWall: 'board:#6d7073',
  stack: 'right',
  stackRows: 1,
  stackWall: 'gault:#7f7461',
  potColour: '#a5553c',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  bins: false,
  outrigger: false,
  walls: {
    left: { lower: [], upper: [] },
    right: { lower: [], upper: [] },
    rear: {
      lower: [[0.3, 1.05, 1]],
      door: 0.74,
      upper: [
        [0.3, 1.05, 1],
        [0.74, 1.05, 1],
      ],
    },
  },
  edge: 3,
}
/** One roof from 5 to 10. The ground falls by 0.4 m along them. */
const level: HomeOptions = { levels: [8.45, 10.85], depth: 8 }

export default {
  homes: [
    {
      type: 'roundDoorRow',
      ...house,
      ...level,
      dormers: [[0.5, 1.12, 2, 7.72, 0.92]],
      homes: [
        ['w100414435', 'R', { stack: 'none', pipes: 'corner' }],
        ['w100414450', 'L', { pots: 7, stackLong: 2.15, stackHigh: 1.35 }],
        ['w100414448', 'L', { pots: 4, stackLong: 1.2, stackHigh: 0.95, ...store('left', 4.5) }],
        ['w100414447', 'L', { pots: 4, stackLong: 1.15, stackHigh: 0.95, ...store('left', 5) }],
        ['w100414446', 'L', { pots: 3, stackLong: 0.95, stackHigh: 0.95, cover: purple, ...store('left', 5) }],
        ['w100414444', 'L', { pots: 3, stackLong: 0.95, stackHigh: 1, ...store('left', 5) }],
      ],
    },
    {
      type: 'roundDoorRow',
      ...house,
      depth: 8,
      homes: [
        // Mansard over two floors, and a white bay with a slate roof. Behind it a plain slope runs down.
        [
          'w100414443',
          'L',
          {
            eaves: 6,
            ridge: 10.6,
            knee: [3.3, 0.75],
            rearEaves: 7.7,
            wall: pale,
            sides: soot,
            upperLintel: 'gault:#a39780',
            lower: [],
            bay: {
              shape: 'canted',
              storeys: 1,
              wide: 2.85,
              out: 0.95,
              top: 'hip',
              lights: 1,
              at: 0.7,
              paint: '#ece9df',
              base: white,
            },
            dormers: [
              [0.2, 1, 1, 8.55, 1.3],
              [0.7, 1, 1, 8.55, 1.3],
            ],
            dormerWall: 'board:#606166',
            pots: 4,
            stackLong: 1.35,
            stackHigh: 1.05,
            ...store('left', 5),
          },
        ],
        [
          'w100414442',
          'L',
          {
            floors: 3,
            eaves: 9.1,
            ridge: 11.15,
            raise: 0.55,
            door: 0.95,
            wall: pale,
            sides: soot,
            upperLintel: 'gault:#a39780',
            heads: [3.12, 6],
            tall: [1.95, 1.75],
            pots: 7,
            stackLong: 2.2,
            stackHigh: 1,
          },
        ],
        // The ground floor stands over a cellar and a white plinth.
        [
          'w100414441',
          'R',
          {
            eaves: 7.2,
            ridge: 9.3,
            raise: 0.72,
            door: 1.85,
            cover: purple,
            panes: [2, 1],
            heads: [3.3, 6.75],
            tall: [2, 1.95],
            lower: [[0.75, 1.16, 1]],
            upperWindows: [
              [0.29, 1.14, 1],
              [0.75, 1.14, 1],
            ],
            cellar: [[0.75, 0.8]],
            patches: [[0.75, 2.5, 0, 1.12, white]],
            dormers: [[0.45, 1.05, 2, 9.02, 0.86]],
            pots: 5,
            stackLong: 1.7,
            stackHigh: 2.85,
          },
        ],
        // Brick bay through two floors, with one more floor above it.
        [
          'w100414439',
          'R',
          {
            floors: 3,
            eaves: 10.15,
            ridge: 12.2,
            raise: 0.55,
            cover: purple,
            // Plain sheets of glass under stone beams.
            panes: [1, 1],
            arch: 'flat',
            upperArch: 'flat',
            lintel: 'render:#c4baa4',
            upperLintel: 'render:#b5aa93',
            heads: [3.2, 6.6],
            tall: [1.95, 1.9],
            lower: [],
            upperWindows: [
              [0.19, 1.05, 1],
              [0.7, 1.1, 1],
            ],
            bay: {
              shape: 'canted',
              storeys: 2,
              wide: 2.9,
              out: 1.05,
              top: 'hip',
              lights: 1,
              at: 0.71,
              walls: soot,
              base: soot,
              apron: soot,
              paint: '#d8d0bd',
            },
            pots: 6,
            stackLong: 2.1,
            stackHigh: 1.3,
          },
        ],
        [
          'w100414451',
          'R',
          {
            eaves: 5.6,
            ridge: 7.7,
            wall: dark,
            sides: dark,
            door: 0.9,
            heads: [2.5, 5.2],
            tall: [1.85, 1.75],
            pots: 6,
            potColour: '#b59a72',
            stackLong: 2.1,
            stackHigh: 5.3,
          },
        ],
        [
          'w100414454',
          'R',
          {
            eaves: 5.6,
            ridge: 7.7,
            wall: dark,
            sides: dark,
            door: 2,
            heads: [2.5, 5.2],
            tall: [1.85, 1.75],
            lower: [[0.75, 1.12, 1]],
            upperWindows: [
              [0.32, 1.1, 1],
              [0.75, 1.1, 1],
            ],
            stack: 'both',
            stackIn: 0.4,
            pots: 4,
            stackLong: 1.2,
            stackHigh: 0.95,
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
