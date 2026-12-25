import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { boatDoor, flagpole, footing, slab, stud } from '../regional/boathouseParts'
import { coat, flat, on, slope, wall, type Look, type Point } from '../regional/defrevilleParts'
import { dim, face, panel, sheet } from '../regional/homeFinish'
import {
  apron,
  concrete,
  glazed,
  pane,
  plate,
  seam,
  shield,
  stand,
  underside,
  type Grade,
} from '../regional/kimberleyBoats'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The boathouse of Fitzwilliam College, opened in 2007. One curved metal roof
// covers a bowed balcony, white arched windows and a wall with the college goat
// and shield. The front follows photographs of 15 March 2014
// (https://www.geograph.org.uk/photo/3964395), 28 August 2018
// (https://www.geograph.org.uk/photo/5999914) and 28 October 2018
// (https://www.geograph.org.uk/photo/6450219, which also shows the side), and one
// of 13 July 2025 (https://www.geograph.org.uk/photo/8095112), when the handrail
// was red. The lower range behind follows the height survey of December 2019.
// Its walls and the end towards Banhams Close are estimates.
const brick = coat('brick:#a46a4f'),
  render = coat('render:#abb5ba')
const look: Look = { brick, red: brick, stone: '#c9c3b2', frame: '#ecebe6' }
const white = '#ecebe6',
  metal = '#b9bdbf',
  grey = '#767e84',
  red = '#7a2a30',
  cream = '#cfc6b2',
  dark = '#394046'
/** The roof is part of a circle in the plane of the front. */
const mid: Vec2 = [7.3, -3.5],
  outer = 10.95,
  inner = 10.5
const ends: Vec2 = [2.363, 1.033]
const base = 2.2,
  floor = 3.5
const [l, r] = [0.7, 12.8]
const front = -0.3,
  back = 12.5,
  set = 1.3
const under = (u: number) => mid[1] + Math.sqrt(inner * inner - (u - mid[0]) ** 2)
const ring = (t: number, by: number): Vec2 => [mid[0] + by * Math.cos(t), mid[1] + by * Math.sin(t)]
/** Underside of the roof from one place to another, as the top of a wall. */
const arc = (from: number, to: number, less = 0, n = 10): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const u = from + ((to - from) * i) / n
    return [u, under(u) - less]
  })

