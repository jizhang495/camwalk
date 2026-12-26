import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// York Terrace, 2 to 44 and 1 to 35, the cottages 27, 27a and 28 of Abbey Walk, and three pairs
// at the bend of York Street.
//
// Measured: eaves, ridges, depths and the rooms behind, from the Environment Agency 1 m
// height survey flown on 11 December 2019. It lies 2.3 m further north along the street
// than the mapped outlines, which are kept.
// Seen, all for looking only: 16 to 22 in https://www.rightmove.co.uk/properties/161946581
// (2025), 22 to 34 in .../165255098 (2025), 24 to 30 in .../172015292 (2026), 30 to 34 in
// .../149308616 (2024), 23 to 29 in .../168476345 (2025) and .../150158363 (2024). The end
// wall of 2 is in https://www.geograph.org.uk/photo/6682819 (2020), and the first pair at the
// bend in https://www.geograph.org.uk/photo/4868858 (March 2016).
// The kerbs, the yellow lines and the garden wall south of 2 are in places/yorkTerrace.ts.
// Estimates: bricks, paint and doors of 2 to 14, 36 to 44, 1 to 15 and 31 to 35, and the
// fronts of the three cottages in Abbey Walk. The chimneys give the door sides up to 15.

const soot = 'gault:#9a8a66',
  brown = 'gault:#a18a61',
  yellow = 'gault:#c9b27c'
const white = 'painted:#eceae4',
  cream = 'painted:#e6dcc8'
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

/**
 * Boarded gardens behind. They meet those of York Street on a line which the survey shows 31 m west of
 * its middle, so they grow 13 cm shorter from house to house. Those of 2 to 6 end at the gardens of Sleaford Street.
 * On the west side the survey shows a hedge about 8 m behind 23 to 35 and 6 m behind the back rooms of 1 to 15.
 */
const garden = (deep: number, shed = false): HomeChange => ({
  yard: { deep, kind: 'fence', high: 1.7, gate: 'none', shed },
})

/** One long stone head lies over the two doors of a pair. */
const row = {
  type: 'lintelRow',
  eaves: 5.3,
  ridge: 7.2,
  depth: 6.9,
  wall: soot,
  cover: 'slate:#5f6063',
  arch: 'flat',
  lintel: 'render:#eceae3',
  sill: '#e9e7e0',
  gutter: '#232426',
  heads: [2.42, 5],
  tall: [1.62, 1.45],
  panes: [2, 1],
  lower: [[0.67, 1, 1]],
  upperWindows: [[0.67, 0.92, 1]],
  stackWall: 'gault:#978661',
  stackHigh: 1.25,
  pots: 4,
  potColour: '#c9a56c',
} as const satisfies Omit<NonNullable<StreetStudy['homes']>[number], 'homes'>

/** Mottled bricks and red-brown woodwork of about 1990, behind small beds. */
const modern = {
  type: 'roundDoorRow',
  edge: 1,
  eaves: 5.5,
  ridge: 8.2,
  depth: 9.4,
  setBack: 2.9,
  stretch: [0, 0, 0, 2],
  wall: 'gault:#b9a98a',
  cover: 'slate:#6c6e71',
  trim: '#6a3a30',
  gutter: '#6a3a30',
  frame: '#54241f',
  sill: '#c4b594',
  arch: 'segment',
  lintel: 'gault:#c4b087',
  upperArch: 'gauged',
  upperLintel: 'gault:#b9a98a',
  doorLintel: false,
  ring: 'render:#cfc6b2',
  imposts: '#cfc6b2',
  keystone: false,
  paint: '#6a2621',
  panes: [1, 1],
  heads: [2.3, 5.05],
  tall: [1.35, 1.15],
  lower: [[0.68, 1.05, 1]],
  upperWindows: [[0.6, 1, 1]],
  stackWall: 'gault:#b3a27f',
  stackHigh: 0.8,
  pots: 0,
  outrigger: false,
  garden: 'open',
  drive: 'full',
  paving: 'tarmac',
  ...garden(8.2),
} as const satisfies Omit<NonNullable<StreetStudy['homes']>[number], 'homes'>
/** Two windows on each floor in the wider ones. */
const wide: HomeChange = {
  lower: [
    [0.42, 1, 1],
    [0.8, 1, 1],
  ],
  upperWindows: [
    [0.25, 1, 1],
    [0.75, 1, 1],
  ],
}

