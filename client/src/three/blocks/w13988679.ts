import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { boatDoor, flagpole, flight, footing, railing, slab, type RailLook } from '../regional/boathouseParts'
import { coat, on, wall, type Look, type Point } from '../regional/defrevilleParts'
import { dim, sheet } from '../regional/homeFinish'
import {
  apron,
  concrete,
  edgeBoard,
  glazed,
  oars,
  pane,
  panels,
  plate,
  seam,
  seamed,
  shield,
  stand,
  underside,
  vane,
  type Grade,
} from '../regional/kimberleyBoats'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The boathouse of the City of Cambridge Rowing Club, rebuilt in 2019 by Webb
// Castle Parker. White blocks carry a hall of dark blue-grey metal panels under
// one light metal roof, which reaches out over the balcony. The front follows
// the architects' photographs (https://www.wcp-architects.com/project/city-of-cambridge-rowing-club/,
// published by August 2020) and one of 19 September 2019
// (https://cambridge2000.com/cambridge2000/html/2019/P91917887m.html), which
// also shows the wall beside the lane. The length and the hipped end follow
// the height survey of December 2019. The back wall is an estimate.
const white = coat('painted:#ded8ca')
const look: Look = {
  brick: { ...white, scale: 0.42 },
  red: white,
  stone: '#b9b5aa',
  frame: '#2c343c',
}
const metal = '#545d61',
  trim = '#3c4a55',
  frame = '#2f373e',
  blue = '#2a3d72',
  sign = '#2c3c70',
  steel = '#b4babd',
  cover = '#a9afb2'
/** Outer faces of the hall. Behind the landing the wall on the left steps out to `out`. */
const l = 2.35,
  r = 11.35,
  out = 1.0,
  front = 2.3,
  back = 24.2,
  landing: Vec2 = [6.8, 13.2]
const floor = 4.06,
  base = 3.9,
  deck = 3.85
const mid = 6.27,
  ridge = 10.1,
  pitch = 0.39,
  verge = -0.6,
  eaves: Vec2 = [0.9, 11.64],
  hip = 19.2
const top = (u: number) => ridge - pitch * Math.abs(u - mid)
const under = (u: number) => top(u) - 0.34
const rows = [4.72, 5.54, 6.36, 7.18, 8.0, 8.82]
const wires: RailLook = {
  high: 1.06,
  bay: 1.35,
  bars: [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.95],
  tint: steel,
  thick: 0.042,
  thin: '#9aa1a5',
}

/** Garage of white blocks below the balcony. */
function garage(k: Kit, foot: number, grade: Grade) {
  const [a, b] = [3.45, 11.25]
  const low = footing(grade, 7.45, 5.9)
  wall(k, [a, 0], [b, 0], 3.76, look, {
    base: foot,
    lights: [{ x: 7.45 - a, w: 5.9, low, top: 3.38, panes: 'open', head: 'none', deep: 0.22 }],
    more: () => {
      const x = 7.45 - a
      boatDoor(k, x, low, 3.38, 5.9, blue, { look: 'roller', z: -0.18, dark: 0.7 })
      for (const s of [-1, 1]) k.box(x + s * 2.92, (low + 3.38) / 2, -0.12, 0.09, 3.38 - low, 0.14, '#3a4148')
      k.box(x, 3.33, -0.1, 5.9, 0.1, 0.14, '#3a4148')
      k.box(x, 3.6, 0.09, 0.5, 0.12, 0.16, '#d8dadb')
    },
  })
  const door = footing((_, v) => grade(a - 0.3, -v), 0, 0)
  wall(k, [a, front], [a, 0], 3.76, look, {
    base: foot,
    lights: [
      { x: 1.25, w: 0.92, low: grade(a - 0.3, 1.05) + 0.01, top: 2.02, panes: 'open', head: 'none', deep: 0.1 },
    ],
    more: () => {
      boatDoor(k, 1.25, Math.min(door, grade(a - 0.3, 1.05)) + 0.01, 2.02, 0.92, '#26345f', {
        z: -0.07,
        leaves: 1,
      })
      k.box(1.25, 1.05, -0.03, 0.2, 0.3, 0.02, '#e4e2da')
    },
  })
  wall(k, [b, 0], [b, front], 3.76, look, { base: foot })
  wall(k, [l, front], [a, front], 3.76, look, { base: foot })
}

