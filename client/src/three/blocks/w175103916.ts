import type { Kit } from '../kit'
import {
  along,
  both,
  chimney,
  downpipe,
  front,
  gutter,
  leanTo,
  paned,
  plain,
  plinth,
  rearRange,
  sheet,
  tiled,
  type Front,
  type Hole,
  type P2,
  type V3,
} from '../regional/castleEndTimber'
import { iron, opening, sash, type SashPlan } from '../regional/northamptonRange'
import { houseDoor } from '../regional/placeParts'
import { boardBlack, lead, metalWindow, tar } from '../regional/storeyParts'
import { bend, mertonRadius as r } from '../regional/storeyPlan'
import type { BuildingDetail } from './types'

// 25 Northampton Street, the former Merton Arms. A timber-framed house of the 18th
// century with a public house front of golden faience from the 20th.
// https://britishlistedbuildings.co.uk/101126112-25-northampton-street-cambridge-castle-ward
// https://www.geograph.org.uk/photo/7796821 (27 April 2024), corner and lane
// https://www.geograph.org.uk/photo/843048 (13 June 2008), "The former Merton Arms"
// https://www.geograph.org.uk/photo/6022766 (12 January 2019), boarded gables
// https://www.geograph.org.uk/photo/2210785 (26 December 2010), low range behind
//
// Openings were read from the two corner views to about 0.25 m, heights from the
// 1 m survey. The lane side of the upper floor stands back from the faience, as
// both views and the survey show. By how much is an estimate. The rear walls,
// the link behind the house and the windows of the low range are estimates too.
//
// The frame runs along Northampton Street from the joint with number 24. The
// lane is on the right at x = 9.57.
const wide = 9.57,
  deep = 12.1,
  back = 0.72,
  upper = wide - back,
  front0 = -0.12,
  eaves = 7.6
const render = '#f4f0e6',
  tile = 'slate:#c0a58f',
  stock = 'stock:#d9cfb6',
  joint = 'stone:#a98a4e'
const course = 0.345,
  crown = 3.75,
  second = 4.72
const golds = ['#f2d492', '#f7dc9e', '#ebca86', '#f4d48a', '#e6c98e', '#fae2a8']

/** Two ridges with a valley between, hipped to the lane and gabled to number 24. */
const ridges = { y: 10.65, front: -3.35, valley: -6.1, dip: 8.7, back: -8.85, hip: 1.95 }

/** Glazed blocks in running bond, cut round the openings. Joints show the wall behind. */
function faience(k: Kit, w: number, foot: number, holes: Hole[], seed: number) {
  sheet(
    k,
    [
      [0, foot],
      [w, foot],
      [w, crown],
      [0, crown],
    ],
    -0.014,
    joint,
    holes
  )
  const pitch = 0.66,
    gap = 0.005
  for (let j = 0; crown - j * course > foot + 0.05; j++) {
    const top = crown - j * course,
      low = Math.max(foot, top - course)
    const cuts = holes
      .filter((h) => h.y < top - 0.05 && h.y + h.h > low + 0.05)
      .map((h): P2 => [h.x - h.w / 2, h.x + h.w / 2])
    for (let i = -1; i * pitch < w; i++) {
      const from = i * pitch + (j % 2 ? pitch / 2 : 0)
      let parts: P2[] = [[Math.max(0, from), Math.min(w, from + pitch)]]
      for (const [a, b] of cuts)
        parts = parts.flatMap(([l, u]): P2[] =>
          b <= l || a >= u
            ? [[l, u]]
            : [
                [l, a],
                [b, u],
              ]
        )
      for (const [l, u] of parts) {
        if (u - l < 0.04) continue
        const tint = 'stone:' + golds[(i * 5 + j * 3 + seed + ((i * j) % 4) + 12) % golds.length]
        const [p, q, s, t]: V3[] = [
          [l + gap, low + gap, 0],
          [u - gap, low + gap, 0],
          [u - gap, top - gap, 0],
          [l + gap, top - gap, 0],
        ]
        k.tri(p, q, s, tint)
        k.tri(p, s, t, tint)
      }
    }
  }
}

