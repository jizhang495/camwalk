import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../geo'
import { rigid, type Kit } from './kit'
import { frameAt } from './regional/solidSpans'
import { plate, surfaceCover } from './Stonework'

// Queen's Road at the Westminster gates, Sandy Gerrard, 3 April 2023.
// https://www.geograph.org.uk/photo/7513258
// First limb of w3792612. Local X is across towards Merton House, Z
// south down the road from the painted roundabout. The mapped centre
// keeps the refuge clear of both car tracks. The 2019 EA surface and
// photograph suggest the real division is about 2 m farther east.
const yaw = Math.atan2(-20.79, 27.12)
const at = frameAt([-390.54, -675.82], yaw)
const ends = [10.7, 21.6]
export const queensBollards = ends.map((s) => ({ pos: at(0, s), r: 0.23, h: 1.14 }))

// The notice faces the approaching driver. The reverse is plain yellow.
function keepLeft(k: Kit) {
  const black = 'matte:#242325'
  const yellow = 'enamel:#f8a107'
  const white = '#f2f2e7'
  k.box(0, 0.027, 0, 0.43, 0.06, 0.31, black)
  k.box(0, 0.113, 0, 0.14, 0.12, 0.092, black)
  // Flexible casing. It narrows to a short foot and has a black rim
  // around both yellow panels, with a dark seam across the side light.
  const profile = [
    [0.15, 0.102],
    [0.194, 0.137],
    [0.279, 0.155],
    [0.51, 0.175],
    [0.536, 0.175],
    [0.95, 0.175],
    [1.011, 0.155],
    [1.035, 0.12],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [a, w] = profile[i - 1],
      [b, v] = profile[i]
    for (const s of [-1, 1]) {
      const face = (x: number, y: number, z = 0.068): Point => [x * s, y, z * s]
      const l = w - 0.016,
        r = v - 0.016
      quad(k, face(-w, a), face(-l, a), face(-r, b), face(-v, b), black)
      quad(k, face(-l, a), face(l, a), face(r, b), face(-r, b), yellow)
      quad(k, face(l, a), face(w, a), face(v, b), face(r, b), black)
      const side = (z: number, end: number, tint: string) =>
        quad(k, face(w, a, z), face(w, a, end), face(v, b, end), face(v, b, z), tint)
      if (i === 1 || i === 4 || i === 7) side(0.068, -0.068, black)
      else {
        side(0.068, 0.038, black)
        side(0.038, -0.038, yellow)
        side(-0.038, -0.068, black)
      }
    }
  }
  k.box(0, 1.036, 0, 0.24, 0.012, 0.136, black)
  k.box(0, 0.148, 0, 0.204, 0.012, 0.136, black)
  k.cyl(0, 0.796, 0.08, 0.148, 0.148, 0.018, white, 18, Math.PI / 2)
  k.cyl(0, 0.796, 0.09, 0.137, 0.137, 0.01, 'enamel:#15539d', 18, Math.PI / 2)
  k.box(0.004, 0.8, 0.1, 0.035, 0.202, 0.007, white, 0, 0, -Math.PI / 4)
  k.box(-0.059, 0.78, 0.101, 0.031, 0.101, 0.008, white)
  k.box(-0.023, 0.745, 0.101, 0.101, 0.031, 0.008, white)
}

type Point = [number, number, number]
type Corner = (offset: number, y: number) => Point
const on = ([x, z]: Vec2, y: number): Point => [x, y, z]

function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, finish: string) {
  k.tri(a, b, c, finish)
  k.tri(a, c, d, finish)
}

