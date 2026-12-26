import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  boatDoor,
  flight,
  lights,
  onPlan,
  railing,
  slab,
  stud,
  taper,
  underside,
  yard,
  type RailLook,
} from '../regional/boathouseParts'
import { christsStack, christsStair, christsSteps, christsWalls } from '../regional/boathousePlan'
import {
  block,
  coat,
  dim,
  flat,
  lid,
  on,
  panel,
  roof,
  slope,
  stack,
  wall,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Christ’s College Boathouse beside Victoria Bridge. The river front follows
// photographs of 29 August 2017 (https://www.geograph.org.uk/photo/5633752),
// 28 August 2018 (https://www.geograph.org.uk/photo/6000053), 24 July 2019
// (https://www.geograph.org.uk/photo/6304720) and 23 August 2025
// (https://www.geograph.org.uk/photo/8137496). The side to Victoria Avenue
// follows 8 April 2016 (https://www.geograph.org.uk/photo/5105988). Ridges,
// eaves and ventilators fit the Environment Agency survey of 2022. The north
// ends, the west side and the avenue side beyond the second window are estimates.
const look: Look = { brick: coat('brick:#94503a'), red: coat('brick:#94503a'), stone: '#c9b998' }
const tile = coat('plain:#6b4d3c'),
  zinc = coat('zinc:#7b8285')
const blue = '#2c57a4',
  doors = '#203a8c',
  white = '#eeeee8',
  steel = '#242a33',
  louvre = '#83776a'
/** Level of the slipway at the doors, counted from the foundation. */
const slip = -0.98
/** The old range starts here, the rebuilt one lies to its left. */
const { split, wide, long, notch, gallery } = christsWalls
/** The walls stand back behind the balcony. */
const { face } = christsWalls,
  deck = 3.35
const west = { eaves: [6.1, 5.85] as Vec2, ridge: 9.1, at: 3.8 },
  east = { eaves: [5.85, 5.65] as Vec2, ridge: 9.4, at: 12.6 }
const wires: RailLook = {
  bay: 1.75,
  bars: [0.16, 0.32, 0.48, 0.64, 0.8],
  thick: 0.04,
  tint: '#b4b8ba',
  thin: '#a9adb0',
}

/** Two or more casements with a row of small panes over them. X is the middle. */
function window(k: Kit, x: number, count: number, low: number, transom: number, top: number, each = 0.55) {
  const w = count * each
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * each
    lights(k, u, low, transom - 0.05, each - 0.045, [1, 2], white, { z: 0.014, bar: 0.028, edge: 0.07 })
    lights(k, u, transom + 0.05, top, each - 0.045, [3, 2], white, { z: 0.014, bar: 0.05, edge: 0.07 })
  }
  k.box(x, transom, 0.035, w, 0.08, 0.09, blue)
  k.box(x, low - 0.05, 0.05, w + 0.1, 0.09, 0.14, blue)
}
/** The shield of the college in plain tinctures: a tinctured field under a crown of rays. */
function shield(k: Kit, x: number, y: number, z: number, h: number) {
  const w = h * 0.82
  const outline: Vec2[] = [
    [-w / 2, h / 2],
    [-w / 2, -h * 0.05],
    [-w * 0.3, -h * 0.34],
    [0, -h / 2],
    [w * 0.3, -h * 0.34],
    [w / 2, -h * 0.05],
    [w / 2, h / 2],
  ]
  for (let i = 1; i < outline.length - 1; i++)
    k.tri(
      [x + outline[0][0], y + outline[0][1], z],
      [x + outline[i][0], y + outline[i][1], z],
      [x + outline[i + 1][0], y + outline[i + 1][1], z],
      '#b04a3b'
    )
  for (const [a, b, tint] of [
    [-1, 1, '#c98a3c'],
    [1, 1, '#2f4f93'],
    [-1, -0.2, '#2f4f93'],
    [1, -0.2, '#c98a3c'],
  ] as const)
    k.box(x + (a * w) / 4.4, y + (b * h) / 4.2 + 0.03, z + 0.008, w * 0.38, h * 0.3, 0.012, tint)
}

