import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import {
  cutWall,
  front,
  hole,
  lining,
  louvre,
  pane,
  quad,
  type Hole,
  type Point,
} from '../regional/sidgwickFronts'
import {
  bar,
  brickWall,
  finish,
  footOf,
  glassDoors,
  guardRail,
  inHall,
  lettering,
  levels,
  lowBand,
  sheet,
  slats,
  slot,
  upstand,
} from '../regional/sidgwickHalls'
import { cabinet, foyer, gritBin, guards, mitchellCorners } from '../regional/sidgwickHallsPlan'
import { hallGrounds } from '../regional/sidgwickCarPark'
import type { BuildingDetail } from './types'

// Lady Mitchell Hall, Casson, Conder and Partners, about 1964, listed Grade II.
// Openings, bands and the roof were measured on four photographs by fitting the
// cameras to the mapped outline, and on the 1 m height survey of 2022. The two
// long sides are the same, as the views from north-east and north-west show.
// 15 September 2018, from the north-east, with the glass foyer:
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_University_Lady_Mitchell_Hall.jpg
// 4 September 2024, from the north-west, and the foyer doors:
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/lady-mitchell-hall
// 17 June 2000, from the south-east:
// https://cambridge2000.com/cambridge2000/html/0006/P6171348.html
// 14 April 2008, across the car park:
// https://www.geograph.org.uk/photo/783137
// https://britishlistedbuildings.co.uk/101331923-lady-mitchell-hall-cambridge-university-cambridge-newnham-ward
type Corners = (typeof mitchellCorners)['east']
const { east, west } = mitchellCorners,
  mid = (east.e[0] + west.e[0]) / 2
/** Roof heights: chamfer ends, ridges at the north and south ends, and the flat between. */
const roof = { tip: 7.85, apex: 8.25, ridge: 8.2, south: 7.4, southTip: 7.2, flat: 8.12, gutter: 6.65 }
/** Half the distance between the two ridges, and half the width of the raised box. */
const ridge = 4.05,
  shoulder = 1.2
const box = { half: 2.5, south: 79, bend: 75, north: 71.2, top: 10.3 }
const pane74 = 0.74

const at = ([u, v]: Vec2, y: number): Point => [u, y, v]

