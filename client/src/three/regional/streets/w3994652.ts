import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Manhattan Drive: stepped terraces of a riverside estate of 1965, the year given by the agents.
// White render below, shiplap boards or hexagonal hanging tiles above, brick piers between the homes, a
// narrow stair window over each door and one stack on each ridge.
//
// Seen, for looking only:
// 34 to 30 and the row beyond in https://www.geograph.org.uk/photo/5810684 (John Sutton, 17 June 2018)
// 12 to 20 in https://www.rightmove.co.uk/properties/167621066 (30 September 2025) and /152066879
// 1 to 5 in https://www.onthemarket.com/details/12539633, 3 to 9 in https://www.rightmove.co.uk/properties/148366547
// 11 and 15 with the green before them in https://www.rightmove.co.uk/properties/88909533 (26 May 2026)
// a middle house with boards on both sides in https://www.rightmove.co.uk/properties/162533201 (29 October 2025),
// taken to be 23, and a grey one below a taller neighbour in https://www.onthemarket.com/details/19021003, taken
// to be 19. Both follow from the steps between the houses.
// Measured: eaves, ridges and the depth of the roofs, from the Environment Agency 1 m height survey flown
// on 11 December 2019. The odd side stands more than a metre behind its outlines there.
// Estimates: the cladding of 2 to 10, 17, 20 to 28 and 32, most door colours, and all rear walls.
type Piece = NonNullable<HomeChange['add']>[number]
type Patches = NonNullable<HomeChange['patches']>

const buff = 'brick:#a98250',
  russet = 'brick:#865a49',
  boards = 'board:#e9eae7',
  tiles = 'tile:#a55f46',
  grey = 'tile:#8b8479',
  render = 'render:#eceae4'

/** Brick piers at the party walls, up to the gutter, and the white strip under the stair window. */
const piers = (brick: string): Patches => [
  [0.024, 0.23, 0, 5.2, brick as 'brick'],
  [0.976, 0.23, 0, 5.2, brick as 'brick'],
  [0.128, 0.56, 2.62, 3.9, render],
]
/** Shade under the lap of each board, right of the stair window. */
const laps: Patches = Array.from({ length: 15 }, (_, i) => [
  0.57,
  3.72,
  2.69 + i * 0.172,
  2.705 + i * 0.172,
  'board:#a3a5a4',
])
const house: HomeChange = {
  wall: render,
  sides: buff,
  upper: boards,
  split: 2.62,
  panels: 'render:#d9d7cf',
  panelFrom: 9,
  patches: [...piers(buff), ...laps],
  porch: 'none',
  door: 0.78,
  doorStyle: 'half',
  frame: '#f1f1ec',
  glazing: 'mixed',
  lower: [[0.7, 2.05, 2, 2.42, 2]],
  upperWindows: [
    [0.128, 0.42, 1, 5.02, 1.15],
    [0.7, 2, 2, 5.02, 1.2],
  ],
  heads: [2.42, 5.02],
  walls: {
    rear: {
      lower: [
        [0.3, 1.9, 2, 2.3, 2.1],
        [0.76, 1.2, 2],
      ],
      upper: [
        [0.3, 1.9, 2],
        [0.76, 1.5, 2],
      ],
    },
    left: {},
    right: {},
  },
  cover: 'concrete:#43362f',
  stackWall: 'brick:#84604b',
  stack: 'middle',
  pots: 1,
  stackHigh: 0.75,
  stackLong: 0.75,
  gutter: '#e4e3dd',
  rear: false,
  side: false,
  garden: 'beds',
  drive: 'none',
  paving: 'concrete',
  bins: true,
}
const red: HomeChange = { upper: tiles, patches: piers(buff) }
const redder: HomeChange = { upper: tiles, patches: piers(russet) }
const slated: HomeChange = { upper: grey, patches: piers(russet) }
/** Porch built out over the door, under a lean-to in the tiles of the house. */
const porch = (to: number, out: number, wall: string, paint: `#${string}`): HomeChange => ({
  doorStyle: 'none',
  paint,
  add: [
    {
      at: [0.16, to, -out, 0],
      wing: {
        eaves: 2.25,
        ridge: 2.25 + out * 0.42,
        roof: 'lean',
        wall: wall as 'brick',
        walls: { front: { door: to > 2 ? 0.32 : 0.5 } },
      },
    } satisfies Piece,
  ],
})

