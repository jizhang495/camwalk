import type { Feature, Vec2 } from '../../geo'
import { masonry, opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { archRing, flatArch, houseSash, leadwork, paint } from './jesusLaneHouses'
import {
  apron,
  archedDoor,
  both,
  brick,
  buff,
  coping,
  cornerApron,
  door,
  downpipe,
  eaves,
  fan,
  flight,
  floor,
  gable,
  gault,
  iron,
  kerb,
  onFront,
  ones,
  pairs,
  pipe,
  railings,
  raised,
  red,
  reveal,
  sill,
  sixes,
  slate,
  stack,
  wall,
  white,
  wing,
  yellow,
} from './parkerParts'
import { cantedCorner, setBack } from './parkerPlan'
import { slope } from './wesleyCourt'

// 7, 7A, 8 and 9 to 13 Parker Street, about 1840 to 1850.
// Historic England 1126120 (7 and 7A), 1063719 (8) and 1126121 (9 to 13).
// https://www.greatercambridgeplanning.org/media/bippd0nj/parker-street.pdf
// (Historic Core Appraisal, about 2006: straight view of 7 and 7A)
// https://www.geograph.org.uk/photo/3811248 (26 October 2013, 7 to 10)
// https://www.geograph.org.uk/photo/710742 (22 February 2008, 7 to 9)
// https://www.geograph.org.uk/photo/1257499 (17 February 2009, 12 and 13)
// https://www.geograph.org.uk/photo/710735 (22 February 2008, Clarendon Street end)
// Heights and set-backs follow the 2022 survey. No photograph shows the
// doors of 11 and 12, the area floors or any of the yards. They are estimates.
const { passage: step, terrace: deep, rail } = setBack
const arches = 'stock:#cbd0cd',
  blue = '#2d5085',
  ivory = '#d9d4c6'
const slates = (k: Kit, l: number, r: number, [a, b]: Vec2, [c, d]: Vec2) =>
  slope(k, slate, [l, b, a], [r, b, a], [r, d, c], [l, d, c])

/** Sash and flat brick arch, on whichever sill the house has. */
const light = (k: Kit, look: Parameters<typeof houseSash>[2], tint?: string) => (o: Opening) => {
  houseSash(k, o, look)
  if (tint) flatArch(k, o, 0.27, 0.12, tint)
}

/** Painted case with pilasters, console brackets and a flat hood. */
function hooded(k: Kit, o: Opening, wide: number) {
  const { x, w, sill: low, head } = o
  for (const s of both) {
    const u = x + s * (w / 2 + 0.11)
    k.box(u, (low + head) / 2, 0.05, 0.22, head - low + 0.06, 0.11, paint)
    k.box(u, low + 0.12, 0.065, 0.26, 0.24, 0.15, paint)
    k.box(u, head - 0.06, 0.13, 0.15, 0.3, 0.2, paint)
    k.box(u, head + 0.12, 0.17, 0.17, 0.12, 0.28, paint)
  }
  k.box(x, head + 0.09, 0.07, wide - 0.1, 0.2, 0.15, paint)
  k.box(x, head + 0.23, 0.17, wide, 0.09, 0.4, paint)
}

/** Points of a quarter bow, turning from the front towards the neighbour. */
function bow(x: number, r: number, turn: number, n: number): Vec2[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * turn
    return [x + r * Math.sin(a), -r * (1 - Math.cos(a))]
  })
}