/** One long side with its chamfers. `flip` mirrors it for the west. */
function side(k: Kit, c: Corners, flip: boolean) {
  const run = (
    a: Vec2,
    b: Vec2,
    paint: (w: number, x: (s: number, wide?: number) => number, foot: number) => void
  ) =>
    front(k, flip ? b : a, flip ? a : b, (w) =>
      paint(w, (s, wide = 0) => (flip ? w - s - wide : s), footOf(k, a, b, terrainHeight))
    )
  // Every distance runs from the south end of its wall, on both sides of the hall.
  run(c.s, c.se, (w, x, foot) => {
    brickWall(k, w, foot, [])
    lowBand(k, ...span(x, w - 0.42, w + 0.03))
    upstand(k, w, levels.eaves, flip ? [levels.top, roof.southTip] : [roof.southTip, levels.top])
    if (!flip) k.box(w - 0.55, 1.02, 0.02, 0.42, 0.34, 0.03, 'enamel:#e3e4df')
    flood(k, x(w * 0.62), 3.95)
    if (!flip) for (let i = 0; i < 7; i++) wheelHook(k, x(0.35 + i * 0.68), foot)
  })
  run(c.se, c.e, (w, x, foot) => {
    const first = 1.05,
      n = Math.round((w - first) / pane74),
      ribbon = hole(x(first, w - first), levels.lowTop, w - first, levels.band - levels.lowTop)
    const strip = hole(x(w - 1, 1), 0.93, 1, levels.low - 0.93)
    // Black doors to the car park. Nothing shows the west side at this end.
    const doors = hole(x(1.05, 2.66), foot, 2.66, levels.low - foot)
    brickWall(k, w, foot, flip ? [ribbon, strip] : [ribbon, strip, doors])
    lowBand(k, -0.03, w + 0.03)
    window(k, ribbon, n, flip, (i) => (i < 1 ? 0.5 : i % 6 === 5 ? 0.62 : i % 6 === 0 ? 0.38 : 0))
    slot(k, strip)
    if (!flip) {
      pane(k, doors.x, doors.y, -0.22, doors.w, doors.h, finish.void)
      lining(k, doors, 0.22, [finish.brick, finish.brick, finish.concrete, finish.rough])
      for (const s of [0.05, 1.3, 1.36, 2.61])
        k.box(doors.x + s, doors.y + doors.h / 2, -0.17, 0.07, doors.h, 0.07, finish.black)
      for (const s of [0.68, 1.98]) {
        k.box(doors.x + s, doors.y + doors.h / 2, -0.2, 1.14, doors.h - 0.06, 0.04, 'enamel:#15181b')
        k.box(doors.x + s + (s < 1 ? 0.5 : -0.5), foot + 1.2, -0.15, 0.03, 0.3, 0.04, finish.stainless)
      }
      k.box(doors.x + 1.33, foot + 0.24, 0.1, 2.75, 0.12, 0.34, finish.rough)
      for (let i = 0; i < 12; i++) wheelHook(k, 5.9 + i * 0.7, foot)
    }
    upstand(k, w, levels.eaves, [levels.top, levels.top])
  })
  run(c.e, c.ne, (w, x, foot) => {
    const wide = 5 * pane74,
      ribbon = hole(x(0, wide), levels.lowTop, wide, levels.band - levels.lowTop),
      strip = hole(x(0, 3.75), 0.93, 3.75, levels.low - 0.93)
    brickWall(k, w, foot, [ribbon, strip])
    lowBand(k, -0.03, w + 0.03)
    window(k, ribbon, 5, flip, (i) => [0.34, 0.8, 0.86, 0.72, 0.9][i])
    slot(k, strip)
    upstand(k, w, levels.eaves, [levels.top, levels.top])
    flood(k, x(w * 0.69), 4.8)
    if (!flip) for (let i = 0; i < 4; i++) wheelHook(k, 0.4 + i * 0.7, foot)
    dormer(k, x(0.02, 4.1), 4.1)
  })
  run(c.ne, c.n, (w, x, foot) => {
    const tall = hole(x(0.47, 0.65), levels.lowTop, 0.65, levels.band - levels.lowTop - 0.05),
      door = hole(x(0.49, 0.65), Math.max(foot, 0), 0.65, levels.low)
    brickWall(k, w, foot, [tall, door])
    lowBand(k, ...span(x, -0.03, 1.61))
    slot(k, tall, { rails: [1.46], glass: 'glass:#3d5550' })
    slats(k, door.x + 0.04, door.y + 0.03, -0.1, door.w - 0.08, door.h - 0.05)
    for (const s of [0.02, 0.63])
      k.box(door.x + s, door.y + door.h / 2, -0.06, 0.05, door.h, 0.12, finish.black)
    upstand(k, w, levels.eaves, flip ? [roof.tip, levels.top] : [levels.top, roof.tip])
    if (!flip) {
      const { along, wide, deep, high } = cabinet
      k.box(along, high / 2 - 0.1, deep / 2 + 0.05, wide, high + 0.1, deep, 'enamel:#3b2f25')
      k.box(along, high - 0.02, deep / 2 + 0.07, wide + 0.06, 0.07, deep + 0.06, 'enamel:#4a3b2e')
      k.box(along, high - 0.32, deep + 0.058, wide - 0.14, 0.03, 0.02, 'enamel:#2a211a')
    } else {
      // Black grit bin with two pale bands, September 2024.
      const { along, wide, deep, high } = gritBin,
        c = x(along),
        z = deep / 2 + 0.06
      k.box(c, 0.26, z, wide, 0.5, deep, 'enamel:#24282b')
      k.box(c, 0.6, z, wide - 0.06, 0.2, deep - 0.08, 'enamel:#24282b')
      k.box(c, high - 0.03, z, wide - 0.22, 0.05, deep - 0.24, 'enamel:#2d3235')
      for (const y of [0.09, 0.5]) k.box(c, y, z, wide + 0.02, 0.022, deep + 0.02, 'enamel:#b9bcb6')
    }
  })
}
/** Left and right end of a stretch measured from the south end of a wall. */
const span = (x: (s: number, wide?: number) => number, from: number, to: number): [number, number] => [
  x(from, to - from),
  x(from, to - from) + to - from,
]