/** Panelled door in a surround of black tiles, with leaded lights in its upper half. */
function publicDoor(k: Kit, x: number, w: number, foot: number, head: number, rim: number, deepSet = 0.22) {
  for (const s of both) k.box(x + s * (w / 2 + rim / 2), (foot + head) / 2, -deepSet / 2 + 0.03, rim, head - foot, deepSet, tar)
  k.box(x, head - rim / 2, -deepSet / 2 + 0.03, w, rim, deepSet, tar)
  // Joints between the black tiles
  for (let y = foot + 0.3; y < head; y += 0.3)
    for (const s of both) k.box(x + s * (w / 2 + rim / 2), y, 0.031, rim, 0.006, 0.006, '#4a4d4f')
  const h = head - rim - foot,
    z = -deepSet + 0.03,
    oak = 'matte:#2e2924'
  k.box(x, foot + h / 2, z, w, h, 0.05, oak)
  for (const [c, t, n] of [
    [0.22, 0.32, 3],
    [0.5, 0.12, 1],
  ])
    for (let i = 0; i < n; i++)
      k.box(x + (w * 0.8 * (i + 0.5)) / n - w * 0.4, foot + h * c, z + 0.028, (w * 0.8) / n - 0.05, h * t, 0.012, 'matte:#241f1b')
  k.box(x, foot + h * 0.77, z + 0.027, w * 0.74, h * 0.32, 0.008, 'glass:#59666a')
  for (let i = 0; i < 4; i++) k.box(x + w * 0.74 * (i / 3 - 0.5), foot + h * 0.77, z + 0.034, 0.018, h * 0.32, 0.012, oak)
  for (let i = 0; i < 3; i++) k.box(x, foot + h * (0.61 + 0.16 * i), z + 0.034, w * 0.74, 0.018, 0.012, oak)
  k.box(x, foot + h * 0.56, z + 0.03, 0.26, 0.055, 0.02, 'metal:#8d8268')
  k.box(x, foot - 0.02, -deepSet / 2 + 0.08, w + 0.04, 0.09, deepSet + 0.12, 'stone:#a99f8d')
}

/** Path of the ground-floor band round the corner, from left to right. */
const line: P2[] = [[0, 0], ...bend, [wide, -deep]]

