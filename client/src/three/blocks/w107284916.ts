import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { rigid, terrain } from '../kit'
import { boarding, lights, onPlan, slab, stud, yard } from '../regional/boathouseParts'
import { hostelPorch, hostelRails, hostelRear, hostelWall } from '../regional/boathousePlan'
import {
  block,
  coat,
  dim,
  flat,
  on,
  panel,
  rim,
  roof,
  slope,
  stack,
  stoneLights,
  wall,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 28 Ferry Path, a gault house of 1844 in the local history, which Gonville and Caius College uses as
// a hostel. The front with its white stone bay and the timber porch follows a
// picture saved on 8 November 2025 by Capturing Cambridge
// (https://capturingcambridge.org/chesterton-2/ferry-path/). The Environment Agency survey of 2022 gives the
// roofs of the rear wings, whose walls and windows are estimates. The name plate
// beside the porch stays blank.
const look: Look = {
  brick: coat('gault:#b1a78e'),
  red: coat('gault:#a49a82'),
  stone: '#efeee8',
  frame: '#f1f0ec',
}
const white = '#efeee8',
  slates = coat('slate:#6b6e73'),
  black = '#25272b',
  aqua = '#7fbdd0'
const slip = 0.1
const eaves = 5.55

function sashes(x: number, w = 1.3): Light[] {
  return [
    { x, w, low: 0.82, top: 2.62, panes: [2, 1] },
    { x, w, low: 3.72, top: 5.3, panes: [2, 1] },
  ]
}

function bay(k: Kit, foot: number) {
  // Two storeys of white stone piers and sashes under a hipped slate cap.
  const [l, r, f, b] = [-7.57, -3.87, 1.02, 2.3]
  const { brick, stone } = look
  for (const [p, q, n] of [
    [[l, b], [l, f], 1],
    [[l, f], [r, f], 2],
    [[r, f], [r, b], 1],
  ] as [Vec2, Vec2, number][])
    on(k, p, q, (w) => {
      const about = { stone, pier: n > 1 ? 0.34 : 0.24, middle: 0.34, deep: 0.14 }
      panel(k, 0, w, foot, 0.72, 0, brick)
      panel(k, 0, w, foot, 0.16, 0.05, brick)
      rim(k, w, 0.7, 0.84, 0.09, stone)
      stoneLights(k, w, 0.84, 2.62, n, about)
      panel(k, 0, w, 2.62, 3.02, 0, flat(stone))
      rim(k, w, 2.94, 3.04, 0.1, stone)
      panel(k, 0, w, 3.04, 3.44, 0, brick)
      rim(k, w, 3.42, 3.56, 0.09, stone)
      stoneLights(k, w, 3.56, 5.12, n, about)
      panel(k, 0, w, 5.12, eaves, 0, flat(stone))
      // Turned caps on the middle column.
      if (n > 1) for (const y of [2.5, 5.0]) k.box(w / 2, y, 0.04, 0.42, 0.1, 0.12, stone)
      if (n > 1) for (const x of [0.7, w - 0.7]) k.box(x, 0.28, 0.01, 0.24, 0.08, 0.03, '#3c3a36')
    })
  const g = 0.26,
    y = eaves - 0.05
  const [a, c] = [l - g, r + g]
  const v = f - g
  const mid = (a + c) / 2
  slope(
    k,
    [
      [a, y, -v],
      [c, y, -v],
      [mid, 6.95, -(v + 1.95)],
    ],
    slates
  )
  for (const u of [a, c])
    slope(
      k,
      [
        [u, y, -v],
        [u, y, -4],
        [mid, 6.95, -4],
        [mid, 6.95, -(v + 1.95)],
      ],
      slates
    )
  for (const u of [a, c]) k.rod(u, y + 0.02, -v, mid, 6.98, -(v + 1.95), 0.05, '#55585d', 5)
  k.box(mid, y - 0.03, -v + 0.04, c - a + 0.12, 0.13, 0.12, black)
  for (const u of [a, c]) k.box(u, y - 0.03, -(v + b) / 2, 0.12, 0.13, b - v, black)
}

function porch(k: Kit, foot: number) {
  // White timber gable on low brick walls. X runs from the left end of its front.
  const { l, r, f, back } = hostelPorch
  const w = r - l,
    mid = w / 2
  const [top, ridge] = [2.42, 3.72]
  const { brick } = look
  on(k, [l, f], [r, f], () => {
    panel(k, 0, w, 2.36, top + 0.05, 0, flat(white))
    boarding(k, 0.1, w - 0.1, top, top + 0.14, 0.01, white, 0.4)
    k.tri([0.05, top + 0.05, 0], [w - 0.05, top + 0.05, 0], [mid, ridge - 0.1, 0], white)
    // Matchboards slant away from the lantern.
    for (const s of [-1, 1])
      for (let i = 0; i < 5; i++)
        stud(
          k,
          [mid + s * (0.16 + i * 0.18), top + 0.1],
          [mid + s * (0.02 + i * 0.09), top + 0.95 - i * 0.16],
          0.012,
          dim(white, 0.72),
          0.006,
          0.01
        )
    const door = [mid - 0.06, 0.88]
    // Brick plinths with bull-nosed tops, white panels over them.
    for (const [a, b] of [
      [0, door[0] - door[1] / 2 - 0.1],
      [door[0] + door[1] / 2 + 0.1, w],
    ]) {
      block(k, [a, b], [-0.1, 0.18], [foot, 0.9], brick)
      k.box((a + b) / 2, 0.93, 0.0, b - a + 0.04, 0.09, 0.3, '#6e675d')
      panel(k, a, b, 0.95, 2.05, 0, flat(white))
      for (const u of [a + 0.05, b - 0.05]) k.box(u, 1.5, 0.02, 0.09, 1.1, 0.07, white)
      lights(k, (a + b) / 2, 2.02, 2.3, b - a - 0.14, [1, 1], white, {
        z: 0.01,
        edge: 0.04,
        glass: 'glass:#2f3a35',
      })
    }
    k.box(mid, 1.98, 0.02, w, 0.08, 0.08, white)
    k.box(mid, 2.36, 0.03, w + 0.06, 0.1, 0.12, white)
    lights(k, door[0], 2.03, 2.31, door[1], [6, 2], white, {
      z: 0.02,
      edge: 0.04,
      bar: 0.012,
      glass: 'glass:#2f3a35',
    })
    // Light blue door: three tall panes over four panels.
    const [x, wide] = door
    sheet(k, x - wide / 2, x + wide / 2, foot + 0.12, 1.96, -0.04, aqua)
    for (let i = 0; i < 3; i++) k.box(x + (i - 1) * 0.25, 1.42, -0.03, 0.17, 0.86, 0.02, 'glass:#7f8c8c')
    for (const s of [-1, 1])
      for (const [y, h] of [[0.5, 0.52]] as const)
        for (const t of [-1, 1]) k.box(x + s * 0.21 + t * 0.09, y, -0.03, 0.12, h, 0.02, dim(aqua, 0.88))
    k.box(x, 0.88, -0.02, 0.26, 0.07, 0.03, '#2d2f31')
    for (const s of [-1, 1]) k.box(x + s * (wide / 2 + 0.05), 1.0, 0, 0.1, 2.0, 0.1, white)
    k.box(x, 0.06, 0.12, 1.3, 0.12, 0.4, '#a9a397')
    // Number, bell panel and lantern.
    k.box(0.28, 1.42, 0.03, 0.11, 0.4, 0.03, '#5b5f62')
    k.box(mid, 2.98, 0.12, 0.14, 0.22, 0.14, 'glass:#c9b98a')
    k.cyl(mid, 3.14, 0.12, 0.03, 0.12, 0.1, black, 6)
    k.box(mid, 2.86, 0.12, 0.1, 0.03, 0.1, black)
    k.box(mid, 3.12, 0.04, 0.03, 0.03, 0.16, black)
  })
  on(k, [l, back], [l, f], (d) => {
    panel(k, 0, d, foot, 0.9, 0, brick)
    panel(k, 0, d, 0.9, top, 0, flat(white))
    for (const x of [0.05, d / 2, d - 0.05]) k.box(x, 1.68, 0.02, 0.09, 1.5, 0.06, white)
    k.box(d / 2, 0.94, 0.02, d, 0.09, 0.1, '#6e675d')
  })
  roof(k, {
    u: [l, r],
    v: [f, 2.4],
    along: 'v',
    eaves: top,
    ridge,
    ends: ['gable', 'plain'],
    over: [0.22, 0.05],
    verge: 0.24,
    cover: slates,
    board: white,
    gutter: black,
  })
  // Pointed finial with its drop.
  k.box(l + mid, ridge - 0.05, 0.26 - f, 0.08, 0.7, 0.06, white)
  k.cyl(l + mid, ridge + 0.42, 0.26 - f, 0.0, 0.05, 0.28, white, 6)
  k.ball(l + mid, ridge - 0.42, 0.26 - f, 0.05, 0.07, 0.05, white)
}

function railings(k: Kit) {
  // Spearheads on a stone kerb with ball-topped posts.
  terrain(k, () => {
    for (const [[a, v], [b]] of hostelRails) {
      const n = Math.round((b - a) / 0.13)
      for (let i = 0; i <= n; i++) {
        const u = a + ((b - a) * i) / n,
          post = i % 13 === 0 || i === n
        rigid(k, k.ground(u, -v), () => {
          k.box(u, 0.75, -v, post ? 0.055 : 0.02, post ? 1.2 : 1.04, post ? 0.055 : 0.02, black)
          if (post) k.ball(u, 1.4, -v, 0.055, 0.06, 0.055, black)
          else k.cyl(u, 1.33, -v, 0, 0.028, 0.13, black, 4)
        })
      }
      for (let u = a; u < b - 0.01; u += 1.5) {
        const end = Math.min(b, u + 1.5),
          x = (u + end) / 2
        rigid(k, k.ground(x, -v), () => {
          k.box(x, 0.02, -v, end - u + 0.01, 0.36, 0.22, 'stone:#a5a097')
          for (const y of [0.34, 1.16]) k.box(x, y, -v, end - u + 0.02, 0.035, 0.03, black)
        })
      }
    }
    const [[a, v], [b]] = hostelWall
    for (let u = a; u < b - 0.01; u += 1.72) {
      const end = Math.min(b, u + 1.72),
        x = (u + end) / 2
      rigid(k, k.ground(x, -v), () => {
        k.box(x, 0.45, -v, end - u, 1.2, 0.22, 'brick:#8a7560')
        k.box(x, 1.09, -v, end - u + 0.02, 0.09, 0.3, '#7d766c')
      })
    }
    rigid(k, k.ground(a, -v), () => k.box(a + 0.1, 0.55, -v, 0.34, 1.42, 0.34, 'brick:#8a7560'))
  })
}

const model: BuildingDetail = {
  id: 'w107284916',
  name: '28 Ferry Path',
  view: [716.4, -1024.6, 710.1, -1024.8, 2.8],
  wall: look.brick.tint,
  roof: slates.tint,
  eaves: 5.4,
  mass(k, site) {
    onPlan(k, site, 14, slip, (grade) => {
      const foot = Math.min(-0.3, grade(0, -0.2), grade(-7.5, 0.8), grade(-13, 7), grade(4, 19)) - 0.2
      const plain = (x: number, low: number, top: number, w = 1): Light => ({
        x,
        w,
        low,
        top,
        panes: [1, 1],
        head: 'brick',
      })
      // The block on the path, with one large sash on each floor.
      wall(k, [0, 0], [4.8, 0], eaves, look, {
        base: foot,
        lights: sashes(2.2, 1.35),
        more: (w) => {
          for (const x of [0.75, 3.9])
            for (const y of [0.35, 3.1]) k.box(x, y, 0.004, 0.24, 0.09, 0.02, '#3b3833')
          k.box(0.62, 1.86, 0.03, 0.92, 0.36, 0.035, '#33383c')
          panel(k, 0, w, foot, 0.12, 0.05, look.red)
        },
      })
      wall(k, [-0.3, 2.29], [0, 0], eaves, look, { base: foot })
      wall(k, [-3.89, 2.14], [-0.3, 2.29], eaves, look, {
        base: foot,
        lights: [{ x: 2.9, w: 1.0, low: 3.72, top: 5.3, panes: [2, 1] }],
        more: () => downpipe(k, 0.2, eaves - 0.1, foot + 0.3),
      })
      wall(k, [-8.59, 1.94], [-7.59, 1.99], eaves, look, { base: foot })
      bay(k, foot)
      porch(k, foot)
      wall(k, [-8.61, 4.95], [-8.59, 1.94], eaves, look, {
        base: foot,
        lights: [plain(1.5, 3.8, 5.1), plain(1.5, 1, 2.5)],
      })
      // The west wing behind the bay.
      const wing = 5.1
      wall(k, [-13.02, 5.06], [-8.61, 4.95], wing, look, {
        base: foot,
        lights: [plain(1.3, 3.5, 4.8), plain(3.2, 3.5, 4.8), plain(2.2, 1, 2.4, 1.3)],
      })
      wall(k, [-13.23, 10.06], [-13.02, 5.06], wing, look, {
        base: foot,
        lights: [plain(2.5, 3.5, 4.8), plain(2.5, 1, 2.4)],
      })
      wall(k, [-7.54, 12.8], [-13.23, 10.06], wing, look, {
        base: foot,
        lights: [plain(2, 3.5, 4.7), plain(4.4, 3.5, 4.7), plain(3.2, 1, 2.3)],
      })
      const at = (u: number, v: number, y: number): [number, number, number] => [u, y, -v]
      const [p, q, e] = [at(-13.3, 4.75, wing - 0.1), at(-13.5, 10.3, wing - 0.1), wing - 0.1]
      slope(k, [p, at(-7.5, 4.65, e), at(-7, 7.2, 6.9), at(-11, 7.3, 6.9)], slates)
      slope(k, [p, q, at(-11, 7.3, 6.9)], slates)
      slope(k, [q, at(-7.4, 13.1, e), at(-7, 7.2, 6.9), at(-11, 7.3, 6.9)], slates)
      // Main roof over the middle and the front block.
      roof(k, {
        u: [-8.6, -0.3],
        v: [2.1, 12.8],
        along: 'v',
        eaves,
        ridge: 7.4,
        ends: ['hip', 'hip'],
        hip: 3.4,
        over: 0.26,
        cover: slates,
        board: white,
        gutter: black,
      })
      roof(k, {
        u: [0, 4.8],
        v: [0, 5.6],
        along: 'u',
        eaves,
        ridge: 6.8,
        ends: ['hip', 'plain'],
        hip: 2.2,
        over: 0.26,
        cover: slates,
        board: white,
        gutter: black,
      })
      roof(k, {
        u: [0.4, 4.6],
        v: [5, 8.8],
        along: 'v',
        eaves: 5.2,
        ridge: 6.4,
        ends: ['plain', 'hip'],
        hip: 1.6,
        over: 0.2,
        cover: slates,
        board: white,
        gutter: black,
      })
      roof(k, {
        u: [-0.1, 4.3],
        v: [8.7, 19.3],
        along: 'v',
        eaves: 2.7,
        ridge: 3.6,
        ends: ['plain', 'gable'],
        over: 0.2,
        cover: slates,
        board: white,
        gutter: black,
      })
      // Rear walls.
      const { r: side, back } = hostelRear
      wall(k, [side, back], [-7.54, back], eaves, look, {
        base: foot,
        lights: [plain(1.8, 3.7, 5), plain(5.2, 3.7, 5)],
      })
      wall(k, [side, 5.6], [side, back], eaves, look, { base: foot, lights: [plain(4.4, 3.7, 5)] })
      wall(k, [4.6, 8.8], [0.4, 8.8], 5.2, look, { base: 2.4, lights: [plain(2.1, 3.8, 4.9)] })
      wall(k, [0.4, 8.8], [0.4, 5], 5.2, look, { base: 2.4 })
      wall(k, [4.65, 5.4], [4.5, 8.8], 5.2, look, { base: foot })
      wall(k, [4.5, 8.7], [4.1, 19.39], 2.7, look, { base: foot })
      wall(
        k,
        [4.1, 19.39],
        [-0.2, 19.21],
        [
          [0, 2.7],
          [2.15, 3.5],
          [4.3, 2.7],
        ],
        look,
        { base: foot, lights: [plain(2.1, 1, 2)] }
      )
      wall(k, [-0.2, 19.21], [0, 8.4], 2.7, look, { base: foot, lights: [plain(3, 1, 2), plain(7, 1, 2)] })
      wall(k, [-1.54, 8.24], [-1.79, 16.64], 3.3, look, { base: foot })
      wall(k, [-1.79, 16.64], [-7.78, 16.29], 3.3, look, {
        base: foot,
        lights: [plain(1.7, 1, 2.2), plain(4.2, 1, 2.2)],
      })
      wall(k, [-7.78, 16.29], [-7.54, 12.8], 3.3, look, { base: foot })
      slope(k, [at(-1.6, 12.7, 4.2), at(-7.6, 12.7, 4.2), at(-7.85, 16.5, 3.2), at(-1.7, 16.8, 3.2)], slates)
      stack(k, { u: [-1.1, -0.2], v: [4.7, 5.3], foot: 5.8, top: 8.1, brick: look.brick, flare: 0.1, pots: 2 })
      stack(k, { u: [-9.4, -8.7], v: [6.9, 7.8], foot: 5.8, top: 8, brick: look.brick, flare: 0.1, pots: 2 })
      if (k.scope !== 'district') return
      yard(
        k,
        slip,
        [
          [-5.9, -5],
          [-4.6, -5],
          [-0.7, 0.3],
          [-2.4, 0.3],
        ],
        'flags:#c2b7a2'
      )
      slab(k, [-2.4, -0.7], [-0.1, 0.4], grade(-1.5, 0) + 0.08, 0.12, 'stone:#b5ae9f')
      k.at(0, -slip, 0, 0, () => railings(k))
    })
    return true
  },
}
export default model
