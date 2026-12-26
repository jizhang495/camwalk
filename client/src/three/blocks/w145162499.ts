import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  downpipe,
  eaves,
  gutter,
  red,
  ridge,
  roofFaces,
  sashWindow,
  stack,
  streetPlate,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { along } from '../regional/emmanuelRoadPlan'
import { elevation, masonry, opening, panel, sheet, stroke, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 17 Emmanuel Road, the former Golden Rose. A low yellow gault corner house
// with its plum pub front still in place under a blank board. The map tags it
// as an office of three storeys. It has two.
// https://www.geograph.org.uk/photo/4390186 (17 February 2015, the corner)
// https://www.geograph.org.uk/photo/6556771 (2 August 2020, Orchard Street side)
// https://www.geograph.org.uk/photo/7694890 (29 August 2023, cream south side)
// Cambridge Historic Core Appraisal, Emmanuel Road, about 2006 (shopfront close up)
// The upper sashes were white in 2015 and plum from 2016. The front looks
// almost black in the 2023 view. The model keeps the plum of 2006 to 2020.
const brick = 'stock:#cfcab4',
  rubbed = 'stock:#d8d3c0',
  plum = 'enamel:#64404f',
  deep = 'enamel:#472d39',
  sashPaint = 'enamel:#563642',
  cream = 'matte:#ddd0b3',
  pane = 'glass:#2c363d',
  sill = 'stock:#bfb9a3'
const top = 5.05,
  crest = 5.98,
  out = 0.26
/** Length cut from each wall at the corner of Orchard Street. */
export const cut = 1.2
/** Shopfront levels: foot of the glass, its head, the board and the lead. */
const glass = 1.02,
  head = 2.56,
  board = 2.98

/** Carved bracket at the top of a pilaster. */
function bracket(k: Kit, x: number, z: number) {
  k.box(x, board - 0.02, z + 0.1, 0.17, 0.12, 0.26, plum)
  k.box(x, board - 0.14, z + 0.07, 0.14, 0.14, 0.2, plum)
  k.box(x, board - 0.28, z + 0.04, 0.14, 0.16, 0.14, plum)
  k.cyl(x, board - 0.37, z + 0.07, 0.055, 0.055, 0.15, plum, 10, 0, 0, Math.PI / 2)
}
function pilaster(k: Kit, x: number, w: number, foot: number) {
  k.box(x, (head + foot) / 2, 0.05, w, head - foot, 0.13, plum)
  k.box(x, foot + 0.24, 0.07, w + 0.05, 0.5, 0.14, plum)
  k.box(x, foot + 0.51, 0.065, w + 0.03, 0.05, 0.13, plum)
  bracket(k, x, 0.1)
}
/** Fascia, cornice and lead over one straight run of the front. */
function canopy(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, (head + board) / 2 + 0.02, 0.06, w, board - head, 0.12, plum)
  k.box(x, head + 0.03, 0.09, w, 0.06, 0.12, plum)
  k.box(x, board + 0.05, 0.13, w, 0.07, 0.28, plum)
  k.box(x, board + 0.12, 0.15, w + 0.03, 0.06, 0.36, 'metal:#a3abb1', 0.12)
}
/** Large pane over a boarded panel. */
function bay(k: Kit, l: number, r: number, foot: number) {
  const x = (l + r) / 2,
    w = r - l
  panel(k, x, (glass + head) / 2, 0, w, head - glass, pane, 1, 0.72)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.03), (glass + head) / 2, 0.04, 0.07, head - glass, 0.1, plum)
  k.box(x, head - 0.03, 0.04, w, 0.07, 0.1, plum)
  k.box(x, glass, 0.07, w + 0.02, 0.09, 0.18, plum)
  k.box(x, (glass + foot) / 2, 0.02, w, glass - foot, 0.08, plum)
  k.box(x, foot + 0.12, 0.05, w, 0.26, 0.1, plum)
  k.box(x, glass - 0.12, 0.05, w, 0.1, 0.08, plum)
  const n = Math.round(w / 0.17)
  for (let i = 0; i <= n; i++)
    k.box(
      x + (i / n - 0.5) * (w - 0.16),
      (glass + foot) / 2 + 0.06,
      0.063,
      0.022,
      glass - foot - 0.42,
      0.012,
      deep
    )
}