/** Four corners round a face seen from outside. The curve has almost level parts, which `slope` would shift. */
function plane(k: Kit, [a, b, c, d]: Point[], tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

function roof(k: Kit) {
  const n = 24
  const P = ([u, y]: Vec2, v: number): Point => [u, y, -v]
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => plane(k, [a, b, c, d], tint)
  const at = (i: number) => ends[0] + ((ends[1] - ends[0]) * i) / n
  for (let i = 0; i < n; i++) {
    const [s, t] = [at(i), at(i + 1)]
    const [a, b, c, d] = [ring(s, outer), ring(t, outer), ring(t, inner), ring(s, inner)]
    quad(P(b, front), P(a, front), P(a, back), P(b, back), metal)
    // Smooth plates make the front edge, one for every second step.
    quad(P(c, front), P(d, front), P(a, front), P(b, front), i % 6 > 2 ? '#c5c8c9' : '#bfc3c5')
    quad(P(d, back), P(c, back), P(b, back), P(a, back), grey)
    underside(k, [P(d, front), P(c, front), P(c, set + 0.05), P(d, set + 0.05)], '#f0f0ec')
    if (ring(t, inner)[0] < 4) underside(k, [P(d, set), P(c, set), P(c, back), P(d, back)], '#c9ccca')
    // Low ribs run over the curve.
    for (let v = front + 0.55; v < back - 0.1; v += 0.52) {
      const [p, q] = [ring(s, outer + 0.022), ring(t, outer + 0.022)]
      quad(P(q, v), P(p, v), P(p, v + 0.09), P(q, v + 0.09), dim(metal, 0.86))
    }
  }
  for (const [t, d] of [
    [ends[0], -1],
    [ends[1], 1],
  ]) {
    const [a, b] = [ring(t, inner - 0.02), ring(t, outer + 0.03)]
    const order =
      d < 0
        ? [P(a, back), P(a, front), P(b, front), P(b, back)]
        : [P(a, front), P(a, back), P(b, back), P(b, front)]
    quad(order[0], order[1], order[2], order[3], '#a9aeb1')
    k.rod(a[0], a[1], -front, a[0], a[1], -back, 0.05, grey, 6)
  }
}

/** A rearing goat in dark metal, facing left. X and y are the middle and the foot. */
function goat(k: Kit, x: number, y: number, h: number, z: number) {
  const tint = '#6b767c',
    line = '#434b51'
  const at = ([px, py]: Vec2): Vec2 => [x + ((px - 265) / 365) * h, y + ((550 - py) / 365) * h]
  for (const part of [
    [
      [272, 548],
      [290, 548],
      [316, 438],
      [280, 432],
    ],
    [
      [326, 540],
      [346, 540],
      [360, 425],
      [322, 438],
    ],
    [
      [280, 440],
      [356, 440],
      [358, 395],
      [330, 350],
      [296, 312],
      [228, 350],
      [236, 384],
    ],
    [
      [222, 352],
      [300, 326],
      [297, 250],
      [285, 222],
      [252, 214],
      [228, 268],
      [216, 310],
    ],
    [
      [200, 272],
      [212, 276],
      [250, 262],
      [270, 224],
      [254, 208],
      [226, 234],
    ],
    [
      [238, 344],
      [246, 366],
      [176, 398],
      [166, 388],
    ],
    [
      [226, 322],
      [232, 346],
      [172, 374],
      [164, 364],
    ],
  ] as Vec2[][]) {
    const points = part.map(at)
    const area = points.reduce((s, [a, b], i) => {
      const [c, d] = points[(i + 1) % points.length]
      return s + a * d - c * b
    }, 0)
    plate(k, area > 0 ? points : points.reverse(), tint, z)
  }
  const horn: Vec2[] = [
    [252, 214],
    [262, 196],
    [282, 188],
    [310, 198],
  ]
  for (let i = 1; i < horn.length; i++) stud(k, at(horn[i - 1]), at(horn[i]), 0.034 * h, line, z + 0.004, 0.012)
  for (const [a, b] of [
    [
      [212, 280],
      [220, 300],
    ],
    [
      [352, 384],
      [372, 378],
    ],
  ] as Vec2[][])
    stud(k, at(a), at(b), 0.05 * h, '#e6e8e6', z + 0.004, 0.012)
}
/** College shield: a gold and white cross in the chief, lozenges below. */
function arms(k: Kit, x: number, y: number, w: number, h: number, z: number) {
  shield(k, x, y, w, h, '#e9e4dd', z)
  const crimson = '#b23a40'
  const top = y + h / 2
  for (const t of [0.12, 0.3])
    for (const s of [-1, 1])
      k.box(x + s * w * 0.27, top - h * t, z + 0.006, w * 0.42, h * 0.075, 0.01, '#b5563c')
  for (let row = 0; row < 5; row++) {
    const wide = [1, 1, 0.92, 0.72, 0.36][row] * w
    const n = [5, 4, 5, 4, 1][row]
    for (let i = 0; i < n; i++) {
      const cx = x + ((i + 0.5) / n - 0.5) * wide,
        cy = top - h * (0.47 + row * 0.105)
      plate(
        k,
        [
          [cx, cy - h * 0.062],
          [cx + wide / n / 2.1, cy],
          [cx, cy + h * 0.062],
          [cx - wide / n / 2.1, cy],
        ],
        crimson,
        z + 0.006
      )
    }
  }
}

function ground(k: Kit, foot: number, grade: Grade) {
  const [a, b] = [4.5, 11.85]
  const low = footing(grade, (a + b) / 2, b - a)
  wall(k, [l, 0], [r, 0], base, look, {
    base: foot,
    lights: [{ x: (a + b) / 2 - l, w: b - a, low, top: base, panes: 'open', head: 'none', deep: 0.3 }],
  })
  k.at(0, 0, 0, 0, () => {
    // Render over the brick, and a cream lintel above the shutter.
    panel(k, l, a, base, 2.97, 0, render)
    panel(k, b, r, base, 2.97, 0, render)
    k.box((a + b) / 2, 2.78, -0.04, b - a, 0.42, 0.1, cream)
    boatDoor(k, (a + b) / 2, low, 2.57, b - a, red, { look: 'roller', z: -0.24, dark: 0.72 })
    for (const x of [a, b]) {
      k.box(x, (low + 2.57) / 2, -0.12, 0.12, 2.57 - low, 0.24, '#cfcfc8')
    }
    k.box((l + a) / 2, base, 0.008, a - l, 0.05, 0.03, '#c4c9ca')
    k.box((b + r) / 2, base, 0.008, r - b, 0.05, 0.03, '#c4c9ca')
    k.cyl(7.9, 2.86, 0.1, 0.07, 0.1, 0.16, '#2e3337', 10, Math.PI / 2.6)
    for (const x of [4.12, 12.1]) {
      k.rod(x, 2.9, 0.1, x, foot + 0.35, 0.1, 0.055, '#dcdcd6', 8)
      k.box(x, 2.45, 0.08, 0.16, 0.05, 0.14, '#c8c8c2')
    }
  })
}

/** White windows under the curve, set back behind the balcony. */
function windows(k: Kit) {
  const [a, b] = [4.1, 12.5]
  const head = (u: number) => 6.32 - (u - 8.5) ** 2 / 13.5
  k.at(0, 0, 0, 0, () => {
    plate(k, [[l, 2.97], [a, 2.97], ...arc(a, l)], render)
    plate(k, [[b, 2.97], [r, 2.97], ...arc(r, b, 0, 2)], render)
    goat(k, 2.02, 3.48, 0.98, 0.02)
    arms(k, 2.08, 2.82, 0.42, 0.54, 0.02)
  })
  on(k, [a, 0], [a, set], (w) => sheet(k, 0, w, floor, under(a), 0, '#d9dad5'))
  on(k, [b, set], [b, 0], (w) => sheet(k, 0, w, floor, under(b), 0, '#d9dad5'))
  k.at(0, 0, -set, 0, () => {
    plate(k, [[a, floor], [b, floor], ...arc(b, a, 0.02)], white)
    const rail = 5.55
    const glass = ['glass:#35424b', 'glass:#41505a', 'glass:#2f3b44']
    const lights: [number, number, boolean][] = [
      [4.5, 5.1, false],
      [5.16, 5.76, false],
      [5.9, 6.55, true],
      [6.57, 7.2, true],
      [7.32, 7.89, false],
      [7.93, 8.51, false],
      [8.57, 9.2, false],
      [9.24, 9.88, false],
      [10.02, 10.62, true],
      [10.64, 11.24, true],
      [11.38, 11.9, false],
      [11.94, 12.38, false],
    ]
    lights.forEach(([p, q, door], i) => {
      const tint = glass[i % 3]
      const low = floor + (door ? 0.04 : 0.1)
      const [s, t] = [Math.min(rail - 0.05, head(p)), Math.min(rail - 0.05, head(q))]
      glazed(
        k,
        [
          [p, low],
          [q, low],
          [q, t],
          [p, s],
        ],
        white,
        { z: 0.012, glass: tint, edge: door ? 0.11 : 0.05, deep: 0.05 }
      )
      if (door) {
        k.box((p + q) / 2, floor + 0.2, 0.03, q - p - 0.1, 0.3, 0.05, white)
        k.box(i % 2 ? p + 0.06 : q - 0.06, floor + 1.02, 0.075, 0.03, 0.16, 0.05, '#4b5257')
      }
      // The outer lights end in a point where the curve meets the rail.
      const foot = rail + 0.03,
        reach = Math.sqrt((6.32 - foot) * 13.5)
      const [from, to] = [Math.max(p, 8.5 - reach), Math.min(q, 8.5 + reach)]
      if (to - from < 0.35) return
      const top: Vec2[] = [
        [from, foot],
        [to, foot],
      ]
      if (head(to) > foot + 0.02) top.push([to, head(to)])
      if (head(from) > foot + 0.02) top.push([from, head(from)])
      glazed(k, top, white, { z: 0.012, glass: tint, edge: 0.045, deep: 0.05 })
    })
  })
  // White post at the open corner.
  k.box(12.62, (floor + under(12.62)) / 2, -0.12, 0.16, under(12.62) - floor, 0.16, white)
}

function balcony(k: Kit) {
  const [a, b] = [3.0, 12.75]
  const bow = (u: number) => -0.22 - 0.72 * (1 - ((u - (a + b) / 2) / ((b - a) / 2)) ** 2)
  const n = 12
  const line = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const u = a + ((b - a) * i) / n
    return [u, bow(u)]
  })
  const edge: Vec2[] = [[a, 0], ...line, [b, 0]]
  const deck: Point[] = [...line, [b, set] as Vec2, [a, set] as Vec2].map(([u, v]) => [u, floor, -v])
  slope(k, deck, flat('#9d948a'))
  underside(
    k,
    [...line, [b, 0] as Vec2, [a, 0] as Vec2].map(([u, v]): Point => [u, 3.0, -v]),
    '#6a7176'
  )
  slab(k, [4.1, 12.5], [0, set], floor - 0.02, 0.1, '#8a8278')
  const high = 1.1
  for (let i = 1; i < edge.length; i++)
    on(k, edge[i - 1], edge[i], (w) => {
      sheet(k, -0.005, w + 0.005, 3.0, floor - 0.06, 0, grey)
      k.box(w / 2, floor - 0.04, 0.02, w + 0.03, 0.09, 0.1, '#8e5f4c')
      k.box(w / 2, 3.03, 0.02, w + 0.02, 0.05, 0.08, dim(grey, 0.8))
      k.box(w / 2, floor + high, -0.03, w + 0.05, 0.075, 0.09, '#e4e4df')
      for (const y of [floor + 0.12, floor + high - 0.14]) k.box(w / 2, y, -0.03, w + 0.01, 0.03, 0.03, dark)
      const m = Math.max(1, Math.round(w / 0.115))
      for (let j = 1; j < m; j++) k.box((w * j) / m, floor + 0.53, -0.03, 0.018, 0.84, 0.018, dark)
      // Posts run down over the edge of the deck.
      k.box(0, floor + 0.32, 0.01, 0.05, 1.56, 0.06, '#8b9297')
    })
  k.at(0, 0, 0, 0, () => k.box(b, floor + 0.32, 0.02, 0.05, 1.56, 0.06, '#8b9297'))
  // Flagpole before the middle of the balcony.
  const u = 7.32
  flagpole(k, u, bow(u) - 0.14, 3.0, 11.7, '#e9e9e4')
  for (const y of [3.2, floor + high - 0.05]) k.box(u, y, -bow(u) + 0.04, 0.14, 0.06, 0.2, '#c9cccb')
}

