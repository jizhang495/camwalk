import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { face, flat, panel, sheet, type Point } from './homeFinish'
import { lights, onEdge, opening, pipe, sill, wall, type Opening } from './gwydirParts'
import {
  balustrade,
  black,
  brick,
  buff,
  flags,
  leadGrey,
  railing,
  siteOf,
  stone,
  white,
  yard,
  zinc,
} from './newParkHouses'
import {
  alongA,
  alongB,
  balconyDeep,
  block,
  courtEnds,
  courtFlags,
  courtHedge,
  courtLevel,
  courtRail,
  courtRise,
  courtShrubs,
  courtWalls,
  dormer,
  gate,
  inA,
  inB,
  pathWall,
  posts,
  rows,
  splayOut,
  stepPoint,
  steps,
  stepsCentre,
  tallPosts,
  wallTop,
  wellB,
  yardHigh,
} from './newParkPlan'

// 15, 17 and 19 Portugal Street: two wings with vaults of blue-grey zinc and round brick ends,
// joined by a third vault over the inner corner, behind a raised forecourt. The front follows
// https://www.geograph.org.uk/photo/1085013 (11 October 2008), https://www.geograph.org.uk/photo/748151
// and https://www.geograph.org.uk/photo/748141 (both 22 March 2008). Y is counted from the pavement.

/** Foot of the vaults, height of their upright part, and the two floors below. */
const spring = 7.25,
  upright = 1,
  floor = 0.86,
  upper = 3.6
const sheets = ['metal:#76838d', 'metal:#727f89', 'metal:#7a8791', 'metal:#74818b']

const lerp = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const move = ([x, z]: Vec2, ...by: [Vec2, number][]): Vec2 =>
  by.reduce<Vec2>(([p, q], [[u, v], d]) => [p + u * d, q + v * d], [x, z])
const minus = ([x, z]: Vec2): Vec2 => [-x, -z]
const size = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** Section of a vault: share of its width, then height. It stands upright at both sides. */
const arc = 14
const section = (wide: number, lift = 0): Vec2[] => {
  const r = wide / 2 + lift
  const at = (q: number, y: number): Vec2 => [q, y]
  const edge = lift / wide
  return [
    at(-edge, spring),
    ...Array.from({ length: arc + 1 }, (_, i) => {
      const t = (i * Math.PI) / arc
      return at(0.5 - (r * Math.cos(t)) / wide, spring + upright + r * Math.sin(t))
    }),
    at(1 + edge, spring),
  ]
}
/** The same line across a wing, from the inner wall to the outer one. */
const across = (p: Vec2, q: Vec2, line: Vec2[]) =>
  line.map(([t, y]): Point => {
    const [x, z] = lerp(p, q, t)
    return [x, y, z]
  })
function skin(k: Kit, a: Point[], b: Point[], tint: string) {
  for (let i = 1; i < a.length; i++) {
    k.tri(a[i - 1], b[i - 1], b[i], tint)
    k.tri(a[i - 1], b[i], a[i], tint)
  }
}
/** Raised strip over a vault: a standing seam or a broader flashing. */
function strap(k: Kit, p: Vec2, q: Vec2, dir: Vec2, wide: number, lift: number, tint: string) {
  const span = size(p, q)
  const curve = (t: number, high: number) => across(move(p, [dir, t]), move(q, [dir, t]), section(span, high))
  const [l, L, r, R] = [
    curve(-wide / 2, -0.01),
    curve(-wide / 2, lift),
    curve(wide / 2, -0.01),
    curve(wide / 2, lift),
  ]
  skin(k, l, L, tint)
  skin(k, L, R, tint)
  skin(k, R, r, tint)
}
/** Vault of one wing between two sections, in sheets with a seam between each two. */
function vault(k: Kit, p: Vec2, q: Vec2, P: Vec2, Q: Vec2, dir: Vec2) {
  const n = Math.max(1, Math.round(size(p, P) / 0.46))
  const line = section(size(p, q))
  for (let i = 0; i < n; i++) {
    const at = (t: number) => across(lerp(p, P, t), lerp(q, Q, t), line)
    skin(k, at(i / n), at((i + 1) / n), sheets[(i * 3) % 4])
    if (i) strap(k, lerp(p, P, i / n), lerp(q, Q, i / n), dir, 0.03, 0.028, '#6b7882')
  }
}
/** Upright face under a vault, seen where one vault ends against a lower one. */
function lunette(k: Kit, p: Vec2, q: Vec2, tint: string) {
  const line = across(p, q, section(size(p, q)))
  for (let i = 2; i < line.length; i++) k.tri(line[0], line[i - 1], line[i], tint)
}

