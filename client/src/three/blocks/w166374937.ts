import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  block,
  coat,
  crest,
  dim,
  flat,
  on,
  panel,
  slope,
  wall,
  white,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import {
  apron,
  casement,
  chimney,
  climb,
  dark,
  eavesOn,
  lead,
  onFront,
  pitched,
  shopfront,
  spikes,
} from '../regional/mitchamsParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import { avenueShops } from '../regional/mitchamsPlan'
import type { BuildingDetail } from './types'

// Shops at 9 to 15 Victoria Avenue. Number 9 is a tall yellow house with a
// carved white board in its north gable. Two painted storeys follow, and the
// butcher's corner with its blue tiles turns into Trafalgar Street.
// Oxyman, 30 May 2008: https://www.geograph.org.uk/photo/823322
// Martin Tester, 28 July 2022: https://www.geograph.org.uk/photo/7239997 and
// https://www.geograph.org.uk/photo/7240008
// Richard Humphrey, 30 September 2016: https://www.geograph.org.uk/photo/5137790
// 29 October 2009: https://www.geograph.org.uk/photo/1559898
// Trafalgar Street, 15 July 2015: https://www.geograph.org.uk/photo/4577980
const gault = coat('gault:#c4aa70'),
  stock = coat('gault:#9c8a68'),
  cement = coat('render:#94836a'),
  slate = coat('slate:#62656c'),
  limewash = coat('painted:#dcd8cd'),
  cream = coat('painted:#cfc4b2')
const stone = '#c5b79b',
  maroon = '#4c1d22',
  brown = '#2f2521'
const glazed = ['#24243e', '#2d2c45', '#22243c', '#292941', '#35344c'].map((tint) => flat('enamel:' + tint))
const tall: Look = { brick: gault, red: gault, stone, frame: brown }
const end = 10.5,
  { south } = avenueShops,
  eaves = 5.3,
  ridge = 7.55,
  at = 4.7
const hole = (x: number, w: number, low: number, top: number): Light => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  head: 'none',
})
/** The south wall follows Trafalgar Street: a point on it, by its distance from the corner. */
const street = (v: number): Vec2 => [south - (2.08 * v) / 23.08, v]

/** Dark blue glazed tiles. The narrow bed shows between the individual faces. */
function tiles(k: Kit, l: number, r: number, low: number, top: number, z: number, deep = 0.12) {
  k.box((l + r) / 2, (low + top) / 2, z - deep / 2 - 0.004, r - l, top - low, deep, '#383648')
  const rows = Math.round((top - low) / 0.16),
    cols = Math.round((r - l) / 0.16)
  const dx = (r - l) / cols,
    dy = (top - low) / rows
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = l + i * dx,
        y = low + j * dy
      const tint = glazed[(17 * i + 29 * j + Math.floor((i + j * j) * 1.42)) % glazed.length]
      panel(k, x + 0.002, x + dx - 0.002, y + 0.002, y + dy - 0.002, z, tint)
    }
}

/** Carved board which fills the north gable of number 9. */
function carved(k: Kit, w: number, y: number, top: number) {
  const m = w / 2,
    white = '#e6decb'
  k.tri([0.1, y, 0.02], [w - 0.1, y, 0.02], [m, top - 0.1, 0.02], '#a79e8b')
  const turn = Math.atan2(top - y, m),
    l = Math.hypot(top - y, m)
  for (const s of [-1, 1])
    k.box(m + (s * m) / 2, (y + top) / 2 + 0.02, 0.09, l + 0.35, 0.24, 0.07, white, 0, 0, -s * turn)
  k.box(m, y - 0.02, 0.07, w - 0.1, 0.12, 0.07, white)
  const n = 18
  for (let i = 0; i < n; i++)
    k.box(((i + 0.5) * w) / n, y - 0.11, 0.06, (w / n) * 0.62, 0.16, 0.05, white, 0, 0, Math.PI / 4)
  // Stem with leaves, then two scrolls each side.
  const line = (points: Vec2[], r = 0.035) => {
    for (let i = 1; i < points.length; i++) k.rod(...points[i - 1], 0.05, ...points[i], 0.05, r, white, 5)
  }
  line(
    [
      [m, y],
      [m, top - 0.35],
    ],
    0.045
  )
  for (const s of [-1, 1]) {
    line([
      [m, y + 1.2],
      [m + s * 0.17, y + 1.42],
      [m + s * 0.1, y + 1.62],
    ])
    line([
      [m, y + 0.95],
      [m + s * 0.28, y + 1.12],
    ])
    for (const [x, h, r, from] of [
      [0.62, 0.62, 0.34, 2.6],
      [1.5, 0.36, 0.24, 2.2],
    ]) {
      const scroll: Vec2[] = Array.from({ length: 11 }, (_, i) => {
        const a = from - i * 0.62,
          q = r * (1 - i * 0.07)
        return [m + s * (x - q * Math.cos(a)), y + h + q * Math.sin(a)]
      })
      line(scroll)
      line([[m + s * (x - r * 1.5), y + 0.04], scroll[0]])
      k.ball(m + s * x, y + h, 0.05, 0.075, 0.075, 0.04, white)
    }
    line([
      [m + s * 1.9, y + 0.1],
      [m + s * 2.2, y + 0.24],
      [m + s * 2.45, y + 0.1],
    ])
  }
}