function sides(k: Kit, foot: number, grade: Grade) {
  const strip = (x: number, w: number, low: number, high: number) => {
    k.box(x, (low + high) / 2, 0.012, w + 0.1, high - low + 0.1, 0.05, '#d4d6d3')
    const n = Math.max(1, Math.round(w / 0.85))
    for (let i = 0; i < n; i++) {
      const [a, b] = [x - w / 2 + (w * i) / n + 0.03, x - w / 2 + (w * (i + 1)) / n - 0.03]
      sheet(k, a, b, low, high, 0.04, 'glass:#59666e')
      for (let u = a + 0.12; u < b - 0.05; u += 0.13)
        k.box(u, (low + high) / 2, 0.055, 0.016, high - low, 0.016, '#7b8184')
    }
  }
  const skin = (k: Kit, w: number, high: number) => {
    panel(k, 0, w, base, high, 0, render)
    k.box(w / 2, base, 0.008, w, 0.05, 0.03, '#c4c9ca')
  }
  // East side, beside the path.
  const door = grade(r + 0.3, 0.75) + 0.01
  wall(k, [r, 0], [r, back], base, look, {
    base: foot,
    lights: [{ x: 0.78, w: 0.92, low: door, top: door + 2.05, panes: 'open', head: 'none', deep: 0.1 }],
    more: (w) => {
      boatDoor(k, 0.78, door, door + 2.04, 0.92, red, { z: -0.06, leaves: 1 })
      skin(k, w, under(r))
      strip(7.45, 2.5, 4.5, 5.08)
      strip(10.65, 1.9, 4.55, 5.05)
      for (const x of [1.55, 9.45]) downpipe(k, x, under(r) - 0.05, foot + 0.4, '#a3a8aa')
      k.box(4.1, 3.05, 0.06, 0.26, 0.4, 0.12, '#565c60')
      k.box(4.55, 3.1, 0.06, 0.18, 0.18, 0.12, '#e2e2dc')
    },
  })
  // West side, with the deep eaves where it steps in.
  wall(k, [l, 8], [l, 0], base, look, { base: foot, more: (w) => skin(k, w, under(l)) })
  wall(k, [3.5, 8], [l, 8], base, look, {
    base: foot,
    more: () =>
      plate(
        k,
        [
          [0, base],
          [2.8, base],
          [2.8, under(l)],
          [0, under(3.5)],
        ],
        render
      ),
  })
  wall(k, [3.5, back], [3.5, 8], base, look, {
    base: foot,
    more: (w) => {
      skin(k, w, under(3.5))
      strip(2.2, 1.7, 3.9, 4.5)
    },
  })
  // The high part closes above the range behind.
  on(k, [r, back], [3.5, back], (w) =>
    plate(k, [[0, base], [w, base], ...arc(3.5, r, 0, 12).map(([u, y]): Vec2 => [r - u, y])], render)
  )
}