function ground(k: Kit, f: Front) {
  const foot = f.base
  const w1: Hole = { x: 2.02, y: crown - 6 * course, w: 1.84, h: 5 * course },
    w2: Hole = { x: 6.2, y: crown - 6 * course, w: 1.84, h: 5 * course }
  const head = crown - 2 * course
  const step = f.grade(3.86) + 0.08
  faience(k, wide - r, foot, [w1, w2, { x: 3.86, y: step - 0.05, w: 1.06, h: head - step + 0.05 }], 1)
  metalWindow(k, w1, 4)
  metalWindow(k, w2, 5)
  publicDoor(k, 3.86, 0.78, step, head, 0.14)
  // Carved shield over the street door. Only its outline can be read.
  k.box(3.86, 3.38, 0.03, 0.46, 0.62, 0.05, 'stone:#d9b26a')
  k.box(3.86, 3.42, 0.06, 0.3, 0.36, 0.03, 'stone:#8e4a34')
  for (const s of both) k.box(3.86 + s * 0.075, 3.42 + s * 0.09, 0.077, 0.15, 0.18, 0.012, 'stone:#c9a75c')
  // Small iron vents near the street door
  for (const [x, y] of [
    [0.3, 3.2],
    [4.75, 3.2],
    [4.75, 1.15],
  ])
    k.box(x, y, 0.012, 0.22, 0.22, 0.03, tar)

  // The curved corner: faience above the door head, black tiles and a flat door below
  for (let i = 1; i < bend.length; i++)
    along(k, bend[i - 1], bend[i], (v) => {
      plain(k, 0, v, head, crown, 0, 'stone:' + golds[i % 3])
      k.box(v / 2, crown - course, 0.002, v, 0.01, 0.016, joint)
      k.box(0, crown - course * (i % 2 ? 0.5 : 1.5), 0.002, 0.01, course, 0.016, joint)
    })
  const [a, b] = [bend[0], bend[8]]
  along(k, a, b, (v) => {
    // Underside of the curve over the flat doorway
    for (let i = 1; i < bend.length; i++) {
      const at = (p: P2): V3 => {
        const c = Math.SQRT1_2,
          u = p[0] - a[0],
          t = p[1] - a[1]
        return [(u - t) * c, head, (u + t) * c]
      }
      k.tri([v / 2, head, -0.05], at(bend[i]), at(bend[i - 1]), tar)
    }
    const y = f.grade(8.9, -0.1) + 0.06
    k.box(v / 2, foot / 2, -0.06, v, -foot, 0.12, tar)
    publicDoor(k, v / 2, 1.06, y, head + 0.01, 0.52, 0.2)
  })

  // Lane side, from the corner to the end of the house
  along(k, bend[8], [wide, -deep], (w) => {
    const sill = crown - 6 * course,
      h = 5 * course
    const holes: Hole[] = [
      { x: 2.35, y: sill, w: 1.34, h },
      { x: 4.7, y: sill, w: 0.82, h },
      { x: 9.35, y: sill, w: 0.82, h },
    ]
    const grade = (s: number) => f.grade(wide + 0.25, -r - s)
    const y = grade(7.1) + 0.1
    faience(k, w, foot, [...holes, { x: 7.1, y: y - 0.05, w: 1.36, h: head - y + 0.05 }], 4)
    metalWindow(k, holes[0], 3)
    metalWindow(k, holes[1], 2)
    metalWindow(k, holes[2], 2)
    publicDoor(k, 7.1, 0.86, y, head, 0.25)
    plinth(k, { ...f, grade }, 0, w, 0.004, 0.42, [[6.42, 7.78]], tar)
    k.box(1.2, 3.2, 0.012, 0.22, 0.22, 0.03, tar)
    // Hopper and pipe between the two windows
    k.cyl(3.55, 3.5, 0.13, 0.13, 0.08, 0.24, iron, 8)
    k.rod(3.55, 3.4, 0.13, 3.55, foot, 0.13, 0.055, iron, 8)
    for (const v of [0.9, 2.3]) k.box(3.55, v, 0.08, 0.18, 0.06, 0.14, iron)
  })
  plinth(k, f, 0, wide - r, 0.004, 0.42, [[3.33, 4.39]], tar)

  // Black moulding, cream band and second moulding round the whole front
  for (let i = 1; i < line.length; i++)
    along(k, line[i - 1], line[i], (v) => {
      plain(k, 0, v, crown, second, 0, render)
      for (const [y, h, d] of [
        [crown + 0.06, 0.12, 0.09],
        [crown + 0.14, 0.05, 0.14],
        [second - 0.02, 0.14, 0.1],
        [second + 0.07, 0.06, 0.16],
      ])
        k.box(v / 2, y, d / 2 - 0.02, v + 0.03, h, d, tar)
    })
  // Lead over the ledge on the lane side and along the front
  const y = second + 0.08
  const ledge = (p: P2, q: P2, s: P2) => {
    const up = (s[1] - p[1]) * (q[0] - p[0]) - (q[1] - p[1]) * (s[0] - p[0]) < 0
    const [u, v] = up ? [q, s] : [s, q]
    k.tri([p[0], y, p[1]], [u[0], y, u[1]], [v[0], y, v[1]], lead)
  }
  for (let i = 1; i < bend.length; i++) ledge([upper - 0.4, front0 - 0.4], bend[i], bend[i - 1])
  ledge([0, front0 - 0.05], bend[0], [0, 0])
  ledge([0, front0 - 0.05], [upper - 0.4, front0 - 0.4], bend[0])
  ledge([upper - 0.4, front0 - 0.4], [wide, -deep], bend[8])
  ledge([upper - 0.4, front0 - 0.4], [upper - 0.4, -deep], [wide, -deep])
}

