import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import {
  block,
  coat,
  flat,
  on,
  panel,
  sheet,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { apron, casement, chimney, climb, dark, eavesOn, onFront, pitched, roofAt, shopfront } from '../regional/mitchamsParts'
import { arch, downpipe, leaves } from '../regional/tenisonMasonry'
import { waterman } from '../regional/mitchamsPlan'
import type { BuildingDetail } from './types'

// The Waterman and the shop beside it, 32 and 30 Chesterton Road, on the corner
// of Victoria Avenue. Red brick below, pebble-dash above, a stepped gable on the
// cut corner, a plain one over the long front and a band of flower boxes between.
// N Chadwick, 24 September 2019: https://www.geograph.org.uk/photo/6666985
// Martin Tester, 28 July 2022: https://www.geograph.org.uk/photo/7240126 and
// https://www.geograph.org.uk/photo/7240008
// N Chadwick, 20 February 2016, before the repaint: https://www.geograph.org.uk/photo/4973741
// Ridges and eaves come from the Environment Agency survey. The two wings and
// the yard behind have no photograph.
const brick = coat('brick:#8c6150'),
  render = coat('render:#dbd8d6'),
  tile = coat('plain:#64534a')
const low: Look = { brick, red: coat('brick:#985f4b'), stone: '#7b4637', frame: '#23272c' }
const high: Look = { brick: render, red: coat('brick:#8c6150'), stone: '#6f4235' }
const navy = '#222b33',
  graphite = '#3a3d42'
const pub = 11.6,
  { long, deep, splay } = waterman
const eaves = 5.75,
  ridge = 8.75,
  course = 3.05
const pitch = (ridge - eaves) / (deep / 2)
/** Corners of the plan, seen from Chesterton Road. */
const avenue: [Vec2, Vec2] = [
  waterman.yard,
  splay[0],
]
const gable = { at: 5.7, half: 3.1, top: 8.72 }

const hole = (x: number, w: number, sill: number, top: number): Light => ({ x, w, low: sill, top, panes: 'open', head: 'none' })

const greens = foliage('#6d8f3f')
/** One flower with five petals which looks out from the wall. */
function bloom(k: Kit, x: number, y: number, z: number, r: number, tint: string, turn: number) {
  for (let i = 0; i < 5; i++) {
    const at = (a: number, q: number, out: number): Point => [x + q * Math.cos(a), y + q * Math.sin(a), z + out]
    const a = turn + (i * Math.PI * 2) / 5
    k.tri(at(a, 0.1 * r, 0), at(a - 0.62, r, 0.012), at(a + 0.62, r, 0.012), tint)
  }
}
/** Flowers and leaves which hang from a row of boxes, about as they stood in both summers. */
function flowers(k: Kit, w: number, y = 3.02) {
  k.box(w / 2, y - 0.04, 0.17, w, 0.2, 0.22, '#33362a')
  const n = Math.round(w / 0.034)
  for (let i = 0; i < n; i++) {
    const a = (i * 0.618) % 1,
      b = (i * 0.7549) % 1,
      c = (i * 0.5698) % 1
    const x = ((i + 0.5) / n) * w,
      drop = -0.4 + 0.72 * a
    // Some branches stand up from the box, the lower ones hang from it.
    const up = drop > 0 ? 1 : -1,
      light = greens.light ?? 1
    leafCard(
      k,
      (u, v) => [x + u * 0.14 + (c - 0.5) * 0.2 * v, y + drop + up * (v - 0.4) * 0.34, 0.2 + 0.14 * b + v * 0.09],
      greens.tints[i % greens.tints.length],
      [0.6 * light, 1.1 * light]
    )
    // Red geraniums stand on top. White and violet flowers hang below them, each in its own patches.
    const patch = (Math.sin(x * 9.1) + Math.sin(x * 5.3 + 2) + 1.4 * (c - 0.5)) / 2
    const hanging = patch > 0.1 ? ['#ecebf0', '#e2e1ea', '#f1f0f3'][i % 3] : ['#6a62b0', '#8b7dc4', '#574f9c'][i % 3]
    const tint = drop > 0.14 ? (i % 5 < 3 ? '#b8262a' : '#cf5f68') : hanging
    bloom(k, x + 0.05 * (c - 0.5), y + drop + (up > 0 ? 0.12 : -0.05), 0.36 + 0.1 * b, 0.058 + 0.024 * c, tint, c * 6)
    if (drop < 0.05) bloom(k, x + 0.02, y + drop + 0.12 - 0.24 * b, 0.38 + 0.08 * c, 0.058, hanging, b * 6)
  }
}
function lamp(k: Kit, x: number, y: number) {
  k.rod(x, y, 0.02, x, y + 0.16, 0.3, 0.014, '#17191b', 5)
  k.cyl(x, y + 0.1, 0.36, 0.03, 0.085, 0.12, '#17191b', 8, 0.5)
}
function board(k: Kit, x: number, y: number, w: number, h: number, text: string) {
  k.box(x, y, 0.06, w, h, 0.05, navy)
  k.sign(x, y - 0.01, 0.088, w - 0.1, h - 0.06, text, navy, '#dfe3e4', 0, { border: false, height: 0.62, tracking: 0.05, weight: 500, pixelsPerMetre: 300 })
  for (const s of [-1, 1]) lamp(k, x + s * w * 0.2, y + h / 2 + 0.06)
}
/** Dark joinery of the bar windows, with plants and shelves kept out of the picture. */
function barWindow(k: Kit, x: number, sill: number, w: number, top: number, lights: number) {
  casement(k, x, sill, w, top, { lights, frame: '#23282d', z: -0.09, vents: Array.from({ length: lights }, (_, i) => i), vent: 0.24 })
}

function front(k: Kit) {
  // Measured along the photograph of 2019 from the corner pier.
  const bars: [number, number, number][] = [
    [1.1, 1.1, 2],
    [3.42, 1.2, 2],
    [5.87, 1.95, 3],
  ]
  const upper: [number, number, number, number[]][] = [
    [1.1, 1.05, 2, []],
    [3.55, 1.2, 2, [1]],
    [5.72, 0.62, 1, []],
    [7.97, 1.2, 2, [0]],
    [10.43, 1.25, 2, [0]],
  ]
  wall(k, [0, 0], [pub, 0], course, low, {
    base: -0.35,
    lights: [
      ...bars.map(([x, w]) => hole(x, w, 0.98, 2.42)),
      hole(8.32, 0.92, 0.06, 2.35),
      { ...hole(10.5, 1.75, 0.06, 2.58), rise: 0.87, deep: 0.55 },
    ],
    more: (w) => {
      for (const [x, wide, n] of bars) barWindow(k, x, 0.98, wide, 2.42, n)
      // The glazed door, and the arched porch with its own door inside.
      leaves(k, 8.32, 0.08, 0.92, 2.26, -0.04, 1, '#262d35', [
        [0.16, 0.8, false],
        [0.95, 2.05, true],
      ])
      sheet(k, 9.5, 11.5, 0, 2.7, -0.55, '#1f2428')
      leaves(k, 10.5, 0.08, 1.0, 2.1, -0.5, 1, '#28323a', [
        [0.16, 0.8, false],
        [0.95, 1.95, true],
      ])
      arch(k, { x: 10.5, w: 1.75, sill: 0.06, head: 2.58, rise: 0.87 }, 0.23, low.red.tint)
      k.box(10.5, 0.03, -0.2, 1.75, 0.1, 0.75, '#8b857b')
      k.box(9.15, 1.65, 0.03, 0.42, 0.55, 0.05, '#a58a4d')
      k.box(9.15, 1.65, 0.05, 0.34, 0.46, 0.03, '#e6e3d8')
      k.box(2.25, 1.75, 0.03, 0.42, 0.75, 0.04, '#24282a')
      panel(k, 0, w, -0.35, 0.33, 0.012, flat('#3a332f'))
      // Long benches with orange seats below the windows.
      const { at, out, w: seat, d, high: h } = waterman.benches
      for (const x of at) {
        k.box(x, h, out, seat, 0.05, d, '#a5533a')
        for (const s of [-1, 1]) k.rod(x + s * 0.7, h, 0.35, x + s * 0.7, 0.05, 0.1, 0.018, '#2c2e30', 5)
      }
      flowers(k, w)
      downpipe(k, 0.12, eaves - 0.1, 0.02, dark, 0.1)
      downpipe(k, pub - 0.08, eaves - 0.1, 3.4, dark, 0.09)
    },
  })
  const step = gable.top - eaves
  wall(
    k,
    [0, 0],
    [pub, 0],
    [
      [0, eaves],
      [gable.at - gable.half, eaves],
      [gable.at, gable.top],
      [gable.at + gable.half, eaves],
      [pub, eaves],
    ],
    high,
    {
      base: course,
      lights: upper.map(([x, w]) => hole(x, w, 4.18, 5.42)),
      more: () => {
        for (const [x, w, n, vents] of upper) {
          casement(k, x, 4.18, w, 5.42, { lights: n, vents })
          k.box(x, 4.13, 0.02, w + 0.14, 0.06, 0.1, '#5f3a30')
        }
        board(k, 5.05, 3.62, 3.5, 0.5, 'THE WATERMAN')
        // Tiles laid into the edge of the gable, and the star in its render.
        for (const s of [-1, 1])
          for (let i = 0; i < 6; i++) {
            const t = 0.06 + i * 0.16
            k.box(gable.at + s * (gable.half * (1 - t) - 0.16), eaves + step * t, 0.008, 0.3, 0.13, 0.03, '#7a4736')
          }
        for (let i = 0; i < 5; i++) {
          const a = Math.PI / 2 + (i * Math.PI * 2) / 5
          k.box(gable.at + 0.12 * Math.cos(a), 7.15 + 0.12 * Math.sin(a), 0.012, 0.26, 0.07, 0.025, '#d3d0ce', 0, 0, a)
        }
      },
    }
  )
}

/** The stepped gable on the cut corner, brick around a panel of pebble-dash. */
function corner(k: Kit) {
  const [a, b] = splay
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    m = w / 2
  wall(k, a, b, course, low, {
    base: -0.35,
    lights: [hole(m, 1.75, 0.95, 2.42)],
    more: () => {
      barWindow(k, m, 0.95, 1.75, 2.42, 3)
      panel(k, 0, w, -0.35, 0.33, 0.012, flat('#3a332f'))
      flowers(k, w)
    },
  })
  // Steps from the shoulders up, one side: distance from the middle and top.
  const steps: Vec2[] = [
    [m, 6.55],
    [1.85, 7.15],
    [1.12, 7.7],
  ]
  const inner: Vec2[] = [
    [1.65, 6.35],
    [1.1, 6.85],
    [0.62, 7.25],
  ]
  on(k, a, b, () => {
    // Panel of render with its own steps, then the brick round it.
    const [w0] = inner[0]
    panel(k, m - w0, m + w0, course, 4.05, 0, render)
    panel(k, m - w0, m - 0.9, 4.05, 5.45, 0, render)
    panel(k, m + 0.9, m + w0, 4.05, 5.45, 0, render)
    panel(k, m - w0, m + w0, 5.45, inner[0][1], 0, render)
    panel(k, m - inner[1][0], m + inner[1][0], inner[0][1], inner[1][1], 0, render)
    panel(k, m - inner[2][0], m + inner[2][0], inner[1][1], inner[2][1], 0, render)
    casement(k, m, 4.05, 1.8, 5.45, { lights: 3, vents: [1] })
    k.box(m, 5.57, 0.02, 2.1, 0.22, 0.05, low.red.tint)
    k.box(m, 4, 0.03, 2, 0.07, 0.14, '#5f3a30')
    for (const s of [-1, 1]) {
      const span = (x0: number, x1: number, y0: number, y1: number) =>
        panel(k, m + Math.min(s * x0, s * x1), m + Math.max(s * x0, s * x1), y0, y1, 0.05, brick)
      span(m, w0, course, steps[0][1])
      span(w0, 1.1, inner[0][1], steps[1][1])
      span(1.85, w0, steps[0][1], steps[1][1])
      span(1.1, 0.62, inner[1][1], steps[2][1])
      span(1.12, 1.1, steps[1][1], steps[2][1])
      // Soffits of the panel, and copings of brick on edge.
      for (const [i, [x, y]] of inner.entries()) k.box(m + s * (i === 2 ? x / 2 : (x + inner[i + 1][0]) / 2), y + 0.05, 0.045, i === 2 ? x : x - inner[i + 1][0] + 0.12, 0.11, 0.07, '#6d3f31')
      const tops: [number, number, number][] = [
        [m, 1.85, steps[0][1]],
        [1.85, 1.12, steps[1][1]],
        [1.12, 0, steps[2][1]],
      ]
      for (const [x0, x1, y] of tops) k.box(m + (s * (x0 + x1)) / 2, y + 0.04, -0.1, x0 - x1 + 0.1, 0.1, 0.42, '#6d3f31')
    }
    panel(k, m - 0.62, m + 0.62, inner[2][1], steps[2][1], 0.05, brick)
    // Its back stands above the tiles.
    k.at(m, 0, -0.24, Math.PI, () => {
      for (const [x, y] of steps) panel(k, -x, x, 5.2, y, 0, brick)
    })
    for (const [i, [x, y]] of steps.entries())
      for (const s of [-1, 1])
        k.box(m + s * (x - 0.012), (y + (i ? steps[i - 1][1] : eaves)) / 2, -0.1, 0.03, y - (i ? steps[i - 1][1] : eaves), 0.3, brick.tint)
    board(k, m, 3.62, 2.9, 0.46, 'THE WATERMAN')
    // Hanging sign on its bracket at the edge toward Chesterton Road.
    k.box(w - 0.35, 5.2, 0.5, 0.04, 0.05, 1, '#1d2022')
    k.box(w - 0.35, 4.55, 0.55, 0.06, 1.15, 0.78, navy)
    for (const s of [-1, 1]) {
      k.sign(w - 0.35 + s * 0.034, 4.18, 0.55, 0.66, 0.16, 'WATERMAN', navy, '#dfe3e4', (s * Math.PI) / 2, { border: false, height: 0.7, weight: 500, pixelsPerMetre: 420 })
      for (let i = 0; i < 5; i++) k.box(w - 0.35 + s * 0.034, 4.45 + i * 0.09, 0.55, 0.006, 0.022, 0.5, '#dfe3e4')
    }
  })
}

function side(k: Kit) {
  const [a, b] = avenue
  // The wing along the avenue ends before the yard wall.
  const { end } = waterman
  const w = Math.hypot(b[0] - end[0], b[1] - end[1])
  const near = w - 4.4
  wall(k, end, b, course, low, {
    base: -0.4,
    lights: [hole(1.9, 0.75, 1.15, 2.6), hole(near + 0.75, 0.92, 0.04, 2.25), hole(near + 2.35, 0.75, 1.05, 2.35)],
    more: () => {
      barWindow(k, 1.9, 1.15, 0.75, 2.6, 1)
      barWindow(k, near + 2.35, 1.05, 0.75, 2.35, 1)
      leaves(k, near + 0.75, 0.05, 0.92, 2.2, -0.05, 1, '#262d35', [
        [0.16, 0.8, false],
        [0.95, 2, true],
      ])
      panel(k, 0, w, -0.4, 0.33, 0.012, flat('#3a332f'))
      k.box(near + 3.25, 1.6, 0.03, 0.5, 1.15, 0.04, '#24282a')
      k.at(near, 0, 0, 0, () => flowers(k, w - near))
      downpipe(k, near - 0.12, eaves - 0.25, 0.02, dark, 0.09)
    },
  })
  wall(k, end, b, 5.55, high, {
    base: course,
    lights: [hole(1.9, 1.7, 4.1, 5.35)],
    more: () => {
      casement(k, 1.9, 4.1, 1.7, 5.35, { lights: 3, vents: [1] })
      k.box(1.9, 4.05, 0.02, 1.84, 0.06, 0.1, '#5f3a30')
      // Toothed brick at the change of the wall line, and the tall name board.
      for (let i = 0; i < 9; i++) k.box(near + (i % 2 ? 0.17 : 0.11), course + 0.14 + i * 0.27, 0.012, i % 2 ? 0.34 : 0.22, 0.27, 0.05, brick.tint)
      k.box(near + 2.3, 4.45, 0.05, 1.9, 1.9, 0.05, navy)
      for (const s of [-1, 1]) lamp(k, near + 2.3 + s * 0.6, 5.44)
      for (let i = 0; i < 6; i++) k.box(near + 2.3, 5.1 - i * 0.25, 0.078, 1.4 - 0.18 * (i % 3), 0.045, 0.006, '#b9c0c4')
    },
  })
  // Yard wall with a boarded gate at its end.
  wall(k, a, end, 2.4, low, { base: -0.4, more: (l) => k.box(l / 2, 2.43, -0.05, l + 0.04, 0.09, 0.3, '#6d3f31') })
}

/** Number 30, painted dark, with a wide blind over its window. */
function shop(k: Kit) {
  const w = long - pub
  k.at(pub, 0, 0, 0, () => {
    shopfront(k, {
      at: [0.1, w - 0.01],
      head: 2.45,
      board: 0.5,
      floor: 0.03,
      paint: graphite,
      fascia: graphite,
      stall: 0.5,
      lights: 3,
      door: { at: 0.75, tint: '#2b2e32' },
      blind: ['#77777b', 0.85],
      seed: 3,
    })
    k.box(0.02, 2.9, 0.03, 0.24, 5.6, 0.1, graphite)
  })
  wall(k, [pub, 0], [long, 0], eaves, { ...high, brick: coat('painted:#3d4045') }, {
    base: 2.95,
    lights: [hole(w / 2 + 0.25, 1.5, 4.18, 5.42)],
    more: () => {
      casement(k, w / 2 + 0.25, 4.18, 1.5, 5.42, { lights: 2, frame: '#2c2f33', vents: [0] })
      k.box(w / 2 + 0.25, 4.13, 0.02, 1.64, 0.06, 0.1, '#5f3a30')
      k.box(w / 2 + 0.2, 3.75, 0.05, 0.32, 0.22, 0.08, '#cfc7a8')
    },
  })
}

function rear(k: Kit) {
  const back: Look = { ...high, brick: coat('render:#c4c1bb') }
  const stock: Look = { ...high, brick: coat('brick:#8d5a46') }
  const top = (u: number, v: number) => roofAt(main, [u, v])
  // West end, a plain gable against the bank next door.
  wall(
    k,
    [long, 0],
    [long, deep],
    [
      [0, eaves],
      [deep / 2, top(long, deep / 2)],
      [deep, eaves],
    ],
    stock
  )
  wall(k, [long, deep], [9.95, deep], eaves, back, { lights: [hole(2.6, 1.3, 4.1, 5.3)], more: () => casement(k, 2.6, 4.1, 1.3, 5.3) })
  // The wing in the middle, with a hipped end.
  const [left, right] = waterman.wing.u,
    { far } = waterman.wing
  wall(k, [right, deep], [right, far], 6, back, {
    lights: [hole(2, 1.2, 4.2, 5.4), hole(5.2, 1.2, 4.2, 5.4), hole(3.5, 0.95, 0.05, 2.2)],
    more: () => {
      for (const x of [2, 5.2]) casement(k, x, 4.2, 1.2, 5.4)
      leaves(k, 3.5, 0.06, 0.95, 2.1, -0.05, 1, '#2d3338', [[0.2, 1.9, false]])
    },
  })
  wall(k, [right, far], [left, far], 6, back, { lights: [hole(2.6, 1.3, 4.2, 5.4)], more: () => casement(k, 2.6, 4.2, 1.3, 5.4) })
  wall(k, [left, far], [left, 9.5], 6, back, { lights: [hole(2, 1.1, 4.2, 5.4)], more: () => casement(k, 2, 4.2, 1.1, 5.4) })
  // Both reach up to the slates of the wing on the avenue.
  wall(k, [left, 9.5], [1.9, 9.5], [[0, 6.2], [2.05, 6.2], [2.75, 6.53]], back)
  wall(k, [1.9, 9.5], [1.9, 12.6], [[0, 6.53], [1.88, 6.53], [3.1, 5.55]], back, { lights: [hole(1.6, 1, 4.1, 5.3)], more: () => casement(k, 1.6, 4.1, 1, 5.3) })
  wall(k, [1.9, 12.6], [-3.5, 12.6], 5.55, back, { lights: [hole(2.7, 1.4, 4.1, 5.3)], more: () => casement(k, 2.7, 4.1, 1.4, 5.3) })
  // Low store in the yard.
  const yard: Vec2[] = [
    [-3.39, 14.13],
    [4.65, 14],
  ]
  wall(k, [4.65, 13.95], yard[0], 2.4, low, { base: -0.4 })
  slope(k, [[-3.3, 2.38, -12.6], [4.65, 2.38, -12.6], [4.65, 2.3, -13.95], [-3.3, 2.3, -14.05]], flat('#55575a'))
  slope(k, [[1.9, 0.02, -9.5], [4.65, 0.02, -9.5], [4.65, 0.02, -12.6], [1.9, 0.02, -12.6]], flat('#77736b'))
  on(k, [4.65, 12.6], [1.9, 12.6], (l) => panel(k, 0, l, 0, 2.38, 0, brick))
}

const frontPlane = climb([0, 0], [1, 0], eaves, pitch),
  rearPlane = climb([1, deep], [0, deep], eaves, pitch)
const main = [
  frontPlane,
  rearPlane,
  climb(...splay, 5.95, pitch),
  climb([-3.95, deep], splay[0], 5.55, pitch),
]
function roofs(k: Kit) {
  const over = 0.3
  pitched(k, [[0.45, -over], [long + 0.06, -over], [long + 0.06, deep + over], [-4.45, deep + over], [-4.45, 3.95]], main, tile)
  // Cross gable over the long front.
  const steep = (gable.top - eaves) / gable.half
  const reach = (gable.top - eaves) / pitch
  for (const s of [-1, 1]) {
    const at = (t: number): Point => [gable.at + s * gable.half * (1 - t), eaves + (gable.top - eaves) * t, -Math.min(deep / 2, reach * t)]
    slope(
      k,
      [
        [gable.at, gable.top, 0.1],
        [gable.at + s * (gable.half + 0.12), eaves - 0.12 * steep, 0.1],
        [gable.at + s * (gable.half + 0.12), eaves - 0.12 * steep, 0],
        at(0),
        at(1),
      ],
      tile
    )
    k.rod(...at(0), ...at(0.97), 0.05, '#6c6f70', 5)
    const l = Math.hypot(gable.half, gable.top - eaves)
    k.box(gable.at + (s * gable.half) / 2, (eaves + gable.top) / 2 - 0.03, 0.06, l + 0.1, 0.09, 0.1, '#6b4132', 0, 0, -s * Math.atan2(gable.top - eaves, gable.half))
  }
  eavesOn(k, [0.1, 0], [gable.at - gable.half - 0.1, 0], eaves - over * pitch, over)
  eavesOn(k, [gable.at + gable.half + 0.1, 0], [long, 0], eaves - over * pitch, over)
  // Wing along the avenue, with a hip toward the bridge.
  const planes = [climb([-3.5, 12.6], [-4.1, 4], 5.55, 0.72), climb([2.9, 4], [2.9, 12.6], 6.05, 0.5), climb([1.9, 12.6], [-3.5, 12.6], 5.55, 0.8)]
  pitched(k, [[-4.45, 3.6], [2.1, 3.6], [2.1, 12.9], [-3.8, 12.9]], planes, tile)
  pitched(k, [[2.1, 3.6], [2.95, 3.6], [2.95, 9.7], [2.1, 9.7]], planes, tile)
  eavesOn(k, [-3.5, 12.6], [-4.13, 4.3], 5.4, 0.22)
  eavesOn(k, [2.1, 12.6], [-3.5, 12.6], 5.4, 0.22)
  // Wing in the middle of the plot, and the lead gutter between the two.
  const wing = [climb([4.65, 14], [4.65, 4], 6, 0.8), climb([9.95, 4], [9.95, 14], 6, 0.8), climb([9.95, 14], [4.65, 14], 6, 1.1)]
  pitched(k, [[4.4, 3.4], [10.2, 3.4], [10.2, 14.25], [4.4, 14.25]], wing, tile)
  slope(k, [[2.4, 6.06, -4.5], [5, 6.06, -4.5], [5, 6.02, -9.5], [2.4, 6.02, -9.5]], flat('#7b7f82'))
  // Ridge tiles.
  const cap = (a: Point, b: Point) => k.rod(...a, ...b, 0.075, '#6a4435', 6)
  cap([0.88, ridge, -deep / 2], [long, ridge, -deep / 2])
  cap([gable.at, gable.top, 0.05], [gable.at, gable.top, -deep / 2])
  // The tall stack stands on the front slope beside the gable, and a flue behind.
  chimney(k, { u: [2.2, 3.2], v: [2.35, 3.3], foot: 7, top: 10.35, brick, red: low.red, pots: 3, tint: '#8d4b39', high: 0.32, bands: [9.35] })
  k.cyl(9.6, 9.1, -4.4, 0.09, 0.09, 1.3, '#8c9092', 8)
  k.cyl(9.6, 9.78, -4.4, 0.16, 0.13, 0.12, '#8c9092', 8)
  block(k, [2.9, 3.15], [5.6, 5.85], [7.4, 9.6], flat('#7d4738'))
}

const model: BuildingDetail = {
  id: 'w110256315',
  name: 'The Waterman',
  view: [561.5, -1146.5, 549.7, -1134.6, 4],
  wall: brick.tint,
  roof: 'slate:#8a6a58',
  eaves,
  mass(k) {
    onFront(k, ...waterman.front, () => {
      front(k)
      corner(k)
      side(k)
      shop(k)
      rear(k)
      roofs(k)
      apron(k, [[0, 0.05], [0, -2.2], [3.8, -3.7], [7.6, -5.1], [11.5, -5.5], [15.35, -5.6], [15.35, 0.05]], 'pavers:#b0a090')
      apron(k, [[-4.18, 3.6], [-4.9, 2.6], [-2.7, 0.3], [0, -2.2], [0.05, 0.05]], 'pavers:#b0a090')
      apron(k, [[-3.39, 14.13], [-5.6, 14.3], [-5.9, 6.4], [-4.9, 2.6], [-4.18, 3.6]], 'pavers:#b0a090')
    })
    return true
  },
}
export default model