function nine(k: Kit) {
  const top = 7.85,
    peak = 9.95,
    deep = 5.6
  // Number 9 keeps its old front. The windows of the first floor sit at uneven heights.
  wall(k, [0, 0], [end, 0], top, tall, {
    base: 2.9,
    lights: [
      ...[1.65, 4, 6.3, 8.6].map(
        (x): Light => ({ x, w: 0.92, low: 6.05, top: 7.45, panes: [1, 1], head: 'none' })
      ),
      { x: 2.55, w: 0.95, low: 3.98, top: 5.05, panes: [1, 1], head: 'none' },
      { x: 5.8, w: 0.95, low: 3.12, top: 4.65, panes: 'open', head: 'none' },
      { x: 8.45, w: 0.95, low: 3.12, top: 5.08, panes: 'open', head: 'none' },
    ],
    more: (w) => {
      for (const [x, head] of [
        [5.8, 4.65],
        [8.45, 5.08],
      ]) {
        leaves(k, x, 3.14, 0.95, head - 3.18, -0.06, 2, brown, [
          [0.12, 0.5, false],
          [0.6, head - 3.3, true],
        ])
        spikes(k, [x - 0.55, -0.12], [x + 0.55, -0.12], 3.12, 0.62, '#1f2022')
      }
      for (const [x, y] of [
        [2.55, 5.05],
        [5.8, 4.65],
        [8.45, 5.08],
      ]) {
        k.box(x, y + 0.13, 0.015, 1.35, 0.26, 0.06, stone)
        k.box(x, y + 0.22, 0.05, 0.14, 0.18, 0.05, dim(stone, 0.9))
      }
      for (const x of [1.65, 4, 6.3, 8.6]) k.box(x, 6.01, 0.03, 1.08, 0.09, 0.12, stone)
      // Stone frieze over the windows, corbels under the gutter and a block at each end.
      k.box(w / 2, 7.53, 0.02, w, 0.14, 0.09, stone)
      k.box(w / 2, 7.79, 0.06, w, 0.12, 0.17, stone)
      const n = 24
      for (let i = 0; i < n; i++)
        k.box(((i + 0.5) * w) / n, 7.66, 0.045, 0.13, 0.14, 0.12, dim(stone, i % 2 ? 0.95 : 0.88))
      for (const x of [0.24, w - 0.24]) {
        k.box(x, 6.6, 0.04, 0.42, 1.9, 0.09, gault.tint)
        k.box(x, 7.5, 0.09, 0.5, 0.42, 0.2, stone)
        for (let i = 0; i < 3; i++)
          k.box(x, 7.24 - i * 0.12, 0.075 - i * 0.018, 0.44 - i * 0.08, 0.1, 0.16 - i * 0.03, stone)
      }
      downpipe(k, 0.06, 7.6, 3.75, dark, 0.13)
    },
  })
  const gable: Vec2[] = [
    [0, top],
    [deep / 2, peak],
    [deep, top],
  ]
  wall(k, [-0.02, deep], [0, 0], gable, tall, {
    base: -0.3,
    lights: [{ x: deep - 2.35, w: 0.85, low: 3.98, top: 5.05, panes: [1, 1], head: 'none' }],
    more: (w) => {
      k.box(deep - 2.35, 5.18, 0.015, 1.25, 0.26, 0.06, stone)
      carved(k, w, top - 0.02, peak + 0.02)
    },
  })
  wall(k, [end, 0], [end, deep], gable, { ...tall, brick: cement }, { base: 4.5 })
  wall(k, [end, deep], [0, deep], top, tall, {
    base: 4.6,
    lights: [{ x: 9.1, w: 0.9, low: 6, top: 7.3, panes: [1, 1] }],
  })
  pitched(
    k,
    [
      [-0.14, -0.22],
      [end + 0.05, -0.22],
      [end + 0.05, deep + 0.2],
      [-0.14, deep + 0.2],
    ],
    [climb([0, 0], [1, 0], top, 0.75), climb([1, deep], [0, deep], top, 0.75)],
    slate
  )
  eavesOn(k, [0, 0], [end, 0], top - 0.12, 0.2)
  crest(k, [-0.1, peak + 0.03, -deep / 2], [end, peak + 0.03, -deep / 2], '#94503b')
  // Later rooms behind, painted white toward the terrace on the lower roof.
  const wing: [Vec2, Vec2, Vec2] = [
    [2.9, 6.88],
    [9.6, 8.36],
    [9.6, deep - 1.2],
  ]
  const slant = (v: number) => 9.35 - (v - 4.4) * 0.3
  const pale: Look = { ...tall, brick: limewash, frame: white }
  wall(
    k,
    wing[0],
    [2.9, 4.4],
    [
      [0, slant(6.88)],
      [2.48, slant(4.4)],
    ],
    pale,
    { base: 4.6 }
  )
  wall(
    k,
    wing[1],
    wing[0],
    [
      [0, slant(8.36)],
      [Math.hypot(6.7, 1.48), slant(6.88)],
    ],
    { ...tall, brick: stock },
    {
      base: -0.2,
      lights: [
        { x: 1.8, w: 1.1, low: 6.2, top: 7.4, panes: [1, 1] },
        { x: 4.8, w: 1.1, low: 3.7, top: 4.9, panes: [1, 1] },
        hole(1.7, 1, 0.05, 2.15),
      ],
      more: () => leaves(k, 1.7, 0.05, 1, 2.1, -0.05, 1, '#4c5256', [[0.2, 1.9, false]]),
    }
  )
  wall(
    k,
    wing[2],
    wing[1],
    [
      [0, slant(4.4)],
      [3.96, slant(8.36)],
    ],
    { ...tall, brick: stock },
    { base: -0.2 }
  )
  slope(
    k,
    [
      [2.8, slant(4.4), -4.4],
      [9.7, slant(4.4), -4.4],
      [9.7, slant(8.5), -8.5],
      [2.8, slant(7), -7],
    ],
    flat('#5b5f63')
  )
  // Flat roof with a railing over the north end.
  const yard: Vec2[] = [
    [-0.85, 6.09],
    [2.9, 6.88],
    [2.9, deep],
    [-0.79, deep],
  ]
  wall(k, yard[1], yard[0], 4.9, tall, { base: -0.2 })
  wall(k, yard[0], [-0.79, deep], 4.9, tall, { base: -0.2 })
  slope(
    k,
    yard.map(([u, v]): Point => [u, 4.88, -v]),
    flat('#7a7873')
  )
  spikes(k, [2.8, 6.8], [-0.8, 6.02], 4.9, 0.85, '#2c2e30')
  chimney(k, {
    u: [9.7, 10.45],
    v: [3.55, 5.15],
    foot: 7,
    top: 10.25,
    brick: coat('gault:#a99464'),
    pots: 4,
    tint: ['#c9a466', '#d0ad72'],
    high: 0.42,
  })
}