/** The lower range behind has its own flatter curve. */
function rear(k: Kit, foot: number, grade: Grade) {
  const [a, b] = [3.3, 12.75],
    eaves = 4.95,
    crown = 5.88,
    far = (u: number) => 24.75 - ((u - 3.5) * 1.0) / 9.3
  const c = (a + b) / 2,
    half = (b - a) / 2 + 0.3
  const y = (u: number) => crown - (crown - eaves) * ((u - c) / half) ** 2
  const n = 10
  for (let i = 0; i < n; i++) {
    const [p, q] = [c - half + (2 * half * i) / n, c - half + (2 * half * (i + 1)) / n]
    const quad = (up: number, from: number, to: (u: number) => number): Point[] => [
      [p, y(p) + up, -from],
      [q, y(q) + up, -from],
      [q, y(q) + up, -to(q)],
      [p, y(p) + up, -to(p)],
    ]
    plane(
      k,
      quad(0, back, (u) => far(u) + 0.25),
      metal
    )
    for (let v = back + 0.3; v < 23.6; v += 0.52)
      plane(
        k,
        quad(0.02, v, () => v + 0.09),
        dim(metal, 0.86)
      )
    // Edge above the back wall.
    face(
      k,
      [
        [q, y(q) - 0.26, -far(q) - 0.25],
        [p, y(p) - 0.26, -far(p) - 0.25],
        [p, y(p) + 0.02, -far(p) - 0.25],
        [q, y(q) + 0.02, -far(q) - 0.25],
      ],
      flat('#aab0b2'),
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]
    )
  }
  for (const [u, s] of [
    [c - half, -1],
    [c + half, 1],
  ]) {
    k.box(u, eaves - 0.12, -(back + far(u) + 0.25) / 2, 0.08, 0.28, far(u) + 0.25 - back, '#a4aaad')
    k.box(u - s * 0.17, eaves - 0.24, -(back + far(u)) / 2, 0.3, 0.04, far(u) - back, '#c9ccca')
  }
  wall(k, [b, back], [b, far(b)], eaves - 0.05, look, {
    base: foot,
    more: () => {
      downpipe(k, 0.5, eaves - 0.2, foot + 0.4, '#a3a8aa')
      for (const x of [3.4, 7.2]) strip(k, x)
    },
  })
  wall(k, [a, far(a)], [a, back], eaves - 0.05, look, {
    base: foot,
    more: () => {
      for (const x of [3.2, 7.4]) strip(k, x)
    },
  })
  const line = Array.from({ length: 9 }, (_, i): Vec2 => {
    const t = i / 8,
      u = b + (a - b) * t
    return [t * Math.hypot(b - a, far(a) - far(b)), y(u) - 0.06]
  })
  const low = grade(9.4, far(9.4) + 0.35) + 0.01
  wall(k, [b, far(b)], [a, far(a)], line, look, {
    base: foot,
    lights: [{ x: b - 9.4, w: 1.7, low, top: low + 2.1, panes: 'open', head: 'brick', deep: 0.1 }],
    more: () => {
      boatDoor(k, b - 9.4, low, low + 2.09, 1.7, red, { z: -0.06 })
      strip(k, 6.7)
    },
  })
}
function strip(k: Kit, x: number, w = 1.6, low = 3.4, high = 3.95) {
  k.box(x, (low + high) / 2, 0.012, w + 0.1, high - low + 0.1, 0.05, '#d4d6d3')
  for (const s of [-1, 1])
    sheet(k, x + (s * w) / 4 - w / 4 + 0.03, x + (s * w) / 4 + w / 4 - 0.03, low, high, 0.04, 'glass:#4d5a62')
}