export function parkerSeven(k: Kit, site: Feature) {
  onFront(k, site, 3, (w, base, grade) => {
    const back = 10.62,
      top = 5.9,
      crest = 7.55,
      r = 1.5,
      turn = Math.acos(1 - step / r),
      start = w - r * Math.sin(turn)
    const foot = grade(0.95, 0.3) + 0.14
    const entry = opening(0.95, 0.92, foot, 2.5, 0.16)
    const glazing = { ...sixes, sill: '#2f2e2b' }
    brick(
      k,
      [0, 0],
      [start, 0],
      base,
      top,
      gault,
      [
        entry,
        opening(3.4, 1.02, 0.8, 2.7, 0.1),
        opening(0.95, 0.88, 3.85, 5.55, 0.1),
        opening(3.4, 0.98, 3.85, 5.55, 0.1),
      ],
      (o) => {
        if (o.sill !== foot) return light(k, glazing, arches)(o)
        door(k, o, 'enamel:#23573f', { light: 0.36, bars: 1 })
        hooded(k, o, 1.6)
        k.box(o.x, foot - 0.09, 0.1, 1.5, 0.18, 0.36, 'stone:#c4bdae')
      }
    )
    // The bow: brick jambs, then four curved panes across on both floors.
    const pts = bow(start, r, turn, 6)
    const floors: Vec2[] = [
      [0.72, 2.7],
      [3.85, 5.58],
    ]
    for (let i = 0; i < 6; i++)
      wall(k, pts[i], pts[i + 1], (s) => {
        const pane = i > 0 && i < 5
        const levels = pane ? [base, floors[0][0], floors[0][1], floors[1][0], floors[1][1], top] : [base, top]
        for (let j = 0; j < levels.length; j += 2)
          panel(k, 0, (levels[j] + levels[j + 1]) / 2, 0, s, levels[j + 1] - levels[j], gault, j ? 1 : 0.72, 1)
        if (!pane) return
        for (const [low, high] of floors) {
          const y = (low + high) / 2
          panel(k, 0, y, -0.07, s, high - low, 'glass:#39434b', 1, 0.7)
          for (const v of [low + 0.05, high - 0.05]) k.box(0, v, -0.03, s + 0.02, 0.1, 0.1, paint)
          k.box(0, y, -0.035, s + 0.01, 0.055, 0.08, paint)
          for (const v of [(low + y) / 2, (high + y) / 2]) k.box(0, v, -0.05, s, 0.024, 0.04, paint)
          k.box(0, low - 0.05, 0.02, s + 0.02, 0.09, 0.16, '#2f2e2b')
          k.box(-s / 2, y, -0.045, i === 1 ? 0.12 : 0.026, high - low, i === 1 ? 0.12 : 0.05, paint)
          if (i === 4) k.box(s / 2, y, -0.045, 0.12, high - low, 0.12, paint)
        }
      })
    // Hipped roof, its corner rounded over the bow.
    const out = pts.map(([x, z]): Point => [x + 0.02, top + 0.06, z + 0.2])
    fan(k, [w / 2, crest, -3.4], [[0, top + 0.06, 0.2], ...out, [w, top + 0.3, -3.4]])
    slates2(
      k,
      [w, top + 0.3, -3.4],
      [w, top + 0.3, 3.4 - back],
      [w / 2, crest, 3.4 - back],
      [w / 2, crest, -3.4]
    )
    slates2(
      k,
      [0, top + 0.06, 0.2],
      [0, top + 0.06, -back - 0.15],
      [w / 2, crest, 3.4 - back],
      [w / 2, crest, -3.4]
    )
    fan(
      k,
      [w / 2, crest, 3.4 - back],
      [
        [w, top + 0.3, 3.4 - back],
        [w, top + 0.06, -back - 0.15],
        [0, top + 0.06, -back - 0.15],
      ]
    )
    k.box(w / 2, crest + 0.02, -back / 2, 0.2, 0.08, back - 6.8, 'slate:#6f7072')
    eaves(k, [0, 0], [start, 0], top)
    for (let i = 0; i < 6; i++) eaves(k, pts[i], pts[i + 1], top, pipe, '#cfc8b8', false)
    brick(k, [0, -back], [0, 0], base, top + 0.02, gault)
    brick(k, [w, -step], [w, -back], base, top + 0.3, gault)
    brick(
      k,
      [w, -back],
      [0, -back],
      base,
      top,
      gault,
      [1.7, 5.2].flatMap((x) => [opening(x, 1, 0.9, 2.6, 0.12), opening(x, 0.95, 3.7, 5.3, 0.12)]),
      light(k, { ...sixes, sill }, arches)
    )
    k.box(w / 2, top + 0.03, -back - 0.14, w, 0.1, 0.11, pipe)
    stack(k, [0.35, -2.7], [0.55, 1.3], top, 8.05, gault, [buff, buff, buff], 0.55)
    stack(k, [w, -4.6], [0.6, 1.9], top, 8.35, gault, [red, red, buff, buff], 0.6)
    downpipe(k, 0.1, 0, 0.05, top, 'metal:#3d6a66')
    downpipe(k, start - 0.12, 0, 0.05, top, pipe)
  })
  return true
}
function slates2(k: Kit, a: Point, b: Point, c: Point, d: Point) {
  slope(k, slate, a, b, c, d)
}

