import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// The ends of Eden Street and of its Backway at Fitzroy Street, both closed to through traffic.
//
// Seen, on https://www.geograph.org.uk/photo/ :
//   6671293 (24 September 2019), 5941831 (28 May 2018): tarmac lane with double yellow lines, a row of setts across its
//     mouth, dark setts and bins on the west side, post with a round sign, name plate, lean-to on brick piers, lamp
//   8158614 (25 August 2020): the row of bins, cars along the west wall
//   4913481 (31 October 2015): block paving at the end of Eden Street
//   8199633 (23 November 2025): white stems of a birch at that end
// Measured in the Environment Agency survey of 11 December 2019: the lean-to, the place of the birch.
// Estimates: which bin stands where, single cars, the bollards of Eden Street, the yard behind 48 to 49.
export const mouth = 'w147495408',
  lane = ['w147495444', 'w147495447']

/** East side of the lane: garden walls, lean-to and the gable of 22 to 28 Fitzroy Street. */
export const east: Vec2[] = [
  [856.6, -240.2],
  [860.1, -249],
  [864.3, -260],
  [869, -272.4],
  [871.7, -283.2],
  [876.7, -298.4],
]
/** West side: the houses of the Backway, the small brick building and 6 to 14 Fitzroy Street. */
export const west: Vec2[] = [
  [851.8, -240.9],
  [852.4, -250.7],
  [856.4, -262],
  [859.7, -270.6],
  [861.3, -270],
  [866.6, -282.7],
  [868.5, -287.3],
  [868.2, -295],
]
/** Between the lane and the dark setts under the bins. */
const kerb: Vec2[] = [
  [866.7, -282.9],
  [869.75, -288.4],
  [870.6, -295.8],
]
const strip = (a: Vec2[], b: Vec2[]): Vec2[] => [...a, ...b.slice().reverse()]
const beside = (line: Vec2[], r: number): Vec2[] =>
  line.map(([x, z], i) => {
    const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [x - ((b[1] - a[1]) / d) * r, z + ((b[0] - a[0]) / d) * r]
  })
export const ground = {
  tarmac: [
    strip(west.slice(0, 2), east.slice(0, 2)),
    strip(west.slice(1, 5), [east[1], east[2], east[3]]),
    [west[4], [866.7, -282.9], east[4], east[3]],
    strip(kerb, [east[4], east[5]]),
  ] as Vec2[][],
  setts: [strip([west[5], west[6], west[7]], kerb)],
  row: [
    [868.2, -295.1],
    [876.7, -298.5],
    [876.55, -297.95],
    [868.2, -294.55],
  ] as Vec2[],
  /** Kerb of the dark setts. */
  edge: kerb,
  /** Block paving at the end of Eden Street, from wall to wall. */
  blocks: [
    [[903.8, -297.1], [910.2, -299.1], [909.4, -292.6], [905.4, -276.5], [896.7, -278.1]],
    [[894, -278.8], [896.7, -278.1], [905.4, -276.5], [906.3, -271.9], [902.5, -269], [898.4, -270.6], [894.1, -272.3], [891.6, -272.7]],
  ] as Vec2[][],
  /** Tarmac between 1 Fitzroy Court and the flats, as far as the yard behind them. */
  yard: [[905.4, -276.5], [912.5, -275.2], [913.1, -280.4], [925.5, -276.8], [926, -282.4], [931.4, -282.2], [933.6, -275.6], [928.6, -272.5], [921.9, -273.9], [920.3, -269], [914.4, -270], [906.3, -271.9]] as Vec2[], // prettier-ignore
  /** Red blocks round the kiosk towards New Square. */
  square: [[806.4, -297.1], [813, -293.3], [818.8, -289.3], [818.2, -286.1], [816.9, -281], [809.4, -284], [807, -287.4]] as Vec2[],
}
export const yellow = {
  east: beside(east.slice(1), -0.3),
  west: beside([[861.6, -270.7], ...kerb], 0.24),
}

