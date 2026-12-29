import type { Vec2 } from '../../../../geo'
import { ruler, solids, type Corners, type ParkedCar, type Thing } from '../../laidStreet'
import { courtWall, lane, laneLine, loftFront, row, rowPoint } from '../../maltingLanePlan'
import { eastWall, laneWall, pergolaWall } from '../../newnhamHousePlan'
import type { PlacePlan } from '../../places'

// Malting Lane from wall to wall, and the head of Church Rate Walk. The mapped line runs 1 to
// 1.7 m from the houses on the south side, so the lane has its own kerb there. Views, all
// CC BY-SA 2.0 on Geograph:
//   6721782 (John Sutton, 3 January 2021), 783063 and 787379 (Mr Addlepated, 14 April 2008)
//   and 8337677 (John Sutton, 9 June 2026): the brick footway, its kerb, the three rows of
//   setts beside it and the patched tarmac
//   6767172 (John Sutton, 2 March 2021) and 5525588 (N Chadwick, 20 May 2017): both corners
//   of Newnham Road and their yellow lines
//   787377 (Mr Addlepated, 14 April 2008): the narrow pavement along the fence, with its own
//   kerb and row of setts
//   4055266 (N Chadwick, 28 May 2014): the setts at the west end, the signs, the lamp and
//   the car on the gravel
// Widths are fitted between the walls, everything along the lane is scaled by eye.

/** Along the mapped line from Newnham Road to Newnham Walk. North is on the right. */
export const street = ruler([
  [-261.1, 501.9],
  [-307.5, 509.5],
  [-342.5, 509.9],
  [-381.2, 509.4],
  [-386, 508.2],
  [-396.6, 497],
])

/** Rounded corner from one point to the other, bent towards the tip where both kerbs meet. */
function bend(from: Vec2, tip: Vec2, to: Vec2, steps = 6): Vec2[] {
  return Array.from({ length: steps + 1 }, (_, i): Vec2 => {
    const t = i / steps,
      [a, b, c] = [(1 - t) ** 2, 2 * t * (1 - t), t * t]
    return [a * from[0] + b * tip[0] + c * to[0], a * from[1] + b * tip[1] + c * to[1]]
  })
}

/** Kerb of the footway on the south side, from the road to the drive of the yard. */
export const southKerb: Vec2[] = [
  ...bend([-264.68, 507.2], [-265.05, 503.45], [-269.3, 504.2]),
  [-287.8, 507.02],
  [-307.3, 509.62],
  [-312.2, 509.86],
  [-333, 510.36],
  [-346.8, 510.4],
  [-350.4, 510.4],
  [-377.1, 510.95],
  [-379.4, 511],
]
/** Walls behind it, in the same order. */
export const southBack: Vec2[] = [
  [-266.55, 507.2],
  [-267.8, 505],
  [-268.2, 504.98],
  [-287.8, 507.98],
  [-307.3, 510.48],
  [lane.cottage, laneLine(lane.cottage) - 0.02],
  [lane.loft, laneLine(lane.loft) - 0.02],
  // As far as the leaves of the doors, which stand back in the wall.
  [-338.1, 511.3],
  [-350.4, 511.3],
  [-377.1, 511.73],
  [-379.4, 511.8],
]
/** The strip before The Loft: tarmac before the garage, then the bed behind the white rail. */
const [cottage, loft] = loftFront
const part = (t: number): Vec2 => [cottage[0] + (loft[0] - cottage[0]) * t, cottage[1] + (loft[1] - cottage[1]) * t] // prettier-ignore
export const apron: Vec2[] = [
  [lane.cottage, laneLine(lane.cottage) - 0.05],
  cottage,
  part(0.58),
  [part(0.58)[0], laneLine(part(0.58)[0]) - 0.05],
]
export const bed: Vec2[] = [
  [part(0.58)[0], laneLine(part(0.58)[0]) - 0.03],
  part(0.58),
  loft,
  [lane.loft, laneLine(lane.loft) - 0.03],
]

/** Fence of the fellows' garden and walls on the other side, from the west. */
const northWall: Vec2[] = [...pergolaWall, ...laneWall.slice(1), ...eastWall.slice(0, 2), [-273.4, 501.78]]
// Every kerb runs from left to right as seen from the road, with the ground behind it on its left.
/** The corner of Newnham Road, a flagged pavement that ends where the lane narrows. */
export const northKerb: Vec2[] = bend([-273.4, 502], [-266.9, 501.35], [-265.92, 498.3])
export const northBack: Vec2[] = [
  [-273.4, 501.78],
  [-268, 500.85],
  [-268.62, 499.2],
  [-267.72, 498.3],
]

/** Flags between the pavement of Newnham Road and the timber gates beside the corner. */
export const gateFlags: Vec2[] = [
  [-268.57, 497.04],
  [-267.81, 499.16],
  [-268.3, 499.33],
  [-269.06, 497.22],
]