/** The long window: dark fins in front of green glass and drawn curtains. */
function window(k: Kit, o: Hole, n: number, flip: boolean, drawn: (i: number) => number) {
  const deep = 0.22,
    step = o.w / n
  k.box(o.x + o.w / 2, o.y - 0.02, -0.03, o.w, 0.06, 0.2, finish.dark)
  k.box(o.x + o.w / 2, o.y + o.h - 0.03, -0.1, o.w, 0.08, 0.14, finish.dark)
  for (let i = 0; i <= n; i++) {
    const s = Math.min(o.w - 0.03, Math.max(0.03, i * step))
    k.box(o.x + s, o.y + o.h / 2, -0.03, 0.05, o.h, 0.3, finish.dark)
  }
  for (let i = 0; i < n; i++) {
    const x = o.x + (flip ? n - 1 - i : i) * step
    pane(k, x, o.y, -deep, step, o.h, i % 5 === 2 ? 'glass:#2b4f45' : finish.glass)
    // The head of each pane has a narrow light over a thin bar.
    k.box(x + step / 2, o.y + o.h - 0.36, 0.015 - deep, step, 0.035, 0.03, finish.dark)
    const share = drawn(i)
    if (!share) continue
    const folds = Math.max(2, Math.round((share * step) / 0.12)),
      wide = (share * step) / folds,
      start = x + (i % 2 ? step - share * step - 0.03 : 0.03)
    for (let j = 0; j < folds; j++)
      k.box(
        start + (j + 0.5) * wide,
        o.y + o.h / 2 - 0.02,
        -deep + (j % 2 ? 0.012 : 0.02),
        wide,
        o.h - 0.1,
        0.02,
        finish.curtain[(i + j) % 3]
      )
  }
}

/** Box dormer over the long window. Its flat top runs back into the ridge. */
function dormer(k: Kit, l: number, w: number) {
  const foot = 5.9,
    head = 7.85,
    back = 7.1,
    rise = 0.16,
    z = 0.09
  const o = hole(l + 0.32, 6.2, w - 0.64, 0.92)
  cutWall(k, l + w, foot, head, [o], finish.roof, z, l)
  slot(k, { ...o }, { depth: 0.08, tints: [finish.flash, finish.flash, finish.flash, finish.flash] })
  for (let i = 1; i < 9; i++) k.box(o.x + (o.w * i) / 9, o.y + o.h / 2, 0.01, 0.045, o.h, 0.14, finish.dark)
  for (let i = 0; i < 9; i += 2)
    k.box(
      o.x + (o.w * (i + 0.5)) / 9,
      o.y + o.h / 2,
      -0.062,
      o.w / 9 - 0.06,
      o.h - 0.08,
      0.02,
      finish.curtain[i % 3]
    )
  // Folded seams above the window and plain panels under it.
  for (let i = 0; i <= 8; i++) {
    const x = l + 0.03 + ((w - 0.06) * i) / 8
    k.box(x, (o.y + o.h + head) / 2 + 0.03, z + 0.014, 0.03, head - o.y - o.h - 0.06, 0.05, finish.seam)
    if (i % 2 === 0) k.box(x, (foot + o.y) / 2, z + 0.004, 0.012, o.y - foot, 0.012, finish.seam)
  }
  k.box(l + w / 2, foot + 0.01, z - 0.06, w + 0.02, 0.05, 0.2, finish.flash)
  for (const y of [o.y - 0.03, o.y + o.h + 0.03]) k.box(l + w / 2, y, z + 0.012, w, 0.05, 0.04, finish.flash)
  const top: Point[] = [
    [l - 0.04, head, z + 0.05],
    [l + w + 0.04, head, z + 0.05],
    [l + w + 0.04, head + rise, -back],
    [l - 0.04, head + rise, -back],
  ]
  sheet(k, top, [0, 1])
  for (const s of [0, 1]) {
    const x = l + s * w
    // Cheeks stand on the slope of the main roof.
    const cheek: Point[] = [
      [x, foot, z],
      [x, head, z],
      [x, head + rise, -back],
      [x, levels.top - 0.1, 0],
    ]
    const [a, b, c, d] = cheek
    if (s)
      quad(k, a, d, c, b, finish.roof, [
        [-z, foot],
        [0, d[1]],
        [back, c[1]],
        [-z, head],
      ])
    else
      quad(k, d, a, b, c, finish.roof, [
        [0, d[1]],
        [-z, foot],
        [-z, head],
        [back, c[1]],
      ])
    for (let v = 0.5; v < back - 0.8; v += 0.6) {
      const low = levels.top + (v / 7.3) * (roof.flat - levels.top) - 0.05,
        high = head + (rise * v) / back
      if (high > low + 0.06)
        k.box(x + (s ? 0.014 : -0.014), (low + high) / 2, -v, 0.045, high - low, 0.03, finish.seam)
    }
    bar(k, b, c, 0.09, 0.06, finish.flash)
    k.box(x, (foot + head) / 2, z + 0.01, 0.07, head - foot, 0.05, finish.flash)
  }
}

