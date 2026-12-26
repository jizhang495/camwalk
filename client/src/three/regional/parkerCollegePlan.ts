import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Emmanuel College along Parker Street: the Hostel, Emmanuel House, the
// gateway east of them and the grey garden wall to the west. U runs along
// each street front from its east end, V runs back into the garden. No
// drawing imports, because the route planner loads this file first.
const site = (origin: Vec2, end: Vec2) => {
  const yaw = Math.atan2(origin[1] - end[1], end[0] - origin[0]),
    at = frameAt(origin, yaw)
  return { origin, yaw, at: (u: number, v: number): Vec2 => at(u, -v) }
}
export const hostel = site([611.5, -47.8], [573.5, -67.7])
export const house = site([573.5, -67.7], [557.8, -76])

/**
 * The map draws both fronts at the footway. The 2022 surface shows the
 * Hostel 2 m and the House 1.3 m behind it, with the railings in between.
 */
export const railLine = 0.88
const kerbSide = 0.7
/** Outline for walkers: the railings, then the mapped sides and garden front. */
export const railedRing = (points: Vec2[], { at }: typeof hostel, width: number): Vec2[] =>
  points.map((p) => {
    const u = [0, width].find((u) => Math.hypot(p[0] - at(u, 0)[0], p[1] - at(u, 0)[1]) < 0.15)
    return u === undefined ? p : at(u, kerbSide)
  })
export const hostelWidth = 42.9,
  houseWidth = 17.76
/** Ends of the two wings of the Hostel, with the taller block between them. */
export const hostelWings = { east: 14.4, west: 31.5 }
/** Its garden walls, and those of the door bay in the middle, behind the mapped front. */
export const hostelBack = { east: 10.29, middle: 10.45, bay: 10.95, west: 10.6 }
export const doorBay = { u: 22.95, half: 1.75 }
/** The bay near its west end, with the walls of the area below it. */
export const endBay = { east: 38.94, west: 41.08, out: 11.72, area: 13.17 }
/** Outline for walkers: the garden walls as they are drawn, then the railings to the street. */
export const hostelRing = (): Vec2[] =>
  (
    [
      [endBay.west, hostelBack.west],
      [endBay.west, endBay.area],
      [endBay.east, endBay.area],
      [endBay.east, hostelBack.west],
      [hostelWings.west, hostelBack.west],
      [hostelWings.west, hostelBack.middle],
      [doorBay.u + doorBay.half, hostelBack.middle],
      [doorBay.u + doorBay.half, hostelBack.bay],
      [doorBay.u - doorBay.half, hostelBack.bay],
      [doorBay.u - doorBay.half, hostelBack.middle],
      [hostelWings.east, hostelBack.middle],
      [hostelWings.east, hostelBack.east],
      [0, hostelBack.east],
      [0, kerbSide],
      [hostelWidth, kerbSide],
      [hostelWidth, hostelBack.west],
    ] as Vec2[]
  ).map(([u, v]) => hostel.at(u, v))

/** Gateway between the Hostel and the low building east of it. */
export const gatePiers = [
  { u: -4.17, v: 2.27 },
  { u: -0.52, v: 1.34 },
]
export const pier = { w: 0.86, h: 3.3 }
/** One leaf stands open along the end wall of the Hostel. */
export const gateLeaf = { u: -1.02, from: 1.86, to: 3.6, h: 2.5 }

/** Grey wall from the corner of the House to the wall of the Fellows’ Garden. */
export const gardenWall: Vec2[] = [house.at(17.66, 1.58), house.at(31.4, 1.62), house.at(44.72, 1.68)]
export const wallDepth = 0.36,
  /** Height above the pavement, from the photograph of 22 February 2008. */
  wallTop = 3.15
/** Green door, in metres from the corner of the House. */
export const greenDoor = { from: 2.05, to: 3.25, h: 2.4 }

export const parkerCollegeSolids: Solid[] = [
  ...gatePiers.map(({ u, v }, i) =>
    solidPost(`parker-gate-pier-${i}`, hostel.at(u, v), pier.w + 0.08, pier.h, hostel.yaw)
  ),
  solidBox(
    'parker-gate-leaf',
    frameAt(hostel.at(gateLeaf.u, (gateLeaf.from + gateLeaf.to) / 2), hostel.yaw + Math.PI / 2),
    0,
    0,
    gateLeaf.to - gateLeaf.from,
    0.1,
    gateLeaf.h
  ),
  ...solidLine('parker-garden-wall', gardenWall, wallDepth, wallTop),
]
