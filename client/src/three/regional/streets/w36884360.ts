import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Coldham's Lane, 179 to 249 on the north side and 256 to 306 on the south.
//
// The north side is one council design in five rows: long hipped roofs of brown
// tiles, yellow gault, a splayed bay under a flat lead top, and a chimney on
// every second party wall, between two bays.
//
// Measured on the Environment Agency 1 m height survey flown on 11 December
// 2019: eaves, ridges, hipped ends, chimneys, wings, rear rooms, garages, and
// the hedges between the front gardens with their heights. It reads eaves about
// half a metre low, which is corrected here.
//
// Seen:
// 203, with the edges of 199, 201 and 205, front and back (August 2024),
// https://www.rightmove.co.uk/properties/151810823
// 256 to 272 (21 August 2024), https://www.geograph.org.uk/photo/7928840
// 288 to 306 (21 August 2024), https://www.geograph.org.uk/photo/7928830
// 235 to 241 with their roofs, and the lamp opposite 229, from above 30 Vinery Way
// (January 2026), https://www.rightmove.co.uk/properties/171409856
// The pavement and other rows of the same design (22 August 2017),
// https://www.geograph.org.uk/photo/5515293
//
// Estimates: the doors and fronts of all other houses on the north side, after
// those which were seen, with their doors placed by the chimneys. The ground
// floors of 256 to 266, the fronts of 272, 274 and 296, the side door of 270,
// most door colours, what grows in the gardens, and the places of all lamps
// and poles but the three lamps in photographs of the south side.

type Add = NonNullable<HomeChange['add']>[number]
type Fence = NonNullable<HomeChange['fences']>[number]
/** Low room behind a home, flat or leaning on it. */
const room = (
  left: number,
  right: number,
  from: number,
  to: number,
  high: number | [number, number] = 2.8
): Add => ({
  at: [left, right, from, to],
  wing: high,
})
/** Open front with a hedge on the left, which ends at the pavement. `deep` is the garden. */
const beside = (deep: number, high: number, drive: HomeChange['drive'] = 'front'): HomeChange => ({
  garden: 'open',
  drive,
  fences: [['hedge', [0, 0.15 - deep], [0, -1], high] satisfies Fence],
})
/** The same behind a hedge, wall or fence along the pavement. */
const behind = (
  garden: HomeChange['garden'],
  high: number,
  drive: HomeChange['drive'] = 'none'
): HomeChange => ({ garden, drive, divider: 'hedge', dividerHigh: high })
/**
 * Board fences between the gardens behind a row, `long` metres back from the front. Each starts at the
 * wall or behind the rooms on that line.
 */
const fenced = (row: HomeRow, long: number, end?: number): HomeRow => ({
  ...row,
  homes: row.homes.map(([id, doors, change], i) => {
    const depth = change?.depth ?? row.depth ?? 8
    const rooms = change?.add ?? []
    const back = Math.max(
      depth,
      ...rooms.filter(({ at }) => at[0] < 0.6).map(({ at }) => at[3]),
      ...(row.homes[i - 1]?.[2]?.add ?? []).filter(({ at }) => at[1] > 5).map(({ at }) => at[3])
    )
    const fences: Fence[] = [...(change?.fences ?? []), ['fence', [0, back + 0.15], [0, long], 1.7]]
    if (end && i === row.homes.length - 1) {
      const last = Math.max(depth, ...rooms.filter(({ at }) => at[1] > end - 0.6).map(({ at }) => at[3]))
      fences.push(['fence', [end, last + 0.15], [end, long], 1.7])
    }
    return [id, doors, { ...change, fences }]
  }),
})
const open = { garden: 'open', drive: 'front' } satisfies HomeChange