/** Short steel hooks for cycle wheels along the foot of the car park walls. */
function wheelHook(k: Kit, x: number, foot: number) {
  if (k.scope === 'building') return
  k.box(x, foot + 0.55, 0.09, 0.03, 0.42, 0.17, 'metal:#4b4f50')
}
function flood(k: Kit, x: number, y: number) {
  k.box(x, y, 0.07, 0.2, 0.16, 0.14, 'metal:#6b675c')
  k.box(x, y - 0.02, 0.15, 0.16, 0.11, 0.02, 'glass:#c9cbbf')
}

/**
 * End walls between the chamfers. A pier of metal and concrete hangs at both
 * corners over a tall window. The south end is an estimate after the north end:
 * only the corner of its east pier shows on the photograph of 2000.
 */
function endWall(k: Kit, a: Vec2, b: Vec2, north: boolean) {
  front(k, a, b, (w) => {
    const foot = north ? -0.1 : footOf(k, a, b, terrainHeight),
      back = -0.55,
      drop = 5.05
    const tall = [0.22, w - 0.22 - 0.62].map((x) => hole(x, 3.05, 0.62, drop - 3.05))
    const low = hole(w / 2 - 1.7, 4.78, 3.4, 0.36)
    k.at(0, 0, back, 0, () => {
      brickWall(k, w, foot, north ? [...tall, low] : [])
      if (north) {
        for (const o of tall) slot(k, o, { rails: [0.85] })
        slot(k, low)
      }
      const head = north ? roof.gutter : roof.south - 0.12
      upstand(k, w, levels.eaves, [head, head])
    })
    // Brick returns under the piers.
    const flank = (x: number, inwards: 1 | -1, low: number, high: number, tint: string) => {
      const [p, q] = inwards > 0 ? [0, back] : [back, 0]
      quad(k, [x, low, p], [x, low, q], [x, high, q], [x, high, p], tint, [
        [-p, low],
        [-q, low],
        [-q, high],
        [-p, high],
      ])
    }
    flank(0, 1, foot, drop, finish.brick)
    flank(w, -1, foot, drop, finish.brick)
    for (const s of [0, 1]) {
      const l = s ? w - shoulder : 0
      k.at(l, 0, 0, 0, () => {
        const head = north ? roof.tip : roof.southTip,
          apex = head + (north ? 0.4 : 0.24),
          top = north ? 6.55 : levels.eaves + 0.25
        // Rough concrete below, then the folded metal hood with its gable.
        k.box(
          shoulder / 2,
          (drop + top) / 2,
          back / 2 - 0.02,
          shoulder - 0.06,
          top - drop,
          -back + 0.04,
          finish.concrete
        )
        flank(s ? 0 : shoulder, s ? -1 : 1, top - 0.02, head, finish.roof)
        const m = 0.13
        quad(k, [0, top, 0.02], [shoulder, top, 0.02], [shoulder, head, 0.02], [0, head, 0.02], finish.roof)
        k.tri([0, head, 0.02], [shoulder, head, 0.02], [shoulder / 2, apex, 0.02], finish.roof)
        if (north) {
          louvre(k, m, top + 0.08, 0.03, shoulder - 2 * m, 0.98, 0.12, 'metal:#5b6060', finish.void)
          for (const x of [m / 2, shoulder - m / 2])
            k.box(x, (top + head) / 2, 0.05, m, head - top, 0.1, finish.flash)
          k.box(shoulder / 2, top + 0.04, 0.05, shoulder, 0.08, 0.1, finish.flash)
          k.box(shoulder / 2, top + 1.1, 0.05, shoulder, 0.08, 0.08, finish.flash)
          k.box(shoulder / 2, (top + 1.14 + apex) / 2, 0.035, 0.03, apex - top - 1.2, 0.04, finish.seam)
        } else
          for (const x of [0.02, 0.42, 0.8, shoulder - 0.02])
            k.box(x, (top + head) / 2, 0.03, 0.03, head - top, 0.05, finish.seam)
        for (const [p, q] of [
          [
            [-0.03, head, 0.03],
            [shoulder / 2, apex, 0.03],
          ],
          [
            [shoulder / 2, apex, 0.03],
            [shoulder + 0.03, head, 0.03],
          ],
        ] as [Point, Point][])
          bar(k, p, q, 0.12, 0.05, finish.flash)
      })
    }
  })
}

