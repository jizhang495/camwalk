import { terrain, type Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { brick, tile } from '../regional/honeyHill'
import { arches, loggia } from '../regional/honeyHillPlan'
import { both, slope, stage, type Hole, type P2, type Stage, type V3 } from '../regional/laneStage'
import type { BuildingDetail } from './types'

// Flats for older residents on Honey Hill, C. J. Bourne, 1957 to 1959. Two storeys of
// brown brick under dark pantiles, with the same casements as the bungalows beside
// them, pale green shutters and three brick arches to the green.
// Cambridge 2000, Honey Hill, 16 April 2000 (long front, gable, dates and architect)
// https://www.geograph.org.uk/photo/843070 (13 June 2008), gable, balcony and lane side
// https://www.geograph.org.uk/photo/6875168 (21 June 2021), lane side from the green
// https://www.geograph.org.uk/photo/5998205 (11 December 2018), lane side from afar
//
// Openings of the front and the gable were read to about 0.2 m, of the lane side to
// about 0.5 m. Roofs and stacks follow the 1 m survey. No photograph shows the side
// to Honey Hill and the court behind, so their windows and doors are estimates.
//
// The frame runs along the long front from its left end, with z towards the green.
const white = '#f1efe8',
  sage = '#8fb39a',
  plinth = coat('brick:#835241').tint,
  dark = '#3b3431',
  iron = 'metal:#25272a',
  crest = 'slate:#6b5d57',
  concrete = 'stone:#a9a595',
  under = '#ddd9cc'

const eaves = 5.35,
  ridge = 7.95,
  depth = 7.7,
  axis = -depth / 2,
  long = 28,
  over = 0.32
const pitch = (ridge - eaves) / (depth / 2)
/** Heads of the upper windows stand above the edge of the roof. */
const head = 5.42

type Light = Hole & { shutters?: number[]; lights?: 1 | 2; hood?: boolean }

/** White casements: a light with a small vent over it beside a full light. */
function casement(k: Kit, { x, y, w, h }: Hole, n = 2, curtain = true, z = -0.05) {
  const edge = 0.06
  k.box(x, y + h / 2, z - 0.03, w, h, 0.012, 'glass:#5b6b74')
  for (const s of both) {
    k.box(x + s * (w / 2 - edge / 2), y + h / 2, z, edge, h, 0.08, white)
    k.box(x, y + h / 2 + s * (h / 2 - edge / 2), z, w - 2 * edge, edge, 0.08, white)
  }
  for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * (w - edge), y + h / 2, z, 0.085, h - 2 * edge, 0.076, white)
  const lit = (w - edge) / n
  for (let i = 0; i < n; i++) {
    const c = x + ((i + 0.5) / n - 0.5) * (w - edge)
    if (i % 2 === 0) k.box(c, y + h * 0.7, z + 0.004, lit - 0.03, 0.06, 0.07, white)
    if (curtain) k.box(c + (i % 2 ? 1 : -1) * lit * 0.24, y + h / 2, z - 0.022, lit * 0.36, h - 0.1, 0.004, i % 2 ? '#c9c8bd' : '#b9b9ae')
  }
  k.box(x, y - 0.02, z + 0.075, w + 0.06, 0.045, 0.2, white)
}

function shutter(k: Kit, x: number, y: number, h: number) {
  k.box(x, y + h / 2, 0.025, 0.62, h, 0.04, sage)
  for (const t of [0.04, 0.5, 0.96]) k.box(x, y + h * t, 0.05, 0.62, 0.09, 0.02, '#9dbfa7')
  for (const s of both) k.box(x + s * 0.27, y + h / 2, 0.05, 0.08, h, 0.02, '#9dbfa7')
  for (let i = 0; i < 16; i++) k.box(x, y + 0.13 + (i * (h - 0.2)) / 16, 0.048, 0.46, 0.012, 0.012, '#6f967c')
}

function rainpipe(k: Kit, x: number, top: number, foot: number) {
  k.rod(x, top, 0.24, x, top - 0.22, 0.07, 0.036, iron, 6)
  k.rod(x, top - 0.22, 0.07, x, foot, 0.07, 0.038, iron, 7)
  for (let y = foot + 0.5; y < top - 0.4; y += 1.7) k.box(x, y, 0.04, 0.12, 0.05, 0.07, iron)
}

