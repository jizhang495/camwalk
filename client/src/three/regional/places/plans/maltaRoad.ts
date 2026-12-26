import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, type Edge, type Quad, type Shed, type Yard } from '../../yardPlan'

// The ground beside Malta Road: the forecourts and back gardens of the row of 2005, the substation
// south of it, the boards beside 286 Mill Road, and the railed yard and the store at the north-east
// corner. Kerbs are in narrowStreets.ts, the homes and the cars at the kerb in streets/w4196800.ts.
//
// Seen, all on Geograph:
// - boards from the garden wall of 286 to the row, wall and hairpin railings at the corner, cabinets,
//   the store with a hipped slate roof on dark posts, yellow lines, centre and give-way marks:
//   https://www.geograph.org.uk/photo/6927553 (3 October 2020) and
//   https://www.geograph.org.uk/photo/7640156 (3 March 2023)
// - give-way triangle and yellow lines at Marmora Road, the round window and the weather vane of 55:
//   https://www.geograph.org.uk/photo/6227970 (4 August 2019)
// Written: the council report of 5 May 2004 on C/03/1142 names one parking space, planting and a small
// brick enclosure for bins before each house, two archways that lead to cycle stores and to gardens
// 7.5 m long, a timber screen 1.8 m high behind them, and a brick substation south of the row.
// Measured on the Environment Agency 1 m height survey of 11 December 2019: the substation, the store,
// and the cycle stores, which stand in pairs at every second party line.
// Estimates: which space is taken, the plants, all finishes behind the houses and the posts of fences.

/** From Mill Road to Marmora Road. West is to the right. */
export const axis: Vec2[] = [
  [2187.3, 762.2],
  [2133.3, 925],
]
export const at = (s: number, r: number): Vec2 => offset(axis, s, r)
/** Local +Z looks at the road from the west side. */
const [[ax, az], [bx, bz]] = axis
export const east = Math.atan2(bz - az, ax - bx)
const quad = (s0: number, s1: number, r0: number, r1: number): Vec2[] => [at(s0, r0), at(s1, r0), at(s1, r1), at(s0, r1)]

/** Party lines of the seventeen houses from the south. Doors stand in pairs at the odd ones. */
const party = (k: number) => 130.18 - 4.524 * k
const homes = Array.from({ length: 17 }, (_, i) => i)
/** The party line on the window side of a house, and the direction from it into the house. */
const side = (i: number): [k: number, into: -1 | 1] => (i % 2 ? [i + 1, 1] : [i, -1])
const rear = 20.95,
  foot = 28.4,
  screen = 29.75
/** The ways behind both archways, between a party line and a fence of their own. */
export const ways: Vec2[] = [
  [110.8, 112.08],
  [75.9, 77.25],
]
const timber = ['#8a7558', '#7d6c56', '#96836a', '#83735e']

const gardens: Edge[] = [
  ...Array.from({ length: 18 }, (_, k): Edge => ({
    kind: 'board',
    line: [at(party(k), rear), at(party(k), k % 17 ? foot : screen)],
    height: 1.7,
    tint: timber[(k * 3) % 4],
  })),
  ...[ways[0][0], ways[1][1]].map((s, i): Edge => ({ kind: 'board', line: [at(s, rear), at(s, foot)], height: 1.7, tint: timber[i] })),
  ...(
    [
      [party(0), ways[0][1]],
      [ways[0][0], ways[1][1]],
      [ways[1][0], party(17)],
    ] as Vec2[]
  ).map(([from, to]): Edge => ({ kind: 'board', line: [at(from, foot), at(to, foot)], height: 1.7, tint: timber[2] })),
  { kind: 'palings', line: [at(party(0), screen), at(party(17), screen)], height: 1.8, tint: '#7d6c56' },
]
const cycleStores = homes.map((i): Shed => {
  const [k, into] = side(i),
    // One store makes room for the way beside its party line.
    s = i === 11 ? ways[1][1] + 1 : i === 4 ? ways[0][0] - 1 : party(k) + into * 0.98
  return { at: at(s, 27.7), yaw: east, size: [1.75, 1.1, 1.72, 1.72], walls: 'matte:#84725a', roof: '#4b4a48', door: '#75644e' }
})

/** Even party lines between two parking spaces. Three of them have a tree, the others a store for bins. */
const beds = [2, 4, 6, 8, 10, 12, 14, 16]
export const treeBeds = [4, 8, 12]
const binStores = beds
  .filter((k) => !treeBeds.includes(k))
  .map((k): Shed => ({
    at: at(party(k), 5.35),
    yaw: east + Math.PI,
    size: [1.5, 0.85, 1.12, 1.12],
    walls: 'gault:#bfa878',
    roof: 'stone:#b5ac9b',
    door: '#5b5146',
  }))
const taken: [house: number, paint: number][] = [
  [0, 3],
  [2, 6],
  [3, 0],
  [6, 1],
  [7, 4],
  [10, 5],
  [13, 2],
  [15, 0],
]
const cars = taken.map(([i, paint], j) => {
  const [k, into] = side(i),
    s = party(k) + into * 1.62
  return j % 3 ? parked(at(s, 7.85), at(s, 20), paint, 0.94) : parked(at(s, 7.85), at(s, 0), paint, 0.94)
})