function timberFront(k: Kit) {
  // The gable of the old boathouse. X runs from its left corner.
  const w = wide - split,
    mid = east.at - split
  const at = (x: number) =>
    x < mid
      ? east.eaves[0] + ((east.ridge - east.eaves[0]) * x) / mid
      : east.ridge - ((east.ridge - east.eaves[1]) * (x - mid)) / (w - mid)
  const top = (x: number) => at(x) - 0.12
  const post = (x: number, low: number, high = top(x), wide = 0.15) => stud(k, [x, low], [x, high], wide, blue)
  const rail = (a: number, b: number, y: number, wide = 0.13) => stud(k, [a, y], [b, y], wide, blue, 0.018)
  const reach = (y: number): Vec2 => [
    ((y - east.eaves[0]) / (east.ridge - east.eaves[0])) * mid + 0.1,
    w - ((y - east.eaves[1]) / (east.ridge - east.eaves[1])) * (w - mid) - 0.1,
  ]
  k.at(split, 0, -face, 0, () => {
    const pale = coat('render:' + white)
    panel(k, 0, w, deck, east.eaves[1], 0, pale)
    k.tri([0, east.eaves[1], 0], [w, east.eaves[1], 0], [mid, east.ridge, 0], pale.tint)
    k.tri([0, east.eaves[1], 0], [mid, east.ridge, 0], [0, east.eaves[0], 0], pale.tint)
    const posts = [0.09, 1.15, 2.58, 3.62, 6.38, 7.42, 8.85, w - 0.09]
    for (const x of posts) post(x, deck)
    rail(0, w, deck + 0.1, 0.18)
    rail(0, 3.62, 4.26)
    rail(6.38, w, 4.26)
    // Rails stop at the windows.
    for (const [a, b] of [
      [0, 1.15],
      [2.58, 3.62],
      [6.38, 7.42],
      [8.85, w],
    ])
      rail(a, b, 5.48)
    rail(1.15, 3.62, 6.22)
    rail(6.38, 8.85, 6.22)
    const [l, r] = reach(7.02)
    rail(l, 3.9, 7.02)
    rail(6.1, r, 7.02)
    for (const x of [1.87, 8.13]) post(x, 6.22)
    for (const x of [3.1, 6.9]) post(x, 7.02)
    // Crossed braces under each window.
    for (const [a, b] of [
      [1.22, 2.51],
      [7.49, 8.78],
      [4.2, 5.8],
    ]) {
      stud(k, [a, deck + 0.18], [b, 4.2], 0.12, blue, 0.016)
      stud(k, [a, 4.2], [b, deck + 0.18], 0.12, blue, 0.012)
    }
    window(k, 1.87, 2, 4.35, 5.48, 6.13, 0.62)
    window(k, 8.13, 2, 4.35, 5.48, 6.13, 0.62)
    // Tie beam with rays over it and the shield in the middle.
    const [a, b] = reach(7.92)
    rail(a, b, 7.92, 0.2)
    for (const s of [-1, 1])
      for (const [from, to] of [
        [0.42, 0.95],
        [0.8, 1.55],
        [1.2, 2.1],
      ]) {
        const foot: Vec2 = [mid + s * to, 8]
        const head: Vec2 = [mid + s * from, Math.min(top(mid + s * from) - 0.02, 8.75)]
        stud(k, foot, head, 0.1, blue, 0.014)
      }
    shield(k, mid, 8.6, 0.05, 0.72)
    // Oriel under its own hipped roof.
    const [x0, x1, out] = [mid - 1.3, mid + 1.3, 0.5]
    slab(k, [x0, x1], [-out, 0], 4.36, 0.16, blue)
    for (const [p, q, n] of [
      [[x0, -out], [x1, -out], 4],
      [[x0, 0], [x0, -out], 1],
      [[x1, -out], [x1, 0], 1],
    ] as [Vec2, Vec2, number][])
      on(k, p, q, (l) => {
        panel(k, 0, l, 4.3, 6.4, 0, flat(blue))
        window(k, l / 2, n, 4.42, 5.48, 6.13, n === 1 ? 0.44 : 0.6)
        k.box(l / 2, 6.29, 0.03, l + 0.1, 0.2, 0.12, blue)
      })
    const [e, f, g] = [6.42, 7.62, 0.42]
    const skirt: Vec2[] = [
      [x0 - g, 0],
      [x0 - g, -out - g],
      [x1 + g, -out - g],
      [x1 + g, 0],
    ]
    const crown: Vec2[] = [
      [x0 + 0.55, 0],
      [x0 + 0.55, -0.02],
      [x1 - 0.55, -0.02],
      [x1 - 0.55, 0],
    ]
    for (let i = 0; i < 3; i++) {
      const [p, q, r, s] = [skirt[i], skirt[i + 1], crown[i + 1], crown[i]]
      slope(
        k,
        [
          [p[0], e, -p[1]],
          [q[0], e, -q[1]],
          [r[0], f, -r[1]],
          [s[0], f, -s[1]],
        ],
        tile
      )
    }
    lid(
      k,
      skirt.map(([x, v]): Vec2 => [x, -v]),
      e - 0.01,
      dim(blue, 0.8),
      true
    )
    k.box(mid, e - 0.03, out + g, x1 - x0 + 2 * g + 0.06, 0.09, 0.07, '#22262c')
  })
}