/** Flat hood that carries the head of a window through the edge of the roof. */
function hood(k: Kit, x: number, w: number) {
  k.box(x, head + 0.05, 0.04, w + 0.34, 0.06, 0.78, 'metal:#4b4f52')
  k.box(x, head, 0.02, w + 0.2, 0.05, 0.7, white)
  for (const s of both) k.box(x + s * (w / 2 + 0.04), head - 0.16, 0.12, 0.04, 0.32, 0.28, white)
}

/** Lower red courses of a wall, up to one level line. */
function redFoot(k: Kit, w: number, foot: number, top: number, gaps: P2[] = []) {
  let at = -w / 2
  for (const [a, b] of [...gaps, [w / 2, w / 2]]) {
    if (a > at) {
      k.tri([at, foot, 0.006], [a, foot, 0.006], [a, top, 0.006], plinth)
      k.tri([at, foot, 0.006], [a, top, 0.006], [at, top, 0.006], plinth)
    }
    at = b
  }
}

function greenFront(s: Stage) {
  const { k } = s
  const upper: Light[] = [1.8, 5.75, 9.6, 13.4, 24.5].map((x) => ({ x, y: 3.66, w: 1.5, h: head - 3.68 })),
    lower: Light[] = [
      { x: 1.95, y: 0.72, w: 1.4, h: 1.72, shutters: [-1] },
      { x: 5.75, y: 0.72, w: 1.4, h: 1.72 },
      { x: 9.5, y: 0.72, w: 1.4, h: 1.72, shutters: [1] },
      { x: 13.4, y: 0.72, w: 1.4, h: 1.72, shutters: [-1, 1] },
      { x: 25.1, y: 0.8, w: 1.4, h: 1.64 },
    ]
  const band = { x: 19.15, y: 3.66, w: 5.3, h: head - 3.74, deep: 0.06 }
  const bays = arches.at.map((x) => ({ x, y: s.foot + 0.02, w: arches.wide, h: 2.4 - s.foot, deep: 0 }))
  // Openings rise past the eaves, so the wall steps up behind each head.
  const cut = [...upper, band].sort((a, b) => a.x - b.x)
  const top: P2[] = [
    [0, eaves],
    ...cut.flatMap(({ x, w }): P2[] => [
      [x - w / 2 - 0.06, eaves],
      [x - w / 2 - 0.06, head + 0.02],
      [x + w / 2 + 0.06, head + 0.02],
      [x + w / 2 + 0.06, eaves],
    ]),
    [long, eaves],
  ]
  s.wall({ a: [0, 0], b: [long, 0], top, tint: brick, holes: [...upper, ...lower, band, ...bays] }, (w, grade) => {
    k.at(-w / 2, 0, 0, 0, () => {
      upper.forEach((o, i) => {
        casement(k, o, 2, i % 2 === 0)
        hood(k, o.x, o.w)
      })
      for (const o of lower) {
        casement(k, o)
        for (const t of o.shutters ?? []) shutter(k, o.x + t * (o.w / 2 + 0.35), o.y, o.h)
      }
      // One frame of three casements with brown panels between them
      k.box(band.x, band.y + band.h / 2, -0.05, band.w, band.h, 0.02, white)
      for (const t of [-1, 0, 1]) casement(k, { x: band.x + t * 1.96, y: band.y, w: 1.36, h: band.h }, 2, true, 0)
      for (const t of both) k.box(band.x + t * 0.98, band.y + band.h / 2, -0.01, 0.58, band.h - 0.12, 0.05, '#5d4a3f')
      k.box(band.x, band.y + band.h - 0.04, 0, band.w, 0.1, 0.11, white)
      k.box(band.x, band.y + 0.02, 0.02, band.w + 0.06, 0.06, 0.16, white)
      k.box(band.x, head + 0.03, 0.02, band.w + 0.2, 0.06, 0.66, 'metal:#4b4f52')
      for (const x of [0.2, 3.8, 7.7, 11.6, 15.55, 23.1]) rainpipe(k, x, eaves - 0.2, grade(x - w / 2) - 0.05)
      // Gutter between the heads
      let from = 0.05
      for (const { x, w: wide } of [...cut, { x: long + 0.2, w: 0 }]) {
        const to = x - wide / 2 - 0.14
        k.rod(from, eaves - over * pitch - 0.03, over + 0.05, to, eaves - over * pitch - 0.03, over + 0.05, 0.055, iron, 7)
        from = x + wide / 2 + 0.14
      }
      k.box(8, 0.5, 0.012, 0.22, 0.14, 0.015, dark)
      // Arches of headers with a room behind them
      for (const o of bays) {
        arch(k, o.x)
        const [l, r] = [o.x - o.w / 2, o.x + o.w / 2],
          spring = 2.42 - arches.wide / 2
        for (const [x, t] of [
          [l, 1],
          [r, -1],
        ])
          k.box(x - t * 0.02, (s.foot + spring) / 2, -arches.wall / 2, 0.04, spring - s.foot, arches.wall - 0.004, brick)
      }
      room(s)
    })
  })
}