/** Folded roof of one half: chamfers, long slope, ridge and the hood towards the middle. */
function slopes(k: Kit, c: Corners, s: 1 | -1) {
  const u = (d: number) => mid + s * d
  const n = c.n[0] - s * (shoulder / 2),
    inner = c.n[0] - s * shoulder
  const tip = at([n, c.n[1]], roof.apex),
    neck = at([u(ridge + 0.3), 70.2], roof.ridge + 0.05),
    crown = at([u(ridge), 78.8], roof.ridge),
    end = at([c.s[0] - s * (shoulder / 2), c.s[1]], roof.southTip + 0.24)
  const [ne, e, se] = [c.ne, c.e, c.se].map((p) => at(p, levels.top)),
    nTop = at(c.n, roof.tip),
    sTop = at(c.s, roof.southTip)
  const inward: Vec2 = [-s, 0]
  const chamfer: Vec2 = [-s * 0.6, 0.8]
  sheet(k, [ne, nTop, tip], chamfer)
  sheet(k, [ne, tip, neck], chamfer)
  sheet(k, [ne, neck, crown], inward)
  sheet(k, [ne, crown, e], inward)
  sheet(k, [e, crown, end], inward)
  sheet(k, [e, end, se], inward)
  sheet(k, [se, end, sTop], [-s * 0.56, -0.83])
  // The hood falls to a sharp edge above the flat middle of the roof.
  const flat = at([u(ridge), 71.6], roof.flat),
    lip = at([inner, c.n[1]], roof.tip),
    foot = at([inner, c.n[1] + 0.55], roof.gutter)
  sheet(k, [tip, lip, flat], inward, 0)
  const southIn = c.s[0] - s * shoulder
  sheet(
    k,
    [
      end,
      at([southIn, c.s[1]], roof.southTip),
      at([southIn, c.s[1] - 0.56], roof.southTip),
      at([c.s[0] - s * (shoulder / 2), c.s[1] - 0.56], roof.southTip + 0.24),
    ],
    inward,
    0
  )
  sheet(k, [tip, flat, neck], inward, 0)
  sheet(k, [neck, flat, crown], inward, 0)
  // Upright inner face of the hood.
  const wall: Point[] = [at([inner, c.n[1] + 0.55], roof.tip), foot, flat]
  const uv = wall.map((p): [number, number] => [p[2], p[1]])
  if (s > 0) k.tri(wall[0], wall[1], wall[2], finish.roof, uv)
  else k.tri(wall[0], wall[2], wall[1], finish.roof, [uv[0], uv[2], uv[1]])
  for (let i = 1; i < 6; i++) {
    const t = i / 7,
      v = lip[2] + 0.55 + (flat[2] - lip[2] - 0.55) * t,
      top = lip[1] + ((flat[1] - lip[1]) * (v - lip[2])) / (flat[2] - lip[2]),
      low = foot[1] + (flat[1] - foot[1]) * t,
      x = inner + (flat[0] - inner) * ((v - lip[2]) / (flat[2] - lip[2]))
    k.box(x - s * 0.02, (top + low) / 2, v, 0.05, top - low, 0.03, finish.seam)
  }
  for (const [a, b] of [
    [tip, neck],
    [neck, crown],
    [crown, end],
    [lip, flat],
    [nTop, ne],
  ] as [Point, Point][])
    bar(k, a, b, 0.1, 0.06, finish.flash)
}

