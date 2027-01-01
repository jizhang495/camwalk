import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet } from '../regional/homeFinish'
import {
  board,
  door,
  eavesBoard,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { dormer } from '../regional/gwydirShopParts'
import { shopWindow } from '../regional/burleighRowParts'
import { black, lobby, slates, sooty } from '../regional/norfolkWestParts'
import { bistro, counter, lining } from './displayJoinery'
import { clearPane, menu, norfolkDoor } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 13 Norfolk Street. Ridge and rear eaves from the 2019 height survey.
// Front eaves and dormer from the September 2020 photograph on
// https://capturingcambridge.org/petersfield/norfolk-street/13-norfolk-street/
// Shopfront and dining room after the March 2026 review linked below.
const paint = coat('painted:#e6ddd6'),
  blue = '#7ba3bd',
  white = '#e8e7e2'
const eaves = 6.3,
  top = 10.4,
  mid = -5.05,
  low = 6.6

// https://cambridgefoodies.me.uk/2026/03/19/xiao-spots-zhong-hua-snacks-norfolk-street/
// A red-bordered zodiac chart hangs above the dark dining tables.
// The chart, spacing and lamp positions are approximations.
function diningWall(k: Kit, height: number) {
  k.box(1.888, 0.508, -3.75, 0.035, 1.016, 7.314, '#b3a891')
  k.box(1.888, (height + 1.016) / 2, -3.75, 0.035, height - 1.016, 7.314, '#f7debb')
  board(
    k,
    1.856,
    1.802,
    -2.659,
    2.139,
    1.259,
    (c, w, h) => {
      c.fillStyle = '#f1e4ca'
      c.fillRect(0, 0, w, h)
      c.scale(w / 660, h / 390)
      c.strokeStyle = '#943537'
      c.fillStyle = '#943537'
      c.lineWidth = 3
      for (const d of [7, 17]) c.strokeRect(d, d, 660 - d * 2, 390 - d * 2)
      c.font = 'bold 25px Georgia,serif'
      c.fillText('Which Animal Are You?', 330, 45)
      c.font = 'bold 31px "Noto Serif CJK SC","Microsoft YaHei","PingFang SC",serif'
      for (let i = 0; i < 12; i++) {
        const x = 66 + 144 * (i % 4),
          y = 105 + 99 * Math.floor(i / 4)
        c.beginPath()
        c.arc(x, y, 22, 0, Math.PI * 2)
        c.stroke()
        c.fillText('子丑寅卯辰巳午未申酉戌亥'[i], x, y + 2)
        for (let j = 0; j < 6; j++) c.fillRect(x + 31, y - 21 + j * 8, 68 - ((i * 5 + j * 11) % 23), 2)
      }
    },
    { yaw: -Math.PI / 2 }
  )
  // Framed cards beside the chart, seen beyond the window menus.
  for (const [z, tint] of [
    [-1.236, '#7d8358'],
    [-4.115, '#67513a'],
    [-4.686, '#706544'],
  ] as const) {
    k.box(1.86, 1.988, z, 0.043, 0.534, 0.409, tint)
    k.box(1.834, 1.988, z, 0.011, 0.468, 0.357, '#ffebc5')
    for (let i = 0; i < 6; i++)
      k.box(1.824, 2.1 - i * 0.042, z, 0.011, i === 0 ? 0.026 : 0.011, i === 0 ? 0.161 : 0.247, tint)
  }
  for (const z of [-1.751, -3.621]) {
    k.at(1.316, 0, z, Math.PI / 2, () => bistro(k, '#64412f', '#4a3023'))
    k.rod(1.337, 2.151, z, 1.337, height, z, 0.012, black, 5)
    k.cyl(1.337, 2.138, z, 0.078, 0.146, 0.241, 'light:#f5d699', 9)
    for (let j = 0; j < 4; j++) {
      const r = 0.149 - j * 0.017
      k.cyl(1.337, 2.031 + j * 0.061, z, r, r, 0.022, '#a88357', 10)
    }
  }
}

// Keep a sightline to the steamers through the glazed door.
function dining(k: Kit, floor: number) {
  const wood = '#865234'
  const bamboo = '#d6a362'
  k.at(2.075, floor, -0.047, 0, () => {
    lining(k, 3.894, 3.02 - floor, 7.616, '#ddc9aa', '#a68264')
    diningWall(k, 3.02 - floor)
    for (const z of [-1.519, -3.95]) {
      k.at(-0.761, 0, z, 0, () => {
        bistro(k, wood, '#ae764e')
        k.cyl(-0.124, 0.792, 0.036, 0.138, 0.091, 0.084, white, 10)
        k.cyl(-0.124, 0.835, 0.036, 0.123, 0.123, 0.008, '#ca8c42', 10)
        for (const s of [-1, 1]) k.rod(-0.147, 0.838, 0.058, -0.269 + s * 0.026, 0.968, -0.021, 0.007, wood, 4)
        k.box(0.063, 0.763, -0.181, 0.312, 0.026, 0.135, wood)
        for (let i = -1; i <= 1; i++) {
          k.cyl(0.063 + i * 0.098, 0.851, -0.181, 0.038, 0.041, 0.15, i === 1 ? '#a42e1b' : '#37272a', 8)
          k.cyl(0.063 + i * 0.098, 0.943, -0.181, 0.024, 0.024, 0.035, i ? white : '#a42f2f', 7)
        }
        k.rod(0, 3.02 - floor, 0, 0, 2.461, 0, 0.012, black, 4)
        k.cyl(0, 2.281, 0, 0.113, 0.234, 0.362, bamboo, 12)
        for (let j = 0; j < 5; j++)
          k.cyl(0, 2.116 + j * 0.081, 0, 0.233 - j * 0.027, 0.243 - j * 0.027, 0.031, '#956139', 12)
        k.cyl(0, 2.094, 0, 0.224, 0.218, 0.018, 'light:#ffdc8b', 12)
      })
    }
    k.at(0, 0, -5.761, 0, () => counter(k, 3.172, wood, '#d4a36a'))
    // Bamboo baskets in three stacks, with an open one showing dumplings.
    for (let i = 0; i < 3; i++) {
      const x = -1.155 + i * 0.451
      for (let j = 0; j <= i; j++) {
        const y = 0.94 + j * 0.152
        k.cyl(x, y + 0.076, -5.731, 0.184, 0.184, 0.152, bamboo, 12)
        k.cyl(x, y + 0.138, -5.731, 0.19, 0.19, 0.021, wood, 12)
      }
      if (!i)
        for (const a of [0, 1.57, 3.14, 4.71])
          k.ball(x + 0.101 * Math.sin(a), 1.126, -5.731 + 0.101 * Math.cos(a), 0.063, 0.05, 0.058, '#fff0cc')
    }
    for (const x of [-1.1, 1.1]) k.rod(x, 3.02 - floor, -5.76, x, 2.473, -5.76, 0.013, black, 5)
    k.at(0, 2.173, -5.76, 0, () => menu(k, 2.747, 'Zhong Hua Snacks'))
    for (const y of [1.125, 1.525]) {
      k.box(0, y - 0.02, -7.394, 3.417, 0.04, 0.354, wood)
      for (let i = 0; i < 8; i++) {
        const x = 0.396 * (i - 3.5)
        const h = i % 3 === 0 ? 0.228 : 0.156
        k.cyl(x, y + h / 2, -7.401, 0.155, 0.106, h, white, 9)
        k.cyl(x, y + h - 0.038, -7.401, 0.152, 0.147, 0.015, blue, 9)
      }
    }
  })
}

// Illustrated window menus, kept below the sightline into the room.
function posters(k: Kit, x: number, left: boolean) {
  board(k, x, 0.856, -0.025, 1.054, 1.027, (c, w, h) => {
    c.fillStyle = '#f7efde'
    c.fillRect(0, 0, w, h)
    c.scale(w / 320, h / 320)
    c.strokeStyle = '#bd6748'
    c.strokeRect(6, 6, 308, 308)
    for (let i = 0; i < 6; i++) {
      const u = 59 + (i % 3) * 100,
        v = left ? 55 + Math.floor(i / 3) * 133 : 87 + Math.floor(i / 3) * 123
      c.fillStyle = '#fff9ed'
      c.beginPath()
      c.ellipse(u, v, 43, 31, 0, 0, Math.PI * 2)
      c.fill()
      c.stroke()
      c.fillStyle = ['#793b24', '#e6b669', '#927344', '#d5923d', '#79542e', '#954e2e'][i]
      c.beginPath()
      c.ellipse(u, v, 35, 24, 0, 0, Math.PI * 2)
      c.fill()
      for (let j = 0; j < 5; j++) {
        const a = j * Math.PI * 0.4 + i
        c.fillStyle = j % 3 ? '#f4d69b' : '#859548'
        c.beginPath()
        c.ellipse(u + 21 * Math.sin(a), v + 13 * Math.cos(a), 10, 6, -a, 0, Math.PI * 2)
        c.fill()
      }
      c.fillStyle = '#7f4837'
      for (let j = 0; j < 3; j++) c.fillRect(u - 36, v + 39 + j * 7, 73 - ((i + j * 17) % 23), 3)
    }
    c.fillStyle = '#a0452a'
    c.font = 'italic bold 23px Georgia,serif'
    c.fillText('Zhong Hua Snacks', 160, left ? 282 : 31)
  })
  if (left) {
    for (const u of [x - 0.242, x + 0.208]) {
      k.box(u, 1.902, -0.021, 0.433, 0.388, 0.012, '#433b35')
      board(k, u, 1.902, -0.011, 0.404, 0.359, (c, w, h) => {
        c.fillStyle = '#efe6d8'
        c.fillRect(0, 0, w, h)
        for (let i = 0; i < 11; i++) {
          c.fillStyle = i % 4 ? '#785e51' : '#b95638'
          c.fillRect(12, 9 + i * 8, w - 43 - ((i * 7) % 24), i % 4 ? 2 : 4)
          c.fillRect(w - 22, 9 + i * 8, 12, 3)
        }
      })
    }
  } else {
    k.box(x - 0.176, 1.861, -0.023, 0.318, 0.103, 0.012, '#665239')
    for (let j = 0; j < 3; j++)
      k.box(x - 0.176, 1.66 + j * 0.049, -0.023, 0.281 - j * 0.021, 0.019, 0.012, '#dbcbb2')
  }
}

// Opening transom over the shut door and top-hung pane upstairs.
function vent(k: Kit, x: number, y: number, w: number, h: number, frame: string, z: number) {
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - 0.05)) / 2, y, z, 0.05, h, 0.051, frame, -0.453)
    k.box(x, y + s * (h - 0.05) * 0.45, z - s * (h - 0.05) * 0.219, w - 0.1, 0.05, 0.051, frame, -0.453)
  }
  k.box(x, y, z, w - 0.1, h - 0.1, 0.008, clearPane, -0.453)
}