export function parkerSevenA(k: Kit, site: Feature) {
  onFront(k, site, 5, (w, base, grade) => {
    const back = 11.3,
      top = 5.95,
      crest = 7.65,
      z = -step,
      cut = cantedCorner,
      turn = w - cut
    const foot = grade(1.95, 0) + 0.12
    floor(
      k,
      [0, w, -deep - 0.2, 0.02],
      Math.max(grade(0.5, 0.1), grade(w - 0.5, 0.1)) + 0.03,
      'pavement:#cbc5b9'
    )
    const glazing = { ...sixes, sill: blue }
    const side = opening(0.52, 0.82, foot, 2.3, 0.14),
      main = opening(1.95, 1.0, foot, 2.55, 0.18)
    brick(
      k,
      [0, z],
      [turn, z],
      base,
      top,
      gault,
      [
        side,
        main,
        ...[3.65, 5.35].map((x) => opening(x, 1.08, 0.82, 2.72, 0.1)),
        ...[1.95, 3.65, 5.35].map((x) => opening(x, 0.98, 3.85, 5.55, 0.1)),
      ],
      (o) => {
        if (o.sill !== foot) return light(k, glazing, arches)(o)
        if (o.w < 0.9) {
          door(k, o, 'enamel:' + blue, { light: 0.32, bars: 1 })
          k.box(o.x, 2.44, 0.03, 1.02, 0.24, 0.1, paint)
          return
        }
        door(k, o, 'enamel:' + blue, { light: 0.4, bars: 1 })
        hooded(k, o, 1.75)
        k.box(o.x, foot - 0.09, 0.12, 1.55, 0.18, 0.4, 'stone:#c4bdae')
      }
    )
    // Canted corner with one plain sash to a floor.
    const corner: Vec2 = [w, -deep],
      face = Math.hypot(cut, deep - step)
    brick(
      k,
      [turn, z],
      corner,
      base,
      top,
      gault,
      [opening(face / 2, 0.9, 0.95, 2.72, 0.1), opening(face / 2, 0.9, 3.85, 5.55, 0.1)],
      light(k, { ...ones, sill: blue }, arches)
    )
    const eave: Point[] = [
      [0, top + 0.06, z + 0.2],
      [turn + 0.08, top + 0.06, z + 0.2],
      [w, top + 0.06, -deep + 0.16],
      [w, top + 0.3, -4],
    ]
    const a: Point = [w / 2, crest, -4.1],
      b: Point = [w / 2, crest, 3.6 - back]
    fan(k, a, eave)
    slates2(k, eave[3], [w, top + 0.3, 3.6 - back], b, a)
    slates2(k, [0, top + 0.3, -4], [0, top + 0.3, 3.6 - back], b, a)
    fan(k, a, [[0, top + 0.3, -4], eave[0]])
    fan(k, b, [
      [w, top + 0.3, 3.6 - back],
      [w, top + 0.06, -back - 0.15],
      [0, top + 0.06, -back - 0.15],
      [0, top + 0.3, 3.6 - back],
    ])
    k.box(w / 2, crest + 0.02, (a[2] + b[2]) / 2, 0.2, 0.08, a[2] - b[2], 'slate:#6f7072')
    eaves(k, [0, z], [turn, z], top)
    eaves(k, [turn, z], corner, top, pipe, '#cfc8b8', false)
    brick(k, [0, -back], [0, z], base, top + 0.3, gault)
    brick(k, [w, -deep], [w, -back], base, top + 0.3, gault)
    brick(
      k,
      [w, -back],
      [0, -back],
      base,
      top,
      gault,
      [opening(1.5, 1, 0.9, 2.6, 0.12), opening(1.5, 0.95, 3.7, 5.3, 0.12)],
      light(k, { ...sixes, sill }, arches)
    )
    k.box(w / 2, top + 0.03, -back - 0.14, w, 0.1, 0.11, pipe)
    wing(k, [-0.1, 4.45, -back, -15.3], base, [4.7, 5.8, 4.7], gault, {
      right: [opening(2, 0.95, 0.9, 2.3, 0.12), opening(2, 0.9, 3.1, 4.3, 0.12)],
      rear: [opening(2.3, 1, 0.9, 2.4, 0.12)],
    })
    downpipe(k, 1.12, z, 0.05, top, 'metal:#4a7690')
    downpipe(k, w - 0.12, -deep, 0.05, top)
  })
  return true
}

/** Stone kerb, railings and a gate at each door, along the mapped front. */
function frontage(k: Kit, l: number, r: number, base: number, ground: number, gates: number[]) {
  const z = -rail,
    top = ground + 0.2
  kerb(k, [l, z], [r, z], base, top)
  let from = l
  for (const x of [...gates, undefined]) {
    const to = x === undefined ? r : x - 0.5
    if (to - from > 0.15) railings(k, [from, z], [to, z], top, 1.08)
    if (x === undefined) break
    // The gates open inwards from two stouter posts.
    for (const s of both) k.box(x + s * 0.5, top + 0.58, z, 0.055, 1.2, 0.055, iron)
    railings(k, [x - 0.44, z], [x + 0.44, z], top - 0.04, 1.02)
    from = x + 0.5
  }
}