// West end. The kerbs open towards Ridley Hall Road and Newnham Walk.
/** Fence round the corner of the garden, from the end of the straight fence. */
export const cornerFence: Vec2[] = [
  [-381, 506.75],
  [-384.2, 505.2],
  [-387.6, 501.1],
  [-390.5, 495],
  [-391.72, 489],
]
export const westKerb: Vec2[] = [
  [-393.5, 491.6],
  [-393.45, 493.9],
  [-392.7, 497.4],
  [-391.1, 500.1],
  [-387.2, 504.35],
  [-384.2, 506.55],
  [-381, 507.45],
  [-344.2, 507.45],
]
export const westBack: Vec2[] = [[-391.25, 491.6], ...cornerFence.slice(0, 4).reverse(), pergolaWall[0]]
export const farKerb: Vec2[] = [
  [-391.1, 508.1],
  [-394.4, 504.75],
  [-397.6, 501.35],
  [-399.4, 499.75],
  [-401.9, 499.15],
]
export const farBack: Vec2[] = [
  [-391.45, 508.55],
  [-393.1, 508.15],
  [-394.75, 506.75],
  [-396.35, 505.05],
  [-398.05, 503.35],
  [-400.1, 501.95],
  [-402.15, 500.55],
]
/** The whole carriageway, from the edge of Newnham Road to the middle of the junction. */
export const tarmac: Vec2[] = [
  [-264.45, 507.3],
  ...southKerb.slice(1),
  [-379.4, 512],
  [-384.6, 512.2],
  [-385.35, 511.7],
  [-391.35, 510.4],
  ...farKerb,
  [-401, 496.2],
  [-396.6, 497],
  [-396.4, 491.6],
  ...westKerb,
  ...northWall,
  ...northKerb,
  [-265.6, 498.2],
]
/** Setts between the junction and the bend. */
export const setts: Vec2[] = [
  [-387.4, 504.15],
  [-391.1, 500.1],
  [-392.7, 497.4],
  [-398.2, 500.95],
  [-394.4, 504.75],
  [-391.1, 508.1],
]
/** Patches of newer and older tarmac: middle, length along the lane, width and tone. */
export const patches: [s: number, right: number, long: number, wide: number, pale: boolean][] = [
  [17.5, 0.35, 1.5, 1.05, true],
  [22.4, -0.1, 0.7, 0.5, true],
  [31.2, 0.45, 2.6, 1.5, false],
  [35.8, 0.1, 0.5, 2.4, true],
  [43.5, 0.5, 1.1, 0.9, true],
  [57.5, -0.1, 5.2, 1.1, false],
  [66, 0.05, 1.8, 0.8, true],
  [74.4, 0.32, 2.35, 0.58, false],
  [79.1, 1.02, 0.88, 1.65, true],
  [81.6, 0.62, 2.65, 1.16, false],
  [89, 0.2, 7, 1.3, false],
  [101, 0.6, 1.6, 1.2, true],
]
/** Double yellow lines at the corners, beside the kerbs. */
export const yellow: Vec2[][] = [southKerb.slice(0, 8), northKerb, westKerb.slice(0, 6), farKerb.slice(0, 4)]
/** Red patch with the figure 20 at the mouth, read from 5396672 (N Chadwick, 17 February 2017). */
export const roundel = { s: 9.6, right: 0.35 }

/** Tarmac of Church Rate Walk from wall to railing. */
export const walk: Vec2[] = [
  [-385.35, 511.8],
  [-386.2, 514.65],
  [-392.3, 544.6],
  [-395.05, 544.9],
  rowPoint(row.south, -1.2),
  rowPoint(row.low + 0.06, -1.2),
  rowPoint(row.low + 0.06, 0.02),
  [-391.18, 518.85],
  [-393.85, 518.3],
  [-392.78, 511.82],
  courtWall[2],
]

export const signs: { at: Vec2; yaw: number }[] = [
  { at: [-388.34, 502.58], yaw: -2.24 },
  { at: [-392.42, 507.2], yaw: -2.24 },
]
export const lamps: { at: Vec2; yaw: number; high: number }[] = [
  { at: [-393.6, 507.75], yaw: 2.36, high: 6.2 },
  { at: [-387.78, 521.5], yaw: -1.37, high: 5 },
]
/**
 * The small silver car on the gravel. The dark one before the garage of The Loft is left out,
 * because it would close the doors behind it.
 */
export const cars: ParkedCar[] = [{ at: [-397.3, 507.9], yaw: 2.96, paint: 4 }]
/** Two wheeled bins at the railings of the cottages, as in 2203457 (20 December 2010). */
const railingYaw = Math.atan2(-(540.5 - 518.8), -395.3 + 391.2) + Math.PI
export const bins: Thing[] = [19.55, 20.3].map((t, i) => ({
  at: rowPoint(t, -0.75),
  yaw: railingYaw,
  kind: i ? 0 : 1,
}))

export default {
  bounds: [-403, 488, -263, 546],
  ways: ['w3997939', 'w989055314', 'w1113776298'],
  unraised: ['w3997939', 'w989055314', 'w1113776298'],
  // Crowns over the garden walls, from the 1 m laser survey. The dark ones are evergreens in
  // the views. The magnolia by the garden door stands over the wall in 5296559 and 6740730.
  trees: [
    [-271.4, 527.3, 6.2, 4.6, 'Magnolia'],
    [-378.4, 520.6, 10.2, 8.4, 'Taxus'],
    [-380.2, 527.6, 13, 7.6, 'Taxus'],
    [-353, 538.5, 11.7, 14.5],
    [-373.4, 541.5, 7.9, 6.2],
    [-375.2, 532.6, 7.4, 5.6],
    [-385.6, 537.8, 7.7, 7.2],
    [-303.2, 540.2, 9.3, 8.4],
    [-318.2, 541, 6.9, 7.6],
  ],
  walls: [['corner', cornerFence, 0.1, 1.85]],
  solids: [
    ...solids.cars(cars),
    ...solids.bins(bins),
    ...solids.posts('sign', signs.map(({ at }) => at), 0.1, 3), // prettier-ignore
    ...solids.posts('lamp', lamps.map(({ at }) => at), 0.18, 5), // prettier-ignore
  ] as [string, Corners, number][],
} satisfies PlacePlan
