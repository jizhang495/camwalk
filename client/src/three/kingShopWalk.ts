import { city, type Vec2 } from '../geo'
import type { Kit } from './kit'

// New Court on the south side of King Street. The shop changed hands, but
// both the 2023 and 2024 views show square flags, muted cross-courses and
// paired loading marks. See Geograph 7662534, 7662536 and 7930297.
// Centres estimated on a line about 1.19 m inside the kerb, with openings
// opposite the shop doors near x364 and x377. Keep the kerb side clear.
const posts: Vec2[] = [
  [357.7, -368.4],
  [360.08, -368.37],
  [362.39, -368.34],
  [365.28, -368.3],
  [367.81, -368.38],
  [370.76, -368.48],
  [373.42, -368.56],
  [375.77, -368.64],
]
export const shopBollards = posts.map((pos) => ({ pos, r: 0.076, h: 0.91 }))

export function kingShopPosts(k: Kit) {
  for (const {
    pos: [x, z],
    r,
    h,
  } of shopBollards)
    k.at(x, 0.026, z, 0, () => {
      const paint = 'enamel:#14529b'
      const course = (a: number, b: number, radius: number, finish: string) =>
        k.cyl(0, (a + b) / 2, 0, radius, radius, b - a, finish, 10)
      course(-0.028, 0.043, r, 'metal:#58574b')
      course(0.043, h - 0.195, r - 0.006, paint)
      course(h - 0.195, h - 0.18, r - 0.009, 'metal:#213852')
      course(h - 0.18, h - 0.112, r - 0.006, 'enamel:#154783')
      course(h - 0.112, h - 0.096, r - 0.009, 'metal:#263853')
      course(h - 0.096, h, r, paint)
    })
}

type Point = [number, number, number]
type End = { x: number; chain: number; half: number; right: number; point(d: number, y: number): Point }
const wall = city.buildings.find((b) => b.id === 'w13219655')!.points
const start = 355.8
const finish = wall[16][0]
// The finer blocks run through each post. Estimate the width from the
// two closer collars in Geograph 7662536 and the oblique 2024 view.
const halfCourse = 0.18
const breaks = [
  start - 1,
  start,
  wall[14][0],
  wall[15][0],
  finish,
  finish + 1,
  ...posts.flatMap(([x]) => [x - halfCourse, x + halfCourse]),
].sort((a, b) => a - b)

// Split the original two strips in place. Keep their kerb mitres and end
// sections, taking the back edge to the actual shop line inside the cuts.
export function kingShopWalk(k: Kit, a: End, b: End, margin: number, top: number, asphalt: string) {
  const edge = (s: End) => s.point(s.half + margin, top)
  const p = edge(a),
    q = edge(b)
  const u = a.point(a.right, top),
    v = b.point(b.right, top)
  function section(x: number) {
    const t = (x - a.x) / (b.x - a.x)
    const at = (l: Point, r: Point): Point => [l[0] + (r[0] - l[0]) * t, top, l[2] + (r[2] - l[2]) * t]
    const front = at(p, q),
      back = at(u, v)
    if (x >= start && x <= finish) {
      const i = x < wall[14][0] ? 13 : x < wall[15][0] ? 14 : 15
      const [x0, z0] = wall[i],
        [x1, z1] = wall[i + 1]
      back[2] = z0 + ((back[0] - x0) * (z1 - z0)) / (x1 - x0)
    }
    // Continue both original asphalt courses at the limits of the work.
    const course = (a.chain + (b.chain - a.chain) * t) * 0.89
    const kerbUV: Vec2 = [(a.half + (b.half - a.half) * t + margin) * 0.89, course]
    const wallUV: Vec2 = [(a.right + (b.right - a.right) * t) * 0.89, course]
    return { front, back, kerbUV, wallUV }
  }

  const cuts = [a.x, ...breaks.filter((x) => x > a.x && x < b.x), b.x]
  let l = section(a.x)
  for (let i = 1; i < cuts.length; i++) {
    const r = section(cuts[i])
    const mid = (cuts[i - 1] + cuts[i]) / 2
    const cross = posts.some(([x]) => Math.abs(x - mid) < halfCourse)
    if (mid < start || mid > finish) {
      k.tri(l.front, l.back, r.back, asphalt, [l.kerbUV, l.wallUV, r.wallUV])
      k.tri(l.front, r.back, r.front, asphalt, [l.kerbUV, r.wallUV, r.kerbUV])
    } else {
      const paint = cross ? 'pavers:#f3faff' : 'flags:#e4e0d8'
      // Ground UVs stay in metres through the change in bearing.
      const uv = ([x, , z]: Point): Vec2 => [z + 369.9, x - start]
      k.tri(l.front, l.back, r.back, paint, [uv(l.front), uv(l.back), uv(r.back)])
      k.tri(l.front, r.back, r.front, paint, [uv(l.front), uv(r.back), uv(r.front)])
    }
    l = r
  }

  // Only the short pairs on the kerb. The continuous lines and grate in
  // the carriageway are already drawn by EastPaving.
  const yaw = Math.atan2(p[2] - q[2], q[0] - p[0])
  for (const x of [357.8, 362.7, 367.6, 372.5, 377.4]) {
    if (x < a.x || x >= b.x) continue
    const [cx, , cz] = section(x).front
    k.at(cx, top + 0.005, cz, yaw, () => {
      for (const dx of [-0.085, 0.085]) k.box(dx, 0, 0.001, 0.073, 0.002, 0.295, 'marking:#d5b34c')
    })
  }
}
