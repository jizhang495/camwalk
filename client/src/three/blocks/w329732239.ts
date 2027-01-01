import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archLine } from '../regional/jesusWork'
import { lead, leadFlat, oakWarm, prism, slope, wesleyBrick } from '../regional/wesleyCourt'
import {
  above,
  both,
  brickwork,
  downpipe,
  dressing,
  iron,
  lightHole,
  mullioned,
  pale,
  rangeEdge,
  type Hole,
  type Light,
} from '../regional/wesleyRanges'
import { panel, sheet, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The low west wing of West Court between the Webb Building and the Forum,
// part of Wesley House of 1925 to 1930 by Maurice Webb and altered for Jesus
// College by Níall McLaughlin Architects in 2017. It holds a gallery and a stair.
// https://www.jesus.cam.ac.uk/articles/giving-old-building-new-lease-life (terrace front, 16 September 2020)
// https://www.archdaily.com/888128/jesus-college-niall-mclaughlin-architects (plans, 2018)
// Levels follow that photograph and the public laser survey of 2022.
const front = 7.3,
  back = 8.5,
  lights: Record<'low' | 'high', Vec2> = { low: [1.05, 2.3], high: [4.2, 5.22] }
const four = { lights: 4, king: true, tooth: false },
  ground: Light = { x: 1.95, sill: lights.low[0], head: lights.low[1], ...four },
  first: Light = { x: 1.95, sill: lights.high[0], head: lights.high[1], ...four }

/** Brick on edge under a stone coping, with a thin band of stone below it. */
function parapet(k: Kit, w: number, top: number) {
  k.box(w / 2, top + 0.05, -0.14, w + 0.08, 0.12, 0.42, pale)
  k.box(w / 2, top - 0.04, 0.02, w + 0.02, 0.05, 0.09, dressing)
}

const doorway = { x: 1.3, half: 1.06, spring: 1.95, rise: 0.55 }
/** Oak double door with round-cornered glass under a wide brick arch. */
function greatDoor(k: Kit, foot: number) {
  const { x, half, spring, rise } = doorway,
    curve = archLine({ half, spring, rise }, foot, 0, 9),
    z = -0.2
  // Inside of the brick opening.
  for (let i = 1; i < curve.length; i++) {
    const [a, b] = [curve[i - 1], curve[i]]
    sheet(
      k,
      [x + a[0], a[1], 0],
      [x + b[0], b[1], 0],
      [x + b[0], b[1], z],
      [x + a[0], a[1], z],
      '#7c5a4c',
      0.9,
      0.55
    )
  }
  const inner = archLine({ half: half - 0.14, spring, rise: rise - 0.1 }, foot, 0, 9)
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [curve[i - 1], curve[i], inner[i], inner[i - 1]]
    sheet(
      k,
      [x + a[0], a[1], z + 0.1],
      [x + d[0], d[1], z + 0.1],
      [x + c[0], c[1], z + 0.1],
      [x + b[0], b[1], z + 0.1],
      oakWarm
    )
    sheet(
      k,
      [x + d[0], d[1], z + 0.1],
      [x + d[0], d[1], z],
      [x + c[0], c[1], z],
      [x + c[0], c[1], z + 0.1],
      '#8b6540',
      1,
      0.7
    )
  }
  // Each leaf: glass with one rounded corner in a broad oak frame.
  const holes: Vector2[][] = []
  for (const s of both) {
    const leaf = half - 0.14,
      y0 = foot + 0.24
    const glass: Vec2[] = [
      [0.13, y0],
      [leaf - 0.12, y0],
      [leaf - 0.12, spring - 0.1],
      [leaf - 0.2, spring + 0.12],
      [leaf - 0.42, spring + 0.24],
      [0.13, spring + 0.32],
    ]
    holes.push(glass.map(([u, v]) => new Vector2(x + s * u, v)))
    const at = ([u, v]: Vec2, d: number): Point => [x + s * u, v, d]
    for (let i = 2; i < glass.length; i++) {
      const t = [glass[0], glass[i - 1], glass[i]].map((q) => at(q, z + 0.045))
      if (s < 0) t.reverse()
      k.tri(t[0], t[1], t[2], 'plateGlass:#889fa4')
    }
    k.box(x + s * 0.17, foot + 1.12, z + 0.09, 0.03, 0.34, 0.05, 'metal:#8d8675')
    k.box(x + s * 0.065, (foot + spring + 0.42) / 2, z + 0.03, 0.115, spring + 0.42 - foot, 0.07, '#b18a5c')
  }
  const rim = inner.map(([u, v]) => new Vector2(x + u, v)),
    points = [...rim, ...holes.flat()]
  const at = (i: number): Point => [points[i].x, points[i].y, z + 0.02]
  for (const [a, b, c] of ShapeUtils.triangulateShape(rim, holes)) k.tri(at(a), at(b), at(c), oakWarm)
  // Two rings of brick on edge between stone springers.
  const n = 27
  for (const [grow, wide] of [
    [0.12, 0.225],
    [0.34, 0.2],
  ])
    for (let i = 0; i < n; i++) {
      const t = ((i + 0.5) / n) * 2 - 1,
        cx = t * (half + grow),
        y =
          spring +
          (rise + grow) * Math.sqrt(1 - Math.min(0.94, t * t)) -
          (1 - Math.sqrt(1 - Math.min(0.94, t * t))) * 0.02
      if (Math.abs(t) > 0.97) continue
      const slant = Math.atan2(cx * (rise + grow), (half + grow) ** 2 * Math.sqrt(1 - Math.min(0.94, t * t)))
      k.box(
        x + cx,
        y,
        0.012,
        (2 * (half + grow)) / n - 0.012,
        wide - 0.012,
        0.06,
        i % 6 === 2 ? 'brick:#7f86a3' : 'brick:#dcc0bd',
        0,
        0,
        -slant
      )
    }
  for (const s of both) k.box(x + s * (half + 0.17), spring - 0.02, -0.03, 0.34, 0.42, 0.1, dressing)
  k.box(x, foot - 0.04, 0.02, 2 * half, 0.1, 0.5, pale)
  // Small lamp on the crown of the arch.
  k.cyl(x, spring + rise + 0.42, 0.14, 0.07, 0.09, 0.2, iron, 8)
  k.box(x, spring + rise + 0.54, 0.08, 0.06, 0.05, 0.16, iron)
}

