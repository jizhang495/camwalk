import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { concrete, joints, trim } from '../regional/belvoirBoats'
import { catharine, catharineFence, catharinePole, catharineSpiral } from '../regional/belvoirBoatsPlan'
import {
  boatDoor,
  footing,
  lights,
  onPlan,
  slab,
  spiral,
  stud,
  underside,
  yard,
} from '../regional/boathouseParts'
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
import { sheet } from '../regional/homeFinish'
import { pantiles } from '../regional/memorialCourt'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// St Catharine’s College Boathouse, which was built for Third Trinity: white
// walls on a black plinth, an open loggia under a pyramid of orange pantiles,
// claret lines and a pediment round the shutter, and a black spiral stair. A
// younger range with a metal roof stands behind it and a low wing at its side.
// The front follows photographs of 10 January 2015
// (https://www.geograph.org.uk/photo/4339409), 8 April 2016
// (https://www.geograph.org.uk/photo/5102313), 21 April 2017
// (https://www.geograph.org.uk/photo/5368464) and 28 August 2018
// (https://www.geograph.org.uk/photo/5999889). The right side follows
// 15 March 2014 (https://www.geograph.org.uk/photo/3964368), and the left side
// 21 September 2015 (https://www.geograph.org.uk/photo/4700320), where it is
// small. The Environment Agency survey gives both roofs and the wing. The rear
// wall and the inner parts of the left side are estimates.
const cream = coat('render:#ece6d3'),
  look: Look = { brick: cream, red: cream, stone: '#e7e2d3' }
const black = '#26272a',
  claret = '#5f2033',
  shutter = '#642439',
  brown = '#5c3f2c',
  gold = '#d8b04a',
  metal = '#aab0b3',
  tile = 'pantile:#d07b56',
  crest = '#8f4a33'
/** Level of the concrete at the doors, counted from the foundation. */
const slip = -0.23
const { l, m, r, face, joint, back } = catharine
const sill = 4.38,
  deck = 3.25,
  /** Wall behind the loggia. */
  inner = face + 1.2,
  beam = 5.42,
  over = 0.55,
  low = 5.6,
  apex = 8.98,
  mid = (l + m) / 2
const wing = 3.41
const rear = { front: 5.98, ridge: 7.4, at: 17.1, back: 6.52 }
const P = (u: number, v: number, y: number): Point => [u, y, -v]