export default {
  tarmac: true,
  footway: 1.5,
  // Seen across from 28 in 2025. The lamp is an estimate, one more stands in places/yorkTerrace.ts.
  posts: [
    [0, -1, 88.4, 'pole'],
    [0, -1, 112, 'lamp'],
  ],
  // Cars stand along the east side only, here between the pairs of doors. Their number is an estimate.
  parking: [
    [0, 18.4, 0.27, 1],
    [0, 29.3, 0.25, 4],
    [0, 37.2, 0.26, 0],
    [0, 44.6, 0.34, 3],
    [0, 52.4, 0.4, 5],
    [0, 60.6, 0.53, 2],
    [0, 69, 0.61, 4],
    [0, 77.2, 0.67, 1],
    [0, 86.6, 0.76, 6],
    [0, 94.4, 0.85, 0],
    [0, 102.7, 0.95, 3],
    [0, 111.6, 1.07, 5],
  ],
  homes: [
    // East side, one roof from the garden wall in the south to the flats.
    {
      ...row,
      edge: 3,
      // The mapped footway reaches into these fronts. The drawn one ends at them.
      footway: 2.9,
      homes: [
        [
          'w50920096',
          'R',
          {
            ...garden(9.4),
            sides: 'render:#e3d8bd',
            paint: '#26384d',
            walls: { right: { lower: [], upper: [] } },
            ...rooms([4, 0], [0, 6]),
          },
        ],
        ['w50920098', 'L', { ...garden(9.4), wall: yellow, paint: '#24372e', ...rooms([4, 0], [0, 2.5]) }],
        ['w50920101', 'R', { ...garden(9.4), paint: '#7c2a28', panes: one, ...rooms([0, 4.2], [4, 0]) }],
        [
          'w50920099',
          'L',
          { ...garden(28.45), wall: brown, paint: '#1f2123', scraper: true, ...rooms([3.6, 0], 0) },
        ],
        ['w50920100', 'R', { ...garden(28.32, true), wall: yellow, paint: '#e6e4dc', ...rooms(0, [0, 4.2]) }],
        ['w50920105', 'L', { ...garden(28.2), coat: cream, paint: '#33475a', panes: one, ...rooms([4, 0], 0) }],
        ['w50920107', 'R', { ...garden(28.07), paint: '#5a6b4f', ...rooms([0, 3], [0, 3]) }],
        [
          'w50920108',
          'L',
          { ...garden(27.95, true), paint: '#9aa39a', loft: ['lights'], panes: one, ...rooms([0, 1.8], 0) },
        ],
        [
          'w50920110',
          'R',
          {
            ...garden(27.82),
            paint: '#1c2238',
            frame: '#1c2238',
            sill: '#ece9e2',
            loft: ['lights'],
            ...rooms([3.8, 0], [3.8, 0]),
          },
        ],
        ['w50920111', 'L', { ...garden(27.7), paint: '#8f9c98', scraper: true, outrigger: false }],
        [
          'w50920112',
          'R',
          {
            ...garden(27.57),
            coat: 'painted:#dccbc0',
            lintel: 'render:#eceae3',
            paint: '#f0eeea',
            panes: [2, 2],
            ...rooms([0, 3.2], [0, 3.4]),
          },
        ],
        [
          'w50920113',
          'L',
          { ...garden(27.45, true), wall: yellow, paint: '#b0202a', ...rooms([3.6, 0], [0, 3.1]) },
        ],
        // The way through to the gardens is open and has no gate. A low room behind it is left out,
        // so that it stays clear.
        [
          'w50920094',
          'R',
          {
            ...garden(27.32),
            wall: yellow,
            upper: 'render:#cdb68b',
            split: 2.75,
            paint: '#5f9a4c',
            door: 1.68,
            lower: [[0.76, 1, 1]],
            upperWindows: [[0.62, 0.92, 1]],
            passage: [0.115, 0.85],
            panes: one,
            ...rooms([4.6, 0], 0),
          },
        ],
        [
          'w50920122',
          'L',
          {
            ...garden(27.2, true),
            wall: yellow,
            paint: '#1f9a7c',
            doorStyle: 'fan',
            scraper: true,
            ...rooms([3.6, 0], [0, 3.6]),
          },
        ],
        [
          'w50920124',
          'R',
          {
            ...garden(27.07),
            wall: yellow,
            plinth: 'painted:#eceae4',
            paint: '#2f6485',
            ...rooms([0, 3.8], [4, 0]),
          },
        ],
        [
          'w50920125',
          'L',
          {
            ...garden(26.95),
            coat: white,
            lintel: 'render:#eceae4',
            plinth: 'painted:#26282a',
            paint: '#1f5a34',
            ...rooms([4, 0], 0),
          },
        ],
        [
          'w50920127',
          'R',
          {
            ...garden(26.82),
            wall: white,
            upper: yellow,
            split: 2.72,
            sides: yellow,
            paint: '#6ba57c',
            panes: [2, 2],
            ...rooms([3.3, 0], [3.8, 0]),
          },
        ],
        ['w50920129', 'L', { ...garden(26.7), paint: '#26384d', ...rooms([4.4, 0], 0) }],
        [
          'w50920131',
          'R',
          { ...garden(26.57), wall: brown, paint: '#8a2c28', panes: one, ...rooms([0, 3.6], [0, 2.5]) },
        ],
        ['w50920132', 'L', { ...garden(26.45), wall: yellow, paint: '#5f8c98', ...rooms([5, 0], [4.6, 0]) }],
        ['w50920134', 'R', { ...garden(26.32), coat: white, paint: '#1f2123', ...rooms([0, 3.1], [0, 3.5]) }],
        ['w50920136', 'L', { ...garden(26.2), wall: brown, paint: '#2c4437', ...rooms([3.8, 0], 0) }],
      ],
    },
    // West side, the older row. Its backs with two floors fill the rest of the outlines.
    {
      ...row,
      edge: 1,
      eaves: 5.6,
      ridge: 8.1,
      depth: 8,
      wall: yellow,
      heads: [2.5, 5.25],
      tall: [1.7, 1.55],
      outrigger: false,
      ...garden(14),
      rear: [4.9, 6, 'shed'],
      homes: [
        ['w50916641', 'L', { paint: '#26384d' }],
        ['w50916642', 'R', { wall: brown, paint: '#7c2a28' }],
        ['w50916643', 'L', { coat: cream, paint: '#24372e', panes: one }],
        ['w50916644', 'R', { paint: '#e6e4dc' }],
      ],
    },
    {
      ...row,
      edge: 1,
      eaves: 5.5,
      ridge: 8.1,
      depth: 8.6,
      wall: yellow,
      heads: [2.5, 5.2],
      tall: [1.7, 1.55],
      outrigger: false,
      ...garden(13),
      rear: [4.9, 5.9, 'shed'],
      homes: [
        ['w50916640', 'L', { wall: brown, paint: '#1f2123' }],
        ['w50916639', 'R', { paint: '#5a6b4f', panes: one }],
        ['w50916637', 'L', { paint: '#33475a' }],
      ],
    },
    // 21 is an address and an outline in the map only. Nothing stood there in the survey of 2019,
    // so this low range of garages is an estimate.
    { type: 'garage', edge: 1, eaves: 2.4, ridge: 2.4, wall: 'gault:#b9a98a', homes: [['w50920104', 'LLL']] },
    // The newer row stands behind the front of its outlines and runs on behind them.
    {
      ...modern,
      homes: [
        ['w50920091', 'L'],
        ['w50920114', 'L', { stack: 'none' }],
        ['w50920115', 'L', { loft: ['lights'] }],
        ['w50920116', 'L', { stack: 'none' }],
      ],
    },
    {
      ...modern,
      homes: [
        ['w50920117', 'L', wide],
        ['w50920119', 'L', { ...wide, stack: 'none' }],
      ],
    },
    { ...modern, ridge: 8.3, depth: 8.6, stretch: [0, 0, 0, 0.9], homes: [['w50920121', 'L', wide]] },
    // Abbey Walk 27, 27a and 28, from their roofs only.
    {
      type: 'cottage',
      road: 'w3987017',
      wall: white,
      cover: 'slate:#5f6063',
      glazing: 'sash',
      lower: [[0.66, 1, 1]],
      upperWindows: [
        [0.24, 0.85, 1],
        [0.74, 0.85, 1],
      ],
      garden: 'paved',
      homes: [
        // Its east third is one storey, and the yard behind is open.
        [
          'w134531014',
          'R',
          {
            edge: 4,
            eaves: 5,
            ridge: 7.5,
            depth: 5.5,
            main: [2.5, 6.5],
            side: [2.6, 3.2, 'flat'],
            rear: false,
            lower: [[0.45, 0.9, 1]],
            upperWindows: [
              [0.45, 0.85, 1],
              [0.14, 0.75, 1],
            ],
            paint: '#2c4437',
          },
        ],
        ['w134531015', 'L', { edge: 2, eaves: 5.2, ridge: 6.4, wall: cream, paint: '#26384d' }],
      ],
    },
    {
      type: 'infill',
      road: 'w3987017',
      edge: 2,
      eaves: 5.3,
      ridge: 8.2,
      wall: 'gault:#c3ad80',
      cover: 'slate:#67686b',
      garden: 'paved',
      homes: [
        [
          'w134531009',
          'L',
          {
            paint: '#3a4a36',
            // Abbey Court runs through the middle of this outline on the map, and the survey shows one
            // roof over it. So the way in is taken for an archway. Its width and height are estimates.
            passage: [0.5, 2],
            door: 0.95,
            lower: [[0.86, 0.8, 1]],
            upperWindows: [
              [0.2, 1, 2],
              [0.5, 1, 2],
              [0.8, 1, 2],
            ],
          },
        ],
      ],
    },
    // Three pairs of one estate of the late 1980s, two homes in each outline.
    {
      type: 'infill',
      road: 'w3987016',
      edge: 3,
      eaves: 5.3,
      ridge: 7.7,
      wall: 'gault:#b39a6c',
      cover: 'concrete:#51463f',
      crest: '#4c423c',
      trim: '#5a4434',
      gutter: '#3a332e',
      porch: 'lean',
      paint: '#4b3a2f',
      lower: [[0.62, 1.55, 2]],
      patches: [[0.62, 1.55, 0.55, 0.85, 'brick:#8f5b47']],
      upperWindows: [
        [0.22, 0.9, 1],
        [0.68, 1.25, 2],
      ],
      garden: 'hedge',
      // The street bends in front of the hedges.
      footway: 4.75,
      drive: 'none',
      homes: [
        ['w134662690', 'LR'],
        // At the turn the hedges sit back from the tarmac. Carry both paths to its edge.
        ['w134662674', 'LR', { crossing: 4.43 }],
        ['w134662681', 'LR'],
      ],
    },
  ],
} satisfies StreetStudy