function orchardStreet(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (s: number) => s - w / 2
  const upper = (
    [
      [1.1, 0.68],
      [3, 0.7],
      [4.9, 0.66],
      [8.2, 0.74],
      [11.45, 0.82],
      [14.5, 0.82],
      [17.15, 0.95],
    ] as [number, number][]
  ).map(([s, wide]) => opening(at(s), wide, wide > 0.9 ? 3.42 : 3.52, 4.68, 0.12))
  const small = opening(at(7.15), 0.42, 1.3, 1.98, 0.12),
    window = opening(at(11), 0.96, 0.98, 2.52, 0.12),
    narrow = opening(at(14.3), 0.66, 1, 2.5, 0.14),
    door = opening(at(8.6), 0.92, base, 2.36, 0.16),
    yard = opening(at(3.75), 4.7, base, 2.34, 0.5)
  masonry(k, w, base, top, brick, [...upper, small, window, narrow, door, yard], brick)
  for (const o of [...upper, small, window, narrow]) {
    const trim = sashPaint
    sashWindow(k, o, {
      columns: 1,
      rows: 1,
      trim,
      sill,
      arch: o.w > 0.5 ? rubbed : undefined,
      high: 0.22,
      splay: 0.08,
    })
  }
  // Boarded garage doors back from the wall, under a timber beam.
  k.box(yard.x, 2.42, 0.01, yard.w + 0.5, 0.17, 0.05, '#4a4239')
  for (let i = 0; i < 28; i++)
    k.box(
      yard.x + ((i + 0.5) / 28 - 0.5) * yard.w,
      (2.34 + base) / 2,
      -0.47,
      yard.w / 28 - 0.012,
      2.34 - base,
      0.06,
      i === 13 || i === 14 ? deep : plum
    )
  const foot = grade(door.x) + 0.1
  k.box(door.x, 2.3, -0.09, 0.92, 0.12, 0.12, plum)
  for (const s of [-1, 1]) k.box(door.x + s * 0.42, (2.3 + foot) / 2, -0.09, 0.08, 2.3 - foot, 0.12, plum)
  k.box(door.x, (2.24 + foot) / 2, -0.13, 0.78, 2.24 - foot, 0.06, plum)
  panel(k, door.x, 1.6, -0.095, 0.5, 1.12, pane)
  for (const s of [-1, 1]) panel(k, door.x + s * 0.09, 1.6, -0.09, 0.025, 1.12, plum)
  k.box(door.x, 0.62, -0.09, 0.52, 0.5, 0.02, deep)
  k.box(door.x, foot - 0.03, -0.02, 1.05, 0.12, 0.34, 'stone:#a39b8a')
  // Two brick piers carry a lead slab over the narrow window.
  for (const s of [13.62, 14.98]) k.box(at(s), (2.74 + base) / 2, 0.1, 0.44, 2.74 - base, 0.24, brick)
  k.box(at(14.3), 2.8, 0.16, 2.05, 0.13, 0.42, 'metal:#8d9195')
  k.box(at(14.3), 2.7, 0.12, 1.9, 0.1, 0.3, brick)
  streetPlate(k, at(12.75), 3.18, 1.15, 'Orchard Street')
  for (const s of [6.4, 9.6]) k.box(at(s), 3.02, 0.1, 0.13, 0.1, 0.17, gutter)
  // Pub front, from its first pilaster to the corner.
  const step = grade(at(17))
  k.at(0, 0, 0.04, 0, () => {
    pilaster(k, at(15.98), 0.2, step)
    bay(k, at(16.1), at(17.88), step)
    pilaster(k, w / 2 - 0.16, 0.26, step)
    canopy(k, at(15.86), w / 2 + 0.05)
  })
  downpipe(k, at(6.75), top, base)
  eaves(k, -w / 2, w / 2 + 0.06, top, out)
}