/** Pairs of white glazed doors with broad stiles, two to three leaves. */
function french(k: Kit, o: Opening, leaves: number) {
  const { x, w, low, top, deep } = o
  const z = -deep,
    f = 0.055,
    leaf = (w - 2 * f) / leaves
  sheet(k, x - w / 2, x + w / 2, low, top, z, '#454f54')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - f / 2), (low + top) / 2, z + 0.05, f, top - low, 0.1, white)
  k.box(x, top - f / 2, z + 0.05, w - 2 * f, f, 0.1, white)
  k.box(x, low + 0.02, z + 0.05, w - 2 * f, 0.04, 0.1, white)
  for (let i = 0; i < leaves; i++) {
    const l = x - w / 2 + f + i * leaf,
      c = l + leaf / 2
    sheet(k, l, l + leaf, low, top, z + 0.012, 'glass:#4a555b')
    // Curtains hang behind the panes.
    sheet(k, l + 0.09, l + leaf * (i % 2 ? 0.62 : 0.48), low + 0.1, top - 0.1, z + 0.016, 'glass:#8f9a9c')
    for (const s of [-1, 1])
      k.box(c + s * (leaf / 2 - 0.05), (low + top) / 2, z + 0.045, 0.095, top - low - 0.08, 0.055, white)
    k.box(c, low + 0.14, z + 0.045, leaf - 0.19, 0.2, 0.055, white)
    k.box(c, top - 0.11, z + 0.045, leaf - 0.19, 0.11, 0.055, white)
    if (i) k.box(l + 0.05, (low + top) / 2 - 0.08, z + 0.09, 0.025, 0.14, 0.04, '#8d9296')
  }
}
const lintel = (k: Kit, x: number, w: number, y: number, high = 0.34) =>
  k.box(x, y + high / 2, 0.006, w, high, 0.04, stone)
const plain = (k: Kit, o: Opening, over = true) => {
  lights(k, o, { frame: white, parts: 1, glass: 'glass:#46525a' })
  sill(k, o, stone, 0.05, 0.11, 0.09)
  if (over) lintel(k, o.x, o.w + 0.42, o.top + 0.01, 0.3)
}

/** Balcony on the wall from l to r, with its rail on three sides. */
function balcony(k: Kit, l: number, r: number, deep: number) {
  k.box((l + r) / 2, upper - 0.07, deep / 2, r - l, 0.1, deep, '#dedcd4')
  k.box((l + r) / 2, upper - 0.06, deep, r - l + 0.04, 0.14, 0.05, white)
  for (const x of [l, r]) k.box(x, upper - 0.06, deep / 2, 0.05, 0.14, deep, white)
  const [y, z] = [upper + 0.01, deep - 0.03]
  balustrade(k, [l + 0.02, y, z], [r - 0.02, y, z])
  balustrade(k, [l + 0.02, y, 0.06], [l + 0.02, y, z], 1.05, false)
  balustrade(k, [r - 0.02, y, z], [r - 0.02, y, 0.06], 1.05, false)
}
const bulkhead = (k: Kit, x: number) => {
  k.cyl(x, 2.55, 0.05, 0.135, 0.135, 0.1, '#8d8f8c', 14, Math.PI / 2)
  k.cyl(x, 2.55, 0.09, 0.11, 0.1, 0.06, '#eae4cf', 14, Math.PI / 2)
}

/** Window in the upright foot of a vault, under a small hood. */
function rooflight(k: Kit, x: number, w: number, low: number, top: number, out = 0.1) {
  const y = (low + top) / 2
  k.box(x, y, out / 2 - 0.1, w + 0.12, top - low + 0.12, out + 0.2, zinc)
  k.box(x, top + 0.09, out / 2, w + 0.26, 0.07, out + 0.16, leadGrey)
  k.box(x, y, out + 0.012, w, top - low, 0.03, white)
  k.box(x, y, out + 0.024, w - 0.14, top - low - 0.14, 0.02, 'glass:#5b6970')
}

