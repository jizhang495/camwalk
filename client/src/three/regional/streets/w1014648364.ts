import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Cromwell Road, odd side from 1 to 83B, and the small flats east of the roundabout. The
// estate was begun in February 1934 (https://capturingcambridge.org/romsey/cromwell-road/).
// Pairs line the bend, a row of four and a row of six the straight part.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: eaves,
// ridges, hips, the broad gables, and the length and height of the rooms behind. From 39
// to 73 the outlines stand about 3 m too far from the road, so `stretch` moves these
// houses forward to where the survey and a view from above have them. 1 to 37 stand in
// line with the shops between them and keep their place.
//
// Seen in photographs:
// 51 and 53, parts of 47 and 49: https://www.rightmove.co.uk/properties/166484015 (2025)
// 69, parts of 65, 67 and 71, and their backs: https://www.rightmove.co.uk/properties/169347572 (2025)
// 83 and half of 83A: https://www.rightmove.co.uk/properties/142036913 (2024)
// 1, from the south: https://www.geograph.org.uk/photo/6247704 (2019)
// The south gable of 77: https://www.geograph.org.uk/photo/7122638
//
// Estimates: the fronts of 5 to 45, 55 to 61, 73, 79, 81 and 83B, those of the flats, every
// door and window colour not named above, and most front gardens.
const buff = 'gault:#b7a076',
  brown = 'brick:#96664f',
  pale = 'gault:#cfb58c',
  white = 'render:#f1efe9',
  cream = 'render:#ebe6d8',
  tiles = 'plain:#75604f',
  stack = 'brick:#83533f'

type Rooms = Exclude<NonNullable<HomeChange['outrigger']>, false | unknown[]>
/** Single-storey room with a flat felt roof. */
const flat = (side: 'left' | 'right' | 'both', one: number, low = 2.8): Rooms => ({
  side,
  one,
  low,
  lowRoof: 'flat',
})
/** One under a slope which falls from the party wall. */
const shed = (side: 'left' | 'right', one: number): Rooms => ({ side, one, low: 2.4, lowRoof: 'shed' })
/** Forward by this much, front and back. */
const forward = (metres: number): HomeChange['stretch'] => [0, 0, metres, -metres]