function corner(k: Kit, w: number, base: number, grade: (x: number) => number) {
  masonry(k, w, base, top, brick)
  const foot = grade(0)
  k.at(0, 0, 0.04, 0, () => {
    for (const s of [-1, 1]) {
      // Closes the joint between the three planes of the front.
      k.cyl((s * w) / 2, (board + foot) / 2, 0.035, 0.085, 0.085, board - foot, plum, 10)
      k.box(s * (w / 2 - 0.1), (head + foot) / 2, 0.06, 0.24, head - foot, 0.14, plum)
      k.box(s * (w / 2 - 0.1), foot + 0.26, 0.09, 0.28, 0.5, 0.14, plum)
    }
    // Curved board and lead over the doors.
    const arc = (t: number, reach: number): [number, number] => [
      (t - 0.5) * (w + 0.16),
      0.1 + reach * (1 - (2 * t - 1) ** 2),
    ]
    const n = 8
    for (let i = 0; i < n; i++) {
      const [a, b] = [arc(i / n, 0.16), arc((i + 1) / n, 0.16)],
        yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
        wide = Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.01
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
        k.box(0, (head + board) / 2 + 0.02, -0.06, wide, board - head, 0.12, plum)
        k.box(0, head + 0.03, -0.02, wide, 0.06, 0.12, plum)
        k.box(0, board + 0.05, 0, wide + 0.02, 0.07, 0.26, plum)
        k.box(0, board + 0.12, 0, wide + 0.03, 0.06, 0.34, 'metal:#a3abb1', 0.12)
      })
    }
    // Two half-glazed doors under a pair of lights.
    const inner = w - 0.46,
      leaf = inner / 2 - 0.05,
      z = 0.02
    k.box(0, (head + foot) / 2, z - 0.05, inner, head - foot, 0.08, deep)
    k.box(0, 2.13, z + 0.03, inner, 0.08, 0.14, plum)
    k.box(0, 2.36, z + 0.02, 0.07, 0.42, 0.1, plum)
    k.box(0, head - 0.03, z + 0.02, inner, 0.08, 0.1, plum)
    for (const s of [-1, 1]) {
      const x = s * (leaf / 2 + 0.015)
      panel(k, x, 2.34, z + 0.01, leaf - 0.09, 0.32, pane, 1, 0.8)
      k.box(x, (2.09 + foot) / 2 + 0.02, z, leaf, 2.09 - foot, 0.06, plum)
      panel(k, x, 1.56, z + 0.035, leaf - 0.2, 0.88, pane, 1, 0.8)
      // Etched oval low on the glass. The old wording is left out.
      const oval = (t: number, r: number, d: number): Point => [
        x + 0.13 * r * Math.cos((t * Math.PI) / 9),
        1.36 + 0.2 * r * Math.sin((t * Math.PI) / 9),
        z + d,
      ]
      for (let i = 0; i < 18; i++) {
        k.tri([x, 1.36, z + 0.038], oval(i, 1, 0.038), oval(i + 1, 1, 0.038), '#8fa19f')
        const [p, q] = [oval(i, 0.8, 0), oval(i + 1, 0.8, 0)]
        stroke(k, p[0], p[1], q[0], q[1], z + 0.041, 0.014, '#5d6f71')
      }
      k.box(x, foot + 0.56, z + 0.035, leaf - 0.18, 0.62, 0.012, deep)
      k.box(x, foot + 0.56, z + 0.043, leaf - 0.24, 0.56, 0.012, plum)
      k.box(x, 1.09, z + 0.045, leaf - 0.16, 0.05, 0.03, plum)
      k.box(x + s * (leaf / 2 - 0.04), 1.2, z + 0.04, 0.06, 1.7, 0.03, plum)
    }
    k.ball(-0.09, 1.02, z + 0.07, 0.035, 0.035, 0.035, 'metal:#cbab66')
    for (let i = 0; i < 3; i++)
      k.box(0, foot + 0.03, 0.22 + 0.07 * i, inner + 0.1 - i * 0.28, 0.14, 0.12, 'stone:#aea58f')
  })
  // Stone frame with shaped corners round the old sign board, with the gilt rose above.
  const y = 4.02,
    frame = 'stone:#b1a486'
  k.box(0, y, 0.03, 0.86, 1.22, 0.08, frame)
  k.box(0, y, 0.03, 1.02, 0.92, 0.08, frame)
  k.box(0, y, 0.075, 0.74, 1.1, 0.03, 'enamel:#8a6a34')
  for (const s of [-1, 1]) k.box(s * 0.46, y - 0.6, 0.05, 0.2, 0.1, 0.1, frame)
  k.box(0, y + 0.2, 0.11, 0.05, 0.62, 0.06, gutter)
  k.box(0, y - 0.13, 0.12, 0.3, 0.05, 0.08, gutter)
  k.cyl(0, top - 0.3, 0.12, 0.27, 0.27, 0.05, 'metal:#3f3a2c', 20, Math.PI / 2)
  for (let i = 0; i < 18; i++) {
    const t = (i * Math.PI) / 9
    k.box(
      0.25 * Math.cos(t),
      top - 0.3 + 0.25 * Math.sin(t),
      0.15,
      0.1,
      0.045,
      0.04,
      'metal:#cfa850',
      0,
      0,
      t + Math.PI / 2
    )
  }
  for (let i = 0; i < 5; i++) {
    const t = (i * 2 * Math.PI) / 5 + Math.PI / 2
    k.ball(0.095 * Math.cos(t), top - 0.3 + 0.095 * Math.sin(t), 0.155, 0.075, 0.075, 0.03, 'metal:#cfa850')
  }
  k.ball(0, top - 0.3, 0.18, 0.045, 0.045, 0.03, 'metal:#e2c67c')
  eaves(k, -w / 2 - 0.1, w / 2 + 0.1, top, out)
}

