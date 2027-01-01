import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import {
  board,
  eavesBoard,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { closeBoards } from '../closeBoards'
import { pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, east, front, screen } from './plans/lammasPavilion'

// D04 B696, Anglia Orthodontics. The 2018 Greenway aerial, p.46, shows
// the two cross gables. The TL4055 last returns give a long central
// ridge at 6.6 m and a lower, flat-roofed projection on the south.
// The finish of the east flank is visible from 18 Lammas Field.
const depth = 9.24,
  eaves = 3.04,
  high = 6.626
const bays = [5.708, 15.701],
  half = 3.429
const trim = '#473e3a',
  gutter = 'metal:#3b3936',
  edge = '#845647'
const clay = coat('agedClay:#765246')
const bands: Bands = [
  [0.276, coat('gault:#968065')],
  [7, coat('gault:#c4ae84')],
]

// Each triangular roof on the right and left reaches the main ridge
// at a single point. The adjacent trapezoids share the valley edges.
function roof(k: Kit, s: Site) {
  const w = s.width,
    over = 0.16
  const heel = eaves - ((high - eaves) * over) / (depth / 2),
    span = half * (1 + over / (depth / 2))
  const apex = (x: number): Point => [x, high, -depth / 2]
  for (const side of [1, -1]) {
    const z = side === 1 ? 0 : -depth
    const foot = (x: number): Point => [x, heel, z + side * over]
    let left = -over,
      start = left
    const slopeTo = (right: number, end: number) => {
      slope(k, s, [foot(left), foot(right), apex(end), apex(start)], clay, eaves)
      eavesBoard(k, [side === 1 ? left : right, z], [side === 1 ? right : left, z], eaves, {
        trim,
        gutter,
        out: over,
        drop: eaves - heel,
      })
    }
    for (const x of bays) {
      slopeTo(x - span, x)
      const peak: Point = [x, high, z + side * over]
      for (const dx of [-span, span]) {
        const corner = foot(x + dx)
        slope(k, s, [corner, apex(x), peak], clay, eaves)
        ridge(k, corner, apex(x), gutter, 0.033)
      }
      ridge(k, peak, apex(x), edge, 0.081)
      verge(
        k,
        [
          [x - span, heel],
          [x, high],
          [x + span, heel],
        ],
        peak[2],
        trim,
        0.166,
        0.069
      )
      left = x + span
      start = x
    }
    slopeTo(w + over, w + over)
  }
  ridge(k, apex(-over), apex(w + over), edge, 0.079)
  for (const x of [0, w]) {
    onEdge(k, x ? [w, 0] : [0, -depth], x ? [w, -depth] : [0, 0], () => {
      verge(
        k,
        [
          [-over, heel],
          [depth / 2, high],
          [depth + over, heel],
        ],
        over,
        trim,
        0.161,
        0.081
      )
    })
  }
}

// Only the closed vestibule has a view in. Estimate a small reception
// with a glazed entrance, counter and linked waiting seats. Keep the
// privacy glazing on the other rooms.
function reception(k: Kit, door: Opening) {
  const x = door.x
  lights(k, door, { frame: trim, parts: 2, transom: 2.158, glass: 'plateGlass:#a3b8b7' })
  for (const side of [-1, 1]) {
    k.box(x + side * 0.13, 1.11, -0.058, 0.024, 0.419, 0.076, 'metal:#b4bdbb')
    k.box(x + side * 0.513, 0.987, -0.149, 0.94, 0.077, 0.013, '#adcbcb')
  }
  k.box(x, 0.157, -0.124, 2.031, 0.13, 0.042, trim)
  k.box(x, 2.64, 0.632, 2.58, 0.156, 1.318, trim)
  k.box(x, 2.739, 0.632, 2.615, 0.065, 1.355, 'metal:#707878')
  k.box(x, 2.542, 0.652, 1.19, 0.032, 0.136, '!#fffae4')
  board(k, x, 2.682, 1.337, 2.394, 0.296, (c, w, h) => {
    c.fillStyle = '#f1f0eb'
    c.fillRect(0, 0, w, h)
    c.font = 'bold ' + h * 0.56 + 'px Arial'
    c.fillStyle = '#216377'
    c.fillText('Anglia Orthodontics', w / 2, h * 0.53, w * 0.94)
  })
  k.at(x, 0.05, 0, 0, () => {
    const pale = '#ded8c9',
      blue = '#4d848d'
    k.box(0, -0.03, -1.974, 4.26, 0.06, 3.947, '#958e7d')
    k.box(0, 2.538, -1.974, 4.26, 0.089, 3.947, pale)
    k.box(0, 1.25, -3.95, 4.29, 2.5, 0.11, pale)
    for (const side of [-1, 1]) {
      k.box(side * 2.12, 1.25, -1.994, 0.077, 2.5, 3.971, pale)
      k.box(side * 1.601, 1.25, -0.224, 1.07, 2.5, 0.08, pale)
    }
    k.box(0, 2.48, -2.391, 1.622, 0.04, 0.579, '!#fff9e9')
    k.box(0.548, 0.471, -2.473, 2.23, 0.941, 0.51, blue)
    k.box(0.548, 0.979, -2.473, 2.346, 0.074, 0.674, '#d0b082')
    k.box(0.626, 1.107, -2.473, 0.063, 0.168, 0.075, trim)
    k.box(0.626, 1.319, -2.473, 0.582, 0.34, 0.042, trim, 0, -0.128)
    k.box(0.264, 1.618, -3.875, 1.743, 0.432, 0.034, blue)
    for (const z of [-1.117, -1.848, -2.579]) {
      k.box(-1.64, 0.46, z, 0.478, 0.08, 0.574, blue)
      k.box(-1.862, 0.728, z, 0.072, 0.481, 0.574, blue, 0, 0, 0.082)
      k.box(-1.673, 0.223, z, 0.135, 0.436, 0.069, gutter)
    }
  })
}

function glazing(k: Kit, o: Opening) {
  lights(k, o, { frame: trim, parts: o.w > 2 ? 3 : 2, transom: o.top - 0.384, glass: 'glass:#939d9a' })
  sill(k, o, '#96846e', 0.046, 0.068, 0.05)
}

function elevations(k: Kit, s: Site) {
  const w = s.width,
    [a, b] = bays
  const win = (x: number, wide: number) => opening(x, wide, 0.833, 2.309)
  // The main wall alone reaches both gables. Behind the lower wing
  // its western part is blind.
  const gable = (left: number, right: number, x: number, windows: Opening[]) => {
    for (const face of [1, -1]) {
      const front = face === 1,
        z = front ? 0 : -depth
      const start = front ? left : right,
        end = front ? right : left
      const c = Math.abs(x - start)
      const ops = (front ? windows : windows.filter((o) => o.x < 10)).map((o) => ({
        ...o,
        x: Math.abs(o.x - start),
      }))
      const tops: Vec2[] = [
        [0, eaves],
        [c - half, eaves],
        [c, high],
        [c + half, eaves],
        [right - left, eaves],
      ]
      wall(k, s, [start, z], [end, z], { bands, ops, tops, phase: start }, () => {
        for (const o of ops) glazing(k, o)
        if (front || x === a) pipe(k, front ? right - left - 0.12 : 0.121, 0.104, eaves - 0.092, 0.165, gutter)
      })
    }
  }
  const l = 9.415,
    r = 11.947
  gable(0, l, a, [win(1.69, 1.735), win(a, 3.246), win(8.494, 1.124)])
  gable(r, w, b, [win(12.898, 1.19), win(b, 3.19), win(19.67, 1.787), win(22.326, 1.682)])
  const door = opening((r - l) / 2, 2.147, 0.061, 2.451, 0.181)
  wall(k, s, [l, 0], [r, 0], { bands, tops: eaves, ops: [door] }, () => reception(k, door))
  wall(k, s, [r, -depth], [l, -depth], { bands, tops: eaves })
  for (const x of [0, w]) {
    const ops = [win(2.354, 1.945), win(6.702, 1.933)]
    const tops: Vec2[] = [
      [0, eaves],
      [depth / 2, high],
      [depth, eaves],
    ]
    wall(k, s, x ? [x, 0] : [x, -depth], x ? [x, -depth] : [x, 0], { bands, tops, ops }, () => {
      for (const o of ops) glazing(k, o)
    })
  }
  const [p] = s.ring,
    q = s.ring[5]
  const ops = [win(2.381, 1.78), win(5.442, 1.882), win(11.528, 1.885)]
  const exit = opening(8.414, 1.042, 0.082, 2.257)
  const top = 2.738
  wall(k, s, [w, -depth], q, { bands, tops: top })
  wall(k, s, p, [p[0], -depth], { bands, tops: top })
  wall(k, s, q, p, { bands, tops: top, ops: [...ops, exit] }, () => {
    for (const o of ops) glazing(k, o)
    lights(k, exit, { parts: 1, frame: trim, glass: '#63584d' })
    k.box(exit.x - 0.384, 1.068, -0.044, 0.034, 0.196, 0.098, gutter)
  })
  const centre = (p[0] + w) / 2
  k.box(centre, top, -10.737, w - p[0] + 0.137, 0.152, 3.213, trim)
  k.box(centre, top + 0.083, -10.737, w - p[0] + 0.171, 0.025, 3.246, '#73716a')
}

export default {
  homes: {
    w209786207(k, site) {
      rigid(k, foundationLevel(site), () =>
        onFront(k, site, 3, (s) => {
          elevations(k, s)
          roof(k, s)
        })
      )
    },
  },
  *paint(k) {
    closeBoards(k, screen, 1.66, ['#79644f', '#705c48', '#7e6954'])
    yield
    thicket(k, front, 0.812, 1.043, { size: 0.247, sprays: 16, core: ['#58713b', '#637e45'] })
    thicket(k, east, 0.987, 1.448, { size: 0.29, sprays: 19, core: ['#62804b', '#557436'] })
    yield
    // The operator confirms limited parking, including a bookable
    // accessible space. Leave the apron and the route to the door open.
    pave(k, [at(-4.02, -9.176), at(0.016, -9.176), at(0.016, 1.23), at(-4.02, 0.498)], 0.005, 'asphalt:#807e77')
    pave(
      k,
      [at(0.006, -0.011), at(13.977, -0.011), at(13.977, 2.924), at(0.005, 0.788)],
      0.011,
      'pavers:#b0a591'
    )
    for (const x of [15.12, 16.4, 18.882, 19.7, 22.71, 23.54]) shrub(k, ...at(x, 1.071), 0.71, '#69814c')
  },
} satisfies Place
