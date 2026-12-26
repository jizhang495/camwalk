import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { back } from './dollsVillas'
import { dark, eavesLine, lead, lowLight, sash, slate } from './dollsCloseParts'
import { chimney, ridgeTiles, roof, type Section } from './earlStreetParts'
import { shutter } from './emmanuelRoadParts'
import { archedDoor, buff, casedDoor, doorway, flatDormer, red, sillGuard, wedge, white } from './maidsRowParts'
import { fronts } from './maidsRowPlan'
import { brick, downpipe, gable, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// 27 to 33 Maids' Causeway, before 1830, listed Grade II.
// https://britishlistedbuildings.co.uk/101126165-27-33-maids-causeway-cambridge-market-ward
// Two photographs there, about autumn 2022, show the whole front from across the road: Nos 27
// and 29 look like one square house under a hipped roof with a tall stack in the middle, two
// small dormers and a blind bay between two rows of sashes. A low link with a white arched
// door and a set-back room over it joins No 31. Nos 31 and 33 are one plain front of five
// bays, with the middle upper window bricked up, arched doors at both ends and a stack on the
// joint. Ridges and depths follow the 2022 height survey. The west wall and the backs are
// estimates. The bricked-up window stands about 0.4 m further east than in the photograph, so
// that it falls inside No 33.
const gault = 'stock:#cdc5ac',
  warm = 'stock:#d6cba9',
  green = 'enamel:#2f4a3f'
const both = [-1, 1]

/** Nos 27 and 29 share a hipped roof: metres on both sides of the wall between them. */
const hip = { eaves: 6.75, ridge: 9.35, left: 5.61, right: 3.05, deep: 11.4 }
const run = (hip.left + hip.right) / 2
function tall(k: Kit, o: Opening, seed: number) {
  sash(k, o, seed)
  wedge(k, o, 0.27, 0.15)
}
/** Bricked-up opening with its painted lintel and sill. */
function blind(k: Kit, o: Opening, tone: string, dressed = true) {
  panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, tone, 0.9, 0.75)
  k.box(o.x, o.sill - 0.04, 0.02 - o.depth / 2, o.w + 0.14, 0.09, 0.12 + o.depth, white)
  if (dressed) wedge(k, o, 0.27, 0.15)
}
/** One half of the hipped roof, west (-1) or east (1) of the party wall at `x`. The ridge lies over No 27. */
function hipped(k: Kit, x: number, y: number, side: -1 | 1) {
  const [l, r, o] = [x - hip.left, x + hip.right, 0.3],
    c = (l + r) / 2,
    pitch = (hip.ridge - hip.eaves) / run,
    e = y + hip.eaves - o * pitch,
    top = y + hip.ridge,
    back = -hip.deep - o,
    // Where the hips cross the party wall.
    d = r + o - x,
    level = e + d * pitch,
    p: Point = [x, level, o - d],
    q: Point = [x, level, back + d],
    n: Point = [c, top, -run],
    m: Point = [c, top, run - hip.deep],
    tiles = 'slate:#6f6f72'
  const rim = (a: Point, b: Point) => k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.07, tiles, 6)
  if (side > 0) {
    slope(k, slate, [x, e, o], [r + o, e, o], p)
    slope(k, slate, [r + o, e, o], [r + o, e, back], q, p)
    slope(k, slate, [r + o, e, back], [x, e, back], q)
    rim([r + o, e, o], p)
    rim([r + o, e, back], q)
  } else {
    slope(k, slate, [l - o, e, o], [x, e, o], p, n)
    slope(k, slate, [x, e, back], [l - o, e, back], m, q)
    slope(k, slate, [l - o, e, back], [l - o, e, o], n, m)
    slope(k, slate, p, q, m, n)
    rim([l - o, e, o], n)
    rim([l - o, e, back], m)
    rim(n, m)
    rim(p, n)
    rim(q, m)
  }
  // Party wall up to the slates, seen only where one house stands alone.
  const under = (z: number) => y + hip.eaves + Math.min(-z, hip.deep + z, d - o) * pitch - 0.05,
    stops = [0, -(d - o), -(hip.deep - d + o), -hip.deep]
  gable(
    k,
    ...((side > 0 ? [[x, -hip.deep], [x, 0]] : [[x, 0], [x, -hip.deep]]) as [Vec2, Vec2]),
    y - 0.2,
    (side > 0 ? [...stops].reverse() : stops).map((z): Vec2 => [side > 0 ? z + hip.deep : -z, under(z)]),
    gault
  )
  // Boarded eaves and gutters.
  const g = y + hip.eaves - 0.12,
    [from, to] = side > 0 ? [x, r] : [l, x],
    wide = to - from,
    mid = (from + to) / 2 + side * 0.12
  for (const [z, s] of [
    [0, 1],
    [-hip.deep, -1],
  ]) {
    k.box(mid, g + 0.03, z + s * 0.14, wide + 0.25, 0.05, 0.3, '#35322d')
    k.box(mid + side * 0.06, g - 0.01, z + s * 0.33, wide + 0.36, 0.1, 0.11, dark)
  }
  const edge = side > 0 ? r : l
  k.box(edge + side * 0.14, g + 0.03, -hip.deep / 2, 0.3, 0.05, hip.deep + 0.5, '#35322d')
  k.box(edge + side * 0.33, g - 0.01, -hip.deep / 2, 0.11, 0.1, hip.deep + 0.6, dark)
}