/** Round end of a wing: three openings over each other in a brick wall under the vault. */
function roundEnd(k: Kit, p: Vec2, q: Vec2, outward: Vec2) {
  const w = size(p, q),
    x = w / 2
  const line = section(w).map(([t, y]): Vec2 => [t * w, y])
  const attic = opening(x, 0.74, spring + 0.12, spring + 1.02, 0.1),
    tall = opening(x, 0.78, upper + 0.02, 5.75, 0.1),
    low = opening(x, 0.76, 2.12, 3.02, 0.1)
  wall(
    k,
    siteOf(k, {} as Feature, (u, v) => [u, v]),
    p,
    q,
    { tops: line, bands: buff, ops: [attic, tall, low], base: -0.35 },
    () => {
      lights(k, attic, { frame: white, parts: 1, glass: 'glass:#4b575f' })
      lintel(k, x, 1.16, attic.top + 0.02)
      french(k, tall, 1)
      lintel(k, x, 1.18, tall.top + 0.01)
      plain(k, low, false)
      // String at the foot of the vault, on which the attic window stands.
      k.box(w / 2, spring + 0.02, 0.005, w + 0.03, 0.17, 0.05, stone)
      balcony(k, x - 0.52, x + 0.52, 0.36)
    }
  )
  strap(k, move(p, [outward, 0.0]), move(q, [outward, 0.0]), outward, 0.24, 0.045, zinc)
}

const longBays = (w: number, near: number) => ({
  high: opening(near, 2.25, upper + 0.02, 5.72, 0.1),
  low: opening(near, 2.25, floor, 2.96, 0.1),
  w,
})
/** Long side of a wing towards the forecourt. `end` is the side of its street corner. */
function longSide(k: Kit, p: Vec2, q: Vec2, end: 'left' | 'right') {
  const w = size(p, q),
    fromEnd = (d: number) => (end === 'left' ? d : w - d)
  const { high, low } = longBays(w, fromEnd(2.65))
  wall(
    k,
    siteOf(k, {} as Feature, (u, v) => [u, v]),
    p,
    q,
    { tops: spring, bands: buff, ops: [high, low], base: -0.3 },
    () => {
      french(k, high, 3)
      french(k, low, 3)
      lintel(k, high.x, 2.78, high.top + 0.01)
      balcony(k, high.x - 1.42, high.x + 1.42, balconyDeep)
      bulkhead(k, fromEnd(0.75))
      k.box(fromEnd(0.95), 6.42, 0.07, 0.3, 0.26, 0.13, '#e8e7e2')
      k.box(low.x + (end === 'left' ? 1.75 : -1.75), 2.2, 0.012, 0.2, 0.3, 0.03, 'portland:#f3ecdc')
      k.box(w / 2, spring - 0.05, 0.07, w, 0.1, 0.13, leadGrey)
      k.box(fromEnd(0.22), spring + 0.02, 0.07, 0.5, 0.17, 0.16, stone)
      pipe(k, fromEnd(w - 0.16), courtRise, spring - 0.05, 0.08, leadGrey)
      rooflight(k, fromEnd(2.5), 0.8, spring + 0.24, spring + 1.02)
    }
  )
}

const onDatum = (k: Kit, site: Feature, paint: () => void) =>
  k.at(0, k.scope === 'district' ? courtLevel - foundationLevel(site) : 0, 0, 0, paint)
const dull = flat(brick.tint, brick.gain * 0.97)
const blank = (k: Kit, p: Vec2, q: Vec2, ops: Opening[] = []) =>
  wall(
    k,
    siteOf(k, {} as Feature, (u, v) => [u, v]),
    p,
    q,
    { tops: spring, bands: [[99, dull]], ops, base: -0.35 },
    (w) => {
      ops.forEach((o) => plain(k, o))
      k.box(w / 2, spring - 0.05, 0.07, w, 0.1, 0.13, leadGrey)
    }
  )