const [ux, uz] = [-0.376, 0.927]
/** Lean-to on the lane: its front runs from the gable to the south, and it reaches 5 m back. */
export const shelter = { from: [871.5, -282.9] as Vec2, long: 6.7, deep: 4.9, recess: 1.6, along: [ux, uz] as Vec2, piers: [1.35, 3.1, 4.9, 6.55] }
const under = (s: number, d: number): Vec2 => [shelter.from[0] + ux * s + uz * d, shelter.from[1] + uz * s - ux * d]

export type Container = { at: Vec2; yaw: number; body: string; lid: string }
const out1 = Math.atan2(0.923, 0.384),
  out2 = Math.PI / 2
export const containers: Container[] = [
  { at: [868.55, -285.6], yaw: out1, body: '#a8322c', lid: '#a8322c' },
  { at: [868.98, -287.2], yaw: out1, body: '#254f8c', lid: '#254f8c' },
  { at: [869.05, -288.9], yaw: out2, body: '#5b2a63', lid: '#5b2a63' },
  { at: [869.02, -290.4], yaw: out2, body: '#4d5254', lid: '#d8622c' },
]
export const bollards = {
  steel: [[870.95, -295.75]] as Vec2[],
  black: [[896.35, -272.3], [897.9, -271.75], [901.55, -270.3]] as Vec2[],
}
export const birch: [x: number, z: number, height: number, crown: number, genus: string] = [899.9, -271.4, 8.4, 5, 'Betula']
export const sign = { at: [875.75, -297] as Vec2, yaw: Math.PI - 0.1 }
export const lamp = { at: [868.35, -273.15] as Vec2, yaw: Math.atan2(-0.927, -0.376) }
export const nameplate = { at: [873.95, -290.6] as Vec2, yaw: Math.atan2(-0.954, -0.301), text: 'EDEN STREET BACKWAY', wide: 1.25 }
export const yard: Yard = {
  cars: [
    parked([857.5, -261.6], [859.2, -266], 5),
    parked([855.55, -256.2], [857.3, -260.8], 0),
  ],
  bins: [
    [869.05, -291.75, out2, '#232527'],
    [869.1, -292.45, out2, '#232527'],
    [...under(2.2, 0.9), Math.atan2(-0.927, -0.376), '#2b2d2f'],
    [...under(4, 0.95), Math.atan2(-0.927, -0.376), '#274a86'],
  ],
}

const box = (s0: number, s1: number, d0: number, d1: number): [Vec2, Vec2, Vec2, Vec2] => [under(s0, d0), under(s1, d0), under(s1, d1), under(s0, d1)]
export default {
  bounds: [806, -300, 934, -240],
  ways: [mouth, ...lane],
  trees: [birch],
  solids: [
    ...guards(yard).solids,
    ['shelter', box(0, shelter.long, shelter.recess, shelter.deep), 3.2],
    ['shelter-store', box(0, shelter.piers[0], 0, shelter.recess), 3],
    ['shelter-end', box(shelter.long - 0.2, shelter.long, 0, shelter.recess), 3],
    ...shelter.piers.slice(1).map((s, i): [string, ReturnType<typeof post>, number] => ['shelter-pier-' + i, box(s - 0.2, s + 0.2, 0, 0.4), 3]),
    ...containers.map(({ at, yaw }, i): [string, ReturnType<typeof post>, number] => ['container-' + i, plot(at, yaw, 1.26, 0.98), 1.3]),
    ...[...bollards.steel, ...bollards.black].map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p, 0.16), 1]),
    // Square of soil at the foot of the birch.
    ['birch-bed', plot([birch[0], birch[1]], 0.38, 0.9, 0.9), 0.3],
    ['sign', post(sign.at, 0.1), 3],
    ['lamp', post(lamp.at, 0.18), 6],
    ['nameplate', plot(nameplate.at, nameplate.yaw, nameplate.wide, 0.16), 0.75],
  ],
} satisfies PlacePlan