/** No 27, the west half, with the ridge. */
export function twentySeven(k: Kit, site: Feature) {
  onFront(k, site, fronts.n27.edge, (w, base, grade) => {
    const g = grade(w - 1, 0.4),
      top = g + hip.eaves - 0.08,
      tone = gault
    const rows = (x: number): Opening[] => [opening(x, 1.05, g + 1.05, g + 3.3, 0.13), opening(x, 1.05, g + 4.25, g + 6, 0.13)]
    brick(k, [0, 0], [w, 0], base, top, tone, [...rows(1), ...rows(3.7)], (o) => {
      if (o.x > 0) return blind(k, o, o.sill < g + 2 ? 'stock:#8f897b' : 'stock:#b0a88f')
      tall(k, o, 1)
      if (o.sill < g + 2) for (const s of both) shutter(k, o.x + s * (o.w / 2 + 0.33), o.sill, o.head, 0.52, green)
    })
    hipped(k, w, g, -1)
    for (const x of [3.95, w + 0.1]) flatDormer(k, x, -1.02, g + 7.32, { w: 1.02, h: 0.98, deep: 1.5, tall: true, cheek: '#dcd8cc' })
    // The tall stack between the two houses has a collar of brick dentils.
    const y = g + 11.1
    chimney(k, w - 0.45, 2.9, [1.05, 1.7], g + 8, y, [buff, red, red, buff, red], 'stock:#a59f8c', 0.62)
    k.box(w - 0.45, y - 0.45, -2.9, 1.18, 0.1, 1.83, 'stock:#8f8a7a')
    for (let i = 0; i < 7; i++) k.box(w - 0.45 + (i / 6 - 0.5) * 1.06, y - 0.36, -2.02, 0.09, 0.1, 0.09, 'stock:#a59f8c')
    // West side, with the door of No 27 among sashes with shutters.
    const yd = grade(-0.4, -5.8)
    const side: Opening[] = [
      opening(hip.deep - 2.2, 1.05, g + 1.05, g + 3.3, 0.13),
      opening(hip.deep - 2.2, 1.05, g + 4.25, g + 6, 0.13),
      opening(hip.deep - 5.8, 1.02, yd + 0.2, yd + 2.75, 0.16),
      opening(hip.deep - 5.8, 1.05, g + 4.25, g + 6, 0.13),
      opening(2, 1.05, g + 1.05, g + 3.3, 0.13),
      opening(2, 1.05, g + 4.25, g + 6, 0.13),
    ]
    brick(k, [0, -hip.deep], [0, 0], base, top, tone, side, (o) => {
      if (o.sill < g + 1) {
        casedDoor(k, o, '#27332d', { light: 0.36 })
        return k.box(o.x, o.sill - 0.1, 0.25, 1.5, 0.22, 0.6, 'stone:#b9b1a0')
      }
      tall(k, o, 2)
      if (o.sill < g + 2) for (const s of both) shutter(k, o.x + s * (o.w / 2 + 0.33), o.sill, o.head, 0.52, green)
    })
    const low = grade(3, -16.2)
    back(k, [0, w], -hip.deep, base, top, tone, [opening(1.4, 1, g + 4.3, g + 5.9, 0.1)])
    // A rear wing of two storeys under a flat ridge, on the side of No 29.
    const eaves = g + 5.7,
      far = -15.72,
      n = -hip.deep,
      [l, r] = [1.37, 5.8],
      c = (l + r) / 2,
      peak = g + 6.95
    slope(k, slate, [l - 0.12, eaves - 0.06, far - 0.14], [l - 0.12, eaves - 0.06, n + 0.1], [c, peak, n + 0.1], [c, peak, far - 0.14])
    slope(k, slate, [r + 0.12, eaves - 0.06, n + 0.1], [r + 0.12, eaves - 0.06, far - 0.14], [c, peak, far - 0.14], [c, peak, n + 0.1])
    brick(k, [l, far], [l, n], base, eaves, tone, [opening(2, 1, g + 3.6, g + 5, 0.1), opening(2, 1.1, low + 0.9, low + 2.4, 0.1)], (o) => sash(k, o, 1))
    brick(k, [r, n], [r, far], base, eaves, tone, [opening(2.2, 1, g + 3.6, g + 5, 0.1)], (o) => sash(k, o, 1))
    back(k, [l, r], far, base, eaves - 0.05, tone, [
      opening(1.2, 1, g + 3.6, g + 5, 0.1),
      opening(3.2, 1, g + 3.6, g + 5, 0.1),
      opening(1.2, 1.1, low + 0.9, low + 2.4, 0.1),
      { ...opening(3.2, 0.95, low + 0.1, low + 2.4, 0.1), door: '#3e4b42' },
    ])
    gable(k, [r, far], [l, far], eaves - 0.05, [[0, eaves - 0.05], [(r - l) / 2, peak - 0.04], [r - l, eaves - 0.05]], tone)
    chimney(k, c, 15.2, [1.2, 0.66], g + 6, g + 8.1, [buff, red], tone)
    downpipe(k, 0.15, 0, grade(0.2, 0.2), top - 0.15, dark)
  })
  return true
}