// The College's exhibition views show the arched doors from inside, a pale
// board floor, white beams with short lighting tracks and trestle vitrines.
// Only the displays visible from the terrace are suggested. The doors stay shut.
function gallery(k: Kit, foot: number) {
  const plaster = '#d4d2cb',
    edge = '#775e47'
  // The surveyed ground rises 0.20 m under the rear wall. The top of
  // the closed door's oak foot rail keeps the boards above that rise.
  k.at(0, foot + 0.225, 0, 0, () => {
    // The west wall follows the acute angle of the shared wall with the Forum.
    sheet(k, [-3.55, 2.88, -0.17], [2.89, 2.88, -0.17], [0.89, 2.88, -7.13], [-3.55, 2.88, -7.13], plaster)
    k.box(-1.805, 2.91, 0.405, 3.49, 0.06, 1.15, plaster)
    k.box(-1.805, -0.02, 0.405, 3.49, 0.04, 1.15, '#d3ae85')
    const boardEnd = (i: number): Point => [2.89 - i / 24, 0, -0.17 - 0.145 * i]
    for (let i = 0; i < 48; i++) {
      const a = boardEnd(i),
        b = boardEnd(i + 1)
      sheet(
        k,
        [-3.55, 0, a[2]],
        a,
        b,
        [-3.55, 0, b[2]],
        ['#d3ae85', '#d9b286', '#cdab83', '#d2a970', '#d2af7a'][i % 5]
      )
    }
    sheet(k, [2.89, 0, -0.17], [0.89, 0, -7.13], [0.89, 2.88, -7.13], [2.89, 2.88, -0.17], plaster, 0.75, 1)
    panel(k, -1.33, 1.44, -7.13, 4.44, 2.88, plaster, 0.78, 1)
    panel(k, -1.33, 0.05, -7.12, 4.44, 0.1, edge)
    k.box(-3.58, 1.44, -3.07, 0.06, 2.88, 8.12, plaster)
    for (const z of [-1.35, -3.8, -6.25]) {
      const right = 2.9 + z * 0.286
      k.box((right - 3.55) / 2, 2.75, z, right + 3.55, 0.26, 0.27, plaster)
      k.box(-1.1, 2.85, z + 0.62, 3.7, 0.045, 0.065, '#c6bfb2')
      for (const x of [-2.65, -1.1, 0.45]) {
        k.cyl(x, 2.76, z + 0.62, 0.05, 0.06, 0.145, '#d2cfca', 6)
        k.cyl(x, 2.685, z + 0.62, 0.047, 0.047, 0.014, '#fff4d4', 6)
      }
    }
    for (let i = 0; i < 6; i++) {
      const x = -3.08 + 0.7 * i
      k.box(x, 1.61, -7.1, 0.61, 0.89, 0.05, edge)
      panel(k, x, 1.61, -7.07, 0.565, 0.845, '#fffaf2')
      panel(k, x, 1.64, -7.06, 0.44, 0.64, ['#7c9290', '#705c51', '#b99869'][i % 3], 0.63, 1)
    }
    for (const x of [-2.01, 0.65]) {
      const z = x < 0 ? -3.8 : -2.9
      for (const s of both) k.box(x, 0.39, z + s * 1.01, 0.77, 0.78, 0.04, '#dbd6c9')
      k.box(x, 0.79, z, 0.79, 0.06, 2.07, '#f6f0e2')
      for (const s of both) {
        k.box(x, 0.835, z + s * 0.45, 0.54, 0.03, 0.52, s < 0 ? '#c7ad90' : '#958473')
        k.box(x, 1.16, z + s * 1.02, 0.79, 0.018, 0.018, iron)
      }
      const pane = 'plateGlass:#b3c0c4'
      panel(k, x, 0.99, z + 1.02, 0.78, 0.34, pane)
      sheet(
        k,
        [x - 0.39, 1.16, z + 1.02],
        [x + 0.39, 1.16, z + 1.02],
        [x + 0.39, 1.16, z - 1.02],
        [x - 0.39, 1.16, z - 1.02],
        pane
      )
    }
  })
}

