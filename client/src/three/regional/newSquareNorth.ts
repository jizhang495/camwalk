import type { Feature, Vec2 } from '../../geo'
import { opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  buff,
  chalk,
  chimney,
  flagged,
  front,
  lead,
  plainLight,
  red,
  ridgeTiles,
  roof,
  slates,
  yardWall,
  type House,
  type Look,
} from './earlStreetParts'
import { cellarLight } from './emmanuelRoadParts'
import { flatArch, houseSash } from './jesusLaneHouses'
import { bend, centre, corner, doorOf, garden, house, terrace, terraceAt } from './newSquarePlan'
import { brick, door, downpipe, fan, flight, floor, onFront, strip, wall, wing, type Grade } from './parkerParts'
import { pave } from './placeParts'
import { slope } from './wesleyCourt'

// 36 to 48 New Square, the north terrace of 1834 to 1835, and No 35 at its east
// end. The square is listed Grade II.
// https://www.geograph.org.uk/photo/5941808 (28 May 2018, the terrace from the west)
// https://www.geograph.org.uk/photo/7957089 (12 January 2025, across the square)
// https://www.geograph.org.uk/photo/6815448 (23 April 2021, No 35 from Fair Street)
// RCHME, City of Cambridge (1959), monument 265: a photograph of this terrace
// and measured drawings of the other two.
// Eaves, ridges, stacks and the walls of No 35 follow the 2022 height survey.
// Estimates: door colours, everything towards the yards, the west door of No 48,
// and the front of No 35, which no photograph shows.
const sooty = 'stock:#a2a59a',
  arches = 'stock:#bdc0ac',
  clean = 'stock:#c4c6b2',
  slate = slates,
  dark = '#2c2b29'
const eaves = 6.22,
  ridge = 8.6,
  back = 4.25,
  behind = 6.65

const look: Look = {
  top: eaves,
  upper: [4.08, 5.72, 1],
  lower: [1.16, 3, 1.02],
  spring: 2.5,
  half: 0.47,
  step: 0.16,
}
const tints = ['#1f2023', '#1f2023', '#20262f', '#1f2023', '#22312a', '#1f2023', '#23303f', '#3b2326']

/** Table of openings of house `i`, counted from the west. */
function table(i: number): House {
  const at = doorOf(i),
    w = house
  const base = { w, wall: sooty, arch: arches, scraper: false }
  if (at === undefined) return { ...base, upper: [2.3], lower: [2.3], doors: [], cellar: [2.3] }
  const middle = i === 6 || i === 7,
    light = middle ? (i === 6 ? 3.95 : w - 3.95) : i < 6 ? 4.55 : w - 4.55
  return {
    ...base,
    upper: [middle ? { at, w: 0.86 } : at, light],
    lower: [light],
    doors: [{ at, tint: 'enamel:' + tints[(i * 5) % 8], impost: chalk, ribs: 4 }],
    cellar: i < 6 ? [light] : [],
  }
}

/** The front stands a little above its garden, more so at the lower west end. */
const threshold = (ground: number) => Math.max(ground + 0.17, 0.44)