/** Low barred window lighting a basement, seen through the railings. */
function cellar(k: Kit, x: number, z: number, y: number, w = 0.95) {
  k.box(x, y + 0.33, z - 0.02, w, 0.4, 0.08, '#ddd8ca')
  panel(k, x, y + 0.33, z + 0.024, w - 0.1, 0.3, 'glass:#22282c')
  for (let i = 0; i < 6; i++)
    k.box(x + (i / 5 - 0.5) * (w - 0.16), y + 0.33, z + 0.04, 0.018, 0.32, 0.018, iron)
  k.box(x, y + 0.6, z + 0.02, w + 0.2, 0.14, 0.05, arches)
}

/** Raked handrail beside the steps to a door. */
function handrail(k: Kit, x: number, from: Point, to: Point, tint: string) {
  k.rod(x, from[1] + 0.9, from[2], x, to[1] + 0.85, to[2], 0.022, tint, 6)
  k.box(x, to[1] + 0.42, to[2], 0.035, 0.88, 0.035, tint)
}

export function parkerEight(k: Kit, site: Feature) {
  apron(k, site.points[3], site.points[0])
  onFront(k, site, 3, (w, base, grade) => {
    const back = 9.4,
      top = 6.15,
      crest = 8.55,
      middle = 5.25,
      z = -deep,
      ground = Math.max(grade(1, 0.1), grade(w - 1, 0.1)) + 0.03,
      foot = 0.66
    const upper = [1.35, 6.45].map((x) => opening(x, 1.0, 4.03, 5.72, 0.1)),
      lower = [1.35, 6.45].map((x) => opening(x, 1.04, 1.42, 3.12, 0.1)),
      entry = opening(3.65, 1.12, foot, 3.42, 0.24),
      blind = opening(3.65, 0.98, 4.03, 5.72, 0.07)
    brick(
      k,
      [0, z],
      [w, z],
      base,
      top,
      gault,
      [...upper, ...lower, entry, blind],
      (o) => {
        if (o.sill === foot) {
          archedDoor(k, o, gault, 'enamel:#1e1f22', { ribs: 8, wide: 0.44 })
          return archRing(k, o.x, o.head - o.w / 2, o.w / 2, o.w / 2, 0.24, 0.005, arches)
        }
        if (o.depth === 0.07) {
          panel(k, o.x, (o.sill + o.head) / 2, -0.07, o.w, o.head - o.sill, gault, 0.86, 0.78)
          reveal(k, o, gault, false)
          return k.box(o.x, o.sill - 0.055, 0.03, o.w + 0.2, 0.12, 0.16, paint)
        }
        light(k, { ...pairs, sill: paint }, arches)(o)
        for (const s of both)
          k.box(o.x + s * (o.w / 2 - 0.005), (o.sill + o.head) / 2, -0.04, 0.012, o.head - o.sill, 0.1, paint)
      },
      gault
    )
    // Gabled slate roof, a little above both neighbours.
    slates(k, 0, w, [z + 0.24, top + 0.02], [-middle, crest])
    slates(k, 0, w, [-back - 0.2, top + 0.02], [-middle, crest])
    k.box(w / 2, crest + 0.02, -middle, w, 0.09, 0.22, 'slate:#6f7072')
    const line = (d: number): [number, number] => [
      d,
      d < middle
        ? top + ((d - deep) / (middle - deep)) * (crest - top)
        : top + ((back - d) / (back - middle)) * (crest - top),
    ]
    const west = [back, middle, deep].map((d): [number, number] => [back - d, line(d)[1]]),
      east = [deep, middle, back].map((d): [number, number] => [d - deep, line(d)[1]])
    gable(k, [0, -back], [0, z], base, west, gault, 'slate:#77787b')
    gable(k, [w, z], [w, -back], base, east, gault, 'slate:#77787b')
    eaves(k, [0, z], [w, z], top)
    const yard = grade(2.4, -back - 0.4) + 0.12
    brick(
      k,
      [w, -back],
      [0, -back],
      base,
      top,
      gault,
      [
        ...[1.7, 6.6].flatMap((x) => [opening(x, 1, 1.2, 2.9, 0.12), opening(x, 0.95, 4, 5.6, 0.12)]),
        opening(4.3, 0.95, yard, 2.5, 0.14),
      ],
      (o) => (o.sill === yard ? door(k, o, 'enamel:#39423f') : light(k, { ...sixes, sill }, arches)(o))
    )
    k.box(w / 2, top, -back - 0.18, w, 0.1, 0.11, pipe)
    stack(k, [0.75, -4.7], [0.68, 2.3], 6.6, 9.65, gault, [red, '#a86a4a', '#a86a4a', red, red], 0.62)
    // Area behind the railings: steps to the door, cellar lights under the sashes.
    floor(k, [-0.1, w, -deep, -0.02], ground)
    flight(k, 3.65, 1.25, z + 0.06, foot, ground, 0.24)
    handrail(k, 4.3, [0, foot, z + 0.1], [0, ground, -0.3], paint)
    for (const x of [1.35, 6.45]) cellar(k, x, z, ground)
    k.at(0.03, 0, -deep / 2, Math.PI / 2, () => {
      const run = deep - rail
      k.box(-rail / 2, (base + ground + 0.2) / 2, 0, run, ground + 0.2 - base, 0.2, coping)
    })
    railings(k, [0.03, -deep + 0.08], [0.03, -rail], ground + 0.2, 1.08)
    frontage(k, 0.03, w, base, ground, [3.65])
    downpipe(k, 0.12, z, ground, top)
    downpipe(k, w - 0.08, z, ground, top)
  })
  return true
}