/** Round head of an arch, turned in a ring of headers. */
function arch(k: Kit, x: number) {
  const r = arches.wide / 2,
    spring = 2.42 - r,
    n = 16
  const at = (i: number): P2 => [x - r * Math.cos((i / n) * Math.PI), spring + r * Math.sin((i / n) * Math.PI)]
  for (let i = 0; i < n; i++) {
    const [[a, b], [c, d]] = [at(i), at(i + 1)],
      [s, e] = [(i / n) * Math.PI * r, ((i + 1) / n) * Math.PI * r]
    k.tri([a, b, 0], [c, d, 0], [c, 2.42, 0], brick)
    k.tri([a, b, 0], [c, 2.42, 0], [a, 2.42, 0], brick)
    // Courses of the underside run through the wall
    k.tri([c, d, 0], [a, b, 0], [a, b, -arches.wall], brick, [[0, e], [0, s], [arches.wall, s]])
    k.tri([c, d, 0], [a, b, -arches.wall], [c, d, -arches.wall], brick, [[0, e], [arches.wall, s], [arches.wall, e]])
  }
  const headers = 30
  for (let i = 0; i < headers; i++) {
    const t = ((i + 0.5) / headers) * Math.PI
    k.box(x - (r + 0.108) * Math.cos(t), spring + (r + 0.108) * Math.sin(t), 0, 0.074, 0.215, 0.018, ring[(i * 5) % 3], 0, 0, Math.PI / 2 - t)
  }
}
const ring = ['gault:#8b735a', 'gault:#7d6650', 'gault:#977d5f'].map((tint) => coat(tint).tint)

/** Loggia behind the arches, with the doors of two flats. */
function room(s: Stage) {
  const { k } = s,
    { from, to, deep, ceiling } = loggia
  const back = -deep,
    mid = (from + to) / 2,
    wide = to - from
  const y = s.ground(mid, -1),
    face = -arches.wall - 0.02
  k.box(mid, (s.foot + ceiling) / 2, back - 0.05, wide + 0.2, ceiling - s.foot, 0.1, brick)
  for (const [x, t] of [
    [from, -1],
    [to, 1],
  ])
    k.box(x + t * 0.05, (s.foot + ceiling) / 2, (back + face) / 2, 0.1, ceiling - s.foot, face - back, brick)
  k.box(mid, ceiling + 0.05, (back + face) / 2, wide + 0.2, 0.1, face - back, '#d9d6ca')
  // Inner faces of the piers and of the wall over the arches
  for (let i = 0; i < 2; i++) {
    const l = arches.at[i] + arches.wide / 2,
      r = arches.at[i + 1] - arches.wide / 2
    k.box((l + r) / 2, (s.foot + ceiling) / 2, face + 0.01, r - l, ceiling - s.foot, 0.02, brick)
  }
  k.box(mid, (2.42 + ceiling) / 2, face + 0.01, wide, ceiling - 2.42, 0.02, brick)
  if (k.scope === 'district')
    terrain(k, () => {
      const [a, b, c, d]: V3[] = [
        [from, 0.012, back],
        [from, 0.012, 0],
        [to, 0.012, 0],
        [to, 0.012, back],
      ]
      k.tri(a, b, c, 'pavement:#b9b3a6')
      k.tri(a, c, d, 'pavement:#b9b3a6')
    })
  for (const x of [arches.at[0], arches.at[2]]) {
    const g = s.ground(x, back + 0.3) + 0.04
    k.box(x, g + 1.02, back + 0.02, 1, 2.1, 0.06, white)
    k.box(x, g + 1, back + 0.05, 0.84, 2, 0.04, '#2d5275')
    k.box(x, g + 1.45, back + 0.075, 0.5, 0.72, 0.012, 'glass:#59666c')
    k.box(x + 0.32, g + 1, back + 0.08, 0.03, 0.13, 0.04, '#b6b4ae')
    k.box(x + (x > mid ? -0.72 : 0.72), g + 1.7, back + 0.05, 0.12, 0.2, 0.09, '#e9e6da')
  }
  casement(k, { x: mid, y: y + 0.95, w: 1.2, h: 1.1 }, 2, true, back + 0.04)
}

