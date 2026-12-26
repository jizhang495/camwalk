import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// York Street, west side, 1 to 127, and the two garage ranges off Abbey Court. The east
// side is in w1014648362.ts. The kerbs, lines, lamps and the ivy are in places/yorkStreetWest.ts.
//
// Measured: eaves, ridges, depths and the rooms behind, from the Environment Agency 1 m
// height survey flown on 11 December 2019. It lies 2.3 m further north along the street
// than the mapped outlines, which are kept.
// Seen, all for looking only: 35 to 41 in https://www.rightmove.co.uk/properties/87524592
// (October 2026), 41 to 47 in .../173068481 (March 2026), 83 to 89 in .../163055105 (June
// 2025), 99 to 101 in .../161617643 (February 2026), and 99a to 105 in
// https://bidwells.co.uk/properties/york-street-cambridge-cambridgeshire/rps_bid-CAM240660 (2024).
// Read by their place along the street, good to a house either way: 13 to 23 in
// https://www.geograph.org.uk/photo/4353157 (2 February 2015), and 47 to 61 in
// https://www.geograph.org.uk/photo/6676386 (15 November 2020) and
// https://www.geograph.org.uk/photo/6981800 (4 October 2021). The dark end wall of 127
// is in https://www.geograph.org.uk/photo/6334514 (2 December 2019).
// Estimates: the bricks, paint and door colours of the other homes, and all fronts from
// 105 to 127. The chimneys give the door sides up to 97, those from 105 are guesses.

/** Bricks under soot, half cleaned, and cleaned. */
const soot = 'gault:#8f8164',
  brown = 'gault:#a18a61',
  olive = 'gault:#a49469',
  yellow = 'gault:#c8ad74'
const white = 'painted:#eceae4',
  cream = 'painted:#e6dcc8',
  pink = 'painted:#e6d8cc',
  tan = 'render:#c9b08a'
/** Thick heads, wider at the top. Most are painted white, some show their yellow stone. */
const ochre: HomeChange = { lintel: 'render:#c8a26c', upperLintel: 'render:#b99b6b' },
  grey: HomeChange = { lintel: 'render:#c3c5c1', upperLintel: 'render:#c3c5c1', sill: '#c3c5c1' }
/** Under paint or render the heads take its colour. */
const over = (coat: NonNullable<HomeChange['coat']>, tint: `#${string}`): HomeChange => ({
  coat,
  lintel: `render:${tint}`,
  upperLintel: `render:${tint}`,
  sill: tint,
})
/** Upper windows straight under the gutter, with bricks above. */
const plainTop = (brick: NonNullable<HomeChange['lintel']>): HomeChange => ({
  upperLintel: brick,
  upperArch: 'gauged',
})
const one: HomeChange['panes'] = [1, 1]

/** Rooms behind on one or both sides, as seen from the street: two floors or one. */
type Room = [two: number, one: number]
const rooms = (left: Room | 0, right: Room | 0): HomeChange => {
  const list = (
    [
      ['left', left],
      ['right', right],
    ] as const
  ).flatMap(([side, room]) => (room ? [{ side, two: room[0], one: room[1] }] : []))
  // One alone keeps to its half of the house. In a list of one it would take the whole width.
  return { outrigger: list.length > 1 ? list : (list[0] ?? false) }
}

/** Boarded gardens. A line in the survey ends them 20 m behind the houses as far as 61, then 11 to 12 m. */
const garden = (deep: number): HomeChange => ({ yard: { deep, kind: 'fence', high: 1.7, gate: 'none' } })
const short = garden(11.5)

const row = {
  type: 'lintelRow',
  edge: 1,
  ...garden(20.1),
  eaves: 5.4,
  ridge: 7.1,
  depth: 6.5,
  wall: soot,
  cover: 'slate:#5f6063',
  arch: 'flared',
  upperArch: 'flat',
  lintel: 'render:#ebe9e2',
  sill: '#e9e7e0',
  heads: [2.4, 5.02],
  tall: [1.62, 1.5],
  panes: [2, 1],
  lower: [[0.69, 1, 1]],
  upperWindows: [[0.69, 0.92, 1]],
  stackWall: 'gault:#8d7e60',
  stackRows: 1,
  stackHigh: 1.25,
  pots: 4,
  potColour: '#c4a26b',
} as const satisfies Omit<NonNullable<StreetStudy['homes']>[number], 'homes'>