type Terrace = {
  tint: string
  door: string
  crest: number
  sill: string
  shutters?: true
  bay?: 'square' | 'canted'
  /** Door axis, then the upper sashes and the wide sash or bay below, from the left. */
  entry: number
  upper: [number, number]
  lower: number
  glazing: typeof sixes
  frame?: string
  drop?: number
}
const terrace: Terrace[] = [
  // The white front with black shutters and a red door.
  {
    tint: white,
    door: 'enamel:#8f2229',
    crest: 8.2,
    sill: '#2b2b2a',
    shutters: true,
    entry: 0.9,
    upper: [0.9, 4.1],
    lower: 4.1,
    glazing: ones,
    frame: '#8f2028',
  },
  {
    tint: gault,
    door: 'enamel:#9fb9cb',
    crest: 8.75,
    sill: paint,
    entry: 1.0,
    upper: [1.05, 4.2],
    lower: 4.2,
    glazing: sixes,
  },
  {
    tint: gault,
    door: 'enamel:#2c3b36',
    crest: 8.75,
    sill: paint,
    entry: 1.0,
    upper: [1.05, 4.2],
    lower: 4.2,
    glazing: sixes,
  },
  {
    tint: gault,
    door: 'enamel:#23272d',
    crest: 8.25,
    sill: paint,
    bay: 'square',
    entry: 1.0,
    upper: [1.1, 4.35],
    lower: 4.3,
    glazing: sixes,
  },
  {
    tint: yellow,
    door: 'enamel:#1e5c37',
    crest: 7.95,
    sill: paint,
    bay: 'canted',
    entry: 5.95,
    upper: [1.7, 5.15],
    lower: 2.55,
    glazing: sixes,
    drop: 0.12,
  },
]

/** Late Victorian timber bay of No 12, with four lights, a transom and a slate roof. */
function squareBay(k: Kit, x: number, z: number, low: number, ground: number) {
  const w = 2.4,
    out = 0.62,
    top = 3.05,
    seat = low
  k.at(x, 0, z, 0, () => {
    for (const [cx, cz, s, d] of [
      [0, out - 0.06, w, 0.12],
      [-w / 2 + 0.06, out / 2, 0.12, out],
      [w / 2 - 0.06, out / 2, 0.12, out],
    ])
      k.box(cx, (ground - 0.1 + seat) / 2, cz, s, seat - ground + 0.1, d, gault)
    const face = (a: Vec2, b: Vec2, lights: number, over: number) =>
      wall(k, a, b, (s) => {
        const h = top - seat,
          mid = seat + h * 0.68
        panel(k, 0, (seat + top) / 2, 0, s, h, 'glass:#3f4a4e', 1, 0.75)
        // Frosted lower panes, as in 2009.
        panel(k, 0, (seat + seat + 0.95) / 2 + 0.04, 0.008, s - 0.1, 0.87, 'glass:#8d9a9b')
        for (const y of [seat + 0.05, top - 0.05]) k.box(0, y, 0.02, s + 0.04, 0.1, 0.12, paint)
        k.box(0, mid, 0.025, s + 0.03, 0.09, 0.13, paint)
        for (let i = 0; i <= lights; i++)
          k.box(
            (i / lights - 0.5) * s,
            (seat + mid) / 2,
            0.02,
            i % lights ? 0.08 : 0.13,
            mid - seat,
            0.12,
            paint
          )
        for (let i = 0; i <= over; i++)
          k.box((i / over - 0.5) * s, (mid + top) / 2, 0.02, i % over ? 0.09 : 0.13, top - mid, 0.12, paint)
        k.box(0, seat - 0.04, 0.05, s + 0.12, 0.09, 0.2, paint)
        k.box(0, top + 0.05, 0.06, s + 0.1, 0.12, 0.2, paint)
      })
    face([-w / 2, out], [w / 2, out], 4, 2)
    face([-w / 2, 0], [-w / 2, out], 1, 1)
    face([w / 2, out], [w / 2, 0], 1, 1)
    const o = 0.2,
      y = top + 0.13
    const e: Point[] = [
        [-w / 2 - o, y, 0],
        [-w / 2 - o, y, out + o],
        [w / 2 + o, y, out + o],
        [w / 2 + o, y, 0],
      ],
      p: Point = [-w / 2 + 0.38, y + 0.62, 0],
      q: Point = [w / 2 - 0.38, y + 0.62, 0]
    slates2(k, e[1], e[2], q, p)
    fan(k, p, [e[0], e[1]])
    fan(k, q, [e[2], e[3]])
    k.box(0, y + 0.64, 0.03, w - 0.7, 0.08, 0.1, leadwork)
    k.box(0, y - 0.02, out + o + 0.02, w + 0.5, 0.07, 0.09, ivory)
  })
}