function glassFront(k: Kit) {
  // Brick piers carry the roof of the rebuilt range. Slats shade the glass behind them.
  const { brick } = look,
    back = face + 0.8
  const pier: Vec2 = [0.9, 6.75]
  const under = (x: number) =>
    (x < west.at
      ? west.eaves[0] + ((west.ridge - west.eaves[0]) * x) / west.at
      : west.ridge - ((west.ridge - west.eaves[1]) * (x - west.at)) / (split - west.at)) - 0.2
  for (const [a, b] of [
    [0, pier[0]],
    [pier[1], split],
  ]) {
    k.at(0, 0, -face, 0, () => {
      const [l, r] = [under(a), under(b)]
      panel(k, a, b, deck, Math.min(l, r), 0, brick, 0, 0.95, 1)
      const m = Math.min(l, r)
      k.tri([a, m, 0], [b, m, 0], l > r ? [a, l, 0] : [b, r, 0], brick.tint)
    })
  }
  on(k, [pier[0], face], [pier[0], back], (w) => panel(k, 0, w, deck, under(pier[0]), 0, brick))
  on(k, [pier[1], back], [pier[1], face], (w) => panel(k, 0, w, deck, under(pier[1]), 0, brick))
  // Boards close the recess under the roof.
  for (const [a, b] of [
    [pier[0], west.at],
    [west.at, pier[1]],
  ])
    underside(
      k,
      [
        [a, under(a), 0.05 - face],
        [b, under(b), 0.05 - face],
        [b, under(b), -back],
        [a, under(a), -back],
      ],
      '#bfb29b'
    )
  k.at(0, 0, -back, 0, () => {
    const pane = 'glass:#38444b'
    const [l, r] = pier
    const m = west.at
    sheet(k, l, r, deck, under(r), 0, pane)
    k.tri([l, under(r), 0], [r, under(r), 0], [m, under(m), 0], pane)
    k.tri([l, under(r), 0], [m, under(m), 0], [l, under(l), 0], pane)
    const n = 6
    for (let i = 0; i <= n; i++) {
      const x = l + ((r - l) * i) / n
      k.box(x, (deck + under(x)) / 2, 0.03, i % 2 ? 0.06 : 0.11, under(x) - deck, 0.12, steel)
    }
    k.box((l + r) / 2, 5.3, 0.04, r - l, 0.16, 0.14, steel)
    k.box((l + r) / 2, deck + 0.05, 0.03, r - l, 0.1, 0.1, steel)
    // Door handles in the middle leaves.
    for (const s of [-1, 1]) k.box(m + s * 0.1, 4.4, 0.07, 0.03, 0.5, 0.05, '#c3c6c7')
  })
  // Slats, each cut to the line of the roof, on four uprights.
  k.at(0, 0, -face - 0.18, 0, () => {
    for (let y = 5.42; y < west.ridge - 0.55; y += 0.225) {
      const a = Math.max(pier[0], ((y + 0.32 - west.eaves[0]) / (west.ridge - west.eaves[0])) * west.at)
      const b = Math.min(
        pier[1],
        split - ((y + 0.32 - west.eaves[1]) / (west.ridge - west.eaves[1])) * (split - west.at)
      )
      k.box((a + b) / 2, y, 0, b - a, 0.045, 0.13, louvre)
    }
    for (const x of [pier[0] + 0.1, 2.85, 4.8, pier[1] - 0.1])
      k.box(x, (deck + under(x)) / 2, -0.1, 0.05, under(x) - deck, 0.05, '#8c9396')
  })
}

