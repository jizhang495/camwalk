import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Stourbridge Grove, 38 to 56 on the south side and 79 to 83 opposite. They are
// the council design of Coldham's Lane, a little plainer, on a quiet street
// with trees on grass verges.
//
// Measured on the Environment Agency 1 m height survey flown on 11 December
// 2019: eaves, ridges, hipped ends, chimneys, rear rooms, the hedges between
// the gardens, and every tree on the verges with its height. They stand about
// 13 m apart. The kit draws them as birches. The real ones are of another kind.
//
// Seen:
// 48 with the edges of 46 and 50, front and back, and the pole at the kerb
// (March 2026), https://www.rightmove.co.uk/properties/166859765
// 56 with the edge of 54 (June 2025),
// https://www.rightmove.co.uk/properties/151495703. Its two-storey extension is
// newer than the survey and the map.
// The verges, trees and fences farther along (27 July 2020),
// https://www.geograph.org.uk/photo/6550985
//
// Estimates: the fronts of all other houses, all doors of 79 to 83, where the
// survey has no chimney, door colours, the edges of the grass, the lamps and
// each parked car.

type Add = NonNullable<HomeChange['add']>[number]
type Fence = NonNullable<HomeChange['fences']>[number]
const room = (
  left: number,
  right: number,
  from: number,
  to: number,
  high: number | [number, number] = 2.7
): Add => ({
  at: [left, right, from, to],
  wing: high,
})
const hedged = (high: number, garden: HomeChange['garden'] = 'hedge', drive: HomeChange['drive'] = 'none') =>
  ({ garden, drive, divider: 'hedge', dividerHigh: high }) satisfies HomeChange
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
const council = {
  type: 'councilRow',
  edge: 1,
  eaves: 5.6,
  roof: 'hip',
  wall: 'gault:#aa9b7c',
  cover: 'pantile:#5a4a42',
  crest: '#51433c',
  gutter: '#c9c5bb',
  pipe: '#c9c5bb',
  trim: '#d3cec2',
  overhang: 0.3,
  bay: { shape: 'canted', storeys: 1, wide: 2.5, out: 0.62, top: 'flat', lights: 3, at: 0.65 },
  hood: '#5d5c59',
  door: 1,
  upperWindows: [
    [0.17, 0.95, 1],
    [0.65, 0.95, 1],
  ],
  heads: [2.4, 5.2],
  tall: [1.5, 1.4],
  lintel: 'gault:#b3a482',
  camber: true,
  sill: '#8f8674',
  glazing: 'top',
  porch: 'none',
  doorStyle: 'fan',
  stack: 'far',
  stackWall: 'gault:#9c8f72',
  stackHigh: 1.2,
  pots: 2,
  potColour: '#a8503a',
} satisfies Partial<HomeRow>
const sashes: HomeChange = {
  glazing: 'mixed',
  upperWindows: [
    [0.17, 0.95, 2],
    [0.65, 0.95, 2],
  ],
}

