import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { plot, type Floor } from './placeFloors'
import { frameAt, frameOf, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// The Granta, Newnham Road, with the house over the carriage passage beside it: lines of the
// walls, the porch, the gate and the terraces over the mill pit. The painters and the route
// planner read the same figures. This file holds no drawing code.
export const pubId = 'w143469264'
export const passageId = 'w143469257'

const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const gap = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
// The same middle height of the corners as in foundations.ts, which loads much more.
const middle = (ring: Vec2[]) => {
  const h = ring.map((p) => terrainHeight(...p)).sort((a, b) => a - b),
    n = h.length
  return n % 2 ? h[(n - 1) / 2] : (h[n / 2 - 1] + h[n / 2]) / 2
}

/** Outline of the pub on the map. */
export const pubRing: Vec2[] = [
  [-259.5, 482.1],
  [-250.2, 478.7],
  [-245.8, 484.9],
  [-238.1, 479.4],
  [-241.2, 475.3],
  [-243, 470.7],
  [-261.2, 477.6],
]
export const pubLevel = middle(pubRing)
export const [southWest, porchEnd, bankWest, bankEast, rearEast, rearNorth, northWest] = pubRing
/** The tall front house takes 10.7 m of the outline. The laser survey shows its end behind the verandah. */
export const long = 10.7
export const southEast = mix(southWest, rearEast, long / gap(southWest, rearEast))
export const northEast = mix(northWest, rearNorth, long / gap(northWest, rearNorth))
const front = frameOf(southWest, southEast)
/** Metres along the south front from the road, and out from it. */
export const onFront = (u: number, out: number): Vec2 => front(u - long / 2, out)

/** Floor of the ground storey and of the verandah, over the foundation. */
export const floorAt = 1.1
/** Middle of the porch, of its columns, and how far it stands out. */
export const porch = { u: 4.5, column: 0.83, out: 1.15 }
export const flight = { half: 0.62, landing: 0.7, run: 1.62, risers: 6 }
/** Landing at the west end of the verandah, and the stair down to the yard before the third bay. */
export const landing = { from: 8.4, out: 1.75 }
export const sideStair = { from: 6.9, lane: [0.35, 1.5] as Vec2, risers: 6 }

/** Verandah: metres along its front from the middle, and out from the mapped edge. */
export const onVerandah = frameOf(bankWest, bankEast)
export const verandah = { half: gap(bankWest, bankEast) / 2, deep: 7.6, face: 0.5, ridge: -3.4 }

/** Outline of the passage house on the map, from its north corner on the road. */
export const passageRing: Vec2[] = [
  [-263, 474.3],
  [-258.4, 471.9],
  [-262, 465.8],
  [-266.5, 468.1],
]
export const passageLevel = middle(passageRing)
const [jamb, rearJamb, rearCorner, corner] = passageRing
export { corner, jamb, rearCorner, rearJamb }
/** The rear wall of the upper floor meets the north wall of the pub here. */
export const rearMeet: Vec2 = [-256.15, 475.69]
/** Corners of the first floor over the open way. */
export const overWay: Vec2[] = [jamb, northWest, rearMeet, rearJamb]
/** Head of the carriage way, over the foundation of the house. */
export const wayHead = 2.78
export const grantaCeilings = [{ roof: overWay, low: passageLevel + wayHead - 0.05, high: passageLevel + 6.4 }]

/** Metres along Newnham Road from the mapped bend before the terrace, and out from its line. */
export const onRoad = (t: number, d: number): Vec2 => [
  -269 + 0.3401 * t + 0.9404 * d,
  478.7 + 0.9404 * t - 0.3401 * d,
]
const boundary = 7.4
export const pierSize = 0.6
export const piers: Vec2[] = [onRoad(6.95, boundary), onRoad(9.55, boundary)]
/** Middle of both leaves of the gate, folded back into the yard beside the piers. */
export const leaves: Vec2[] = [onRoad(7.29, boundary + 0.8), onRoad(9.21, boundary + 0.8)]
/** Low brick wall of the yard with railings on top, then the timber fence to the bank. */
export const yardWall: Vec2[] = [onRoad(9.85, boundary), onRoad(16.6, boundary)]
export const yardFence: Vec2[] = [onRoad(18.3, boundary), [-255.3, 495], [-247.2, 495.2]]
export const wallThick = 0.24
export const lamp: Vec2 = onRoad(1.9, 7.1)
/** Dark sheds of the punt hire at the south end: middle, size and turn. */
export const sheds: { at: Vec2; w: number; d: number; yaw: number }[] = [
  { at: [-248.9, 493], w: 2.7, d: 2.2, yaw: 0.05 },
  { at: [-252.6, 493.3], w: 2.5, d: 2, yaw: 0.05 },
]
export const yardTables: [x: number, z: number, yaw: number, shade: boolean][] = [
  [-251.5, 484, 0.35, true],
  [-254.4, 489.4, 0.2, true],
  [-255.9, 486.3, 0.5, false],
  [-250.4, 488.2, 0.1, true],
]
/** Planter with a bush before the wall, as in 2020. */
export const planter = onRoad(13.4, 6.78)

/** Raised terrace over the pond wall, east of the verandah. Level over the river. */
export const terraceTop = 2.2
export const terraceRing: Vec2[] = [
  [-237.85, 480],
  [-235.5, 478.3],
  [-231.15, 474.62],
  [-230.95, 471.95],
  [-232.5, 467.9],
  [-242, 467.5],
  [-243, 470.7],
  [-241.2, 475.3],
]
const foot = (p: Vec2) => terrainHeight(...p) + 0.03
const quad = (id: string, ring: Vec2[], height: number) =>
  solidQuad(id, ring as [Vec2, Vec2, Vec2, Vec2], height)

// A name outside the map leaves the drawing of treads and rails to the pub.
const way = 'granta-porch'
const side: Vec2 = [-porch.u - flight.half, -porch.u + flight.half],
  toMap = ([u, v]: Vec2) => onFront(-u, v),
  top = pubLevel + floorAt,
  end = flight.landing + flight.run
export const grantaFloors: Floor[] = [
  plot(toMap, way, side, [0, flight.landing], top, 'ns'),
  plot(
    toMap,
    way,
    side,
    [flight.landing, end],
    (_, v) => (v === flight.landing ? top : foot(onFront(porch.u, end))),
    'ns'
  ),
]

const t = terraceRing
export const grantaEdges: Solid[] = [
  ...[-1, 1].map((s, i) =>
    solidBox('granta-pedestal-' + i, onFront, porch.u + s * porch.column, 0.66, 0.42, 1.3, 1.9)
  ),
  ...[-1, 1].map((s, i) =>
    solidBox('granta-cheek-' + i, onFront, porch.u + s * (flight.half + 0.08), 1.8, 0.12, 1.05, 1)
  ),
  ...leaves.map((p, i) => solidBox('granta-leaf-' + i, frameAt(p, 0.347), 0, 0, 0.96, 0.1, 1.8)),
  // The landing of the verandah with its stair.
  quad(
    'granta-landing',
    [
      onFront(sideStair.from, 0),
      onFront(10.35, 0),
      onFront(10.35, landing.out),
      onFront(sideStair.from, landing.out - 0.2),
    ],
    1.3
  ),
  ...piers.map((p, i) => solidPost('granta-pier-' + i, p, pierSize, 2.3, 0.347)),
  ...solidLine('granta-wall', yardWall, wallThick, 1.75),
  ...solidLine('granta-fence', yardFence, 0.12, 1.5),
  ...sheds.map(({ at, w, d, yaw }, i) => solidBox('granta-shed-' + i, frameAt(at, yaw), 0, 0, w, d, 2.3)),
  ...yardTables.map(([x, z, yaw], i) =>
    solidBox('granta-table-' + i, frameAt([x, z], yaw), 0, 0, 1.6, 1.35, 0.75)
  ),
  solidPost('granta-lamp', lamp, 0.2, 3),
  solidPost('granta-planter', planter, 0.62, 1.1, 0.347),
  quad('granta-terrace-0', [t[0], t[1], t[5], t[7]], 1.9),
  quad('granta-terrace-1', [t[1], t[2], t[3], t[4]], 1.9),
  quad('granta-terrace-2', [t[1], t[4], t[5], t[6]], 1.9),
]
