import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  boatDoor,
  boarding,
  flagpole,
  footing,
  lights,
  onPlan,
  railing,
  slab,
  spiral,
  stud,
  underside,
  yard,
  type RailLook,
} from '../regional/boathouseParts'
import { queensPlan, queensSpiral } from '../regional/boathousePlan'
import {
  coat,
  dim,
  flat,
  on,
  panel,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The boathouse which Queens’ and Magdalene Colleges share: three slated wings
// over a brick base, with the red boat shed to their left. The river front
// follows photographs of 3 June 2016 (https://www.geograph.org.uk/photo/5215730),
// 30 June 2017 (https://www.geograph.org.uk/photo/5626520), 29 August 2017
// (https://www.geograph.org.uk/photo/5633746) and 17 February 2019
// (https://www.geograph.org.uk/photo/6566957). The Environment Agency survey of
// 2022 gives the wings, which run back at a slant to the front, their ridges and
// the flat roofs between them. The windows of the inner sides and the whole
// rear are estimates.
const look: Look = {
  brick: coat('brick:#b28a62'),
  red: coat('brick:#a98058'),
  stone: '#8a7a66',
  frame: '#2a2c2f',
}
const black = '#26282b',
  cream = '#b9ae90',
  aged = '#8d8070',
  shed = '#d93421',
  slate = coat('slate:#77716c')
const slip = -0.42
/** Every wing slides this far to the left for each metre into the site. */
const { lean } = queensPlan
const front: Vec2 = [6.65, 36.38]
const beam: Vec2 = [2.42, 2.72],
  parapet = 4.42,
  terrace = 3.5,
  between = 3.72
type Wing = { l: number; r: number; ridge: number; top: number; eaves: number; back: number }
const wings: Wing[] = [
  { ...queensPlan.wings[0], ridge: 10, top: 7.8, eaves: 5.75 },
  { ...queensPlan.wings[1], ridge: 21.6, top: 8.1, eaves: 5.95 },
  { ...queensPlan.wings[2], ridge: 33.1, top: 7.75, eaves: 5.65 },
]
/** Overhang beside the ridge and in front of the gable. */
const over = 0.62,
  verge = 1.15

const at = (u: number, v: number): Vec2 => [u + lean * v, v]
const P = (u: number, v: number, y: number): Point => [u + lean * v, y, -v]
/** Height of the roof of a wing over a point of its front. */
const under = (g: Wing, u: number) =>
  u < g.ridge
    ? g.top - ((g.ridge - u) / (g.ridge - g.l + over)) * (g.top - g.eaves)
    : g.top - ((u - g.ridge) / (g.r - g.ridge + over)) * (g.top - g.eaves)

function wingRoof(k: Kit, g: Wing) {
  for (const [side, d] of [
    [g.l, -1],
    [g.r, 1],
  ]) {
    const tip = side + d * over
    slope(
      k,
      [
        P(tip, -verge, g.eaves),
        P(g.ridge, -verge, g.top),
        P(g.ridge, g.back + 0.4, g.top),
        P(tip, g.back + 0.4, g.eaves),
      ],
      slate
    )
    // Brown boards under the deep verge and the eaves.
    const low = (y: number) => y - 0.13
    underside(
      k,
      [
        P(tip, -verge, low(g.eaves)),
        P(g.ridge, -verge, low(g.top)),
        P(g.ridge, 0.02, low(g.top)),
        P(tip, 0.02, low(g.eaves)),
      ],
      aged
    )
    underside(
      k,
      [
        P(tip, 0, low(g.eaves)),
        P(side, 0, low(under(g, side))),
        P(side, g.back + 0.4, low(under(g, side))),
        P(tip, g.back + 0.4, low(g.eaves)),
      ],
      dim(aged, 0.8)
    )
    // Barge boards in two steps, dark over brown, on both gables.
    for (const [v, z] of [
      [-verge, 0],
      [g.back + 0.4, -0.05],
    ]) {
      const s = lean * v
      k.at(0, 0, -v + z, 0, () => {
        stud(k, [tip + s - d * 0.02, g.eaves - 0.02], [g.ridge + s, g.top - 0.02], 0.1, '#3b3a3a', 0.03, 0.07)
        stud(k, [tip + s, g.eaves - 0.15], [g.ridge + s, g.top - 0.15], 0.19, aged, 0, 0.06)
      })
    }
    // Ends of the purlins, painted red.
    for (const t of [0.28, 0.62, 0.95]) {
      const u = g.ridge + (tip - g.ridge) * t
      k.box(u - lean * verge, under(g, u) - 0.2, verge + 0.04, 0.085, 0.2, 0.05, '#a8442f')
    }
    // Gutter along the eaves.
    const run = g.back + verge
    k.at(...P(tip + d * 0.05, run / 2 - verge, g.eaves - 0.03), Math.atan2(1, lean), () =>
      k.box(0, 0, 0, Math.hypot(run, run * lean), 0.1, 0.11, black)
    )
  }
  k.rod(...P(g.ridge, -verge, g.top + 0.02), ...P(g.ridge, g.back + 0.4, g.top + 0.02), 0.075, '#5e5a57', 6)
}

/** Cream panels between black studs over a row of windows. */
function framedGable(k: Kit, g: Wing, from: number, to: number) {
  const [sill, head] = [parapet + 0.03, 5.5]
  k.at(0, 0, 0.0, 0, () => {
    const roofline = (u: number) => under(g, u) - 0.16
    const cut = [from, ...[g.ridge].filter((u) => u > from && u < to), to]
    for (let i = 1; i < cut.length; i++) {
      const [a, b] = [cut[i - 1], cut[i]]
      const [p, q] = [roofline(a), roofline(b)],
        low = Math.min(p, q)
      panel(k, a, b, sill, low, 0, flat(cream))
      k.tri([a, low, 0], [b, low, 0], p > q ? [a, p, 0] : [b, q, 0], cream)
    }
    const n = Math.round((to - from) / 0.95)
    for (let i = 0; i <= n; i++) {
      const u = from + ((to - from) * i) / n
      k.box(u, (sill + roofline(u)) / 2, 0.02, 0.09, roofline(u) - sill, 0.09, black)
      if (i < n)
        lights(k, u + (to - from) / n / 2, sill + 0.06, head, (to - from) / n - 0.08, [1, 1], black, {
          z: 0.012,
          edge: 0.05,
          glass: i % 3 ? 'glass:#56636a' : 'glass:#8b9698',
        })
    }
    k.box((from + to) / 2, head + 0.03, 0.03, to - from, 0.1, 0.1, black)
    k.box((from + to) / 2, sill + 0.02, 0.05, to - from + 0.1, 0.08, 0.14, black)
  })
}

function glazedGable(k: Kit, g: Wing) {
  // The clubroom between the two: glass from the deck to the roof with one pale panel.
  const [from, to] = [g.l, g.r]
  k.at(0, 0, -0.25, 0, () => {
    const roofline = (u: number) => under(g, u) - 0.16
    const [a, b] = [g.ridge - 0.5, g.ridge + 0.5]
    const pane = (l: number, r: number, tint: string, z: number) => {
      const [p, q] = [roofline(l), roofline(r)],
        low = Math.min(p, q)
      panel(k, l, r, terrace, low, z, flat(tint))
      k.tri([l, low, z], [r, low, z], p > q ? [l, p, z] : [r, q, z], tint)
    }
    pane(from, a, 'glass:#46535a', 0)
    pane(b, to, 'glass:#46535a', 0)
    pane(a, g.ridge, '#cfc29c', 0.01)
    pane(g.ridge, b, '#cfc29c', 0.01)
    const posts = [from + 0.06, from + 0.75, from + 1.55, a, b, to - 1.55, to - 0.75, to - 0.06]
    for (const u of posts) k.box(u, (terrace + roofline(u)) / 2, 0.03, 0.1, roofline(u) - terrace, 0.12, black)
    for (const [l, r] of [
      [from, a],
      [b, to],
    ]) {
      k.box((l + r) / 2, 5.75, 0.03, r - l, 0.09, 0.1, black)
      k.box((l + r) / 2, terrace + 0.08, 0.03, r - l, 0.16, 0.1, black)
      k.box((l + r) / 2, terrace + 1.02, 0.03, r - l, 0.05, 0.08, black)
    }
  })
  for (const [p, q] of [
    [at(from, 0.25), at(from, 0)],
    [at(to, 0), at(to, 0.25)],
  ])
    on(k, p, q, (w) => panel(k, 0, w, terrace, 5.9, 0, flat(black)))
}

const rails: RailLook = { bay: 1.7, bars: [0.5], thick: 0.045, tint: black }

function base(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const [l, r] = front
  type Way = { x: number; w: number; look: 'slant' | 'bars' }
  const ways: Way[] = [
    { x: 9.9, w: 3.25, look: 'slant' },
    { x: 15.9, w: 4.2, look: 'bars' },
    { x: 21.55, w: 3.05, look: 'slant' },
    { x: 27.2, w: 4.1, look: 'bars' },
    { x: 32.9, w: 3.25, look: 'slant' },
  ]
  const low = ways.map(({ x, w }) => footing(grade, x, w))
  wall(k, [l, 0], [r, 0], between, look, {
    base: foot,
    lights: ways.map(
      ({ x, w }, i): Light => ({
        x: x - l,
        w,
        low: low[i],
        top: beam[0],
        panes: 'open',
        head: 'none',
        deep: 0.14,
      })
    ),
    more: () => {
      ways.forEach(({ x, w, look }, i) =>
        boatDoor(k, x - l, low[i], beam[0], w, '#2b2c2e', {
          look,
          holes: look === 'slant' ? 1.45 : 0,
          z: -0.1,
          dark: 0.55,
        })
      )
      k.box((r - l) / 2, (beam[0] + beam[1]) / 2, 0.06, r - l - 0.1, beam[1] - beam[0], 0.14, black)
      // Black posts stand beside the piers.
      for (const u of [7.05, 13.05, 13.62, 18.3, 19.75, 23.45, 24.75, 29.5, 30.9, 36]) {
        const y = grade(u, -0.1)
        k.box(u - l, (y + beam[0]) / 2, 0.05, 0.1, beam[0] - y, 0.11, black)
      }
      // Oval window with a club badge as a plain disc.
      k.cyl(12.42 - l, 1.45, 0.01, 0.23, 0.23, 0.05, black, 18, Math.PI / 2)
      k.cyl(12.42 - l, 1.45, 0.022, 0.17, 0.17, 0.05, 'glass:#7d8a90', 18, Math.PI / 2)
      k.box(r - l - 0.35, 1.5, 0.01, 0.2, 0.3, 0.03, '#d8c23a')
      for (const u of [9.9, 21.55, 32.9]) k.box(u - l, beam[1] + 0.12, 0.12, 0.3, 0.13, 0.2, '#4a4540')
    },
  })
  // The parapet rises in front of the outer wings.
  for (const [a, b] of [
    [l, 13.75],
    [29.35, r],
  ])
    k.at(0, 0, 0, 0, () => {
      panel(k, a, b, between, parapet, 0, look.brick, a)
      k.box((a + b) / 2, parapet + 0.01, -0.1, b - a + 0.06, 0.09, 0.3, look.stone)
    })
  on(k, at(13.75, 0), at(13.75, 0.4), (w) => panel(k, 0, w, terrace, parapet, 0, look.brick))
  on(k, at(29.35, 0.4), at(29.35, 0), (w) => panel(k, 0, w, terrace, parapet, 0, look.brick))
  for (const [a, b] of [
    [13.75, wings[1].l - 0.1],
    [wings[1].r + 0.1, 29.35],
  ]) {
    k.box((a + b) / 2, between + 0.02, -0.1, b - a, 0.09, 0.3, look.stone)
    railing(k, [a + 0.05, between, 0.1], [b - 0.05, between, 0.1], { ...rails, high: 0.82, bars: [0.42] })
  }
}
/** The arms of the two colleges as plain quartered shields. */
function shield(k: Kit, u: number, y: number, [a, b, edge]: [string, string, string]) {
  const [w, h] = [0.56, 0.68]
  const line: Vec2[] = [
    [-w / 2, h / 2],
    [-w / 2, -h * 0.08],
    [-w * 0.28, -h * 0.36],
    [0, -h / 2],
    [w * 0.28, -h * 0.36],
    [w / 2, -h * 0.08],
    [w / 2, h / 2],
  ]
  for (let i = 1; i < line.length - 1; i++)
    k.tri(
      [u + line[0][0], y + line[0][1], 0.02],
      [u + line[i][0], y + line[i][1], 0.02],
      [u + line[i + 1][0], y + line[i + 1][1], 0.02],
      edge
    )
  for (const [s, t] of [
    [-1, 1],
    [1, -1],
    [1, 1],
    [-1, -1],
  ])
    k.box(u + s * w * 0.21, y + t * h * 0.17 + 0.05, 0.026, w * 0.38, h * 0.32, 0.012, s === -t ? a : b)
}

function balcony(k: Kit, grade: (u: number, v: number) => number) {
  const [a, b] = [18.35, 24.2],
    out = 1.35
  slab(k, [a + 0.02, b - 0.02], [0.02 - out, 0.25], terrace, 0.1, '#5a5c5e')
  slab(k, [a, b], [-out, -out + 0.1], terrace + 0.02, 0.34, black)
  for (const u of [a + 0.05, (a + b) / 2, b - 0.05])
    slab(k, [u - 0.05, u + 0.05], [-out, 0], terrace - 0.08, 0.26, black)
  const look: RailLook = { ...rails, bars: [0.35, 0.7], bay: 1.5 }
  railing(k, [a + 1.35, terrace, -out + 0.04], [b, terrace, -out + 0.04], look)
  railing(k, [b, terrace, -out + 0.04], [b, terrace, 0], look)
  railing(k, [a, terrace, -out + 0.04], [a, terrace, 0], look)
  const { u, v, r } = queensSpiral
  spiral(k, [u, v], [grade(u, v), terrace], r, [-0.3, Math.PI * 2.55], black, '#5d6062')
}

function backs(k: Kit, foot: number) {
  const { brick } = look
  const small = (x: number, w = 0.9, low = 4.5, top = 5.3): Light => ({
    x,
    w,
    low,
    top,
    panes: [1, 1],
    head: 'none',
  })
  wings.forEach((g, i) => {
    const h = under(g, g.l) - 0.1
    // The outer walls stand on the ground, the others on the flat roofs.
    const left = i ? terrace : foot,
      right = i === 2 ? foot : terrace
    const inner = [2.2, 6, 9.5, 13, 16.5]
    wall(k, at(g.l, g.back), at(g.l, i === 1 ? 0.25 : 0), h, look, {
      base: left,
      lights: inner.map((x) => small(x)),
      more: (w) => {
        if (i) k.box(w - 4.1, terrace + 1.03, 0.02, 0.92, 2.06, 0.05, '#3a332c')
        else for (const x of [4, 14]) downpipe(k, x, 5.6, foot + 0.3, black)
      },
    })
    wall(k, at(g.r, i === 2 ? 1.7 : i === 1 ? 0.25 : 0), at(g.r, g.back), h, look, {
      base: right,
      lights: inner.map((x) => small(x + 1)),
      more: () => {
        if (i !== 2) k.box(3.6, terrace + 1.03, 0.02, 0.92, 2.06, 0.05, '#3a332c')
      },
    })
    const tops: Vec2[] = [
      [0, h],
      [g.r - g.ridge, g.top - 0.1],
      [g.r - g.l, h],
    ]
    wall(k, at(g.r, g.back), at(g.l, g.back), tops, look, {
      base: foot,
      lights: [
        small(1.7, 1.1),
        small(g.r - g.l - 1.7, 1.1),
        { ...small(1.7, 1.1), low: 1.3, top: 2.3 },
        { ...small(g.r - g.l - 1.7, 1.1), low: 1.3, top: 2.3 },
      ],
    })
  })
  // Recessed corner of the east wing with its post.
  const g = wings[2]
  // Boards close it under the slates, at the level of those under the verge.
  const [inner, outer] = [under(g, 34.95) - 0.13, under(g, g.r) - 0.13]
  underside(
    k,
    [P(34.95, 0, inner), P(g.r, 0, outer), P(g.r, 1.75, outer), P(34.95, 1.75, inner)],
    dim(aged, 0.8)
  )
  on(k, at(34.95, 0), at(34.95, 1.7), (w) => panel(k, 0, w, parapet - 0.2, inner, 0, flat(cream)))
  on(k, at(34.95, 1.7), at(g.r, 1.7), (w) => {
    panel(k, 0, w, terrace, outer, 0, flat(black))
    k.tri([0, outer, 0], [w, outer, 0], [0, inner, 0], black)
    lights(k, w / 2, terrace + 0.1, 5.6, w - 0.1, [1, 1], black, { z: 0.01 })
  })
  k.box(g.r - 0.1, (parapet + 5.7) / 2, -0.1, 0.12, 5.75 - parapet, 0.12, black)
  on(k, at(g.r, 0), at(g.r, 1.75), (w) => panel(k, 0, w, foot, parapet, 0, brick))
  slope(
    k,
    [P(34.8, 0, terrace), P(g.r, 0, terrace), P(g.r, 1.7, terrace), P(34.8, 1.7, terrace)],
    flat('#7c7a76')
  )
  // Flat roofs between the wings, and the wall which closes them at the rear.
  for (const [a, b, v] of [
    [wings[0].r, wings[1].l, queensPlan.between[0]],
    [wings[1].r, wings[2].l, queensPlan.between[1]],
  ]) {
    slope(
      k,
      [P(a - 0.2, 0, terrace), P(b + 0.2, 0, terrace), P(b + 0.2, v, terrace), P(a - 0.2, v, terrace)],
      flat('#6c6a66')
    )
    wall(k, at(b, v), at(a, v), between, look, {
      base: foot,
      lights: [{ x: (b - a) / 2, w: 1.6, low: 1.3, top: 2.3, panes: [2, 1], head: 'none' }],
    })
    k.box(...P((a + b) / 2, v - 0.1, between + 0.02), b - a, 0.09, 0.3, look.stone)
    // Tables and benches stand on the terraces.
    const m = (a + b) / 2 + 0.6
    k.at(...P(m, 1.6, terrace), 0, () => {
      k.box(0, 0.72, 0, 1.6, 0.06, 0.7, '#5e4b39')
      for (const s of [-1, 1]) {
        k.box(0, 0.43, s * 0.65, 1.6, 0.05, 0.26, '#5e4b39')
        k.box(s * 0.6, 0.38, 0, 0.08, 0.72, 1.1, '#4e3f31')
      }
    })
  }
}

function boatShed(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  // The red shed: upright boards, open slats along the side and a grey sheet roof.
  const { l, r, back } = queensPlan.shed
  const [mid, side, top] = [(l + r) / 2, 2.72, 3.55]
  const y = grade(mid, -0.2)
  k.at(0, 0, 0, 0, () => {
    panel(k, l, r, foot, side, 0, flat(shed))
    k.tri([l, side, 0], [r, side, 0], [mid, top - 0.04, 0], shed)
    for (let u = l + 0.16; u < r; u += 0.165) {
      const h = side + (1 - Math.abs(u - mid) / (mid - l)) * (top - side) - 0.05
      k.box(u, (y + h) / 2, 0.004, 0.02, h - y, 0.014, dim(shed, 0.6))
    }
    for (const u of [l + 0.06, l + 0.95, r - 0.95, r - 0.06])
      k.box(u, (y + side) / 2, 0.02, 0.11, side - y, 0.05, dim(shed, 0.93))
    k.box(mid, y + 2.3, 0.02, r - l, 0.12, 0.05, dim(shed, 0.93))
    k.box(mid, (y + 2.2) / 2, 0.012, 0.03, 2.2, 0.03, '#7d2015')
  })
  for (const [a, b] of [
    [at(l, back), at(l, 0)],
    [at(r, 0), at(r, back)],
  ])
    on(k, a, b, (w) => {
      panel(k, 0, w, foot, side, -0.12, flat('#2c2320'))
      for (let x = 0.08; x < w; x += 0.3)
        k.box(x, (y + side - 0.1) / 2, -0.03, 0.12, side - 0.12 - y, 0.05, shed)
      for (const h of [0.3, 1.45, 2.55]) k.box(w / 2, h, -0.07, w, 0.12, 0.04, dim(shed, 0.8))
    })
  on(k, at(r, back), at(l, back), (w) => {
    boarding(k, 0, w, foot, side, 0, shed)
    k.tri([0, side, 0], [w, side, 0], [w / 2, top - 0.04, 0], shed)
  })
  for (const [u, d] of [
    [l, -1],
    [r, 1],
  ]) {
    const tip = u + d * 0.22,
      low = side - 0.12
    slope(
      k,
      [P(tip, -0.35, low), P(mid, -0.35, top), P(mid, back + 0.2, top), P(tip, back + 0.2, low)],
      coat('zinc:#a9aeb0')
    )
    underside(
      k,
      [P(tip, -0.35, low - 0.05), P(mid, -0.35, top - 0.05), P(mid, 0, top - 0.05), P(tip, 0, low - 0.05)],
      '#8d9294'
    )
    stud(k, [tip - lean * 0.35, low - 0.09], [mid - lean * 0.35, top - 0.09], 0.16, shed, 0.36, 0.05)
  }
}

const model: BuildingDetail = {
  id: 'w14020435',
  name: 'Queens’ and Magdalene Boathouse',
  aliases: ['Queens’ College Boathouse', 'Magdalene College Boathouse'],
  view: [634, -985.4, 625, -1038.5, 3.4],
  wall: look.brick.tint,
  roof: slate.tint,
  eaves: 5.5,
  mass(k, site) {
    onPlan(k, site, 3, slip, (grade) => {
      const foot = Math.min(-0.3, grade(front[0], -0.2), grade(front[1], -0.2), grade(20, -0.2)) - 0.25
      base(k, foot, grade)
      wings.forEach((g) => wingRoof(k, g))
      framedGable(k, wings[0], wings[0].l + 0.05, wings[0].r - 0.55)
      framedGable(k, wings[2], wings[2].l, 34.95)
      // Brick corner between the last window and the side wall
      const { r: edge } = wings[0],
        side = edge - 0.55
      const corner: Vec2[] = [
        [0, under(wings[0], side) - 0.16],
        [0.55, under(wings[0], edge) - 0.16],
      ]
      wall(k, at(side, 0), at(edge, 0), corner, look, { base: parapet - 0.02 })
      glazedGable(k, wings[1])
      backs(k, foot)
      balcony(k, grade)
      boatShed(k, foot, grade)
      shield(k, 10, 3.75, ['#3e63ad', '#e6e8ea', '#eceeef'])
      shield(k, 33, 3.72, ['#eceeef', '#4a7ac0', '#9fb6a8'])
      flagpole(k, 17.75, -0.45, grade(17.75, -0.45), 10.4)
      flagpole(k, 24.6, -0.3, 2.7, 10.4)
      // Finial of the middle gable and the aerial of the right one.
      k.box(wings[1].ridge - lean * verge, 8.35, verge, 0.07, 0.75, 0.07, black)
      k.cyl(...P(33.1, 1.5, 8.35), 0.018, 0.018, 1.2, '#9a9ea0', 5)
      k.box(...P(33.1, 1.5, 8.9), 1.3, 0.025, 0.025, '#9a9ea0', 0, 0.4)
      for (let i = 0; i < 5; i++)
        k.box(...P(32.6 + i * 0.25, 1.5 + (i - 2) * 0.1, 8.9), 0.02, 0.02, 0.55, '#9a9ea0', 0, 0.4)
      if (k.scope !== 'district') return
      // Fence between the shed and the brick wall, and the tarmac in front.
      on(k, at(4, queensPlan.fence), at(front[0], queensPlan.fence), (w) =>
        boarding(k, 0, w, foot, grade(5, 1.7) + 1.8, 0, '#7a5c43', 0.16)
      )
      yard(k, slip, [
        [-9, -1],
        [0, 0],
        [36.4, 0],
        [36.4, -10],
        [-9, -10],
      ])
      yard(k, slip, [
        [4, 0],
        [6.6, 0],
        [1.8, 13],
        [-0.8, 13],
      ])
    })
    return true
  },
}
export default model