/** No 29, the east half and the link to No 31 with the door. */
export function twentyNine(k: Kit, site: Feature) {
  onFront(k, site, fronts.n29.edge, (w, base, grade) => {
    // The eaves run level with those of No 27.
    const g = grade(-1, 0.4),
      tone = gault,
      [e, n] = [hip.right, -hip.deep],
      top = g + hip.eaves - 0.08
    hipped(k, 0, g, 1)
    const x = 1.05,
      foot = grade(x, 0.2)
    brick(k, [0, 0], [e, 0], base, top, tone, [
      opening(x, 1.05, g + 1.05, g + 3.3, 0.13),
      opening(x, 1.05, g + 4.25, g + 6, 0.13),
      opening(0.5, 1.25, foot + 0.06, foot + 0.34, 0.1),
    ], (o) => {
      if (o.head > g + 1) return tall(k, o, 3)
      lowLight(k, o, 2)
    })
    k.box(1.0, g + 0.62, 0.006, 3.3, 0.42, 0.03, 'stone:#a79f8e')
    k.box(2.42, g + 0.55, 0.12, 0.44, 0.6, 0.22, '#e9e7e0')
    downpipe(k, e - 0.12, 0, grade(e, 0.2), top - 0.1, dark)
    // East wall above and behind the link.
    brick(k, [e, 0], [e, n], base, top, tone, [opening(1.5, 0.95, g + 4.4, g + 5.9, 0.1)], (o) => blind(k, o, 'stock:#a79f8a', false))
    back(k, [0, e], n, base, top, tone, [opening(1.5, 1, g + 4.3, g + 5.9, 0.1), opening(1.5, 1.1, grade(1.5, n - 0.5) + 0.9, grade(1.5, n - 0.5) + 2.5, 0.1)])
    // The link: a brick front with the arched door, and the stair window well behind it.
    const d = (e + w) / 2 + 0.02,
      s = grade(d, 0.3) + 0.18,
      wall = s + 3.55
    brick(k, [e, -0.12], [w, -0.12], base, wall, tone, [doorway(d - e, s)], (o) => archedDoor(k, o, tone, { tint: '#3a4240', jambs: true }))
    k.box(d, wall + 0.04, -0.2, w - e, 0.08, 0.3, 'stock:#a79f8a')
    for (let i = 0; i < 6; i++) k.box(e + ((i + 0.5) / 6) * (w - e), wall - 0.09, -0.08, 0.1, 0.11, 0.12, tone)
    k.box(d, s - 0.1, 0.28, w - e - 0.1, 0.2, 0.84, 'stone:#b3ab99')
    k.box(d, s - 0.19, 0.62, w - e - 0.1, 0.2, 0.84, 'stone:#a49c8b')
    const set = -2.7
    slope(k, lead, [e, wall - 0.12, -0.3], [w, wall - 0.12, -0.3], [w, wall + 0.02, set], [e, wall + 0.02, set])
    brick(k, [e, set], [w, set], wall - 0.2, g + 6.3, tone, [opening((w - e) / 2, 0.86, g + 4.3, g + 5.85, 0.12)], (o) => sash(k, o, 2))
    slope(k, slate, [e, g + 6.25, set + 0.12], [w + 0.05, g + 6.25, set + 0.12], [w + 0.05, g + 6.95, -5.3], [e, g + 6.95, -5.3])
    k.box(d, g + 6.24, set + 0.16, w - e, 0.1, 0.1, dark)
    brick(k, [w, -0.12], [w, -5.3], base, wall, tone)
    gable(k, [w, set], [w, -5.3], wall - 0.2, [[0, g + 6.22], [-set, g + 6.9]], tone)
    // Slate-hung rooms behind, with a flat roof. They stand over the slates in the photographs.
    const [bl, br, bn, bf, bt] = [2.15, w - 0.05, -5.3, -11.3, g + 8.65]
    for (const [a, b] of [
      [[bl, bn], [br, bn]],
      [[br, bn], [br, bf]],
      [[br, bf], [bl, bf]],
      [[bl, bf], [bl, bn]],
    ] as [Vec2, Vec2][])
      brick(k, a, b, g + 5.9, bt, 'slate:#87908c', a[1] === bn && b[1] === bn ? [opening(1.4, 0.62, g + 7.5, g + 8.25, 0.06)] : [], (o) => {
        panel(k, o.x, (o.sill + o.head) / 2, -0.04, o.w, o.head - o.sill, 'glass:#59666c')
      })
    slope(k, lead, [bl - 0.12, bt + 0.02, bn + 0.12], [br + 0.12, bt + 0.02, bn + 0.12], [br + 0.12, bt + 0.12, bf - 0.12], [bl - 0.12, bt + 0.12, bf - 0.12])
    k.box((bl + br) / 2, bt - 0.02, bn + 0.12, br - bl + 0.24, 0.12, 0.05, '#6b7072')
    brick(k, [w - 0.05, bn], [w - 0.05, bf], base, g + 5.95, tone, [opening(3, 1, g + 3.9, g + 5.4, 0.1)], (o) => sash(k, o, 1))
    back(k, [e, w - 0.05], bf, base, g + 5.95, tone, [{ ...opening(0.7, 0.9, grade(4, bf - 0.5) + 0.12, grade(4, bf - 0.5) + 2.3, 0.1), door: '#4d5a52' }])
    chimney(k, 2.7, 10.3, [1.1, 0.6], bt - 0.2, bt + 1, [buff, buff, buff], tone, 0.55)
  })
  return true
}