/** Gable to the green beside the lane, with the balcony. */
function balconyGable(s: Stage, a: P2, b: P2, lower: number, top: number) {
  const { k } = s
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    c = long / 2
  const upper: Hole[] = [
      { x: c - 1, y: 3.22, w: 0.66, h: 2.1 },
      { x: c, y: 3.22, w: 0.9, h: 2.1 },
      { x: c + 1, y: 3.22, w: 0.66, h: 2.1 },
    ],
    under: Hole[] = [-1.16, 0, 1.16].map((t) => ({ x: c + t, y: 1, w: 0.92, h: 1.62 }))
  s.wall({ a, b, top: [[0, lower], [c, top], [long, lower]], tint: brick, holes: [...upper, ...under] }, (w) => {
    redFoot(k, w, s.foot - 0.4, 0.62)
    k.at(-w / 2, 0, 0, 0, () => {
      for (const o of under) {
        light(k, o)
        k.box(o.x, o.y + o.h / 2 - 0.2, -0.074, o.w - 0.1, o.h - 0.5, 0.004, '#bcc5c6')
      }
      for (const o of upper) light(k, o)
      k.box(c, 0.8, 0.09, 3.7, 0.4, 0.16, '#2a5a4c')
      for (let i = 0; i < 40; i++) k.box(c + ((i + 0.5) / 40 - 0.5) * 3.68, 0.8, 0.174, 0.05, 0.38, 0.012, '#224c40')
      for (let i = 0; i < 17; i++) k.ball(c + (i - 8) * 0.2, 1.03 + (i % 3) * 0.02, 0.1, 0.08, 0.06, 0.06, i % 3 ? '#6b8a4e' : '#e8e6e0')
      // Concrete slab, iron rail with crossed bars, flat hood
      k.box(c, 3.1, 0.36, 3.3, 0.17, 0.74, concrete)
      k.box(c, 5.45, 0.24, 3.5, 0.1, 0.52, dark)
      k.box(c, 5.41, 0.24, 3.4, 0.03, 0.48, '#b7b3a5')
      const [y0, y1, z] = [3.2, 4.12, 0.68]
      k.box(c, y1, z, 3.22, 0.035, 0.035, iron)
      k.box(c, y0 + 0.07, z, 3.22, 0.022, 0.022, iron)
      const n = 7
      for (let i = 0; i <= n; i++) k.box(c + (i / n - 0.5) * 3.2, (y0 + y1) / 2, z, 0.022, y1 - y0, 0.022, iron)
      for (let i = 0; i < n; i++) {
        const l = c + (i / n - 0.5) * 3.2,
          p = 3.2 / n
        for (const t of [0.36, 0.64]) k.rod(l + p * (t < 0.5 ? 0.06 : 0.94), y1, z, l + p * t, y0 + 0.07, z, 0.007, iron, 4)
      }
      for (const t of both) {
        k.box(c + t * 1.6, y1, z / 2, 0.035, 0.035, z, iron)
        for (const v of [0.08, 0.3, 0.5]) k.box(c + t * 1.6, (y0 + y1) / 2, v, 0.02, y1 - y0, 0.02, iron)
      }
      for (const t of both) k.box(c + t * 0.62, 3.33, 0.5, 0.46, 0.2, 0.2, '#5b4a3c')
    })
  })
}
/** One tall light with a vent over it. */
function light(k: Kit, { x, y, w, h }: Hole) {
  const z = -0.05,
    edge = 0.065
  k.box(x, y + h / 2, z - 0.03, w, h, 0.012, 'glass:#6b7b84')
  for (const s of both) k.box(x + s * (w / 2 - edge / 2), y + h / 2, z, edge, h, 0.08, white)
  for (const t of [y + edge / 2, y + h - edge / 2, y + h * 0.76]) k.box(x, t, z, w - 2 * edge, edge, 0.076, white)
  k.box(x, y - 0.02, z + 0.075, w + 0.04, 0.045, 0.2, white)
}