// The shop glass is at z = −0.09. Keep the fittings and notices behind it.
function dentalWindow(k: Kit, l: number, r: number) {
  const end = r - 0.698,
    x = (l + end) / 2,
    w = end - l
  const frame = 'enamel:#deded4'
  k.box(end, 1.39, -0.088, 0.077, 2.45, 0.088, frame)
  k.box((r + end) / 2, 2.128, -0.088, r - end, 0.072, 0.088, frame)
  k.box(x, 0.621, -0.89, w - 0.16, 0.947, 0.384, '#9b998e')
  k.box(x, 1.108, -0.883, w - 0.09, 0.046, 0.42, '#ece6d9')
  // The slim header and glazing bar continue above the side notice.
  k.box(x, 2.482, -0.197, w, 0.098, 0.128, '#c8c7be')
  k.box(x, 2.128, -0.086, w, 0.048, 0.074, frame)
  // Frosted strip with the thin turquoise and coral bands from the 2022 view.
  panel(k, l + 0.061, end - 0.044, 0.917, 1.577, -0.115, flat('#bac6c3'))
  for (const [i, tint] of ['#74b3b2', '#f3eee2', '#c25c62', '#eeeae1', '#67a5aa'].entries()) {
    const y = 1.496 - i * 0.115
    panel(k, l + 0.061, end - 0.044, y - 0.029, y + 0.029, -0.11, flat(tint))
  }
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.346
    k.box(u, 1.24, -0.105, 0.343, 0.378, 0.005, '#f4f2e9')
    for (const y of [1.323, 1.271, 1.219, 1.167])
      panel(
        k,
        u - 0.118,
        u + (y > 1.18 ? 0.114 : 0.04),
        y,
        y + 0.019,
        -0.101,
        flat(y > 1.3 ? '#388789' : '#6c7470')
      )
  }
  panel(k, end + 0.06, r - 0.067, 1.041, 1.776, -0.115, flat('#e9e8da'))
  panel(k, end + 0.06, r - 0.067, 1.55, 1.776, -0.108, flat('#5c9c9f'))
}

/** Number 9 keeps the end of the showroom next door and its old double front. */
function shops(k: Kit) {
  shopfront(k, {
    at: [0, 4.55],
    head: 2.95,
    board: 0.72,
    paint: '#e4e4e0',
    fascia: '#2b3638',
    cornice: '#22292b',
    stall: 0.22,
    lights: 2,
    transom: 2.42,
    pier: 0.24,
    seed: 2,
  })
  const grey = '#3f4347'
  for (const [l, r, seed] of [
    [4.62, 7.4, 1],
    [7.4, 10.42, 4],
  ])
    shopfront(k, {
      at: [l, r],
      head: 2.6,
      board: 0.42,
      paint: grey,
      fascia: '#55585b',
      cornice: grey,
      stall: 0.55,
      lights: 2,
      transom: 2.1,
      small: 2,
      door: { at: l + 0.75, tint: '#33363a', deep: 0.6 },
      seed,
    })
  // Consoles at the ends of the cornice.
  for (const x of [4.72, 10.32]) {
    k.box(x, 2.85, 0.13, 0.24, 0.62, 0.3, grey)
    k.box(x, 2.52, 0.09, 0.2, 0.16, 0.2, grey)
    k.box(x, 3.19, 0.15, 0.3, 0.09, 0.36, grey)
  }
  shopfront(k, {
    at: [10.55, 15.6],
    head: 2.62,
    board: 0.55,
    paint: '#2a2625',
    stall: 0.62,
    riser: 'brick:#d2b4a5',
    lights: 2,
    door: { at: 11.35, tint: '#5e2520', deep: 0.4 },
    blind: ['#212224', 0.55],
    room: '#4a3931',
    display(k, l, r) {
      const x = (l + r) / 2
      for (let i = 0; i < 3; i++) {
        const y = 0.71 + 0.419 * i
        k.box(x, y, -0.598, r - l - 0.162, 0.052, 0.26, '#674b38')
        const n = [8, 11, 7][i],
          step = (r - l - 0.24) / n
        for (let j = 0; j < n; j++) {
          if (i === 2 && j === 3) continue
          const u = l + 0.12 + (j + 0.5) * step
          const h = 0.126 + ((2 * i + j * j + j) % 7) * 0.026
          const tint = ['#ab8f60', '#713f2e', '#d0b076', '#956147', '#727658'][(i + Math.floor(j / 2)) % 5]
          if (i === 1) {
            k.cyl(u, y + h / 2 + 0.026, -0.569, 0.056, 0.062, h, tint, 6)
            k.cyl(u, y + h + 0.04, -0.569, 0.061, 0.061, 0.028, '#ddd0ad', 6)
          } else k.box(u, y + h / 2 + 0.026, -0.581, step * 0.759, h, 0.124, tint)
        }
      }
    },
  })
  shopfront(k, {
    at: [15.7, 20.6],
    head: 2.62,
    board: 0.62,
    paint: '#e6e7e6',
    fascia: '#c9cccd',
    stall: 0.16,
    lights: 1,
    door: { at: 16.35, tint: '#e6e7e6', deep: 0.3 },
    room: '#736b5a',
    display: dentalWindow,
  })
  // Use trade wording. The 2022 photograph cannot confirm today's tenants.
  k.sign(18.15, 2.964, 0.119, 1.85, 0.365, 'dentist', 'transparent', '#555452', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.91,
  })
  for (const s of [-1, 1]) {
    const x = 18.15 + s * 1.825
    panel(k, x - 0.304, x + 0.304, 2.825, 2.899, 0.118, flat('#74a5a1'))
    panel(k, x - 0.304, x + 0.304, 2.769, 2.796, 0.118, flat('#838886'))
  }
}