function roofs(k: Kit) {
  slopes(k, east, 1)
  slopes(k, west, -1)
  // The flat middle falls to the gutter over the north wall and gently to the south.
  const [l, r] = [mid - ridge, mid + ridge]
  const [nw, ne]: Vec2[] = [
    [west.n[0] + shoulder, west.n[1] + 0.55],
    [east.n[0] - shoulder, east.n[1] + 0.55],
  ]
  const [sw, se]: Vec2[] = [
    [west.s[0] + shoulder / 2, west.s[1] - 0.55],
    [east.s[0] - shoulder / 2, east.s[1] - 0.55],
  ]
  sheet(
    k,
    [at(nw, roof.gutter), at(ne, roof.gutter), at([r, 71.6], roof.flat), at([l, 71.6], roof.flat)],
    [0, 1]
  )
  sheet(
    k,
    [at([l, 71.6], roof.flat), at([r, 71.6], roof.flat), at([r, 78.8], roof.flat), at([l, 78.8], roof.flat)],
    [0, 1]
  )
  sheet(
    k,
    [at([l, 78.8], roof.flat), at([r, 78.8], roof.flat), at(se, roof.south - 0.1), at(sw, roof.south - 0.1)],
    [0, 1]
  )
  // Low sides between the ridges and the middle.
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r,
      end: Vec2 = s < 0 ? sw : se
    sheet(
      k,
      [
        at([x, 78.8], roof.ridge),
        at([x - s * 0.12, 78.8], roof.flat),
        at([end[0] - s * 0.12, end[1]], roof.south - 0.1),
        at(end, roof.southTip + 0.24),
      ],
      [1, 0],
      0
    )
  }
  plant(k)
  cowl(k)
}

/** Six-sided vent with louvres. It is in the view of 2024, not in the survey of 2022. */
function cowl(k: Kit) {
  const [u, v] = [23.2, 70.8],
    skin = 'metal:#8f999f'
  k.at(u, 0, v, 0.3, () => {
    k.cyl(0, 8.55, 0, 0.58, 0.58, 2.1, skin, 6)
    k.cyl(0, 9.85, 0, 0.5, 0.5, 0.6, finish.void, 6)
    for (let i = 0; i < 5; i++) k.cyl(0, 9.64 + i * 0.12, 0, 0.56, 0.63, 0.055, skin, 6)
    k.cyl(0, 10.24, 0, 0.6, 0.63, 0.07, skin, 6)
  })
}

/** Raised box with a louvred south face. Its top falls to the north. */
function plant(k: Kit) {
  const { half, south, bend, north, top } = box,
    [l, r] = [mid - half, mid + half],
    low = roof.flat - 0.05
  front(k, [l, south], [r, south], (w) => {
    quad(k, [0, low, 0], [w, low, 0], [w, top, 0], [0, top, 0], finish.roof)
    louvre(k, 0.16, low + 0.22, 0.02, w - 0.32, top - low - 0.62, 0.11, 'metal:#6a6f70', finish.void)
    for (let i = 0; i <= 8; i++)
      k.box(0.03 + ((w - 0.06) * i) / 8, top - 0.16, 0.02, 0.03, 0.3, 0.05, finish.seam)
    for (const x of [0.08, w - 0.08]) k.box(x, (low + top) / 2, 0.03, 0.16, top - low, 0.07, finish.flash)
    k.box(w / 2, top - 0.36, 0.03, w, 0.07, 0.07, finish.flash)
  })
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r
    const p = (v: number, y: number): Point => [x, y, v]
    const ring = [p(south, low), p(bend, low), p(north, low), p(bend, top), p(south, top)]
    const uv = (q: Point): [number, number] => [-s * q[2], q[1]]
    for (const [a, b, c] of [
      [0, 1, 3],
      [0, 3, 4],
      [1, 2, 3],
    ]) {
      const t = s > 0 ? [ring[a], ring[b], ring[c]] : [ring[a], ring[c], ring[b]]
      k.tri(t[0], t[1], t[2], finish.roof, t.map(uv))
    }
    for (let v = south - 0.45; v > north + 0.4; v -= 0.5) {
      const high = v > bend ? top : low + ((top - low) * (v - north)) / (bend - north)
      k.box(x + s * 0.012, (low + high) / 2, v, 0.05, high - low, 0.03, finish.seam)
    }
    for (const [a, b] of [
      [p(south, top), p(bend, top)],
      [p(bend, top), p(north, low)],
    ])
      bar(k, a, b, 0.1, 0.07, finish.flash)
  }
  sheet(
    k,
    [
      [l, top, south],
      [r, top, south],
      [r, top, bend],
      [l, top, bend],
    ],
    [0, 1],
    0.5
  )
  sheet(
    k,
    [
      [l, top, bend],
      [r, top, bend],
      [r, low, north],
      [l, low, north],
    ],
    [0, 1],
    0.5
  )
}