function front(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const door = { u: 5.69, w: 3.43, top: 2.46 }
  const base = footing((x, v) => grade(x, v + face), door.u, door.w)
  const open = (x: number, w: number, low: number, top: number): Light => ({
    x,
    w,
    low,
    top,
    panes: 'open',
    head: 'none',
    deep: 0.22,
  })
  // The wall ends as a parapet in front of the loggia, with a gap for the stair.
  const gate: Vec2 = [8.66, 9.5]
  wall(k, [l, face], [gate[0], face], sill, look, {
    base: foot,
    lights: [open(door.u - l, door.w, base, door.top)],
  })
  wall(k, [gate[0], face], [gate[1], face], deck, look, { base: foot })
  wall(k, [gate[1], face], [m, face], sill, look, { base: foot })
  k.at(0, 0, -face, 0, () => {
    boatDoor(k, door.u, base, door.top, door.w, shutter, { look: 'roller', z: -0.18, dark: 0.76 })
    // A small door is let into the right side of the shutter.
    const d = door.u + door.w / 2 - 0.29
    for (const s of [-1, 1]) k.box(d + s * 0.24, base + 0.86, -0.15, 0.03, 1.62, 0.05, dim(shutter, 1.12))
    for (const y of [base + 0.06, base + 1.66]) k.box(d, y, -0.15, 0.5, 0.03, 0.05, dim(shutter, 1.12))
    k.box(d - 0.17, base + 0.85, -0.12, 0.05, 0.12, 0.04, '#b9b6ae')
    for (const [a, b] of [
      [l, door.u - door.w / 2],
      [door.u + door.w / 2, m],
    ])
      trim(k, [a - (a === l ? 0.02 : 0), b], [foot, 0.6], black, 0.01, 0.06)
    // The claret line runs along the wall, up beside the shutter and over it.
    const line = 0.065,
      [p, q] = [3.61, 7.75],
      [y0, y1] = [0.92, 2.76]
    trim(k, [l, p + line], [y0, y0 + line], claret, 0.006, 0.03)
    trim(k, [q - line, catharineSpiral.u + 0.62], [y0, y0 + line], claret, 0.006, 0.03)
    trim(k, [p, p + line], [y0, y1], claret, 0.006, 0.03)
    trim(k, [q - line, q], [y0, y1], claret, 0.006, 0.03)
    trim(k, [p, q], [y1 - line, y1], claret, 0.006, 0.03)
    // Pediment with a block in the middle, which carries the wheel on a black shield.
    const c = 5.68
    const face3 = (points: Vec2[], z: number, tint: string) => {
      for (let i = 2; i < points.length; i++)
        k.tri([...points[0], z], [...points[i - 1], z], [...points[i], z], tint)
    }
    for (const s of [-1, 1]) {
      const wing: Vec2[] = [
        [c + s * 1.63, y1 - 0.03],
        [c, y1 - 0.03],
        [c, 3.19],
        [c + s * 0.36, 3.16],
        [c + s * 1.5, 2.86],
        [c + s * 1.63, 2.86],
      ]
      face3(s < 0 ? wing : wing.reverse(), 0.036, claret)
      stud(k, [c + s * 1.52, 2.86], [c + s * 0.34, 3.17], 0.05, dim(claret, 1.25), 0.03, 0.04)
      k.box(c + s * 1.57, 2.79, 0.02, 0.14, 0.17, 0.04, claret)
    }
    k.box(c, 2.97, 0.03, 0.7, 0.66, 0.07, claret)
    face3(
      [
        [c - 0.35, 2.64],
        [c, 2.55],
        [c + 0.35, 2.64],
      ],
      0.06,
      claret
    )
    face3(
      [
        [c, 2.77],
        [c + 0.12, 2.86],
        [c + 0.15, 3.14],
        [c - 0.15, 3.14],
        [c - 0.12, 2.86],
      ],
      0.068,
      '#17181a'
    )
    wheel(k, c, 2.99, 0.072, 0.115)
    // Brass plate, lamp and the coping over all.
    k.box(3.09, 1.44, 0.02, 0.45, 0.34, 0.04, '#a58a48')
    k.box(3.09, 1.53, 0.043, 0.07, 0.08, 0.008, '#4b3a1c')
    k.ball(9.72, 2.8, 0.07, 0.13, 0.13, 0.09, '#e3e4df')
    for (const [a, b] of [
      [l - 0.03, gate[0]],
      [gate[1], m + 0.03],
    ])
      k.box((a + b) / 2, sill + 0.03, -0.06, b - a, 0.07, 0.24, black)
  })
  for (const [u, s] of [
    [gate[0], 1],
    [gate[1], -1],
  ])
    k.box(u - s * 0.012, (deck + sill) / 2, -face - 0.06, 0.03, sill - deck, 0.14, '#dcd6c4')
}

/** The gold wheel of Saint Catharine: eight spokes with curved blades on the rim. */
function wheel(k: Kit, x: number, y: number, z: number, r: number) {
  k.cyl(x, y, z, r, r, 0.02, gold, 16, Math.PI / 2)
  k.cyl(x, y, z + 0.004, r * 0.72, r * 0.72, 0.02, '#17181a', 16, Math.PI / 2)
  for (let i = 0; i < 4; i++) k.box(x, y, z + 0.012, r * 1.5, r * 0.14, 0.014, gold, 0, 0, (i * Math.PI) / 4)
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4
    k.box(
      x + Math.cos(t) * r * 1.08,
      y + Math.sin(t) * r * 1.08,
      z,
      r * 0.3,
      r * 0.22,
      0.02,
      gold,
      0,
      0,
      t + 0.7
    )
  }
  k.cyl(x, y, z + 0.014, r * 0.24, r * 0.24, 0.02, gold, 10, Math.PI / 2)
}

