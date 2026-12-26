import type { Vec2 } from '../../geo'
import { frontOf } from './catharinePlan'
import type { OpenFloor } from './homePlan'
import { solidLine, solidPost, solidQuad, type Frame, type Solid } from './solidSpans'

// Walls of School Court on Thoday Street and of Bill Briggs Court on Ross Street, where
// they leave their outlines on the map. U runs along one front from its left end, seen
// from outside, and v into the plot, in metres. The painters in blocks/ use the same
// figures. This file holds no drawing code, because the route planner loads it.

/** School Court. The front starts behind a garden, and a higher block stands across its south end. */
export const thodaySchool = {
  id: 'w133758815',
  edge: 0,
  /** Ends of the street range, its ridge and the backs of its three parts from south to north. */
  from: 9.7,
  to: 47.19,
  ridge: 4.5,
  back: 10.93,
  middle: { to: 43.2, back: 8.45 },
  north: { back: 6.65 },
  /** Wing across the court with a recess in its south wall. */
  wing: { from: 25.77, to: 36.25, end: 22.2, recess: { wall: 28.6, v: [16.2, 19.4] as Vec2 } },
  /** Three storeys at the south end, with a recess in the south wall. */
  tall: { from: 0.35, to: 11.4, start: 5.7, end: 26, recess: { wall: 4.3, v: [14.6, 20.3] as Vec2 } },
  /** Low rooms in the corner of the court. */
  low: { to: 17.5, end: 15 },
  /** Dense low planting before the south end. */
  shrubs: { u: [0.5, 9.4] as Vec2, v: [-0.75, 4.3] as Vec2 },
  /** Canted bay beside the south end. */
  bay: { mid: 11.15, half: 1.15, face: 0.62, out: 0.75 },
  /** Bay with a window at the main entrance, the roof over both and its post. */
  porch: { bay: [44.95, 46.95] as Vec2, out: 1, roof: [43.15, 47.3] as Vec2, over: 1.35 },
  post: [43.35, -1.22] as Vec2,
  /** Rail beside the way in, at the end of the flower bed. */
  rail: [
    [42.25, -1.3],
    [43.3, -1.3],
  ] as Vec2[],
  /** Doors on the street, in metres from the south end of the range. */
  doors: [3.15, 10.5, 15.8, 21.65, 25.9, 31.9],
}

/** Range on the west side of Bill Briggs Court, 1 to 4, with an arched passage to the gardens. */
export const briggsWest = {
  id: 'w129701097',
  edge: 0,
  wide: 20.63,
  deep: 6.9,
  passage: { at: 5.4, wide: 1 },
  bays: [1.95, 12.6],
  bay: { half: 1.2, face: 0.72, out: 0.6 },
  /** Low entrance between this range and No. 5. */
  link: { from: 16.95, to: 20.6, out: 1.4 },
}
/** No. 5, a single house. Its front faces the court. */
export const briggsFive = {
  id: 'w129701098',
  edge: 3,
  wide: 7.6,
  deep: 7.3,
  bays: [1.75],
  bay: { half: 1.2, face: 0.72, out: 0.6 },
}
/** Range on Ross Street. A wide arch at its north end leads to the yard behind. */
export const briggsStreet = {
  id: 'w129701099',
  edge: 0,
  deep: 7.54,
  /** The arch reaches as far as the next outline, across a gap on the map. */
  arch: [23.5, 30.14] as Vec2,
  bays: [2.95, 19.25],
  bay: { half: 1.25, face: 0.75, out: 0.65 },
  /** Stores before the south gable. */
  store: 2.95,
}
/** Range north of the arch, with a wing to the west. */
export const briggsNorth = {
  id: 'w129701102',
  edge: 0,
  wide: 12.7,
  deep: 7.52,
  bays: [9.2],
  bay: { half: 1.25, face: 0.75, out: 0.65 },
  wing: { from: 4.5, to: 9.7, end: 13.55 },
  low: { to: 2, end: 12.6 },
}

const map = (at: Frame, ring: Vec2[]) => ring.map((p) => at(...p))
const rings: [string, Vec2[]][] = [],
  solids: Solid[] = []
const box = (at: Frame, id: string, [u0, u1]: Vec2, [v0, v1]: Vec2, high: number) =>
  solidQuad(id, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], high)
const bay = (at: Frame, id: string, u: number, b: { half: number; face: number; out: number }) =>
  solidQuad(id, [at(u - b.half, 0), at(u - b.face, -b.out), at(u + b.face, -b.out), at(u + b.half, 0)], 2.6)