export function wingA(k: Kit, site: Feature) {
  const { a0, a1, a2, a3, backA } = block
  onDatum(k, site, () => {
    roundEnd(k, a0, a1, minus(alongA))
    longSide(k, a1, a2, 'left')
    blank(k, a2, a3)
    blank(k, backA, a0)
    vault(k, a1, a0, a2, backA, alongA)
    strap(k, move(a2, [alongA, -0.08]), move(backA, [alongA, -0.08]), alongA, 0.22, 0.05, zinc)
    lunette(k, a2, backA, zinc)
    if (k.scope === 'district') forecourt(k)
  })
  if (k.scope === 'district')
    terrain(k, () => courtFlags.forEach((ring) => k.convexGround(ring, 0.05, 'pavement:#cbc5b9')))
  if (k.scope === 'district') yard(k, pathWall, yardHigh)
  return true
}
export function wingB(k: Kit, site: Feature) {
  const { b0, b1, b2, b3, backB } = block
  onDatum(k, site, () => {
    roundEnd(k, b1, b0, minus(alongB))
    longSide(k, b2, b1, 'right')
    blank(k, b3, b2)
    blank(k, b0, backB)
    vault(k, b1, b0, b2, backB, alongB)
    strap(k, move(b2, [alongB, -0.08]), move(backB, [alongB, -0.08]), alongB, 0.22, 0.05, zinc)
    lunette(k, b2, backB, zinc)
  })
  if (k.scope === 'district') well(k)
  return true
}

/** Where the vault of a wing meets the one over the splay, from the inner corner to the back. */
function joint(corner: Vec2, into: Vec2, wide: number, line: Vec2[]): Point[] {
  const middle = minus(splayOut)
  const [mx, mz] = [into[0] + middle[0], into[1] + middle[1]]
  const by = 1 + into[0] * middle[0] + into[1] * middle[1]
  const on = (d: number): Vec2 => [corner[0] + (mx * d) / by, corner[1] + (mz * d) / by]
  return line.map(([t, y]): Point => {
    const [x, z] = t <= 0.5 ? on(t * wide) : lerp(on(wide / 2), block.rear, (t - 0.5) * 2)
    return [x, y, z]
  })
}
export function innerCorner(k: Kit, site: Feature) {
  const { a3, c1, c2, b3, backA, backB, rear } = block
  onDatum(k, site, () => {
    const [bayA, bayB] = [size(a3, c1), size(c2, b3)]
    for (const [p, q, x] of [
      [a3, c1, bayA / 2],
      [c2, b3, bayB / 2],
    ] as [Vec2, Vec2, number][]) {
      const high = opening(x, 0.8, 4.72, 5.55, 0.1),
        low = opening(x, 1.24, floor, 2.96, 0.1)
      wall(
        k,
        siteOf(k, {} as Feature, (u, v) => [u, v]),
        p,
        q,
        { tops: spring, bands: buff, ops: [high, low], base: -0.3 },
        (w) => {
          plain(k, high)
          french(k, low, 2)
          k.box(w / 2, spring - 0.05, 0.05, w, 0.1, 0.1, leadGrey)
          rooflight(k, x, 0.74, spring + 0.22, spring + 1, 0.06)
        }
      )
    }
    const w = size(c1, c2)
    const tall = opening(w / 2, 0.96, upper + 0.02, 5.7, 0.1),
      door = opening(w / 2, 1, floor, 2.96, 0.1)
    wall(
      k,
      siteOf(k, {} as Feature, (u, v) => [u, v]),
      c1,
      c2,
      { tops: spring, bands: buff, ops: [tall, door], base: -0.3 },
      () => {
        french(k, tall, 2)
        french(k, door, 1)
        lintel(k, w / 2, w - 0.06, tall.top + 0.01, 0.3)
        k.box(w / 2, 3.2, 0.012, 0.2, 0.22, 0.03, 'portland:#f3ecdc')
        balcony(k, w / 2 - 0.82, w / 2 + 0.82, dormer.out + 0.12)
        // The dormer stands forward on two tall posts.
        const [d, y] = [dormer.out, spring + 0.5]
        k.box(w / 2, y, d / 2 - 0.15, 2 * dormer.half + 0.16, 1.24, d + 0.3, zinc)
        k.box(w / 2, spring - 0.09, d / 2, 2 * dormer.half + 0.26, 0.1, d + 0.12, leadGrey)
        k.box(w / 2, y + 0.65, d / 2 - 0.1, 2 * dormer.half + 0.3, 0.07, d + 0.42, leadGrey)
        k.box(w / 2, y + 0.04, d + 0.005, 0.9, 0.9, 0.05, white)
        k.box(w / 2, y + 0.04, d + 0.022, 0.72, 0.72, 0.04, 'glass:#62717a')
      }
    )
    blank(
      k,
      backB,
      rear,
      [2, 4.9].map((x) => opening(x, 0.9, 4.4, 5.4, 0.1))
    )
    blank(
      k,
      rear,
      backA,
      [2.2, 5].map((x) => opening(x, 0.9, 4.4, 5.4, 0.1))
    )

    const wide = size(a3, backA),
      line = section(wide)
    const [ja, jb] = [joint(c1, inA, wide, line), joint(c2, inB, wide, line)]
    skin(k, across(a3, backA, line), ja, sheets[1])
    skin(k, across(b3, backB, line), jb, sheets[2])
    skin(k, ja, jb, sheets[0])
    for (const curve of [ja, jb])
      for (let i = 1; i < curve.length; i++) k.rod(...curve[i - 1], ...curve[i], 0.055, zinc, 6)
    // Seams of the two short vaults stop at the joint, those between fan out to the ridge.
    for (const [start, end, dir, curve] of [
      [a3, backA, alongA, ja],
      [b3, backB, alongB, jb],
    ] as [Vec2, Vec2, Vec2, Point[]][])
      for (let d = 0.46; d < 3.6; d += 0.46) {
        const seam = across(move(start, [dir, d]), move(end, [dir, d]), line)
        for (let i = 1; i < seam.length; i++) {
          const far = [i - 1, i].map(
            (j) => (curve[j][0] - start[0]) * dir[0] + (curve[j][2] - start[1]) * dir[1]
          )
          if (Math.min(...far) > d) k.rod(...seam[i - 1], ...seam[i], 0.018, '#6b7882', 4)
        }
      }
    for (const t of [1 / 3, 2 / 3])
      for (let i = 2; i < ja.length - 2; i++) {
        const at = (j: number) => ja[j].map((c, n) => c + t * (jb[j][n] - c)) as Point
        k.rod(...at(i - 1), ...at(i), 0.018, '#6b7882', 4)
      }
  })
  return true
}