function ground(k: Kit, foot: number) {
  // Boat stores under the balcony.
  const open = (x: number, w: number, low: number, top: number): Light => ({
    x,
    w,
    low,
    top,
    panes: 'open',
    head: 'none',
    deep: 0.16,
  })
  wall(k, [0, face], [split, face], deck, look, {
    base: foot,
    lights: [open(3.92, 4.1, -0.12, 2.6)],
    more: () => boatDoor(k, 3.92, -0.12, 2.6, 4.1, doors, { z: -0.12 }),
  })
  wall(k, [split, face], [wide, face], deck, look, {
    base: foot,
    lights: [open(2.45, 3.1, 0.62, 2.95), open(7.5, 3.1, 0.62, 2.95)],
    more: (w) => {
      for (const x of [2.45, 7.5]) {
        boatDoor(k, x, 0.62, 2.95, 3.1, doors, { z: -0.12 })
        // Stone blocks take the hinges.
        for (const s of [-1, 1])
          for (const y of [0.82, 2.35]) k.box(x + s * 1.68, y, 0.006, 0.26, 0.27, 0.03, look.stone)
      }
      for (const [i, y] of [0.56, 0.36, 0.16].entries())
        k.box(
          christsSteps.u - split,
          (y + foot) / 2,
          0.24 + i * 0.3,
          christsSteps.w + i * 0.3,
          y - foot,
          0.62 - i * 0.02,
          'stone:#b1a68f'
        )
      downpipe(k, 0.12, deck - 0.3, foot + 0.1)
    },
  })
  k.at(0, 0, -face, 0, () => {
    for (const x of [0.75, 6.9, split + 5, wide - 0.45])
      k.cyl(x, 2.78, 0.05, 0.12, 0.12, 0.09, '#d9dcd8', 10, Math.PI / 2)
  })
  slab(k, [-0.05, wide], [0.05, face], deck, 0.12, '#6d665d')
  slab(k, [-0.1, wide + 0.02], [-0.02, 0.14], deck + 0.02, 0.3, steel)
  for (let u = 0.4; u < wide; u += 2.4) slab(k, [u - 0.06, u + 0.06], [0.1, face], deck - 0.12, 0.22, steel)
  slab(k, [-0.02, wide], [0.1, face], deck - 0.13, 0.03, '#33302d')
  railing(k, [0, deck, 0.08], [wide, deck, 0.08], wires)
  railing(k, [0, deck, 0.08], [0, deck, face], { ...wires, bay: 2 })
}