const model: BuildingDetail = {
  id: 'w329732239',
  name: 'West Court, terrace wing',
  aliases: ['West Court Gallery'],
  partOf: 'w329732238',
  view: [252.5, -558.6, 251.5, -547.4, 3.4],
  mass(k, site) {
    const p = site.points
    const side = (i: number, paint: (w: number, base: number, step: (x: number) => number) => void) =>
      rangeEdge(k, site, p[i], p[(i + 1) % p.length], paint)
    // Front beside the Webb Building, a four-light window on each floor.
    side(4, (w, base) => {
      brickwork(k, 0, w, base, front, [ground, first].map(lightHole), { mixed: front, foot: true })
      mullioned(k, ground, dressing, 'plateGlass:#889fa4')
      mullioned(k, first)
      parapet(k, w, front)
    })
    side(5, (w, base) => {
      brickwork(k, 0, w, base, front, [], { foot: true })
      parapet(k, w, front)
    })
    // Front with the great door.
    side(6, (w, base, step) => {
      const { x, half, spring, rise } = doorway,
        foot = step(x),
        gate: Hole = { l: x - half, r: x + half, low: base, high: spring + rise },
        pair: Light = { x: 1.32, sill: 4.2, head: 5.18, lights: 2, tooth: false }
      brickwork(k, 0, w, base, front, [gate, lightHole(pair)], { mixed: front, foot: true })
      // Brick between the arch and the square opening.
      const curve = archLine({ half, spring, rise }, foot, 0, 9),
        top = spring + rise
      for (let i = 1; i < curve.length; i++) {
        const [a, b] = [curve[i - 1], curve[i]]
        if (Math.abs(a[0] - b[0]) < 1e-6) continue
        const at = ([u, v]: Vec2): Point => [x + u, v, 0]
        const quad = [at([a[0], top]), at(a), at(b), at([b[0], top])]
        if (a[0] < b[0]) sheet(k, quad[1], quad[2], quad[3], quad[0], wesleyBrick)
        else sheet(k, quad[2], quad[1], quad[0], quad[3], wesleyBrick)
      }
      greatDoor(k, foot)
      gallery(k, foot)
      mullioned(k, pair)
      parapet(k, w, front)
      downpipe(k, 2.8, base, 6)
    })
    // The return of the stair, and the party walls as far as they show.
    side(2, (w, base) => {
      brickwork(k, 0, w, base, front, [], { foot: true })
      parapet(k, w, front)
    })
    side(3, (w, base) => {
      brickwork(k, 0, w, base, front, [], { mixed: front, foot: true })
      parapet(k, w, front)
    })
    side(7, (w, base) => {
      brickwork(k, 0, w, base, front)
      parapet(k, w, front)
    })
    for (const i of [0, 1])
      side(i, (w, base) => {
        brickwork(k, 0, w, base, front)
        parapet(k, w, front)
      })
    above(k, site, () => {
      const lid = (points: Vec2[], y: number, finish: string) =>
        slope(k, finish, ...points.map(([x, z]): Point => [x, y, z]))
      const low = front - 0.28
      lid([p[1], p[2], p[3], p[4]], low, leadFlat)
      lid([p[0], p[1], p[4], p[5], p[6], p[7]], low, leadFlat)
      // The upper floor stands back behind the parapet on both open sides.
      const upper: Vec2[] = [
        [252.9, -538.5],
        [259.25, -539.1],
        [259.1, -551.6],
        [257.9, -551.6],
        [257.85, -546.9],
        [251.55, -545.6],
      ]
      prism(k, upper, low - 0.05, back, wesleyBrick)
      lid(upper, back - 0.02, leadFlat)
      upper.forEach((a, i) => {
        const b = upper[(i + 1) % upper.length],
          w = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
          k.box(0, back + 0.05, -0.12, w + 0.08, 0.12, 0.36, pale)
          k.box(0, back - 0.16, 0.012, w, 0.05, 0.05, lead)
        })
      })
      // Stack with a moulded cap and two short pots.
      k.at(251.75, 0, -542.8, 0.28, () => {
        k.box(0, 8.4, 0, 0.78, 3.4, 0.98, 'brick:#b9a49c')
        for (const [y, w, d, h] of [
          [9.62, 0.86, 1.06, 0.07],
          [9.98, 0.86, 1.06, 0.07],
          [10.07, 0.94, 1.14, 0.12],
        ])
          k.box(0, y, 0, w, h, d, 'brick:#a08c86')
        k.box(0, 10.17, 0, 0.7, 0.1, 0.9, '#8c8072')
        for (const s of both) k.cyl(0, 10.34, s * 0.22, 0.14, 0.17, 0.26, '#a85a40', 8)
      })
    })
    return true
  },
}
export default model