export function queensRefuge(k: Kit) {
  // A 1.1 m wide island leaves 0.24 m between the kerb and the nearest
  // tyre at the 1.7 m lane offset. Drape its top along the carriageway.
  const ring = (r: number) =>
    ends.flatMap((s, i) =>
      Array.from({ length: 9 }, (_, j) => {
        const a = (j * Math.PI) / 8,
          direction = i ? 1 : -1
        return at(-direction * r * Math.cos(a), s + direction * r * Math.sin(a))
      })
    )
  const edge = ring(0.55),
    inset = ring(0.43)
  const top = 0.081
  k.convexGround(inset, top, 'asphalt:#b9ae98')
  for (let i = 0; i < edge.length; i++) {
    const j = (i + 1) % edge.length
    const a = on(edge[i], top),
      b = on(edge[j], top)
    quad(k, a, b, on(inset[j], top), on(inset[i], top), 'stone:#979284')
    quad(k, on(edge[i], -0.012), on(edge[j], -0.012), b, a, 'stone:#67635c')
  }
  queensBollards.forEach(({ pos }, i) =>
    rigid(k, terrainHeight(...pos), () => k.at(pos[0], top, pos[1], i ? yaw : yaw + Math.PI, () => keepLeft(k)))
  )
  // Worn white approach lines. The western lane gives way before
  // entering the roundabout. Leave the east lane open for the exit.
  const paint = 'marking:#d8d5c3'
  for (let j = 0; j < 5; j++) {
    const [x, z] = at(-0.94 - j * 0.67, 11.87)
    k.box(x, -0.003, z, 0.43, 0.006, 0.15, paint, 0, yaw)
  }
  for (const side of [-1, 1]) {
    const [x, z] = at(side * 0.35, 25.08)
    k.box(x, -0.003, z, 0.088, 0.006, 5.81, paint, 0, yaw - side * 0.1)
  }
}

// The apron behind the curve is painted by regional/places/mertonGarden.
// Its first point joins the existing path along the listed wall.
export const mertonCorner: Vec2[] = [
  at(10.33, 14.98),
  at(11.12, 12.45),
  at(11.5, 10.25),
  at(9.55, 7.32),
  at(7.16, 4),
  [-386.9, -670.2],
]
export const mertonLevel = -0.024

// Small flush covers in the 2023 view. Their markings are indistinct.
function footwayCovers(k: Kit) {
  const [x, z] = at(9.55, 21.025)
  k.at(x, mertonLevel, z, yaw + 0.2, () => {
    plate(k, 0, 0.006, 0, 0.59, 0.35, 'stone:#b1aaa0')
    plate(k, 0, 0.011, 0, 0.544, 0.302, 'metal:#ae6e64')
    for (const side of [-1, 1]) plate(k, side * 0.212, 0.015, 0, 0.02, 0.07, '#493a38')
  })
  surfaceCover(k, ...at(9.51, 24.02), mertonLevel, yaw + 0.18, 0.212, 0.175)
}

// Almost flush, grey and worn where the footway rounds the corner.
// The lip meets the normal 200 mm core kerb at both ends.
function wornKerb(k: Kit, a: Corner, b: Corner, p: number, q: number) {
  const top = 'stone:#777672'
  const face = 'stone:#575752'
  quad(k, a(-0.065, -0.009), a(-0.065, p - 0.01), b(-0.065, q - 0.01), b(-0.065, -0.009), face)
  quad(k, a(-0.065, p - 0.01), a(-0.04, p), b(-0.04, q), b(-0.065, q - 0.01), top)
  quad(k, a(-0.04, p), a(0.135, p), b(0.135, q), b(-0.04, q), top)
  quad(k, a(0.135, p), a(0.135, -0.086), b(0.135, -0.086), b(0.135, q), face)
}