/** Steel and glass foyer of the later twentieth century, with rooms behind the glass. */
function glassFoyer(k: Kit) {
  const { ne, nw, back, hall } = foyer,
    { steel, black } = finish,
    fascia = 2.8,
    top = 3.18,
    beam = 2.17,
    radiator = 'enamel:#b9bdbb'
  const post = (x: number, h = fascia, z = -0.06) => k.box(x, h / 2 - 0.06, z, 0.1, h + 0.12, 0.12, steel)
  const glass = (l: number, r: number, low: number, high: number) =>
    k.box((l + r) / 2, (low + high) / 2, -0.06, r - l, high - low, 0.012, 'plateGlass:#9fb2b4')
  const cornice = (w: number) => {
    k.box(w / 2, (fascia + top) / 2, -0.08, w + 0.02, top - fascia, 0.2, steel)
    k.box(w / 2, top + 0.03, -0.1, w + 0.1, 0.07, 0.3, black)
    k.box(w / 2, 0.0, -0.06, w, 0.12, 0.14, steel)
  }
  const transom = (l: number, r: number) => k.box((l + r) / 2, beam + 0.13, -0.06, r - l, 0.26, 0.16, steel)
  // North front: four bays, four doors under a beam, and four bays again.
  front(k, ne, nw, (w) => {
    cornice(w)
    const door = 3.56,
      side = (w - door) / 2
    const stops = [0, 1, 2, 3, 4].map((i) => 0.05 + (i * (side - 0.05)) / 4)
    for (const x of [...stops, ...stops.map((s) => w - s)]) post(x)
    for (const [l, r] of [
      [0.1, side - 0.05],
      [w - side + 0.05, w - 0.1],
    ])
      glass(l, r, 0.06, fascia)
    transom(side, w - side)
    glass(side + 0.05, w - side - 0.05, beam + 0.26, fascia)
    glassDoors(k, side + 0.06, -0.06, [0.86, 0.86, 0.86, 0.86], beam, [1, -1, 1, -1])
    lettering(k, w / 2, 2.99, 0.027, 2.36, 0.2, 'LADY MITCHELL HALL')
    // Tubular radiators stand behind the panes beside the doors.
    for (const x of [0.75, 2.1, 3.5, 4.85, w - 4.85, w - 3.5]) {
      for (let i = 0; i < 7; i++)
        k.rod(x - 0.21 + i * 0.07, 0.16, -0.24, x - 0.21 + i * 0.07, 2.6, -0.24, 0.014, radiator, 5)
      for (const y of [0.2, 1.38, 2.56]) k.box(x, y, -0.255, 0.5, 0.04, 0.03, radiator)
    }
  })
  // Both sides have one pair of doors under a glazed strip.
  const flankFront = (a: Vec2, b: Vec2, x: (s: number, wide?: number) => number) =>
    front(k, a, b, (w) => {
      const pane2 = (l: number, r: number, low: number, high: number) =>
        glass(x(l, r - l), x(l, r - l) + r - l, low, high)
      cornice(w)
      for (const s of [0.05, w - 0.05]) post(s)
      for (const s of [2.02, 3.98]) post(x(s), beam)
      transom(0, w)
      glass(0.1, w - 0.1, beam + 0.26, fascia)
      pane2(0.1, 2, 0.06, beam)
      pane2(4, w - 0.1, 0.06, beam)
      glassDoors(k, x(2.1, 1.82), -0.06, [0.91, 0.91], beam, [1, -1])
      lettering(k, x(w * 0.52), 2.99, 0.027, 1.9, 0.17, 'LADY MITCHELL HALL')
    })
  const deep = length([nw[0] - 0.24, back], nw)
  flankFront([ne[0], back], ne, (s) => s)
  flankFront(nw, [nw[0] - 0.24, back], (s, wide = 0) => deep - s - wide)
  // Lower dark lobby on the east and a store with slatted doors on the west.
  front(k, [ne[0] - 0.25, hall + 0.3], [ne[0] - 0.25, back], (w) => {
    k.box(w / 2, 2.5, -0.08, w, 0.34, 0.2, steel)
    for (const x of [0.06, w / 2, w - 0.05]) post(x, 2.4)
    glass(0.1, w - 0.1, 0.06, 2.35)
  })
  front(k, [nw[0] - 0.24, back], [nw[0] - 0.4, hall + 0.75], (w) => {
    k.box(w / 2, 2.52, -0.08, w, 0.3, 0.2, steel)
    quad(k, [0, -0.1, -0.05], [w, -0.1, -0.05], [w, 2.4, -0.05], [0, 2.4, -0.05], finish.void)
    for (let i = 0; i < 3; i++) {
      const s = w / 3
      slats(k, i * s + 0.06, 0.06, -0.03, s - 0.12, 2.28)
      k.box(i * s + 0.03, 1.2, 0, 0.07, 2.4, 0.08, steel)
    }
    k.box(w - 0.03, 1.2, 0, 0.07, 2.4, 0.08, steel)
  })
  const slab = (l: number, r: number, n: number, s: number, y: number, tint: string) =>
    k.box((l + r) / 2, y, (n + s) / 2, r - l, 0.1, s - n, tint)
  slab(nw[0] - 0.24, ne[0], Math.max(ne[1], nw[1]) - 0.1, hall, top, '#5f625f')
  slab(ne[0] - 3, ne[0] - 0.2, back, hall + 0.6, 2.7, '#5a5d5a')
  slab(nw[0] - 0.4, nw[0] + 3, back, hall + 0.9, 2.72, '#5a5d5a')
  room(k)
}