function counter(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l - 0.18
  k.box(x, 0.738, -0.59, w, 0.34, 0.607, 'metal:#b4b3a9')
  k.box(x, 0.916, -0.591, w + 0.048, 0.04, 0.629, '#d3d1c6')
  k.box(x, 1.253, -0.559, w, 0.032, 0.474, 'metal:#b0a998')
  k.box(x, 1.104, -0.348, w - 0.052, 0.308, 0.011, 'plateGlass:#aac8c5', -0.295)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.024), 1.09, -0.367, 0.029, 0.36, 0.034, 'metal:#85837b')
  for (let i = 0; i < 6; i++) {
    const u = x + ((i - 2.5) * w) / 6
    k.box(u, 0.95, -0.558, w / 6 - 0.025, 0.053, 0.362, '#e2ded2')
    const tint = ['#ba8876', '#d7c3a0', '#a9534b', '#884e48', '#986646', '#b49878'][i]
    const count = [2, 3, 2, 1, 3, 1][i],
      step = (w / 6 - 0.071) / count
    for (let j = 0; j < count; j++) {
      const h = 0.083 + ((i + j) % 3) * 0.027
      k.box(
        u + step * (j - (count - 1) / 2),
        0.975 + h / 2,
        -0.566,
        step - 0.01,
        h,
        0.262,
        tint,
        0,
        (j - (i % 2)) * 0.053
      )
    }
    if (i === 1 || i === 4) k.box(u, 1.011, -0.373, 0.166, 0.101, 0.011, '#f8ebc8', -0.236)
  }
  k.box(x, 1.986, -0.215, w, 0.027, 0.045, 'light:#fff0ce')
  k.box(x, 1.675, -0.878, w, 0.045, 0.26, '#534a41')
  for (let i = 0; i < 4; i++)
    k.box(l + 0.235 + i * 0.188, 1.78, -0.875, 0.147, 0.168, 0.109, i < 2 ? '#847352' : '#a29c86')
  panel(k, r - 0.527, r - 0.154, 1.279, 1.849, -0.705, flat('#dfd4b7'))
  for (const y of [1.479, 1.568, 1.657, 1.746])
    panel(k, r - 0.476, r - 0.212, y, y + 0.029, -0.699, flat(y > 1.71 ? '#874946' : '#5f594f'))
}

// The side pane carries an old street illustration above a burgundy strip.
// Suggest the roof, cornice and mullions with a few flat shapes.
function sideBoard(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    ink = flat('#273039'),
    paper = flat('#aabcb9')
  panel(k, l, r, 0.62, 2.051, -0.14, paper)
  panel(k, l, r, 0.643, 1.023, -0.131, flat('#77242b'))
  k.sign(x, 0.832, -0.124, r - l - 0.09, 0.25, 'Quality Butchers', 'transparent', '#fff5d9', 0, {
    height: 0.82,
    weight: 500,
  })
  panel(k, l, r, 1.101, 1.547, -0.132, ink)
  panel(k, l, r, 1.615, 1.679, -0.132, ink)
  for (let j = 0; j < 4; j++) {
    const u = l + ((j + 0.5) * (r - l)) / 4
    panel(k, u - 0.107, u + 0.107, 1.204, 1.433, -0.123, paper)
    panel(k, u - 0.087, u + 0.087, 1.715, 1.882, -0.132, ink)
  }
  k.tri([l, 1.903, -0.132], [r, 1.903, -0.132], [x, 2.052, -0.132], ink.tint)
}

