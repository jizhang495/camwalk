import type { HomeChange, HomeOptions, Window } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Ashbury Close: the houses, a row without numbers on the map and four blocks of garages. The
// eight blocks of flats with stair boxes are models which use ../goldingFlats.ts, and
// places/plans/ashburyClose.ts has the lawns with their trees, lanterns and hedges. The estate
// runs on into Golding Road (w4196875.ts), so brick, tiles, eaves and openings are the same.
//
// Measured in the Environment Agency 1 m height survey flown on 11 December 2019: one ridge for
// each row, 0.4 to 0.9 m apart from row to row, all about 7 m above the ground, and the garages.
// The surveyed roofs lie 2 to 4 m south-east of the mapped outlines. The houses keep their
// mapped places.
//
// Seen in photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 6042063 (2 February 2019): the fronts of 47 and 48 with their store doors, meter cupboards,
//   blue-grey brick heads, garden walls, and the tiled canopy of 47
// - 7333533 (6 November 2022): the road from the south-west, trees, pole, lamp, cars and hedges
// - 3947604 (9 April 2014): the lawns
//
// Estimated: all other fronts, which repeat 47 and 48, their door colours, every rear garden
// fence, how many doors each garage block has (one for about 2.8 m), and that the unnumbered
// row is four houses.
type Fences = NonNullable<HomeOptions['fences']>
const cap = '#9b8f7f'
/** Low walls round a front garden, with a gap at the path. `ends` closes its left and right side. */
const fore = (wide: number, ends = '', out = 2.6, gap = 2.95): Fences => [
  ['wall', [0.12, -out], [gap - 0.62, -out], 0.76, cap],
  ['wall', [gap + 0.62, -out], [wide - 0.12, -out], 0.76, cap],
  ...((ends.includes('l') ? [['wall', [0.12, 0.13 - out], [0.12, -0.4], 0.76, cap]] : []) as Fences),
  ...((ends.includes('r')
    ? [['wall', [wide - 0.12, 0.13 - out], [wide - 0.12, -0.4], 0.76, cap]]
    : []) as Fences),
]
/** Boards round a rear garden, on its right only for the last home of a row. */
const yard = (from: number, to: number, wide: number, last = false): Fences => [
  ['fence', [0.06, from + 0.06], [0.06, to]],
  ['fence', [0.06, to], [wide - 0.06, to]],
  ...((last ? [['fence', [wide - 0.06, from + 0.06], [wide - 0.06, to]]] : []) as Fences),
]
const store = (at: number): Window => [at, 0.68, 0, 1.3]
const over = (at: number): Window => [at, 0.68, 1, 2.1, 0.56]
const stair = (at: number): Window => [at, 0.52, 1, 3.45, 0.86]

const estate = {
  type: 'estateRow',
  wall: 'brick:#a76c53',
  cover: 'concrete:#5b5148',
  crest: '#544a42',
  trim: '#e6e4dc',
  gutter: '#232424',
  sill: '#4d403a',
  lintel: 'brick:#77706c',
  doorLintel: true,
  overhang: 0.16,
  heads: [2.1, 4.78],
  tall: [1.2, 1.15],
  door: 2.95,
  doorStyle: 'tall',
  paint: '#e6e4dc',
  lower: [store(0.085), over(0.085), [0.73, 1.85, 2]],
  upperWindows: [
    [0.44, 0.55, 1],
    [0.73, 1.7, 2],
  ],
  walls: { left: {}, right: {} },
  garden: 'open',
  gardenWall: 'brick:#a0674f',
  plot: 2.6,
  paving: 'flags',
  bins: false,
} satisfies HomeChange & { type: 'estateRow' }
/** An end house: a stair window over its store. */
const end: HomeChange = {
  lower: [store(0.085), [0.73, 1.85, 2]],
  upperWindows: [stair(0.085), [0.44, 0.55, 1], [0.73, 1.7, 2]],
}
const red: HomeChange = { paint: '#5c2226', storePaint: '#7a2529' }
const navy: HomeChange = { paint: '#26384d', doorStyle: 'half' }
const green: HomeChange = { paint: '#2b4537', doorStyle: 'half' }
/** Small tiled roof on timber brackets over the door, as at 47. */
const canopy: HomeChange = { porch: 'lean', porchSize: [1.7, 0.95], hood: 'concrete:#5b5148' }