export const yard: Yard = {
  paving: [
    ...homes.map((i) => ({
      ring: quad(party(i) - 0.06, party(i + 1) + 0.06, 20.6, 23.1),
      finish: i % 3 ? 'flags:#b9b1a1' : 'pavers:#a5917d',
    })),
    { ring: quad(party(0), party(17), foot, screen), finish: 'pavers:#a39a8c' },
    ...ways.map(([a, b]) => ({ ring: quad(a, b, 20.6, foot), finish: 'pavers:#a39a8c', y: -0.028 })),
    ...beds.map((k) => ({ ring: quad(party(k) - 0.36, party(k) + 0.36, treeBeds.includes(k) ? 4.75 : 5.85, 10.2), finish: 'grass:#7f7a55', y: 0.012 })),
    // Between two spaces the paving of the houses leaves a joint.
    ...[1, 3, 5, 7, 9, 11, 13, 15].map((k) => ({ ring: quad(party(k) - 0.16, party(k) + 0.16, 4.5, 10.45), finish: 'herringbone:#b9a493', y: 0.006 })),
    // The drive beside 1a and the flags in front of the railed yard
    { ring: quad(22.1, 27.45, -4.35, -17), finish: 'pavers:#9d8f84', y: -0.012 },
    { ring: [at(6.2, -4.3), at(22.1, -4.3), at(22.1, -7.1), at(5.6, -7.1)], finish: 'flags:#a9a59d', y: 0.004 },
    { ring: [at(3.74, -4.5), at(3.92, -2.98), at(5, -2.98), at(5, -4.4), at(6.3, -4.3), at(6.3, -7.1), at(4.8, -7.1), at(3.6, -13.6), at(3.7, -14.8), at(1.44, -14.8)], finish: 'flags:#a9a59d', y: 0.004 },
  ],
  edges: [
    ...gardens,
    // Boards at the back of the pavement as far as the row, then the brick wall of the old school.
    { kind: 'board', line: [at(26.1, 4.6), at(51.4, 4.6)], height: 1.7, tint: '#8d7352' },
    { kind: 'wall', line: [at(51.5, 4.55), at(51.6, 29.8)], height: 1.8, tint: 'gault:#a08a66', coping: 'gault:#8d7a58' },
    // Gates beside both end walls
    { kind: 'board', line: [at(51.6, 11.2), at(53.15, 11.2)], height: 1.8, tint: '#75644e' },
    { kind: 'board', line: [at(130.3, 11.2), at(132.1, 11.2)], height: 1.8, tint: '#75644e' },
  ],
  sheds: [...cycleStores, ...binStores],
  shrubs: beds.flatMap((k): NonNullable<Yard['shrubs']> =>
    [6.5, 7.6, 8.7, 9.7].flatMap((r, j) => {
      if (treeBeds.includes(k) && !j) return []
      const [x, z] = at(party(k) + (j % 2 ? 0.08 : -0.08), r)
      return [[x, z, 0.5 + ((k + j * 3) % 4) * 0.08, ['#6d8048', '#87914f', '#7c5a50', '#5d7741'][(k + j) % 4]]]
    })
  ),
  cars: [...cars, parked(at(24.6, -9.6), at(24.6, 0), 1, 0.96)],
}

/** Brick substation, its doors to the street. Metres along the street and to its two ends. */
export const substation = { from: 132.2, to: 135.1, near: 5.05, far: 13.3, high: 3.6 }
/** Yellow brick wall with a red coping and hairpin railings round the yard of the Royal Standard. */
export const railings: Vec2[] = [at(6.4, -14.1), at(3.7, -13.6), at(4.9, -7.2), at(18.2, -7.2)]
export const rail = { low: 0.92, high: 1.95 }
/** Store with an open side to the drive. */
export const store = { from: 18.3, to: 21.6, near: -7.2, far: -12.6, eaves: 2.15, ridge: 3.25 }
/** Cabinets of the telephone and cable companies, with their widths and heights. */
export const cabinets: [s: number, r: number, wide: number, high: number, tint: string][] = [
  [9.4, -5.05, 0.8, 1.15, '#a9aca6'],
  [16.1, -5.05, 0.78, 1.45, '#33363a'],
  [17.5, -5.05, 0.78, 1.45, '#33363a'],
]

const { walls, solids } = guards(yard)
const box = (s0: number, s1: number, r0: number, r1: number) => quad(s0, s1, r0, r1) as unknown as Quad
export default {
  bounds: [2116, 760, 2204, 928],
  trees: [
    // Behind the boards, 7 m high in the survey without its leaves
    [...at(43, 12.6), 7.8, 5.4],
    // At the corner of the railed yard
    [...at(9.6, -9.6), 6.2, 3.4],
  ],
  walls: [...walls, ['railings', railings, 0.3, rail.high]],
  solids: [
    ...solids,
    ['substation', box(substation.from, substation.to, substation.near, substation.far), substation.high],
    ['store', box(store.from, store.to, store.near, store.far), store.ridge],
    ...cabinets.map(([s, r, wide, high], i): [string, Quad, number] => ['cabinet-' + i, plot(at(s, r), east, wide, 0.4), high]),
  ],
} satisfies PlacePlan