function loggia(k: Kit) {
  // Floor, back wall and the glazed doors to the club room.
  slope(k, [P(l, face, deck), P(m, face, deck), P(m, inner, deck), P(l, inner, deck)], flat('#8e8a80'))
  wall(k, [l + 0.02, inner], [m - 0.02, inner], beam, look, { base: deck })
  k.at(5.85, 0, -inner, 0, () => {
    k.box(0, deck + 1.02, 0.02, 1.46, 2.04, 0.09, claret)
    for (const s of [-1, 1]) {
      k.box(s * 0.34, deck + 1, 0.05, 0.62, 1.94, 0.05, dim(claret, 0.8))
      lights(k, s * 0.34, deck + 0.7, deck + 1.88, 0.52, [2, 3], claret, {
        z: 0.08,
        bar: 0.035,
        glass: 'glass:#5b6468',
      })
    }
  })
  // The inside of the parapet, and black posts under the eaves.
  k.at(0, 0, -face - 0.13, 0, () => {
    for (const [a, b] of [
      [8.66, l],
      [m, 9.5],
    ])
      on(k, [a, 0], [b, 0], (w) => panel(k, 0, w, deck, sill, 0, cream))
  })
  const posts = [l + 0.1, 3.18, 4.85, 6.52, 8.2, m - 0.1]
  for (const u of posts) k.box(u, (sill + beam) / 2, -face - 0.08, 0.15, beam - sill, 0.15, black)
  for (const u of [l + 0.1, m - 0.1])
    for (const v of [face + 0.62, inner]) k.box(u, (sill + beam) / 2, -v, 0.15, beam - sill, 0.15, black)
  slab(k, [l, m], [face, face + 0.16], beam + 0.06, 0.12, black)
  slab(k, [l, m], [face, inner], beam + 0.05, 0.03, '#3b2d30')
  // Pipes come down from the gutter at both ends of the wall.
  for (const [u, s] of [
    [l + 0.42, 1],
    [m - 0.42, -1],
  ]) {
    k.rod(u - s * 0.4, 5.32, -inner + 0.12, u, 5.05, -inner + 0.12, 0.04, black, 6)
    k.rod(u, 5.05, -inner + 0.12, u, deck, -inner + 0.12, 0.04, black, 6)
  }
}

/** Upper windows with leaded panes, two lights at a time between black posts. */
function strip(
  k: Kit,
  from: number,
  to: number,
  count: number,
  [y0, y1]: Vec2,
  frame: string,
  glass: string,
  down = 3
) {
  const each = (to - from) / count
  for (let i = 0; i < count; i++)
    lights(k, from + (i + 0.5) * each, y0, y1, each - 0.09, [2, down], frame, {
      z: 0.02,
      bar: 0.028,
      edge: 0.06,
      glass,
    })
  for (let i = 0; i <= count; i++) k.box(from + i * each, (y0 + y1) / 2, 0.04, 0.11, y1 - y0, 0.12, frame)
  for (const y of [y0 - 0.03, y1 + 0.03]) k.box((from + to) / 2, y, 0.05, to - from + 0.1, 0.09, 0.14, frame)
}

