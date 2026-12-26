import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { slantedGardens, type Slanted } from '../../slantedGardens'
import { guards, merge, type Edge, type Yard } from '../../yardPlan'

// Back gardens and front yards of Cavendish Road between Wetenhall Road and Cavendish Place,
// and of 3 to 11 and 15 Wetenhall Road. The homes are in streets/w43666135.ts.
//
// From the site plan of the application for 3 Wetenhall Road: how far the gardens of 72 to 94
// and of 3 to 9 run back, their sheds and garages, the garden of 3 which widens behind 1A, and
// the electricity substation beside 15. Lengths are fitted to the mapped houses.
// Measured in the Environment Agency 1 m height survey of 11 December 2019: the trees, and the
// flat room behind 113.
// Seen in the photographs of 3 Wetenhall Road of 2025: its terrace, shrubs and green shed.
// Estimates: the gardens of 111 to 133, all fences, terraces, beds and shrubs, and what the
// front yards are laid with.

/** Metres from the left end of a front, seen from the street, and behind it. */
type Front = (u: number, v: number) => Vec2
const front = ([x, z]: Vec2, [c, d]: Vec2): Front => {
  const long = Math.hypot(c - x, d - z),
    [s, t] = [(c - x) / long, (d - z) / long]
  return (u, v) => [+(x + s * u + t * v).toFixed(2), +(z + t * u - s * v).toFixed(2)]
}
const f111 = front([1815.4, 374.8], [1820.9, 351.1]),
  f121 = front([1821.1, 349.8], [1823.8, 335.9]),
  f125a = front([1820.8, 334.9], [1822.7, 326.3]),
  f94 = front([1834.9, 340.6], [1829.3, 362.8]),
  f82 = front([1830.4, 365], [1825.3, 384.4]),
  f74 = front([1825, 385.5], [1823, 393.7]),
  f127a = front([1833.2, 312.2], [1838.8, 313.6]),
  f127 = front([1840.4, 314.9], [1856.5, 318.8]),
  f133 = front([1858.1, 319.2], [1863.6, 320.4]),
  w3 = front([1859.7, 402.9], [1866.2, 404.6]),
  w5 = front([1868.3, 405], [1887.4, 409.8]),
  w15 = front([1893.4, 411.4], [1898.4, 412.5])

const lines = (f: Front, parties: number[], foot: (i: number) => number): Slanted['lines'] =>
  parties.map((u, i) => [f(u, 0), f(u, foot(i))])
const foot = (rows: Slanted['lines'], tint: string, height = 1.75): Edge => ({
  kind: 'board',
  line: rows.map(([, end]) => end),
  height,
  tint,
})
const six = [0, 1, 2, 3, 4, 5, 6].map((i) => -3.9 + i * 4.467)
const r111 = lines(f111, [0, 6.8, 11.3, 15.8, 20.3, 24.33], () => 28),
  r121 = lines(f121, [0, 4.8, 9.5, 14.16], () => 26),
  r94 = lines(f94, six, () => 30.4),
  // Up to the garden of 3 Wetenhall Road.
  r82 = lines(f82, [0, 5.01, 10.03, 15.04, 20.06], (i) => 31.6 - i * 0.9),
  r127 = lines(f127, [0, 4.7, 9.5, 16.5], () => 21),
  r5 = lines(w5, [0, 4.95, 9.9, 14.85, 19.69], () => 28.2)

/** Yards between the front wall and the house: ends along the front and the depth at both. */
const yards = (f: Front, ends: number[], deep: [number, number], set: number, finishes: string[]): Yard => ({
  paving: finishes.map((finish, i) => {
    const [a, b] = [ends[i] + 0.06, ends[i + 1] - 0.06]
    const at = (u: number) =>
      deep[0] + ((deep[1] - deep[0]) * (u - ends[0])) / (ends[ends.length - 1] - ends[0])
    return { ring: [f(a, set - at(a)), f(b, set - at(b)), f(b, set - 0.02), f(a, set - 0.02)], finish }
  }),
})
const concrete = 'asphalt:#d6cfbf',
  grey = 'asphalt:#a8a49d',
  gravel = 'aggregate:#cdbf9f',
  white = 'aggregate:#e3ddcd',
  slabs = 'flags:#c4bdad',
  bricks = 'brick:#946b58',
  buff = 'flags:#c9b898'

/** Direction from a garden to the street in front of its house. */
const facing = (f: Front) => {
  const [a, b] = [f(0, 0), f(0, -1)]
  return Math.atan2(b[0] - a[0], b[1] - a[1])
}
const west = facing(f82),
  south = facing(w15)
