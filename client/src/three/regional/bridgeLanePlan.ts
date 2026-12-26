import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'

// Plan of the fronts of 25–30 Bridge Street. The map divides the row into
// plots that the 2022 lidar surface does not confirm: the eaves change 5.2 m
// from the west end of No. 30, 0.6 m inside 27–28 and 2.3 m inside 25–26.
// The painted fronts change there, so that each keeps its real width. Nothing
// in this file draws anything, so that navigation can read it.
const site = (id: string) => region.buildings.find((b) => b.id === id)
const ring = (id: string) => site(id)?.points ?? []
export const canteenId = 'w191541523',
  shopId = 'w191541522',
  officeId = 'w191541529',
  tavernId = 'w191541528',
  vicarageId = 'w217861585'
/** Depth of the open shop floor of No. 30, and of the jetty of the Old Vicarage. */
export const loggia = 1.3,
  jut = 0.42
/** Square posts under No. 30: middle along the front and depth behind it. */
export const posts: Vec2[] = [
  [0.17, 0.02],
  [0.17, 1.05],
  [2.42, 0.02],
  [5.02, 0.02],
]

/** The four fronts, each in the frame of its own mapped wall. */
export const canteen = () => {
  const p = ring(canteenId)
  return axes(p[3], p[0])
}
export const office = () => {
  const p = ring(officeId)
  return axes(p[4], p[0])
}
export const tavern = () => {
  const p = ring(tavernId)
  return axes(p[7], p[0])
}
/** Joints between the fronts, on the pavement line and 10.6 m behind it. */
export const joints = () => {
  const [c, o, t] = [canteen(), office(), tavern()]
  return {
    /** No. 30 | No. 29 */
    west: [c.map([5.2, 0]), c.map([5, 10.6])] as [Vec2, Vec2],
    /** No. 29 | 27–28 */
    middle: [o.map([0.6, 0]), o.map([0.8, 10.6])] as [Vec2, Vec2],
    /** 27–28 | 25–26 */
    east: [t.map([2.3, 0]), t.map([2.6, 21.2])] as [Vec2, Vec2],
  }
}

/** East side of the long range of 27–28, in the frame of its front: metres along it at depth D. */
export const officeSide = (d: number) => {
  const p = ring(officeId),
    F = office(),
    { east } = joints(),
    [e0, e1, f0, f1] = [east[0], east[1], p[1], p[2]].map(F.local),
    [a, b] = d < e1[1] ? [e0, e1] : [f0, f1]
  return a[0] + ((b[0] - a[0]) * (d - a[1])) / (b[1] - a[1])
}

/** Covered way to the garden at the right end of 25–26, in metres along the front. */
export const way = { l: 10.8, r: 12.05, clear: 2.75, deep: 3.68 }
export const bridgeLaneOpen = new Map<Feature, { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] }>()
const open = site(canteenId)
if (open?.points.length === 4) {
  const p = open.points,
    { map } = canteen(),
    box = (l: number, d0: number, r: number, d1: number) =>
      [
        [l, d0],
        [r, d0],
        [r, d1],
        [l, d1],
      ].map((q) => map(q as Vec2))
  bridgeLaneOpen.set(open, {
    solid: [
      [map([0, loggia]), map([5.2, loggia]), map([5.2, 0]), p[0], p[1], p[2]],
      ...posts.map(([x, d]) => box(x - 0.18, d - 0.18, x + 0.18, d + 0.18)),
    ],
    ceilings: [box(0, 0, 5.2, loggia)],
    walks: [],
  })
}
const house = site(vicarageId)
if (house?.points.length === 4) {
  const p = house.points,
    [w, s] = [axes(p[2], p[3]), axes(p[3], p[0])],
    [a, b] = [w.map([0, jut]), w.map([w.w, jut])],
    [c, d] = [s.map([0, jut]), s.map([s.w, jut])]
  // The ground floor stands back under the jetty on the lane and on the churchyard.
  const t =
    ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) /
    ((b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]))
  const corner: Vec2 = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
  bridgeLaneOpen.set(house, {
    solid: [[d, p[1], a, corner]],
    ceilings: [
      [p[2], p[3], corner, a],
      [p[3], p[0], d, corner],
    ],
    walks: [],
  })
}
const f = site(tavernId)
// A resurvey of the map leaves the building closed until this plan follows it.
if (f?.points.length === 8) {
  const p = f.points,
    { l, r, deep } = way,
    { map } = tavern(),
    mid = (l + r) / 2
  bridgeLaneOpen.set(f, {
    solid: [
      [p[7], map([l, 0]), map([l, deep]), p[2], p[3], p[4], p[5], p[6]],
      [map([r, 0]), p[0], p[1], map([r, 3.5])],
    ],
    ceilings: [[map([l, 0]), map([r, 0]), map([r, 3.5]), map([l, deep])]],
    walks: [[map([mid, -2]), map([mid, deep + 1.2])]],
  })
}