function sides(k: Kit, foot: number) {
  const amber = 'glass:#7d6f55'
  for (const side of [0, 1]) {
    // The left side stands on the grass. The right one rises from the roof of the wing.
    const u = side ? m : l
    const run = (a: number, b: number): [Vec2, Vec2] =>
      side
        ? [
            [u, a],
            [u, b],
          ]
        : [
            [u, b],
            [u, a],
          ]
    const base = side ? wing - 0.25 : foot
    on(k, ...run(face, joint), (w) => {
      const at = (v: number) => (side ? v - face : joint - v)
      panel(k, 0, w, base, sill, 0, cream)
      const [a, b] = [at(inner), at(joint)].sort((p, q) => p - q)
      panel(k, a, b, sill, beam + 0.1, -0.02, flat('#3a3536'))
      strip(k, a + 0.1, b - 0.15, 9, [sill + 0.12, beam - 0.08], black, amber)
      k.box(w / 2, sill + 0.03, 0, w, 0.07, 0.2, black)
      if (!side) {
        trim(k, [0, w], [foot, 0.62], black, 0.01, 0.05)
        trim(k, [w - 0.6, w], [0.92, 0.985], claret, 0.006, 0.03)
        downpipe(k, at(8.6), beam, 0.5, black)
      }
    })
    // Gable of the metal range with one long strip of windows.
    on(k, ...run(joint, back), (w) => {
      const at = (v: number) => (side ? v - joint : back - v)
      const tops: Vec2[] = [
        [at(joint), rear.front],
        [at(rear.at), rear.ridge],
        [at(back), rear.back],
      ]
      if (!side) tops.reverse()
      const level = Math.min(rear.front, rear.back)
      panel(k, 0, w, base, level, 0, cream)
      const top: Vec2[] = [
        [0, level],
        [w, level],
        ...tops
          .slice()
          .reverse()
          .filter((p) => p[1] > level + 0.01),
      ]
      for (let i = 2; i < top.length; i++) k.tri([...top[0], 0], [...top[i - 1], 0], [...top[i], 0], cream.tint)
      const [a, b] = [at(joint + 0.55), at(back - 0.35)].sort((p, q) => p - q)
      strip(k, a, b, 8, [4.25, 5.3], side ? brown : claret, side ? amber : 'glass:#59565a', 2)
      const g = at(back - 1.6)
      k.box(g, 6.2, 0.02, 0.14, 0.3, 0.04, '#4a4a48')
      for (const [i, j] of [
        [0, 1],
        [1, 2],
      ])
        stud(k, [tops[i][0], tops[i][1] - 0.05], [tops[j][0], tops[j][1] - 0.05], 0.13, '#d9d9d4', 0.03, 0.06)
      if (!side) {
        trim(k, [0, w], [foot, 0.9], black, 0.01, 0.05)
        downpipe(k, w - 0.2, 5.8, 0.6, black)
      }
    })
  }
  wall(k, [m, back], [l, back], rear.back, look, {
    base: foot,
    lights: [2.2, 6.4].map((x) => ({
      x,
      w: 2.2,
      low: 4.2,
      top: 5.2,
      panes: 'open' as const,
      head: 'none' as const,
    })),
    more: (w) => {
      for (const x of [2.2, 6.4]) lights(k, x, 4.2, 5.2, 2.2, [4, 1], brown, { z: -0.07 })
      trim(k, [0, w], [foot, 0.95], black, 0.01, 0.05)
      // Doors for boats, as a guess.
      const [y, x] = [0.62, w / 2]
      boatDoor(k, x, y, 3.05, 3.2, black, { z: 0.03 })
      downpipe(k, 0.3, rear.back - 0.1, 0.7, black)
    },
  })
}