function emmanuelRoad(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (s: number) => s - w / 2
  const o = opening(at(1.95), 0.95, 3.42, 4.68, 0.12)
  masonry(k, w, base, top, brick, [o], brick)
  sashWindow(k, o, { columns: 1, rows: 1, trim: sashPaint, sill, arch: rubbed, high: 0.22, splay: 0.08 })
  const foot = grade(0)
  k.at(0, 0, 0.04, 0, () => {
    pilaster(k, at(0.16), 0.26, foot)
    bay(k, at(0.32), at(2.2), foot)
    pilaster(k, at(2.34), 0.24, foot)
    bay(k, at(2.48), at(3.72), foot)
    pilaster(k, at(3.88), 0.26, foot)
    canopy(k, -w / 2 - 0.05, at(4.06))
  })
  downpipe(k, w / 2 - 0.07, top, base)
  eaves(k, -w / 2 - 0.06, w / 2 + out, top, out)
}

const model: BuildingDetail = {
  id: 'w145162499',
  name: '17 Emmanuel Road (former Golden Rose)',
  view: [617, -234.5, 628.2, -226.8, 3],
  mass(k, site) {
    const p = site.points
    const north: Vec2 = along(p[2], p[1], cut),
      west: Vec2 = along(p[2], p[3], cut)
    elevation(k, site, p[1], north, (w, base, grade) => orchardStreet(k, w, base, grade))
    elevation(k, site, north, west, (w, base, grade) => corner(k, w, base, grade))
    elevation(k, site, west, p[3], (w, base, grade) => emmanuelRoad(k, w, base, grade))
    // Cream south side towards the yard of No. 16. One small window shows.
    elevation(k, site, p[3], p[0], (w, base) => {
      const o = opening(4.15 - w / 2, 0.82, 3.72, 4.46, 0.09)
      masonry(k, w, base, top, cream, [o], cream)
      panel(k, o.x, 4.09, -0.09, o.w, 0.74, pane)
      for (const s of [-1, 0, 1]) k.box(o.x + s * 0.37, 4.09, -0.06, s ? 0.07 : 0.05, 0.74, 0.06, plum)
      for (const y of [3.75, 4.09, 4.43]) k.box(o.x, y, -0.06, o.w, y === 4.09 ? 0.03 : 0.07, 0.06, plum)
      downpipe(k, 1.25 - w / 2, top, base)
      eaves(k, -w / 2 - out, w / 2, top, out)
    })
    elevation(k, site, p[0], p[1], (w, base) => {
      masonry(k, w, base, top, brick)
      k.tri([-w / 2, top, 0], [w / 2, top, 0], [0, crest, 0], brick)
    })
    elevation(k, site, p[1], p[2], (w) => {
      const l = -w / 2,
        r = w / 2,
        d = 5.35,
        y = top + 0.05
      const c: Point = [r - cut + 0.08, y, out],
        e: Point = [r + out, y, -cut + 0.08],
        f: Point = [r + out, y, -d - out],
        apex: Point = [r - 2.9, crest, -d / 2],
        end: Point = [l, crest, -d / 2]
      roofFaces(k, [
        [[l, y, out], c, apex, end],
        [c, e, apex],
        [e, f, apex],
        [f, [l, y, -d - out], end, apex],
      ])
      ridge(k, end, apex)
      for (const q of [c, e, f]) ridge(k, q, apex)
      stack(k, r - 5.4, -d / 2, [1.45, 0.66], 5.5, 6.95, brick, [[red, 3, 0.72]])
      // Close the small slope of the verge over the terrace next door.
      sheet(k, [l, y - 0.05, out], [l, y - 0.05, -d - out], [l, y, -d - out], [l, y, out], gutter)
    })
    pavedFoot(k, p[1], p[2], [0, 1])
    pavedFoot(k, p[2], p[3], [2, 0])
    return true
  },
}
export default model
