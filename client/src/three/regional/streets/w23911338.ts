import type { HomeChange, HomeOptions, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coleridge Road, Romsey Town, west side from the Mill Road end to Davy Road, 6 to 98:
// pairs of the 1920s and 1930s with a few larger houses. Numbers below are for
// orientation only. The other side and the road south of Davy Road are in files of
// their own.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019:
// eaves, ridges, hips and gables, box lofts and the rooms behind the houses. The real
// roofs lie about 1 m east of the mapped outlines. The houses keep their mapped places.
//
// Seen in photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 7648298 (10 November 2023) and 6318883 (12 November 2019): hipped orange roofs, buff
//   stacks and the white, cream and tan fronts of 6 to 22, bays and timber windows of 24 and 26
// - 4229264 (2 November 2014): 24, 26, the white pair 30 and 32 with its hood, 42
// - 6412034 (12 March 2020) and 4413055 (4 April 2015): bays, gablets, white panels,
//   recessed doors and parking of 42 to 48, and 30 and 32 from the south
// - 8236585 (19 January 2026): roofs, stacks and colours of 50 to 68
// - 6030363, 6066801 and 6239866 (January to August 2019): 62 to 68 and the southern
//   extension of 68, with its fence. The map does not have it yet
// - 7335544 (8 November 2022): north side of 70 and its white wall
// - 8084799 (29 June 2025): white gable over a tall bay with dark frames, taken for 72
// - 6734500 (20 January 2021): 80 while it was rebuilt, 82 to 90
// - 3307931 (22 January 2013): 92 to 98 with their red quoins, bays and hoods
// Keith Edkins, CC BY-SA 2.0, 776701 (25 April 2008): hedges and flank of 42, roofs beyond.
//
// Estimated: bays, doors and lower windows of 6 to 22, 54 to 60 and 74 to 78, how 80 was
// finished, the front of 70, door colours, most garden edges and what cars stand on, the
// sizes of side windows, and the places of lamps, poles and cars to a few metres.

const orange = 'plain:#9c593c'
const pantiles = 'pantile:#a95f3e'
const red = 'brick:#80594a'
const tan = 'dash:#ae9572'
const buff = 'gault:#b9a374'
const white = 'render:#e9e7df'
const cream = 'render:#e3d9bd'
const black = '#2c2d2f'

type Piece = NonNullable<HomeOptions['add']>[number]
/** Room behind or beside the house: left, right, front and back, then the wing. */
const room = (left: number, right: number, front: number, back: number, wing: Wing): Piece => ({
  at: [left, right, front, back],
  wing,
})

/** Boards between the back gardens, which run on further than anybody can see from the road. */
const boards = { deep: 17, kind: 'fence', high: 1.6, gate: 'none' } as const

/** Half of the forward part which 62 and 64 share, from left to right, and the whole of its roof. */
const forward = ([left, right]: [number, number], under: [number, number]): Piece => ({
  at: [left, right, -2.5, 0],
  under,
  wing: {
    eaves: 5.5,
    ridge: 7.6,
    roof: 'hip',
    walls: { front: { lower: [[0.5, 2.2, 4]], upper: [[0.5, 1.5, 3]] }, left: {}, right: {} },
  },
})

/** Rendered pairs of 6 to 22: low bays, doors at the outer ends, one buff stack between them. */
const early: HomeChange = {
  cover: orange,
  crest: '#8f4f39',
  stackWall: buff,
  stackBand: 'brick:#a8573f',
  pots: 5,
  glazing: 'top',
  gutter: '#3b3a39',
  porch: 'lean',
  hood: orange,
  bay: { shape: 'canted', storeys: 1, wide: 2.4, out: 0.6, top: 'flat', lights: 3 },
  upperWindows: [
    [0.2, 0.62, 1],
    [0.7, 1.25, 2],
  ],
  footway: 5.8,
  yard: boards,
}
const coat = (wall: NonNullable<HomeOptions['wall']>): HomeChange => ({ wall, upper: wall, sides: wall })

/** Brick pairs with tall white bays, each under a small gable. */
const gablets: HomeChange = {
  wall: red,
  upper: red,
  sides: red,
  quoins: false,
  stackWall: 'brick:#87503f',
  stackBand: 'brick:#7a4638',
  pots: 5,
  porch: 'recess',
  gutter: '#e4e2da',
  bay: {
    shape: 'canted',
    storeys: 2,
    wide: 2.7,
    out: 0.6,
    top: 'gable',
    lights: 3,
    apron: 'render:#e6e3d9',
    base: 'render:#dfdcd2',
    gable: 'render:#e9e5d8',
  },
  upperWindows: [[0.17, 0.8, 1]],
  yard: boards,
}

/** Roughcast pairs near Davy Road with red bricks at the corners. */
const quoined: HomeChange = {
  wall: 'dash:#a8977a',
  upper: 'dash:#a8977a',
  sides: 'dash:#a8977a',
  quoins: 'brick:#96543f',
  cover: 'plain:#9a5c42',
  crest: '#8d4d39',
  stackWall: 'brick:#8f5543',
  gutter: '#5a4a42',
  glazing: 'top',
  footway: 5.8,
  yard: boards,
}

export default {
  // Wide tarmac on both sides behind pale kerbs.
  footway: 2.6,
  tarmac: true,
  posts: [
    [0, 1, 14, 'lamp'],
    [0, -1, 40, 'lamp'],
    [1, 1, 24, 'lamp'],
    [1, 1, 30, 'pole'],
    [1, -1, 55, 'lamp'],
    [2, 1, 24, 'lamp'],
    [2, 1, 30, 'pole'],
  ],
  homes: [
    // 6 and 8.
    {
      type: 'paleSemi',
      ...early,
      edge: 0,
      eaves: 5.8,
      ridge: 8.2,
      depth: 8,
      homes: [
        ['w430040999', 'L', { ...coat(white), garden: 'hedge', drive: 'side', paint: '#33485c' }],
        [
          'w132705703',
          'R',
          {
            ...coat('render:#e5dfcd'),
            garden: 'hedge',
            drive: 'none',
            flank: 'hedge',
            paint: '#6d2f2a',
          },
        ],
      ],
    },
    // 10 and 12, with low rooms across the back.
    {
      type: 'paleSemi',
      ...early,
      edge: 0,
      eaves: 5.8,
      ridge: 8.2,
      depth: 8.4,
      homes: [
        [
          'w430040631',
          'L',
          {
            ...coat(white),
            garden: 'open',
            drive: 'full',
            paint: '#2f4a3b',
            add: [room(0, 6.3, 8.4, 12.2, [2.4, 3.2])],
          },
        ],
        [
          'w132705707',
          'R',
          {
            ...coat(white),
            garden: 'hedge',
            drive: 'none',
            paint: '#e4e2da',
            add: [room(0, 4.9, 8.4, 10.8, [2.4, 3.2])],
          },
        ],
      ],
    },
    // 14 and 16.
    {
      type: 'paleSemi',
      ...early,
      edge: 0,
      eaves: 5.8,
      ridge: 8.25,
      depth: 7.7,
      porch: 'canopy',
      hood: '#d9d6cc',
      homes: [
        ['w430040673', 'L', { ...coat(tan), garden: 'hedge', drive: 'side', paint: '#7c3027' }],
        ['w132705709', 'R', { ...coat('dash:#bda883'), garden: 'hedge', drive: 'side', paint: '#e6e4dc' }],
      ],
    },
    // 20 and 22, broader. A box in the rear slope and a gable on the north end of 20.
    {
      type: 'paleSemi',
      ...early,
      edge: 0,
      eaves: 5.8,
      ridge: 8.1,
      depth: 8.3,
      footway: 7.5,
      roof: ['hip', 'gable'],
      homes: [
        ['w430040751', 'L', { ...coat(white), garden: 'fence', drive: 'front', paint: '#e9e7e0' }],
        [
          'w132705704',
          'R',
          {
            ...coat(cream),
            garden: 'hedge',
            drive: 'none',
            loft: ['box'],
            paint: '#3a4d63',
            add: [room(0.2, 6.6, 8.3, 11.3, [2.4, 3.3])],
          },
        ],
      ],
    },
    // 24 and 26, dark brick with roughcast panels. The windows of 26 were still brown timber in 2023.
    {
      type: 'gabletSemi',
      ...gablets,
      wall: 'brick:#6b4c41',
      upper: 'brick:#6b4c41',
      sides: 'brick:#6b4c41',
      edge: 0,
      eaves: 5.6,
      ridge: 8.3,
      depth: 8.5,
      footway: 7.5,
      cover: 'plain:#51433b',
      crest: '#5b463c',
      bay: { apron: 'dash:#a89c84', base: 'dash:#a89c84', gable: 'render:#e9e5d8' },
      homes: [
        ['w430040779', 'L', { frame: '#7a583a', garden: 'fence', drive: 'front', paint: '#6b4428' }],
        [
          'w132705705',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            paint: '#efeee8',
            add: [room(0.4, 6.2, 8.5, 11.3, [2.4, 3.4])],
            walls: { right: { lower: [[0.36, 0.7, 1]], upper: [[0.6, 0.6, 1]] } },
          },
        ],
      ],
    },
    // 30 and 32, white with one hood across bays and doors. 32 stands on the corner of Greville Road.
    {
      type: 'paleSemi',
      ...early,
      edge: 0,
      eaves: 5.6,
      ridge: 8.2,
      depth: 8.6,
      footway: 7.5,
      stackWall: 'brick:#8f5140',
      stackBand: 'brick:#7e4636',
      hood: 'slate:#5c5a59',
      roof: ['hip', 'gable'],
      homes: [
        [
          'w430040812',
          'L',
          {
            ...coat(white),
            garden: 'hedge',
            drive: 'none',
            paint: '#2f3b46',
            add: [room(0, 3, 8.6, 11.2, [5.2, 6.4, 'hip']), room(3, 7.6, 8.6, 10.6, [2.3, 3])],
            walls: { left: { lower: [[0.7, 0.6, 1]], upper: [[0.35, 0.6, 1]] } },
          },
        ],
        [
          'w132705706',
          'R',
          {
            ...coat(white),
            garden: 'hedge',
            drive: 'side',
            loft: ['box'],
            paint: '#e8e6df',
            add: [room(0, 5.2, 8.6, 10.8, [2.3, 3.1])],
          },
        ],
      ],
    },
    // 42 and 44, south of Greville Road.
    {
      type: 'gabletSemi',
      ...gablets,
      road: 'w1113730550',
      edge: 0,
      eaves: 5.6,
      ridge: 8.1,
      depth: 8.2,
      footway: 5.7,
      cover: 'plain:#6b4d40',
      crest: '#6d4a3d',
      homes: [
        ['w430040879', 'L', { garden: 'open', drive: 'full', paint: '#3a2f2b' }],
        [
          'w170463207',
          'R',
          {
            garden: 'hedge',
            drive: 'side',
            paint: '#e9e7e0',
            add: [room(3.6, 6.2, 8.2, 15, [2.4, 3.4, 'gable'])],
            walls: { right: { lower: [[0.32, 0.9, 1]], upper: [[0.62, 0.55, 1]] } },
          },
        ],
      ],
    },
    // 46 and 48. A wing of two floors behind 46.
    {
      type: 'gabletSemi',
      ...gablets,
      road: 'w1113730550',
      edge: 0,
      eaves: 5.6,
      ridge: 8.1,
      depth: 8.3,
      footway: 5.7,
      cover: 'plain:#5c4940',
      crest: '#66493d',
      homes: [
        [
          'w430040898',
          'L',
          {
            garden: 'open',
            drive: 'full',
            paint: '#2b2a29',
            add: [room(0.5, 2.7, 9.5, 17, [2.2, 2.7, 'gable'])],
          },
        ],
        [
          'w170463199',
          'R',
          {
            garden: 'picket',
            drive: 'front',
            paint: '#e9e7e0',
            add: [room(2.3, 6.4, 8.3, 13, [5.2, 6.7, 'hip'])],
          },
        ],
      ],
    },
    // 50 and 52, brick below and roughcast above under orange tiles. 50 is broader, with a box behind.
    {
      type: 'gabletSemi',
      ...gablets,
      road: 'w1113730550',
      eaves: 5.6,
      ridge: 8.3,
      depth: 8.3,
      footway: 5.7,
      upper: tan,
      sides: tan,
      cover: orange,
      crest: '#8f4f39',
      roof: ['hip', 'gable'],
      homes: [
        [
          'w430553404',
          'L',
          {
            edge: 0,
            garden: 'wall',
            drive: 'side',
            paint: '#5d2b26',
            add: [room(0, 5.2, 8.3, 11.6, [2.4, 3.3])],
          },
        ],
        [
          'w170463202',
          'R',
          {
            edge: 2,
            rear: [5.4, 6.8, 'gable'],
            loft: ['box'],
            garden: 'hedge',
            drive: 'front',
            paint: '#e6e3da',
          },
        ],
      ],
    },
    // 54 and 56, white, with boxes in the rear slope and gables at both ends.
    {
      type: 'paleSemi',
      ...early,
      road: 'w1113730550',
      edge: 0,
      eaves: 5.7,
      ridge: 8.6,
      depth: 7.8,
      footway: 5.7,
      roof: 'gable',
      loft: ['box'],
      porch: 'canopy',
      hood: '#d9d6cc',
      homes: [
        ['w430040933', 'L', { ...coat(white), garden: 'wall', drive: 'side', paint: '#34495b' }],
        ['w170463193', 'R', { ...coat(white), garden: 'hedge', drive: 'none', paint: '#e9e7e0' }],
      ],
    },
    // 58 and 60, roughcast.
    {
      type: 'paleSemi',
      ...early,
      road: 'w1113730550',
      edge: 0,
      eaves: 5.4,
      ridge: 8.1,
      depth: 8.5,
      footway: 5.7,
      cover: pantiles,
      stackWall: 'brick:#935341',
      stackBand: 'brick:#7e4636',
      porch: 'hood',
      bay: { shape: 'square', top: 'hood' },
      homes: [
        ['w430040950', 'L', { ...coat(tan), garden: 'fence', drive: 'side', paint: '#e9e7e0' }],
        ['w170463187', 'R', { ...coat(tan), garden: 'hedge', drive: 'side', paint: '#6a2d28' }],
      ],
    },
    // 62 and 64. The middle comes forward by 2.5 m under one broad hip. The doors stand in the ends
    // beside it below tiled porches. The mapped steps differ by half a metre. Both follow the shorter.
    {
      type: 'wingPair',
      road: 'w1113730550',
      edge: 2,
      eaves: 5.5,
      ridge: 7.6,
      depth: 6.2,
      side: false,
      rear: false,
      yard: boards,
      footway: 5.7,
      cover: pantiles,
      crest: '#8f4f39',
      gutter: black,
      quoins: false,
      stackWall: 'brick:#935341',
      stackBand: 'brick:#7e4636',
      pots: 4,
      wall: tan,
      upper: tan,
      sides: tan,
      glazing: 'top',
      porch: 'lean',
      porchSize: [2.4, 1.5],
      porchFoot: 'both',
      porchBase: tan,
      door: 1.35,
      upperWindows: [[0.18, 0.8, 2]],
      homes: [
        [
          'w170463205',
          'L',
          {
            stretch: [2.75, 0, -2.5, 0],
            main: [0, 7.05],
            stack: 'both',
            garden: 'fence',
            drive: 'none',
            paint: '#efeee9',
            add: [forward([2.75, 7.05], [2.75, 11.55]), room(2, 7, 6.2, 11.4, 3)],
          },
        ],
        [
          'w430553419',
          'R',
          {
            stretch: [0, 2.9, -2.5, 0],
            main: [0, 7.4],
            stack: 'far',
            garden: 'fence',
            drive: 'none',
            paint: '#efeee9',
            add: [forward([0, 4.5], [-4.3, 4.5]), room(0, 3.4, 6.2, 11.4, 3)],
          },
        ],
      ],
    },
    // 66 and 68, one deep roof with its ridge across the road. 68 was carried on by 3.5 m to the
    // south in 2019 and rendered white. Its door is in the new end wall towards Brackyn Road.
    {
      type: 'paleSemi',
      ...early,
      road: 'w1113730550',
      edge: 0,
      eaves: 5.6,
      ridge: 9.2,
      depth: 13.5,
      footway: 5.7,
      ridges: 'across',
      cover: pantiles,
      crest: '#8f4f39',
      gutter: black,
      stackWall: 'brick:#8a4c3b',
      stackBand: 'brick:#6f4032',
      stackHigh: 1.7,
      porch: 'hood',
      bay: { shape: 'square', top: 'hood', wide: 2.5, lights: 4 },
      homes: [
        [
          'w170463189',
          'L',
          {
            ...coat('render:#eceef0'),
            frame: '#4a5157',
            flatBacks: true,
            doorStyle: 'none',
            porch: 'none',
            bay: { at: 0.6 },
            upperWindows: [[0.6, 1.5, 3]],
            garden: 'fence',
            drive: 'none',
            add: [
              {
                at: [-3.5, 0, 0.02, 7.6],
                wing: {
                  eaves: 5.6,
                  ridge: 7.9,
                  roof: 'hip',
                  paint: '#4a5157',
                  walls: {
                    front: { lower: [[0.5, 1.45, 2]], upper: [[0.5, 1.45, 2]] },
                    left: { door: 0.8, lower: [[0.5, 0.45, 1]], upper: [[0.75, 0.9, 2]] },
                    rear: { upper: [[0.5, 1.2, 2]] },
                  },
                },
              },
              // The same roof carried on into the older one, up to the valley between them.
              {
                at: [0, 3, 0.05, 7.6],
                wing: {
                  eaves: 5.6,
                  ridge: 7.9,
                  roof: 'hip',
                  walls: { front: {}, left: {}, right: {}, rear: {} },
                },
              },
              room(-3.5, 0, 7.6, 11, 3),
            ],
          },
        ],
        [
          'w430553423',
          'R',
          {
            ...coat(tan),
            garden: 'fence',
            drive: 'none',
            upperWindows: [[0.5, 1.5, 3]],
            paint: '#5c3a2a',
          },
        ],
      ],
    },
    // 70 and 72, south of Brackyn Road. Each has a gable towards the road. 70 has grown by 4.6 m
    // to the north and to the back. The white panels along Brackyn Road are in
    // places/plans/brackynGreen.ts, like the pales beside 68.
    {
      type: 'paleSemi',
      ...early,
      road: 'w23911337',
      edge: 0,
      depth: 13,
      ridges: 'each',
      roof: 'gable',
      cover: 'plain:#6f6259',
      crest: '#6f6259',
      gutter: '#e4e3de',
      frame: '#2f3134',
      glazing: 'plain',
      stack: 'none',
      homes: [
        [
          'w170461000',
          'L',
          {
            ...coat(white),
            eaves: 5.7,
            ridge: 7.7,
            porch: 'hood',
            bay: { shape: 'canted', storeys: 2, wide: 2.6, out: 0.6, top: 'flat', apron: 'render:#eceae4' },
            upperWindows: [[0.16, 0.6, 1]],
            garden: 'fence',
            drive: 'none',
            paint: '#2f3134',
          },
        ],
        [
          'w430553431',
          'R',
          {
            ...coat('render:#eceeed'),
            stretch: [0, 4.6],
            eaves: 6,
            ridge: 8.8,
            hood: 'slate:#5d6365',
            bay: { shape: 'square', wide: 3.4, at: 0.62, lights: 4 },
            upperWindows: [
              [0.2, 1.5, 2],
              [0.68, 2, 3],
            ],
            garden: 'wall',
            gardenWall: 'render:#ecebe6',
            drive: 'none',
            paint: '#2f3134',
            walls: {
              right: {
                lower: [
                  [0.2, 1.5, 2],
                  [0.62, 0.6, 1],
                  [0.8, 1.6, 2],
                ],
                upper: [
                  [0.25, 1.4, 2],
                  [0.75, 1.4, 2],
                ],
              },
            },
            add: [room(0.3, 5.2, 13, 17.6, [5.4, 7.4, 'gable']), room(5.2, 9.4, 13, 15.8, 2.8)],
          },
        ],
      ],
    },
    // 74 and 76, two homes in one outline. The north end stands back.
    {
      type: 'lowSemi',
      road: 'w23911337',
      edge: 0,
      eaves: 5.6,
      ridge: 7.6,
      depth: 8.5,
      footway: 5.8,
      roof: 'hip',
      wall: 'brick:#85604f',
      sides: 'brick:#85604f',
      cover: 'plain:#6d5247',
      stack: 'far',
      stackWall: 'brick:#8c5644',
      side: [5.3, 6.4, 'hip'],
      yard: boards,
      homes: [
        [
          'w170461002',
          'LR',
          { each: { 0: { garden: 'open', drive: 'full' }, 1: { garden: 'wall', drive: 'front' } } },
        ],
      ],
    },
    // 78. The south part stands back 3.3 m. Two arms run to the back with a lower room between them.
    {
      type: 'detached',
      road: 'w23911337',
      edge: 2,
      eaves: 5.4,
      ridge: 7.4,
      depth: 6.6,
      footway: 5.8,
      wall: 'brick:#8b604d',
      sides: 'brick:#8b604d',
      cover: 'plain:#7a5546',
      side: false,
      rear: false,
      yard: boards,
      stack: 'far',
      homes: [
        [
          'w170461004',
          'C',
          {
            flatBacks: true,
            bay: false,
            lower: [
              [0.2, 1.7, 3],
              [0.8, 1.7, 3],
            ],
            upperWindows: [
              [0.2, 1.5, 2],
              [0.5, 0.7, 1],
              [0.8, 1.5, 2],
            ],
            garden: 'hedge',
            drive: 'side',
            add: [
              room(-3.84, 0, 3.3, 11.95, [5.3, 6.8, 'cross']),
              room(0, 4.8, 6.6, 11, 4.8),
              room(4.8, 8.13, 6.6, 11.1, [5.3, 6.5, 'hip']),
            ],
          },
        ],
      ],
    },
    // 80 as it was rebuilt in 2021: steep red tiles, a gable to the north, a forward part with a
    // boarded gable at the south end and a box dormer.
    {
      type: 'detached',
      road: 'w23911337',
      edge: [0, 2],
      eaves: 5.3,
      ridge: 8.7,
      depth: 6.6,
      footway: 5.8,
      roof: 'gable',
      wall: 'brick:#8f5846',
      upper: 'render:#d9d2c0',
      sides: 'render:#d9d2c0',
      split: 2.7,
      cover: 'plain:#85503f',
      crest: '#7d4a3b',
      stack: 'none',
      bay: false,
      front: {
        eaves: 5.3,
        ridge: 7.7,
        roof: 'gable',
        walls: {
          front: { lower: [[0.5, 2, 3]], upper: [[0.5, 2.1, 4]] },
          left: {},
          right: {},
        },
      },
      porch: 'lean',
      hood: 'plain:#8f5a48',
      door: 4,
      yard: boards,
      dormers: [[0.27, 1.7, 2]],
      lower: [[0.16, 1, 2]],
      upperWindows: [[0.27, 1.1, 2]],
      homes: [
        [
          'w170461012',
          'R',
          {
            garden: 'rail',
            gardenWall: 'brick:#a5533c',
            piers: 'cap',
            drive: 'front',
            paint: '#c08a4a',
          },
        ],
      ],
    },
    // 82 and 86, two homes in one outline. Small timbered gables, lean hoods, a buff north gable.
    {
      type: 'gabletSemi',
      ...quoined,
      quoins: false,
      road: 'w23911337',
      edge: 2,
      eaves: 5.6,
      ridge: 8.2,
      depth: 7.4,
      roof: ['hip', 'gable'],
      wall: tan,
      upper: tan,
      sides: 'gault:#b8a06c',
      rear: [5.3, 7.4, 'hip'],
      porch: 'lean',
      hood: 'plain:#7d5d4a',
      stack: 'none',
      stackWall: 'gault:#ab9566',
      bay: { shape: 'square', storeys: 1, wide: 2.4, out: 0.5, top: 'flat', lights: 4 },
      gables: [{ wide: 2.6, at: 0.7, out: 0.3, top: 7.1, wall: 'render:#e8e2cf', timber: '#5a4434' }],
      upperWindows: [
        [0.2, 0.7, 1],
        [0.7, 1.5, 3],
      ],
      homes: [
        [
          'w170461014',
          'LR',
          {
            each: {
              0: { frame: '#6b4c36', garden: 'wall', drive: 'front' },
              1: { stack: 'door', loft: ['lights'], garden: 'hedge', drive: 'side' },
            },
          },
        ],
      ],
    },
    // 88 and 90. A flat canopy over door and window. Low rooms across the back.
    {
      type: 'quoinedSemi',
      ...quoined,
      road: 'w23911337',
      edge: 0,
      eaves: 5.5,
      ridge: 8.2,
      depth: 8.3,
      porch: 'canopy',
      bay: { shape: 'square', storeys: 1, wide: 2.4, out: 0.5, top: 'flat', lights: 4 },
      upperWindows: [
        [0.2, 0.75, 1],
        [0.68, 1.5, 3],
      ],
      homes: [
        [
          'w430041013',
          'L',
          { garden: 'open', drive: 'full', paint: '#6e2c27', add: [room(1, 6.5, 8.3, 12.2, 3)] },
        ],
        [
          'w170461010',
          'R',
          {
            sides: white,
            garden: 'hedge',
            drive: 'front',
            paint: '#e6e3da',
            add: [room(0, 6.2, 8.3, 11.8, [2.5, 3.4])],
          },
        ],
      ],
    },
    // 92 and 94, two homes in one outline. Hipped wings come forward at both ends, the doors
    // stand between them.
    {
      type: 'wingPair',
      ...quoined,
      road: 'w23911337',
      edge: [2, 6],
      eaves: 5.8,
      ridge: 8.7,
      depth: 7,
      roof: 'hip',
      stack: 'door',
      rear: [5.4, 7.8, 'gable'],
      porch: 'hood',
      front: {
        eaves: 5.8,
        ridge: 7.7,
        roof: 'hip',
        walls: { front: { lower: [[0.5, 2.3, 4]], upper: [[0.5, 1.5, 4]] }, left: {}, right: {} },
      },
      door: 0.6,
      upperWindows: [[0.1, 0.6, 1]],
      homes: [
        [
          'w170461011',
          'RL',
          {
            at: [6.2],
            each: {
              0: { garden: 'open', drive: 'none', fences: [['hedge', [0.4, -7.3], [4.4, -7.3], 1.7]] },
              1: { garden: 'open', drive: 'none', fences: [['hedge', [1.8, -7.3], [6.3, -7.3], 1.8]] },
            },
          },
        ],
      ],
    },
    // 96 and 98, narrow and deep under one roof with its ridge across the road.
    {
      type: 'quoinedSemi',
      ...quoined,
      road: 'w23911337',
      edge: 0,
      eaves: 5.7,
      ridge: 9,
      depth: 13.8,
      ridges: 'across',
      roof: 'hip',
      rear: [2.4, 3.1],
      porch: 'canopy',
      bay: { shape: 'square', storeys: 1, wide: 2.3, out: 0.5, top: 'hip', lights: 4 },
      upperWindows: [
        [0.2, 0.6, 1],
        [0.68, 1.4, 3],
      ],
      homes: [
        ['w430041014', 'L', { garden: 'hedge', drive: 'none', paint: '#33485c' }],
        ['w170461008', 'R', { garden: 'hedge', drive: 'front', paint: '#e6e3da' }],
      ],
    },
  ],
} satisfies StreetStudy