/** Lane side: small lights below and a long band under the eaves. */
function laneSide(s: Stage, a: P2, b: P2, top: number) {
  const { k } = s
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const at = (d: number) => w - d // metres from the corner by the green
  const small: Hole[] = [2.5, 4.4, 6.5, 8.6].map((d) => ({ x: at(d), y: 1.42, w: 0.95, h: 1.18 })),
    far: Hole[] = [
      { x: 1.7, y: 1.42, w: 1.2, h: 1.18 },
      { x: 4.6, y: 1.42, w: 0.95, h: 1.18 },
      { x: 1.7, y: 3.72, w: 1.2, h: 1.28 },
      { x: 4.6, y: 3.72, w: 0.95, h: 1.28 },
    ]
  const band = { x: at(5.3), y: 3.72, w: 7.2, h: 1.42, deep: 0.05 }
  s.wall({ a, b, top, tint: brick, holes: [...small, ...far, band] }, (w, grade) => {
    redFoot(k, w, s.foot - 0.4, 0.62)
    k.at(-w / 2, 0, 0, 0, () => {
      for (const o of [...small, ...far]) casement(k, o)
      k.box(band.x, band.y + band.h / 2, -0.04, band.w, band.h, 0.02, white)
      for (let i = 0; i < 6; i++) casement(k, { x: band.x + (i - 2.5) * 1.2, y: band.y, w: 1.1, h: band.h }, 2, i % 2 === 0, 0)
      for (const d of [1.05, 9.7]) rainpipe(k, at(d), top - 0.2, grade(at(d) - w / 2) - 0.05)
      for (const d of [1.4, 9.4]) k.box(at(d), 1.05, 0.05, 0.16, 0.28, 0.08, '#dcdad2')
    })
  })
}

function plain(s: Stage, a: P2, b: P2, top: number | P2[], windows: Hole[], doors: number[] = [], pipes: number[] = []) {
  const { k } = s
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [dx, dz] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
  const entries = doors.map((x) => {
    const g = s.ground(a[0] + dx * x - dz * 0.3, a[1] + dz * x + dx * 0.3) + 0.05
    return { x, y: g, w: 0.96, h: Math.max(1.95, 2.62 - g), deep: 0.14 }
  })
  s.wall({ a, b, top, tint: brick, holes: [...windows, ...entries] }, (w, grade) =>
    k.at(-w / 2, 0, 0, 0, () => {
      for (const o of windows) casement(k, o, o.w > 1 ? 2 : 1)
      for (const { x, y, h } of entries) {
        for (const t of both) k.box(x + t * 0.445, y + h / 2, -0.09, 0.07, h, 0.08, white)
        k.box(x, y + h - 0.035, -0.09, 0.82, 0.07, 0.08, white)
        k.box(x, y + h / 2 - 0.04, -0.11, 0.82, h - 0.08, 0.04, '#2d5275')
        k.box(x, y + h * 0.68, -0.086, 0.46, h * 0.36, 0.012, 'glass:#59666c')
        k.box(x + 0.3, y + 1, -0.075, 0.03, 0.13, 0.04, '#b6b4ae')
        k.box(x, y - 0.045, 0.1, 1.2, 0.12, 0.5, concrete)
        k.box(x, y + h + 0.16, 0.32, 1.5, 0.09, 0.66, concrete)
      }
      for (const x of pipes) rainpipe(k, x, eaves - 0.2, grade(x - w / 2) - 0.05)
    })
  )
}