/** Pale terrace of 2005 with stone rings round red doors. */
const modern = {
  type: 'roundDoorRow',
  edge: 1,
  wall: 'gault:#d6c29d',
  cover: 'slate:#67686b',
  trim: '#eceae4',
  gutter: '#2b2c2e',
  frame: '#f3f2ee',
  sill: '#dcc9a5',
  arch: 'flat',
  lintel: 'render:#e0cda8',
  upperArch: 'gauged',
  upperLintel: 'gault:#dac7a3',
  doorLintel: false,
  ring: 'render:#e4d3b1',
  imposts: '#e4d3b1',
  doorStyle: 'long',
  keystone: true,
  paint: '#8e2229',
  panes: [2, 1],
  heads: [2.38, 5.2],
  tall: [1.5, 1.35],
  stack: 'none',
  outrigger: false,
  garden: 'paved',
} as const satisfies Omit<NonNullable<StreetStudy['homes']>[number], 'homes'>
const slot: [number, number, number, number, number] = [0.085, 0.36, 1, 2.3, 0.75]

export default {
  tarmac: true,
  footway: 1.65,
  // By the party wall of 108 and 108a, seen in 2019.
  posts: [[0, 1, 63.9, 'pole']],
  // Seen in the same place in 2019 and 2024. The number of cars is an estimate.
  parking: [
    [0, 7.6, -2.45, 2],
    [0, 12.8, -2.45, 1],
    [0, 17.9, -2.45, 4],
    [0, 28.4, -2.45, 3],
    [0, 33.7, -2.45, 5],
    [0, 39.1, -2.45, 0],
    [0, 49.8, -2.45, 6],
    [0, 55, -2.45, 1],
    [0, 63.4, -2.45, 3],
    [0, 73.2, -2.45, 2],
    [0, 78.5, -2.45, 4],
    [0, 84.2, -2.45, 0],
  ],
  homes: [
    // The corner of Sleaford Street, twice as deep as the others.
    {
      ...row,
      homes: [
        [
          'w67660195',
          'L',
          {
            ...garden(8),
            wall: yellow,
            paint: '#26384d',
            stack: 'both',
            rear: [5.3, 6.6, 'gable'],
            walls: {
              left: {
                lower: [[0.3, 0.9, 1]],
                upper: [[0.3, 0.85, 1]],
              },
            },
          },
        ],
        ['w67660170', 'L', { ...garden(13), paint: '#7d3a2c', ...rooms([0, 5], 0) }],
        [
          'w67660208',
          'R',
          { ...garden(15), wall: yellow, paint: '#e6e4dc', panes: one, ...rooms([0, 2.2], [0, 2.9]) },
        ],
        ['w67660178', 'L', { wall: brown, ...ochre, paint: '#2c4437', ...rooms([0, 2.8], 0) }],
        ['w67660217', 'R', { ...over(cream, '#e6dcc8'), paint: '#33475a', ...rooms(0, [3.7, 0]) }],
        ['w67660191', 'L', { wall: olive, paint: '#1f2123', scraper: true, ...rooms([3.4, 0], [4.2, 0]) }],
        ['w67660167', 'L', { paint: '#8f9a83', ...rooms(0, [0, 2.2]) }],
        [
          'w67660213',
          'R',
          {
            wall: brown,
            ...plainTop('gault:#ab9469'),
            paint: '#eceae5',
            panes: one,
            ...rooms([0, 7], [4.5, 0]),
          },
        ],
        ['w67660187', 'L', { wall: brown, ...ochre, paint: '#3d2f26', ...rooms([3.8, 0], [2, 1.8]) }],
        ['w67660227', 'R', { ...over(white, '#eceae4'), paint: '#6f8796', ...rooms(0, [3.6, 0]) }],
        ['w67660202', 'L', { ...over(cream, '#e8dfcd'), paint: '#7c2a28', ...rooms([3.8, 0], [3.8, 0]) }],
        [
          'w67660221',
          'R',
          { ...over(white, '#efede7'), paint: '#24372e', panes: one, ...rooms([0, 2.8], [0, 2.8]) },
        ],
        ['w67660197', 'L', { wall: olive, paint: '#1f2f49', loft: ['light'], ...rooms([1.6, 1.5], [3.6, 0]) }],
        ['w67660173', 'R', { wall: yellow, paint: '#5b3a28', scraper: true, outrigger: false }],
        [
          'w67660211',
          'L',
          { ...over(tan, '#ddd0b5'), paint: '#ebe9e3', panes: one, ...rooms([4, 0], [1.5, 1.8]) },
        ],
        ['w67660193', 'R', { paint: '#3f6a78', outrigger: false }],
        ['w67660168', 'L', { wall: brown, paint: '#1f2123', ...rooms([0, 3.1], 0) }],
        ['w67660206', 'R', { wall: yellow, paint: '#4d7ba0', outrigger: false }],
        [
          'w67660181',
          'L',
          {
            ...over(pink, '#eadfd4'),
            plinth: 'painted:#ddcfc3',
            paint: '#6d3426',
            ...rooms([0, 2.8], [0, 2.8]),
          },
        ],
        [
          'w67660215',
          'R',
          {
            wall: brown,
            paint: '#8cc9a4',
            door: 0.62,
            // The small one over the door is new.
            upperWindows: [
              [0.72, 0.95, 1],
              [0.19, 0.85, 1, 5.02, 1],
            ],
            scraper: true,
            ...rooms(0, [0, 2.5]),
          },
        ],
        [
          'w67660189',
          'L',
          {
            wall: yellow,
            paint: '#edecea',
            // The iron gate of the passage to the gardens stands between the doors.
            door: 1.62,
            lower: [
              [0.755, 1.12, 1],
              [0.115, 0.88, 0],
            ],
            upperWindows: [[0.755, 1.08, 1]],
            storePaint: '#1b1c1e',
            scraper: true,
            ...rooms(0, [0, 3.3]),
          },
        ],
        [
          'w67660165',
          'R',
          {
            wall: brown,
            ...ochre,
            ...plainTop('gault:#ad966b'),
            sill: '#b9a27a',
            paint: '#97a58c',
            doorStyle: 'long',
            scraper: true,
            ...rooms([0, 2.5], [3.7, 0]),
          },
        ],
        [
          'w67660204',
          'L',
          {
            wall: yellow,
            ...ochre,
            ...plainTop('gault:#cdb37b'),
            paint: '#74291f',
            loft: ['light'],
            lower: [[0.62, 0.9, 1]],
            upperWindows: [[0.62, 0.85, 1]],
            ...rooms([0, 3.2], [0, 3.2]),
          },
        ],
        ['w67660185', 'R', { wall: olive, ...grey, paint: '#3a4a36', ...rooms([0, 3.2], [3.2, 0]) }],
        [
          'w67660225',
          'L',
          {
            wall: olive,
            lintel: 'render:#b0573a',
            upperLintel: 'gault:#ad9c70',
            reveals: '#e3d6cb',
            sill: '#b0573a',
            paint: '#e7e3da',
            ...rooms([3.4, 0], [1.6, 3.4]),
          },
        ],
        ['w67660200', 'R', { wall: brown, paint: '#26384d', panes: one, ...rooms(0, [0, 5.5]) }],
        ['w67660176', 'L', { ...over(cream, '#e8e0d0'), paint: '#2b4537', ...rooms(0, [0, 2.5]) }],
        [
          'w67660209',
          'R',
          {
            ...over(cream, '#ece6da'),
            paint: '#f0eee8',
            upperWindows: [
              [0.7, 0.92, 1],
              [0.2, 0.8, 1],
            ],
            ...rooms([0, 1.8], [0, 1.8]),
          },
        ],
        [
          'w67660183',
          'L',
          { wall: brown, depth: 6.7, ...short, paint: '#7f2b2b', ...rooms([0, 2.6], [0, 2.6]) },
        ],
        [
          'w67660223',
          'R',
          {
            ...over(white, '#eeece6'),
            depth: 6.7,
            ...short,
            paint: '#1f2f49',
            panes: one,
            ...rooms([2.9, 0], [2.9, 0]),
          },
        ],
        [
          'w67660199',
          'L',
          { ...over(cream, '#e6ddcb'), depth: 6.7, ...short, paint: '#5f8c98', ...rooms([3, 0], [3, 0]) },
        ],
        ['w67660180', 'R', { depth: 6.7, ...short, paint: '#2d2a28', scraper: true, ...rooms([3, 0], [3, 0]) }],
        [
          'w67660220',
          'L',
          { wall: yellow, depth: 6.7, ...short, paint: '#5a6b4f', ...rooms([3.4, 0], [3.4, 0]) },
        ],
        [
          'w67660196',
          'R',
          { ...over(white, '#eceae4'), depth: 6.7, ...short, paint: '#a03a30', ...rooms([3.3, 0], [3.3, 0]) },
        ],
        [
          'w67660171',
          'L',
          { wall: brown, ...ochre, depth: 6.7, ...short, paint: '#e7e5de', panes: one, ...rooms(0, [0, 2.8]) },
        ],
        ['w67660203', 'R', { depth: 6.7, ...short, paint: '#26384d', ...rooms([0, 3], [0, 3]) }],
        [
          'w67660179',
          'L',
          {
            wall: yellow,
            depth: 6.7,
            ...short,
            paint: '#1f2123',
            loft: ['light'],
            ...rooms([0, 3.1], [0, 3.1]),
          },
        ],
        [
          'w67660218',
          'R',
          { ...over(tan, '#d8c9a8'), depth: 6.7, ...short, paint: '#2c4437', ...rooms([0, 3.2], [0, 4.8]) },
        ],
        [
          'w67660192',
          'L',
          { wall: olive, depth: 6.7, ...short, paint: '#8a4a2c', scraper: true, ...rooms([3.8, 0], [3.8, 0]) },
        ],
        [
          'w67660175',
          'R',
          { ...over(white, '#edebe5'), depth: 6.7, ...short, paint: '#9fb4be', ...rooms([0, 2.8], 0) },
        ],
        [
          'w67660214',
          'L',
          { wall: brown, depth: 6.7, ...short, paint: '#3b5a75', ...rooms([0, 3.2], [0, 3.2]) },
        ],
        [
          'w67660188',
          'R',
          {
            wall: olive,
            depth: 6.7,
            ...short,
            paint: '#a4552a',
            doorStyle: 'plank',
            scraper: true,
            ...rooms([0, 3.1], [0, 3.1]),
          },
        ],
        [
          'w67660228',
          'L',
          {
            wall: olive,
            depth: 6.7,
            ...short,
            paint: '#a4552a',
            doorStyle: 'plank',
            scraper: true,
            loft: ['light'],
            ...rooms([0, 2.8], [0, 2.8]),
          },
        ],
        // New windows in plastic, and a door with a round light in it.
        [
          'w67660182',
          'R',
          {
            wall: olive,
            ...plainTop('gault:#ad9d72'),
            depth: 6.7,
            ...short,
            paint: '#f1f1ee',
            doorStyle: 'fan',
            glazing: 'plain',
            panes: one,
            sill: '#a99c7a',
            ...rooms([0, 3.3], [0, 3.3]),
          },
        ],
        [
          'w67660222',
          'L',
          {
            ...over(white, '#efeeea'),
            depth: 6.7,
            ...short,
            paint: '#e0b22c',
            doorStyle: 'half',
            ...rooms([0, 3.9], [0, 3.9]),
          },
        ],
        ['w67660198', 'R', { depth: 6.7, ...short, paint: '#24372e', ...rooms([2, 0], [2, 0]) }],
        [
          'w67660174',
          'L',
          { wall: yellow, depth: 6.7, ...short, paint: '#7c2a28', panes: one, ...rooms([0, 2.9], [0, 2.9]) },
        ],
        [
          'w67660219',
          'R',
          { wall: brown, depth: 6.7, ...short, paint: '#dfe0d8', ...rooms([3.2, 0], [0, 2.7]) },
        ],
        [
          'w67660194',
          'L',
          { ...over(cream, '#e6dcc8'), depth: 6.7, ...short, paint: '#33475a', ...rooms([0, 2.7], [0, 2.7]) },
        ],
        // Its chimney stands over the door.
        [
          'w67660169',
          'L',
          {
            depth: 6.7,
            ...short,
            stack: 'door',
            paint: '#1c1d20',
            doorStyle: 'long',
            panes: one,
            ...rooms([0, 2.8], [0, 2.8]),
          },
        ],
      ],
    },
    // Two taller homes with small panes. Their white heads are slightly curved.
    {
      ...row,
      eaves: 6,
      ridge: 7.7,
      depth: 6.7,
      wall: 'gault:#7d7260',
      sides: tan,
      stackWall: 'gault:#7b7060',
      potColour: '#8c4a35',
      arch: 'segment',
      upperArch: 'segment',
      heads: [2.55, 5.5],
      panes: [3, 2],
      pots: 3,
      homes: [
        ['w134528846', 'R', { paint: '#7f9fd0', ...rooms(0, [4, 0]) }],
        ['w134528845', 'L', { paint: '#eeedea', ...rooms([4.3, 0], 0) }],
      ],
    },
    // Built in 2005. Two of them have an attic under a higher ridge.
    {
      ...modern,
      eaves: 5.7,
      ridge: 8.4,
      depth: 7.6,
      rear: false,
      homes: [
        // It touches 99b, where the map has a gap.
        [
          'w67660207',
          'R',
          {
            stretch: [0.8, 0],
            door: 1.45,
            stack: 'far',
            pots: 2,
            stackRows: 1,
            stackWall: 'brick:#9a6248',
            stackHigh: 0.7,
            lower: [slot, [0.78, 1, 1]],
            upperWindows: [
              [0.24, 0.75, 1, 5.2, 1.1],
              [0.78, 1, 1],
            ],
            add: [
              { at: [0, 2.6, 7.6, 10.1], wing: 3 },
              { at: [2.6, 5.2, 7.6, 10.6], wing: [5.2, 6.2, 'gable'] },
            ],
          },
        ],
        [
          'w67660177',
          'L',
          {
            paint: '#b3202a',
            door: 1.45,
            stack: 'far',
            pots: 1,
            stackRows: 1,
            stackWall: 'gault:#b9a47c',
            stackHigh: 0.6,
            lower: [slot, [0.7, 1.3, 1]],
            upperWindows: [
              [0.24, 0.75, 1, 5.2, 1.1],
              [0.7, 1.2, 1],
            ],
            add: [{ at: [0, 2.5, 7.6, 9.8], wing: [5.2, 6.2, 'gable'] }],
          },
        ],
        [
          'w134504224',
          'R',
          {
            door: 1.3,
            porchSize: [1.3, 0.22],
            lower: [[0.74, 1.35, 1]],
            upperWindows: [
              [0.22, 1.3, 1],
              [0.74, 1.35, 1],
            ],
            add: [{ at: [2.9, 5.8, 7.6, 10.1], wing: [4.8, 5.8, 'gable'] }],
          },
        ],
      ],
    },
    {
      ...modern,
      eaves: 5.6,
      ridge: 7.9,
      depth: 9.6,
      ...garden(10.5),
      lower: [[0.7, 1.1, 1]],
      upperWindows: [
        [0.22, 0.75, 1, 5.2, 1.1],
        [0.7, 1.1, 1],
      ],
      homes: [
        ['w67660216', 'R', rooms([0, 3.9], [0, 3.9])],
        ['w134504230', 'L'],
        ['w67660190', 'R', { paint: '#26384d', ...rooms([4.1, 0], [4.1, 0]) }],
        ['w134504228', 'L', { paint: '#26384d' }],
        ['w67660166', 'R', rooms([4.1, 0], [4.1, 0])],
        ['w134504226', 'L'],
        ['w67660212', 'R', { paint: '#2c4437', ...rooms([4.4, 0], [4.4, 0]) }],
        ['w134504223', 'L', { paint: '#2c4437', ...rooms([2.2, 0], 0) }],
      ],
    },
    // The end of the old terrace. The map has the low rooms behind these homes.
    {
      ...row,
      ...garden(11),
      eaves: 5.3,
      ridge: 6.9,
      depth: 7,
      heads: [2.4, 4.95],
      rear: [2.4, 3.1],
      homes: [
        ['w67660186', 'R', { wall: brown, paint: '#26384d' }],
        ['w67660226', 'L', { paint: '#e4e4df', panes: one }],
        ['w67660201', 'R', { ...over(white, '#eceae4'), paint: '#24372e' }],
        ['w67660172', 'L', { wall: olive, ...ochre, paint: '#7c2a28', scraper: true }],
        ['w67660210', 'R', { wall: yellow, paint: '#1f2123', loft: ['light'] }],
        ['w67660184', 'L', { ...over(cream, '#e6dcc8'), paint: '#5f8c98', panes: one }],
        ['w67660224', 'R', { paint: '#5b3a28', scraper: true }],
        ['w67660205', 'L', { wall: brown, sides: 'gault:#6a5d4b', walls: { right: {} }, paint: '#33475a' }],
      ],
    },
    // Garages on both sides of a small court.
    {
      type: 'garage',
      road: 'w1246235170',
      eaves: 2.6,
      ridge: 4.4,
      roof: 'gable',
      wall: 'gault:#b39f78',
      cover: 'slate:#66676a',
      paint: '#e4e3dd',
      homes: [
        ['w134531756', 'CCC', { edge: 0 }],
        ['w134531758', 'CCC', { edge: 2 }],
      ],
    },
  ],
} satisfies StreetStudy