function roofs(k: Kit) {
  const [a, b, v0, v1] = [l - over, m + over, face - over, joint]
  // The pyramid. Its four corners lie level, and the rear slope ends at the metal range.
  const top = P(mid, (v0 + v1) / 2, apex)
  const ring = [P(a, v0, low), P(b, v0, low), P(b, v1, low), P(a, v1, low)]
  ring.forEach((p, i) => pantiles(k, [p, ring[(i + 1) % 4], top], tile))
  for (const p of ring) k.rod(p[0], p[1] + 0.05, p[2], top[0], top[1] + 0.05, top[2], 0.115, crest, 6)
  k.ball(top[0], top[1] + 0.06, top[2], 0.16, 0.14, 0.16, crest)
  // Claret boards and black gutters under the tiles.
  const y = low - 0.13
  k.box((a + b) / 2, y, -v0 - 0.03, b - a - 0.04, 0.21, 0.05, claret)
  k.box((a + b) / 2, low - 0.035, -v0 + 0.03, b - a + 0.1, 0.08, 0.1, black)
  for (const [u, s] of [
    [a, -1],
    [b, 1],
  ]) {
    k.box(u - s * 0.03, y, -(v0 + v1) / 2, 0.05, 0.21, v1 - v0 - 0.04, claret)
    k.box(u + s * 0.03, low - 0.035, -(v0 + v1) / 2, 0.1, 0.08, v1 - v0 + 0.1, black)
  }
  const under = low - 0.2
  underside(k, [P(a, v0, under), P(b, v0, under), P(b, v1, under), P(a, v1, under)], dim(claret, 0.72))
  // Metal roof of the younger range, with standing seams.
  const [p, q] = [l - 0.12, m + 0.12]
  const end = back + 0.2,
    drop = rear.back - ((rear.ridge - rear.back) / (back - rear.at)) * 0.2
  const finish = coat('zinc:' + metal)
  slope(
    k,
    [
      P(p, joint - 0.05, rear.front),
      P(q, joint - 0.05, rear.front),
      P(q, rear.at, rear.ridge),
      P(p, rear.at, rear.ridge),
    ],
    finish
  )
  slope(k, [P(p, rear.at, rear.ridge), P(q, rear.at, rear.ridge), P(q, end, drop), P(p, end, drop)], finish)
  on(k, [p, joint - 0.05], [q, joint - 0.05], (w) => panel(k, 0, w, low - 0.3, rear.front, 0, flat('#8e9497')))
  k.at(0, 0, 0, Math.PI / 2, () => {
    const n = 20
    for (let i = 0; i <= n; i++) {
      const u = p + ((q - p) * i) / n
      for (const [s, t] of [
        [
          [joint, rear.front],
          [rear.at, rear.ridge],
        ],
        [
          [rear.at, rear.ridge],
          [end, drop],
        ],
      ] as [Vec2, Vec2][])
        stud(k, [s[0], s[1] + 0.02], [t[0], t[1] + 0.02], 0.045, dim(metal, 0.86), u, 0.03)
    }
  })
  k.box((p + q) / 2, rear.ridge + 0.03, -rear.at, q - p, 0.05, 0.3, dim(metal, 0.9))
  k.box((p + q) / 2, drop - 0.06, -end - 0.05, q - p, 0.12, 0.12, black)
}

function lowWing(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const door = 11.75,
    wide = 1.76,
    y = footing((x, v) => grade(x, v + face), door, wide)
  wall(k, [m, face], [r, face], wing, look, {
    base: foot,
    lights: [{ x: door - m, w: wide, low: y, top: 2.15, panes: 'open', head: 'none', deep: 0.12 }],
    more: (w) => {
      const x = door - m
      boatDoor(k, x, y, 2.15, wide, black, { z: -0.09, dark: 1.5 })
      for (const h of [y + 0.95, 2.02]) k.box(x, h, -0.05, wide - 0.1, 0.1, 0.03, dim(black, 1.25))
      k.box(x + 0.03, y + 1.02, -0.02, 0.07, 0.09, 0.04, '#c4c6c4')
      trim(k, [0, x - wide / 2], [foot, 0.6], black, 0.01, 0.06)
      trim(k, [x + wide / 2, w + 0.02], [foot, 0.6], black, 0.01, 0.06)
      k.box(w / 2, wing + 0.02, -0.08, w + 0.05, 0.06, 0.3, '#4d443c')
      for (const u of [x - 1.12, x + 1.1]) k.box(u, 1.4, 0.02, 0.04, 0.16, 0.05, '#4a4a48')
    },
  })
  const flatTop = wing - 0.13,
    eave = 3.12
  slope(
    k,
    [P(m, face + 0.24, flatTop), P(r, face + 0.24, eave), P(r + 0.1, back, eave), P(m, back, flatTop)],
    flat('#5e6163')
  )
  on(k, [r, face + 0.24], [m, face + 0.24], (w) => panel(k, 0, w, eave - 0.05, wing, 0, cream))
  const windows = [5.2, 8.6, 13.3, 17.6]
  wall(k, [r, face], [r, back], eave - 0.02, look, {
    base: foot,
    lights: windows.map((v) => ({
      x: v - face,
      w: 0.72,
      low: 1.55,
      top: 2.45,
      panes: 'open',
      head: 'none',
      deep: 0.09,
    })),
    more: (w) => {
      for (const v of windows)
        lights(k, v - face, 1.55, 2.45, 0.72, [2, 2], '#7a5638', { z: -0.07, glass: 'glass:#5a5145' })
      trim(k, [0, w], [foot, 0.7], black, 0.01, 0.05)
      for (const v of [2.6, 6.9, 11, 15.4, 19.6]) downpipe(k, v - face, eave - 0.05, 0.5, '#43474c')
      k.box(w / 2, eave - 0.01, 0.06, w, 0.08, 0.14, '#d3d5d2')
      panel(k, 0, 0.26, eave - 0.05, wing, 0, cream)
    },
  })
  wall(k, [r, back], [m, back], eave - 0.02, look, {
    base: foot,
    more: (w) => k.tri([0, eave - 0.02, 0], [w, eave - 0.02, 0], [w, flatTop, 0], cream.tint),
  })
}