/** White walls below the hall. */
function plinth(k: Kit, foot: number, grade: Grade) {
  wall(k, [r, front], [r, back], base, look, {
    base: foot,
    more: (w) => {
      // A tube handrail follows the lane.
      for (let x = 0.6; x < w - 0.4; x += 1.75) {
        const [y0, y1] = [grade(r + 0.3, front + x), grade(r + 0.3, front + Math.min(w, x + 1.75))]
        k.rod(x, y0 + 0.85, 0.14, Math.min(w - 0.3, x + 1.75), y1 + 0.85, 0.14, 0.024, '#8f9598', 6)
        k.box(x, y0 + 0.82, 0.07, 0.03, 0.05, 0.14, '#8f9598')
      }
    },
  })
  wall(k, [l, landing[0]], [l, front], base, look, { base: foot })
  wall(k, [out, landing[0]], [l, landing[0]], deck - 0.18, look, { base: foot })
  wall(k, [out, back], [out, landing[0]], deck - 0.18, look, {
    base: foot,
    lights: [
      {
        x: back - 21,
        w: 0.95,
        low: grade(out - 0.3, 21) + 0.01,
        top: grade(out - 0.3, 21) + 2.1,
        panes: 'open',
        head: 'none',
      },
    ],
    more: () => {
      const y = grade(out - 0.3, 21) + 0.01
      boatDoor(k, back - 21, y, y + 2.09, 0.95, '#26345f', { z: -0.07, leaves: 1 })
    },
  })
  wall(k, [r, back], [out, back], base, look, {
    base: foot,
    lights: [
      {
        x: 2.4,
        w: 1.0,
        low: grade(r - 2.4, back + 0.3) + 0.01,
        top: grade(r - 2.4, back + 0.3) + 2.1,
        panes: 'open',
        head: 'none',
      },
    ],
    more: () => {
      const y = grade(r - 2.4, back + 0.3) + 0.01
      boatDoor(k, 2.4, y, y + 2.09, 1, '#26345f', { z: -0.07, leaves: 1 })
    },
  })
}

