import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame } from '../../sturtonEdges'
import { plot, post } from '../../yardPlan'

// East Road from Broad Street to Crispin Place: lamps, the crossing at the end of Norfolk Street, cycle
// stands, telephones, the guard rail before the flats and the planting beside the school. Seen in:
//   https://www.geograph.org.uk/photo/7783932 (28 May 2024), lamps, low timber rail and the trees behind it
//   https://www.geograph.org.uk/photo/4813193 (19 April 2015), the same rail and the signals
//   https://www.geograph.org.uk/photo/6671284 (24 September 2019), guard rail, telephones and trees at the flats
//   https://www.geograph.org.uk/photo/4982749 (12 March 2016), cycle stands at the corner of Broad Street
// OpenStreetMap has the stands, telephones and the crossing. Trees follow the height survey of 2019. The
// places of the lamps along the road, shrubs and the ends of both rails are estimates.
const south = wayFrame([
    [1114.7, -108.7],
    [1068.7, -45.8],
  ]),
  north = wayFrame([
    [1129, -127.9],
    [1114.7, -108.7],
  ]),
  junction = wayFrame([
    [1135.2, -135.9],
    [1129, -127.9],
  ]),
  /** The cycle lane before the flats, going north-east from Norfolk Street. */
  lane = wayFrame([
    [1155.4, -148.5],
    [1191.8, -190.6],
  ])

/**
 * Paint beside both kerbs in the view of 28 May 2024: double yellow lines, and the cycle lanes with their
 * bicycles. The lengths of the dashes and the places of the bicycles are estimates.
 */
export const lines: { way: string; from: number; to: number }[] = [
  { way: 'w54624716', from: 5, to: 24 },
  { way: 'w54621757', from: 0, to: 76 },
]
export const riders = [
  { ...south(14, 3.1), heading: -1 },
  { ...south(58, 3.1), heading: -1 },
  { ...south(6, -3.1), heading: 1 },
  { ...south(50, -3.1), heading: 1 },
].map(({ at, along: [u, v], heading }) => ({ at, yaw: Math.atan2(-v * heading, u * heading) }))

/** Columns with the arm over the road, on the side of the school. */
export const lamps = [south(10, -5.62), south(42, -5.62), north(9, -5.62), lane(12, 2.62), lane(44, 2.62)].map(({ at, along: [u, v] }, i) => ({
  at,
  yaw: i < 3 ? Math.atan2(-v, u) : Math.atan2(v, -u),
}))
/** Low rail of round timber behind the pavement. */
export const rail: Vec2[] = [north(2.4, -6.3).at, north(19.6, -6.3).at]
/** Steel guard rail between the cycle lane and the pavement, open at the steps of the flats. */
export const guard: Vec2[][] = [
  [lane(8.5, 1.72).at, lane(16.5, 1.72).at],
  [lane(24, 1.72).at, lane(41, 1.72).at],
]
/** Signals on both sides of the crossing: place and the two directions of the heads. */
export const signals = [junction(2.5, -4.55), junction(2.5, 4.55)].map(({ at, along: [u, v] }) => ({
  at,
  yaw: Math.atan2(-u, -v),
}))
/** The end of Caroline Place, which the map leaves short of the pavement. */
export const mouth: Vec2[] = [
  [1125.2, -106.3],
  [1121.2, -107.65],
  [1119.45, -105.25],
  [1119, -104.55],
  [1124.05, -102.85],
]
/** Telephones with a red cap, open to the side given. */
export const phones: { at: Vec2; yaw: number }[] = [
  { at: [1158.8, -144.1], yaw: Math.atan2(-0.76, -0.65) },
  { at: [1159.7, -145.15], yaw: Math.atan2(-0.76, -0.65) },
  // OpenStreetMap has it on the kerb, where it would close the pavement. It stands on the bricks behind.
  { at: [1159, -177.8], yaw: Math.atan2(0.76, 0.65) },
]
/** Steel hoops: middle of the row, its direction, number, and which of them hold a bicycle. */
export const stands: { at: Vec2; along: Vec2; count: number; bikes: number[] }[] = [
  { at: [1149.7, -128.9], along: [-0.8, -0.6], count: 8, bikes: [1, 2, 5, 6] },
  { at: [1078.9, -47.5], along: [0.92, 0.39], count: 2, bikes: [0] },
  { at: [1137.1, -153.8], along: [0.727, 0.686], count: 2, bikes: [1] },
  { at: [1115.9, -166.2], along: [0.75, -0.66], count: 4, bikes: [1, 3] },
]
export const pitch = 1
export const hoops = stands.flatMap(({ at: [x, z], along: [u, v], count, bikes }) =>
  Array.from({ length: count }, (_, i) => {
    const s = (i - (count - 1) / 2) * pitch
    return { at: [x + u * s, z + v * s] as Vec2, yaw: Math.atan2(-v, u), bike: bikes.includes(i), kind: i % 3 }
  })
)
/** Paving under the stands on the green. */
export const apron: Vec2[] = (
  [
    [-4.4, -1.5],
    [4.4, -1.5],
    [4.4, 0.9],
    [-4.4, 0.9],
  ] as Vec2[]
).map(([a, b]) => [1149.7 - 0.8 * a + 0.6 * b, -128.9 - 0.6 * a - 0.8 * b])