const pairSection = (g: number, deep: number): Section => [
  [0, g + 6.3],
  [4, g + 8.25],
  [deep, g + 6.35],
]
const low = { sill: 0.88, head: 2.68 },
  high = { sill: 3.68, head: 5.33 }

/** No 31, with modern sashes of two panes and a wide dormer. */
export function thirtyOne(k: Kit, site: Feature) {
  onFront(k, site, fronts.n31.edge, (w, base, grade) => {
    const g = grade(2.5, 0.4) - 0.04,
      top = g + 6.3,
      deep = 8.73,
      door = 0.92,
      foot = grade(door, 0.2) + 0.2
    brick(k, [0, 0], [w, 0], base, top, warm, [
      opening(1.33, 1, g + high.sill, g + high.head, 0.11),
      opening(3.5, 1, g + high.sill, g + high.head, 0.11),
      opening(3.55, 1, g + low.sill, g + low.head, 0.11),
      doorway(door, foot),
    ], (o) => {
      if (o.sill < g + 0.6) return archedDoor(k, o, warm, { tint: '#17191f', ribs: 7 })
      sash(k, o, 1, 2, 1)
      wedge(k, o, 0.22, 0.12)
    })
    k.box(door, foot - 0.1, 0.24, 1.3, 0.2, 0.66, 'stone:#b3ab99')
    roof(k, { l: 0, r: w, L: 0, R: w, dl: deep, dr: deep }, pairSection(g, deep), warm, { near: 0.24, ends: [base, g + 5.6] })
    ridgeTiles(k, 0, w, 4, g + 8.25)
    eavesLine(k, 0, w, top, '#1f1e1c', 0.2)
    k.box(w / 2, top - 0.2, 0.05, w, 0.2, 0.11, '#1f1e1c')
    flatDormer(k, 3.85, -0.85, g + 6.75, { w: 1.42, h: 0.98, deep: 2, cheek: '#8a8e90', tall: false })
    chimney(k, w - 0.28, 3.3, [0.86, 1.3], g + 7, g + 9.75, [red, red, red], 'stock:#bdb394', 0.7)
    k.box(w - 0.28, g + 8.6, -3.3, 0.94, 0.08, 1.38, 'stock:#bdb394')
    chimney(k, 0.34, 6.4, [0.6, 1], g + 6.8, g + 8.75, ['#a9705a', '#a9705a'], warm, 0.5)
    downpipe(k, 0.1, 0, grade(0.1, 0.2), top - 0.2, dark)
    const y = grade(3, -deep - 0.5)
    back(k, [0, w], -deep, base, g + 6.35, warm, [
      opening(1.4, 1, g + 3.6, g + 5.1, 0.1),
      opening(4, 1, g + 3.6, g + 5.1, 0.1),
      opening(1.6, 1.3, y + 0.9, y + 2.4, 0.1),
      { ...opening(4, 0.95, y + 0.1, y + 2.4, 0.1), door: '#56635c' },
    ])
  })
  return true
}