/** White canted bay of No 13 under a lead flat, with cellar lights in its foot. */
function cantedBay(k: Kit, x: number, z: number, ground: number) {
  const pts: Vec2[] = [
    [-1.2, 0],
    [-0.68, 0.6],
    [0.68, 0.6],
    [1.2, 0],
  ]
  const low = 1.32,
    head = 3.2,
    top = 3.52
  k.at(x, 0, z, 0, () => {
    pts.slice(1).forEach((b, i) =>
      wall(k, pts[i], b, (s) => {
        const o = opening(0, s - 0.3, low, head, 0.09)
        masonry(k, s, low - 0.1, top, paint, [o], paint)
        houseSash(k, o, { ...ones, sill: paint })
        // Frosted lower sash in each light.
        panel(k, 0, low + 0.5, -0.06, s - 0.46, 0.8, 'glass:#93a0a1')
        masonry(k, s, ground - 0.15, low - 0.1, yellow)
        k.box(0, 0.78, 0.015, s + 0.02, 0.2, 0.04, paint)
        if (i === 1)
          for (const u of both) {
            panel(k, u * 0.33, 0.44, 0.014, 0.5, 0.4, 'glass:#20262a')
            k.box(u * 0.33, 0.66, 0.02, 0.6, 0.05, 0.05, paint)
          }
        k.box(0, low - 0.14, 0.05, s + 0.08, 0.09, 0.18, paint)
        k.box(0, top - 0.02, 0.07, s + 0.14, 0.12, 0.2, paint)
        k.box(0, top + 0.05, 0.09, s + 0.18, 0.05, 0.26, leadwork)
      })
    )
    const y = top + 0.07
    for (let i = 1; i < 3; i++)
      k.tri([pts[0][0], y, 0], [pts[i][0], y, pts[i][1]], [pts[i + 1][0], y, pts[i + 1][1]], leadwork)
  })
}

function terraceFront(k: Kit, house: Terrace, l: number, wide: number, base: number, ground: number) {
  const z = -deep,
    top = 6.2 - (house.drop ?? 0),
    foot = 0.62,
    { tint } = house,
    warm = tint === gault ? arches : tint === yellow ? 'stock:#efe0b6' : undefined
  const entry = opening(house.entry, 0.98, foot, 2.98, 0.2),
    upper = house.upper.map((x) => opening(x, 1.0, 4.02, 5.72, 0.1)),
    lower = house.bay ? [] : [opening(house.lower, 1.12, 1.38, 3.12, 0.1)]
  brick(k, [l, z], [l + wide, z], base, top, tint, [entry, ...upper, ...lower], (o) => {
    if (o.sill === foot)
      return door(k, o, house.door, {
        light: 0.38,
        bars: house.bay === 'canted' ? 3 : 1,
        frame: house.frame ?? paint,
      })
    light(k, { ...house.glazing, sill: house.sill }, warm)(o)
    // Louvred shutters flank the two eastern sashes of No 9.
    if (house.shutters && o.x > -wide / 2 + 2)
      for (const s of both) {
        const u = o.x + s * (o.w / 2 + 0.32),
          h = o.head - o.sill + 0.12,
          y = (o.sill + o.head) / 2
        k.box(u, y, 0.03, 0.5, h, 0.045, '#1b1c1d')
        for (let i = 0; i < 11; i++)
          k.box(u, y + ((i - 5) / 11) * (h - 0.1), 0.058, 0.38, 0.05, 0.02, '#33353a', 0.5)
      }
  })
  const x = l + house.lower
  if (house.bay === 'square') squareBay(k, x, z, 1.05, ground)
  else if (house.bay === 'canted') cantedBay(k, x, z, ground)
  else cellar(k, x, z, ground)
  const painted = house.bay ? ivory : pipe
  eaves(k, [l, z], [l + wide, z], top, painted, '#d8d2c4')
  flight(k, l + house.entry, 1.2, z + 0.06, foot, ground, 0.24)
  const side = house.entry > wide / 2 ? -0.62 : 0.62
  handrail(
    k,
    l + house.entry + side,
    [0, foot, z + 0.1],
    [0, ground, -0.3],
    house.bay === 'canted' ? paint : iron
  )
  return top
}