const council = {
  type: 'councilRow',
  edge: 3,
  eaves: 5.6,
  ridge: 8.2,
  roof: 'hip',
  wall: 'gault:#b3a17b',
  cover: 'pantile:#5d4a40',
  crest: '#54433a',
  gutter: '#33302e',
  pipe: '#33302e',
  trim: '#3b3633',
  overhang: 0.3,
  bay: { shape: 'canted', storeys: 1, wide: 2.5, out: 0.62, top: 'flat', lights: 3, at: 0.64 },
  hood: '#56544f',
  door: 0.98,
  upperWindows: [
    [0.17, 0.95, 2],
    [0.64, 0.95, 2],
  ],
  heads: [2.4, 5.2],
  tall: [1.5, 1.35],
  lintel: 'gault:#bba982',
  camber: true,
  sill: '#8f8674',
  glazing: 'top',
  porch: 'none',
  doorStyle: 'half',
  stack: 'far',
  stackWall: 'gault:#a7966f',
  stackHigh: 1.2,
  pots: 3,
  potColour: '#a8503a',
  paving: 'tarmac',
} satisfies Partial<HomeRow>
/** Newer windows with one light and a small one over it. */
const single: HomeChange = {
  upperWindows: [
    [0.17, 0.95, 1],
    [0.64, 0.95, 1],
  ],
}

/** Hipped wing at the outer end of a pair, in front of the main wall. */
const wing = (
  left: number,
  right: number,
  out: number,
  ridge: number,
  upper: HomeChange['upperWindows'],
  lower: HomeChange['lower']
): Add => ({
  at: [left, right, -out, 0],
  wing: { eaves: 5.5, ridge, roof: 'hip', walls: { front: { upper, lower }, left: {}, right: {} } },
})
const winged = {
  type: 'councilPlain',
  edge: 1,
  eaves: 5.5,
  roof: 'hip',
  cover: 'pantile:#93593f',
  crest: '#834b3c',
  gutter: '#4a4441',
  trim: '#5a4b43',
  lower: [],
  upperWindows: [[0.2, 0.7, 1]],
  glazing: 'top',
  sill: '#8a857b',
  stack: 'none',
  walls: { left: {}, right: {} },
} satisfies Partial<HomeRow>
const red = 'brick:#8c604f'
const garage = (
  left: number,
  right: number,
  from: number,
  to: number,
  paint: `#${string}`,
  high = 2.45
): Add => ({
  at: [left, right, from, to],
  wing: { eaves: high, roof: 'flat', wall: red, garage: true, paint, trim: '#e4e1d8' },
})