// The March 2026 photograph resolves the fascia and the box on the
// east side, both different from the arrangement in September 2020.
function signs(k: Kit) {
  const cream = '#ead8ab',
    ink = '#184879',
    black = '#302d31'
  k.box(2.113, 3.591, 0.088, 3.726, 0.756, 0.185, '#6d5748')
  board(k, 2.113, 3.591, 0.184, 3.668, 0.715, (c, w, h) => {
    c.scale(w / 1100, h / 215)
    c.fillStyle = cream
    c.fillRect(0, 0, 1100, 215)
    c.lineWidth = 3
    c.strokeStyle = '#735343'
    c.strokeRect(18, 18, 1064, 179)
    for (const x of [29, 1071]) for (const y of [29, 186]) c.strokeRect(x - 19, y - 19, 38, 38)
    c.fillStyle = '#be7f2d'
    c.fillRect(71, 47, 123, 121)
    c.fillStyle = '#eabc52'
    c.fillRect(74, 50, 117, 115)
    c.fillStyle = '#8f2b18'
    c.font = 'bold 47px "Noto Serif CJK SC","Microsoft YaHei","PingFang SC",serif'
    c.fillText('中华', 132, 84)
    c.fillText('小吃', 132, 138)
    c.font = 'bold 105px Georgia, serif'
    c.fillStyle = '#635343'
    c.fillText('Zhong Hua Snacks', 631, 112, 815)
    c.lineWidth = 3
    c.strokeStyle = c.fillStyle = ink
    c.strokeText('Zhong Hua Snacks', 628, 108, 815)
    c.fillText('Zhong Hua Snacks', 628, 108, 815)
  })
  // Three curved lamp arms on a continuous conduit and three spots
  // facing the window underneath the cornice.
  k.box(2.124, 4.024, 0.073, 3.768, 0.025, 0.026, black)
  for (const x of [0.916, 2.026, 3.247]) {
    k.rod(x, 4.024, 0.058, x, 4.022, 0.193, 0.013, black, 5)
    k.rod(x, 4.022, 0.193, x, 4.084, 0.337, 0.013, black, 5)
    for (let i = 0; i < 6; i++) {
      const a = ((i - 2) * Math.PI) / 8,
        b = a + Math.PI / 8
      k.rod(
        x,
        3.961 + 0.174 * Math.cos(a),
        0.461 + 0.176 * Math.sin(a),
        x,
        3.961 + 0.174 * Math.cos(b),
        0.461 + 0.176 * Math.sin(b),
        0.013,
        black,
        5
      )
    }
    k.cyl(x, 3.889, 0.619, 0.071, 0.126, 0.173, black, 10, 0.468)
    k.cyl(x, 3.803, 0.575, 0.117, 0.117, 0.026, 'light:#fff2b9', 10, 0.468)
    k.box(x, 2.974, 0.232, 0.025, 0.117, 0.035, black)
    k.cyl(x, 2.895, 0.239, 0.046, 0.06, 0.097, black, 8, 0.18)
    k.cyl(x, 2.844, 0.229, 0.05, 0.05, 0.01, 'light:#fff2c2', 8, 0.18)
  }
  for (const y of [4.452, 4.994]) k.box(0.419, y, 0.098, 0.043, 0.04, 0.2, black)
  k.box(0.419, 4.72, 0.674, 0.057, 0.716, 1.121, 'metal:#c3c1bc')
  k.box(0.419, 4.72, 0.674, 0.063, 0.674, 1.094, 'light:#d8f5ff')
  board(
    k,
    0.419,
    4.72,
    0.674,
    1.047,
    0.634,
    (c, w, h) => {
      c.fillStyle = '#14458a'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#40bac3'
      c.fillRect(0, h * 0.26, w, h * 0.554)
      c.fillStyle = '#e2f8f5'
      c.font = 'bold ' + h * 0.133 + 'px Arial,sans-serif'
      c.fillText('ZHONG HUA SNACKS', w / 2, h * 0.143, w * 0.906)
      c.font = 'bold ' + h * 0.274 + 'px "Noto Serif CJK SC","Microsoft YaHei","PingFang SC",serif'
      c.fillText('中华小吃', w / 2, h * 0.552, w * 0.87)
      c.font = 'bold ' + h * 0.098 + 'px Arial,sans-serif'
      c.fillText('13 NORFOLK STREET', w / 2, h * 0.912, w * 0.84)
    },
    { yaw: Math.PI / 2, sides: 2 }
  )
}