export default {
  footway: 1.8,
  tarmac: true,
  // The lamp before 30 is seen. The others are estimates.
  posts: [
    [2, 1, 14, 'lamp'],
    [5, -1, 9, 'lamp'],
    [5, 1, 47, 'lamp'],
    [6, -1, 14, 'lamp'],
  ],
  // The photograph shows the even side full and double yellow lines opposite.
  parking: [
    [5, 11.5, 1.7, 5],
    [5, 17.4, 1.7, 1],
    [5, 28.6, 1.7, 3],
    [5, 34.4, 1.7, 0],
    [5, 40.2, 1.7, 6],
    [6, 3.4, 1.7, 2],
  ],
  homes: [
    // 10 to 2, each a step before or behind the next. They look north to the end of Belvoir Road.
    {
      type: 'steppedRow',
      ...house,
      edge: 2,
      eaves: 5.3,
      ridge: 7.2,
      depth: 9.6,
      garden: 'hedge',
      homes: [
        ['w578674144', 'L', { ...red, garden: 'beds' }],
        ['w578674145', 'L', { depth: 10.4, paint: '#7d2f2a' }],
        ['w578674146', 'L', { garden: 'open' }],
        ['w578674147', 'L', { ...red, paint: '#2f4a5a' }],
        ['w578674148', 'L', { garden: 'beds', paint: '#e8e6df' }],
      ],
    },
    // 20 to 12. 18 and 12 have porches of their own.
    {
      type: 'steppedRow',
      ...house,
      edge: 1,
      eaves: 5.2,
      ridge: 6.9,
      depth: 8.7,
      lower: [[0.7, 2.05, 2, 2.42, 1.85]],
      homes: [
        ['w578674154', 'L', { paint: '#ddd9cf' }],
        [
          'w578674155',
          'L',
          {
            ...porch(1.95, 2.1, render, '#7f9484'),
            upper: render,
            patches: piers(buff),
            upperWindows: [[0.7, 2, 2, 5.02, 1.2]],
          },
        ],
        ['w578674156', 'L', { ...red, paint: '#4c5967', paving: 'flags' }],
        ['w578674157', 'L', { paint: '#eeede8' }],
        ['w578674160', 'L', { ...porch(2.3, 1.5, 'brick:#b98a4c', '#e6e5df') }],
      ],
    },
    // 28 to 22, a step nearer to the road. The council's May 2026 plan
    // (sheet 69) places 22 on the west side at the step back towards 20.
    // https://www.cambridge.gov.uk/media/pzxaave0/tree-work-schedule-2571-west-chesterton-cambridge-city-council.pdf#page=73
    {
      type: 'steppedRow',
      ...house,
      eaves: 5.2,
      ridge: 6.85,
      depth: 8.7,
      homes: [
        ['w578674151', 'L', { edge: 1, garden: 'hedge', paint: '#38424c' }],
        ['w578674152', 'L', { edge: 1, ...red }],
        ['w578674153', 'L', { edge: 1, paint: '#7b8f9c' }],
        [
          'w578674159',
          'L',
          {
            edge: 3,
            ...red,
            // The 26 cells over the north wing (EA TL4555, P_10771)
            // show two slopes from front to back. The 3.18 m front
            // stands 0.72–0.92 m back, meeting the roof at 5.11–5.20 m.
            // Street View, October 2024, looking west: two storeys,
            // white boards and a window above, small roof light near
            // the lower ridge. The brick finish and window are estimates.
            // https://www.google.com/maps/@?api=1&map_action=pano&pano=wZ48BuxkxrS0JIDxHjqA7A&heading=253&pitch=10&fov=88
            side: { eaves: 4.8, ridge: 6.7, roof: 'gable', wall: buff },
            rear: { eaves: 2.4, wall: buff },
            garden: 'hedge',
          },
        ],
      ],
    },
    // 34 to 30. 34 has a tall white porch with a slot of glass under its roof.
    {
      type: 'steppedRow',
      ...house,
      edge: 1,
      eaves: 5.2,
      ridge: 6.9,
      depth: 8.6,
      homes: [
        [
          'w578674158',
          'L',
          { ...porch(1.75, 2.2, render, '#1f5a50'), upperWindows: [[0.68, 2, 2, 5.02, 1.2]] },
        ],
        ['w578674150', 'L', { paint: '#e9e7df' }],
        ['w578674149', 'L', { ...red, garden: 'hedge' }],
      ],
    },
    // 1 to 5, red tiles behind a clipped hedge at the corner of Midsummer Meadows.
    {
      type: 'steppedRow',
      ...house,
      ...red,
      edge: 3,
      eaves: 5.5,
      ridge: 7.3,
      setBack: 1.2,
      depth: 10,
      garden: 'hedge',
      homes: [
        ['w578674167', 'L', { paint: '#26272a', plot: 4 }],
        ['w578674168', 'L', { paint: '#9a2a2c', plot: 5 }],
        ['w578674172', 'L', { paint: '#eeede8', garden: 'open', bins: false, depth: 9.7 }],
      ],
    },
    // 7 to 11, white boards behind the shared green, which places/manhattanDrive.ts furnishes. 11 has a low
    // white porch.
    {
      type: 'steppedRow',
      ...house,
      edge: 3,
      eaves: 5.45,
      ridge: 7.2,
      setBack: 1.2,
      depth: 9.5,
      footway: 9.6,
      crossing: 4.75,
      homes: [
        ['w578674165', 'L', { paint: '#1d2126' }],
        ['w578674166', 'L', { paint: '#eeede8' }],
        ['w578674171', 'L', { ...porch(1.8, 1.4, render, '#5b3526') }],
      ],
    },
    // 15 to 19 in redder brick, forward of the green. 17 and 19 have grey tiles.
    {
      type: 'steppedRow',
      ...house,
      sides: russet,
      patches: [...piers(russet), ...laps],
      edge: 3,
      eaves: 5.45,
      ridge: 7.2,
      setBack: 1,
      depth: 9.5,
      garden: 'hedge',
      homes: [
        ['w578674163', 'L', { ...redder, paint: '#e8e6df' }],
        ['w578674164', 'L', { ...slated, paint: '#5a3a30' }],
        ['w578674170', 'L', { ...slated, paint: '#2b7f92', garden: 'open' }],
      ],
    },
    // 21 to 25, another step forward. Gravel before 23 and a brick porch on 25.
    {
      type: 'steppedRow',
      ...house,
      sides: russet,
      patches: [...piers(russet), ...laps],
      edge: 3,
      eaves: 5.4,
      ridge: 7.05,
      setBack: 1.1,
      depth: 9.5,
      garden: 'hedge',
      homes: [
        ['w578674169', 'L', { paint: '#dcdad2' }],
        ['w578674162', 'L', { ...redder, garden: 'open', drive: 'front', paving: 'gravel', paint: '#eeede8' }],
        ['w578674161', 'L', { ...porch(2.2, 1.4, russet, '#e6e5df'), frame: '#3c4146' }],
      ],
    },
  ],
} satisfies StreetStudy