/** Number 15. The door stands on the cut corner under the overhanging floor. */
function corner(k: Kit) {
  const head = 2.72,
    top = 3.27,
    ivory = '#c9b99b'
  const window = (l: number, r: number, display: typeof counter) => {
    shopfront(k, {
      at: [l, r],
      head,
      board: top - head,
      paint: maroon,
      fascia: ivory,
      cornice: maroon,
      stall: 0.62,
      lights: 1,
      transom: 2.05,
      small: 5,
      pier: 0.05,
      room: '#524b43',
      display,
    })
    tiles(k, l, r, -0.2, 0.6, 0.118)
  }
  const board = (l: number, r: number) => {
    const x = (l + r) / 2
    k.box(x, (head + top) / 2, 0.03, r - l, top - head, 0.16, ivory)
    k.box(x, head + 0.03, 0.075, r - l, 0.05, 0.13, maroon)
    k.box(x, top + 0.05, 0.075, r - l, 0.11, 0.26, maroon)
  }
  const lettering = (l: number, r: number) => {
    const x = (l + r) / 2
    k.sign(x, 3.025, 0.123, 3.04, 0.379, 'QUALITY BUTCHERS', 'transparent', '#372421', 0, {
      height: 0.813,
      weight: 600,
      pixelsPerMetre: 320,
    })
    for (const s of [-1, 1]) k.box(x + s * ((r - l) / 2 - 0.091), 3.018, 0.116, 0.049, 0.501, 0.036, maroon)
  }
  window(21.15, 24.35, counter)
  tiles(k, 20.72, 21.17, -0.2, head, 0.126, 0.34)
  tiles(k, 24.33, 25.1, -0.2, head, 0.126, 0.34)
  // The fascia runs on to the corner and round it.
  board(20.72, 21.15)
  board(24.35, south + 0.12)
  lettering(20.72, south + 0.12)
  // Slim projecting sign on a diagonal stay, above the pavement.
  k.box(20.937, 2.435, 0.435, 0.055, 0.514, 0.602, 'enamel:#dbcd9c')
  k.rod(20.937, 2.742, 0.094, 20.937, 2.476, 0.747, 0.018, 'metal:#9d9483', 6)
  for (const s of [-1, 1]) {
    k.at(20.937 + s * 0.029, 2.435, 0.435, (s * Math.PI) / 2, () => {
      panel(k, -0.233, 0.233, -0.07, 0.061, 0.003, flat('#832e2a'))
      panel(k, -0.154, 0.154, -0.132, -0.109, 0.003, flat('#386154'))
    })
  }
  const [a, b] = [street(0), street(3.75)]
  on(k, a, b, (l) => {
    window(1.65, 3.35, sideBoard)
    tiles(k, 1.02, 1.67, -0.2, head, 0.126, 0.34)
    tiles(k, 3.33, l, -0.2, head, 0.126, 0.24)
    board(-0.04, 1.65)
    board(3.35, l)
    lettering(0, l)
    // The wording on this smaller blue panel cannot be read reliably.
    k.box(0.84, 3.881, 0.03, 1.584, 0.949, 0.05, 'enamel:#173d5e')
    panel(k, 0.093, 1.585, 3.454, 4.303, 0.059, flat('#163e6d'))
    for (const y of [3.51, 4.242]) panel(k, 0.17, 1.506, y, y + 0.013, 0.064, flat('#897b4e'))
    for (const x of [0.123, 1.547])
      for (const y of [3.486, 4.264]) k.box(x, y, 0.064, 0.019, 0.019, 0.014, 'metal:#bdb492')
  })
  // Keep the glazed double doors at the same setback as the walking plan.
  // Their narrow central stiles give a view into the return of the shop.
  on(k, ...avenueShops.door, (l) => {
    const x = l / 2,
      z = -avenueShops.set,
      w = l - 0.197
    const frame = 'enamel:#352526',
      metal = 'metal:#b8ab93'
    k.box(x, 1.364, z - 0.477, l, 2.746, 0.038, '#50483e')
    k.box(x, 0.514, z - 0.387, w, 1.018, 0.139, '#736b5c')
    k.box(x, 1.032, z - 0.367, w, 0.041, 0.182, metal)
    k.box(x, 1.35, z - 0.032, w, 2.693, 0.009, 'plateGlass:#91abb3')
    for (const s of [-1, 1]) {
      k.box(x + s * (l / 2 - 0.06), head / 2, z - 0.162, 0.12, head, 0.642, frame)
      k.box(x + s * 0.029, 1.135, z, 0.052, 2.024, 0.055, frame)
      k.box(x + s * 0.119, 1.081, z + 0.054, 0.022, 0.388, 0.039, metal)
      for (const y of [0.909, 1.249]) k.box(x + s * 0.119, y, z + 0.007, 0.024, 0.027, 0.107, metal)
    }
    k.box(x, 2.17, z, w, 0.081, 0.078, frame)
    k.box(x, 0.164, z, w, 0.251, 0.057, frame)
    k.box(x, 0.089, z + 0.033, w - 0.037, 0.068, 0.011, metal)
    k.box(x, -0.096, -0.12, l, 0.232, 0.5, '#8f8a80')
    k.box(x, 0.019, z - 0.243, w, 0.033, 0.51, '#4c433b')
  })
  slope(
    k,
    [
      [24.9, head + 0.01, 0.05],
      [south + 0.05, head + 0.01, 0.05],
      [south + 0.05, head + 0.01, -1.2],
      [24.9, head + 0.01, -1.2],
    ],
    flat('#cfc8b6')
  )
  k.box(25.6, head - 0.02, -0.55, 1.2, 0.03, 1.15, '#cfc8b6')
}

