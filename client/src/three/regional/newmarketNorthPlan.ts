import type { Vec2 } from '../../geo'
import type { Flight, Lot } from './causewayPlan'
import { on } from './napierPlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plans of the buildings on the north side of Newmarket Road from Parsonage Street to the
// building society, of Evening Court and of Darwin House. Each runs along its front (u, from the
// left as seen by a visitor) and into the plot (v). `lift` is the level of the ground before the
// front over the foundation. Outlines follow the map. Heights and the true line of each front
// follow the Environment Agency 1 m survey of 11 December 2019.
export const shop: Lot = { id: 'w172145683', left: [1002.5, -460.9], right: [1017.1, -461.9], lift: 0.08 },
  cottages: Lot = { id: 'w172145683', left: [1015.97, -461.82], right: [1032.5, -463.6], lift: 0.2 },
  pub: Lot = { id: 'w171887754', left: [1032.5, -463.6], right: [1051.6, -466.2], lift: 0.16 },
  mansion: Lot = { id: 'w171887756', left: [1056.1, -475.4], right: [1072.9, -479], lift: 0.58 },
  trio: Lot = { id: 'w172145685', left: [1075.8, -472], right: [1091.7, -475.3], lift: 0.37 },
  twentyThree: Lot = { id: 'w172145681', left: [1091.7, -475.3], right: [1102.1, -477.5], lift: 0.28 },
  terrace: Lot = { id: 'w171887768', left: [1122.5, -478.5], right: [1154.7, -484.9], lift: 0.42 },
  hostel: Lot = { id: 'w171887760', left: [1160.2, -489.5], right: [1168.6, -491.5], lift: 0.14 },
  annexe: Lot = { id: 'w171887762', left: [1156.7, -541.6], right: [1137.2, -534.9], lift: -0.3 },
  society: Lot = { id: 'w137011882', left: [1189.6, -494.8], right: [1214.51, -503.81], lift: 0.1 },
  darwin: Lot = { id: 'w204519911', left: [1225.6, -615.7], right: [1218.5, -645.6], lift: 0 }

/** Canted bay on a front: middle, half the width at the wall and in front, and its depth. */
export type Bay = { x: number; half: number; front: number; out: number }
const bay = (x: number, half = 1.42, front = 0.86, out = 0.78): Bay => ({ x, half, front, out })

/** Nos 17, 19 and 21: the front stands behind the mapped line. */
export const trioFront = 2.05,
  trioParty = [0, 5.4, 10.8, 16.24],
  trioBays = [bay(3.75), bay(7.65), bay(13.85)],
  trioDoors = [1.15, 10.02, 11.55],
  trioFlights = trioDoors.map((x): Flight => ({ x, half: 0.62, steps: 3, rise: 0.17, going: 0.3, landing: 0.5 }))
/** No 23 */
export const lastFront = 1.7,
  lastBays = [bay(2.25, 1.5, 0.92, 0.85), bay(9, 1.5, 0.92, 0.85)],
  lastDoor: Flight = { x: 5.6, half: 0.7, steps: 3, rise: 0.17, going: 0.3, landing: 0.4 }
/** Nos 25 to 37: No 25 is wider and stands nearer the street. */
export const rowFront = 1.7,
  farFront = 0.2,
  farBays = [bay(-6.35, 1.4, 0.86, 0.8), bay(-2.35, 1.4, 0.86, 0.8)],
  farDoor: Flight = { x: -8.95, half: 0.6, steps: 3, rise: 0.17, going: 0.3, landing: 0.4 },
  rowParty = [-0.9, 4, 8.85, 13.7, 18.6, 23.45, 28.3],
  rowBays = [bay(2.35), bay(5.65), bay(12.05), bay(15.35), bay(21.8), bay(25.1)],
  rowDoors = [0, 8.05, 9.65, 17.8, 19.4, 27.45],
  rowFlights = rowDoors.map((x): Flight => ({ x, half: 0.55, steps: 3, rise: 0.17, going: 0.3, landing: 0.4 }))