/** River front of the hall. X is u. */
function gable(k: Kit) {
  const posts = [3.9, 5.13, 6.27, 7.4, 8.53, 9.76]
  const [a, b] = [posts[0], posts[5]]
  const head = (u: number) => 9.15 - pitch * Math.abs(u - mid)
  k.at(0, 0, -front, 0, () => {
    panels(
      k,
      [
        [l, base],
        [a, base],
        [a, under(a)],
        [l, under(l)],
      ],
      metal,
      rows
    )
    panels(
      k,
      [
        [b, base],
        [r, base],
        [r, under(r)],
        [b, under(b)],
      ],
      metal,
      rows
    )
    panels(k, pane(a, b, 6.1, 6.75), metal, [6.44], posts.slice(1, 5))
    for (const [p, q] of [
      [a, mid],
      [mid, b],
    ] as Vec2[])
      plate(
        k,
        [
          [p, head(p)],
          [q, head(q)],
          [q, under(q)],
          [p, under(p)],
        ],
        metal
      )
    // Deep reveals round both tiers of glass.
    for (const x of [a, b]) {
      k.box(x, 5.08, -0.06, 0.08, 2.06, 0.14, frame)
      k.box(x, (6.75 + head(x)) / 2, -0.06, 0.08, head(x) - 6.75, 0.14, frame)
    }
    posts.slice(1).forEach((q, i) => {
      const p = posts[i]
      const glass = ['glass:#46525b', 'glass:#3a464f', 'glass:#414e58'][i % 3]
      // The second light from the left is a door on to the balcony.
      glazed(k, pane(p, q, floor + 0.02, 6.1), frame, {
        z: -0.12,
        glass,
        deep: 0.09,
        edge: i === 1 ? 0.085 : 0.05,
      })
      glazed(
        k,
        [
          [p, 6.75],
          [q, 6.75],
          [q, head(q)],
          [p, head(p)],
        ],
        frame,
        { z: -0.12, glass, deep: 0.09, edge: 0.05 }
      )
    })
    k.box((a + b) / 2, 6.73, 0.02, b - a, 0.06, 0.12, frame)
    const board = (x: number, y: number, w: number, h: number, lines: string[], size: number) => {
      k.box(x, y, 0.02, w, h, 0.03, sign)
      lines.forEach((text, i) =>
        k.sign(
          x,
          y - h / 2 + size * (lines.length - i) + 0.02,
          0.038,
          w - 0.08,
          size,
          text,
          sign,
          '#e6e8ee',
          0,
          {
            font: 'Georgia,serif',
            height: 0.8,
            border: false,
            weight: 500,
          }
        )
      )
    }
    board(3.12, 6.47, 0.96, 0.96, ['City of Cambridge', 'Rowing Club'], 0.12)
    // The city arms between two sea horses, much simplified.
    shield(k, 3.12, 6.64, 0.24, 0.27, '#c03a3d', 0.04)
    k.box(3.12, 6.66, 0.05, 0.2, 0.05, 0.01, '#e8e2d2')
    k.box(3.12, 6.84, 0.04, 0.14, 0.08, 0.012, '#d9d5c8')
    for (const s of [-1, 1]) {
      k.box(3.12 + s * 0.17, 6.66, 0.04, 0.06, 0.25, 0.012, '#c84a48', 0, 0, s * 0.2)
      k.box(3.12 + s * 0.13, 6.49, 0.04, 0.16, 0.05, 0.012, '#d9b45c')
    }
    board(10.52, 6.46, 0.94, 0.98, ["St Mary's School", 'Cambridge'], 0.12)
    oars(k, 10.52, 6.68, 0.62, '#c9a45a', { z: 0.042, turn: 0.4, blade: '#e6ddc8' })
    shield(k, 10.52, 6.68, 0.14, 0.17, '#b59a72', 0.056)
    board(6.83, 6.53, 1.02, 0.36, ['Homerton College'], 0.1)
    shield(k, 6.83, 6.61, 0.13, 0.15, '#e4e6ec', 0.04)
    k.box(6.83, 6.62, 0.05, 0.03, 0.06, 0.008, '#b8475a')
    for (const x of [3.12, 10.52]) {
      k.box(x, 7.22, 0.09, 0.2, 0.07, 0.16, '#d5d8d8')
      k.box(x, 7.17, 0.1, 0.16, 0.03, 0.12, '#fbf3d8')
    }
  })
  railing(k, [3.83, 6.75, front - 0.14], [9.85, 6.75, front - 0.14], { ...wires, high: 1.08, bay: 1.0 })
}

/** Balcony in front of the hall, with the two flagpoles. */
function balcony(k: Kit) {
  slab(k, [2.35, 11.6], [verge, front], floor - 0.02, 0.05, '#7c7f7f')
  slab(k, [2.35, 11.6], [verge, front], floor - 0.07, 0.24, dim(trim, 0.9))
  k.box((2.35 + 11.6) / 2, floor - 0.17, -verge + 0.03, 9.3, 0.31, 0.08, trim)
  for (const u of [2.35, 11.6]) k.box(u, floor - 0.17, -(verge + front) / 2, 0.07, 0.31, front - verge, trim)
  railing(k, [2.42, floor, verge + 0.05], [11.53, floor, verge + 0.05], wires)
  // The posts stand in pairs.
  for (let i = 1; i < 7; i++)
    k.box(2.42 + (9.11 * i) / 7 + 0.09, floor + 0.53, -verge - 0.05, 0.035, 1.06, 0.035, steel)
  for (const u of [2.42, 11.53])
    railing(k, [u, floor, verge + 0.05], [u, floor, front - 0.03], { ...wires, ends: [false, true] })
  for (const [u, high] of [
    [3.95, 12.1],
    [9.95, 12.0],
  ]) {
    flagpole(k, u, verge - 0.12, deck - 0.1, high, '#eceae6')
    for (const y of [floor - 0.05, floor + 0.98]) k.box(u, y, -verge + 0.06, 0.16, 0.06, 0.2, '#c9cccb')
    k.box(u + 0.05, 8.35, -verge + 0.14, 0.05, 0.16, 0.05, '#c9cccb')
  }
}

