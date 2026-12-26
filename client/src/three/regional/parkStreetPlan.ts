import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Furniture, walls and gates at the south end of Park Street that nobody can
// walk through. The painters in parkStreetGround.ts and the route planner both
// read these figures. No survey gives them. They are estimates from the
// photographs named in the two models, w151527561 and w965378222.

/** The front of the ADC Theatre, from its south corner. U runs north along it, V out to the street. */
export const adcFront: [Vec2, Vec2] = [
  [178.4, -498.9],
  [174.9, -509.3],
]
export const adcYaw = yawOf(...adcFront)
export const adcAt = frameAt(adcFront[0], adcYaw)
/** Entrance of the theatre: a recess with a square cheek on the left and a splayed one on the right. */
export const adcDoor = { from: 5.05, to: 9.55, inner: 8.6, head: 2.35, deep: 1.4 }
/** The outline of the theatre with that recess, in the side that begins at its seventh corner. */
export function adcRing(ring: Vec2[]): Vec2[] {
  const { from, to, inner, deep } = adcDoor
  return [
    ...ring.slice(0, 7),
    adcAt(from, 0),
    adcAt(from, -deep),
    adcAt(inner, -deep),
    adcAt(to, 0),
    ...ring.slice(7),
  ]
}
/** The 1969 front of the Meeting House, from the corner of Jesus Lane. */
export const meetingDoor: [Vec2, Vec2] = [
  [187.3, -478.6],
  [183.6, -484.1],
]
export const meetingYaw = yawOf(...meetingDoor)
export const meetingAt = frameAt(meetingDoor[0], meetingYaw)
/** The older front towards the theatre, from the foot of the stair tower. */
export const roomFront: [Vec2, Vec2] = [
  [183.8, -486],
  [178.8, -497.7],
]
/** The blue strip of the theatre and the roof behind it close the wedge between both buildings.
 * Its back corners lie beside the corner of the Meeting House at [171.1, -493.5]. A hand is
 * left free along both walls. */
const wedge: [Vec2, Vec2, Vec2, Vec2] = [
  adcAt(-0.08, -0.05),
  adcAt(-1.18, -0.05),
  adcAt(-2.71, -8.6),
  adcAt(-2.33, -8.6),
]
export const roomYaw = yawOf(...roomFront)
export const roomAt = frameAt(roomFront[0], roomYaw)

/** Sheffield stands in echelon beside the 1777 room: first, spacing, count, distance from the wall. */
export const stands = { from: 3.7, gap: 1.28, count: 7, out: 1.32, turn: 0.72 }
/** Two timber planters with a seat between them, across the pavement from the notice board. */
export const planters = { u: 2.35, out: [2.2, 5.0], w: 1.25, h: 0.66 }
export const lampAt: Vec2 = roomAt(4.1, 3.35)
/**
 * The other lamp of the street stands before the garden wall on the east side,
 * north of its gate. https://www.geograph.org.uk/photo/7927091 (21 November 2024)
 */
export const eastLamp = { at: [179.27, -532.03] as Vec2, yaw: -1.008 }
/** Twin posts of the traffic sign at the mouth of the street, facing the junction. */
export const signAt = { at: [191.75, -488.6] as Vec2, yaw: 0.42, w: 0.86 }
/** Signals: at the kerb of Jesus Lane for drivers from the west, and at the corner for those from the east. */
export const signals: { at: Vec2; yaw: number }[] = [
  { at: [185.4, -475.2], yaw: yawOf([184.4, -476.9], [187.3, -478.6]) - Math.PI / 2 },
  { at: [195.9, -485.9], yaw: 2.2 },
]
export const bollards: Vec2[] = [meetingAt(0.55, 1.5), meetingAt(0.95, 3.1)]
export const bin = { at: [186.55, -477.55] as Vec2, yaw: yawOf([184.4, -476.9], [187.3, -478.6]) }