function rest(k: Kit, foot: number) {
  const { brick } = look
  // The avenue side: brick below, timber framing above, and the outside stack.
  on(k, [wide, face], [wide, long], (w) => {
    panel(k, 0, w, foot, deck - 0.05, 0, brick, 0, 0.85, 1)
    panel(k, 0, w, deck - 0.05, east.eaves[1], 0, coat('render:' + white))
    const top = east.eaves[1] - 0.1
    const post = (x: number, low = deck, high = top) => stud(k, [x, low], [x, high], 0.15, blue)
    stud(k, [0, deck + 0.02], [w, deck + 0.02], 0.2, blue, 0.018)
    stud(k, [0, top - 0.02], [w, top - 0.02], 0.16, blue, 0.018)
    // Door beside the corner, with two small lights over it.
    k.box(0.86, 4.13, 0.02, 1.02, 1.62, 0.06, blue)
    for (const s of [-1, 1])
      for (const [y, h] of [
        [3.82, 0.62],
        [4.55, 0.5],
      ])
        k.box(0.86 + s * 0.23, y, 0.052, 0.32, h, 0.02, dim(blue, 0.85))
    for (const s of [-1, 1])
      lights(k, 0.86 + s * 0.26, 5.02, 5.42, 0.46, [3, 2], white, { z: 0.014, bar: 0.045 })
    for (const x of [0.08, 1.52, 2.55, 4.2, 5, 7.05, 7.7, 9.35, w - 0.08]) post(x)
    const far = [11.6, 14.9, 18.2, 21.5]
    for (const x of far) for (const s of [-1, 1]) post(x + s * 0.83)
    for (const x of [3.38, 8.52, ...far]) {
      window(k, x, 2, 4, 4.9, 5.42, 0.62)
      stud(k, [x - 0.76, 3.92], [x + 0.76, 3.92], 0.11, blue, 0.018)
      stud(k, [x - 0.72, deck + 0.12], [x + 0.72, 3.86], 0.11, blue, 0.014)
      stud(k, [x - 0.72, 3.86], [x + 0.72, deck + 0.12], 0.11, blue, 0.01)
    }
    for (const [a, b] of [
      [1.52, 2.55],
      [4.2, 5],
      [7.05, 7.7],
      [9.35, 10.77],
      [12.43, 14.07],
      [15.73, 17.37],
      [19.03, 20.67],
      [22.33, w],
    ])
      stud(k, [a, 4.55], [b, 4.55], 0.12, blue, 0.016)
    downpipe(k, 4.9, 5.5, foot + 0.3, blue)
    downpipe(k, w - 0.25, 5.5, foot + 0.3, blue)
  })
  const [s0, s1] = christsStack.v
  block(k, [wide, wide + christsStack.out], [s0 - christsStack.beside, s1 + christsStack.beside], [foot, 4.15], brick)
  taper(k, wide + 0.2, (s0 + s1) / 2, [4.15, 4.55], [0.42, (s1 - s0) / 2 + 0.12], [0.3, (s1 - s0) / 2], {
    ...brick,
    gain: brick.gain * 0.85,
  })
  stack(k, {
    u: [wide - 0.1, wide + 0.5],
    v: [s0, s1],
    foot: 4.3,
    top: 9.75,
    brick,
    flare: 0.13,
    pots: 0,
    bands: [8.45],
  })
  // A small roof throws the rain off behind the stack.
  roof(k, {
    u: [wide - 2.6, wide],
    v: [s0, s1],
    along: 'u',
    eaves: 6.2,
    ridge: 6.85,
    ends: ['plain', 'plain'],
    over: 0.14,
    cover: tile,
    board: blue,
    gutter: false,
  })
  // Estimated ends and west side.
  const small = (x: number, low = 4.15, top = 5.35): Light => ({
    x,
    w: 1.1,
    low,
    top,
    panes: [2, 2],
    head: 'brick',
  })
  const gable = (w: number): Vec2[] => [
    [0, east.eaves[1]],
    [wide - east.at, east.ridge - 0.02],
    [w, east.ridge - 0.02 - ((east.ridge - east.eaves[0]) * (w - (wide - east.at))) / (east.at - split)],
  ]
  wall(k, [wide, long], [gallery, long], gable(wide - gallery), look, {
    base: foot,
    lights: [small(2.6), small(5.2), small(8)],
  })
  wall(
    k,
    [gallery, long],
    [gallery, notch],
    [
      [0, 6],
      [(long - notch) / 2, 7.9],
      [long - notch, 6],
    ],
    look,
    { base: foot }
  )
  wall(
    k,
    [gallery, notch],
    [0, notch],
    [
      [0, west.ridge - ((west.ridge - west.eaves[1]) * (gallery - west.at)) / (split - west.at)],
      [gallery - west.at, west.ridge - 0.02],
      [gallery, west.eaves[0]],
    ],
    look,
    { base: foot, lights: [small(2.6)] }
  )
  wall(k, [0, notch], [0, face], west.eaves[0], look, {
    base: foot,
    lights: [small(3), small(7), small(11), small(15)],
    more: (w) => downpipe(k, w - 0.3, 5.9, foot + 0.2),
  })
}