function shop(k: Kit, s: Site) {
  const W = s.width,
    foot = s.foot([0, 0], [W, 0]),
    floor = s.grade(2.1, 0.3) + 0.1,
    head = 2.98
  dining(k, floor)
  for (const [i, [l, r]] of (
    [
      [0.3, 1.52],
      [2.54, 3.78],
    ] as Vec2[]
  ).entries()) {
    k.box((l + r) / 2, (foot + 0.248) / 2, 0.02, r - l, 0.248 - foot, 0.12, blue)
    sheet(k, l + 0.12, r - 0.12, 0.04, 0.195, 0.084, dim(blue, 0.84))
    shopWindow(k, [l, r], [0.248, head], { frame: blue, panes: 1, clear: true })
    k.box((l + r) / 2, 2.32, -0.01, r - l, 0.07, 0.1, blue)
    posters(k, (l + r) / 2, i === 0)
  }
  lobby(k, [1.52, 2.54], [floor, head], 0.16, false, { foot, floor: 'stone:#8d857b' })
  const o = opening(2.03, 1.02, floor, head, 0.12)
  norfolkDoor(k, o, 2.32, blue, floor + 0.16, 2.133)
  k.box(2.03, floor + 0.085, -0.063, 0.236, 0.063, 0.023, black)
  vent(k, 2.03, 2.623, 0.854, 0.59, blue, -0.218)
  for (const x of [0.15, W - 0.17]) {
    k.box(x, (foot + 3.02) / 2, 0.04, 0.3, 3.02 - foot, 0.16, blue)
    sheet(k, x - 0.08, x + 0.08, 0.6, 2.6, 0.124, dim(blue, 0.84))
    // Scrolled bracket.
    k.box(x, 2.92, 0.17, 0.2, 0.36, 0.14, dim(blue, 0.8))
    k.cyl(x, 2.8, 0.22, 0.09, 0.09, 0.22, dim(blue, 0.72), 10, 0, 0, Math.PI / 2)
  }
  k.box(W / 2, 3.06, 0.1, W, 0.18, 0.26, blue)
  k.box(W / 2, 3.17, 0.14, W, 0.06, 0.36, dim(blue, 1.08))
  signs(k)
}