/** Landing beside the wall, with the concrete stair up from the river. */
function stair(k: Kit, grade: Grade) {
  const [from, to] = landing
  slab(k, [out - 0.02, l], [from - 0.02, to], deck, 0.18, '#9b9d9a')
  const u = 1.72,
    wide = 1.2,
    foot = grade(u, 1.95)
  flight(k, [u, foot, 1.95], [u, deck, from], wide, '#8f959a', '#b4b1a8', true)
  const steel: RailLook = { ...wires, bay: 1.5, bars: [0.2, 0.4, 0.6, 0.8] }
  for (const s of [-1, 1]) railing(k, [u + (s * wide) / 2, foot, 1.95], [u + (s * wide) / 2, deck, from], steel)
  railing(k, [out + 0.06, deck, from], [out + 0.06, deck, to - 0.05], steel)
  // The door to the hall faces the river at the end of the landing.
  k.at(0, 0, -to, 0, () => {
    panels(
      k,
      [
        [out, base - 0.06],
        [l, base - 0.06],
        [l, under(l)],
        [out, under(out)],
      ],
      dim(metal, 0.86),
      rows
    )
    k.box(1.68, deck + 1.07, 0.03, 1.0, 2.14, 0.06, frame)
    sheet(k, 1.27, 2.09, deck + 0.03, deck + 2.06, 0.065, 'glass:#2e383f')
    k.box(1.68, deck + 1.0, 0.075, 0.82, 0.06, 0.03, frame)
  })
  // Bins under the flight.
  for (const [v, tint] of [
    [4.4, '#7d4796'],
    [5.2, '#2f5ca8'],
  ] as const) {
    const y = grade(u, v)
    k.box(u + 0.05, y + 0.5, -v, 0.55, 0.86, 0.58, tint)
    k.box(u + 0.05, y + 0.97, -v, 0.6, 0.07, 0.63, dim(tint, 0.8))
  }
}

/** The concrete landing in front, which also runs before Cambridge '99, and the lane between them. */
function hard(k: Kit, slip: number) {
  const rings: Vec2[][] = [
    [
      [-11.4, -8.0],
      [-9.6, -8.3],
      [15.5, -10],
      [15.5, 0],
      [3.45, 0],
      [-13.7, -0.6],
    ],
    [
      [-13.7, -0.6],
      [3.45, 0],
      [3.45, 2.3],
      [-2.9, 2.8],
    ],
    [
      [-2.9, 2.8],
      [3.45, 2.3],
      [2.4, 10.6],
      [-5.3, 10.6],
    ],
    [
      [-5.3, 10.6],
      [2.4, 10.6],
      [1.1, 24.2],
      [-5.6, 24.2],
    ],
  ]
  for (const ring of rings) apron(k, slip, ring, concrete)
  // Joints between the bays, dark with moss.
  for (const [a, b] of [
    [
      [3.3, -0.1],
      [3.3, -9.1],
    ],
    [
      [9.6, -0.1],
      [9.6, -9.5],
    ],
    [
      [-2.9, -4.4],
      [15.5, -4.9],
    ],
  ] as [Vec2, Vec2][])
    seam(k, slip, a, b, 0.05, 'plaster:#6f6b58')
  // Tarmac on the lane to the right.
  apron(
    k,
    slip,
    [
      [11.3, 0],
      [17.6, 0],
      [16.5, 21],
      [15.5, 24.4],
      [11.3, 24.4],
    ],
    'asphalt:#8f8d8b',
    0.004
  )
}