/** Sunken strip before the end of wing B, with its railing. */
function well(k: Kit) {
  const r = rows.south
  k.at(r.start[0], 0, r.start[1], r.yaw, () =>
    terrain(k, () => {
      const [l, u] = wellB
      const quad = (v: number, V: number, y: number, tint: string) =>
        k.convexGround(
          [
            [l, v],
            [l, V],
            [u, V],
            [u, v],
          ],
          y,
          tint
        )
      quad(0.2, r.rail - 0.1, 0.03, 'pavement:#4d4f52')
      quad(r.rail - 0.12, r.rail + flags, 0.05, 'pavement:#cbc5b9')
      railing(k, l + 0.15, u, r.rail)
      k.box(-4.9, 0.18, 0.27, 0.8, 0.36, 0.06, white)
      k.box(-4.9, 0.16, 0.29, 0.66, 0.28, 0.05, 'glass:#2b3236')
    })
  )
}

/** Dwarf walls, curved steps, flags, railings and planting in front of the vaults. */
function forecourt(k: Kit) {
  const paving = flat('flags:#cfc8ba'),
    y = courtRise
  const floorOf = (ring: Vec2[], middle?: Vec2) => {
    const list = middle ? [middle, ...ring, ring[0]] : ring
    for (let i = 2; i < list.length; i++) {
      const p = [list[0], list[i - 1], list[i]]
      face(
        k,
        p.map(([x, z]): Point => [x, y, z]),
        paving,
        p.map(([x, z]): Vec2 => [x * alongA[0] + z * alongA[1], x * alongA[1] - z * alongA[0]])
      )
    }
  }
  const [lineA, lineB] = courtWalls
  const { a1, a2, a3, b1, b2, b3, c1, c2 } = block
  const [endA, endB] = courtEnds
  const n = 9
  const turn = (i: number) => -steps.half + (2 * steps.half * i) / n
  const head = Array.from({ length: n + 1 }, (_, i) => stepPoint(steps.top, turn(i)))
  floorOf(endA)
  floorOf(endB)
  floorOf([endA[2], lineA[2], ...head, lineB[2], endB[2], b1, b2, b3, c2, c1, a3, a2, a1], stepsCentre)

  // Five curved steps of grey stone, in blocks of slightly different shades.
  const treads = ['portland:#b2b0a9', 'portland:#aaa8a1', 'portland:#b9b7b0'],
    risers = ['portland:#9c9a94', 'portland:#95938d', 'portland:#a3a19b']
  for (let i = 0; i < steps.n; i++) {
    const r = steps.top + (steps.n - 1 - i) * steps.run,
      top = (i + 1) * steps.rise
    for (let j = 0; j < n; j++) {
      const [p, q] = [stepPoint(r, turn(j)), stepPoint(r, turn(j + 1))],
        [P, Q] = [stepPoint(r - steps.run - 0.02, turn(j)), stepPoint(r - steps.run - 0.02, turn(j + 1))]
      const low = i ? top - steps.rise : -0.2
      const [l, m] =
        (q[0] - p[0]) * (p[1] - stepsCentre[1]) > (q[1] - p[1]) * (p[0] - stepsCentre[0]) ? [p, q] : [q, p]
      onEdge(k, l, m, (w) => panel(k, 0, w, low, top, 0, flat(risers[(i + j) % 3]), j * w))
      if (i < steps.n - 1)
        for (const t of [
          [p, q, Q],
          [p, Q, P],
        ])
          k.tri(...(t.map(([x, z]): Point => [x, top, z]) as [Point, Point, Point]), treads[(i * 2 + j) % 3])
    }
  }

  // Dwarf walls of the same brick with stone copings and black rails.
  const rail = (p: Vec2, q: Vec2, base: number, high: number) =>
    onEdge(k, p, q, (w) => railing(k, 0.02, w - 0.02, 0, false, base, high))
  for (const line of courtWalls)
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]]
      for (const [l, r] of [
        [p, q],
        [q, p],
      ])
        onEdge(k, l, r, (w) => {
          panel(k, -0.12, w + 0.12, -0.3, wallTop - 0.1, 0.13, flat(brick.tint, brick.gain * 0.92))
          k.at(w, 0, 0, Math.PI / 2, () =>
            panel(k, -0.13, 0.13, -0.3, wallTop - 0.1, 0.12, flat(brick.tint, brick.gain * 0.92))
          )
        })
      onEdge(k, p, q, (w) => k.box(w / 2, wallTop - 0.05, 0, w + 0.32, 0.11, 0.36, stone))
      rail(p, q, wallTop, courtRail)
    }
  for (const s of [-1, 1]) {
    const post = stepPoint(gate.radius, s * gate.half)
    rail(stepPoint(steps.top, s * steps.half), post, courtRise, 1)
    k.box(post[0], courtRise + 0.6, post[1], 0.08, 1.2, 0.08, black)
  }

  for (const [x, z] of posts) k.cyl(x, (y + upper - 0.1) / 2, z, 0.04, 0.04, upper - 0.1 - y, white, 10)
  for (const [x, z] of tallPosts) k.cyl(x, (y + spring - 0.1) / 2, z, 0.045, 0.045, spring - 0.1 - y, white, 10)

  // Shrubs by New Park Street, a clipped hedge with two box balls by Portugal Street and pots.
  const tints = ['#6f8345', '#5d7a3e', '#87944c', '#567038', '#7d8a4e']
  courtShrubs.forEach(([[x, z], w, h], i) =>
    // The tall one reaches the balcony in 2019 (Geograph 6297016).
    leafyShrub(k, [x, y, z], 1.15 * w, h, foliage(tints[i % 5]), { seed: i * 1.7, cards: h > 2 ? 190 : 120 })
  )
  const [h0, h1] = courtHedge
  onEdge(k, h0, h1, (w) => {
    const m = Math.ceil(w / 1.1)
    for (let i = 0; i < m; i++)
      k.box(
        ((i + 0.5) * w) / m,
        y + 0.2,
        0,
        w / m,
        0.4 + (i % 2) * 0.02,
        0.5,
        i % 2 ? 'foliage:#4f6e39' : 'foliage:#4b6936'
      )
    for (const x of [0.25 * w, 0.62 * w]) k.ball(x, y + 0.55, 0.02, 0.27, 0.27, 0.27, 'foliage:#48653a')
  })
  for (const [d, o] of [
    [4.85, 0.45],
    [5.75, 0.3],
  ]) {
    const [x, z] = move(a1, [alongA, d], [minus(inA), o])
    k.cyl(x, y + 0.17, z, 0.2, 0.14, 0.34, '#a95c3c', 12)
    k.ball(x, y + 0.48, z, 0.24, 0.22, 0.24, 'foliage:#5f7f40')
  }
}