function roofs(k: Kit) {
  roof(k, {
    u: [0, split],
    v: [face, notch],
    along: 'v',
    eaves: west.eaves,
    ridge: west.ridge,
    at: west.at,
    ends: ['gable', 'gable'],
    over: [0.28, 0],
    verge: 0.95,
    cover: zinc,
    board: '#4c5357',
    gutter: '#4c5357',
  })
  // Pale boards under the deep front edge.
  for (const [a, b] of [
    [-0.2, west.at],
    [split - 0.05, west.at],
  ]) {
    const low = a < west.at ? west.eaves[0] - 0.16 : west.eaves[1]
    const run = Math.hypot(b - a, west.ridge - low),
      turn = Math.atan2(west.ridge - low, b - a)
    k.box(
      (a + b) / 2 + Math.sin(turn) * 0.13 * Math.sign(b - a),
      (low + west.ridge) / 2 - Math.abs(Math.cos(turn)) * 0.15,
      -face + 0.46,
      run,
      0.03,
      0.9,
      '#d8cbb2',
      0,
      0,
      turn
    )
  }
  // Seams stand up between the zinc sheets.
  for (let v = face - 0.6; v < notch + 0.9; v += 0.62)
    for (const [a, y, b] of [
      [-0.26, west.eaves[0] - 0.2, west.at],
      [split, west.eaves[1], west.at],
    ])
      k.box(
        (a + b) / 2,
        (y + west.ridge) / 2 + 0.02,
        -v,
        Math.hypot(b - a, west.ridge - y),
        0.04,
        0.025,
        '#6b7276',
        0,
        0,
        Math.atan2(west.ridge - y, b - a)
      )
  roof(k, {
    u: [split, wide],
    v: [face, long],
    along: 'v',
    eaves: east.eaves,
    ridge: east.ridge,
    at: east.at,
    ends: ['gable', 'gable'],
    over: [0, 0.42],
    verge: 0.5,
    cover: tile,
    board: blue,
    gutter: blue,
  })
  k.box(east.at, east.ridge + 0.03, -(face + long) / 2, 0.24, 0.1, long - face + 0.9, 'slate:#a8755b')
  k.box(split, west.eaves[1] + 0.02, -(face + notch) / 2, 0.5, 0.05, notch - face + 0.5, '#83888a')
  roof(k, {
    u: [gallery, 11.5],
    v: [notch, long],
    along: 'u',
    eaves: 6,
    ridge: 7.9,
    ends: ['gable', 'plain'],
    over: 0.2,
    verge: 0.25,
    cover: tile,
    board: blue,
    gutter: '#22262c',
  })
  // Louvred ventilators on both ridges.
  for (const [u, v, y] of [
    [west.at, 8.3, west.ridge],
    [west.at, 15.2, west.ridge],
    [east.at, 9.3, east.ridge],
    [east.at, 15.6, east.ridge],
  ]) {
    const black = '#25282d'
    k.box(u, y + 0.1, -v, 1.55, 2, 1.55, black)
    k.box(u, y + 1.14, -v, 1.75, 0.09, 1.75, '#1b1d21')
    for (let i = 0; i < 6; i++) k.box(u, y + 0.25 + i * 0.135, -v, 1.6, 0.03, 1.6, '#3b3f45')
  }
}

const model: BuildingDetail = {
  id: 'w14021989',
  name: 'Christ’s College Boathouse',
  view: [546, -1019.5, 548.5, -1062.6, 3.2],
  wall: look.brick.tint,
  roof: 'slate:#a8705a',
  eaves: 5,
  mass(k, site) {
    onPlan(k, site, 5, slip, (grade) => {
      const foot = Math.min(-0.3, grade(0, 0), grade(wide, 0), grade(0, 12), grade(wide, 0.5)) - 0.2
      ground(k, foot)
      timberFront(k)
      glassFront(k)
      rest(k, foot)
      roofs(k)
      // Stair from the balcony down to the slipway beside the bridge.
      const { foot: end, head, v: mid, wide: tread } = christsStair
      const low = grade(end - 0.4, -0.6)
      yard(
        k,
        slip,
        [
          [-1, 0.9],
          [23.5, 0.9],
          [22, -9.5],
          [2.5, -7],
        ],
        'aggregate:#8d7a69'
      )
      if (k.scope === 'district') {
        slab(k, [wide, head], [0.05, face], deck, 0.12, '#6d665d')
        flight(k, [end, low, mid], [head, deck, mid], tread, '#9ba0a2', '#8a8f91')
        for (const v of [0.1, 1.4]) railing(k, [end, low, v], [head, deck, v], { ...wires, bay: 1.6 })
        for (const v of [0.1, 1.4])
          railing(k, [wide, deck, v], [head, deck, v], { ...wires, ends: [false, false] })
      }
    })
    return true
  },
}
export default model