function range(k: Kit) {
  // Painted brick above the shops, with a black pipe at the change of colour.
  const plain: Look = { brick: limewash, red: limewash, stone: '#d6d2c8', frame: '#e9e7e0' }
  const windows = (xs: number[], sill: number, top: number, french: boolean, open = -1) => ({
    base: 2.9,
    lights: xs.map((x) => hole(x, 0.95, sill, top)),
    more: () => {
      for (const x of xs) {
        if (x === open) {
          // Top-hung fanlight at No. 11. Leave a dark reveal behind
          // the open sash and keep the fixed light in the same plane.
          const h = 0.396,
            tilt = -0.48
          casement(k, x, sill, 0.95, top - h, { lights: 1, z: -0.1 })
          panel(k, x - 0.47, x + 0.47, top - h, top, -0.17, flat('#28282c'))
          const y = top - (h * Math.cos(tilt)) / 2,
            z = -0.031 - (h * Math.sin(tilt)) / 2
          k.box(x, y, z, 0.876, h, 0.016, 'glass:#8295a1', tilt)
          for (const s of [-1, 1]) {
            k.box(x + s * 0.445, y, z, 0.052, h, 0.046, white, tilt)
            k.box(
              x,
              y + (s * h * Math.cos(tilt)) / 2,
              z + (s * h * Math.sin(tilt)) / 2,
              0.938,
              0.05,
              0.056,
              white,
              tilt
            )
          }
        } else casement(k, x, sill, 0.95, top, { lights: 1, z: -0.1, vents: [0], vent: french ? 0.2 : 0.276 })
        k.box(x, sill - 0.045, 0.02, 1.08, 0.09, 0.12, '#d3cfc4')
        if (french) {
          const steel = 'metal:#8b8980'
          for (const dy of [0.081, 0.199, 0.314]) {
            k.box(x, sill + dy, 0.275, 1.052, 0.024, 0.024, steel)
            for (const s of [-1, 1]) k.box(x + s * 0.518, sill + dy, 0.137, 0.024, 0.024, 0.284, steel)
          }
          for (const s of [-1, 1]) k.box(x + s * 0.488, sill + 0.173, 0.275, 0.024, 0.307, 0.024, steel)
          k.box(x, sill - 0.01, 0.151, 1.096, 0.047, 0.323, '#a9a59b')
        }
      }
    },
  })
  wall(k, [end, 0], [15.65, 0], eaves, plain, windows([1.35, 3.55], 3.72, 4.95, false, 3.55))
  wall(k, [15.65, 0], [20.7, 0], eaves, plain, windows([1.35, 3.6], 3.55, 4.95, true))
  wall(k, [20.7, 0], [south, 0], eaves, { ...plain, brick: cream }, windows([1.25, 3.3], 3.95, 5.02, false))
  k.at(20.7, 0, 0, 0, () => downpipe(k, 0, eaves - 0.1, 3.35, '#1d1f21', 0.09))
  // Cable above both shop boards and the small amber case near the corner.
  k.rod(15.74, 3.403, 0.053, 25.983, 3.462, 0.053, 0.014, '#5b5147', 5)
  k.box(25.339, 3.82, 0.044, 0.148, 0.206, 0.081, 'enamel:#bb7230')
  k.box(25.339, 3.837, 0.092, 0.069, 0.077, 0.016, '#633628')
  eavesOn(k, [end, 0], [south, 0], eaves - 0.12, 0.24)

  // South wall along Trafalgar Street, up to the flat roof at the back.
  const [a, b] = [street(0), street(13.3)]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const rise = (ridge - eaves) / at,
    flatTop = 5.8,
    meet = at + (ridge - flatTop) / rise
  // The Trafalgar Street gable has warm, low-contrast pointing.
  const yellow = coat('gault:#b0955e:#8f7d60:0.67')
  const look: Look = { brick: yellow, red: yellow, stone: '#cfc3a6', frame: white }
  wall(k, street(3.7), b, 3, look, {
    base: -0.3,
    lights: [
      { x: 4.6, w: 0.6, low: 0.95, top: 2.1, panes: 'open', head: 'stone' },
      { x: 6.2, w: 0.85, low: 0.7, top: 2.25, panes: 'open', head: 'stone' },
    ],
    more: () => {
      casement(k, 4.6, 0.95, 0.6, 2.1, { lights: 1, frame: '#2b2a29' })
      k.box(6.2, 1.48, -0.07, 0.8, 1.5, 0.05, '#33302d')
      for (let i = 0; i < 11; i++) k.box(6.2, 0.82 + i * 0.13, -0.03, 0.74, 0.03, 0.05, '#4b4742', 0.5)
    },
  })
  wall(
    k,
    a,
    b,
    [
      [0, eaves],
      [at, ridge],
      [meet, flatTop],
      [w, flatTop],
    ],
    look,
    {
      base: 3,
      lights: [
        hole(5.2, 0.62, 4.1, 5.05),
        hole(8.5, 0.6, 4.25, 4.95),
        hole(9.9, 0.75, 4.2, 5.05),
        hole(11.3, 0.55, 4.35, 5.05),
      ],
      more: () => {
        for (const [x, wide, low, top] of [
          [5.2, 0.62, 4.1, 5.05],
          [8.5, 0.6, 4.25, 4.95],
          [9.9, 0.75, 4.2, 5.05],
          [11.3, 0.55, 4.35, 5.05],
        ]) {
          casement(k, x, low, wide, top, { lights: 1 })
          k.box(x, low - 0.04, 0.02, wide + 0.12, 0.08, 0.1, '#cfc3a6')
        }
        k.box(meet + (w - meet) / 2, flatTop + 0.02, 0.02, w - meet, 0.09, 0.14, '#3a3835')
        downpipe(k, w - 0.1, flatTop, 0.02, '#8b8d8c', 0.09)
        // Small alarm case below the gable window and the cable running
        // from the shop cornice.
        k.box(5.95, 2.174, 0.064, 0.237, 0.318, 0.139, 'enamel:#e0dbcc')
        k.box(5.95, 2.062, 0.138, 0.196, 0.058, 0.022, '#682d27')
        k.cyl(5.95, 2.201, 0.142, 0.052, 0.052, 0.017, '#a35144', 10, Math.PI / 2)
        k.rod(3.62, 3.39, 0.042, 7.33, 3.27, 0.042, 0.013, '#574331', 5)
        k.rod(7.33, 3.27, 0.042, 7.33, 3.13, 0.042, 0.013, '#574331', 5)
        // Dark slate verge and its short return to the gutter. The roof
        // profile is unchanged, including the transition to the flat rear.
        for (const [from, to, bottom, high] of [
          [-0.24, at, eaves - 0.24 * rise, ridge],
          [at, meet, ridge, flatTop],
        ]) {
          k.box(
            (from + to) / 2,
            (bottom + high) / 2,
            0.064,
            Math.hypot(to - from, high - bottom),
            0.063,
            0.087,
            '#4e4b47',
            0,
            0,
            Math.atan2(high - bottom, to - from)
          )
        }
        k.box(-0.126, eaves - 0.118, 0.029, 0.292, 0.045, 0.083, dark)
      },
    }
  )
  pitched(
    k,
    [
      [end - 0.02, -0.24],
      [south + 0.08, -0.24],
      [street(meet + 0.05)[0] + 0.08, meet + 0.05],
      [end - 0.02, meet + 0.05],
    ],
    [climb([0, 0], [1, 0], eaves, rise), [0, -rise, ridge + rise * at]],
    slate
  )
  k.rod(end, ridge + 0.02, -at, street(at)[0] + 0.05, ridge + 0.02, -at, 0.07, '#4d5056', 6)
  k.rod(end + 0.043, eaves + 0.026, 0, end + 0.043, ridge + 0.026, -at, 0.068, lead, 6)
  chimney(k, {
    u: [15.3, 16.05],
    v: [4.1, 5.3],
    foot: 6.9,
    top: 9.05,
    brick: coat('gault:#8f7f5c'),
    pots: 3,
    tint: ['#8c4635', '#6f5a48'],
    high: 0.42,
  })
  for (const u of [23.3, 24.1]) k.cyl(u, ridge + 0.2, -at, 0.1, 0.12, 0.45, '#bb8f62', 8)

  // Two-storey rooms behind with a flat roof, and a wing beside the yard.
  const back: Look = { brick: stock, red: stock, stone: '#b9ab8e', frame: white }
  wall(k, b, [18.77, 13.3], flatTop, back, {
    base: -0.2,
    lights: [hole(1.9, 0.6, 4.25, 5.25), hole(4.4, 0.6, 4.25, 5.25)],
    more: () => {
      for (const x of [1.9, 4.4]) casement(k, x, 4.25, 0.6, 5.25, { lights: 1 })
      downpipe(k, 3.1, flatTop + 0.5, 3.4, '#b9bab8', 0.1)
    },
  })
  wall(k, [18.77, 13.3], [19.01, 11.75], flatTop, back)
  wall(k, [19.01, 11.75], [13.41, 11.6], flatTop, back, {
    lights: [
      hole(1.5, 1.1, 3.9, 5.1),
      hole(3.9, 1.1, 3.9, 5.1),
      hole(1.6, 1, 0.05, 2.15),
      { x: 3.9, w: 1.2, low: 1, top: 2.2, panes: [1, 1] },
    ],
    more: () => {
      for (const x of [1.5, 3.9]) casement(k, x, 3.9, 1.1, 5.1)
      leaves(k, 1.6, 0.05, 1, 2.1, -0.05, 1, '#44505a', [[0.2, 1.9, false]])
    },
  })
  // Wing: two storeys, then a low store.
  const side = (v: number): Vec2 => [13.41 - ((v - 11.6) * 2.08) / 10.59, v],
    other = (v: number): Vec2 => [10.53 - ((v - 8.58) * 2.58) / 10.98, v]
  wall(k, [13.41, 11.6], side(16.6), flatTop, back, {
    lights: [hole(2.4, 1, 3.9, 5.1)],
    more: () => casement(k, 2.4, 3.9, 1, 5.1),
  })
  wall(k, side(16.6), other(16.6), flatTop, back)
  wall(k, other(16.6), [10.53, 8.58], flatTop, back)
  wall(
    k,
    [10.53, 8.58],
    [10.5, meet - 0.4],
    [
      [0, flatTop],
      [0.8, 6.3],
    ],
    back
  )
  // The strip up to the rooms behind number 9.
  wall(k, [10.53, 8.58], [9.6, 8.36], flatTop, back)
  slope(
    k,
    [
      [9.6, flatTop - 0.02, -4.4],
      [10.53, flatTop - 0.02, -4.4],
      [10.53, flatTop - 0.02, -8.58],
      [9.6, flatTop - 0.02, -8.36],
    ],
    flat('#6b6a67')
  )
  slope(
    k,
    [
      [10.5, flatTop, -meet],
      [...street(meet), 0],
      [...b, 0],
      [18.77, 13.3, 0],
      [19.01, 11.7, 0],
    ].map((p, i): Point => (i ? [p[0], flatTop, -p[1]] : (p as Point))),
    flat('#6b6a67')
  )
  slope(
    k,
    [
      [10.5, flatTop, -meet],
      [19.01, flatTop, -11.7],
      [13.41, flatTop, -11.6],
      [...side(16.6), 0],
      [...other(16.6), 0],
      [10.53, 8.58, 0],
    ].map((p, i): Point => (i > 2 ? [p[0], flatTop, -p[1]] : (p as Point))),
    flat('#6b6a67')
  )
  const store = [side(16.6), [11.33, 22.19] as Vec2, [7.95, 19.56] as Vec2, other(16.6)]
  wall(k, store[0], store[1], 3.4, back, {
    lights: [hole(3.2, 0.95, 0.05, 2.1)],
    more: () => leaves(k, 3.2, 0.05, 0.95, 2.05, -0.05, 1, '#4b5a4c', [[0.2, 1.8, false]]),
  })
  wall(k, store[1], store[2], 3.4, back)
  wall(k, store[2], store[3], 3.4, back)
  slope(
    k,
    store.map(([u, v]): Point => [u, 3.38, -v]),
    flat('#74726c')
  )
}

