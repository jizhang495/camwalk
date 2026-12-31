import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet } from '../regional/homeFinish'
import { board, door, eavesBoard, onFront, opening, pipe, ridge, sash, sill, slope, wall, type Bands, type Site } from '../regional/gwydirParts'
import { dormer } from '../regional/gwydirShopParts'
import { shopWindow } from '../regional/burleighRowParts'
import { black, lobby, slates, sooty } from '../regional/norfolkWestParts'
import { bistro, counter, lining } from './displayJoinery'
import { menu, norfolkDoor } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 13 Norfolk Street, the narrow house between two taller ones. Zhong Hua Snacks with its round sign
// and pale blue front is in the photograph of 11 September 2020 on
// https://capturingcambridge.org/petersfield/norfolk-street/13-norfolk-street/, and
// OpenStreetMap still had it on 29 October 2026. The board over the shop is left plain because its
// letters cannot be read there. Ridge and rear eaves come from the 2019 height survey, the
// front eaves from the photograph. The back is an estimate.
const paint = coat('painted:#e6ddd6'),
  blue = '#7ba3bd',
  white = '#e8e7e2'
const eaves = 6.3,
  top = 10.4,
  mid = -5.05,
  low = 6.6

// Two tables on the left and a clear view of the steamers through
// the door between the food pictures. Lamp count and positions inferred.
// https://cambridgefoodies.me.uk/2026/03/19/xiao-spots-zhong-hua-snacks-norfolk-street/
function dining(k: Kit, floor: number) {
  const wood = '#865234'
  const bamboo = '#d6a362'
  k.at(2.075, floor, -0.047, 0, () => {
    lining(k, 3.894, 3.02 - floor, 7.616, '#ddc9aa', '#a68264')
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
    k.box((l + r) / 2, (foot + 0.5) / 2, 0.02, r - l, 0.5 - foot, 0.12, blue)
    sheet(k, l + 0.12, r - 0.12, 0.12, 0.4, 0.084, dim(blue, 0.84))
    shopWindow(k, [l, r], [0.5, head], { frame: blue, panes: 1, clear: true })
    k.box((l + r) / 2, 2.32, -0.01, r - l, 0.07, 0.1, blue)
    // Pictures of dishes stuck to the glass.
    const x = (l + r) / 2
    k.box(x, 1.05, -0.026, r - l - 0.18, 0.95, 0.008, ['#2c4a3f', '#d7e0dc'][i])
    for (const [u, v, a] of [
      [-0.24, 0.8, '#c8523a'],
      [0.24, 0.86, '#d9a43c'],
      [-0.2, 1.26, '#7d9c4a'],
      [0.24, 1.3, '#b8632f'],
    ] as [number, number, string][]) {
      k.cyl(x + u, v, -0.019, 0.17, 0.17, 0.006, '#eceae4', 14, Math.PI / 2)
      k.cyl(x + u, v, -0.015, 0.12, 0.12, 0.006, a, 12, Math.PI / 2)
    }
    k.box(x - 0.28, 1.86, -0.024, 0.34, 0.44, 0.008, '#ece9df')
    k.box(x + 0.22, 1.84, -0.024, 0.4, 0.3, 0.008, i ? '#e4dfae' : '#ece9df')
  }
  lobby(k, [1.52, 2.54], [floor, head], 0.16, false, { foot, floor: 'stone:#8d857b' })
  const o = opening(2.03, 1.02, floor, head, 0.12)
  norfolkDoor(k, o, 2.32, blue, floor + 0.35, 2.095)
  for (const x of [0.15, W - 0.17]) {
    k.box(x, (foot + 3.02) / 2, 0.04, 0.3, 3.02 - foot, 0.16, blue)
    sheet(k, x - 0.08, x + 0.08, 0.6, 2.6, 0.124, dim(blue, 0.84))
    // Scrolled bracket.
    k.box(x, 2.92, 0.17, 0.2, 0.36, 0.14, dim(blue, 0.8))
    k.cyl(x, 2.8, 0.22, 0.09, 0.09, 0.22, dim(blue, 0.72), 10, 0, 0, Math.PI / 2)
  }
  k.box(W / 2, 3.06, 0.1, W, 0.18, 0.26, blue)
  k.box(W / 2, 3.17, 0.14, W, 0.06, 0.36, dim(blue, 1.08))
  // Leaning board over the shop.
  k.box(W / 2, 3.5, 0.13, W - 0.16, 0.58, 0.05, '#e2e4e4', 0.16)
  k.box(W / 2, 3.24, 0.09, W - 0.12, 0.08, 0.2, '#c9cfd2')
  // Round sign standing out from the wall.
  const [x, y, z, r] = [1.25, 4.18, 0.72, 0.46]
  k.cyl(x, y, z, r, r, 0.05, '#2f63a6', 28, 0, 0, Math.PI / 2)
  board(k, x, y, z, 0.88, 0.88, (c, w) => {
    const m = w / 2
    c.fillStyle = '#2f63a6'
    c.beginPath()
    c.arc(m, m, m, 0, 7)
    c.fill()
    c.fillStyle = '#e9edf0'
    c.font = `600 ${Math.round(w * 0.13)}px Arial,sans-serif`
    const word = 'ZHONG HUA'
    for (let i = 0; i < word.length; i++) {
      c.save()
      c.translate(m, m)
      c.rotate((i - (word.length - 1) / 2) * 0.27)
      c.fillText(word[i], 0, -m * 0.74)
      c.restore()
    }
    c.fillText('SNACKS', m, w * 0.76, w * 0.6)
    c.fillStyle = '#c23b35'
    c.font = `700 ${Math.round(w * 0.17)}px "Noto Sans CJK SC","Microsoft YaHei","PingFang SC",SimHei,sans-serif`
    c.fillText('中华小吃', m, m * 1.02, w * 0.74)
  }, { yaw: Math.PI / 2, sides: 2, clear: true, scale: 420 })
  k.box(x, y + r + 0.05, z / 2 + 0.1, 0.035, 0.035, z + 0.2, black)
}

function front(k: Kit, s: Site) {
  const W = s.width
  const bands: Bands = [[99, paint]],
    o = opening(2.15, 0.88, 4.2, 5.7, 0.12)
  wall(k, s, [0, 0], [W, 0], { base: 3.1, tops: eaves, bands, ops: [o] }, () => {
    sash(k, o, { frame: white })
    sill(k, o, '#dcd9d1')
    k.box(o.x, 5.82, 0.008, 1.14, 0.24, 0.024, '#8d8278')
    pipe(k, 0.1, 3.3, eaves - 0.15, 0.06, '#3c332d')
  })
}

function backs(k: Kit, s: Site) {
  const [A, , , D] = s.ring
  const ops = [opening(1.1, 0.9, 3.8, 5.2), opening(2.9, 0.9, 3.8, 5.2), opening(1.2, 1.3, 1.1, 2.3), opening(3.1, 0.9, s.grade(D[0] - 3.1, D[1] - 0.4) + 0.08, 2.2)]
  wall(k, s, D, A, { tops: low, bands: [[99, sooty]], ops }, () => {
    for (const o of ops.slice(0, 3)) {
      sash(k, o)
      sill(k, o, '#b7ad9a')
    }
    door(k, ops[3], { paint: '#45525a' })
  })
  // Over the low roof behind 11.
  const g: Vec2 = [D[0] + (((s.ring[2][0] - D[0]) * (D[1] + 7)) / D[1]) * 1, -7]
  wall(k, s, g, D, { base: 3, tops: [[0, 8.8], [Math.hypot(D[0] - g[0], D[1] - g[1]), low]], bands: [[99, sooty]] })
}

function roof(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const W = C[0],
    over = 0.18,
    t = (top - eaves) / -mid,
    b = (top - low) / (mid - D[1]),
    at = (z: number, p: Vec2, x: number) => x + ((p[0] - x) * z) / p[1]
  const [m, n] = [at(mid, A, 0), at(mid, D, W)]
  slope(k, s, [[0, eaves - over * t, over], [W, eaves - over * t, over], [n, top, mid], [m, top, mid]], slates, eaves)
  slope(k, s, [[m, top, mid], [n, top, mid], [D[0], low - 0.18 * b, D[1] - 0.18], [A[0], low - 0.18 * b, A[1] - 0.18]], slates, low)
  ridge(k, [m, top, mid], [n, top, mid], '#4c4d50')
  eavesBoard(k, [0, 0], [W, 0], eaves, { trim: '#4a3b31', gutter: '#4a3b31', out: over, drop: over * t })
  eavesBoard(k, D, A, low, { trim: black, gutter: black, out: 0.18, drop: 0.18 * b })
  // Tall narrow dormer close to 15-17.
  k.at(0, 0, 0, 0, () =>
    dormer(k, 0.86, { w: 1.2, eaves, slope: t, back: 0.35, side: 8.35, peak: 9.15, face: '#a9adad', slate: 'slate:#6c6f73', trim: white, frame: '#eeede8', cols: 2 })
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
