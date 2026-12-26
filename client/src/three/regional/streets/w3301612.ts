import type { HomeChange, HomeOptions, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coleridge Road south of the crossroads with Davy Road and Radegund Road, both sides, 100 to
// 138 and 115 to 201, with 1, 2 and 4a Fanshawe Road round the corners. Numbers are for
// orientation only. 169, 187 and the houses from 203 on have models of their own. The road
// north of the crossroads is in w23911338.ts and w1113730550.ts.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves, ridges,
// hips and gables, the wings and low rooms behind the houses. The surveyed roofs lie 1 to 3 m
// beside the mapped outlines. The houses keep their mapped places.
//
// Seen in photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 7038082 (7 December 2021) and 6947810 (30 August 2021): 115 while its north-west corner was
//   built, its scalloped wall, 117 with a stack at each gable
// - 4857812 (10 March 2016): 119 to 129, bays, hoods, tiles and stacks
// - 3375968 (18 March 2013): 131 and 133 with the tile-hung dormer, 135 and 137
// - 5922236 (28 September 2018) and 4189146 (2 October 2014): the south gable of 141, 143 and 145
// - 7921121 (11 November 2024): 147 to 153
// - 7645916 (7 November 2023) and 8207504 (6 December 2025): 159 to 163
// - 8373210 (28 July 2026) and 8056257 (25 May 2025): 165 and 167 with their garages
// - 6398704 (25 February 2020): 171 and its hedge
// - 4142907 (29 August 2014) and 8246061 (2 February 2026): 173 to 183
// - 5681250 (16 February 2018): 185. 7472553 (3 May 2023): 191 and 193
// - 6958399 (10 September 2021) and 7341763 (15 November 2022): 195 to 201
// - 4761960 (10 December 2015): 102 to 110. 8333910 (4 June 2026): 2 Fanshawe Road
// - 7184814 and 7182048 (May 2022), 7782786 (26 May 2024), 5954367 (26 October 2018), 8113359
//   (3 August 2025) and 7964199 (26 January 2025): 114 to 138
// N Chadwick, CC BY-SA 2.0, 6725551 (29 November 2019): 171 from the north.
//
// Estimated: 100 and 4a Fanshawe Road, which no photograph shows, the ground floors behind
// hedges, 155 and 157, 189, how 115 was finished, most door colours, what stands in the back
// gardens, which garden has a hedge, a wall or a car, and the places of lamps, poles and cars to a
// few metres. 116 lay under scaffolding in 2022. It is drawn with the hipped roof it had before.

type Piece = NonNullable<HomeOptions['add']>[number]
/** Room behind or beside the house: left, right, front and back, then the wing. */
const room = (left: number, right: number, front: number, back: number, wing: Wing): Piece => ({
  at: [left, right, front, back],
  wing,
})
/** Boards between the back gardens. The kit ends them where a mapped path crosses. */
const boards = { deep: 17, kind: 'fence', high: 1.6, gate: 'none' } as const
const coat = (wall: NonNullable<HomeOptions['wall']>): HomeChange => ({ wall, upper: wall, sides: wall })
/** Flat garage beside a house, its door in line with the road. */
const garage = (left: number, right: number, front: number, back: number, paint: `#${string}`): Piece =>
  room(left, right, front, back, { eaves: 2.5, garage: true, paint })

const white = 'render:#e9e7df'
const cream = 'render:#e6dfc4'
const ochre = 'dash:#b8a27c'
const redWall = 'brick:#8f5444'
const gaultWall = 'gault:#b7a57c'
const redBrick = 'brick:#8a5a48'

/** The road between the crossroads and Fanshawe Road is another way of the same name. */
const north: HomeChange = { road: 'w23911337', footway: 5.8, yard: boards }

/** Council pairs of about 1950: render, brown pantiles, one stack, a flat hood on two slim posts. */
const council: HomeChange = {
  eaves: 5.35,
  ridge: 7.65,
  depth: 8.5,
  roof: 'hip',
  cover: 'pantile:#594a40',
  crest: '#66564a',
  stack: 'far',
  stackWall: 'render:#a29b8d',
  stackBand: 'render:#8b8579',
  pots: 2,
  porch: 'hood',
  porchFoot: 'posts',
  porchSize: [1.7, 0.95],
  hood: '#d8d6cd',
  gutter: '#3b3937',
  sill: '#c9c4b6',
  lower: [[0.68, 1.75, 3]],
  upperWindows: [
    [0.22, 0.95, 2],
    [0.7, 1.2, 2],
  ],
  yard: boards,
}

/** Brick pairs turned round both corners of Fanshawe Road. */
const corner: HomeChange = {
  eaves: 5.7,
  ridge: 7.7,
  roof: 'gable',
  wall: 'brick:#8c5b48',
  sides: 'brick:#8c5b48',
  cover: 'concrete:#6b594b',
  crest: '#6b594b',
  stackWall: 'brick:#7d5243',
  pots: 2,
  porch: 'hood',
  hood: '#4a413a',
  gutter: '#e0ded6',
}

/** Pale brick pairs after the war: brown tiles, red-brown sills, a canopy on slim posts. */
const gaultPair: HomeChange = {
  wall: 'gault:#ad9c7c',
  sides: 'gault:#ad9c7c',
  cover: 'concrete:#5a4b43',
  crest: '#66564c',
  sill: '#7c4236',
  roof: 'gable',
  stackWall: 'gault:#a39271',
  porch: 'hood',
  porchFoot: 'posts',
  porchSize: [2.3, 1],
  hood: '#544a42',
  porchPaint: '#d9d2bd',
  gutter: '#d8cdb4',
  door: 2.7,
  lower: [
    [0.12, 0.7, 1],
    [0.74, 1.8, 3],
  ],
  upperWindows: [
    [0.12, 0.95, 2],
    [0.36, 0.95, 2],
    [0.76, 1.6, 3],
  ],
  garden: 'wall',
  gardenWall: gaultWall,
  yard: boards,
}

/** Pairs at the south end: pale brick sides with red corners, rendered fronts, tall white bays. */
const southPair: HomeChange = {
  eaves: 5.65,
  ridge: 7.9,
  depth: 8,
  roof: 'hip',
  wall: 'render:#e6e0d0',
  upper: 'render:#e6e0d0',
  sides: 'gault:#b8a67f',
  quoins: 'brick:#985c4a',
  cover: 'plain:#6b5145',
  crest: '#7d5a4a',
  stack: 'far',
  stackWall: 'gault:#b3a276',
  stackBand: 'brick:#a8573f',
  pots: 6,
  gutter: '#e4e2da',
  porch: 'recess',
  stepColour: '#8e4a38',
  bay: {
    shape: 'canted',
    storeys: 2,
    wide: 2.8,
    out: 0.6,
    top: 'roof',
    lights: 3,
    apron: 'render:#e9e6db',
    base: 'render:#e4dfd0',
  },
  upperWindows: [[0.17, 0.8, 1]],
  yard: boards,
}

export default {
  // Wide red-brown tarmac behind pale kerbs on both sides.
  footway: 2.6,
  tarmac: true,
  // The way runs north, so side 1 is east.
  posts: [
    [1, 1, 63, 'lamp'],
    [1, 1, 99.5, 'pole'],
    [2, -1, 16.5, 'lamp'],
    [2, 1, 44, 'pole'],
    [3, -1, 27, 'lamp'],
  ],
  parking: [
    [1, 82, 1.9, 4],
    [1, 131, 1.9, 1],
    [2, 23, -1.9, 0],
    [2, 38, 1.9, 5],
    [2, 60.5, -1.9, 2],
  ],
  homes: [
    // East side, from the crossroads to the south.
    // 115. The open corner towards the crossroads was built up in 2021.
    {
      type: 'detached',
      ...north,
      edge: [2, 4],
      fill: true,
      eaves: 5.7,
      ridge: 7.6,
      roof: 'hip',
      ...coat('render:#e6ddc6'),
      cover: 'pantile:#a9613f',
      crest: '#a5573a',
      stack: 'middle',
      stackWall: 'brick:#74503f',
      stackBand: 'brick:#8d5a45',
      pots: 6,
      porch: 'hood',
      frame: '#8b9093',
      sill: '#4c4a48',
      gutter: '#33302e',
      bay: { shape: 'square', storeys: 1, wide: 2.3, out: 0.5, top: 'flat', lights: 3, at: 0.8 },
      lower: [[0.18, 1.1, 2]],
      upperWindows: [
        [0.2, 1.5, 3],
        [0.8, 1.5, 3],
      ],
      homes: [
        [
          'w170461020',
          'C',
          {
            flatBacks: true,
            garden: 'wall',
            gardenWall: 'brick:#80503c',
            flank: 'wall',
            piers: 'cap',
            drive: 'none',
            paint: '#8b9093',
            walls: {
              left: {
                lower: [[0.3, 1.1, 2]],
                upper: [[0.34, 1.1, 2]],
              },
            },
          },
        ],
      ],
    },
    // 117. Pale brick under slates with a stack at each gable.
    {
      type: 'flatFront',
      ...north,
      edge: 4,
      eaves: 5.7,
      ridge: 7.4,
      depth: 5.1,
      rear: [5.3, 6.5, 'hip'],
      roof: 'gable',
      wall: 'gault:#aa9b76',
      sides: 'gault:#aa9b76',
      cover: 'slate:#62666c',
      stack: 'both',
      stackWall: 'gault:#a9976b',
      pots: 4,
      sill: '#7a4034',
      lintel: 'gault:#aa9b76',
      glazing: 'plain',
      lower: [
        [0.2, 1.7, 3],
        [0.8, 1.7, 3],
      ],
      upperWindows: [
        [0.2, 1.25, 2],
        [0.5, 0.6, 1],
        [0.8, 1.25, 2],
      ],
      homes: [
        [
          'w170461001',
          'C',
          { porch: 'hood', garden: 'hedge', drive: 'front', gardenWall: redWall, paint: '#33485c' },
        ],
      ],
    },
    // 119 and 121. Low white bays under small tiled roofs.
    {
      type: 'quoinedSemi',
      ...north,
      edge: 2,
      eaves: 5.65,
      ridge: 8.45,
      depth: 8.6,
      roof: ['gable', 'hip'],
      wall: 'gault:#b5a37c',
      cover: 'plain:#9b5c42',
      crest: '#8f4f3a',
      stackWall: 'brick:#96573f',
      stackBand: 'brick:#7e4636',
      pots: 5,
      bay: { shape: 'canted', storeys: 1, wide: 2.3, out: 0.6, top: 'hip', lights: 3 },
      upperWindows: [
        [0.2, 0.8, 1],
        [0.69, 1.4, 3],
      ],
      homes: [
        [
          'w170450270',
          'L',
          {
            ...coat('render:#e2d8bd'),
            loft: ['light'],
            garden: 'hedge',
            drive: 'none',
            paint: '#2f4558',
          },
        ],
        [
          'w430040639',
          'R',
          {
            garden: 'wall',
            gardenWall: redWall,
            drive: 'front',
            paint: '#7c3027',
            add: [room(0, 5.8, 8.6, 10.6, 2.7)],
          },
        ],
      ],
    },
    // 123 and 125. Tall white bays under dark tiles, a loft behind the south gable.
    {
      type: 'tallBaySemi',
      ...north,
      edge: 2,
      eaves: 5.6,
      ridge: 8.1,
      depth: 7.6,
      roof: ['hip', 'gable'],
      wall: 'gault:#b2a17c',
      sides: 'gault:#b2a17c',
      cover: 'plain:#4c4b4d',
      crest: '#5a5657',
      stackWall: 'brick:#b06447',
      stackBand: 'brick:#8d4e39',
      pots: 5,
      bay: { top: 'flat', wide: 2.5, apron: 'render:#e9e6db', base: 'render:#e4e0d3' },
      homes: [
        [
          'w170450284',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#5a2226',
            add: [room(0.2, 3.2, 7.6, 9.6, [5.1, 6.4, 'hip']), room(0.2, 5.6, 9.6, 14.5, 2.9)],
          },
        ],
        [
          'w430040641',
          'R',
          {
            garden: 'wall',
            gardenWall: redWall,
            drive: 'front',
            loft: ['box'],
            paint: '#e9e7e0',
            add: [room(0.1, 3.6, 7.6, 13, 2.8)],
          },
        ],
      ],
    },
    // 127 and 129, two homes in one outline with a wing of two floors behind each end.
    {
      type: 'quoinedSemi',
      ...north,
      edge: 6,
      eaves: 5.7,
      ridge: 8.1,
      depth: 8.5,
      roof: 'hip',
      rear: [5.2, 6.8, 'hip'],
      ...coat('render:#e8e5db'),
      quoins: 'brick:#96543f',
      cover: 'plain:#a35c3e',
      crest: '#8f4f3a',
      stackWall: 'brick:#8a5140',
      pots: 6,
      gutter: '#e4e2da',
      bay: { shape: 'canted', storeys: 1, wide: 2.3, out: 0.6, top: 'hip', lights: 3 },
      upperWindows: [
        [0.2, 0.8, 1],
        [0.69, 1.4, 3],
      ],
      homes: [
        [
          'w170450275',
          'LR',
          {
            flatBacks: true,
            each: {
              0: {
                roofLights: [0.35, 0.75],
                loft: ['lights'],
                garden: 'hedge',
                drive: 'front',
                paint: '#e6e4dc',
              },
              1: { roofLights: [0.35], loft: ['light'], garden: 'privet', drive: 'none', paint: '#6d2f2a' },
            },
          },
        ],
      ],
    },
    // 131 and 133, two homes in one outline: tile-hung bays and, in 2013, a tile-hung dormer in the
    // south slope.
    {
      type: 'tiledSemi',
      ...north,
      edge: 4,
      fill: true,
      eaves: 5.6,
      ridge: 8.4,
      depth: 8.9,
      roof: 'hip',
      wall: 'gault:#b4a37d',
      sides: 'gault:#b4a37d',
      cover: 'plain:#7a5240',
      crest: '#8d5240',
      stackWall: 'brick:#8a5140',
      pots: 6,
      gutter: '#e4e2da',
      bay: { top: 'flat', wide: 2.7, apron: 'tile:#9a4f3a', base: 'render:#e6e1d2' },
      homes: [
        [
          'w170450285',
          'LR',
          {
            each: {
              0: { garden: 'hedge', drive: 'front', loft: ['light'], paint: '#33485c' },
              1: { garden: 'fence', drive: 'none', paint: '#7a3d24', add: [room(1, 6, 8.9, 12.5, 2.8)] },
            },
          },
        ],
      ],
    },
    // 135 and 137. One flat canopy along the whole front.
    {
      type: 'postWarSemi',
      ...north,
      edge: 2,
      eaves: 5.8,
      ridge: 8.8,
      depth: 8.6,
      roof: 'gable',
      ...coat('render:#d6d2c4'),
      cover: 'concrete:#51433b',
      crest: '#5d4d43',
      stackWall: 'brick:#7d5143',
      hood: '#dcdad2',
      gutter: '#3a3735',
      lower: [[0.68, 1.9, 3]],
      upperWindows: [
        [0.22, 0.95, 2],
        [0.7, 1.5, 3],
      ],
      homes: [
        [
          'w170450272',
          'L',
          {
            garden: 'fence',
            drive: 'front',
            paint: '#e6e4dc',
            add: [room(0.1, 5.8, 8.6, 11, 2.7)],
          },
        ],
        [
          'w430040648',
          'R',
          {
            garden: 'wall',
            gardenWall: redWall,
            drive: 'none',
            paint: '#2f4a3b',
            add: [room(0, 5.7, 8.6, 10.4, 2.7)],
          },
        ],
      ],
    },
    // 139 and 141. The south end is a tall white gable with a small window high up.
    {
      type: 'paleSemi',
      ...north,
      edge: 2,
      eaves: 5.6,
      ridge: 8.2,
      depth: 8.8,
      roof: ['hip', 'gable'],
      ...coat('render:#e5dcc3'),
      cover: 'plain:#5f4a40',
      crest: '#6d5044',
      stackWall: 'brick:#a35a40',
      gutter: '#3a3735',
      homes: [
        [
          'w170450274',
          'L',
          {
            garden: 'hedge',
            drive: 'front',
            paint: '#33485c',
            add: [room(0, 2.8, 8.8, 13, 2.6)],
          },
        ],
        [
          'w430040657',
          'R',
          {
            sides: 'render:#ebe9e2',
            garden: 'hedge',
            drive: 'none',
            paint: '#e6e4dc',
            add: [room(0.1, 3.8, 8.8, 15, 2.6)],
            walls: { right: { lower: [], upper: [[0.36, 0.6, 1]], gable: [[0.55, 0.7, 1]] } },
          },
        ],
      ],
    },
    // 143 and 145. The main roof runs down over tall bays.
    {
      type: 'baySemi',
      ...north,
      edge: 2,
      eaves: 5.7,
      ridge: 8.1,
      depth: 8.7,
      roof: 'hip',
      cover: 'plain:#7c5444',
      crest: '#8f5340',
      quoins: 'brick:#96543f',
      stackWall: 'brick:#9a5a42',
      pots: 6,
      gutter: '#e4e2da',
      porch: 'recess',
      stepColour: '#8e4a38',
      bay: {
        top: 'roof',
        wide: 2.8,
        out: 0.6,
        lights: 4,
        apron: 'render:#e4ddc8',
        base: 'render:#e4ddc8',
      },
      upperWindows: [[0.17, 0.95, 1]],
      homes: [
        ['w170450271', 'L', { ...coat('render:#e6dfca'), garden: 'fence', drive: 'none', paint: '#3a4d63' }],
        [
          'w430040658',
          'R',
          {
            ...coat(ochre),
            bay: { apron: ochre, base: ochre },
            garden: 'open',
            drive: 'full',
            paving: 'gravel',
            paint: '#e6e4dc',
          },
        ],
      ],
    },
    // 147 and 149, a broad pair in one outline with the big red stack. A wing behind each end.
    {
      type: 'paleSemi',
      ...north,
      edge: 10,
      eaves: 5.8,
      ridge: 8,
      depth: 8.6,
      roof: 'hip',
      side: [5.4, 6.7, 'hip'],
      rear: [5.2, 6.8, 'hip'],
      ...coat(ochre),
      cover: 'plain:#9a5c42',
      crest: '#9a523a',
      stackWall: 'brick:#a65a3e',
      stackBand: 'brick:#8d4a35',
      pots: 8,
      gutter: '#e4e2da',
      bay: { shape: 'square', storeys: 1, wide: 2.6, out: 0.55, top: 'flat', lights: 4 },
      upperWindows: [
        [0.2, 0.8, 1],
        [0.46, 0.8, 1],
        [0.76, 1.6, 3],
      ],
      homes: [
        [
          'w170450281',
          'LR',
          {
            flatBacks: true,
            each: {
              0: { garden: 'hedge', drive: 'side', paint: '#e6e4dc' },
              1: { garden: 'fence', drive: 'front', paint: '#7c3027' },
            },
          },
        ],
      ],
    },
    // 151 and 153, pale grey with tall white casements. The ends stand a little back.
    {
      type: 'paleSemi',
      ...north,
      edge: 10,
      eaves: 5.8,
      ridge: 7.9,
      depth: 8.4,
      roof: 'hip',
      side: [5.6, 7, 'hip'],
      rear: [5.2, 6.7, 'hip'],
      ...coat('render:#d3d4d4'),
      cover: 'plain:#9c573a',
      crest: '#8f4f3a',
      stackWall: 'brick:#a2593f',
      pots: 6,
      gutter: '#e4e2da',
      bay: { shape: 'square', storeys: 1, wide: 2.3, out: 0.55, top: 'flat', lights: 4 },
      upperWindows: [
        [0.24, 0.62, 1],
        [0.7, 1.3, 2],
      ],
      tall: [1.35, 1.35],
      homes: [
        [
          'w170440503',
          'LR',
          {
            flatBacks: true,
            each: {
              0: { garden: 'fence', drive: 'none', paint: '#33363b' },
              1: { garden: 'fence', drive: 'front', paint: '#e6e4dc' },
            },
          },
        ],
      ],
    },
    // 155 and 157, the same build in ochre.
    {
      type: 'paleSemi',
      ...north,
      edge: 10,
      eaves: 5.8,
      ridge: 8.2,
      depth: 8.8,
      roof: 'hip',
      side: [5.6, 7, 'hip'],
      rear: [5.2, 6.7, 'hip'],
      ...coat(ochre),
      cover: 'plain:#9a5c42',
      crest: '#9a523a',
      stackWall: 'brick:#a65a3e',
      pots: 6,
      gutter: '#e4e2da',
      bay: { shape: 'square', storeys: 1, wide: 2.2, out: 0.55, top: 'flat', lights: 4 },
      upperWindows: [
        [0.24, 0.62, 1],
        [0.7, 1.3, 2],
      ],
      homes: [
        [
          'w170440499',
          'LR',
          {
            flatBacks: true,
            each: {
              0: { garden: 'hedge', drive: 'front', paint: '#e6e4dc' },
              // The garden runs on in front of the set-back end.
              1: {
                garden: 'hedge',
                drive: 'none',
                paint: '#4a3328',
                fences: [
                  ['hedge', [5.4, -9.5], [8.9, -9.5], 1.3],
                  ['hedge', [8.9, -9.5], [8.9, 1], 1.3],
                ],
              },
            },
          },
        ],
      ],
    },
    // 159 and 161. White, three upper windows each, a flat canopy over door and bay. A low room runs
    // far back behind 161.
    {
      type: 'paleSemi',
      ...north,
      edge: 8,
      eaves: 5.8,
      ridge: 7.9,
      depth: 8.6,
      roof: 'hip',
      side: [5.4, 6.8, 'hip'],
      rear: [5.2, 6.7, 'hip'],
      ...coat('render:#eceae3'),
      cover: 'plain:#9c583b',
      crest: '#8f4f3a',
      stackWall: 'brick:#a85c42',
      pots: 6,
      gutter: '#e4e2da',
      porch: 'canopy',
      hood: '#dedbd2',
      bay: { shape: 'square', storeys: 1, wide: 2.1, out: 0.45, top: 'flat', lights: 4 },
      upperWindows: [
        [0.16, 0.75, 1],
        [0.45, 0.75, 1],
        [0.78, 1.2, 2],
      ],
      tall: [1.35, 1.3],
      homes: [
        [
          'w170440501',
          'LR',
          {
            flatBacks: true,
            each: {
              0: { garden: 'hedge', drive: 'none', loft: ['light'], paint: '#e6e4dc' },
              1: {
                garden: 'hedge',
                drive: 'front',
                paint: '#a3242a',
                add: [room(4, 7.3, 13.3, 22, [2.6, 3.7, 'gable'])],
              },
            },
          },
        ],
      ],
    },
    // 163. Bright red brick, a tall square bay, four roof lights, the stack on the south gable.
    {
      type: 'tallBaySemi',
      ...north,
      edge: 2,
      eaves: 5.8,
      ridge: 8.5,
      depth: 8.5,
      roof: ['hip', 'gable'],
      quoins: false,
      wall: 'brick:#9c614a',
      sides: 'brick:#9c614a',
      cover: 'plain:#6e5a48',
      crest: '#7a6250',
      stack: 'far',
      stackWall: 'brick:#9c614a',
      stackBand: 'brick:#8d4a35',
      pots: 2,
      gutter: '#e9e7e0',
      porch: 'recess',
      stepColour: '#8e4a38',
      bay: {
        shape: 'square',
        storeys: 2,
        wide: 2.7,
        out: 0.6,
        top: 'flat',
        lights: 4,
        at: 0.64,
        apron: 'render:#eceae3',
        base: 'render:#eceae3',
      },
      upperWindows: [[0.17, 0.75, 1]],
      homes: [
        [
          'w170440497',
          'L',
          {
            loft: ['lights'],
            roofLights: [0.24, 0.42, 0.6, 0.78],
            garden: 'open',
            drive: 'full',
            paving: 'block',
            paint: '#5b3a2a',
            add: [garage(6.55, 9.05, 1.2, 7, '#e9e7e0')],
          },
        ],
      ],
    },
    // 165 and 167. Dark brick, white panels in tall bays under the main slope, a garage at each end.
    {
      type: 'baySemi',
      ...north,
      edge: 2,
      eaves: 5.5,
      ridge: 8.3,
      depth: 8.8,
      roof: 'hip',
      quoins: false,
      ...coat('brick:#7b4f40'),
      cover: 'plain:#66503f',
      crest: '#6f5846',
      stackWall: 'brick:#6f4638',
      stackBand: 'brick:#5f3c31',
      pots: 6,
      gutter: '#e9e7e0',
      porch: 'lean',
      hood: 'plain:#6a5040',
      bay: {
        shape: 'canted',
        storeys: 2,
        top: 'roof',
        wide: 2.8,
        out: 0.6,
        lights: 3,
        apron: 'render:#e9e7df',
        base: 'brick:#7b4f40',
      },
      upperWindows: [[0.17, 0.95, 2]],
      homes: [
        [
          'w430040694',
          'L',
          {
            garden: 'open',
            drive: 'full',
            paving: 'block',
            paint: '#e6e4dc',
            add: [garage(-2.2, 0, 1.6, 6.8, '#a9c3cf')],
          },
        ],
        [
          'w170440495',
          'R',
          {
            garden: 'wall',
            gardenWall: redWall,
            drive: 'none',
            paint: '#e9e7e0',
            add: [
              room(6.95, 9.9, 1.4, 6.8, {
                eaves: 2.5,
                ridge: 3.9,
                roof: 'hip',
                garage: true,
                paint: '#e5e2d6',
              }),
            ],
          },
        ],
      ],
    },
    // 171 on the north corner of Ashbury Close: brick below, white above, behind a high hedge.
    {
      type: 'detached',
      edge: 2,
      eaves: 5.65,
      ridge: 7.7,
      depth: 7.5,
      roof: 'hip',
      wall: redBrick,
      upper: white,
      sides: white,
      split: 2.75,
      cover: 'plain:#4d403a',
      crest: '#5a4a42',
      stack: 'none',
      gutter: '#2e2c2b',
      bay: false,
      porch: 'hood',
      lower: [
        [0.4, 1.7, 3],
        [0.8, 1.9, 3],
      ],
      upperWindows: [
        [0.14, 1.1, 2],
        [0.5, 1.1, 2],
        [0.84, 1.5, 3],
      ],
      yard: boards,
      homes: [
        [
          'w170440493',
          'L',
          {
            garden: 'hedge',
            leaves: '#7f8a38',
            flank: 'hedge',
            drive: 'front',
            paint: '#5b3a2a',
            loft: ['light'],
            add: [garage(-2.9, 0, 1, 7, '#e5e2d6'), room(0, 7.5, 7.5, 11.5, 2.8)],
            walls: { right: { lower: [[0.3, 0.9, 1]], upper: [[0.5, 1.1, 2]] } },
          },
        ],
      ],
    },
    // 173 and 175.
    {
      type: 'postWarSemi',
      ...gaultPair,
      edge: 2,
      eaves: 5.45,
      ridge: 7.8,
      depth: 8.2,
      homes: [
        ['w170441322', 'L', { drive: 'none', garden: 'hedge', flank: 'hedge', paint: '#33485c' }],
        ['w430040704', 'R', { drive: 'front', loft: ['lights'], paint: '#6d2f2a' }],
      ],
    },
    // 177 and 179. The tiles of 177 are dark red.
    {
      type: 'postWarSemi',
      ...gaultPair,
      edge: 2,
      eaves: 5.5,
      ridge: 7.55,
      depth: 7.2,
      homes: [
        ['w170441317', 'L', { cover: 'concrete:#713f38', crest: '#713f38', drive: 'front', paint: '#b08a4a' }],
        [
          'w430040705',
          'R',
          {
            drive: 'none',
            loft: ['lights'],
            roofLights: [0.14, 0.32, 0.58, 0.78],
            paint: '#e6e4dc',
            add: [room(6, 9, 7.2, 10.4, [5, 6.2, 'hip'])],
          },
        ],
      ],
    },
    // 181 and 183.
    {
      type: 'postWarSemi',
      ...gaultPair,
      edge: 2,
      eaves: 5.5,
      ridge: 7.75,
      depth: 8.2,
      door: 1.9,
      porchSize: [2, 1],
      lower: [[0.72, 1.7, 3]],
      upperWindows: [
        [0.14, 0.85, 1],
        [0.42, 0.85, 1],
        [0.78, 1.4, 3],
      ],
      homes: [
        [
          'w170441315',
          'L',
          { drive: 'front', loft: ['lights'], roofLights: [0.2, 0.42, 0.7], paint: '#e6e4dc' },
        ],
        [
          'w430040712',
          'R',
          {
            drive: 'front',
            loft: ['lights'],
            roofLights: [0.16, 0.36, 0.56, 0.76],
            paint: '#2f4a3b',
            garden: 'privet',
          },
        ],
      ],
    },
    // 185 on the north corner of Lichfield Road, with a tiled lean-to along its front.
    {
      type: 'postWarSemi',
      edge: 6,
      fill: true,
      eaves: 5.3,
      ridge: 7.5,
      depth: 8,
      roof: 'gable',
      rear: 2.6,
      ...coat('brick:#9c6049'),
      cover: 'concrete:#6f5545',
      crest: '#6f5545',
      frame: '#5a3a2a',
      sill: '#8d5240',
      gutter: '#4a3a30',
      stack: 'left',
      stackWall: 'brick:#a0583e',
      porch: 'lean',
      porchSize: [4, 1],
      hood: 'concrete:#6f5545',
      door: 4.6,
      lower: [
        [0.18, 1.8, 3],
        [0.8, 1.8, 3],
      ],
      upperWindows: [
        [0.18, 1.3, 2],
        [0.5, 0.8, 1],
        [0.82, 1.3, 2],
      ],
      yard: boards,
      homes: [
        [
          'w170441314',
          'L',
          {
            garden: 'fence',
            flank: 'fence',
            drive: 'none',
            paint: '#5a3a2a',
            walls: { right: { lower: [[0.4, 0.7, 1]], upper: [[0.55, 0.45, 1]] } },
          },
        ],
      ],
    },
    // 189, broad, with box dormers in the front slope.
    {
      type: 'detached',
      edge: 2,
      eaves: 5.7,
      ridge: 8.6,
      depth: 8,
      roof: 'half',
      ...coat('brick:#8a5746'),
      cover: 'plain:#6b4c40',
      crest: '#74503f',
      stackWall: 'brick:#8a5746',
      stack: 'left',
      porch: 'gable',
      bay: false,
      lower: [
        [0.2, 2.2, 4],
        [0.8, 2.2, 4],
      ],
      upperWindows: [
        [0.2, 1.7, 3],
        [0.5, 0.8, 1],
        [0.8, 1.7, 3],
      ],
      dormers: [
        [0.25, 1.4, 2],
        [0.75, 1.4, 2],
      ],
      yard: boards,
      homes: [
        [
          'w170441316',
          'C',
          {
            garden: 'hedge',
            drive: 'side',
            paint: '#33485c',
            add: [room(11.7, 17.6, 1.5, 7, { eaves: 2.5, garage: true, paint: '#e5e2d6' })],
          },
        ],
      ],
    },
    // 191. Two tall pots on the red stack at its south end, a brick store beside it.
    {
      type: 'detached',
      edge: 4,
      eaves: 5.7,
      ridge: 8.6,
      depth: 10.7,
      roof: 'hip',
      rear: [5.2, 6.6, 'hip'],
      ...coat('brick:#8c5545'),
      cover: 'plain:#75483b',
      crest: '#7f4e3f',
      gutter: '#ded9cc',
      stack: 'right',
      stackIn: 1.4,
      stackWall: 'brick:#a35a43',
      pots: 2,
      porch: 'gable',
      yard: boards,
      homes: [
        [
          'w170441320',
          'C',
          {
            garden: 'fence',
            drive: 'side',
            paint: '#3b2f2a',
            add: [room(8.95, 11.3, 4, 10, { eaves: 2.6, paint: '#2f2f31' })],
          },
        ],
      ],
    },
    // 193. A low sweeping hip, tiles hung between the floors, a tall brown stack on the north slope
    // and render on the north wall. The north part comes forward.
    {
      type: 'detached',
      edge: [6, 0],
      eaves: 5.3,
      ridge: 7.8,
      depth: 5.9,
      roof: 'hip',
      front: {
        eaves: 5.3,
        ridge: 7.5,
        roof: 'hip',
        walls: {
          front: { lower: [[0.5, 2.4, 4]], upper: [[0.5, 1.6, 3]] },
          left: { upper: [[0.7, 0.6, 1]] },
          right: {},
        },
      },
      rear: [5, 6.4, 'hip'],
      wall: 'brick:#80624c',
      upper: 'tile:#7c5a47',
      split: 2.8,
      sides: 'render:#e3dbc4',
      cover: 'plain:#5d5148',
      crest: '#6a5a4e',
      frame: '#3c4148',
      gutter: '#2e2c2b',
      stack: 'left',
      stackIn: 1.2,
      stackHigh: 1.6,
      stackWall: 'brick:#6f5342',
      pots: 2,
      porch: 'none',
      bay: false,
      lower: [],
      yard: boards,
      homes: [['w170441313', 'R', { garden: 'hedge', drive: 'side', paint: '#3c4148', piers: 'cap' }]],
    },
    // 195 and 197.
    {
      type: 'tallBaySemi',
      ...southPair,
      edge: 2,
      homes: [
        ['w170441321', 'L', { garden: 'hedge', drive: 'side', paint: '#33485c' }],
        ['w430040720', 'R', { garden: 'hedge', drive: 'none', paint: '#6d2f2a' }],
      ],
    },
    // 199 and 201. The boarded carport in front of 201 is open in the photographs. Here it has a door.
    {
      type: 'tallBaySemi',
      ...southPair,
      edge: 2,
      ridge: 7.8,
      depth: 7.9,
      wall: 'render:#e9e6dc',
      upper: 'render:#e9e6dc',
      homes: [
        ['w170441318', 'L', { garden: 'hedge', drive: 'none', paint: '#e6e4dc' }],
        [
          'w430040740',
          'R',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#33363b',
            add: [
              room(0.3, 4.5, -9, -4.4, {
                eaves: 2.3,
                ridge: 3.3,
                roof: 'gable',
                wall: 'plank:#9a968c',
                cover: 'slate:#54575b',
                garage: true,
                paint: '#7d6348',
              }),
            ],
          },
        ],
      ],
    },

    // West side, from the recreation ground to the south.
    // 100. Two floors at the north end only, a long low part beside them.
    {
      type: 'detached',
      ...north,
      edge: 0,
      eaves: 5.6,
      ridge: 7.3,
      depth: 8.6,
      main: [4.7, 12.2],
      side: [2.6, 3.8, 'gable'],
      roof: 'hip',
      ...coat('render:#e4dcc6'),
      cover: 'plain:#8d5540',
      stackWall: redBrick,
      stack: 'none',
      bay: { at: 0.44 },
      upperWindows: [
        [0.12, 0.9, 1],
        [0.44, 1.6, 3],
      ],
      homes: [
        [
          'w170450280',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            paint: '#33485c',
            add: [room(6, 12, 8.6, 12.6, 2.7)],
          },
        ],
      ],
    },
    // 102. The big red stack stands outside the south gable.
    {
      type: 'detached',
      ...north,
      edge: 0,
      eaves: 5.7,
      ridge: 7.8,
      depth: 8.5,
      roof: 'gable',
      ...coat('render:#e6e1d3'),
      cover: 'plain:#7f493d',
      crest: '#84463a',
      stack: 'left',
      stackWall: 'brick:#a3543d',
      stackBand: 'brick:#8a4634',
      pots: 2,
      porch: 'gable',
      bay: { wide: 2.1 },
      homes: [
        [
          'w170450283',
          'R',
          {
            garden: 'hedge',
            drive: 'side',
            paint: '#4a3328',
            add: [room(1.2, 7.4, 8.5, 11.6, 2.6)],
          },
        ],
      ],
    },
    // 104 and 106, two homes in one outline. A white gabled wing comes forward at each end, the doors
    // stand between them.
    {
      type: 'wingPair',
      ...north,
      edge: [2, 6],
      eaves: 5.7,
      ridge: 7.8,
      depth: 8.2,
      roof: 'hip',
      ...coat(cream),
      quoins: false,
      cover: 'plain:#985943',
      crest: '#97503a',
      front: {
        eaves: 5.7,
        ridge: 7.6,
        roof: 'gable',
        walls: { front: { lower: [[0.5, 2.2, 4]], upper: [[0.5, 1.6, 3]] }, left: {}, right: {} },
      },
      stack: 'door',
      stackWall: 'brick:#8c4f3c',
      pots: 4,
      porch: 'hood',
      door: 0.6,
      upperWindows: [[0.1, 0.6, 1]],
      homes: [
        [
          'w170450286',
          'RL',
          {
            flatBacks: true,
            at: [6.1],
            each: {
              0: { garden: 'hedge', drive: 'none', paint: '#6d2f2a' },
              1: { garden: 'hedge', drive: 'none', paint: '#33485c' },
            },
          },
        ],
      ],
    },
    // 108 and 110. The roof of 110 runs far back over two floors, a tiled lean-to stands at its south
    // side.
    {
      type: 'paleSemi',
      ...north,
      edge: 0,
      eaves: 5.6,
      ridge: 7.5,
      depth: 8.6,
      roof: 'hip',
      ...coat(cream),
      cover: 'plain:#965842',
      crest: '#97503a',
      stackWall: 'brick:#5f4438',
      stackBand: 'brick:#74503f',
      pots: 6,
      gutter: '#ded9cc',
      bay: { wide: 2.1 },
      homes: [
        [
          'w430040625',
          'L',
          {
            garden: 'hedge',
            leaves: '#5a6b3a',
            flank: 'hedge',
            drive: 'none',
            paint: '#7a3d24',
            add: [room(-2.4, 0, 1.4, 6.6, [2.5, 3.7, 'shed']), room(0, 5.2, 8.6, 13, [5.3, 6.8, 'hip'])],
          },
        ],
        [
          'w170450279',
          'R',
          {
            garden: 'hedge',
            drive: 'front',
            paint: '#e6e4dc',
            add: [room(0, 5, 8.6, 12, 2.7)],
          },
        ],
      ],
    },
    // 112 and 2 Fanshawe Road, one build round the corner.
    {
      type: 'councilPlain',
      ...corner,
      edge: 0,
      depth: 6.3,
      yard: boards,
      homes: [
        [
          'w430040626',
          'R',
          {
            stack: 'none',
            lower: [[0.7, 1.6, 3]],
            garden: 'hedge',
            drive: 'front',
            paint: '#33485c',
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      ...corner,
      road: 'w3825970',
      edge: 3,
      depth: 6.3,
      door: 3,
      lower: [
        [0.12, 0.8, 1],
        [0.76, 1.8, 3],
      ],
      upperWindows: [
        [0.16, 0.95, 2],
        [0.46, 0.95, 2],
        [0.8, 1.2, 2],
      ],
      homes: [
        [
          'w170448749',
          'L',
          {
            stack: 'far',
            garden: 'hedge',
            drive: 'front',
            paint: '#e6e4dc',
            walls: {
              right: {
                lower: [[0.4, 1, 2]],
                upper: [
                  [0.3, 0.7, 1],
                  [0.7, 0.7, 1],
                ],
              },
            },
          },
        ],
      ],
    },
    // 4a Fanshawe Road, a later house on its own.
    {
      type: 'infill',
      road: 'w3825970',
      edge: 3,
      eaves: 5.6,
      ridge: 8.4,
      depth: 9.4,
      roof: 'gable',
      wall: 'brick:#94644f',
      sides: 'brick:#94644f',
      cover: 'concrete:#6b564a',
      lower: [[0.7, 1.8, 3]],
      upperWindows: [
        [0.22, 1.1, 2],
        [0.72, 1.6, 3],
      ],
      porch: 'hood',
      homes: [['w170448770', 'R', { garden: 'open', drive: 'front', paint: '#33485c' }]],
    },
    // 114 and 1 Fanshawe Road, the same turned round the south corner.
    {
      type: 'councilPlain',
      ...corner,
      edge: 0,
      depth: 6.6,
      yard: boards,
      homes: [
        [
          'w430040627',
          'R',
          {
            stack: 'none',
            loft: ['light'],
            roofLights: [0.45],
            lower: [[0.68, 1.6, 2]],
            garden: 'wall',
            gardenWall: 'brick:#8d5a47',
            drive: 'front',
            paving: 'gravel',
            flank: 'fence',
            paint: '#4a3328',
            add: [room(0.5, 5.5, 6.6, 9.8, 2.7)],
          },
        ],
      ],
    },
    {
      type: 'councilPlain',
      ...corner,
      road: 'w3825970',
      edge: 1,
      depth: 6.6,
      door: 3,
      lower: [
        [0.12, 0.8, 1],
        [0.76, 1.8, 3],
      ],
      upperWindows: [
        [0.16, 0.95, 2],
        [0.46, 0.95, 2],
        [0.8, 1.2, 2],
      ],
      homes: [['w170443936', 'R', { stack: 'far', garden: 'hedge', drive: 'none', paint: '#6d2f2a' }]],
    },
    // 116 and 118.
    {
      type: 'councilPlain',
      ...council,
      edge: 0,
      homes: [
        [
          'w430040628',
          'L',
          {
            ...coat(white),
            garden: 'wall',
            gardenWall: 'brick:#94604c',
            drive: 'none',
            paint: '#e6e4dc',
            add: [garage(-3, 0, 2.6, 7.8, '#e5e2d6')],
          },
        ],
        [
          'w170443929',
          'R',
          {
            ...coat('dash:#a08c6c'),
            cover: 'pantile:#5a4638',
            frame: '#3a3431',
            glazing: 'bars',
            porch: 'lean',
            porchFoot: 'near',
            porchSize: [3, 1.2],
            hood: 'pantile:#6b4c3d',
            garden: 'wall',
            gardenWall: 'brick:#94604c',
            drive: 'none',
            flank: 'fence',
            paint: '#3b2c26',
          },
        ],
      ],
    },
    // 120 and 122. The garage of 122 has a red door.
    {
      type: 'councilPlain',
      ...council,
      edge: 0,
      depth: 8.4,
      ...coat('render:#e6dcae'),
      cover: 'pantile:#6b4a3a',
      homes: [
        [
          'w430040640',
          'L',
          {
            garden: 'ranch',
            drive: 'side',
            paint: '#8d2a26',
            add: [garage(-2.8, 0, 1.2, 6.8, '#97302b')],
          },
        ],
        ['w170443946', 'R', { garden: 'hedge', drive: 'none', paint: '#e6e4dc' }],
      ],
    },
    // 124 and 126, further back behind grass and open boards.
    {
      type: 'councilPlain',
      ...council,
      edge: 0,
      homes: [
        [
          'w430040642',
          'L',
          {
            ...coat('render:#e5dcb0'),
            garden: 'open',
            drive: 'front',
            paint: '#c9652f',
            add: [room(-3, 0, 2.8, 8, 2.5)],
          },
        ],
        ['w170443934', 'R', { ...coat('render:#e8e7e6'), garden: 'ranch', drive: 'front', paint: '#a3242a' }],
      ],
    },
    // 128 and 130, with tall bays and hung tiles between their windows.
    {
      type: 'councilPlain',
      ...council,
      edge: 0,
      ...coat('render:#d9dfe3'),
      lower: [],
      upperWindows: [[0.17, 0.85, 2]],
      bay: {
        shape: 'canted',
        storeys: 2,
        wide: 2.4,
        out: 0.5,
        top: 'flat',
        lights: 3,
        at: 0.68,
        apron: 'tile:#8a3a30',
        base: 'render:#d9dfe3',
      },
      homes: [
        [
          'w430040646',
          'L',
          {
            garden: 'hedge',
            drive: 'none',
            paint: '#e6e4dc',
            add: [room(-2.8, 0, 2.2, 7.8, 2.5), room(0.2, 5.4, 8.5, 11, 2.6)],
          },
        ],
        [
          'w170443940',
          'R',
          {
            ...coat('render:#e3e2da'),
            bay: { apron: 'tile:#3d3531', base: 'render:#e3e2da' },
            garden: 'hedge',
            drive: 'none',
            paint: '#e6e4dc',
          },
        ],
      ],
    },
    // 132 and 134. The south end of 134 was raised to a gable with a loft and got new red tiles.
    {
      type: 'councilPlain',
      ...council,
      edge: 0,
      depth: 8.7,
      roof: ['gable', 'hip'],
      stackWall: 'brick:#a5785a',
      homes: [
        [
          'w430040647',
          'L',
          {
            ...coat('render:#ecebe6'),
            cover: 'pantile:#8d4b3e',
            crest: '#8d4b3e',
            loft: ['box', 'lights'],
            roofLights: [0.36, 0.7],
            garden: 'open',
            drive: 'full',
            paving: 'concrete',
            paint: '#e9e7e0',
            walls: {
              left: {
                lower: [],
                upper: [
                  [0.25, 0.6, 1],
                  [0.62, 0.6, 1],
                ],
                gable: [
                  [0.36, 0.75, 1],
                  [0.6, 0.75, 1],
                ],
              },
            },
            add: [room(-3, 0, 2.4, 8.7, 2.7), room(0.2, 4.6, 8.7, 11.8, [5.2, 6.2, 'hip'])],
          },
        ],
        [
          'w170443941',
          'R',
          {
            ...coat('render:#e3d7ab'),
            cover: 'pantile:#6b5a45',
            porch: 'lean',
            porchFoot: 'near',
            porchSize: [2.4, 1.2],
            hood: 'pantile:#7a5240',
            garden: 'fence',
            drive: 'front',
            paving: 'gravel',
            paint: '#e9e7e0',
          },
        ],
      ],
    },
    // 136 and 138. Orange pantiles, a buff stack, solar panels on 138.
    {
      type: 'councilPlain',
      ...council,
      edge: 0,
      depth: 8.6,
      ...coat('render:#e2d1a6'),
      cover: 'pantile:#99573f',
      crest: '#ab6146',
      stackWall: 'gault:#c0a05e',
      stackBand: 'gault:#ab8d52',
      frame: '#e9e7e0',
      homes: [
        [
          'w430040649',
          'L',
          {
            loft: ['solar'],
            garden: 'wall',
            gardenWall: 'gault:#a08a5e',
            drive: 'none',
            flank: 'fence',
            paint: '#a3242a',
          },
        ],
        [
          'w170443930',
          'R',
          {
            ...coat('render:#e4d5b4'),
            garden: 'open',
            drive: 'full',
            paving: 'tarmac',
            paint: '#e6e4dc',
            add: [garage(6.5, 9, 3, 8, '#7f98ab')],
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