/** No 33 with twelve-pane sashes, hipped at the east end, and a long wing behind. */
export function thirtyThree(k: Kit, site: Feature) {
  onFront(k, site, fronts.n33.edge, (w, base, grade) => {
    const g = grade(-3, 0.4) - 0.1,
      top = g + 6.3,
      deep = 8.73,
      door = 5.72,
      foot = grade(door, 0.2) + 0.2,
      tone = gault
    brick(k, [0, 0], [w, 0], base, top, tone, [
      opening(0.62, 1, g + high.sill, g + high.head, 0.1),
      opening(2.45, 1.02, g + high.sill, g + high.head, 0.13),
      opening(5.05, 1.02, g + high.sill, g + high.head, 0.13),
      opening(2.45, 1.02, g + low.sill, g + low.head, 0.13),
      doorway(door, foot),
    ], (o) => {
      if (o.sill < g + 0.6) return archedDoor(k, o, tone, { tint: '#b9bbb8', ribs: 6, jambs: true })
      if (o.x < 0.62 - w / 2 + 0.01 && o.sill > g + 3) return blind(k, o, warm, false)
      sash(k, o, Math.round(o.x))
      wedge(k, o, 0.24, 0.13)
      if (o.sill > g + 3) sillGuard(k, o, 'slim')
    })
    k.box(door, foot - 0.1, 0.24, 1.3, 0.2, 0.66, 'stone:#b3ab99')
    // One slope to the street and one behind, with a hip at the east end.
    const o = 0.24,
      ridge = g + 8.25,
      fall = 1.95 / 4,
      e = top - o * fall,
      end = w - 2.6,
      behind = top - 0.05
    const P = (x: number, y: number, z: number): Point => [x, y, z]
    slope(k, slate, P(0, e, o), P(w + o, e, o), P(end, ridge, -4), P(0, ridge, -4))
    slope(k, slate, P(w + o, e, o), P(w + o, e, -deep - 0.14), P(end, ridge, -4))
    slope(k, slate, P(w + o, e, -deep - 0.14), P(0, e, -deep - 0.14), P(0, ridge, -4), P(end, ridge, -4))
    k.rod(w + o, e + 0.03, o, end, ridge + 0.03, -4, 0.065, 'slate:#6f6f72', 6)
    k.rod(w + o, e + 0.03, -deep - 0.14, end, ridge + 0.03, -4, 0.065, 'slate:#6f6f72', 6)
    ridgeTiles(k, 0, end, 4, ridge)
    gable(k, [0, -deep], [0, 0], g + 5.6, [[0, behind], [deep - 4, ridge - 0.04], [deep, top]], tone)
    eavesLine(k, 0, w + 0.2, top, '#1f1e1c', 0.2)
    k.box(w / 2, top - 0.2, 0.05, w, 0.2, 0.11, '#1f1e1c')
    k.box(w + 0.2, top - 0.07, -deep / 2, 0.12, 0.1, deep, dark)
    k.box(w + 0.05, top - 0.2, -deep / 2, 0.11, 0.2, deep, '#1f1e1c')
    flatDormer(k, 2.2, -0.95, g + 6.78, { w: 0.78, h: 1.06, deep: 1.9, tall: true, lights: 1 })
    brick(k, [w, 0], [w, -deep], base, top, tone, [opening(4.6, 0.95, g + high.sill, g + high.head, 0.12)], (q) => {
      sash(k, q, 2)
      wedge(k, q, 0.24, 0.13)
    })
    const y = grade(5, -15)
    back(k, [0, w], -deep, base, behind, tone, [opening(w - 0.65, 0.8, g + 3.7, g + 5.1, 0.1)])
    // The wing along the garden wall of Brunswick Gardens.
    const [l, far] = [1.27, -14.65],
      eaves = g + 5.05,
      peak = g + 6.1,
      c = (l + w) / 2
    slope(k, slate, P(l - 0.12, eaves - 0.05, far - 0.14), P(l - 0.12, eaves - 0.05, -deep), P(c, peak, -deep), P(c, peak, far - 0.14))
    slope(k, slate, P(w + 0.12, eaves - 0.05, -deep), P(w + 0.12, eaves - 0.05, far - 0.14), P(c, peak, far - 0.14), P(c, peak, -deep))
    brick(k, [l, far], [l, -deep], base, eaves, tone, [opening(2, 1, g + 3.3, g + 4.6, 0.1), opening(2, 1.4, y + 0.9, y + 2.3, 0.1)], (q) => sash(k, q, 2))
    brick(k, [w, -deep], [w, far], base, eaves, tone, [opening(1.7, 1, g + 3.3, g + 4.6, 0.1), opening(4.2, 1, g + 3.3, g + 4.6, 0.1), opening(4.2, 1.05, y + 0.95, y + 2.3, 0.1)], (q) => {
      sash(k, q, 3)
      wedge(k, q, 0.2, 0.1)
    })
    back(k, [l, w], far, base, eaves - 0.04, tone, [opening(1.6, 1, g + 3.3, g + 4.6, 0.1), opening(4, 1, g + 3.3, g + 4.6, 0.1), { ...opening(2.8, 1.5, y + 0.1, y + 2.3, 0.1), door: '#e4e3dc' }])
    gable(k, [w, far], [l, far], eaves - 0.04, [[0, eaves - 0.04], [(w - l) / 2, peak - 0.04], [w - l, eaves - 0.04]], tone)
    chimney(k, c, 14.2, [1.1, 0.62], g + 5.4, g + 7.2, [buff, red], tone, 0.5)
  })
  return true
}