const sashes: SashPlan[] = [1.65, 3.98, 6.42].map((x, i) => ({
  x,
  y: 4.98,
  w: 1.08,
  h: 2.02,
  cols: 3,
  rows: 4,
  drape: i === 1 ? 'net' : 'sides',
}))

function upperFloor(k: Kit, foot: number) {
  k.at(0, 0, front0, 0, () => {
    plain(k, 0, upper, second, eaves, 0, render, sashes.map(opening))
    for (const s of sashes) sash(k, s, -0.05)
    k.box(upper / 2, eaves - 0.1, 0.07, upper + 0.3, 0.24, 0.18, tar)
    k.rod(-0.02, eaves - 0.02, 0.24, upper + 0.26, eaves - 0.02, 0.24, 0.06, iron, 8)
  })
  along(k, [upper, front0], [upper, -deep], (w) => {
    const tiny: Hole = { x: 6.7, y: 6.5, w: 0.44, h: 0.56 }
    plain(k, 0, w, second, eaves, 0, render)
    paned(k, tiny.x, tiny.y, tiny.w, tiny.h, { cols: 1, rows: 1, frame: '#f1efe8', bar: '#f1efe8', f: 0.05 })
    k.box(w / 2, eaves - 0.1, 0.07, w + 0.16, 0.24, 0.18, tar)
    k.rod(-0.24, eaves - 0.02, 0.24, w, eaves - 0.02, 0.24, 0.06, iron, 8)
    downpipe(k, 0.42, eaves - 0.05, second + 0.12, 0, 0.22)
    downpipe(k, 10.6, eaves - 0.05, second + 0.12, 0, 0.22)
    // Thin cable down the render, in the view of 2024
    k.box(3.6, (eaves + second) / 2, 0.012, 0.014, eaves - second - 0.2, 0.014, '#b8b5ac')
  })
  // Rear wall, and the party side over the lower roof of number 24
  along(k, [wide, -deep], [0, -deep], (w) => {
    plain(k, 0, w, foot, eaves, 0, stock)
    for (const x of [2.4, 6.6]) paned(k, x, 5.6, 1, 1.35, { lights: 2, cols: 1, rows: 3 })
    gutter(k, back - 0.2, w, eaves - 0.06, 0.2)
  })
  along(k, [0, -deep], [0, front0], (w) => {
    plain(k, 0, w, foot, eaves, 0, render)
    const at = (z: number) => w - front0 + z
    const { y, dip, front: a, valley, back: b } = ridges
    const boards = 'matte:#675a4e'
    sheet(
      k,
      [
        [0, eaves - 0.02],
        [w, eaves - 0.02],
        [at(a), y - 0.03],
        [at(valley), dip - 0.03],
        [at(b), y - 0.03],
      ],
      0.02,
      boards
    )
    // Lapped weatherboards
    const span = (v: number): P2[] =>
      ([a, b] as const).map((m, i): P2 => {
        const low = i ? -deep : front0,
          t = (v - eaves) / (y - eaves),
          side = low + (m - low) * t
        const inner = v > dip ? m + ((valley - m) * (y - v)) / (y - dip) : valley
        return i ? [at(side), at(inner)] : [at(inner), at(side)]
      })
    for (let v = eaves + 0.18; v < y - 0.1; v += 0.18)
      for (const [l, u] of span(v)) if (u - l > 0.1) k.box((l + u) / 2, v, 0.028, u - l - 0.02, 0.016, 0.02, 'matte:#40372f')
  })
}