const model: BuildingDetail = {
  id: 'w289755907',
  name: 'Fitzwilliam College Boathouse',
  view: [814.98, -863.03, 816.36, -875.24, 3.8],
  wall: brick.tint,
  roof: 'slate:#b9bdbf',
  eaves: 5,
  mass(k, site) {
    stand(k, site, 'fitzwilliam', (grade, slip) => {
      const foot = Math.min(-0.3, grade(l, -0.3), grade(r, -0.3), grade(r + 0.3, 8), grade(3.5, 24.9)) - 0.3
      ground(k, foot, grade)
      windows(k)
      balcony(k)
      sides(k, foot, grade)
      roof(k)
      rear(k, foot, grade)
      // Concrete down to the river, and gravel beside the wall.
      apron(
        k,
        slip,
        [
          [-9.78, -8.14],
          [17.6, -12.76],
          [18.4, -4.7],
          [12.8, 0],
          [0, 0],
          [-9.6, -1],
        ],
        concrete
      )
      apron(
        k,
        slip,
        [
          [12.8, 0],
          [18.4, -4.7],
          [14.1, 6.5],
          [12.8, 8],
        ],
        'aggregate:#b9a98c',
        0.004
      )
      for (const [a, b] of [
        [
          [4.4, -0.1],
          [4.4, -10.4],
        ],
        [
          [8.9, -0.1],
          [8.9, -11.1],
        ],
        [
          [13.3, -0.6],
          [13.3, -11.8],
        ],
      ] as [Vec2, Vec2][])
        seam(k, slip, a, b, 0.05, 'plaster:#6f6b58')
    })
    return true
  },
}
export default model