/** Burleigh House: the west front, the gable beside it, and the bays and the porch before them. */
export const houseFront = 3.5,
  gableFront = 2.2,
  gableFrom = 10.25,
  gableTo = 17,
  houseBay = bay(2.25, 1.35, 0.72, 1.6),
  /** Wall line of the porch from the left: a side, the face with the window, the face with the door, a return. */
  housePorch: Vec2[] = [[6.9, houseFront], [7.25, 1.85], [8.6, 1.85], [9.75, 2.95], [9.75, houseFront]], // prettier-ignore
  gableBay = bay(14.05, 1.6, 0.86, 1.05),
  houseArea = { from: 10.6, to: 16.9, out: 1.75 }

/** Outline of the building society's canopy, on its own plan. */
export const canopy: Vec2[] = [[9.35, 0], [9.35, -2.25], [26.4, -4.95], [26.4, 0]] // prettier-ignore
/** Posts under the front edge of the canopy. */
export const canopyPosts: Vec2[] = [[17.9, -3.2], [25.7, -4.45]] // prettier-ignore

// Walls of the plans which stand behind the mapped outlines.
/** Evening Court, Nos 1 to 9. `door` is the middle of the recessed door, and `flip` puts the garage or window right of it. */
export type Court = Lot & { n: number; deep: number; wide: number; garage?: boolean; flip?: boolean; ends: [boolean, boolean] }
const court = (n: number, id: string, left: Vec2, right: Vec2, deep: number, lift: number, ends: Court['ends'], more: Partial<Court> = {}): Court => ({ n, id, left, right, deep, lift, ends, wide: Math.hypot(right[0] - left[0], right[1] - left[1]), ...more }) // prettier-ignore
export const eveningCourt: Court[] = [
  court(1, 'w172135428', [1191, -533.8], [1188.9, -539.9], 10.88, 0.08, [true, false], { garage: true }),
  court(2, 'w137028812', [1188.9, -539.9], [1186.8, -545.9], 10.91, 0.08, [false, true], { garage: true, flip: true }),
  court(3, 'w172135433', [1170.1, -547.8], [1175.8, -549.9], 10.4, 0.08, [true, false]),
  court(4, 'w172135432', [1175.8, -549.9], [1181.1, -551.7], 10.38, 0.08, [false, false], { flip: true }),
  court(5, 'w172135430', [1181.1, -551.7], [1186.1, -553.6], 10.35, 0.08, [false, true]),
  court(6, 'w137028810', [1187.2, -554.1], [1192.4, -555.9], 10.94, 0.08, [true, false], { garage: true }),
  court(7, 'w172135435', [1192.4, -555.9], [1197.6, -557.8], 10.92, 0.08, [false, false], { garage: true, flip: true }),
  court(8, 'w172135427', [1197.6, -557.8], [1202.8, -559.7], 10.91, 0.08, [false, false], { garage: true }),
  court(9, 'w172135431', [1202.8, -559.7], [1208.5, -561.7], 10.95, 0.08, [false, true], { garage: true, flip: true }),
]
/** Canted bay at the rear, under the balcony, on the rear wall from its own left end. */
export const courtBay = ({ wide, flip }: Court) => ({ x: flip ? 1.95 : wide - 1.95, half: 1.6, front: 0.95, out: 0.8 }) // prettier-ignore

