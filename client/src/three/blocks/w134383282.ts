import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Point } from '../regional/homeFinish'
import { board, door, eavesBoard, onFront, opening, pipe, ridge, sash, sill, slope, wall, type Bands, type Site } from '../regional/gwydirParts'
import { shopWindow } from '../regional/burleighRowParts'
import { black, cogs, fascia, lobby, pilaster, quad, slates, sooty, strip } from '../regional/norfolkWestParts'
import { bistro, counter } from './displayJoinery'
import { bottleShelf, clearPane, prints } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 5-7 Norfolk Street, the café at the street end: CB2 until 2020, Thrive until 2025, then Soleá.
// Paint, signs and shopfront follow the photograph of January 2026 on
// https://capturingcambridge.org/petersfield/norfolk-street/1-7-norfolk-street/ and the one of
// 11 September 2020 on the same page. The long view is
// https://www.geograph.org.uk/photo/3983832 (11 March 2014).
// Heights are scaled from these and agree with the 2019 height survey, which also gives the
// ridge of the rear wing. The back towards Caroline Place is an estimate.
const crimson = coat('painted:#b96064'),
  rust = coat('render:#c37a66'),
  orange = coat('render:#c66f4b'),
  mauve = '#8f807b',
  board1 = '#e4e0d9',
  white = '#e9e8e3',
  pale = '#c3cdd0',
  teal = '#4c6467',
  ink = '#3b3734',
  olive = '#74784a',
  back = coat('gault:#927f5e')
const front: Bands = [[99, crimson]],
  gable: Bands = [
    [3.6, orange],
    [99, rust],
  ],
  rear: Bands = [
    [0.7, sooty],
    [99, back],
  ]
const eaves = 6.7,
  top = 7.9,
  mid = -2.7,
  over = 0.16,
  low = 5.85

/** Script name over a sprig of olive. */
function name(c: CanvasRenderingContext2D, x: number, y: number, size: number, leaf = size * 0.5) {
  c.fillStyle = ink
  c.font = `italic 500 ${Math.round(size)}px "Segoe Script","Brush Script MT","Snell Roundhand","URW Chancery L",cursive`
  c.fillText('Soleá', x, y)
  if (leaf) sprig(c, x, y + size * 0.78, leaf)
}
function sprig(c: CanvasRenderingContext2D, x: number, y: number, size: number) {
  c.save()
  c.translate(x, y)
  c.rotate(-0.12)
  c.strokeStyle = '#7f8a4e'
  c.fillStyle = '#8f9a5b'
  c.lineWidth = size * 0.06
  c.beginPath()
  c.moveTo(-size, 0)
  c.lineTo(size, 0)
  c.stroke()
  for (let i = 0; i < 6; i++) {
    c.beginPath()
    c.ellipse(-size * 0.8 + i * size * 0.34, (i % 2 ? 1 : -1) * size * 0.19, size * 0.25, size * 0.085, (i % 2 ? 1 : -1) * 0.6, 0, 7)
    c.fill()
  }
  c.restore()
}
const small = (h: number) => `500 ${Math.round(h)}px "Josefin Sans","Century Gothic",Futura,"Trebuchet MS",sans-serif`