function front(k: Kit, s: Site) {
  const W = s.width
  const bands: Bands = [[99, paint]],
    o = opening(2.15, 0.88, 4.2, 5.7, 0.12)
  wall(k, s, [0, 0], [W, 0], { base: 3.1, tops: eaves, bands, ops: [o] }, () => {
    sash(k, o, { frame: white, lights: 1, blind: 0.243 })
    vent(k, 2.15, 4.587, 0.794, 0.687, white, 0.081)
    sill(k, o, '#dcd9d1')
    k.box(o.x, 5.766, 0.008, 1.038, 0.132, 0.024, '#cfc8ba')
    pipe(k, 0.1, 3.3, eaves - 0.15, 0.06, '#3c332d')
  })
}

function backs(k: Kit, s: Site) {
  const [A, , , D] = s.ring
  const ops = [
    opening(1.1, 0.9, 3.8, 5.2),
    opening(2.9, 0.9, 3.8, 5.2),
    opening(1.2, 1.3, 1.1, 2.3),
    opening(3.1, 0.9, s.grade(D[0] - 3.1, D[1] - 0.4) + 0.08, 2.2),
  ]
  wall(k, s, D, A, { tops: low, bands: [[99, sooty]], ops }, () => {
    for (const o of ops.slice(0, 3)) {
      sash(k, o)
      sill(k, o, '#b7ad9a')
    }
    door(k, ops[3], { paint: '#45525a' })
  })
  // Over the low roof behind 11.
  const g: Vec2 = [D[0] + (((s.ring[2][0] - D[0]) * (D[1] + 7)) / D[1]) * 1, -7]
  wall(k, s, g, D, {
    base: 3,
    tops: [
      [0, 8.8],
      [Math.hypot(D[0] - g[0], D[1] - g[1]), low],
    ],
    bands: [[99, sooty]],
  })
}