/** Long walls of the hall and the hipped end at the back. */
function hall(k: Kit) {
  const strip = (x: number, w: number, low: number, high: number) => {
    k.box(x, (low + high) / 2, 0.01, w + 0.1, high - low + 0.1, 0.05, frame)
    const n = Math.max(1, Math.round(w / 1.05))
    for (let i = 0; i < n; i++)
      sheet(
        k,
        x - w / 2 + (w * i) / n + 0.03,
        x - w / 2 + (w * (i + 1)) / n - 0.03,
        low,
        high,
        0.04,
        'glass:#5a6a74'
      )
  }
  const columns = [3, 6, 9, 12, 15, 18, 21]
  on(k, [l, landing[1]], [l, front], (w) => {
    panels(k, pane(0, w, base, under(l)), metal, rows, columns)
    for (const [a, b, low, high] of [
      [3.1, 6.2, 5.9, 6.4],
      [7.4, 11.5, 5.9, 6.5],
    ])
      strip(landing[1] - (a + b) / 2, b - a, low, high)
    k.box(w / 2, under(l) - 0.12, 0.02, w, 0.24, 0.05, frame)
  })
  on(k, [out, back], [out, landing[1]], (w) => {
    panels(k, pane(0, w, deck - 0.18, under(out) + 0.06), metal, rows, columns)
    strip(6.2, 2.4, 5.9, 6.4)
  })
  on(k, [r, front], [r, back], (w) => {
    panels(k, pane(0, w, base, under(r) + 0.05), metal, rows, columns)
    for (const [a, b, low, high] of [
      [7.3, 11.9, 5.85, 6.3],
      [12.72, 13.1, 5.75, 6.3],
      [14.32, 14.7, 5.75, 6.3],
      [15.6, 17.2, 5.7, 6.2],
      [20.9, 22.4, 5.6, 6.2],
    ])
      strip((a + b) / 2 - front, b - a, low, high)
  })
  on(k, [r, back], [out, back], (w) => {
    panels(k, pane(0, w, base, under(r) + 0.05), metal, rows, [2.6, 5.2, 7.8])
    for (const x of [3.1, 7.3]) {
      k.box(x, 5.75, 0.01, 1.5, 1.3, 0.06, frame)
      sheet(k, x - 0.68, x - 0.02, 5.17, 6.33, 0.045, 'glass:#4c5a63')
      sheet(k, x + 0.02, x + 0.68, 5.17, 6.33, 0.045, 'glass:#4c5a63')
    }
  })
}

function roof(k: Kit) {
  const [a, b] = eaves
  const end = back + 0.3
  const P = (u: number, y: number, v: number): Point => [u, y, -v]
  for (const [e, s] of [
    [a, -1],
    [b, 1],
  ] as const) {
    seamed(
      k,
      [P(e, top(e), verge), P(mid, ridge, verge), P(mid, ridge, hip), P(e, top(e), end)],
      2,
      cover,
      0.62
    )
    // Dark boards below the metal along the verge and the eaves.
    edgeBoard(k, P(e, top(e) - 0.03, verge - 0.01), P(mid, ridge - 0.03, verge - 0.01), 0.32, 0.06, trim)
    edgeBoard(k, P(e, top(e) + 0.045, verge - 0.03), P(mid, ridge + 0.045, verge - 0.03), 0.1, 0.1, cover)
    edgeBoard(k, P(e, top(e) - 0.03, verge), P(e, top(e) - 0.03, end), 0.3, 0.07, trim)
    k.box(e + s * 0.075, top(e) - 0.05, -(verge + end) / 2, 0.14, 0.12, end - verge, dim(trim, 0.8))
    underside(
      k,
      [P(e, under(e), verge), P(mid, under(mid), verge), P(mid, under(mid), front), P(e, under(e), front)],
      '#4b565e'
    )
    const wallU = s < 0 ? l : r
    underside(
      k,
      [P(e, under(e), front), P(wallU, under(wallU), front), P(wallU, under(wallU), end), P(e, under(e), end)],
      '#4b565e'
    )
    // Ribs of the soffit.
    for (let u = e - s * 0.4; s * (u - mid) > 0.2; u -= s * 0.42)
      k.box(u, under(u) - 0.012, -(verge + front) / 2, 0.05, 0.035, front - verge, '#39434b')
  }
  seamed(k, [P(a, top(a), end), P(b, top(b), end), P(mid, ridge, hip)], 0, cover, 0.62)
  edgeBoard(k, P(a, top(a) - 0.03, end), P(b, top(b) - 0.03, end), 0.3, 0.07, trim)
  underside(
    k,
    [P(a, under(a), end), P(b, under(b), end), P(b, under(b), back), P(a, under(a), back)],
    '#4b565e'
  )
  k.rod(mid, ridge + 0.01, -verge, mid, ridge + 0.01, -hip, 0.05, dim(cover, 0.92), 6)
  // A tie runs from the wall up to the verge on the right.
  k.rod(r - 0.4, under(r) - 0.35, -front + 0.05, 8.6, under(8.6) - 0.1, -verge - 0.2, 0.045, frame, 6)
  // Lights along the top of the hall look over the roof to the west.
  const [n, f] = [4.5, 16]
  const [e, low, high, foot] = [4.9, top(4.9) - 0.02, 10.52, 6.75]
  on(k, [e, f], [e, n], (w) => {
    sheet(k, 0, w, low, high, 0, trim)
    for (let i = 0; i < 6; i++)
      glazed(k, pane((w * i) / 6 + 0.06, (w * (i + 1)) / 6 - 0.06, low + 0.12, high - 0.04), frame, {
        z: 0.01,
        glass: 'glass:#8ea3ad',
        edge: 0.05,
      })
  })
  seamed(
    k,
    [
      P(e - 0.2, high + 0.13, n - 0.12),
      P(e - 0.2, high + 0.13, f + 0.12),
      P(foot, top(foot) + 0.01, f + 0.12),
      P(foot, top(foot) + 0.01, n - 0.12),
    ],
    2,
    cover,
    0.62
  )
  for (const v of [n, f]) {
    const ring: Point[] = [P(e, low, v), P(foot, top(foot), v), P(mid, ridge, v), P(e, high + 0.08, v)]
    for (const [i, j, m] of [
      [0, 2, 3],
      [2, 1, 3],
    ])
      if (v === n) k.tri(ring[i], ring[j], ring[m], trim)
      else k.tri(ring[i], ring[m], ring[j], trim)
    edgeBoard(
      k,
      P(e - 0.2, high + 0.12, v === n ? v - 0.12 : v + 0.12),
      P(foot, top(foot), v === n ? v - 0.12 : v + 0.12),
      0.12,
      0.05,
      trim
    )
  }
  edgeBoard(k, P(e - 0.2, high + 0.12, n - 0.12), P(e - 0.2, high + 0.12, f + 0.12), 0.12, 0.05, trim)
  vane(k, mid, verge + 0.5, ridge, 1.35, 0.34)
}