// The wider dining room reaches the serving hatch on the return.
// Blue and green ceramics and white tabletops after the food photos.
// https://cambridgefoodies.me.uk/2026/08/16/solea-greek-spanish-on-norfolk-street/
function dining(k: Kit, floor: number) {
  const height = 3.49 - floor
  const plaster = '#d6b798'
  const wood = '#905535'
  k.box(6.11, floor - 0.02, -4.93, 11.96, 0.04, 8.3, '#ad8a69')
  k.box(6.11, 3.51, -4.576, 11.96, 0.04, 9.008, '#e4ddcb')
  k.box(6.11, floor + height / 2, -9.06, 11.96, height, 0.04, plaster)
  for (const x of [2.682, 9.408]) k.box(x, floor - 0.02, -0.426, 5.06, 0.04, 0.708, '#ad8a69')
  k.box(0.15, floor + height / 2, -4.561, 0.04, height, 8.978, plaster)
  for (const [a, b] of [
    [0.08, 3.89],
    [4.962, 9.04],
  ])
    k.box(12.07, floor + height / 2, -(a + b) / 2, 0.04, height, b - a, plaster)
  k.at(11.558, floor, -4.422, -Math.PI / 2, () => counter(k, 1.924, teal, white))
  k.at(0.174, 1.929, -4.484, Math.PI / 2, () => prints(k, 5))
  k.at(3.228, 1.971, -9.039, 0, () => prints(k, 4))
  k.at(8.891, floor, -9.036, 0, () => bottleShelf(k, 4.197, wood))
  k.at(8.892, floor, -6.81, 0, () => counter(k, 4.219, teal, '#dfcdaa'))
  for (const [i, [x, z]] of [
    [1.785, -1.081],
    [3.781, -1.081],
    [8.431, -1.081],
    [10.433, -1.081],
    [2.628, -3.707],
    [2.628, -6.377],
    [5.99, -4.24],
    [9.18, -3.71],
  ].entries()) {
    k.at(x, floor, z, 0, () => {
      const seat = ['#8b4039', olive, teal][i % 3]
      bistro(k, '#eadeca', seat)
      k.cyl(-0.097, 0.787, 0.033, 0.139, 0.1, 0.074, i % 2 ? '#416982' : '#4a8270', 10)
      k.cyl(-0.097, 0.827, 0.033, 0.127, 0.127, 0.012, '#70934c', 9)
      k.box(-0.09, 0.849, 0.034, 0.118, 0.035, 0.078, white, 0, -0.29)
      k.cyl(0.086, 0.857, -0.144, 0.049, 0.064, 0.214, '#456044', 8)
      k.cyl(0.086, 1.019, -0.144, 0.026, 0.031, 0.115, '#486147', 7)
      if (i >= 4) {
        k.rod(0, height, 0, 0, 2.245, 0, 0.012, black, 4)
        k.cyl(0, 2.186, 0, 0.078, 0.281, 0.201, seat, 10)
        k.cyl(0, 2.077, 0, 0.252, 0.221, 0.028, 'light:#ffdd9c', 10)
      }
    })
  }
}