function roof(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const W = C[0],
    over = 0.18,
    t = (top - eaves) / -mid,
    b = (top - low) / (mid - D[1]),
    at = (z: number, p: Vec2, x: number) => x + ((p[0] - x) * z) / p[1]
  const [m, n] = [at(mid, A, 0), at(mid, D, W)]
  slope(
    k,
    s,
    [
      [0, eaves - over * t, over],
      [W, eaves - over * t, over],
      [n, top, mid],
      [m, top, mid],
    ],
    slates,
    eaves
  )
  slope(
    k,
    s,
    [
      [m, top, mid],
      [n, top, mid],
      [D[0], low - 0.18 * b, D[1] - 0.18],
      [A[0], low - 0.18 * b, A[1] - 0.18],
    ],
    slates,
    low
  )
  ridge(k, [m, top, mid], [n, top, mid], '#4c4d50')
  eavesBoard(k, [0, 0], [W, 0], eaves, { trim: '#4a3b31', gutter: '#4a3b31', out: over, drop: over * t })
  eavesBoard(k, D, A, low, { trim: black, gutter: black, out: 0.18, drop: 0.18 * b })
  // Tall narrow dormer close to 15-17.
  k.at(0, 0, 0, 0, () =>
    dormer(k, 0.86, {
      w: 1.2,
      eaves,
      slope: t,
      back: 0.35,
      side: 8.35,
      peak: 9.15,
      face: '#a9adad',
      slate: 'slate:#6c6f73',
      trim: white,
      frame: '#eeede8',
      cols: 2,
    })
  )
}

const model: BuildingDetail = {
  id: 'w134383287',
  name: 'Zhong Hua Snacks',
  aliases: ['13 Norfolk Street', 'Zhonghua Traditional Snacks'],
  view: [1174.6, -118.6, 1169.2, -108.5, 3.8],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      shop(k, s)
      front(k, s)
      backs(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