function pipes(k: Kit, grade: Grade) {
  const dark = '#23292f'
  // From the gutter of the lane side the pipe crosses to the corner of the garage.
  k.rod(r + 0.08, 7.7, -front - 0.55, r + 0.08, base - 0.1, -front - 0.55, 0.045, dark, 6)
  k.rod(r + 0.08, base - 0.1, -front - 0.55, 11.32, 2.75, -0.42, 0.045, dark, 6)
  k.rod(11.32, 2.75, -0.42, 11.32, grade(11.4, 0.4) + 0.05, -0.42, 0.045, dark, 6)
  k.box(r + 0.09, 7.62, -front - 0.55, 0.2, 0.24, 0.22, dark)
  k.rod(l - 0.08, 7.9, -front - 0.1, l - 0.08, grade(l - 0.2, front) + 0.05, -front - 0.1, 0.045, dark, 6)
  k.rod(eaves[0], 7.7, -verge - 0.6, l - 0.08, 7.0, -front - 0.1, 0.045, dark, 6)
  k.box(l - 0.09, 7.0, -front - 0.1, 0.2, 0.24, 0.2, dark)
  on(k, [r, back], [out, back], (w) => downpipe(k, w - 0.3, 7.6, grade(out + 0.3, back + 0.3) + 0.05, dark))
}

const model: BuildingDetail = {
  id: 'w13988679',
  name: 'City of Cambridge Rowing Club boathouse',
  view: [846.25, -828.71, 848.33, -838.37, 5.2],
  wall: white.tint,
  roof: 'slate:#b9bfc2',
  eaves: 8,
  mass(k, site) {
    stand(k, site, 'city', (grade, slip) => {
      const foot = Math.min(-0.3, grade(3, -0.3), grade(r + 0.3, 0), grade(out, back)) - 0.3
      garage(k, foot, grade)
      plinth(k, foot, grade)
      gable(k)
      balcony(k)
      stair(k, grade)
      hall(k)
      roof(k)
      pipes(k, grade)
      hard(k, slip)
    })
    return true
  },
}
export default model