function roof(k: Kit) {
  const { y, front: a, valley, dip, back: b, hip } = ridges
  const x1 = upper + 0.2,
    z0 = front0 + 0.22,
    z1 = -deep - 0.2,
    low = eaves + 0.02,
    e = upper - hip
  // The lane slope meets the valley where it reaches the same height.
  const v = x1 - ((x1 - e) * (dip - low)) / (y - low)
  const l = -0.05
  tiled(k, [[l, low, z0], [x1, low, z0], [e, y, a], [l, y, a]], tile, { open: [0, 3] })
  tiled(k, [[l, dip, valley], [l, y, a], [e, y, a], [v, dip, valley]], tile, { open: [0] })
  tiled(k, [[l, dip, valley], [v, dip, valley], [e, y, b], [l, y, b]], tile, { open: [3] })
  tiled(k, [[l, low, z1], [l, y, b], [e, y, b], [x1, low, z1]], tile, { open: [0, 3] })
  tiled(k, [[x1, low, z0], [x1, low, z1], [e, y, b], [v, dip, valley], [e, y, a]], tile, { open: [0] })
  const cap = 'slate:#a88d78'
  for (const [z, eave] of [
    [a, z0],
    [b, z1],
  ]) {
    k.rod(l, y + 0.02, z, e, y + 0.02, z, 0.1, cap, 8)
    k.rod(e, y + 0.02, z, x1, low + 0.03, eave, 0.085, cap, 7)
    k.rod(e, y + 0.02, z, v, dip + 0.02, valley, 0.07, cap, 6)
  }
  k.box((l + v) / 2, dip + 0.01, valley, v - l, 0.03, 0.4, lead)
  k.box((x1 + upper) / 2, eaves - 0.0, -deep / 2, 0.3, 0.03, deep, boardBlack)
  // Two stacks over the lane and a small one on the party side
  chimney(k, { x: upper - 1, z: a - 0.55, w: 0.72, d: 1, foot: 8.6, top: 11.75, pots: [1, 2], tint: stock, pot: '#8a5a44', tall: 0.34 })
  chimney(k, { x: upper - 1, z: b - 0.35, w: 0.72, d: 1, foot: 8.6, top: 11.6, pots: [1, 2], tint: stock, pot: '#8a5a44', tall: 0.34 })
  chimney(k, { x: 0.7, z: a, w: 0.7, d: 0.6, foot: 10, top: 11.35, pots: [2, 1], tint: 'stock:#e6dfce', pot: '#5a5650', tall: 0.3 })
}

/** Low brick range behind, with its ridge along the yard, and the link to the house. */
function yard(k: Kit, foot: number) {
  leanTo(
    k,
    [
      [0.02, -deep],
      [5.66, -deep],
      [5.6, -14.95],
      [0.02, -14.95],
    ],
    5.9,
    4.75,
    foot,
    stock,
    tile
  )
  rearRange(k, {
    corners: [
      [0.02, -14.93],
      [7.36, -14.93],
      [7.33, -19.76],
      [0.02, -19.9],
    ],
    eave: 3.95,
    ridge: 5.55,
    foot,
    wall: stock,
    tint: tile,
    face: (side, w) => {
      if (side === 2) {
        for (const x of [1.5, 5.2]) {
          paned(k, x, 2.55, 0.9, 1.05, { lights: 2, cols: 1, rows: 3 })
          paned(k, x, 0.8, 0.95, 1.1, { lights: 2, cols: 1, rows: 3 })
        }
        houseDoor(k, 3.4, 0, '#4b5450', '#e4e0d4')
        gutter(k, 0, w, 3.85, 0.2)
        downpipe(k, w - 0.3, 3.85, foot, 0.01, 0.2)
      }
      if (side === 1) paned(k, w / 2, 1, 0.95, 1.1, { lights: 2, cols: 1, rows: 3 })
    },
  })
}

const model: BuildingDetail = {
  id: 'w175103916',
  name: 'Former Merton Arms',
  aliases: ['25 Northampton Street'],
  view: [-300.5, -716.5, -290.6, -705.4, 4],
  mass(k, site) {
    front(k, site, 6, 0, (f) => {
      const g = { ...f, base: Math.min(f.base, -0.5) }
      ground(k, g)
      upperFloor(k, g.base)
      roof(k)
      yard(k, g.base)
    })
    return true
  },
}

export default model