function street(k: Kit, s: Site) {
  const W = s.width,
    head = 3.45,
    foot = s.foot([0, 0], [W, 0]),
    floor = s.grade(5.95, 0.3) + 0.13
  // Upper floor.
  const ops = [2.2, 4.55, 7.05, 9.6].map((x) => opening(x, 1.0, 4.3, 6.02, 0.13, white))
  wall(k, s, [0, 0], [W, 0], { base: 3.9, tops: eaves, bands: front, ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame: white })
      k.box(o.x, 6.2, 0.012, 1.3, 0.36, 0.04, white)
      sill(k, o, dim(white, 0.92), 0.08, 0.1, 0.12)
      // Painted jambs, a little proud of the brick.
      for (const d of [-1, 1]) k.box(o.x + d * 0.54, 5.16, 0.006, 0.09, 1.72, 0.024, white)
    }
    cogs(k, [0, W], eaves - 0.17, black)
    pipe(k, 5.8, 4.15, eaves - 0.1, 0.06, '#a5565a')
    k.rod(5.8, 4.17, 0.06, 6.5, 3.98, 0.1, 0.045, '#a5565a', 6)
    k.box(8.42, 5.98, 0.05, 0.19, 0.3, 0.1, white)
  })
  // Painted brick under the windows, then the windows themselves.
  dining(k, floor)
  for (const [l, r] of [[0.78, 4.43], [7.47, 11.35]]) {
    strip(k, s, [0, 0], [W, 0], [l, r], { tops: 0.92, bands: [[99, coat('painted:' + mauve)]] })
    k.at(0, 0, -0.02, 0, () => {
      shopWindow(k, [l, r], [0.98, head], { frame: mauve, panes: 3, clear: true })
      k.box((l + r) / 2, 3.03, -0.015, r - l, 0.06, 0.07, mauve)
      // Frosted lower glass, small tables and warm lamps.
      sheet(k, l + 0.06, r - 0.06, 1.03, 1.55, -0.026, 'plateGlass:#a9b6b4')
      for (let j = 0; j < 3; j++) {
        const x = l + 0.65 + (j * (r - l - 1.3)) / 2
        k.rod(x, 3.5, -0.6, x, 2.75, -0.6, 0.012, black, 4)
        k.ball(x, 2.66, -0.6, 0.12, 0.11, 0.12, 'light:#ffc777')
      }
    })
    k.box((l + r) / 2, 0.95, 0.05, r - l + 0.06, 0.08, 0.2, white)
  }
  lobby(k, [5.25, 6.65], [floor, head], 0.75, mauve, { foot, floor: 'stone:#8c8780', tiles: ['#23262a', '#d9d6cc'] })
  const o = opening(5.95, 1.38, floor, head, 0.75)
  door(k, o, { paint: mauve, frame: dim(mauve, 0.92), over: 0.95, kind: 'glazed', step: false, glass: clearPane })
  for (const [x, w] of [
    [0.41, 0.72],
    [4.84, 0.8],
    [7.06, 0.8],
    [W - 0.44, 0.8],
  ])
    pilaster(k, x, w, [foot, head], mauve, { out: 0.13, foot: 0.62 - foot + s.grade(x, 0.3), badge: true })
  fascia(k, [0, W], [head, 3.86], board1, { cornice: board1, flash: 0.2 })
  // Lettering of January 2026.
  const z = 0.166
  board(k, 9.6, 3.645, z, 4, 0.36, (c, w, h) => {
    c.fillStyle = board1
    c.fillRect(0, 0, w, h)
    c.fillStyle = ink
    c.font = small(h * 0.56)
    c.fillText('Mediterranean Café Bistro & Restaurant', w / 2, h * 0.54, w * 0.93)
  })
  board(k, 5.95, 3.645, z, 1.9, 0.38, (c, w, h) => {
    c.fillStyle = board1
    c.fillRect(0, 0, w, h)
    name(c, w / 2, h * 0.5, h * 0.8, 0)
    sprig(c, w * 0.17, h * 0.55, h * 0.36)
    sprig(c, w * 0.84, h * 0.55, h * 0.36)
  })
  board(k, 2.45, 3.645, z, 4, 0.36, (c, w, h) => {
    c.fillStyle = board1
    c.fillRect(0, 0, w, h)
    c.fillStyle = ink
    c.font = small(h * 0.56)
    c.fillText('5–7', w * 0.04, h * 0.54)
    c.fillText('Mediterranean Café Bistro & Restaurant', w * 0.55, h * 0.54, w * 0.86)
  })
  // Lamps on swan necks along the board.
  for (const x of [0.2, 2.9, 5.35, 7.9, 10.4]) {
    k.rod(x, 4.24, 0.01, x, 4.36, 0.24, 0.014, black, 5)
    k.rod(x, 4.36, 0.24, x, 4.24, 0.42, 0.014, black, 5)
    k.cyl(x, 4.12, 0.43, 0.05, 0.13, 0.2, black, 10, -0.35)
  }
  // Hanging sign near the corner.
  const x = W - 0.75
  k.box(x, 4.94, 0.86, 0.05, 0.78, 0.98, board1)
  board(k, x, 4.94, 0.86, 0.96, 0.76, (c, w, h) => {
    c.fillStyle = board1
    c.fillRect(0, 0, w, h)
    name(c, w / 2, h * 0.4, h * 0.42, h * 0.22)
  }, { yaw: Math.PI / 2, sides: 2, scale: 420 })
  k.box(x, 5.4, 0.68, 0.028, 0.028, 1.36, black)
  k.rod(x, 5.68, 0.02, x, 5.42, 0.6, 0.012, black, 5)
  k.box(x, 5.52, 0.02, 0.04, 0.5, 0.03, black)
}