function stackAt(k: Kit, x: number, z: number, base: number, yaw = 0) {
  k.at(x, 0, z, yaw, () => {
    const top = base + 1.45
    k.box(0, (base - 0.7 + top) / 2, 0, 0.98, top - base + 0.7, 0.76, brick)
    k.box(0, top - 0.02, 0, 1.06, 0.12, 0.84, coat('gault:#80705c').tint)
    k.box(0, top + 0.05, 0, 0.94, 0.06, 0.7, concrete)
    k.cyl(-0.2, top + 0.2, 0, 0.09, 0.11, 0.3, '#d8d2c4', 8)
    k.cyl(0.18, top + 0.16, 0, 0.09, 0.11, 0.22, '#b98b6a', 8)
    k.box(0, base - 0.08, 0, 1.06, 0.1, 0.9, 'metal:#8b9092')
  })
}

function roofs(s: Stage, p: P2[]) {
  const { k } = s
  const up = ([x, z]: P2, y: number): V3 => [x, y, z]
  // Wing beside the lane, a gable at each end
  const side = { eaves: 5.2, ridge: 8.05 }
  const [l0, l1, r1, r0] = [p[9], p[0], p[1], p[8]] // back and front on the lane, front and back inside
  const mid = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const [f, g] = [mid(l1, r1), mid(l0, r0)]
  const len = Math.hypot(f[0] - g[0], f[1] - g[1]),
    ax: P2 = [(f[0] - g[0]) / len, (f[1] - g[1]) / len],
    side0: P2 = [(l1[0] - r1[0]) / 8.42, (l1[1] - r1[1]) / 8.42]
  const fall = (side.ridge - side.eaves) / 4.2
  const go = (q: P2, along: number, out: number): P2 => [q[0] + ax[0] * along + side0[0] * out, q[1] + ax[1] * along + side0[1] * out]
  const low = side.eaves - over * fall
  slope(k, [up(go(l0, -0.1, over), low), up(go(l1, 0.1, over), low), up(go(f, 0.1, 0), side.ridge), up(go(g, -0.1, 0), side.ridge)], tile, under)
  slope(k, [up(go(r0, -0.1, -over), low), up(go(g, -0.1, 0), side.ridge), up(go(f, 0.1, 0), side.ridge), up(go(r1, 0.1, -over), low)], tile, under)
  k.rod(...up(go(f, 0.12, 0), side.ridge), ...up(go(g, -0.12, 0), side.ridge), 0.1, crest, 7)
  for (const [a, b, o] of [
    [l0, l1, 1],
    [r0, r1, -1],
  ] as const)
    k.rod(...up(go(a, -0.1, o * (over + 0.05)), low - 0.03), ...up(go(b, 0.1, o * (over + 0.05)), low - 0.03), 0.055, iron, 7)
  // Pale verge along both gables
  for (const q of [0.11, -0.11 - 0]) {
    const [a, b, c] = q > 0 ? [l1, f, r1] : [l0, g, r0]
    for (const [m, o] of [
      [a, 1],
      [c, -1],
    ] as const)
      k.rod(...up(go(m, q, o * over), low + 0.02), ...up(go(b, q, 0), side.ridge + 0.02), 0.05, '#cfc9ba', 5)
  }
  stackAt(k, ...go(f, -2.7, 0), side.ridge, Math.atan2(-ax[1], ax[0]))

  // Long range. Its front stops behind the head of every upper window.
  const y = (z: number) => eaves + pitch * -z
  const edge = eaves - over * pitch,
    end = long + 0.1
  const heads: [number, number][] = [1.8, 5.75, 9.6, 13.4].map((x) => [x - 0.86, x + 0.86])
  heads.push([16.44, 21.86], [24.5 - 0.86, 24.5 + 0.86])
  let from = -0.2
  const strip = (a: number, b: number, z: number) => slope(k, [[a, y(z), z], [b, y(z), z], [b, ridge, axis], [a, ridge, axis]], tile, under)
  for (const [a, b] of heads) {
    strip(from, a, over)
    strip(a, b, -0.2)
    from = b
  }
  strip(from, end, over)
  slope(k, [[-0.2, eaves, 0], [-0.2, ridge, axis], [-4.1, ridge, axis]], tile)
  k.rod(-4.1, ridge, axis, end, ridge, axis, 0.1, crest, 7)
  const wing = 24,
    court = 19.7,
    far = p[4][1] - 0.1,
    back = -depth
  const lowBack = eaves - over * pitch
  // Slope to the court, between the valleys to both wings
  slope(k, [[-0.35, eaves, back], [-4.1, ridge, axis], [wing, ridge, axis], [court, eaves, back], [court, lowBack, back - over], [-0.35, lowBack, back - over]], tile, under)
  slope(k, [[wing, ridge, axis], [end, ridge, axis], [end, eaves, back]], tile, under)
  // Wing beside Honey Hill
  const w0 = court - over,
    w1 = long - 0.12 + over
  slope(k, [[wing, ridge, axis], [wing, ridge, far], [w0, lowBack, far], [w0, lowBack, back - over], [court, eaves, back]], tile, under)
  slope(k, [[wing, ridge, axis], [end, eaves, back], [w1, lowBack, back - 0.2], [w1, lowBack, far], [wing, ridge, far]], tile, under)
  k.rod(wing, ridge, axis, wing, ridge, far, 0.1, crest, 7)
  k.rod(w0 - 0.05, lowBack - 0.03, back - over, w0 - 0.05, lowBack - 0.03, far, 0.055, iron, 6)
  k.rod(w1 + 0.05, lowBack - 0.03, back - 0.2, w1 + 0.05, lowBack - 0.03, far, 0.055, iron, 6)
  k.rod(-0.35, lowBack - 0.03, back - over - 0.05, w0, lowBack - 0.03, back - over - 0.05, 0.055, iron, 6)
  for (const x of [6.6, 14.1, 25.3]) stackAt(k, x, axis - 0.1, ridge)
  stackAt(k, wing - 0.3, -12.9, ridge - 0.1, Math.PI / 2)
}