/** No 48: the roof turns the corner and runs back over the rear wing. */
function westEnd(k: Kit, base: number, grade: Grade, r: number, rear: number) {
  const x = 2.66,
    n = -13.09,
    inner = 5.06,
    low = eaves - 0.158,
    o = 0.175,
    f = 0.28
  const top: Point = [x, ridge, -back],
    end: Point = [x, ridge, -10.4],
    valley: Point = [4.61, behind, rear]
  slope(k, slate, [-o, low, f], [r, low, f], [r, ridge, -back], top)
  slope(k, slate, [-o, low, n - o], [-o, low, f], top, end)
  slope(k, slate, [inner + o, low, n - o], [-o, low, n - o], end)
  slope(k, slate, [inner + o, low, rear], [inner + o, low, n - o], end, valley)
  slope(k, slate, top, end, valley)
  slope(k, slate, [r, behind, rear], valley, top, [r, ridge, -back])
  // The end of the rear wall above the lower eaves of the wing.
  k.tri([r, behind, rear], [valley[0], behind, rear], [r, low - 0.2, rear], sooty)
  k.rod(-o, low, f, ...top, 0.06, lead, 6)
  k.rod(-o, low, n - o, ...end, 0.06, lead, 6)
  k.rod(inner + o, low, n - o, ...end, 0.06, lead, 6)
  ridgeTiles(k, x, r, back, ridge)
  k.box(x, ridge + 0.02, (top[2] + end[2]) / 2, 0.19, 0.09, top[2] - end[2], 'slate:#77767a')

  const long = -n,
    foot = grade(-0.5, -4.2) + 0.12
  brick(
    k,
    [-0.25, n],
    [0, 0],
    base,
    eaves,
    sooty,
    [
      opening(long - 4.2, 1, foot, foot + 2.5, 0.16),
      opening(long - 7.2, 0.95, 1.2, 2.9, 0.12),
      opening(long - 10.6, 0.95, 1.2, 2.9, 0.12),
      opening(long - 4.2, 0.95, 4.05, 5.6, 0.12),
      opening(long - 10.6, 0.95, 4.05, 5.6, 0.12),
    ],
    (o) => {
      if (o.sill === foot) door(k, o, 'enamel:#22312a', { light: 0.34, bars: 3 })
      else houseSash(k, o, { columns: 3, rows: 2, sill: chalk, glass: 'glass:#3b444c' })
      flatArch(k, o, 0.27, 0.13, arches, 0.008)
    }
  )
  brick(
    k,
    [inner, n],
    [-0.25, n],
    base,
    eaves,
    sooty,
    [opening(2.6, 0.95, 4.05, 5.5, 0.1), opening(2.6, 1, 1.1, 2.6, 0.1)],
    (o) => plainLight(k, o)
  )
  brick(k, [r, rear], [inner, n], base, eaves, sooty, [opening(2, 0.9, 1.1, 2.4, 0.1)], (o) => plainLight(k, o))
  wall(k, [-0.25, n], [0, 0], (w) => k.box(0, eaves - 0.02, 0.17, w + 0.2, 0.1, 0.11, dark))
  chimney(k, 1.15, 9.2, [0.62, 1.2], 7, 9.75, [red, red, buff, red], sooty, 0.55)
}

/** Nos 41 and 42: brick pilasters, a moulded cornice, and the gable over the two wide bays. */
function centrepiece(k: Kit, base: number, grade: Grade) {
  const { at: c, half, gable: g } = centre,
    proud = 0.12,
    top = eaves + 0.02,
    line = eaves + 0.14,
    apex = 8.74,
    o = 0.34
  const foot = (u: number) => Math.max(base, grade(u, 0.3) - 0.12)
  for (const u of [-half + 0.25, -g, 0, g, half - 0.25]) {
    strip(k, c + u, 0.46, proud, foot(c + u), top - 0.12, sooty)
    k.box(c + u, top - 0.07, 0.09, 0.56, 0.12, 0.2, clean)
  }
  // Grey cornice right across the pair, standing out over the pilasters.
  k.box(c, line - 0.1, 0.16, 2 * half + 0.1, 0.1, 0.34, 'matte:#a3a39c')
  k.box(c, line, 0.22, 2 * half + 0.2, 0.11, 0.48, 'matte:#8b8b86')
  // Tympanum with one narrow light, its sill and frame painted white.
  const rise = apex - line,
    z = 0.06
  const edge = (u: number) => line + rise * (1 - Math.abs(u) / g)
  const w = 0.3,
    low = line + 0.62,
    head = low + 0.98
  const face = (...p: Vec2[]) => {
    for (let i = 2; i < p.length; i++)
      k.tri([c + p[0][0], p[0][1], z], [c + p[i - 1][0], p[i - 1][1], z], [c + p[i][0], p[i][1], z], sooty)
  }
  face([-g, line], [-w, line], [-w, edge(w)])
  face([w, line], [g, line], [w, edge(w)])
  face([-w, line], [w, line], [w, low], [-w, low])
  face([-w, head], [w, head], [w, edge(w)], [0, apex], [-w, edge(w)])
  const light = opening(c, 2 * w, low, head, 0.1)
  k.at(0, 0, z, 0, () => {
    for (const s of [-1, 1]) k.box(c + s * (w - 0.01), (low + head) / 2, -0.05, 0.05, head - low, 0.12, chalk)
    k.box(c, head, -0.05, 2 * w, 0.05, 0.12, chalk)
    houseSash(k, { ...light, w: 2 * w - 0.06 }, { columns: 1, rows: 1, sill: chalk })
  })
  // Slates of the gable run back into the main roof.
  const into = (y: number) => -((y - eaves) / (ridge - eaves)) * back
  for (const s of [-1, 1]) {
    const e = g + 0.3,
      y = apex - (rise * e) / g
    const p: Point = [c + s * e, y + 0.06, z + o],
      q: Point = [c, apex + 0.06, z + o],
      r: Point = [c, apex + 0.06, -back - 0.3],
      t: Point = [c + s * e, y + 0.06, into(y) - 0.1]
    slope(k, slate, p, t, r, q)
    // Pale raking boards below the edge of the slates.
    const turn = Math.atan2(q[1] - p[1], q[0] - p[0]),
      tilt = s < 0 ? turn : turn - Math.PI
    // Each board stops where it meets the level cornice.
    const board = (short: number, down: number, out: number, high: number, deep: number, tint: string) => {
      const f = short / e,
        [x, y] = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
      const long = Math.hypot(q[0] - x, q[1] - y)
      k.box((x + q[0]) / 2, (y + q[1]) / 2 - down, out, long, high, deep, tint, 0, 0, tilt)
    }
    board(0.12, 0.07, z + o - 0.05, 0.11, 0.07, '#c9c7bf')
    board(0.42, 0.13, z + o / 2 - 0.02, 0.05, o, '#d8d6cd')
    board(0.8, 0.24, z + 0.06, 0.16, 0.12, '#bdbab0')
  }
  k.rod(c, apex + 0.09, z + o, c, apex + 0.09, -back, 0.07, 'slate:#77767a', 6)
  // Broad strips of lead where this roof meets its neighbours.
  for (const s of [-1, 1])
    k.rod(c + s * half, eaves - 0.02, 0.24, c + s * half, ridge + 0.05, -back, 0.11, 'matte:#b4b6b5', 6)
}

