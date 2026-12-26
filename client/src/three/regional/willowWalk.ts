import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chimney, flagged, ridgeTiles, roof, yardWall } from './earlStreetParts'
import { willow, willowHouse as home } from './dollsClosePlan'
import {
  archedDoors,
  arches,
  black,
  buff,
  chalk,
  crown,
  dark,
  doorway,
  eavesLine,
  gauged,
  lowLight,
  red,
  sash,
  slate,
  sooty,
  steps,
  wallLantern,
  wedge,
  type Paired,
} from './dollsCloseParts'
import { blindWindow, shutter } from './emmanuelRoadParts'
import { archRing, roundHead } from './jesusLaneHouses'
import { brick, door, downpipe, onFront, strip, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 2 to 17 Willow Walk, sixteen small houses which Charles Humfrey built in 1815 to
// 1817, listed Grade II. Capturing Cambridge calls it the first symmetrical terrace here.
// https://cambridge2000.com/cambridge2000/html/0004/P4060523.html (April 2000, from the west)
// https://capturingcambridge.org/the-kite/willow-walk/willow-walk/ (March 1975, from the
// east, and a photograph of 2026 from Short Street)
// RCHME, City of Cambridge (1959), monument 266: "The centrepiece projects slightly and is
// in three bays divided and flanked by brick pilasters supporting a pediment with timber
// cornice. The end houses also project, and have the entrances in the return walls. The
// doorways on the front have elliptical brick arches, all but the two centremost being
// paired under embracing arches." Windows of the end houses stand in elliptical recesses.
// The council's appraisal of the Kite (2013) has the pediment repeated at the rear.
// Eaves, ridge, stacks and depths follow the 2022 height survey. Colours of doors and
// shutters of Nos 3 to 7 are those of 2000. Estimates: all other door colours, the
// back, the side doors of Nos 2 and 17, and two of the four wall lanterns.
const T = 5.66,
  R = 6.9,
  B = 3.4,
  behind = 5.86,
  D = willow.deep,
  set = 0.12,
  west = willow.west,
  east = willow.east,
  mid = willow.w / 2,
  half = home - 0.02
const upper = (x: number): Opening => opening(x, 0.92, 4.08, 5.4, 0.13),
  lower = (x: number): Opening => opening(x, 0.98, 1.5, 3.06, 0.13)
/** Floor of a house, no more than three steps above the pavement. */
const threshold = (ground: number) => Math.max(ground + 0.17, Math.min(0.58, ground + 0.5))
const doors: [string, string][] = [
  ['#4f5890', '#94506b'],
  ['#1f4a36', '#1f4a36'],
  ['#e8e6dc', '#2b3b4f'],
  ['#1d1f22', '#6d2a2c'],
  ['#27384d', '#dcd9cc'],
  ['#e9e7df', '#24443a'],
]
const shutters = ['#c79a98', '#c79a98', '#c79a98', '#2a4a3e', '#e9e7df', '#e9e7df']

/** Two houses that share the arch over their doors, seen from the left end of the pair. */
function pair(k: Kit, n: number, base: number, grade: Grade) {
  const l = home + 2 * home * (n < 3 ? n : n + 1),
    w = 2 * home,
    foot = threshold(grade(l + home, 0.3)),
    arch: Paired = { at: home, half: 0.97, spring: 2.88, rise: 0.5, foot, tints: doors[n] }
  const lights = [2.25, w - 2.25]
  const cellar = lights.map((x): Opening => {
    const y = grade(l + x, 0.2) + 0.07
    return { ...opening(x, 0.78, y, Math.min(y + 0.62, 1.06), 0.1), kind: 'cellar' } as Opening
  })
  brick(
    k,
    [l, -set],
    [l + w, -set],
    base,
    T,
    sooty,
    [...lights.flatMap((x) => [upper(x), lower(x)]), upper(home), doorway(arch), ...cellar],
    (o) => {
      const kind = (o as Opening & { kind?: string }).kind
      if (kind === 'arch') return archedDoors(k, o, { ...arch, at: o.x }, sooty)
      if (kind === 'cellar') {
        lowLight(k, o)
        return wedge(k, o, 0.13)
      }
      sash(k, o, Math.round(o.x * 3 + n))
      gauged(k, o)
      const tint = shutters[2 * n + (o.x > 0 ? 1 : 0)]
      if (o.sill < 2 && tint)
        for (const s of [-1, 1])
          shutter(k, o.x + s * (o.w / 2 + 0.27), o.sill - 0.02, o.head, 0.48, 'enamel:' + tint, false)
    }
  )
  k.at(l, 0, -set, 0, () => steps(k, home, foot - 0.09, grade(l + home, 0.4), 1.9))
}

/** An end house stands forward, with its window in a tall recess. `turn` is -1 at the east end. */
function endHouse(k: Kit, turn: 1 | -1, base: number, grade: Grade) {
  const l = turn > 0 ? 0 : willow.w - home,
    x = home / 2 + turn * -0.02,
    ground = grade(l + x, 0.3),
    foot = Math.max(base + 0.02, ground - 0.05),
    a = 1.12,
    spring = 2.75,
    rise = 0.62,
    line = 3.75,
    deep = 0.13
  const recess = opening(x, 2 * a, foot, spring + rise, deep)
  brick(
    k,
    [l, 0],
    [l + home, 0],
    base,
    line,
    sooty,
    [recess],
    (o) => {
      roundHead(k, o.x, spring, a, rise, deep, sooty, sooty)
      archRing(k, o.x, spring, a, rise, 0.23, 0.007, arches)
    },
    sooty
  )
  brick(k, [l, 0], [l + home, 0], line, T, sooty, [upper(x)], (o) => {
    sash(k, o, turn)
    gauged(k, o)
  })
  const light = lower(a),
    cellar: Opening = opening(a, 0.86, ground + 0.06, Math.min(ground + 0.7, 1.12), 0.1)
  brick(k, [l + x - a, -deep], [l + x + a, -deep], foot, spring + rise + 0.02, sooty, [light, cellar], (o) => {
    if (o.sill < 1.3) {
      lowLight(k, o)
      return wedge(k, o, 0.14)
    }
    sash(k, o, 2)
    gauged(k, o)
  })
  // Returns of the projection beside the neighbour.
  const u = turn > 0 ? l + home : l
  brick(k, turn > 0 ? [u, 0] : [u, -set], turn > 0 ? [u, -set] : [u, 0], base, T, sooty)
  k.box(l + home / 2, T - 0.02, 0.02, home, 0.05, 0.06, dark)
}

/** The end house reaches further back, under a hipped roof that turns the corner. */
function endWing(k: Kit, turn: 1 | -1, base: number, grade: Grade) {
  const { w, deep } = turn > 0 ? west : east,
    X = (x: number) => (turn > 0 ? x : willow.w - x),
    P = (x: number, y: number, z: number): Point => [X(x), y, z],
    n = -deep,
    c = w / 2,
    o = 0.16,
    f = 0.2,
    low = T - 0.04,
    r = home,
    top = P(c, R, -B),
    end = P(c, R, n + c),
    vx = c + ((R - behind) / (R - low)) * (w + o - c),
    valley = P(vx, behind, -D)
  slope(k, slate, P(-o, low, f), P(r, low, f), P(r, R, -B), top)
  slope(k, slate, P(-o, low, n - o), P(-o, low, f), top, end)
  slope(k, slate, P(w + o, low, n - o), P(-o, low, n - o), end)
  slope(k, slate, P(w + o, low, -D), P(w + o, low, n - o), end, valley)
  slope(k, slate, top, end, valley)
  if (r > vx) slope(k, slate, P(r, behind, -D), valley, top, P(r, R, -B))
  const ridge = 'matte:#6f7072'
  k.rod(...P(-o, low + 0.02, f), ...top, 0.055, ridge, 6)
  k.rod(...P(-o, low + 0.02, n - o), ...end, 0.055, ridge, 6)
  k.rod(...P(w + o, low + 0.02, n - o), ...end, 0.055, ridge, 6)
  k.rod(...top, ...end, 0.075, 'slate:#77767a', 6)
  k.rod(...top, ...P(r, R, -B), 0.075, 'slate:#77767a', 6)

  const wallTo = (a: Vec2, b: Vec2, holes: Opening[], draw: (o: Opening) => void) => {
    const [p, q] = turn > 0 ? [a, b] : [b, a],
      long = Math.hypot(a[0] - b[0], a[1] - b[1])
    brick(
      k,
      [X(p[0]), p[1]],
      [X(q[0]), q[1]],
      base,
      T,
      sooty,
      turn > 0 ? holes : holes.map((o) => ({ ...o, x: long - o.x })),
      draw
    )
  }
  // The side wall with the entrance, and a blind window over it.
  const foot = Math.max(grade(X(-0.4), -3.2) + 0.12, 0.3),
    entry = opening(deep - 3.2, 0.98, foot, foot + 2.45, 0.14),
    blind = opening(deep - 3.2, 0.92, 4.08, 5.4, 0.1)
  wallTo(
    [0, n],
    [0, 0],
    [entry, blind, opening(2.4, 0.9, 4.08, 5.4, 0.1), opening(2.4, 0.9, 1.5, 2.95, 0.1)],
    (o) => {
      if (o.sill === foot) {
        door(k, o, turn > 0 ? 'enamel:#2f4a3e' : 'enamel:#23282d', { light: 0.34, bars: 3 })
        return gauged(k, o)
      }
      if (o.sill > 4 && o.w > 0.91) blindWindow(k, o, sooty, 'stone:#a59b88')
      else sash(k, o, 1)
      gauged(k, o)
    }
  )
  wallTo([w, n], [0, n], [opening(w / 2, 0.9, 4.08, 5.3, 0.1), opening(w / 2, 0.95, 1.3, 2.7, 0.1)], (o) =>
    sash(k, o, 3)
  )
  wallTo([w, -D], [w, n], [], () => {})
  // Gutters along the side and the back.
  k.box(X(-0.17), T - 0.03, n / 2, 0.11, 0.1, deep + 0.3, dark)
  k.box(X(-0.06), T - 0.08, n / 2, 0.12, 0.09, deep + 0.12, '#2c2b29')
  k.box(X(w / 2), T - 0.03, n - 0.14, w + 0.3, 0.1, 0.11, dark)
  k.box(X(w + 0.14), T - 0.03, (n - D) / 2, 0.11, 0.1, deep - D, dark)
}

/** Gable with a timber cornice over the middle pair. Local z runs out of the wall. */
function pediment(k: Kit, line: number, apex: number, into: (y: number) => number, light: boolean) {
  const g = half - 0.06,
    o = 0.26,
    z = 0.02,
    grey = 'matte:#a9a79d'
  k.tri([-g, line, z], [g, line, z], [0, apex, z], sooty)
  k.box(0, line - 0.05, 0.11, 2 * g + 0.34, 0.1, 0.26, grey)
  k.box(0, line + 0.03, 0.15, 2 * g + 0.44, 0.07, 0.36, 'matte:#8f8e86')
  const e = g + 0.24
  for (const s of [-1, 1]) {
    const y = apex - ((apex - line) * e) / g
    const p: Point = [s * e, y + 0.09, z + o],
      q: Point = [0, apex + 0.09, z + o]
    slope(k, slate, p, [s * e, y + 0.09, Math.min(-0.12, into(y))], [0, apex + 0.09, into(apex)], q)
    const long = Math.hypot(e, apex - y),
      tilt = Math.atan2(q[1] - p[1], q[0] - p[0]) - (s > 0 ? Math.PI : 0)
    const board = (down: number, out: number, high: number, deep: number, tint: string) =>
      k.box((s * e) / 2, (y + apex) / 2 + 0.09 - down, out, long, high, deep, tint, 0, 0, tilt)
    board(0.06, z + o - 0.05, 0.1, 0.08, grey)
    board(0.12, z + o / 2 - 0.02, 0.04, o, grey)
    board(0.2, z + 0.05, 0.15, 0.12, 'matte:#9a988e')
  }
  k.rod(0, apex + 0.12, z + o, 0, apex + 0.12, into(apex), 0.065, 'slate:#77767a', 6)
  if (light) k.box(0, line + 0.52, z + 0.02, 0.5, 0.06, 0.05, 'stone:#a59b88')
}

/** Nos 9 and 10: three bays between brick pilasters, with a doorway of its own for each house. */
function centrepiece(k: Kit, base: number, grade: Grade) {
  const l = mid - home,
    w = 2 * home,
    bay = 3.4,
    foot = threshold(grade(mid, 0.3))
  const arch = (at: number, tint: string): Paired => ({
    at,
    half: 0.5,
    spring: 2.86,
    rise: 0.34,
    foot,
    tints: [tint],
  })
  const pairOf = [arch(home - 0.86, '#2b3f36'), arch(home + 0.86, '#28374c')]
  const cellar = [home - bay, home + bay].map((x): Opening => {
    const y = grade(l + x, 0.2) + 0.07
    return { ...opening(x, 0.78, y, Math.min(y + 0.62, 1.06), 0.1), kind: 'cellar' } as Opening
  })
  brick(
    k,
    [l, 0],
    [l + w, 0],
    base,
    T,
    sooty,
    [
      ...[-bay, 0, bay].map((x) => upper(home + x)),
      ...[-bay, bay].map((x) => lower(home + x)),
      ...pairOf.map(doorway),
      ...cellar,
    ],
    (o) => {
      const kind = (o as Opening & { kind?: string }).kind
      if (kind === 'arch') return archedDoors(k, o, { ...pairOf[o.x < 0 ? 0 : 1], at: o.x }, sooty)
      if (kind === 'cellar') {
        lowLight(k, o)
        return wedge(k, o, 0.13)
      }
      sash(k, o, Math.round(o.x))
      gauged(k, o)
    }
  )
  for (const s of [-1, 1]) {
    k.at(mid, 0, 0, 0, () => steps(k, s * 0.86, foot - 0.09, grade(mid + s * 0.86, 0.4), 1.1))
    const u = l + home + s * home
    brick(k, s > 0 ? [u, 0] : [u, -set], s > 0 ? [u, -set] : [u, 0], base, T, sooty)
  }
  for (const u of [-home + 0.24, -bay / 2, bay / 2, home - 0.24]) {
    const y = Math.max(base, grade(mid + u, 0.3) - 0.1)
    strip(k, mid + u, 0.46, 0.09, y, T - 0.1, sooty)
    k.box(mid + u, T - 0.06, 0.07, 0.54, 0.1, 0.16, 'stock:#a9b0a6')
  }
  k.at(mid, 0, 0.09, 0, () => pediment(k, T + 0.08, R + 0.06, (y) => -((y - T) / (R - T)) * B - 0.2, true))
  // The same at the back, on a wall that stands forward by as much.
  const v = -D - 0.1
  k.at(mid, 0, v, Math.PI, () =>
    pediment(k, behind + 0.08, R + 0.06, (y) => -((y - behind) / (R - behind)) * (D - B) - 0.25, false)
  )
}

export function willowWalk(k: Kit, site: Feature) {
  flagged(k, site.points[0], site.points[1], ['w3986869'], [0, 0.3])
  onFront(k, site, 0, (_, base, grade) => {
    for (const turn of [1, -1] as const) {
      endHouse(k, turn, base, grade)
      endWing(k, turn, base, grade)
    }
    for (let n = 0; n < 6; n++) pair(k, n, base, grade)
    centrepiece(k, base, grade)
    // One roof from end house to end house.
    const section = [
      [0, T],
      [B, R],
      [D, behind],
    ] as [number, number][]
    roof(k, { l: home, r: willow.w - home, L: home, R: willow.w - home, dl: D, dr: D }, section, sooty, {
      near: 0.14,
      rear: 0.14,
      ends: [T - 0.2, T - 0.2],
    })
    ridgeTiles(k, home, willow.w - home, B, R)
    for (const [l, r] of [
      [-0.12, home],
      [willow.w - home, willow.w + 0.12],
    ])
      eavesLine(k, l, r, T, '#2c2b29', 0.13)
    k.at(0, 0, -set, 0, () => {
      eavesLine(k, home, mid - home, T, '#2c2b29', 0.13)
      eavesLine(k, mid + home, willow.w - home, T, '#2c2b29', 0.13)
    })
    // Yard side, four bays of two houses each.
    for (let i = 0; i < 16; i++) {
      const l = i ? i * home : west.w,
        r = i === 15 ? willow.w - east.w : (i + 1) * home,
        d = i === 7 || i === 8 ? D + 0.1 : D
      if (r - l < 1) {
        if (r - l > 0.02) brick(k, [r, -D], [l, -D], base, behind, sooty)
        continue
      }
      yardWall(
        k,
        { l, r, L: l, R: r, dl: d, dr: d },
        base,
        behind,
        grade((l + r) / 2, -d - 0.5) + 0.12,
        sooty,
        [
          [3.75, 5.2],
          [1.05, 2.55],
        ]
      )
    }
    for (const [u, turn] of [
      [mid - home, 1],
      [mid + home, -1],
    ])
      brick(k, turn > 0 ? [u, -D] : [u, -D - 0.1], turn > 0 ? [u, -D - 0.1] : [u, -D], base, behind, sooty)
    for (const [l, r] of [
      [west.w, mid - home - 0.2],
      [mid + home + 0.2, willow.w - east.w],
    ])
      k.box((l + r) / 2, behind - 0.05, -D - 0.16, r - l, 0.1, 0.1, dark)
    // Stacks stand between the pairs, a little behind the ridge.
    const rows = [
      [red, red, black, red],
      [red, red, red, red, buff],
      [red, black, red, red],
      [buff, red, red, buff],
    ]
    ;[1, 3, 5, 7, 8, 9, 11, 13, 15].forEach((i, j) =>
      chimney(
        k,
        i * home,
        4.3,
        [0.62, i === 8 ? 1.6 : 1.3],
        6.1,
        i === 8 ? 8.35 : 7.85 + (j % 3) * 0.07,
        rows[(j * 3) % 4],
        sooty,
        0.62
      )
    )
    for (const i of [1, 3, 5, 7, 9, 11, 13, 15]) {
      const u = i * home,
        z = -set
      downpipe(k, u - (i === 1 || i === 9 ? -0.1 : 0.1), z, grade(u, 0.2), T - 0.05, dark)
    }
    k.at(0, 0, -set, 0, () => {
      for (const u of [12.05, 28.2, 60.15]) wallLantern(k, u, 3.55)
    })
    k.at(0, 0, 0, 0, () => wallLantern(k, mid + 1.7 + 0.42, 3.55))
  })
  return true
}