/** Metres along the front of The Six Six on East Road from the corner with its door, then out from it. */
const six = (s: number, d: number): Vec2 => [1131.1 + 0.686 * s + 0.727 * d, -149.8 - 0.727 * s + 0.686 * d]
const outwards = Math.atan2(0.727, 0.686)
/**
 * Before The Six Six in 2026: oak bollards with a red band, two road signs, the board with the menu
 * and two black bins (https://capturingcambridge.org/the-kite/east-road/170-east-road/). Places are scaled from the door.
 */
export const oaks: Vec2[] = [
  [1129.3, -148.65],
  [1131.35, -148.5],
]
export const noMotors = { at: [1131.75, -148.6] as Vec2, yaw: 0.1 }
export const noEntry = { at: six(1.55, 0.95), yaw: 0.5 }
export const menu = { at: six(1.25, 1.75), yaw: 0.35 }
export const bins = [2.7, 3.86].map((s) => ({ at: six(s, 0.8), yaw: outwards }))
/** Paving from the shops of w1037950900 to the back of the mapped pavement. */
export const fronts: Vec2[] = [
  [1115.5, -150.25],
  [1097.6, -167.05],
  [1098.15, -167.65],
  [1116.05, -150.85],
]

/** Pillar box on Burleigh Street before 31 to 39, mapped in OpenStreetMap. */
export const pillarBox: { at: Vec2; yaw: number } = { at: [1081.1, -187.4], yaw: Math.atan2(-0.69, 0.73) }

/** Screen of shrubs behind the timber rail, with a gap for the view of 172 East Road. */
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [3.6, 8.3, 1.7],
  [5.6, 8.7, 2.3],
  [7.7, 8.4, 2],
  [9.4, 9.4, 2.4],
  [12.3, 10.2, 2.2],
  [15, 9.4, 2.3],
  [16.3, 8.4, 1.9],
  [18.4, 8.6, 2.2],
  [6.4, 11, 2.2],
  [9.4, 11.8, 2.5],
  [12.2, 12.4, 2.3],
  [15.2, 11.6, 2],
].map(([s, r, size], i) => [...north(s, -r).at, size, ['#4b6d38', '#5d7f45', '#3f6636', '#6a8748'][(i * 3) % 4]])

export default {
  bounds: [1066, -189, 1187, -44],
  trees: [
    // The belt behind the timber rail and inside the fence of the school.
    [...north(8.4, -9.9).at, 8.5, 4.8],
    [...north(15.6, -10.4).at, 7.5, 4.4],
    [1124.4, -97.6, 11, 5.4, 'Tilia'],
    [1131.4, -93, 8, 5],
    [1138.6, -92.6, 8.5, 5],
    // Birches on the green before Amblecote.
    [1170.4, -136.2, 8.2, 4.2, 'Betula'],
    [1167.2, -140.6, 7.4, 4, 'Betula'],
  ],
  walls: [
    ['timber-rail', rail, 0.14, 0.8],
    ...guard.map((line, i): [string, Vec2[], number, number] => ['guard-rail-' + i, line, 0.08, 1.12]),
  ],
  solids: [
    ...lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p.at, 0.18), 9]),
    ...signals.map((p, i): [string, ReturnType<typeof post>, number] => ['signal-' + i, post(p.at, 0.16), 3.4]),
    ...phones.map((p, i): [string, ReturnType<typeof post>, number] => ['phone-' + i, plot(p.at, p.yaw, 0.9, 0.9), 2.4]),
    ...oaks.map((p, i): [string, ReturnType<typeof post>, number] => ['oak-' + i, post(p, 0.2), 1.05]),
    ['no-motors', post(noMotors.at, 0.1), 2.7],
    ['no-entry', post(noEntry.at, 0.1), 3.2],
    ['menu', plot(menu.at, menu.yaw, 0.72, 0.6), 1.2],
    ...bins.map((p, i): [string, ReturnType<typeof post>, number] => ['bin-' + i, plot(p.at, p.yaw, 1.08, 0.94), 1.45]),
    ['pillar-box', post(pillarBox.at, 0.5), 1.45],
    ...hoops.map((p, i): [string, ReturnType<typeof post>, number] => ['hoop-' + i, plot(p.at, p.yaw, p.bike ? 0.5 : 0.1, p.bike ? 1.7 : 0.8), p.bike ? 1.05 : 0.8]),
    ...shrubs.map(([x, z, size], i): [string, ReturnType<typeof post>, number] => ['shrub-' + i, post([x, z], size * 0.75), size * 0.9]),
  ],
} satisfies PlacePlan