const model: BuildingDetail = {
  id: 'w146626442',
  name: 'Honey Hill flats',
  view: [-260.8, -745.2, -268.6, -760.4, 3.2],
  wall: brick,
  roof: tile,
  eaves,
  mass(k, site) {
    stage(k, site, 2, 13, (s) => {
      const p = site.points.map(s.local)
      const mid = (w: number, low: number, top: number): P2[] => [[0, low], [w / 2, top], [w, low]]
      greenFront(s)
      balconyGable(s, p[0], p[1], 5.2, 8.05)
      laneSide(s, p[9], p[0], 5.2)
      plain(s, p[1], p[2], 5.3, [])
      const pair = (x: number, w = 1.4): Hole[] => [
        { x, y: 1.5, w, h: 1.15 },
        { x, y: 3.7, w, h: 1.4 },
      ]
      // The first part of this side is the gable of the long range.
      plain(s, p[3], p[4], [[0, eaves], [-axis, ridge], [depth, eaves], [15.9, eaves]], [...pair(2.2), ...pair(5.4), ...pair(10.2), ...pair(13.6)], [], [7.8, 15.6])
      plain(s, p[4], p[5], mid(8.1, eaves, ridge), pair(4.05, 1.9))
      plain(s, p[5], p[6], eaves, [...pair(2), { x: 5.8, y: 3.7, w: 1.4, h: 1.4 }], [5.8], [0.3])
      plain(s, p[6], p[7], eaves, [2, 6, 10, 14, 18].flatMap((x, i) => (i % 2 ? [{ x, y: 3.7, w: 1.4, h: 1.4 }] : pair(x))), [6, 14], [4, 12, 19.8])
      plain(s, p[7], p[8], 5.2, [...pair(1.7), ...pair(4.8, 0.95)], [], [6.2])
      plain(s, p[8], p[9], mid(8.1, 5.2, 8.05), pair(4.05, 1.9))
      roofs(s, p)
    })
    return true
  },
}
export default model