export default {
  tarmac: true,
  footway: 1.6,
  // Read off against the house and the gable in the view of 2022.
  posts: [
    [3, 1, 33, 'pole'],
    [3, 1, 42.5, 'lamp'],
  ],
  // The cars of that view stand along the south-east kerb.
  parking: [
    [3, 10.5, 1.95, 4],
    [3, 16, 1.95, 2],
    [3, 22.4, 1.95, 3],
    [3, 27.8, 1.95, 1],
    [3, 53, 1.95, 6],
  ],
  homes: [
    // 1 to 4, facing the road.
    {
      ...estate,
      edge: 2,
      levels: [11.13, 13.13],
      depth: 7.7,
      plot: 1.4,
      homes: [
        ['w430040852', 'L', { ...end, ...navy, fences: [...fore(6.45, 'l', 1.4), ...yard(7.8, 13.6, 6.5)] }],
        ['w430040799', 'L', { bins: true, fences: [...fore(6.45, 'l', 1.4), ...yard(7.8, 13.6, 6.5)] }],
        ['w430040721', 'L', { ...red, fences: [...fore(6.4, 'l', 1.4), ...yard(7.8, 13.6, 6.4)] }],
        [
          'w172659392',
          'L',
          {
            ...canopy,
            fences: [
              ...fore(6.45, 'lr', 1.4),
              // The service road cuts the corner of this garden.
              ['fence', [0.06, 7.86], [0.06, 13.6]],
              ['fence', [0.06, 13.6], [6.4, 10.1]],
              ['fence', [6.4, 7.86], [6.4, 10.1]],
            ],
          },
        ],
      ],
    },
    // 5 to 7. The footpath from the road to the garages runs along these doors. The fronts stand
    // 0.3 m behind the outline, so that the other footpath gets through between 7 and 8.
    {
      ...estate,
      edge: 2,
      road: 'w462823139',
      levels: [10.67, 12.67],
      setBack: 0.3,
      depth: 7.8,
      plot: 0.7,
      homes: [
        ['w430040980', 'L', { ...end, ...red, fences: yard(7.9, 12.3, 6.6) }],
        ['w430040943', 'L', { ...green, bins: true, fences: yard(7.9, 12.3, 6.7) }],
        ['w172659378', 'L', { fences: yard(7.9, 12.3, 6.8, true) }],
      ],
    },
    // 8, at the end of the wing of 9 to 12.
    {
      ...estate,
      edge: 3,
      road: 'w462823139',
      levels: [10.83, 12.83],
      depth: 6.9,
      plot: 1.4,
      // The path to the garages turns round its corner.
      homes: [['w173033835', 'L', { ...navy, fences: [...fore(4.6, '', 1.4), ...yard(7.1, 12, 6.8, true)] }]],
    },
    // 25 and 26, joined to 21 to 24.
    {
      ...estate,
      edge: 1,
      road: 'w4196873',
      levels: [10.73, 12.73],
      depth: 7,
      plot: 1.2,
      homes: [
        // Three paths meet at its corner, so there is no wall before its store.
        [
          'w173034793',
          'L',
          { ...end, ...green, fences: [...fore(6.3, '', 1.2).slice(1), ...yard(7.1, 11.6, 6.3)] },
        ],
        ['w173034792', 'L', { bins: true, fences: [...fore(6.3, 'lr', 1.2), ...yard(7.1, 11.6, 6.3, true)] }],
      ],
    },
    // Row of four without numbers on the map, right behind the footpath.
    {
      ...estate,
      edge: 2,
      road: 'w4196873',
      levels: [10.68, 12.68],
      depth: 7,
      plot: 0.7,
      homes: [
        [
          'w172659405',
          'LLLL',
          {
            each: {
              0: { ...end, ...red, fences: yard(7.1, 14.5, 6.62) },
              1: { ...canopy, fences: yard(7.1, 14.5, 6.62) },
              2: { ...navy, bins: true, fences: yard(7.1, 14.5, 6.62) },
              3: { fences: yard(7.1, 14.5, 6.62, true) },
            },
          },
        ],
      ],
    },
    // 31 and 32, 33 and 34 on the other side of the same path.
    {
      ...estate,
      edge: 3,
      road: 'w4196873',
      levels: [10.61, 12.61],
      depth: 6.6,
      homes: [
        [
          'w173042205',
          'L',
          {
            ...end,
            lower: [store(0.09), [0.75, 1.6, 2]],
            upperWindows: [stair(0.09), [0.47, 0.55, 1], [0.76, 1.5, 2]],
            fences: [...fore(5.95, 'l', 1.6), ...yard(6.7, 12, 5.9)],
            plot: 1.6,
          },
        ],
        ['w173042217', 'L', { ...green, plot: 0.7, fences: yard(6.7, 12, 6.8, true) }],
      ],
    },
    {
      ...estate,
      edge: 3,
      road: 'w4196873',
      levels: [10.85, 12.85],
      depth: 7.3,
      homes: [
        [
          'w173042204',
          'L',
          {
            ...red,
            lower: [store(0.09), over(0.09), [0.75, 1.6, 2]],
            upperWindows: [
              [0.47, 0.55, 1],
              [0.76, 1.5, 2],
            ],
            fences: [...fore(5.95, 'l', 1.6), ...yard(7.4, 12.5, 5.9)],
            plot: 1.6,
          },
        ],
        ['w173042222', 'L', { bins: true, plot: 0.7, fences: yard(7.5, 12.5, 7.4, true) }],
      ],
    },
    // 47 and 48 at the lawn, seen in 2019: a canopy at 47, red doors at 48.
    {
      ...estate,
      edge: 0,
      road: 'w4196878',
      levels: [11.55, 13.55],
      depth: 6.85,
      homes: [
        [
          'w173042207',
          'L',
          {
            ...end,
            ...canopy,
            paint: '#33302e',
            doorStyle: 'half',
            storePaint: '#7a2529',
            fences: [...fore(6.95, 'l'), ...yard(7, 14, 6.95)],
          },
        ],
        [
          'w173042214',
          'L',
          { ...red, doorStyle: 'fan', bins: true, fences: [...fore(6.5, 'lr'), ...yard(7, 14, 6.5, true)] },
        ],
      ],
    },
    // Garages on the service road and beside the footpath.
    {
      type: 'garage',
      road: 'w4196874',
      eaves: 2.4,
      ridge: 2.4,
      wall: 'brick:#a0604a',
      trim: '#d9d7cf',
      homes: [
        ['w172659391', 'CCC', { edge: 0 }],
        ['w172659396', 'CCCC', { edge: 0 }],
        ['w462823137', 'CCCCCCCCCCC', { edge: 2 }],
        ['w172659368', 'CCCC', { edge: 0, road: 'w462823139' }],
      ],
    },
  ],
} satisfies StreetStudy