// Two canted bays side by side through both floors, under one broad gable with timbers.
const gablePair = {
  type: 'rowOfFour',
  edge: 0,
  wall: buff,
  cover: tiles,
  crest: '#6d5444',
  stackWall: stack,
  stackBand: stack,
  stackHigh: 1.1,
  pots: 6,
  plinth: 'brick:#6b4a3c',
  bay: { wide: 2.5, out: 0.6, splay: 'door', base: buff, apron: white },
  upperWindows: [[0.2, 0.6, 1, 4.95, 0.7]],
  porch: 'gable',
  porchSize: [1.35, 0.7],
  porchFace: 'board:#f1efe9',
  doorStyle: 'half',
  paint: '#eceae4',
  garden: 'wall',
  drive: 'front',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>
// Hipped and plain, with a recess behind a round arch at each outer end.
const plainPair = {
  type: 'councilPlain',
  edge: 0,
  wall: buff,
  cover: tiles,
  crest: '#8a5c42',
  stackWall: stack,
  stackHigh: 1.1,
  pots: 6,
  glazing: 'top',
  porch: 'arch',
  porchSize: [1.3, 1],
  ring: 'brick:#9c5a44',
  door: 0.95,
  stepColour: '#6e3c33',
  lower: [[0.67, 1.9, 3]],
  upperWindows: [
    [0.2, 0.6, 1, 4.95, 0.7],
    [0.67, 1.8, 3],
  ],
  gutter: '#e6e4dd',
  garden: 'fence',
  drive: 'front',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>
// The rows: flat fronts, and a thin white canopy over each pair of doors.
const row = {
  type: 'rowOfFour',
  edge: 0,
  wall: brown,
  cover: 'plain:#5f5148',
  crest: '#57483f',
  stackWall: stack,
  stackBand: stack,
  stackHigh: 1.1,
  pots: 4,
  stack: 'far',
  gutter: '#2b2c2e',
  bay: false,
  lower: [[0.66, 1.75, 3]],
  upperWindows: [
    [0.2, 0.5, 1],
    [0.67, 1.6, 3],
  ],
  porch: 'hood',
  porchShared: true,
  porchSize: [2.6, 0.55],
  hood: '#ecebe5',
  rear: false,
  garden: 'hedge',
  drive: 'none',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>
/** Canted bay of 67 and 69, with half a metre of brick between it and the party wall. */
const bay = {
  wide: 2.4,
  out: 0.6,
  at: 0.61,
  splay: 'both',
  base: brown,
  apron: white,
} satisfies HomeChange['bay']
const tileHung: HomeChange = {
  gables: [{ shared: true, wide: 6.3, top: 7.7, wall: 'tile:#a2876d' }],
  lower: [],
  upperWindows: [[0.19, 0.5, 1]],
}
const town = {
  type: 'townHouse',
  wall: pale,
  cover: 'slate:#5b5d60',
  camber: true,
  lintel: 'gault:#c9ae84',
  dentil: 'gault:#c4a87e',
  sill: '#b9ad97',
  gutter: '#26282a',
  hood: 'slate:#5b5d60',
  stack: 'none',
  loft: [],
  paint: '#efede7',
  doorStyle: 'half',
  screen: false,
} satisfies Omit<HomeRow, 'homes'>

export default {
  footway: 1.9,
  tarmac: true,
  // A slim grey lamp stands at the back of the west footway by 51 and 53.
  posts: [
    [0, 1, 17, 'pole'],
    [0, 1, 36.5, 'lamp'],
    [1, 1, 5.5, 'lamp'],
    [3, 1, 8, 'pole'],
  ],
  homes: [
    // 1, a red brick house of about 1985: a narrow main block with low rooms beside it.
    {
      type: 'leanPorch',
      edge: 0,
      eaves: 5.5,
      ridge: 7,
      homes: [
        [
          'w132619135',
          'R',
          {
            wall: 'brick:#9a5a44',
            main: [1.5, 6.9],
            depth: 7.4,
            side: [2.6, 3.8, 'lean'],
            stack: 'none',
            garden: 'wall',
            flank: 'wall',
            gardenWall: 'brick:#a4604a',
            drive: 'none',
          },
        ],
      ],
    },
    // 5 and 7
    {
      ...plainPair,
      eaves: 5.5,
      ridge: 7.9,
      depth: 8,
      homes: [
        ['w132619144', 'L', { wall: cream, outrigger: flat('both', 3.5), garden: 'hedge', paint: '#33465a' }],
        [
          'w430376566',
          'R',
          { outrigger: shed('left', 4.5), garden: 'wall', paint: '#26282a', paving: 'block' },
        ],
      ],
    },
    // 9 and 11. The outline is half as deep again: a lower roof runs on behind the main one.
    {
      ...gablePair,
      eaves: 5.4,
      ridge: 7.6,
      depth: 8,
      rear: [5.2, 6.4],
      gables: [{ shared: true, wide: 5.2, top: 7.2, wall: white, timber: '#33302c' }],
      homes: [
        ['w430376623', 'L', { outrigger: flat('both', 2.5), garden: 'fence', paving: 'gravel' }],
        [
          'w132619142',
          'R',
          { wall: cream, bay: { base: cream }, garden: 'hedge', paint: '#3c5144', paving: 'block' },
        ],
      ],
    },
    // 15 and 17
    {
      ...gablePair,
      eaves: 5.7,
      ridge: 8.1,
      depth: 8.1,
      gables: [{ shared: true, wide: 5.2, top: 7.65, wall: white, timber: '#33302c' }],
      homes: [
        [
          'w132619139',
          'L',
          { outrigger: flat('both', 2.5), garden: 'wall', paint: '#7a2f2a', paving: 'block' },
        ],
        ['w430376300', 'R', { outrigger: flat('left', 1.2), garden: 'hedge', paving: 'concrete' }],
      ],
    },
    // 19 and 21, wide and shallow. The doors stand in the middle of each front.
    {
      ...gablePair,
      eaves: 5.3,
      ridge: 7.3,
      depth: 5.75,
      door: 3.9,
      lower: [[0.19, 1.7, 3]],
      upperWindows: [
        [0.19, 1.5, 3],
        [0.46, 0.6, 1, 4.95, 0.7],
      ],
      gables: [{ shared: true, wide: 5.1, top: 7.25, wall: white, timber: '#33302c' }],
      homes: [
        ['w132619143', 'L', { roof: ['hip', 'gable'], garden: 'hedge', paint: '#26282a', paving: 'tarmac' }],
        [
          'w430376356',
          'R',
          {
            roof: ['gable', 'gable'],
            wall: white,
            sides: buff,
            bay: { base: white },
            outrigger: flat('left', 2),
            garden: 'fence',
            paint: '#35506b',
            paving: 'gravel',
          },
        ],
      ],
    },
    // 35 and 37. The hip of 35 has become a gable, with a box across the back.
    {
      ...gablePair,
      eaves: 5.9,
      ridge: 8.3,
      depth: 8,
      gables: [{ shared: true, wide: 5.3, top: 7.85, wall: white, timber: '#33302c' }],
      homes: [
        [
          'w132620059',
          'L',
          {
            roof: ['gable', 'hip'],
            loft: ['box'],
            rear: [2.6, 3.2],
            garden: 'wall',
            paint: '#26282a',
            paving: 'block',
          },
        ],
        [
          'w430376483',
          'R',
          { wall: cream, bay: { base: cream }, rear: [2.4, 3.1], garden: 'hedge', paving: 'concrete' },
        ],
      ],
    },
    // 39 and 41
    {
      ...gablePair,
      eaves: 5.7,
      ridge: 8.2,
      depth: 8,
      stretch: forward(3),
      bay: { ...gablePair.bay, wide: 2.4 },
      gables: [{ shared: true, wide: 5.1, top: 7.75, wall: white, timber: '#4a3a30' }],
      homes: [
        ['w132620051', 'L', { rear: false, garden: 'hedge', paint: '#3c5144', paving: 'gravel' }],
        ['w430376494', 'R', { rear: false, garden: 'wall', paint: '#5b2f2c', paving: 'block' }],
      ],
    },
    // 43 and 45, under new grey tiles.
    {
      ...plainPair,
      eaves: 5.5,
      ridge: 7.9,
      depth: 8.15,
      stretch: forward(3),
      cover: 'concrete:#7d7a78',
      crest: '#73706e',
      wall: cream,
      homes: [
        [
          'w132620053',
          'L',
          {
            loft: ['light'],
            outrigger: flat('right', 1.6),
            garden: 'fence',
            paint: '#26282a',
            paving: 'block',
          },
        ],
        [
          'w430376505',
          'R',
          { outrigger: flat('right', 4), garden: 'hedge', paint: '#6b7f86', paving: 'gravel' },
        ],
      ],
    },
    // 47 and 49: a turquoise door under a ring of red bricks, dark blue gates beside the house.
    {
      ...plainPair,
      eaves: 5.6,
      ridge: 7.8,
      depth: 7.75,
      stretch: forward(3),
      homes: [
        [
          'w132620064',
          'L',
          { outrigger: shed('right', 3), sides: cream, garden: 'hedge', paint: '#e8e6df', paving: 'tarmac' },
        ],
        [
          'w430376511',
          'R',
          {
            outrigger: flat('both', 3.5),
            paint: '#2f9c9a',
            garden: 'open',
            paving: 'block',
            fences: [['fence', [5.15, 3.2], [7.2, 3.2], 1.8, '#2c3a4c']],
          },
        ],
      ],
    },
    // 51 and 53
    {
      ...gablePair,
      eaves: 5.6,
      ridge: 8,
      depth: 8.7,
      stretch: forward(3),
      gutter: '#e6e4dd',
      gables: [{ shared: true, wide: 5.4, top: 7.6, wall: white, timber: '#d9d3c2' }],
      homes: [
        [
          'w132620062',
          'L',
          {
            outrigger: flat('both', 3.2),
            // Lean-to of corrugated plastic along the side.
            add: [
              {
                at: [-2.3, 0, 0.6, 8.2],
                wing: { eaves: 2.15, ridge: 2.75, roof: 'lean', open: 2, posts: true, cover: 'felt:#b9bbb8' },
              },
            ],
            garden: 'open',
            divider: 'fence',
            paving: 'tarmac',
          },
        ],
        [
          'w430376521',
          'R',
          {
            wall: 'render:#e6dcc6',
            bay: { base: 'render:#e6dcc6', apron: 'render:#e6dcc6' },
            rear: false,
            outrigger: { side: 'both', one: 3.2, low: 2.4, lowRoof: 'lean' },
            // Brick porch under a tiled slope.
            porch: 'none',
            doorStyle: 'none',
            upperWindows: [],
            add: [
              {
                at: [2.65, 5.2, -1.4, 0],
                wing: {
                  eaves: 2.35,
                  ridge: 3.4,
                  roof: 'lean',
                  wall: buff,
                  cover: 'plain:#7a5546',
                  paint: '#23382f',
                  walls: { front: { door: 0.42 }, left: {}, right: {} },
                },
              },
            ],
            garden: 'open',
            flank: 'fence',
            paving: 'block',
          },
        ],
      ],
    },
    // 55 to 61
    {
      ...row,
      eaves: 5.6,
      ridge: 8.1,
      depth: 7.5,
      stretch: forward(3),
      roof: 'hip',
      homes: [
        ['w132620066', 'L', { porchShared: false, porchSize: [1.3, 0.55], garden: 'hedge', paint: '#e8e6df' }],
        ['w430755398', 'R', { outrigger: flat('left', 2), garden: 'fence', paint: '#26282a' }],
        ['w430755403', 'L', { garden: 'hedge', paint: '#7a2f2a', drive: 'front', paving: 'gravel' }],
        [
          'w430755412',
          'R',
          {
            porchShared: false,
            porchSize: [1.3, 0.55],
            outrigger: flat('left', 2),
            garden: 'wall',
            gardenWall: brown,
            paint: '#33465a',
          },
        ],
      ],
    },
    // 63 to 73, with a gable hung with tiles over the bays of 67 and 69.
    {
      ...row,
      eaves: 5.5,
      ridge: 8,
      depth: 7.9,
      stretch: forward(3),
      roof: 'hip',
      homes: [
        [
          'w132620054',
          'L',
          {
            porchShared: false,
            porchSize: [1.3, 0.55],
            add: [
              { at: [0, 2.3, 7.9, 10.9], wing: { eaves: 5.6, wall: brown } },
              { at: [2.3, 4.45, 7.9, 10.4], wing: [2.8, 3.9, 'lean'] },
            ],
            garden: 'fence',
            paint: '#3c5144',
          },
        ],
        [
          'w430755417',
          'R',
          { outrigger: flat('left', 1.6), garden: 'wall', gardenWall: brown, paint: '#e8e6df' },
        ],
        [
          'w430755420',
          'L',
          {
            ...tileHung,
            bay: { ...bay, apron: 'board:#efeee8' },
            garden: 'hedge',
            paint: '#efede7',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w430755424',
          'R',
          {
            ...tileHung,
            bay,
            doorStyle: 'fan',
            garden: 'open',
            divider: 'hedge',
            dividerHigh: 1.7,
            paint: '#f1efe9',
            drive: 'front',
            paving: 'block',
          },
        ],
        [
          'w430755430',
          'L',
          {
            frame: '#4a5057',
            loft: ['box', 'lights'],
            garden: 'fence',
            paint: '#4a5057',
            drive: 'front',
            paving: 'gravel',
          },
        ],
        [
          'w430755434',
          'R',
          {
            porchShared: false,
            porchSize: [1.3, 0.55],
            outrigger: flat('both', 1.1, 2.9),
            garden: 'hedge',
            flank: 'fence',
            paint: '#5b2f2c',
          },
        ],
      ],
    },
    // 77 and 79, in the yellow brick of Winstanley Court.
    {
      ...town,
      edge: 0,
      eaves: 6.6,
      ridge: 8.9,
      depth: 8.4,
      roof: 'gable',
      porch: 'lean',
      porchSize: [1.6, 0.8],
      garden: 'wall',
      gardenWall: 'brick:#9a5a44',
      drive: 'none',
      homes: [
        [
          'w132630029',
          'L',
          {
            walls: { left: { upper: [[0.62, 0.55, 1]] } },
            outrigger: { side: 'left', two: 4.5, eaves: 5.2, ridge: 6.6 },
          },
        ],
        ['w430755446', 'R', { outrigger: { side: 'right', two: 6.4, one: 1, eaves: 5.2, ridge: 6.6 } }],
      ],
    },
    // 81, alone between the two streets.
    {
      ...town,
      edge: 1,
      eaves: 6.4,
      ridge: 8.2,
      roof: 'gable',
      porch: 'gable',
      porchSize: [1.6, 0.9],
      garden: 'wall',
      gardenWall: 'brick:#9a5a44',
      drive: 'none',
      homes: [
        [
          'w132630024',
          'C',
          {
            lower: [
              [0.2, 1.15, 2],
              [0.8, 1.15, 2],
            ],
            upperWindows: [
              [0.2, 0.95, 2],
              [0.5, 0.6, 1],
              [0.8, 0.95, 2],
            ],
          },
        ],
      ],
    },
    // 83, 83A and 83B, each a step behind the last. The door of 83A is in the strip of end wall
    // beside the step, under a slate lean-to. That of 83 is too, but the kit treats its whole
    // end as a party wall, so it stands in the front beside the corner.
    {
      ...town,
      edge: 0,
      eaves: 6.6,
      ridge: 9.4,
      roof: 'gable',
      porch: 'none',
      doorStyle: 'none',
      drive: 'full',
      paving: 'block',
      garden: 'open',
      homes: [
        [
          'w132630028',
          'R',
          {
            porch: 'lean',
            porchSize: [1.5, 0.9],
            doorStyle: 'half',
            lower: [[0.7, 0.95, 2]],
            plot: 6.5,
            outrigger: { side: 'left', two: 4, eaves: 5.4, ridge: 7 },
            flank: 'hedge',
          },
        ],
      ],
    },
    {
      ...town,
      edge: 1,
      eaves: 6.6,
      ridge: 9.4,
      roof: 'gable',
      porch: 'none',
      doorStyle: 'none',
      dormers: [[0.5, 1.15, 2]],
      dormerRoof: 'gable',
      dormerWall: 'zinc:#7c8084',
      drive: 'full',
      paving: 'block',
      garden: 'open',
      homes: [
        [
          'w132630027',
          'R',
          {
            lower: [
              [0.24, 0.95, 2],
              [0.72, 1.3, 3],
            ],
            plot: 4.5,
            // The slate slope over the side door.
            add: [
              {
                at: [4.79, 5.75, 0.8, 2.4],
                wing: { eaves: 2.35, ridge: 3.1, roof: 'lean', open: 2.15, cover: 'slate:#5b5d60' },
              },
            ],
            walls: { right: { door: 0.2, upper: [[0.2, 0.6, 1]] } },
          },
        ],
      ],
    },
    {
      ...town,
      edge: 0,
      eaves: 6.6,
      ridge: 9.2,
      roof: 'gable',
      porch: 'lean',
      porchSize: [1.5, 0.8],
      dormers: [[0.6, 1.15, 2]],
      dormerRoof: 'gable',
      dormerWall: 'zinc:#7c8084',
      drive: 'full',
      paving: 'block',
      garden: 'open',
      homes: [['w132630025', 'R', { plot: 2 }]],
    },
  ],
  blocks: [
    // Two floors of flats between Catharine Street and the roundabout.
    [
      'w133643311',
      'councilFlats',
      {
        front: 1,
        floors: 2,
        eaves: 5.9,
        ridge: 7.9,
        roof: 'hip',
        wall: 'gault:#b79b70',
        cover: 'concrete:#5d4d44',
        crest: '#54463e',
        gutter: '#e4e2da',
        glazing: 'top',
        walls: { 1: ['WwsWsw', 'WwDWDw'], 3: ['WwwwwW', 'WwwwwW'], 0: ['.w.', '.w.'], 2: ['.w.', '.w.'] },
      },
    ],
  ],
} satisfies StreetStudy