function west(k: Kit, s: Site) {
  const [, , , , P, Q] = s.ring
  const upper = opening(1.3, 0.94, 4.28, 6.02, 0.13, '#a05a4b'),
    hatch = opening(4.42, 0.98, 1.72, 2.86, 0.1, pale)
  wall(
    k,
    s,
    P,
    Q,
    {
      tops: [
        [0, eaves + 0.06],
        [-mid, top + 0.14],
        [Math.hypot(Q[0] - P[0], Q[1] - P[1]), low + 0.1],
      ],
      bands: gable,
      ops: [upper, hatch],
    },
    (w) => {
      sash(k, upper, { frame: white })
      sill(k, upper, '#a05a4b', 0.08, 0.09, 0.1)
      // Rough edge of the render over the slates, and the step before the low end.
      const line: Vec2[] = [
        [-0.05, eaves + 0.06],
        [-mid, top + 0.15],
        [w, low + 0.1],
      ]
      for (let i = 1; i < 3; i++) {
        const [x, y] = line[i - 1],
          [u, v] = line[i]
        k.box((x + u) / 2, (y + v) / 2 - 0.05, -0.1, Math.hypot(u - x, v - y), 0.12, 0.21, '#ad6a58', 0, 0, Math.atan2(v - y, u - x))
      }
      k.box(7.5, 6.72, -0.12, 1.15, 0.85, 0.23, rust.tint)
      k.cyl(6.55, 7.25, -0.4, 0.13, 0.15, 0.85, '#6c6a64', 10)
      k.cyl(6.55, 7.66, -0.4, 0.18, 0.18, 0.1, '#8b8880', 10)
      // Name board.
      k.box(4.02, 5.48, 0.03, 1.95, 1.16, 0.06, '#dfdccf')
      board(k, 4.02, 5.48, 0.064, 1.93, 1.14, (c, bw, bh) => {
        c.fillStyle = '#dfdccf'
        c.fillRect(0, 0, bw, bh)
        name(c, bw / 2, bh * 0.36, bh * 0.4, bh * 0.2)
        c.fillStyle = ink
        c.font = small(bh * 0.078)
        c.fillText('Mediterranean Café Bistro & Restaurant', bw / 2, bh * 0.88, bw * 0.92)
      })
      // Serving hatch in its own small shopfront.
      const base = s.foot(P, Q)
      for (const x of [3.42, 5.42]) {
        k.box(x, (base + 3.3) / 2, 0.12, 0.72, 3.3 - base, 0.26, pale)
        k.box(x, 0.45, 0.14, 0.8, 0.75, 0.3, pale)
        k.box(x, 3.18, 0.15, 0.82, 0.14, 0.34, pale)
        sheet(k, x - 0.2, x + 0.2, 1.05, 2.95, 0.254, dim(pale, 0.78))
        sheet(k, x - 0.18, x + 0.185, 1.065, 2.93, 0.258, pale)
      }
      k.box(4.42, (base + 1.62) / 2, 0.02, 1.3, 1.62 - base, 0.07, pale)
      for (const d of [-0.32, 0.32]) {
        sheet(k, 4.42 + d - 0.26, 4.42 + d + 0.26, 0.62, 1.48, 0.06, dim(pale, 0.74))
        sheet(k, 4.42 + d - 0.235, 4.42 + d + 0.24, 0.64, 1.455, 0.064, dim(pale, 1.03))
      }
      k.box(4.42, 1.66, 0.12, 1.28, 0.07, 0.3, pale)
      k.box(4.42, 3.08, 0.02, 1.3, 0.44, 0.07, pale)
      for (const d of [-0.57, 0.57]) k.box(4.42 + d, 2.28, 0.02, 0.17, 1.2, 0.07, pale)
      sash(k, hatch, { frame: white, glass: clearPane })
      // Teal board with the folded awning on it.
      k.box((1.25 + w) / 2, 3.5, 0.24, w - 1.25, 0.32, 0.48, teal)
      k.box((1.2 + w) / 2, 3.69, 0.27, w - 1.15, 0.06, 0.56, dim(teal, 1.12))
      const y = 3.74
      quad(k, [[1.3, y, 0.62], [7.6, y, 0.62], [7.6, y + 0.3, 0.06], [1.3, y + 0.3, 0.06]], olive)
      k.box(4.45, y + 0.02, 0.6, 6.3, 0.09, 0.09, dim(olive, 0.55))
      for (const x of [1.3, 7.6]) k.box(x, y + 0.12, 0.3, 0.05, 0.26, 0.56, '#2f322f')
      // Chalkboard, vent and lamp.
      k.box(2.5, 2.25, 0.026, 0.9, 1.5, 0.04, '#1c1e20')
      sheet(k, 2.1, 2.9, 1.56, 2.94, 0.0485, '#26292b')
      k.box(1.12, 2.95, 0.03, 0.3, 0.32, 0.06, teal)
      k.box(2.03, 4.2, 0.1, 0.16, 0.1, 0.2, white)
      // Bare plinth at the foot.
      k.box(w / 2, 0.22, 0.012, w, 0.22, 0.03, '#8b7f74')
    }
  )
}