/** Lean-to and garage along Trafalgar Street. */
function yard(k: Kit) {
  const look: Look = {
    brick: coat('gault:#b29c6e'),
    red: coat('gault:#b29c6e'),
    stone: '#b7aa8c',
    frame: '#2c2b2a',
  }
  const [a, b, c] = [street(13.3), street(19.6), street(23.08)]
  const inner = (v: number): Vec2 => [19.01 - ((v - 11.75) * 1.58) / 10.28, v]
  wall(k, a, b, 2.75, look, {
    base: -0.3,
    lights: [hole(1.25, 0.95, 0.03, 2.05), hole(3.1, 1.25, 1.55, 2.25), hole(4.9, 1.25, 1.55, 2.25)],
    more: (w) => {
      leaves(k, 1.25, 0.04, 0.95, 2, -0.05, 1, '#2c3f78', [
        [0.15, 0.95, false],
        [1.05, 1.9, false],
      ])
      for (const x of [3.1, 4.9]) {
        casement(k, x, 1.55, 1.25, 2.25, { lights: 2, frame: '#2c2b2a' })
        k.box(x, 1.51, 0.02, 1.4, 0.08, 0.1, '#a99c7f')
      }
      k.box(w / 2, 2.76, 0.12, w, 0.12, 0.12, dark)
    },
  })
  slope(
    k,
    [
      [a[0] + 0.12, 2.72, -a[1]],
      [b[0] + 0.12, 2.72, -b[1]],
      [inner(19.6)[0], 3.95, -19.6],
      [inner(13.3)[0], 3.95, -13.3],
    ],
    slate
  )
  wall(k, inner(19.6), inner(13.3), 3.95, look)
  // Garage: a gable over the wide blue door.
  const w = Math.hypot(c[0] - b[0], c[1] - b[1]),
    peak = 4.35,
    low = 3.05
  const gable: Vec2[] = [
    [0, low],
    [w / 2, peak],
    [w, low],
  ]
  wall(k, b, c, gable, look, {
    base: -0.3,
    lights: [hole(w / 2 + 0.1, 2.6, 0, 2.55)],
    more: () => {
      k.box(w / 2 + 0.1, 1.27, -0.07, 2.6, 2.55, 0.05, '#2458a0')
      for (let i = 1; i < 13; i++) k.box(w / 2 - 1.2 + i * 0.2, 1.27, -0.042, 0.018, 2.5, 0.01, '#1c4681')
      for (const x of [-1.25, 1.45]) k.box(w / 2 + x, 1.3, -0.02, 0.12, 2.6, 0.12, '#e3e4e2')
      k.box(w / 2 + 0.1, 2.58, -0.02, 2.82, 0.1, 0.125, '#e3e4e2')
      // Red tiles along the edge of the gable.
      const l = Math.hypot(w / 2, peak - low)
      for (const s of [-1, 1])
        k.box(
          w / 2 + (s * w) / 4,
          (peak + low) / 2 + 0.03,
          -0.02,
          l + 0.08,
          0.09,
          0.2,
          '#8b4a39',
          0,
          0,
          -s * Math.atan2(peak - low, w / 2)
        )
    },
  })
  const [p, q] = [inner(19.6), [17.43, 22.03] as Vec2]
  wall(
    k,
    q,
    p,
    [
      [0, low],
      [1.1, peak - 0.1],
      [Math.hypot(p[0] - q[0], p[1] - q[1]), low],
    ],
    look
  )
  wall(k, c, q, low, look)
  const mid = (m: Vec2, n: Vec2): Point => [(m[0] + n[0]) / 2, peak, -(m[1] + n[1]) / 2]
  slope(k, [[b[0], low, -b[1]], mid(b, c), mid(p, q), [p[0], low, -p[1]]], slate)
  slope(k, [[c[0], low, -c[1]], mid(b, c), mid(p, q), [q[0], low, -q[1]]], slate)
  on(k, b, inner(19.6), (l) => panel(k, 0, l, 2.5, 3.95, 0, look.brick))
}

const model: BuildingDetail = {
  id: 'w166374937',
  name: '9 to 15 Victoria Avenue',
  view: [558.5, -1130, 567, -1117, 4.5],
  wall: gault.tint,
  roof: 'slate:#6a6d73',
  eaves,
  mass(k) {
    onFront(k, ...avenueShops.front, () => {
      nine(k)
      shops(k)
      corner(k)
      range(k)
      yard(k)
      apron(k, [
        [-0.1, 0.05],
        [-0.1, -1.1],
        [south, -0.6],
        [south, 0.05],
      ])
      apron(k, [
        [south - 0.05, 0.1],
        [south + 0.4, -0.6],
        [south + 1.2, 0.4],
        [street(11)[0] + 1.2, 11],
        [street(23.08)[0] + 0.3, 23.08],
        street(23.08),
      ])
      block(k, [21.6, 22.3], [9.3, 10.2], [5.7, 6.5], flat(lead))
    })
    return true
  },
}
export default model