function outside(k: Kit, grade: (u: number, v: number) => number) {
  // Spiral stair on its concrete step, up to a small landing behind bars.
  const { u, v, r } = catharineSpiral
  const g = grade(u, v)
  slab(k, [u - 0.92, u + 0.85], [v - 0.95, face], g + 0.2, 0.6, '#8f8879')
  spiral(k, [u, v], [g + 0.2, deck], r, [Math.PI * 2.42, Math.PI * 0.72], black, '#33353a')
  slab(k, [8.66, 9.52], [v, face], deck, 0.1, black)
  const bar = (a: Vec2, b: Vec2) => {
    const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.105)
    for (let i = 0; i <= n; i++) {
      const [x, y] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
      k.box(x, deck + 0.56, -y, 0.022, 1.12, 0.022, black)
    }
    for (const h of [0.05, 1.12]) k.rod(a[0], deck + h, -a[1], b[0], deck + h, -b[1], 0.025, black, 6)
  }
  bar([u, v], [9.52, v])
  bar([9.52, v], [9.52, face])
  bar([8.66, face - 0.42], [8.66, face])
  // White flagpole on the concrete, the steel post and the fence beside the lane.
  const [s, t] = catharinePole
  const y = grade(s, t)
  k.cyl(s, y + 4.1, -t, 0.04, 0.075, 8.2, '#e4e5e1', 10)
  k.ball(s, y + 8.25, -t, 0.09, 0.08, 0.09, '#d9dad5')
  const f = catharineFence
  const a = f.v[0],
    n = 6
  const step = (f.v[1] - a) / n
  k.box(f.u, grade(f.u, a) + 0.95, -a, 0.17, 1.96, 0.19, '#6b3b2a')
  for (let i = 1; i <= n; i++) {
    const v = a + step * i
    const [p, q] = [grade(f.u, v - step), grade(f.u, v)]
    k.box(f.u, q + 0.48, -v, 0.12, 1.06, 0.12, '#7d7263')
    for (const h of [0.5, 0.86]) k.rod(f.u, p + h, -(v - step), f.u, q + h, -v, 0.03, '#8b8172', 5)
  }
}

const model: BuildingDetail = {
  id: 'w13988468',
  name: 'St Catharine’s College Boathouse',
  aliases: ['St. Catharine’s College Boat Club'],
  view: [861, -782.6, 882.9, -809, 3.8],
  wall: cream.tint,
  roof: tile,
  eaves: low,
  mass(k, site) {
    onPlan(k, site, 3, slip, (grade) => {
      const foot = Math.min(-0.2, grade(l, face - 0.2), grade(r, face - 0.2)) - 0.25
      front(k, foot, grade)
      loggia(k)
      sides(k, foot)
      roofs(k)
      lowWing(k, foot, grade)
      if (k.scope === 'district') outside(k, grade)
      yard(
        k,
        slip,
        [
          [0, 1.5],
          [r, face],
          [20.2, 0.6],
          [20.2, -9.7],
          [0, -8.6],
        ],
        concrete
      )
      if (k.scope === 'district') joints(k, slip, [0, 20.2], [-8.5, 0.6], [2.2, 6.7, 11.2, 15.7])
    })
    return true
  },
}
export default model