export default {
  footway: 3.6,
  tarmac: true,
  verges: [
    [0, 1, 32.5, 38, 6, 35],
    [0, 1, 45.5, 51, 6.3, 48],
    [0, 1, 58, 64, 7.3, 61],
    [0, 1, 70.5, 76.5, 7.5, 73.5],
    [0, 1, 84, 89.5, 7.6, 86.5],
    [1, 1, 7, 13.5, 6.5, 10],
    [1, 1, 21, 31, 5.6, 24],
    [1, 1, 35, 42.2, 7.8, 37],
    [1, 1, 46.4, 57.4, 7.5, 50.2],
    [1, 1, 61.4, 69.4, 6.6, 63.4],
    [1, 1, 71.6, 79.5, 6.8, 76],
    [1, -1, 19.5, 25, 7.9, 21.5],
    [1, -1, 55, 61, 5.7, 58.3],
    [1, -1, 67.5, 73.5, 5.4, 70.8],
  ],
  posts: [
    [1, 1, 70.5, 'pole'],
    [1, -1, 40, 'lamp'],
    [1, -1, 84.8, 'lamp'],
  ],
  parking: [
    [1, 51, 1.9, 2],
    [1, 89.5, 1.9, 5],
    [1, 64.5, -1.9, 1],
  ],
  homes: [
    // 44 to 38.
    fenced(
      {
        ...council,
        ridge: 8,
        depth: 8.5,
        homes: [
          [
            'w430553386',
            'L',
            { garden: 'hedge', drive: 'none', add: [room(0, 5.6, 8.5, 11.1, [2.4, 3.3])], paint: '#e6e3da' },
          ],
          ['w430553379', 'R', { ...hedged(1.6, 'hedge', 'front'), paint: '#33506a' }],
          ['w430553374', 'L', { ...hedged(1.2), ...sashes, paint: '#6d2a26', doorStyle: 'half' }],
          ['w133369692', 'R', { garden: 'open', drive: 'front', paint: '#e6e3da' }],
        ],
      },
      20,
      5.64
    ),
    // 56 to 46.
    fenced(
      {
        ...council,
        ridge: 8.1,
        depth: 8.2,
        roof: ['gable', 'hip'],
        homes: [
          // The first 2.6 m are the extension in newer, paler brick, under the same roof.
          [
            'w430553412',
            'L',
            {
              stretch: [2.6, 0],
              sides: 'gault:#cdb088',
              patches: [[0.153, 2.6, -0.1, 5.58, 'gault:#cdb088']],
              door: 3.55,
              doorStyle: 'half',
              paint: '#2b4a7c',
              porch: 'cheeks',
              bay: { at: 0.76, wide: 2.6, lights: 2 },
              glazing: 'mixed',
              lower: [[0.17, 1.65, 2, 2.35, 1.3]],
              upperWindows: [
                [0.174, 0.85, 1],
                [0.43, 0.9, 1],
                [0.765, 0.95, 1],
              ],
              loft: ['light'],
              roofLights: [0.6],
              add: [room(2.6, 8.5, 8.2, 10.1)],
              garden: 'rail',
              railFoot: 0.08,
              flank: 'fence',
              drive: 'none',
              paving: 'concrete',
            },
          ],
          [
            'w430553409',
            'R',
            {
              garden: 'fence',
              divider: 'wall',
              gardenWall: 'gault:#aa9b7c',
              drive: 'front',
              add: [room(0, 2.8, 8.2, 10.1)],
              paint: '#e6e3da',
            },
          ],
          ['w430553406', 'L', { garden: 'picket', drive: 'none', paint: '#2f4a3c', doorStyle: 'half' }],
          ['w430553401', 'R', { ...hedged(1.4), paint: '#7b2620' }],
          // Pale blue door, white bay with small upper lights, a picket fence between high hedges.
          [
            'w430553392',
            'L',
            {
              ...hedged(1.8, 'picket'),
              ...sashes,
              paint: '#8cc0cc',
              paving: 'block',
              loft: ['box', 'light'],
              roofLights: [0.26, 0.43, 0.64],
              dormerWall: 'tile:#7a5146',
              add: [
                {
                  at: [0, 5.9, 8.2, 11.5],
                  wing: {
                    eaves: 2.9,
                    roof: 'flat',
                    walls: { rear: { lower: [[0.5, 3.4, 4, 2.3, 2.25]] }, left: {}, right: {} },
                  },
                },
              ],
            },
          ],
          [
            'w133369689',
            'R',
            { ...hedged(1.8, 'hedge', 'front'), add: [room(3, 5.9, 8.2, 11.2)], paint: '#e6e3da' },
          ],
        ],
      },
      13,
      5.94
    ),
    // 79 to 83, without chimneys.
    fenced(
      {
        ...council,
        edge: 3,
        ridge: 8,
        depth: 8.1,
        stack: 'none',
        homes: [
          ['w133369694', 'L', { garden: 'hedge', drive: 'none', paint: '#35506b' }],
          [
            'w430553443',
            'R',
            { ...hedged(1.6, 'hedge', 'front'), add: [room(0, 5.7, 8.1, 12.1, [2.4, 3.4])], paint: '#e6e3da' },
          ],
          [
            'w430553445',
            'L',
            {
              ...sashes,
              garden: 'open',
              drive: 'front',
              bins: false,
              fences: [['hedge', [0, -4.4], [0, -1], 1.8]],
              paint: '#4a2d27',
              doorStyle: 'half',
            },
          ],
        ],
      },
      16,
      5.66
    ),
  ],
} satisfies StreetStudy