function gardens(k: Kit, base: number, grade: Grade) {
  for (let i = 0; i < 13; i++) {
    const at = doorOf(i),
      l = i * house
    const y = grade(l + house / 2, 1) + 0.02
    floor(k, [l, l + house, 0, garden - 0.12], y, i % 3 === 1 ? 'pavement:#aaa191' : 'grass:#83805c')
    if (at === undefined) continue
    const u = l + at,
      ground = grade(u, 1),
      top = threshold(grade(u, 0.3))
    floor(k, [u - 0.5, u + 0.5, 0, garden + 0.3], ground + 0.035, 'pavement:#b9b2a3')
    // Four steps are laid closer, so that the flight ends a metre before the front and the gate stays open.
    const treads = Math.round((top - Math.max(base, ground)) / 0.18) - 1
    if (top - ground > 0.2)
      flight(k, u, 1.16, 0.14, top, Math.max(base, ground), treads > 2 ? 0.64 / treads : 0.27)
  }
}

export function newSquareNorth(k: Kit, site: Feature) {
  flagged(k, [673.2, -348.8], terraceAt(-47.3, 1.5), ['w3986766'], [0.2, 1.4])
  flagged(k, terraceAt(-47, 1.5), terraceAt(0, 1.7), ['w3986809'], [1.2, 0])
  flagged(k, terraceAt(0, garden), terraceAt(76.6, garden), ['w3986809'], [0, 0], 8)
  onFront(k, site, terrace.edge, (_, base, grade) => {
    const foot = (x: number) => threshold(grade(x, 0.3))
    for (let i = 0; i < 13; i++) {
      const t = table(i),
        { cellar = [] } = t
      front(k, i * house, 0, { ...t, cellar: [] }, look, base, foot)
      for (const u of cellar)
        k.at(i * house + u, grade(i * house + u, 0.3) + 0.12, 0, 0, () => cellarLight(k, 0, -0.1, arches))
    }
    // Rear walls run a little askew, as on the map.
    const rear = (u: number) => -9.1 - ((u - 5.32) * 0.44) / 59.14
    const far = 78.6,
      west = 5.32
    westEnd(k, base, grade, west, rear(west))
    const section = [
      [0, eaves],
      [back, ridge],
      [9.1, behind],
    ] as [number, number][]
    const { at: c, half } = centre
    const runs: Vec2[] = [
      [west, c - half],
      [c - half, c + half],
      [c + half, terrace.w],
    ]
    for (const [l, r] of runs) {
      const last = r === terrace.w,
        R = last ? 78.1 : r
      roof(k, { l, r, L: l, R, dl: -rear(l), dr: last ? 9.65 : -rear(r) }, section, sooty, {
        near: 0.28,
        rear: 0.16,
        ends: [5, last ? base : 5],
      })
      ridgeTiles(k, l, r - (last ? 0.9 : 0), back, ridge)
      // Boarded eaves on small brackets, with a black gutter.
      if (l === c - half) continue
      const start = l === west ? -0.1 : l,
        w = r - start,
        x = (start + r) / 2
      k.box(x, eaves - 0.1, 0.13, w, 0.05, 0.28, '#b9b3a4')
      k.box(x, eaves - 0.09, 0.3, w, 0.11, 0.11, dark)
      const n = Math.round(w / 0.85)
      for (let i = 0; i < n; i++) k.box(start + ((i + 0.5) * w) / n, eaves - 0.18, 0.11, 0.07, 0.12, 0.2, '#a9a392')
    }
    centrepiece(k, base, grade)
    for (const u of [house, 3 * house, c - half - 0.12, c + half + 0.12, 10 * house, 12 * house])
      downpipe(k, u, 0, grade(u, 0.2), eaves - 0.1, dark)

    // Yard side: every house has its two sashes above one sash and a door.
    for (let i = 0; i < 13; i++) {
      const l = i ? i * house : west,
        r = i === 12 ? 78.1 : (i + 1) * house
      if (r - l < 2) {
        brick(k, [r, rear(r)], [l, rear(l)], base, behind, sooty)
        continue
      }
      yardWall(
        k,
        { l, r, L: l, R: r, dl: -rear(l), dr: -rear(r) },
        base,
        behind,
        grade((l + r) / 2, rear(l) - 0.5) + 0.12,
        sooty,
        [
          [4.05, 5.5],
          [1.15, 2.7],
        ]
      )
    }
    k.box((west + far) / 2, behind - 0.06, rear(42) - 0.17, far - west, 0.1, 0.1, dark, 0, 0.0074)
    // Closet wing behind Nos 37 and 38.
    wing(
      k,
      [64.6, 68.4, -6.9, -11.1],
      base,
      [6.35, 7.5, 6.35],
      sooty,
      { rear: [opening(1.9, 0.9, 3.9, 5.2, 0.1), opening(1.9, 0.95, 1.1, 2.4, 0.1)] },
      slate
    )
    // One broad stack on each party wall, a little behind the ridge.
    const flues = [
      [red, red, red, red, red, red, red],
      [red, red, red, red, red, red],
      [buff, buff, red, buff, red, red],
      [red, buff, buff, red, '#7c4a3a'],
    ]
    for (let i = 1; i < 13; i++) {
      const high = 9.9 + ((i * 5) % 4) * 0.07
      chimney(k, i * house, 4.75, [0.6, 1.5], 7.4, high, flues[(i * 3 + 1) % 4], sooty, 0.52)
      // One tall pot of buff clay near the pediment.
      if (i === 5) k.cyl(i * house, high + 0.55, -4.75, 0.1, 0.12, 1.1, buff, 8)
    }
    gardens(k, base, grade)
  })
  return true
}