function backs(k: Kit, s: Site) {
  const [A, B, C, D, , Q] = s.ring
  // Low back wall, then three sides of the wing.
  const one = [opening(1.5, 0.95, 3.7, 5.0), opening(4.4, 0.95, 3.7, 5.0), opening(3.2, 1.6, 1.2, 2.3)]
  wall(k, s, Q, A, { tops: low, bands: rear, ops: one }, () => {
    for (const o of one) {
      sash(k, o, { frame: white })
      sill(k, o, '#b7ad9a')
    }
  })
  const from: Vec2 = [A[0], -7.6]
  const n = -7.6 - A[1]
  const side = [opening(n + 1.1, 0.9, 3.8, 5.2), opening(n + 2.9, 0.95, s.grade(A[0] + 0.4, A[1] - 3) + 0.08, 2.2)]
  wall(k, s, from, B, { tops: 6.4, bands: rear, ops: side }, () => {
    sash(k, side[0], { frame: white })
    sill(k, side[0], '#b7ad9a')
    door(k, side[1], { paint: '#4c5450', kind: 'plain' })
    pipe(k, n + 0.3, s.foot(A, B) + 0.1, 6.2)
  })
  const end = [opening(1.7, 0.95, 3.8, 5.2), opening(4.3, 0.95, 3.8, 5.2), opening(4.3, 1.0, 1.1, 2.3)]
  wall(k, s, B, C, { tops: 6.4, bands: rear, ops: end }, () => {
    for (const o of end) {
      sash(k, o, { frame: white })
      sill(k, o, '#b7ad9a')
    }
  })
  // It runs behind the flank of No. 9 and closes the view over the low room there.
  strip(k, s, C, D, [0, Math.hypot(C[0], C[1]) - 0.3], { tops: 6.4, bands: rear })
}

function roof(k: Kit, s: Site) {
  const [A, B, C, D, P, Q] = s.ring,
    W = P[0],
    rise = (top - eaves) / -mid,
    fall = (top - low) / (mid - Q[1])
  slope(k, s, [[0, eaves - over * rise, over], [W, eaves - over * rise, over], [W, top, mid], [0, top, mid]], slates, eaves)
  const e = Q[1] - 0.18
  slope(k, s, [[0, top, mid], [W, top, mid], [Q[0], low - 0.18 * fall, e], [D[0] - 0.6, low - 0.18 * fall, e]], slates, low)
  eavesBoard(k, [0, 0], [W, 0], eaves, { trim: black, gutter: black, out: over, drop: over * rise })
  eavesBoard(k, Q, A, low, { trim: black, gutter: black, out: 0.18, drop: 0.18 * fall })
  ridge(k, [0, top, mid], [W - 0.2, top, mid], '#4c4d50')
  // Wing with a hipped end, its ridge level with the main one.
  const x = (C[0] + A[0]) / 2,
    hip = -11.9,
    g = 0.18,
    t = (top - 6.4) / (A[0] - x),
    lip = 6.4 - g * t
  const J: Point = [x, top, mid],
    H: Point = [x, top, hip]
  slope(k, s, [J, H, [B[0] + g, lip, B[1] - g], [A[0] + g, lip, mid]], slates, 6.4)
  slope(k, s, [J, [C[0] - g, lip, mid], [C[0] - g, lip, C[1] - g], H], slates, 6.4)
  slope(k, s, [H, [C[0] - g, lip, C[1] - g], [B[0] + g, lip, B[1] - g]], slates, 6.4)
  ridge(k, J, H, '#4c4d50')
  eavesBoard(k, [A[0], -7.6], B, 6.4, { trim: black, gutter: black, out: g, drop: g * t, ends: [0, g] })
  eavesBoard(k, B, C, 6.4, { trim: black, gutter: black, out: g, drop: g * t, ends: [g, g] })
  eavesBoard(k, C, [D[0], -10.2], 6.4, { trim: black, gutter: black, out: g, drop: g * t, ends: [g, 0] })
  // Stump of the chimney that stood on the ridge.
  k.box(W - 0.75, top + 0.12, mid, 0.62, 0.42, 0.5, 'stock:#8d877b')
}

const model: BuildingDetail = {
  id: 'w134383282',
  name: 'Soleá',
  aliases: ['5-7 Norfolk Street', 'Former CB2 café', 'Former Thrive'],
  view: [1141.6, -124.2, 1149.6, -114.6, 3.4],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      street(k, s)
      west(k, s)
      backs(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