const felt = 'matte:#5b5751'

export const yard = merge(
  slantedGardens({ lines: r111, rears: [7.6, 7.6, 7.6, 7.6, 7.6], seed: 3, deep: 7, thin: 3 }),
  slantedGardens({ lines: r121, rears: [7.6, 7.6, 7.6], seed: 8, skip: [0], deep: 7, thin: 3 }),
  slantedGardens({
    lines: lines(f125a, [0, 8.8], () => 23),
    rears: [10],
    seed: 5,
    skip: [0],
    thin: 3,
  }),
  slantedGardens({ lines: r94, rears: six.slice(1).map(() => 8.05), seed: 1, deep: 7, thin: 3 }),
  slantedGardens({ lines: r82, rears: [7, 7, 7, 7], seed: 6, deep: 7, thin: 3 }),
  slantedGardens({
    lines: lines(f74, [0, 4.2, 8.44], () => 26.3),
    rears: [14.7, 14.7],
    seed: 11,
    skip: [0, 2],
    thin: 3,
  }),
  slantedGardens({ lines: lines(f127a, [0, 5.77], () => 20), rears: [10.9], seed: 4, thin: 3 }),
  slantedGardens({ lines: r127, rears: [7.3, 7.3, 7.3], seed: 9, deep: 7, thin: 3 }),
  // Brick and boards beside the path are drawn with the house.
  slantedGardens({
    lines: lines(f133, [0, 5.63], () => 21),
    rears: [12.4],
    seed: 2,
    skip: [1],
    thin: 3,
  }),
  slantedGardens({ lines: r5, rears: [7.4, 7.4, 7.4, 7.4], seed: 7, deep: 7, thin: 3 }),
  yards(f111, [0, 6.8, 11.3, 15.8, 20.3, 24.33], [1.2, 1.42], 0, [concrete, bricks, slabs, gravel, grey]),
  yards(f121, [0, 4.8, 9.5, 14.16], [1.5, 2.15], 0, [slabs, grey, concrete]),
  yards(f94, six, [1.36, 1.12], 0.65, [gravel, concrete, bricks, grey, slabs, concrete]),
  yards(f82, [0, 5.01, 10.03, 15.04, 20.06], [2, 1.65], 0, [grey, slabs, gravel, concrete]),
  yards(f74, [0, 4.2, 8.44], [1.62, 1.6], 0, [concrete, slabs]),
  yards(w3, [-0.2, 6.8], [2.34, 2.38], 0, [white]),
  yards(w5, [0, 4.95, 9.9, 14.85, 19.69], [2.54, 2.86], 0, [buff, grey, slabs, concrete]),
  // 127A stands off the street, on the private drive.
  yards(f127a, [-0.4, 6.2], [5.6, 5.2], 0, [gravel]),
  yards(w15, [-4, 5.3], [2.86, 3.06], 0, [grey]),
  {
    // Tarmac runs on from the pavement to the wall of 72 and the garden wall behind it, and to
    // the side of 96 as far as its old garage.
    paving: [
      { ring: [w3(-0.1, 12.6), w3(6.8, 12.6), w3(6.8, 7.4), w3(-0.1, 7.4)], finish: slabs },
      // The open paths between 84 and 82 and between 3 and 5 Wetenhall Road.
      { ring: [f94(23, -0.9), f82(-0.1, -1.9), f82(-0.1, 31), f94(23, 30)], finish: grey, y: 0.012 },
      {
        ring: [w3(7.6, -2.2), w3(8.75, -2.3), w5(-0.1, 28), w3(7, 30.4), w3(7, 7.4), w3(7.6, 7.4)],
        finish: grey,
        y: 0.012,
      },
      { ring: [f74(10.65, -0.1), f74(10.55, 26), f74(8.55, 26.4), f74(8.5, 0)], finish: grey, y: 0.03 },
      {
        ring: [
          front([1838.2, 332.2], [1848.9, 334.9])(-0.4, 2.95),
          front([1838.2, 332.2], [1848.9, 334.9])(11.1, 2.95),
          front([1838.2, 332.2], [1848.9, 334.9])(11.1, 0.72),
          front([1838.2, 332.2], [1848.9, 334.9])(-0.4, 0.72),
        ],
        finish: grey,
        y: 0.03,
      },
    ],
    // Terrace, lavender and roses behind no. 3, seen from the garden and from above in 2025.
    shrubs: [
      [0.4, 13.1, 0.55, '#7f9061'],
      [1.3, 13.3, 0.5, '#8d7fa8'],
      [2.2, 13.2, 0.62, '#6f8a45'],
      [3.2, 13.3, 0.5, '#8d7fa8'],
      [4.2, 13.2, 0.55, '#8c9a55'],
      [5.4, 13, 0.8, '#5d7f45'],
      [6.2, 14.6, 0.9, '#6f8a45'],
      [6.3, 17.5, 1, '#5d7f45'],
      [6, 21, 0.85, '#b3ab48'],
      [-2.4, 16, 1, '#5d7f45'],
      [-3.4, 18.5, 0.9, '#7f9061'],
    ].map(([u, v, size, tint]): [number, number, number, string] => [
      ...w3(u as number, v as number),
      size as number,
      tint as string,
    ]),
    edges: [
      foot(r111, '#8a7558', 1.7),
      foot([...r121, [f125a(0, 0), f125a(0, 23)], [f125a(8.8, 0), f125a(8.8, 23)]], '#7d6c56'),
      foot(r94, '#96836a', 1.8),
      { kind: 'board', line: [f82(0, 31.6), f82(20.06, 28)], height: 1.8, tint: '#8a7558' },
      foot(
        lines(f127a, [0, 5.77], () => 20),
        '#6f6351'
      ),
      foot(r127, '#8a7558'),
      foot(r5, '#96836a', 1.65),
      // The garden of 3 widens behind 1A as far as the end wall of Cavendish Place.
      {
        kind: 'board',
        line: [w3(6.95, 9.2), w3(6.9, 30.6), f82(0, 31.6)],
        height: 1.75,
        tint: '#7d6c56',
      },
      // Behind the path beside 84.
      { kind: 'board', line: [f94(22.92, 30.4), f82(0, 31.6)], height: 1.8, tint: '#96836a' },
      { kind: 'board', line: [w15(-0.7, 7), w15(-0.7, 26)], height: 1.7, tint: '#8a7558' },
      { kind: 'palings', line: [w15(-4.5, 6.6), w15(-0.9, 6.6)], height: 1.8, tint: '#5f6a58' },
    ],
    sheds: [
      {
        at: f111(9.05, 16.6),
        yaw: Math.PI + west,
        size: [4, 4, 2.4, 2.4],
        walls: 'brick:#93684f',
        roof: 'metal:#6d7376',
        door: '#e4e1d8',
      },
      // Behind 88 and 90.
      { at: f94(10, 18.6), yaw: west, size: [2.8, 2.9, 1.9, 2.5], walls: 'matte:#7a6650', roof: felt },
      { at: f94(9.2, 27.6), yaw: west, size: [2.4, 2.7, 1.9, 2.3], walls: 'matte:#746049', roof: felt },
      // Brick garage across the garden of 84.
      {
        at: f94(20.7, 27.9),
        yaw: west,
        size: [4, 3.4, 2.2, 3],
        walls: 'gault:#ad9a72',
        roof: 'slate:#73706c',
        door: '#4b5b4d',
      },
      // Behind 78 and 76.
      {
        at: f82(12.6, 26.1),
        yaw: west,
        size: [4.6, 4.4, 2.3, 3.2],
        walls: 'gault:#a8946c',
        roof: 'matte:#77716a',
        door: '#5d5246',
      },
      { at: f82(17.5, 25.6), yaw: west, size: [3.6, 2.8, 2, 2.5], walls: 'matte:#68705f', roof: felt },
      // Green shed of 3 Wetenhall Road, behind its garage.
      { at: w3(-1.5, 11.4), yaw: Math.PI + south, size: [2.2, 3, 2, 2.4], walls: 'matte:#71836f', roof: felt },
      // Electricity substation.
      {
        at: w15(-2.75, 8.6),
        yaw: south,
        size: [3.4, 2.6, 2.4, 2.4],
        walls: 'gault:#ad9a72',
        roof: 'matte:#8b8880',
        door: '#46604b',
      },
    ],
  }
)
const { walls, solids } = guards(yard)

export default {
  bounds: [1787, 291, 1900, 417],
  trees: [
    [1861.5, 350, 7.3, 3.8],
    [1855.6, 378.5, 4.7, 4.4],
    [1848.4, 386.6, 4.8, 4.6],
    [1862.5, 381.5, 4.4, 4.2],
    [1874.8, 379.8, 4, 4.4],
    [1879.8, 383.4, 4.2, 4],
    [1792.6, 346.2, 4.6, 2.8],
    [1791, 365, 4, 4],
    [1796.6, 332.4, 3.5, 2.8],
    [1891.3, 396, 5.4, 3.6],
  ],
  walls,
  solids,
} satisfies PlacePlan