{
  const s = thodaySchool,
    at = frontOf(s.id, s.edge)
  if (at) {
    const { wing, tall, low } = s
    rings.push([
      s.id,
      map(at, [
        [s.from, 0],
        [s.to, 0],
        [s.to, s.north.back],
        [s.middle.to, s.north.back],
        [s.middle.to, s.middle.back],
        [wing.to, s.middle.back],
        [wing.to, wing.end],
        [wing.from, wing.end],
        [wing.from, wing.recess.v[1]],
        [wing.recess.wall, wing.recess.v[1]],
        [wing.recess.wall, wing.recess.v[0]],
        [wing.from, wing.recess.v[0]],
        [wing.from, s.back],
        [low.to, s.back],
        [low.to, low.end],
        [tall.to, low.end],
        [tall.to, tall.end],
        [tall.from, tall.end],
        [tall.from, tall.recess.v[1]],
        [tall.recess.wall, tall.recess.v[1]],
        [tall.recess.wall, tall.recess.v[0]],
        [tall.from, tall.recess.v[0]],
        [tall.from, tall.start],
        [s.from, tall.start],
      ]),
    ])
    solids.push(
      bay(at, 'thoday-school-bay', s.bay.mid, s.bay),
      box(at, 'thoday-school-shrubs', s.shrubs.u, s.shrubs.v, 0.8),
      box(at, 'thoday-school-porch', s.porch.bay, [-s.porch.out, 0], 2.6),
      solidPost('thoday-school-post', at(...s.post), 0.12, 2.4),
      ...solidLine('thoday-school-rail', map(at, s.rail), 0.08, 1)
    )
  }
}
/** Ground floor of the west range on both sides of its passage. */
export const briggsWestGround: OpenFloor | undefined = (() => {
  const s = briggsWest,
    at = frontOf(s.id, s.edge)
  if (!at) return
  const [l, r] = [s.passage.at - s.passage.wide / 2, s.passage.at + s.passage.wide / 2]
  s.bays.forEach((u, i) => solids.push(bay(at, 'briggs-west-bay-' + i, u, s.bay)))
  solids.push(box(at, 'briggs-link', [s.link.from, s.link.to], [-s.link.out, 0], 3))
  const part = (a: number, b: number) =>
    map(at, [
      [a, 0],
      [b, 0],
      [b, s.deep],
      [a, s.deep],
    ])
  return {
    solid: [part(0, l), part(r, s.wide)],
    ceilings: [part(l, r)],
    walks: [
      map(at, [
        [s.passage.at, -1.4],
        [s.passage.at, s.deep + 1.4],
      ]),
    ],
  }
})()
/** Ground floor of the street range south of its arch. */
export const briggsStreetGround: OpenFloor | undefined = (() => {
  const s = briggsStreet,
    at = frontOf(s.id, s.edge)
  if (!at) return
  s.bays.forEach((u, i) => solids.push(bay(at, 'briggs-street-bay-' + i, u, s.bay)))
  solids.push(box(at, 'briggs-stores', [-s.store, 0], [0, s.deep], 2.6))
  const part = (a: number, b: number) =>
    map(at, [
      [a, 0],
      [b, 0],
      [b, s.deep],
      [a, s.deep],
    ])
  const mid = (s.arch[0] + s.arch[1]) / 2
  return {
    solid: [part(0, s.arch[0])],
    ceilings: [part(...s.arch)],
    walks: [
      map(at, [
        [mid, -1.6],
        [mid, s.deep + 2],
      ]),
    ],
  }
})()
{
  const s = briggsFive,
    at = frontOf(s.id, s.edge)
  if (at) s.bays.forEach((u, i) => solids.push(bay(at, 'briggs-five-bay-' + i, u, s.bay)))
}
{
  const s = briggsNorth,
    at = frontOf(s.id, s.edge)
  if (at) {
    rings.push([
      s.id,
      map(at, [
        [0, 0],
        [s.wide, 0],
        [s.wide, s.deep],
        [s.wing.to, s.deep],
        [s.wing.to, s.wing.end],
        [s.wing.from, s.wing.end],
        [s.wing.from, s.deep],
        [s.low.to, s.deep],
        [s.low.to, s.low.end],
        [0, s.low.end],
      ]),
    ])
    s.bays.forEach((u, i) => solids.push(bay(at, 'briggs-north-bay-' + i, u, s.bay)))
  }
}
export const thodayCourtRings = rings
export const thodayCourtSolids: Solid[] = solids