export default {
  footway: 3.8,
  tarmac: true,
  posts: [
    [7, 1, 28, 'lamp'],
    [7, 1, 66, 'lamp'],
    [7, 1, 104.5, 'lamp'],
    [9, 1, 24, 'lamp'],
    [9, 1, 73.3, 'lamp'],
    [7, -1, 72.8, 'pole'],
    [8, -1, 28.4, 'pole'],
    [9, -1, 40, 'pole'],
  ],
  homes: [
    // 179 to 193.
    fenced(
      {
        ...council,
        ridge: 8.15,
        depth: 9,
        homes: [
          // A flat extension runs far back, past the side of the house.
          [
            'w133269349',
            'L',
            {
              ...open,
              ...single,
              add: [{ at: [-1, 5.8, 9, 16.5], wing: [3.3, 3.8] }],
              paint: '#35506b',
            },
          ],
          ['w430376319', 'R', { ...open, paint: '#5b2f2c' }],
          ['w430376322', 'L', { ...beside(8.4, 0.8), ...single, paint: '#e6e3da' }],
          ['w430376325', 'R', { ...behind('wall', 1.1), paint: '#27415a', doorStyle: 'fan' }],
          ['w430376328', 'L', { ...open, glazing: 'mixed', paint: '#3a3d3f' }],
          [
            'w430376331',
            'R',
            { ...behind('wall', 1.3, 'front'), add: [room(0, 5.8, 9, 12, [2.5, 3.5])], paint: '#e6e3da' },
          ],
          [
            'w430376336',
            'L',
            {
              ...behind('hedge', 1.1, 'front'),
              ...single,
              add: [room(3.9, 5.9, 9, 13, 3.1)],
              paint: '#7b2620',
            },
          ],
          [
            'w430376339',
            'R',
            {
              ...behind('wall', 1.6, 'front'),
              add: [{ at: [0.2, 5.7, 9, 16], wing: [2.7, 4.1, 'gable'] }],
              paint: '#2f4a3c',
            },
          ],
        ],
      },
      26,
      5.87
    ),
    // 195 to 213.
    fenced(
      {
        ...council,
        depth: 8.7,
        homes: [
          ['w133269351', 'L', { ...open, paint: '#e6e3da', doorStyle: 'fan' }],
          ['w430376343', 'R', { ...behind('hedge', 0.9), add: [room(0, 2.6, 8.7, 11.2)], paint: '#35506b' }],
          ['w430376344', 'L', { ...behind('hedge', 1.6), ...single, paint: '#4a2d27' }],
          // White, with one flat canopy across the door and the wall beside it.
          [
            'w430376351',
            'R',
            {
              ...beside(6, 1.5),
              wall: 'painted:#efeeea',
              lintel: 'painted:#efeeea',
              glazing: 'plain',
              frame: '#e4e3de',
              porch: 'canopy',
              hood: '#6b6a67',
              add: [room(0, 5.6, 8.7, 12.2, [2.4, 3.1])],
              paint: '#55585a',
            },
          ],
          // White, red door, high privet on both sides of a tarmac drive.
          [
            'w430376352',
            'L',
            {
              ...beside(6.4, 1.8, 'full'),
              wall: 'painted:#e9e6df',
              lintel: 'painted:#e9e6df',
              loft: ['box', 'light'],
              roofLights: [0.65],
              dormerWall: 'tile:#6d5147',
              walls: {
                rear: {
                  lower: [[0.3, 1.4, 2]],
                  upper: [
                    [0.32, 0.85, 2],
                    [0.68, 0.7, 1],
                  ],
                  door: 0.7,
                },
              },
              paint: '#b01c24',
            },
          ],
          [
            'w430376353',
            'R',
            { ...behind('hedge', 1.8), add: [room(2.9, 5.7, 8.7, 11.4, [2.3, 3.3])], paint: '#e6e3da' },
          ],
          [
            'w430376354',
            'L',
            {
              ...behind('wall', 1.3, 'front'),
              ...single,
              add: [room(0, 5.5, 8.7, 10.2, 2.7)],
              paint: '#26402f',
            },
          ],
          ['w430376355', 'R', { ...beside(7.3, 1.6), paint: '#2c3f58', doorStyle: 'fan' }],
          [
            'w430376359',
            'L',
            { ...beside(7.5, 0.8), glazing: 'mixed', add: [room(0, 5.6, 8.7, 11.2)], paint: '#e6e3da' },
          ],
          ['w430376361', 'R', { ...beside(7.7, 0.7), add: [room(0, 2.8, 8.7, 12)], paint: '#6d2a26' }],
        ],
      },
      26,
      5.66
    ),
    // 215 to 223, with the pebble track to the allotments on the right.
    fenced(
      {
        ...council,
        depth: 8.1,
        homes: [
          [
            'w133269339',
            'L',
            { garden: 'hedge', drive: 'none', add: [room(2.9, 5.5, 8.4, 11.2)], paint: '#3a3d3f' },
          ],
          ['w430376364', 'R', { ...behind('hedge', 1.6), ...single, paint: '#e6e3da', doorStyle: 'fan' }],
          [
            'w430376366',
            'L',
            {
              ...behind('fence', 0.9, 'front'),
              add: [room(2.9, 5.7, 8, 11)],
              walls: {
                rear: {
                  lower: [[0.76, 1.1, 2]],
                  upper: [
                    [0.25, 0.95, 2],
                    [0.74, 0.95, 2],
                  ],
                },
              },
              paint: '#33506a',
            },
          ],
          ['w430376370', 'R', { ...beside(11.7, 0.7), paint: '#4c2b26' }],
          [
            'w430376373',
            'L',
            { ...beside(11.9, 1.9), ...single, stack: 'none', add: [room(0, 2.6, 7.9, 9.9)], paint: '#e6e3da' },
          ],
        ],
      },
      26,
      5.52
    ),
    // 225 to 233.
    fenced(
      {
        ...council,
        ridge: 8.05,
        depth: 8.65,
        homes: [
          ['w133033441', 'R', { ...open, stack: 'none', paint: '#e6e3da' }],
          [
            'w430376376',
            'L',
            {
              ...behind('wall', 1.4, 'front'),
              ...single,
              add: [room(0, 5.7, 8.6, 10.8, 2.7)],
              paint: '#2f4a3c',
            },
          ],
          ['w430376377', 'R', { ...beside(10.8, 1.5), paint: '#7b2620' }],
          ['w430376381', 'L', { ...beside(10.7, 0.9), glazing: 'mixed', paint: '#e6e3da', doorStyle: 'fan' }],
          [
            'w430376382',
            'R',
            { ...behind('hedge', 0.8), add: [room(0, 2.9, 8.7, 10.6, 2.7)], paint: '#27415a' },
          ],
        ],
      },
      24,
      5.66
    ),
    // 235 to 249. 235 to 241 are seen from the air: the first two have newer tiles, and the fronts of
    // 237 and 239 are white. The box behind the roof of 247 and its low room are in the height survey.
    fenced(
      {
        ...council,
        ridge: 8.05,
        depth: 8.75,
        homes: [
          [
            'w133033445',
            'L',
            { garden: 'hedge', drive: 'none', cover: 'pantile:#66504e', crest: '#614b48', paint: '#3d2f2b' },
          ],
          [
            'w430376383',
            'R',
            {
              ...beside(6.2, 1.9),
              ...single,
              wall: 'painted:#ebe6dc',
              lintel: 'painted:#ebe6dc',
              cover: 'pantile:#6b4a3f',
              loft: ['lights'],
              roofLights: [0.16, 0.8],
              add: [room(0, 2.6, 8.7, 12, [2.4, 3.4])],
              paint: '#e6e3da',
            },
          ],
          [
            'w430376385',
            'L',
            {
              wall: 'painted:#efeee9',
              lintel: 'painted:#efeee9',
              garden: 'wall',
              drive: 'front',
              divider: 'fence',
              paint: '#35506b',
            },
          ],
          ['w430376390', 'R', { ...behind('hedge', 1), paint: '#6d2a26', doorStyle: 'fan' }],
          ['w430376393', 'L', { ...beside(6, 0.8), ...single, paint: '#e6e3da' }],
          ['w430376395', 'R', { ...behind('hedge', 0.9), glazing: 'mixed', paint: '#2f4a3c' }],
          [
            'w430376398',
            'L',
            { ...beside(6, 0.9), loft: ['box'], add: [room(0.5, 5.2, 8.75, 13.2, 3.1)], paint: '#3a3d3f' },
          ],
          ['w430376399', 'R', { ...behind('wall', 0.9), paint: '#7b2620' }],
        ],
      },
      24,
      5.7
    ),

    // 258 and 256 at Vinery Road. The left house has grown at the back, with a
    // flat box over its rear slope.
    fenced(
      {
        ...winged,
        setBack: 2.3,
        depth: 5.9,
        ridge: 8.2,
        homes: [
          [
            'w430376407',
            'R',
            {
              wall: 'render:#eeece6',
              loft: ['box'],
              add: [
                wing(0, 3.25, 3.2, 6.9, [[0.72, 0.6, 1]], [[0.5, 0.75, 1]]),
                { at: [0, 3.1, 5.9, 9.3], wing: [5.6, 8.1, 'gable'] },
                room(3.1, 5.4, 5.9, 10.2, 2.7),
              ],
              garden: 'fence',
              drive: 'front',
              paving: 'block',
              paint: '#3b3f42',
            },
          ],
          [
            'w133269115',
            'L',
            {
              wall: 'render:#d9c6a2',
              add: [wing(2.25, 5.5, 3.2, 6.9, [[0.5, 1, 2]], [[0.5, 1.1, 2]])],
              garden: 'wall',
              gardenWall: red,
              drive: 'front',
              flank: 'fence',
              paint: '#5b2f2c',
            },
          ],
        ],
      },
      15,
      5.52
    ),
    // 262 and 260.
    fenced(
      {
        ...winged,
        setBack: 1.1,
        depth: 5.9,
        ridge: 7.7,
        homes: [
          [
            'w430376410',
            'R',
            {
              wall: 'render:#d3bd98',
              stretch: [0, 0, 0, 0.3],
              add: [wing(0, 3.2, 2.9, 6.7, [[0.55, 0.9, 2, 5.2, 1.7]], [[0.5, 1.1, 2]])],
              garden: 'hedge',
              drive: 'front',
              paint: '#2f4a3c',
            },
          ],
          [
            'w133269111',
            'L',
            {
              wall: 'render:#cfc2bb',
              stretch: [0, 0, 0, 0.3],
              add: [
                wing(2.05, 5.2, 2.9, 6.7, [[0.5, 1.1, 2]], [[0.5, 1.1, 2]]),
                { at: [2.4, 5.2, 5.9, 9.6], wing: [5.2, 6.4, 'hip'] },
                room(0.3, 2.4, 5.9, 9.4, [2.5, 3.6]),
              ],
              garden: 'fence',
              drive: 'front',
              paint: '#e6e3da',
            },
          ],
        ],
      },
      15,
      5.2
    ),
    // Four homes between number 256 and the corner of Vinery Road, in two pairs with a hipped wing each.
    // Roofs, wings and rooms behind follow the height survey. The red tiles and the pink render of the
    // left one are at the edge of https://www.geograph.org.uk/photo/7928845 (21 August 2024). Windows,
    // doors, gardens and the other colours are estimates. Their numbers were not found.
    fenced(
      {
        ...winged,
        setBack: 2.7,
        depth: 5.6,
        ridge: 7.8,
        homes: [
          [
            'w430376397',
            'R',
            {
              wall: 'render:#dcc3ae',
              door: 0.5,
              add: [
                wing(1.5, 5.1, 2.75, 6.8, [[0.5, 1.5, 3]], [[0.5, 1.5, 3]]),
                { at: [0, 2.2, 5.6, 8.2], wing: { eaves: 5.3, ridge: 6.4, roof: 'hip', walls: { rear: { upper: [[0.5, 0.9, 2]] }, left: {}, right: {} } } },
                room(2.4, 5.6, 5.6, 7.6, [2.9, 3.7]),
              ],
              garden: 'fence',
              drive: 'front',
              paint: '#4c2b26',
            },
          ],
          [
            'w133269107',
            'L',
            {
              wall: 'render:#e6dfd0',
              door: 0.5,
              add: [wing(1.7, 5.3, 2.75, 6.7, [[0.5, 1.5, 3]], [[0.5, 1.3, 2]]), room(0.4, 5.4, 5.6, 6.8, [2.9, 3.6])],
              garden: 'wall',
              gardenWall: red,
              drive: 'front',
              paint: '#e6e3da',
            },
          ],
        ],
      },
      14,
      6.2
    ),
    fenced(
      {
        ...winged,
        setBack: 2.7,
        depth: 5.6,
        ridge: 7.8,
        homes: [
          [
            'w430376392',
            'R',
            {
              wall: 'render:#e9e4d8',
              add: [
                wing(0, 3.4, 2.75, 6.7, [[0.5, 1.4, 3]], [[0.5, 1.4, 3]]),
                { at: [0.2, 4.4, 5.6, 9.4], wing: { eaves: 4.9, ridge: 5.5, roof: 'hip', walls: { rear: { upper: [[0.5, 1.1, 2]], door: 0.4 }, left: {}, right: {} } } },
              ],
              garden: 'fence',
              drive: 'front',
              paint: '#35506b',
            },
          ],
          [
            'w133269103',
            'L',
            {
              wall: 'render:#e4d8c3',
              add: [wing(1.8, 5.2, 2.75, 6.8, [[0.5, 1.5, 3]], [[0.5, 1.3, 2]]), room(0.4, 4.6, 5.6, 6.7, [2.9, 3.5])],
              garden: 'hedge',
              drive: 'front',
              paint: '#7b2620',
            },
          ],
        ],
      },
      14,
      5.2
    ),
    // 266 and 264. The left one has a white bay upstairs, over a brown apron.
    fenced(
      {
        ...winged,
        setBack: 1.8,
        depth: 6.4,
        ridge: 7.85,
        homes: [
          [
            'w430376413',
            'R',
            {
              wall: 'render:#ece6da',
              add: [
                wing(0, 3.2, 1.85, 6.6, [], [[0.6, 1.1, 2]]),
                {
                  at: [0.45, 2.85, -2.4, -1.85],
                  wing: {
                    eaves: 5.42,
                    roof: 'flat',
                    open: 2.45,
                    wall: 'tile:#5b392e',
                    trim: '#eceae3',
                    walls: { front: { upper: [[0.5, 2.2, 4, 5.3, 1.6]] }, left: {}, right: {} },
                  },
                },
              ],
              garden: 'fence',
              drive: 'front',
              paint: '#e6e3da',
            },
          ],
          [
            'w133269106',
            'L',
            {
              wall: 'render:#ebe5d6',
              add: [wing(2, 5.2, 1.85, 6.6, [[0.5, 1.35, 3]], [[0.55, 1.2, 2]])],
              garden: 'fence',
              drive: 'front',
              paint: '#33506a',
            },
          ],
        ],
      },
      15,
      5.22
    ),
    // 268, narrow and on its own, with a red ring round its door.
    {
      type: 'hoodedRow',
      edge: 1,
      homes: [
        [
          'w133269108',
          'L',
          {
            eaves: 5.5,
            ridge: 8.2,
            setBack: 0.3,
            depth: 8.1,
            roof: 'gable',
            wall: 'gault:#a7977a',
            upper: 'gault:#a7977a',
            sides: 'gault:#bea878',
            cover: 'plain:#4f4039',
            crest: '#4a3c36',
            trim: '#e6e3da',
            gutter: '#e2dfd6',
            quoins: false,
            band: 'brick:#935842',
            bandAt: [3.75],
            porch: 'arch',
            ring: 'brick:#935842',
            door: 1,
            doorStyle: 'half',
            paint: '#2c2e2f',
            bay: { wide: 2.2, out: 0.5, at: 0.7, lights: 3 },
            hood: 'plain:#7b4a3b',
            upperWindows: [
              [0.24, 0.95, 2],
              [0.7, 1.3, 3],
            ],
            stack: 'far',
            stackWall: 'gault:#a8976f',
            potColour: '#a8503a',
            pots: 5,
            add: [room(0.4, 4.8, 8.1, 10.9, [2.4, 2.9])],
            garden: 'beds',
            drive: 'none',
          },
        ],
      ],
    },
    // 270, a shop once. Its hipped roof runs back from the street.
    {
      type: 'shopRow',
      edge: 1,
      homes: [
        [
          'w133269105',
          'L',
          {
            eaves: 5.3,
            ridge: 6.85,
            depth: 15.9,
            ridges: 'across',
            roof: 'hip',
            outrigger: false,
            wall: 'gault:#a1937a',
            sides: 'gault:#c0aa78',
            cover: 'plain:#8b5141',
            crest: '#8a4735',
            trim: '#e9e6de',
            gutter: '#3a3a39',
            glazing: 'top',
            arch: 'gauged',
            lintel: 'gault:#a99a7d',
            shop: { paint: '#eceae3', door: 'none', stall: 0.5, high: 2.95 },
            doorStyle: 'none',
            lower: [],
            upperWindows: [[0.56, 1.5, 3]],
            tall: [1.65, 1.2],
            stack: 'none',
            walls: {
              left: {},
              right: {
                door: 0.8,
                upper: [
                  [0.3, 1, 2],
                  [0.62, 1, 2],
                ],
                lower: [[0.35, 1, 2]],
              },
            },
            garden: 'fence',
            drive: 'none',
          },
        ],
      ],
    },
    // 274 and 272, each with a flat garage at its outer side.
    {
      type: 'postWarSemi',
      edge: 1,
      eaves: 5.3,
      ridge: 7.05,
      setBack: 0.5,
      depth: 7.5,
      wall: 'brick:#875a4b',
      cover: 'concrete:#4c403b',
      crest: '#463b37',
      stack: 'none',
      garden: 'fence',
      drive: 'side',
      homes: [
        ['w430376421', 'R', { add: [garage(-2.4, 0, 0.2, 7, '#e2dfd6')], paint: '#e6e3da' }],
        ['w133269114', 'L', { add: [garage(6.9, 9.3, 0.2, 7, '#1c4036')], paint: '#1c4036' }],
      ],
    },
    // 290 and 288. The doors are at the outer ends.
    {
      type: 'councilPlain',
      edge: 1,
      eaves: 5.4,
      ridge: 7.05,
      depth: 8,
      cover: 'concrete:#45423f',
      crest: '#413d3a',
      sill: '#8a857b',
      lower: [[0.7, 2, 3]],
      upperWindows: [
        [0.24, 0.95, 2],
        [0.72, 1.2, 2],
      ],
      glazing: 'top',
      porch: 'hood',
      stack: 'far',
      stackWall: 'gault:#b29d72',
      potColour: '#a8503a',
      pots: 5,
      homes: [
        [
          'w430376429',
          'L',
          {
            wall: 'render:#bfab84',
            add: [garage(-2.05, 0, 0.4, 5.6, '#1f332b', 2.6), room(0.2, 5, 8, 10, [2.4, 3])],
            garden: 'privet',
            gardenWall: 'render:#9c9485',
            drive: 'side',
            paint: '#e6e3da',
          },
        ],
        [
          'w133058840',
          'R',
          {
            wall: 'render:#e9e4d8',
            add: [{ at: [4.2, 6.2, 8, 11], wing: { eaves: 5.3, roof: 'flat' } }],
            garden: 'privet',
            gardenWall: 'render:#9c9485',
            drive: 'none',
            paint: '#35506b',
          },
        ],
      ],
    },
    // 292, with red tiles between the two floors of its bay and a garage on the left.
    {
      type: 'tiledSemi',
      edge: 1,
      homes: [
        [
          'w133058851',
          'R',
          {
            eaves: 5.3,
            ridge: 7.4,
            stretch: [-0.4, -0.7],
            setBack: 0.3,
            depth: 7.6,
            ridges: 'across',
            roof: 'hip',
            wall: 'brick:#8b5b4a',
            sides: 'brick:#8b5b4a',
            cover: 'plain:#744839',
            crest: '#7d4435',
            bay: { wide: 2.7, out: 0.7, apron: 'tile:#8c3f30', base: 'brick:#8b5b4a', top: 'hip', lights: 3 },
            quoins: false,
            porch: 'hood',
            stack: 'middle',
            stackWall: 'brick:#8b5b4a',
            pots: 2,
            add: [garage(-2, 0, 0.6, 6, '#20332b'), room(0.3, 5, 7.6, 10.7, [2.5, 3.4])],
            garden: 'wall',
            gardenWall: red,
            drive: 'side',
            paint: '#2f4a3c',
          },
        ],
      ],
    },
    // 294. The front stands about a metre before its outline. A great plain
    // chimney climbs the outside of the left wall.
    {
      type: 'detached',
      edge: 1,
      homes: [
        [
          'w133058844',
          'C',
          {
            eaves: 5.5,
            ridge: 8,
            stretch: [-1.3, -0.6, 1.3, -1.6],
            depth: 7.3,
            wall: 'render:#baa888',
            cover: 'plain:#4a4340',
            crest: '#453f3c',
            gutter: '#36332f',
            sill: '#5d7d72',
            quoins: false,
            bay: false,
            porch: 'gable',
            porchSize: [1.35, 0.3],
            porchFace: 'board:#efede6',
            porchPaint: '#efede6',
            hood: '#efede6',
            doorStyle: 'half',
            paint: '#4d8a88',
            lower: [
              [0.22, 1.35, 3, 2.35, 1.6],
              [0.79, 1.35, 3, 2.35, 1.6],
            ],
            upperWindows: [
              [0.22, 1.2, 2],
              [0.5, 0.75, 1, 5.2, 1.9],
              [0.79, 1.2, 2],
            ],
            walls: { left: { lower: [[0.9, 0.6, 1]], upper: [[0.9, 0.6, 1]] } },
            stack: 'none',
            add: [
              garage(-2.2, 0, 1, 6, '#4d8a88', 2.5),
              {
                at: [-0.75, 0, 1.55, 3.25],
                wing: {
                  eaves: 9.3,
                  roof: 'flat',
                  trim: '#7d4a3a',
                  walls: { front: {}, left: {}, right: {}, rear: {} },
                },
              },
            ],
            garden: 'wall',
            gardenWall: red,
            drive: 'side',
          },
        ],
      ],
    },
    // 296, narrow, with a gable to the street and a white panel below its upper window.
    {
      type: 'postWarSemi',
      edge: 1,
      homes: [
        [
          'w133058860',
          'R',
          {
            eaves: 4.5,
            ridge: 6.1,
            stretch: [0, 0, 0.6, -0.6],
            depth: 11,
            ridges: 'across',
            roof: ['gable', 'hip'],
            wall: 'brick:#8b5c4b',
            cover: 'plain:#814f40',
            crest: '#7f4434',
            lower: [[0.68, 1.7, 3]],
            upperWindows: [[0.55, 1.5, 2]],
            heads: [2.25, 4.75],
            panels: 'board:#ecebe5',
            panelFrom: 1.2,
            porch: 'glazed',
            stack: 'none',
            garden: 'wall',
            gardenWall: red,
            drive: 'front',
            paint: '#e6e3da',
          },
        ],
      ],
    },
    // 300 and 298.
    fenced(
      {
        ...winged,
        setBack: 2.8,
        depth: 6.5,
        ridge: 7.6,
        homes: [
          [
            'w856816086',
            'R',
            {
              wall: 'render:#b9c6cf',
              add: [
                wing(0, 3.3, 2.9, 6.6, [[0.5, 1.4, 3]], [[0.5, 1.2, 2]]),
                { at: [0, 3.2, 6.5, 8.6], wing: { eaves: 5.3, ridge: 6.6, roof: 'hip', walls: { rear: { upper: [[0.5, 1, 2]] }, left: {}, right: {} } } },
                { at: [3.4, 5.7, 6.5, 13.3], wing: { eaves: 2.8, roof: 'flat', walls: { rear: { door: 0.4 }, left: {}, right: {} } } },
              ],
              garden: 'open',
              drive: 'full',
              paint: '#e6e3da',
            },
          ],
          [
            'w133058843',
            'L',
            {
              stretch: [0, 0, 0, 1],
              wall: 'render:#c0bdb4',
              stack: 'left',
              stackWall: 'gault:#a59777',
              add: [wing(2.4, 5.6, 2.9, 6.6, [[0.5, 1.4, 3]], [[0.5, 1.1, 2]])],
              garden: 'wall',
              gardenWall: red,
              drive: 'front',
              paint: '#e6e3da',
            },
          ],
        ],
      },
      14,
      5.61
    ),
    // 304 and 302. The outlines have their wings, a little too wide.
    {
      ...winged,
      setBack: 3.2,
      depth: 6.55,
      ridge: 7.7,
      door: 0.6,
      garden: 'open',
      drive: 'full',
      homes: [
        [
          'w430376438',
          'R',
          {
            wall: 'render:#e6e1d6',
            stretch: [0, 1.07],
            side: false,
            add: [wing(0, 3.4, 3.2, 6.8, [[0.5, 1.5, 3]], [[0.55, 1.1, 2]])],
            paint: '#5b2f2c',
          },
        ],
        [
          'w133058847',
          'L',
          {
            edge: 3,
            wall: 'render:#e4dcc6',
            stretch: [1.11, 0],
            side: false,
            add: [wing(1.7, 5.05, 3.2, 6.8, [[0.5, 1.3, 2]], [[0.5, 1.1, 2]])],
            paint: '#e6e3da',
          },
        ],
      ],
    },
    // 306, on the corner of Coldhams Place, with a gabled wing on the right and a low roof beside it.
    {
      type: 'postWarSemi',
      edge: 1,
      homes: [
        [
          'w133058838',
          'L',
          {
            eaves: 5.4,
            ridge: 7.9,
            setBack: 2.2,
            depth: 6.6,
            roof: 'gable',
            wall: 'render:#e0d2ac',
            cover: 'pantile:#6a4639',
            crest: '#5f3f34',
            trim: '#f0eee6',
            gutter: '#2b2b2b',
            lower: [],
            upperWindows: [[0.28, 0.8, 1]],
            add: [
              {
                at: [4, 7.8, -2.2, 0],
                wing: {
                  eaves: 5.4,
                  ridge: 7.4,
                  roof: 'gable',
                  walls: { front: { upper: [[0.5, 1.8, 3]], lower: [[0.5, 1.8, 3]] }, left: {}, right: {} },
                },
              },
            ],
            porch: 'lean',
            hood: 'pantile:#6a4639',
            walls: {
              left: {
                upper: [
                  [0.3, 0.7, 1],
                  [0.6, 0.7, 1],
                ],
                lower: [[0.45, 0.8, 1]],
              },
              right: {},
            },
            stack: 'none',
            garden: 'privet',
            drive: 'front',
            paint: '#6d2a26',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