/** No 35: two storeys under a low hipped roof that follows the round corner. */
export function newSquareCorner(k: Kit, site: Feature) {
  const { front: a, turn: b, centre: m, north: n, back: q, party } = corner
  // Flags from the round front to both kerbs. The street's own paving lies on top.
  if (k.scope === 'district')
    pave(
      k,
      [
        [792.6, -303.9],
        [794.4, -302.2],
        [796, -301.9],
        [803.4, -303.5],
        [806.4, -306.8],
        [807.6, -310.2],
        [804.3, -338.8],
        [803.1, -338.8],
        [805.3, -316],
        [800, -312],
        [795.8, -308],
      ],
      -0.042,
      'pavement:#cbc5b9'
    )
  // Work on the map, with the flat front along local X.
  onFront(k, site, 1, (_, base, grade) => {
    const p = site.points[1],
      r = site.points[2],
      yaw = yawOf(p, r),
      [cs, sn] = [Math.cos(yaw), Math.sin(yaw)]
    const at = ([x, z]: Vec2): Vec2 => [
      (x - p[0]) * cs - (z - p[1]) * sn,
      (x - p[0]) * sn + (z - p[1]) * cs,
    ]
    const top = 5.95,
      high = 8.15
    const ground = Math.max(...[a, b, n].map((v) => grade(...at(v)))) + 0.14
    const upper = (x: number, w = 1) => opening(x, w, 3.75, 5.35, 0.12),
      lower = (x: number, w = 1.02) => opening(x, w, 0.95, 2.7, 0.12)
    const sash = (o: ReturnType<typeof opening>, columns = 3) => {
      houseSash(k, o, { columns, rows: 2, sill: chalk, glass: o.sill > 2 ? 'glass:#354153' : 'glass:#3b444c' })
      flatArch(k, o, 0.27, 0.13, arches, 0.008)
    }
    const side = (from: Vec2, to: Vec2, holes: ReturnType<typeof opening>[] = [], draw = sash) =>
      brick(k, at(from), at(to), base, top, sooty, holes, (o) => draw(o))
    side(a, b, [upper(1.25), upper(3.7), lower(3.7), opening(1.25, 1, ground, ground + 2.5, 0.17)], (o) => {
      if (o.sill !== ground) return sash(o)
      door(k, o, 'enamel:#22262b', { light: 0.38, bars: 3 })
      flatArch(k, o, 0.27, 0.13, arches, 0.008)
      k.box(o.x, ground - 0.09, 0.16, 1.2, 0.18, 0.36, 'stone:#bdb5a5')
    })
    bend.slice(1).forEach((v, i) => {
      const u = bend[i],
        w = Math.hypot(v[0] - u[0], v[1] - u[1])
      side(u, v, i === 1 || i === 3 ? [upper(w / 2), lower(w / 2)] : [])
    })
    side(bend[bend.length - 1], n)
    // Towards Willow Walk: one broad sash on each floor and a small one, as in 2021.
    side(n, q, [upper(3.1, 1.5), lower(3.1, 1.5), upper(6.4, 0.7), lower(6.4, 0.7)], (o) => sash(o, o.w > 1.2 ? 4 : 2))
    side(q, party)
    // A slit beside the terrace shows the side wall.
    side(party, a)
    // Slates: hips to the round corner, a level ridge towards the terrace.
    const o = 0.24
    const out = (v: Vec2, c: Vec2): Point => {
      const d = Math.hypot(v[0] - c[0], v[1] - c[1]),
        [x, z] = at([v[0] + ((v[0] - c[0]) / d) * o, v[1] + ((v[1] - c[1]) / d) * o])
      return [x, top - 0.02, z]
    }
    const lift = (v: Vec2): Point => {
      const [x, z] = at(v)
      return [x, high, z]
    }
    const east: Vec2 = [m[0] - 0.2, m[1] - 0.4],
      west: Vec2 = [797.6, -311.6],
      E = lift(east),
      W = lift(west)
    const rim = bend.map((v) => out(v, m))
    slope(k, slate, out(a, [a[0], m[1]]), rim[0], E, W)
    fan(k, E, [...rim, out(n, [m[0], n[1]])], slate)
    const N = out(n, [n[0] - 1, n[1] + 3]),
      Q = out(q, [q[0] + 1, q[1] + 3])
    slope(k, slate, N, Q, W, E)
    k.tri(out(n, [m[0], n[1]]), N, E, lead)
    slope(k, slate, Q, out(a, [a[0], m[1]]), W)
    for (const v of [N, rim[1], rim[3]]) k.rod(...v, ...E, 0.045, lead, 5)
    ridgeTilesBetween(k, W, E)
    // Black gutter all round.
    const ring = [a, ...bend, n, q]
    ring.slice(1).forEach((v, i) =>
      wall(k, at(ring[i]), at(v), (w) => {
        k.box(0, top - 0.09, 0.09, w + 0.05, 0.06, 0.2, '#4a4742')
        k.box(0, top - 0.05, 0.22, w + 0.12, 0.11, 0.11, dark)
      })
    )
    wall(k, at(n), at(q), (w) => downpipe(k, -w / 2 + 0.6, 0, grade(...at(n)), top - 0.1, dark))
    wall(k, at(a), at(b), (w) => downpipe(k, w / 2 - 0.15, 0, grade(...at(b)), top - 0.1, dark))
    // Dark stack in the north slope.
    const [x, z] = at([800.4, -313.9])
    k.at(x, 0, z, 0, () => chimney(k, 0, 0, [1.15, 0.6], 6.4, 9.35, [red, buff, red], 'stock:#7d766a', 0.4))
  })
  return true
}
function ridgeTilesBetween(k: Kit, a: Point, b: Point) {
  k.rod(...a, ...b, 0.09, 'slate:#77767a', 6)
}