const ring = (lot: Lot, points: Vec2[]) => points.map(([u, v]) => on(lot, u, v))
export const northRings: [id: string, ring: Vec2[]][] = [
  [trio.id, ring(trio, [[0, trioFront], [16.24, trioFront], [16.29, 10.1], [14.55, 10.05], [14.58, 14.64], [0.23, 14.86]])], // prettier-ignore
  [twentyThree.id, ring(twentyThree, [[0, lastFront], [10.68, lastFront], [11.04, 14.02], [0.26, 14.26]])], // prettier-ignore
  [
    terrace.id,
    ring(terrace, [[-10.2, farFront], [-0.9, farFront], [-0.9, rowFront], [28.3, rowFront], [32.6, 1.5], [31.98, 5.47], [28.94, 5.06], [27.62, 11.74], [24.07, 12.34], [23.95, 10.23], [12.83, 10.19], [12.99, 13.02], [9.04, 13.19], [9.19, 10.31], [5.13, 10.4], [4.81, 13.93], [-0.08, 13.98], [-0.27, 10.96], [-9.96, 10.95]]), // prettier-ignore
  ],
  [
    mansion.id,
    ring(mansion, [[0, houseFront], [gableFrom, houseFront], [gableFrom, gableFront], [gableTo, gableFront], [17.13, 14.53], [8.22, 14.5], [8.14, 19.84], [2.9, 19.73], [2.93, 14.61], [-0.03, 14.63]]), // prettier-ignore
  ],
  [society.id, ring(society, [[0, 0], [17.65, 0], [17.65, 2.7], [26.1, 2.7], [26.1, 0], [26.4, 0], [27.86, 18.53], [0.8, 19.28]])], // prettier-ignore
]

const box = (lot: Lot, id: string, u: Vec2, v: Vec2, high: number) =>
  solidQuad(id, [on(lot, u[0], v[0]), on(lot, u[1], v[0]), on(lot, u[1], v[1]), on(lot, u[0], v[1])], high)
const line = (lot: Lot, id: string, points: Vec2[], deep: number, high: number) => solidLine(id, ring(lot, points), deep, high) // prettier-ignore
const bays = (lot: Lot, id: string, all: Bay[], face: number, high: number) =>
  all.map(({ x, half, front, out }, i) =>
    solidQuad(
      `${id}-bay${i}`,
      [on(lot, x - half, face), on(lot, x - front, face - out), on(lot, x + front, face - out), on(lot, x + half, face)], // prettier-ignore
      high
    )
  )
export const newmarketNorthSolids: Solid[] = [
  ...bays(trio, 'newmarket-17', trioBays, trioFront, 4),
  ...bays(twentyThree, 'newmarket-23', lastBays, lastFront, 7),
  ...bays(terrace, 'newmarket-25', farBays, farFront, 7),
  ...bays(terrace, 'newmarket-27', rowBays, rowFront, 7),
  ...bays(mansion, 'burleigh-house', [houseBay], houseFront, 5),
  ...bays(mansion, 'burleigh-gable', [gableBay], gableFront, 9),
  solidQuad('burleigh-porch', [housePorch[0], housePorch[1], housePorch[2], [9.85, 3.05]].map(([u, v]) => on(mansion, u, v)) as [Vec2, Vec2, Vec2, Vec2], 4), // prettier-ignore
  ...line(mansion, 'burleigh-area', [[houseArea.from, houseFront - 0.1], [houseArea.from, gableFront - houseArea.out], [houseArea.to, gableFront - houseArea.out], [houseArea.to, gableFront]], 0.12, 1.1), // prettier-ignore
  ...canopyPosts.map((p, i) => solidPost('society-post' + i, on(society, ...p), 0.16, 3.2)),
  box(annexe, 'annexe-tower', [5, 8.8], [-1.9, 0], 9),
  box(annexe, 'annexe-stair', [-1.35, 0], [16.6, 20.2], 6),
  ...eveningCourt.map((c) => {
    const { x, half, front, out } = courtBay(c),
      u = c.wide - x
    return solidQuad('evening-court-' + c.n, [on(c, u - front, c.deep + out), on(c, u - half, c.deep), on(c, u + half, c.deep), on(c, u + front, c.deep + out)], 2.9) // prettier-ignore
  }),
  box(society, 'society-west', [-1.55, 0], [6.9, 14.5], 10),
  box(society, 'society-east', [26.4, 27.6], [5, 13.5], 9),
]