/** Boarded gate and brick pier north of the poster wall, in the frame of the theatre front. */
export const yardGate = { from: 15.42, to: 17.3, out: -1.05, h: 2.25, pier: 0.62, high: 2.5 }
/** Limits of the outside stair and its landing in the yard behind the gate. */
export const yardStair = { u: 14.93, out: -4.68, r: 0.86, high: 3.02 }
/** The street tree on the verge beyond the gate. */
export const verge = { at: [173.05, -520.1] as Vec2, girth: 0.4 }

// The gault wall on the east side. The mapped axis of the street runs about
// 3 m too far east, so the wall is set back from the drawn pavement rather
// than from the kerb. Its north end meets the first house of the terrace and
// its south end the west wall of Little Trinity.
export const eastWall = {
  north: [175.79, -538.46] as Vec2,
  south: [180.69, -530.67] as Vec2,
  hinge: [183.09, -526.86] as Vec2,
  end: [183.85, -524.65] as Vec2,
  /** West side of Little Trinity. The wall closes the notch that the mapped outline has beside its back range. */
  house: [187.88, -518.62] as Vec2,
  back: [182.3, -541.1] as Vec2,
  h: 2.4,
  d: 0.34,
  gate: 2.15,
  pier: 0.56,
}

function solids(): Solid[] {
  const { from, gap, count, out } = stands,
    row = (count - 1) * gap
  const { h, d, gate, pier } = eastWall,
    wallYaw = yawOf(eastWall.south, eastWall.north)
  const g = yardGate,
    post = g.to + g.pier / 2 + 0.03
  return [
    solidBox('stands', roomAt, from + row / 2, out, row + 0.75, 0.95, 0.8),
    ...planters.out.map((v, i) =>
      solidBox('planter-' + i, meetingAt, planters.u, v, planters.w, planters.w, 0.9)
    ),
    solidBox('seat', meetingAt, planters.u, (planters.out[0] + planters.out[1]) / 2, 0.5, 1.6, 0.46),
    solidPost('lamp', lampAt, 0.2, 8, roomYaw),
    ...[-1, 1].map((s) =>
      solidPost('sign-' + s, frameAt(signAt.at, signAt.yaw)((s * signAt.w) / 2 - s * 0.08, 0), 0.1, 3)
    ),
    ...signals.map(({ at, yaw }, i) => solidPost('signal-' + i, at, 0.17, 3.4, yaw)),
    ...bollards.map((at, i) => solidPost('bollard-' + i, at, 0.16, 1, meetingYaw)),
    solidQuad('wedge', wedge, 6),
    solidPost('bin', bin.at, 0.5, 1.1, bin.yaw),
    solidBox('yard-gate', adcAt, (g.from + g.to) / 2, g.out, g.to - g.from, 0.1, g.h),
    solidBox('yard-pier', adcAt, post, g.out, g.pier, g.pier, g.high),
    solidPost('stair', adcAt(yardStair.u, yardStair.out), 1.7 * yardStair.r, yardStair.high, adcYaw),
    solidPost('tree', verge.at, 2 * verge.girth, 3),
    ...solidLine('east-wall', [eastWall.north, eastWall.south], d, h),
    ...solidLine('east-gate', [eastWall.south, eastWall.hinge], 0.1, gate),
    // From there to `house` the wall stands on the outline of Little Trinity, which is solid already.
    ...solidLine('east-end', [eastWall.hinge, eastWall.end], d, h),
    solidPost('east-lamp', eastLamp.at, 0.2, 8, eastLamp.yaw),
    ...solidLine('east-return', [eastWall.back, eastWall.north], d, h),
    ...[eastWall.south, eastWall.hinge].map((at, i) => solidPost('east-pier-' + i, at, pier, h + 0.1, wallYaw)),
  ].map((s) => ({ ...s, id: 'park-street-' + s.id }))
}
export const parkStreetSolids = solids()