/** What shows behind the glass: slatted ceiling, reception desk and the steps to the hall. */
function room(k: Kit) {
  const { ne, nw, hall } = foyer,
    [l, r] = [nw[0] + 0.15, ne[0] - 0.15],
    n = ne[1] + 0.35,
    s = hall - 0.05
  k.box((l + r) / 2, 0.0, (n + s) / 2, r - l, 0.05, s - n, 'flags:#9d978a')
  k.box((l + r) / 2, 2.86, (n + s) / 2, r - l, 0.04, s - n, 'matte:#2b1d14')
  for (let u = l + 0.12; u < r; u += 0.26) k.box(u, 2.81, (n + s) / 2, 0.13, 0.05, s - n, 'matte:#8a5836')
  for (const u of [l + 2, l + 5.4, r - 5.4, r - 2])
    k.cyl(u, 2.77, n + 1.8, 0.2, 0.17, 0.06, 'enamel:#f3f2ea', 12)
  // Five steps between dark walls lead up to the timber doors of the hall.
  const c = mid,
    door = s - 0.12
  k.at(0, 0, door, Math.PI, () => {
    // Facing north, X runs west.
    pane(k, -r, 0, 0, r - c - 1.9, 2.84, 'stock:#6b5a50')
    pane(k, -c + 1.9, 0, 0, c - 1.9 - l, 2.84, 'stock:#6b5a50')
    pane(k, -c - 1.9, 0.7, 0, 3.8, 2.14, 'matte:#3a2a20')
    for (let i = 0; i < 4; i++) {
      pane(k, -c - 1.74 + i * 0.88, 0.74, 0.02, 0.84, 1.98, 'matte:#a0673a')
      k.box(-c - 1.74 + i * 0.88 + (i % 2 ? 0.2 : 0.64), 1.75, 0.03, 0.1, 0.72, 0.02, finish.void)
    }
    for (let i = 0; i < 5; i++) k.box(-c, 0.07 + i * 0.14, 1.35 - i * 0.3, 3.8, 0.14, 0.34, 'stone:#a39d90')
    for (const u of [-1.96, 1.96]) k.box(-c + u, 0.75, 0.75, 0.07, 1.5, 1.6, 'matte:#6b4a31')
  })
  k.box(r - 2.6, 0.42, n + 3.1, 2.4, 0.76, 0.7, 'matte:#a5703e')
  k.box(r - 2.6, 0.82, n + 3.1, 2.5, 0.05, 0.8, 'matte:#c59a63')
  for (const u of [l + 1.6, l + 3, r - 5.2]) {
    k.box(u, 0.4, n + 2.3, 0.6, 0.12, 0.6, 'matte:#2d5f9e')
    k.box(u, 0.72, n + 2.6, 0.6, 0.5, 0.1, 'matte:#2d5f9e')
    for (const d of [-0.28, 0.28]) k.box(u + d, 0.22, n + 2.35, 0.05, 0.42, 0.55, 'matte:#c59a63')
  }
}

export default {
  id: 'w26987090',
  name: 'Lady Mitchell Hall',
  view: [-556, 338, -569, 349, 3],
  mass(k, site) {
    inHall(k, site, () => {
      side(k, east, false)
      side(k, west, true)
      endWall(k, east.n, west.n, true)
      endWall(k, west.s, east.s, false)
      roofs(k)
      glassFoyer(k)
      if (k.scope !== 'building')
        for (const g of guards) if (g.hall === 'mitchell') guardRail(k, g.u, g.v, false)
    })
    hallGrounds(k)
    return true
  },
} satisfies BuildingDetail