export function parkerNine(k: Kit, site: Feature) {
  apron(k, site.points[19], site.points[0])
  apron(k, site.points[0], site.points[1], raised)
  cornerApron(k, site.points[19], site.points[0], site.points[1])
  onFront(k, site, 19, (w, base, grade) => {
    const n = terrace.length,
      wide = w / n,
      crown = 4.9
    const ground = Math.max(...[0.5, 0.25 * w, w / 2, 0.75 * w, w - 0.5].map((x) => grade(x, 0.1))) + 0.03
    floor(k, [0, w, -deep, -0.02], ground)
    terrace.forEach((house, i) => {
      const l = i * wide,
        r = l + wide,
        top = terraceFront(k, house, l, wide, base, ground),
        rear = i < 3 ? 8.6 : 7.5,
        end = i === n - 1,
        far = 6.25
      // The pitches step a little at each party wall, as the survey shows.
      const tip = r - 3.2
      const near: Vec2 = [-deep + 0.24, top + 0.04]
      // The flank to Clarendon Street runs in towards the yard.
      const east = end ? r - 0.41 : r
      if (end) {
        const a: Point = [l, house.crest, -crown],
          b: Point = [tip, house.crest, -crown],
          e = r + 0.2
        slates2(k, [l, near[1], near[0]], [e, near[1], near[0]], b, a)
        slates2(k, [l, far, -rear - 0.18], [e - 0.35, near[1], -rear - 0.18], b, a)
        fan(k, b, [
          [e, near[1], near[0]],
          [e - 0.35, near[1], -rear - 0.18],
        ])
        k.box((l + tip) / 2, house.crest + 0.02, -crown, tip - l, 0.09, 0.22, 'slate:#6f7072')
      } else {
        slates(k, l, r, near, [-crown, house.crest])
        slates(k, l, r, [-rear - 0.18, far], [-crown, house.crest])
        k.box((l + r) / 2, house.crest + 0.02, -crown, wide, 0.09, 0.22, 'slate:#6f7072')
      }
      const sky: [number, number][] = [
        [0, top],
        [crown - deep, house.crest],
        [rear - deep, far],
      ]
      if (!end) gable(k, [r, -deep], [r, -rear], 5.6, sky, gault)
      // The rear wall steps forward beside the fourth house.
      if (i === 2)
        gable(
          k,
          [r, -7.5],
          [r, -rear],
          base,
          [
            [0, 5.6],
            [rear - 7.5, 5.6],
          ],
          gault
        )
      gable(
        k,
        [l, -rear],
        [l, -deep],
        i ? 5.6 : base,
        sky.map(([d, y]): [number, number] => [rear - deep - d, y]).reverse(),
        gault
      )
      const upper = [1.2, wide - 1.6].map((x) => opening(x, 0.95, 4, 5.6, 0.12)),
        lower = [opening(wide - 1.6, 1, 1.1, 2.8, 0.12), opening(1.2, 1, 1.1, 2.8, 0.12)]
      brick(
        k,
        [east, -rear],
        [l, -rear],
        base,
        far,
        gault,
        [...upper, ...lower],
        light(k, { ...sixes, sill }, arches)
      )
      k.box((l + east) / 2, far, -rear - 0.17, east - l, 0.1, 0.11, pipe)
      if (i)
        stack(
          k,
          [l, -crown + 0.35],
          [i === 4 ? 0.8 : 0.62, 2.1],
          7.2,
          house.crest + (i === 4 ? 1.35 : 1.0),
          gault,
          i === 4 ? [red, red, '#8c4636', red, red, '#8c4636', red] : [red, buff, red, buff, red],
          i === 4 ? 0.75 : 0.6
        )
    })
    // A second, square shaft stands against the street side of the stack at No 13.
    stack(k, [4 * wide + 0.12, -3.05], [0.72, 0.62], 6.9, 9.35, gault, [red, '#8c4636'], 0.7)
    // Rear wings and low sculleries on the mapped outline.
    const yard = (x: number, z: number) => grade(x, z) + 0.12
    const wings: [number[], [number, number | undefined, number]][] = [
      [
        [-0.5, 4.45, -8.6, -15.9],
        [5.0, 5.9, 5.0],
      ],
      [
        [4.45, 6.8, -8.6, -11.3],
        [2.9, undefined, 2.7],
      ],
      [
        [6.8, 11.45, -8.6, -14.45],
        [5.2, 6.4, 5.2],
      ],
      [
        [11.45, 13.6, -8.6, -11.8],
        [2.9, undefined, 2.7],
      ],
      [
        [13.6, 17.95, -8.6, -13.8],
        [5.3, 6.5, 5.3],
      ],
      [
        [20.95, 23.05, -7.5, -15.65],
        [4.9, 5.5, 4.9],
      ],
    ]
    for (const [box, roof] of wings) {
      const [l, r, near, far] = box,
        long = near - far,
        tall = roof[1] !== undefined,
        x = (r - l) / 2,
        d = yard((l + r) / 2, far - 0.3)
      wing(k, box, base, roof, gault, {
        right: tall ? [opening(long - 1.6, 0.9, 1, 2.4, 0.12), opening(long / 2, 0.9, 3.1, 4.4, 0.12)] : [],
        rear: tall
          ? [opening(x, 0.95, 3.1, 4.4, 0.12), opening(x, 0.95, 0.95, 2.4, 0.12)]
          : [opening(x, 0.85, d, 2.2, 0.12)],
      })
    }
    // Blind yellow flank to Clarendon Street, running back to a narrow stair wing.
    const [a, b, c]: Vec2[] = [
      [w - 0.03, -deep],
      [w - 0.61, -11.82],
      [30.85, -11.8],
    ]
    const flank = 6.08
    wall(k, a, b, (s) => {
      masonry(k, s, base, flank, yellow)
      k.box(0, flank + 0.03, 0.14, s + 0.1, 0.1, 0.12, pipe)
      // Road name read from the photograph of February 2008.
      k.sign(-s / 2 + 1.75, 4.15, 0.03, 1.5, 0.19, 'CLARENDON STREET', '#eeece4', '#232425', 0, {
        height: 0.56,
        border: true,
        pixelsPerMetre: 420,
      })
      k.box(-s / 2 + 0.1, flank / 2 + 0.1, 0.08, 0.1, flank - 0.2, 0.1, pipe)
    })
    brick(k, b, c, base, flank, gault, [opening(0.95, 0.8, 3.4, 4.8, 0.12)], light(k, { ...pairs, sill }))
    gable(
      k,
      b,
      c,
      flank,
      [
        [0, flank],
        [length2(b, c), 6.9],
      ],
      gault
    )
    brick(
      k,
      c,
      [30.85, -7.5],
      base,
      6.9,
      gault,
      [opening(1.2, 0.9, 1.1, 2.6, 0.12)],
      light(k, { ...pairs, sill })
    )
    slates2(
      k,
      [b[0] + 0.18, flank + 0.05, b[1] - 0.12],
      [w - 0.2, flank + 0.05, -7.3],
      [30.8, 6.95, -7.3],
      [30.8, 6.95, b[1] - 0.12]
    )
    // Railings along the mapped line, then a brick pier and wall at the corner.
    frontage(
      k,
      0,
      w - 0.42,
      base,
      ground,
      terrace.map((h, i) => i * wide + h.entry)
    )
    k.box(w - 0.24, (base + 1.55) / 2, -0.24, 0.42, 1.55 - base, 0.42, yellow)
    k.box(w - 0.24, 1.59, -0.24, 0.54, 0.1, 0.54, 'stone:#c9c2b2')
    k.box(w - 0.18, (base + 1.4) / 2, -0.75, 0.23, 1.4 - base, 0.8, yellow)
    k.box(w - 0.18, 1.43, -0.75, 0.3, 0.07, 0.8, coping)
    downpipe(k, 4 * wide - 0.12, -deep, ground, 6.1, ivory)
    downpipe(k, 4 * wide + 0.75, -deep, ground, 6)
    downpipe(k, wide - 0.1, -deep, ground, 6.1)
    downpipe(k, 2.98 * wide, -deep, ground, 6.1)
  })
  return true
}
const length2 = ([a, b]: Vec2, [c, d]: Vec2) => Math.hypot(c - a, d - b)