export function queensNorthVerge(
  k: Kit,
  from: Vec2,
  to: Vec2,
  a: Corner,
  b: Corner,
  side: number,
  rim: (a: Corner, b: Corner, p: number, q: number) => void
) {
  // Keep the shared cycle path on the west and the standard mitres
  // at both ends. Only the first two eastern spans flare outwards.
  if (side !== -1 || from[1] > -630) return false
  const first = to[1] < -670
  const asphalt = 'asphalt:#9c9e9f'
  const walk = 'asphalt:#978f88'
  // Connect new kerbs directly to the exposed edge of the existing
  // road. Its edge at the first bend is shared by the two spans.
  const corner =
    (base: Corner, shift: number): Corner =>
    (d, y) =>
      base(shift + d, y)
  const bend = (base: Corner) => ({
    edge: corner(base, 2.95),
    road: base(0, -0.008),
    back: on([-404.35, -643.4], mertonLevel),
    top: 0.046,
  })
  const tie = (base: Corner, back: Point, top: number) => ({
    edge: base,
    road: base(0, -0.008),
    back,
    top,
  })
  const along = ([x, , z]: Point) => (x + 390.54) * Math.sin(yaw) + (z + 675.82) * Math.cos(yaw)
  const between = (p: Point, q: Point, t: number, y: number): Point => [
    p[0] + t * (q[0] - p[0]),
    y,
    p[2] + t * (q[2] - p[2]),
  ]
  // Keep the existing crossfall at the joins. Where the strip narrows,
  // limit its fall so the surface stays gradual beside the repair.
  const repair = (front: Point, back: Point, join: boolean) => {
    const fall = front[1] - back[1]
    const width = Math.hypot(front[0] - back[0], front[2] - back[2])
    const drop = join ? 0.49 * fall : Math.min(fall, 0.04 * width)
    return [
      between(front, back, 0.29, front[1] - drop * (0.29 / 0.49)),
      between(front, back, 0.49, front[1] - drop),
    ]
  }
  const roadA = a(0, -0.008),
    roadB = b(0, -0.008)
  const wallA = on([-404.35, -643.4], mertonLevel),
    wallB = on(mertonCorner[0], mertonLevel)
  const lip = (s: number, r: number, back?: Vec2, top = 0.046) => {
    const edge: Corner = (d, y) => on(at(r + d, s), y)
    const cut = (p: Point, q: Point) => between(p, q, (s - along(p)) / (along(q) - along(p)), p[1])
    return { edge, road: cut(roadA, roadB), back: back ? on(back, mertonLevel) : cut(wallA, wallB), top }
  }
  const rows = first
    ? [
        bend(a),
        lip(26, 7.39),
        lip(24, 7.67, undefined, 0.037),
        lip(21.45, 8.26, undefined, 0.03),
        lip(17.1, 9.39, undefined, 0.022),
        lip(along(wallB), 9.85, mertonCorner[0], 0.018),
        lip(12.45, 10.37, mertonCorner[1], 0.014),
        lip(10.25, 10.37, mertonCorner[2], 0.014),
        lip(7.32, 8.92, mertonCorner[3], 0.008),
        lip(4, 6.89, mertonCorner[4], 0.008),
        tie(b, on(mertonCorner[5], mertonLevel), 0.008),
      ]
    : [tie(a, a(4.83, -0.017), 0.046), bend(b)]
  for (let i = 1; i < rows.length; i++) {
    const p = rows[i - 1],
      q = rows[i]
    const l = p.edge(0, -0.008),
      r = q.edge(0, -0.008)
    if (p.edge !== a) k.tri(p.road, l, r, asphalt)
    if (q.edge !== b) k.tri(p.road, r, q.road, asphalt)
    const u = p.edge(0.135, p.top - 0.003),
      v = q.edge(0.135, q.top - 0.003)
    if (first) {
      wornKerb(k, p.edge, q.edge, p.top, q.top)
      // Old gutter paint breaks up before the dropped corner.
      if (along(q.road) >= 17)
        quad(
          k,
          p.edge(-0.17, -0.001),
          p.edge(-0.138, -0.001),
          q.edge(-0.138, -0.001),
          q.edge(-0.17, -0.001),
          'marking:#938560'
        )
      // A narrow, paler reinstatement between two runs of asphalt.
      const [left, farLeft] = repair(u, p.back, i === 1)
      const [right, farRight] = repair(v, q.back, i === rows.length - 1)
      quad(k, u, left, right, v, 'asphalt:#938c83')
      quad(k, left, farLeft, farRight, right, 'asphalt:#a89a8a')
      quad(k, farLeft, p.back, q.back, farRight, walk)
    } else {
      rim(p.edge, q.edge, p.top, q.top)
      // Continue the flat verge behind the kerb, then narrow it to a
      // point at the rail end. Expose only the thin edge of the path.
      const tip = a(2.94, -0.017)
      const toe = a(2.94, -0.028)
      k.tri(a(0.135, -0.028), toe, v, 'grass:#919e60')
      k.tri(tip, v, toe, walk)
      quad(k, tip, p.back, q.back, v, walk)
    }
  }
  if (first) footwayCovers(k)
  return true
}
