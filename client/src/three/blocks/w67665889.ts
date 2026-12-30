import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pubCorner, pubGate, pubId, pubWall, pubWing } from '../regional/ainsworthModelsPlan'
import { ledge, roofs } from '../regional/ainsworthParts'
import {
  basket,
  board,
  eavesBoard,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, face, flat, sheet, type Point } from '../regional/homeFinish'
import { boards, boundary, brickWall } from '../regional/sturtonCorners'
import { boxAlong, floodlight, lid } from '../regional/sturtonParts'
import { pave } from '../regional/placeParts'
import { bistro } from './displayJoinery'
import { pendant, pumps, taproom } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// The Geldart, 1 Ainsworth Street: a pub of painted brick in cream over blush, with a dark
// band between the floors, a door across the corner under a tall board, and sunflowers
// painted round the window. The bright front in the photographs is the one to Sleaford Street.
// Seen on: https://camra.org.uk/pubs/geldart-cambridge-131489 (July 2023, May 2022) and
// https://capturingcambridge.org/sturton-town/ainsworth-street/the-geldart-1-ainsworth-street/
// (online since August 2020). Openings and boards are scaled from these. The roof follows
// the 2019 survey. The yard, its wall and both walls behind are estimates.
const cream = coat('painted:#ece5d4'),
  blush = coat('painted:#e6d9cb'),
  dark = coat('painted:#31353c'),
  grey = coat('painted:#b6ac9c'),
  render = coat('board:#ece0d2'),
  slates = coat('slate:#5b5d62'),
  yellow = coat('gault:#8d7c5c')
const white = '#eeede8',
  black = '#1d1f23',
  navy = '#222c37',
  chalk = '#e6e5df',
  iron = '#1b1c1f'
const eaves = 6.45,
  top = 9.35,
  over = 0.34,
  /** Head of the piers beside the door, and the ledge under the board. */
  head = 3.27,
  shelf = 4
const east: Bands = [
    [0.58, dark],
    [4.03, blush],
    [4.33, dark],
    [99, cream],
  ],
  north: Bands = [
    [0.58, dark],
    [4.03, blush],
    [4.33, grey],
    [99, cream],
  ],
  plain: Bands = [
    [0.4, dark],
    [99, blush],
  ]
const sans = '"Gill Sans", "Gill Sans MT", "Trebuchet MS", Verdana, sans-serif'

const plate = 'plateGlass:#adc1c3'
const lower = (x: number, w = 1.24) => opening(x, w, 1.4, 3.25, 0.2),
  upper = (x: number, w = 1.02) => opening(x, w, 4.72, 6.24, 0.2)
/** Two sashes of two panes with net curtains behind them. */
function window(k: Kit, o: Opening, stone: string, nets = true) {
  const publicRoom = nets && o.low < 3
  sash(k, o, { frame: white, lights: 2, glass: publicRoom ? plate : 'glass:#46505a' })
  ledge(k, o, stone, 0.09, 0.12, 0.1)
  if (!nets) return
  const l = o.x - o.w / 2 + 0.06,
    half = (o.w - 0.12) / 2,
    mid = (o.low + o.top) / 2
  // Gather the ground-floor nets against the sides, inside the glass.
  const drop = publicRoom ? 0.32 : 0.72
  const inset = publicRoom ? 0.06 : 0
  for (const [a, b] of [
    [l, l + half * drop],
    [l + half * (publicRoom ? 1.68 : 1.3), l + 2 * half],
  ]) {
    sheet(k, a, b, o.low + 0.06, mid - 0.03, 0.0095 - o.deep - inset, '#b9bab6')
    sheet(k, a, b, mid + 0.03, o.top - 0.06, 0.0315 - o.deep - inset, '#c4c5c1')
    for (let i = 1; i < 4; i++) {
      const x = a + (i * (b - a)) / 4
      sheet(k, x - 0.012, x + 0.012, o.low + 0.06, mid - 0.03, 0.0125 - o.deep - inset, '#a5a7a5')
    }
  }
}

/** Dark board with a thin line round it and white words. */
function listing(k: Kit, x: number, y: number, w: number, h: number, words: string[], size: number) {
  k.box(x, y, 0.03, w, h, 0.06, '#15191e')
  board(k, x, y, 0.066, w - 0.05, h - 0.05, (c, W, H) => {
    c.fillStyle = navy
    c.fillRect(0, 0, W, H)
    c.strokeStyle = c.fillStyle = chalk
    c.lineWidth = W * 0.009
    c.strokeRect(W * 0.035, W * 0.035, W * 0.93, H - W * 0.07)
    const step = H / (words.length + 0.4)
    words.forEach((t, i) => {
      const at = (i + 0.7) * step
      if (t === '.') {
        c.beginPath()
        c.arc(W / 2, at, W * 0.014, 0, 7)
        return c.fill()
      }
      c.font = `400 ${W * size}px ${sans}`
      c.fillText(t, W / 2, at, W * 0.86)
    })
  })
}
/** Thick letters on the wall. The side of each letter shows dark. */
function name(k: Kit, x: number, tint: string) {
  board(
    k,
    x,
    3.69,
    0.045,
    3.75,
    0.68,
    (c, W, H) => {
      c.font = `700 ${H * 0.86}px ${sans}`
      for (let i = 9; i >= 0; i--) {
        c.fillStyle = i ? '#20252c' : tint
        c.fillText('THE GELDART', W / 2 + i * H * 0.007, H * 0.54 + i * H * 0.007, W * 0.98)
      }
    },
    { clear: true }
  )
}
/** Sunflowers in black outline and in white, on stems from the plinth. */
function sunflowers(k: Kit) {
  const [l, r, low, high] = [4.02, 6.98, 0.62, 2.95]
  board(
    k,
    (l + r) / 2,
    (low + high) / 2,
    0.012,
    r - l,
    high - low,
    (c, W, H) => {
      const m = W / (r - l)
      const at = (x: number, y: number): Vec2 => [(x - l) * m, H - (y - low) * m]
      const ink = '#34332f'
      const flower = (x: number, y: number, size: number, open: boolean) => {
        const [u, v] = at(x, y)
        // Stem and two leaves.
        c.strokeStyle = c.fillStyle = ink
        c.lineWidth = 0.014 * m
        const [p, q] = at(x + 0.07 * Math.sin(x * 9), low)
        c.beginPath()
        c.moveTo(p, q)
        c.quadraticCurveTo(p + 0.12 * m * Math.cos(y * 7), (q + v) / 2, u, v)
        c.stroke()
        for (const side of [-1, 1]) {
          const s = 0.35 + 0.16 * side,
            [a, b] = [p + (u - p) * s + side * 0.05 * m, q + (v - q) * s]
          c.beginPath()
          c.ellipse(a, b, 0.075 * m, 0.028 * m, side * -0.7, 0, 7)
          c.fill()
        }
        const n = 14
        c.fillStyle = ink
        for (let i = 0; i < n; i++) {
          const t = (i * 2 * Math.PI) / n
          c.beginPath()
          c.ellipse(
            u + size * 0.8 * m * Math.cos(t),
            v + size * 0.8 * m * Math.sin(t),
            size * 0.34 * m,
            size * 0.17 * m,
            t,
            0,
            7
          )
          c.fill()
        }
        c.beginPath()
        c.arc(u, v, size * 0.72 * m, 0, 7)
        c.fill()
        if (!open) return
        c.fillStyle = '#ece7da'
        c.beginPath()
        c.arc(u, v, size * 0.52 * m, 0, 7)
        c.fill()
        c.fillStyle = '#8f897b'
        for (let i = 0; i < 12; i++) {
          c.beginPath()
          c.arc(
            u + size * 0.3 * m * Math.cos(i * 2.4) * (i / 12 + 0.3),
            v + size * 0.3 * m * Math.sin(i * 2.4) * (i / 12 + 0.3),
            0.008 * m,
            0,
            7
          )
          c.fill()
        }
      }
      for (const [x, y, size, open] of [
        [4.16, 1.28, 0.1, 1],
        [4.18, 1.78, 0.12, 1],
        [4.35, 2.2, 0.09, 0],
        [4.42, 1.18, 0.11, 1],
        [4.56, 2.62, 0.12, 1],
        [4.62, 1.86, 0.08, 0],
        [4.7, 2.28, 0.1, 1],
        [4.74, 1.5, 0.12, 0],
        [4.86, 2.8, 0.08, 0],
        [4.9, 2.42, 0.11, 0],
        [4.98, 1.72, 0.1, 1],
        [5.06, 1.2, 0.1, 0],
        [5.12, 2.1, 0.11, 0],
        [5.3, 0.92, 0.13, 1],
        [5.62, 0.94, 0.12, 1],
        [5.92, 0.82, 0.1, 0],
        [6.12, 1.12, 0.13, 1],
        [6.4, 1.02, 0.11, 0],
        [6.75, 1.36, 0.1, 0],
        [6.76, 2.1, 0.12, 1],
        [6.86, 0.92, 0.12, 1],
      ])
        flower(x, y, size, open > 0)
    },
    { clear: true, scale: 330 }
  )
}
/** Sign on an iron bracket. Its picture is a drawing of the pub. */
function hanging(k: Kit, x: number) {
  const [y, w, h] = [5.12, 0.9, 1.24]
  const z = 0.24 + w / 2
  k.box(x, y, z, 0.05, h, w, '#17191d')
  for (const [d, t] of [
    [0.76, 0.1],
    [0.88, 0],
  ])
    k.box(x, y + d, z - t, 0.045, 0.045, w + 0.1 - t, iron)
  k.box(x, y + 0.72, 0.05, 0.07, 0.5, 0.1, iron)
  for (const d of [-0.3, 0.3]) k.box(x, y + 0.7, z + d, 0.02, 0.16, 0.02, iron)
  board(
    k,
    x,
    y,
    z,
    w - 0.06,
    h - 0.06,
    (c, W, H) => {
      c.fillStyle = navy
      c.fillRect(0, 0, W, H)
      c.strokeStyle = '#aeb0ae'
      c.lineWidth = W * 0.012
      c.strokeRect(W * 0.04, W * 0.04, W * 0.92, H - W * 0.08)
      c.fillStyle = '#c9c8c4'
      c.fillRect(W * 0.12, H * 0.1, W * 0.76, H * 0.6)
      // The pub from the corner: two fronts, the roof, the stack and a dark street.
      const line = (...points: number[][]) => {
        c.beginPath()
        points.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](W * a, H * b))
        c.stroke()
      }
      c.strokeStyle = c.fillStyle = '#55565a'
      c.lineWidth = W * 0.008
      line([0.2, 0.34], [0.2, 0.55], [0.56, 0.6], [0.82, 0.55], [0.82, 0.36], [0.56, 0.3], [0.2, 0.34])
      line([0.56, 0.3], [0.56, 0.6])
      line([0.18, 0.34], [0.36, 0.24], [0.6, 0.23], [0.84, 0.36])
      c.fillRect(W * 0.37, H * 0.16, W * 0.06, H * 0.08)
      for (const [a, b] of [
        [0.27, 0.36],
        [0.43, 0.345],
        [0.27, 0.46],
        [0.43, 0.465],
        [0.66, 0.36],
        [0.75, 0.375],
        [0.66, 0.47],
      ])
        c.fillRect(W * a, H * b, W * 0.055, H * 0.055)
      c.fillRect(W * 0.12, H * 0.62, W * 0.76, H * 0.08)
      c.fillStyle = '#c9cbc9'
      c.font = `400 ${H * 0.085}px ${sans}`
      c.fillText('THE GELDART', W / 2, H * 0.835, W * 0.82)
    },
    { yaw: Math.PI / 2, sides: 2, scale: 420 }
  )
}
/** Green blind let down over the pavement. */
function blind(k: Kit, l: number, r: number) {
  const [high, low, out] = [3.5, 2.72, 1.3]
  const green = 'matte:#2a5547'
  const at = (x: number, y: number, z: number): Point => [x, y, z]
  k.tri(at(l, low, out), at(r, low, out), at(r, high, 0.05), green)
  k.tri(at(l, low, out), at(r, high, 0.05), at(l, high, 0.05), green)
  k.tri(at(r, low - 0.02, out), at(l, low - 0.02, out), at(l, high - 0.02, 0.05), 'matte:#1c3b32')
  k.tri(at(r, low - 0.02, out), at(l, high - 0.02, 0.05), at(r, high - 0.02, 0.05), 'matte:#1c3b32')
  k.box((l + r) / 2, low - 0.08, out + 0.005, r - l, 0.2, 0.02, '#284f43')
  k.box((l + r) / 2, low + 0.02, out - 0.01, r - l, 0.05, 0.06, '#d8d9d3')
  k.box((l + r) / 2, high + 0.02, 0.07, r - l, 0.14, 0.14, '#c9cac4')
  for (const x of [l + 0.15, r - 0.15]) k.rod(x, 2.6, 0.03, x, low, out - 0.05, 0.016, '#c9cac4', 5)
}

function eastFront(k: Kit, s: Site, door: Vec2, sign: Vec2) {
  const ground = [lower(1.65), lower(5.98)],
    first = [upper(2), upper(6.05)]
  wall(k, s, [0, 0], door, { tops: shelf, bands: east, ops: ground }, (w) => {
    for (const o of ground) window(k, o, '#33363b')
    listing(k, 3.42, 1.92, 0.88, 1.6, ['CASK ALES', '.', 'INNOVATIVE', 'FOOD', '.', 'BEER', 'GARDEN', '.', 'LIVE MUSIC'], 0.115) // prettier-ignore
    name(k, 4.86, '#3b4552')
    if (k.scope === 'district') sunflowers(k)
    k.box(4.86, 2.06, 0.012, 0.2, 0.14, 0.02, '#b98a32')
    hanging(k, 3.7)
    for (const x of [0.07, w - 0.14]) {
      pipe(k, x, s.foot([0, 0], door) + 0.1, eaves - 0.42, 0.1, iron, 0.05)
      k.rod(x, eaves - 0.42, 0.1, x + 0.02, eaves - 0.2, over + 0.03, 0.05, iron, 7)
      for (const y of [0.7, 2.6, 4.6]) k.box(x, y, 0.07, 0.15, 0.05, 0.12, iron)
    }
    for (const [x, out] of [
      [0.42, 0.42],
      [2.78, 0.42],
      [5.2, 0.46],
    ])
      basket(k, x, 2.42, out, ['#c2293b', '#d6405a', '#a81f3f', '#e0708a', '#c7b85a'])
    for (const x of [2, 4.7]) floodlight(k, x, eaves - 0.16, 0.02)
    // Cable for the lamps under the name.
    k.box(w / 2, 3.31, 0.012, w - 0.3, 0.016, 0.016, '#cfc3b4')
  })
  wall(k, s, [0, 0], sign, { base: shelf, tops: eaves, bands: east, ops: first }, () => {
    for (const o of first) window(k, o, '#3a3c40')
  })
}
function northFront(k: Kit, s: Site, door: Vec2, sign: Vec2, end: Vec2) {
  const ground = [lower(3.6), lower(12.05, 1.1)],
    back = s.grade(...door) + 0.1,
    entry = opening(8.45, 1.02, back, 2.62, 0.16),
    first = [3.75, 8.3, 11.65].map((x) => upper(x))
  wall(k, s, door, end, { tops: shelf, bands: north, ops: [...ground, entry], phase: 8 }, (w) => {
    for (const o of ground) window(k, o, '#33363b')
    listing(k, 1.62, 1.92, 0.88, 1.6, ['CASK ALES', '.', 'INNOVATIVE', 'FOOD', '.', 'BEER', 'GARDEN', '.', 'LIVE MUSIC'], 0.115) // prettier-ignore
    name(k, 2.35, '#77828d')
    notices(k, 5.95)
    // The menu, and the letter box beside the door.
    k.box(7.28, 1.95, 0.03, 0.5, 0.72, 0.06, white)
    sheet(k, 7.08, 7.48, 1.64, 2.26, 0.063, '#c8c6ba')
    for (let i = 0; i < 9; i++) sheet(k, 7.12, 7.4 - (i % 3) * 0.05, 1.7 + i * 0.058, 1.722 + i * 0.058, 0.066, '#6f6d66') // prettier-ignore
    k.box(7.42, 1.34, 0.06, 0.24, 0.3, 0.12, black)
    door2(k, entry)
    k.box(entry.x, back - 0.06, 0.06, 1.3, 0.12, 0.3, '#8e4238')
    const x = 9.7
    pipe(k, x, 0.12, eaves - 0.42, 0.1, iron, 0.05)
    k.rod(x, eaves - 0.42, 0.1, x + 0.02, eaves - 0.2, over + 0.03, 0.05, iron, 7)
    for (const y of [0.7, 2.6, 4.6]) k.box(x, y, 0.07, 0.15, 0.05, 0.12, iron)
    for (const u of [2.65, 6.7, 10.5])
      basket(k, u, 2.42, 0.44, ['#c2293b', '#e2958a', '#a81f3f', '#e9b9a8', '#c7b85a'])
    for (const u of [2.7, 5.9, 9, 12.3]) floodlight(k, u, eaves - 0.16, 0.02)
    k.box(w / 2, 3.31, 0.012, w - 0.4, 0.016, 0.016, '#cfc3b4')
    blind(k, 10.75, w - 0.05)
    shed(k, w)
  })
  wall(k, s, sign, end, { base: shelf, tops: eaves, bands: north, ops: first, phase: 8 }, () => {
    for (const o of first) window(k, o, '#c4beb2')
  })
}
/** Glazed black door in a white frame. */
function door2(k: Kit, o: Opening) {
  const { x, w, low, top: h, deep } = o,
    z = -deep
  for (const e of [-1, 1]) k.box(x + e * (w / 2 - 0.045), (low + h) / 2, z + 0.06, 0.09, h - low, 0.12, white)
  k.box(x, h - 0.04, z + 0.06, w - 0.18, 0.08, 0.12, white)
  k.box(x, low + 0.475, z + 0.03, w - 0.18, 0.95, 0.05, black)
  k.box(x, h - 0.16, z + 0.03, w - 0.18, 0.16, 0.05, black)
  const side = (w - 0.76) / 2
  for (const e of [-1, 1])
    k.box(x + e * (0.29 + side / 2), (low + h + 0.71) / 2, z + 0.03, side, h - 1.19 - low, 0.05, black)
  sheet(k, x - 0.29, x + 0.29, low + 0.95, h - 0.24, z + 0.03, plate)
  sheet(k, x - 0.29, x + 0.29, low + 0.16, low + 0.76, z + 0.058, '#2b2d32')
  k.box(x + 0.35, low + 1.05, z + 0.08, 0.035, 0.24, 0.05, '#b9a56a')
}
/** Notice board behind glass with posters. */
function notices(k: Kit, x: number) {
  k.box(x, 1.92, 0.035, 0.94, 1.6, 0.07, '#16191d')
  board(k, x, 1.92, 0.074, 0.8, 1.44, (c, W, H) => {
    c.fillStyle = '#c3ccd0'
    c.fillRect(0, 0, W, H)
    const tints = ['#e7e3d2', '#5f8fb8', '#e9e6df', '#c9a24a', '#e4dfd4', '#8aa3a0']
    for (let i = 0; i < 8; i++) {
      const [u, v] = [W * (0.07 + (i % 2) * 0.46), H * (0.04 + (i >> 1) * 0.24)]
      c.fillStyle = tints[i % tints.length]
      c.fillRect(u, v, W * 0.4, H * 0.205)
      c.fillStyle = '#4c4f53'
      for (let j = 0; j < 5; j++) c.fillRect(u + W * 0.04, v + H * (0.03 + j * 0.032), W * (0.18 + ((i + j) % 3) * 0.06), H * 0.009) // prettier-ignore
    }
  })
}
/** Front of the low link to the cottage next door: weathered boards under a gutter, two windows and a pipe. */
function shed(k: Kit, from: number) {
  if (k.scope === 'building') return
  k.at(from, 0, -0.62, 0, () => {
    const [l, r] = [0.12, 5.05]
    for (let i = 0; i < 4; i++)
      k.box((l + r) / 2, 2.3 + i * 0.135, 0.02 + (i % 2) * 0.006, r - l, 0.128, 0.05, ['#a29c8f', '#8e897f', '#aaa498', '#97917f'][i]) // prettier-ignore
    k.box((l + r) / 2, 2.84, 0.09, r - l, 0.09, 0.14, iron)
    k.cyl(4.1, 1.42, 0.05, 0.04, 0.04, 2.7, iron, 7)
    for (const x of [1.25, 2.95]) {
      k.box(x, 1.7, 0.012, 1.02, 1.14, 0.05, white)
      for (const e of [-0.24, 0.24]) sheet(k, x + e - 0.2, x + e + 0.2, 1.2, 2.2, 0.0385, 'glass:#444e57')
      k.box(x, 1.09, 0.05, 1.16, 0.08, 0.12, '#33363b')
    }
  })
}

/** The cut corner: the door between two piers, the round swelling over it, and the tall board. */
function corner(k: Kit, s: Site, [a, b]: [Vec2, Vec2], [c, d]: [Vec2, Vec2]) {
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1])
  const step = s.grade(a[0] + 0.7, a[1] + 0.1) + 0.2
  const o = opening(wide / 2, 1.28, step + 0.04, head - 0.04, 0.24)
  wall(k, s, a, b, { tops: head, bands: east, ops: [o] }, () => {
    const { x, w, low } = o,
      z = -o.deep
    const bars = [low + 2.12, 2.72]
    for (const e of [-1, 1])
      k.box(x + e * (w / 2 - 0.035), (low + o.top) / 2, z + 0.06, 0.07, o.top - low, 0.12, white)
    k.box(x, o.top - 0.03, z + 0.06, w - 0.14, 0.06, 0.12, white)
    k.box(x, bars[0] + 0.05, z + 0.08, w - 0.14, 0.1, 0.16, white)
    k.box(x, bars[1] + 0.045, z + 0.075, w - 0.14, 0.09, 0.15, white)
    for (const [u, v] of [
      [bars[0] + 0.1, bars[1]],
      [bars[1] + 0.09, o.top - 0.06],
    ]) {
      sheet(k, x - w / 2 + 0.06, x + w / 2 - 0.06, u, v, z + 0.02, plate)
      for (const e of [-1, 1]) sheet(k, x + e * 0.44 - 0.12, x + e * 0.44 + 0.12, u, v, z + 0.026, '#a9aba7')
    }
    // Two leaves, glazed above and panelled below.
    for (const e of [-1, 1]) {
      const m = x + e * 0.285
      k.box(m, low + 0.475, z + 0.03, 0.57, 0.95, 0.05, black)
      k.box(m, bars[0] - 0.06, z + 0.03, 0.57, 0.12, 0.05, black)
      for (const side of [-1, 1])
        k.box(m + side * 0.2375, low + 1.475, z + 0.03, 0.095, 1.05, 0.05, black)
      sheet(k, m - 0.19, m + 0.19, low + 0.95, bars[0] - 0.12, z + 0.03, plate)
      k.box(m, low + 1.42, z + 0.062, 0.38, 0.035, 0.012, black)
      sheet(k, m - 0.19, m + 0.19, low + 0.14, low + 0.8, z + 0.0575, '#2c2e33')
      sheet(k, m - 0.165, m + 0.165, low + 0.165, low + 0.775, z + 0.0605, black)
    }
    k.box(x, (low + bars[0]) / 2, z + 0.06, 0.03, bars[0] - low, 0.02, '#101113')
    k.box(x + 0.06, low + 1.02, z + 0.09, 0.03, 0.26, 0.05, '#b59b58')
    // Red step with cut corners.
    const red = '#8e3f35'
    k.box(x, step / 2 - 0.1, 0.12, 2.05, step + 0.2, 0.56, red)
    k.box(x, step / 2 - 0.1, 0.4, 1.5, step + 0.2, 0.3, red)
    k.box(x, step + 0.02, z / 2, w, 0.05, 0.22, '#5f5a53')
  })
  // The swelling runs out from the piers to the ledge.
  const n = 6
  const along = (p: Vec2, q: Vec2, t: number): Point => {
    const v = Math.sin((t * Math.PI) / 2)
    return [
      p[0] + v * (q[0] - p[0]),
      head + (shelf - head) * (1 - Math.cos((t * Math.PI) / 2)),
      p[1] + v * (q[1] - p[1]),
    ]
  }
  const soft = { ...render, gain: render.gain * 0.94 }
  for (let i = 0; i < n; i++) {
    const [p, q] = [i / n, (i + 1) / n]
    const [l, r, R, L] = [along(a, c, p), along(b, d, p), along(b, d, q), along(a, c, q)]
    const shade = [0.8 + 0.2 * p, 0.8 + 0.2 * p, 0.8 + 0.2 * q, 0.8 + 0.2 * q]
    face(k, [l, r, R, L], soft, [[0, l[1]], [wide, l[1]], [wide, L[1]], [0, L[1]]], shade) // prettier-ignore
    // The two street fronts reach out over it.
    face(k, [[a[0], l[1], a[1]], l, L, [a[0], L[1], a[1]]], blush, [[a[0], l[1]], [l[0], l[1]], [L[0], L[1]], [a[0], L[1]]]) // prettier-ignore
    const out = (v: Point) => Math.hypot(v[0] - b[0], v[2] - b[1])
    face(k, [r, [b[0], r[1], b[1]], [b[0], R[1], b[1]], R], blush, [[8 - out(r), r[1]], [8, r[1]], [8, R[1]], [8 - out(R), R[1]]]) // prettier-ignore
  }
  wall(k, s, c, d, { base: shelf, tops: eaves, bands: [[99, cream]] }, (w) => {
    k.box(w / 2, shelf + 0.02, 0.05, w + 0.04, 0.09, 0.13, '#d9d4c8')
    listing(
      k,
      w / 2,
      5.22,
      Math.min(1, w - 0.12),
      2.26,
      [
        'CASK ALES',
        '.',
        'INNOVATIVE',
        'FOOD',
        '.',
        'BEER',
        'GARDEN',
        '.',
        'LIVE MUSIC',
        '.',
        'VENUE',
        'FACILITIES',
      ],
      0.118
    )
    floodlight(k, w / 2, eaves - 0.04, 0.03)
  })
}

/** Low wing with a flat roof beside the pub, and the yard behind it. */
function yard(k: Kit, s: Site) {
  const [l, r, inner, outer] = pubWing,
    high = 3
  const light = opening(1.42, 0.72, 1.3, 2.62, 0.16)
  wall(k, s, l, r, { tops: high, bands: [[99, blush]], ops: [light] }, () => window(k, light, '#33363b', false))
  wall(k, s, inner, outer, { tops: high, bands: [[99, blush]] })
  wall(k, s, outer, l, { tops: high, bands: [[99, blush]] })
  lid(k, pubWing, high - 0.02, flat('#5c5d5f'))
  for (const [p, q] of [
    [l, r],
    [inner, outer],
    [outer, l],
  ])
    boxAlong(k, p, q, high, 0.09, 0.2, -0.06, '#35373b', 0.03)
  if (k.scope === 'building') return
  boundary(k, s, pubGate, boards('#25302c', 0.16))
  boundary(k, s, pubWall, brickWall('gault:#a08f6d', '#8d8778', { cap: 0.07, over: 0.03 }))
}

function behind(k: Kit, s: Site, end: Vec2, far: Vec2) {
  const landing = opening(4.6, 0.95, 3.9, 5.35, 0.12),
    room = opening(8.8, 0.95, 4.1, 5.5, 0.12),
    bar = opening(2.6, 1.3, 1.1, 2.3, 0.12)
  const way = opening(5.2, 1.2, s.grade(-3, -7.6) + 0.04, 2.3, 0.14)
  wall(k, s, far, [0, 0], { tops: eaves, bands: plain, ops: [landing, room, bar, way], phase: 20 }, () => {
    for (const o of [landing, room]) window(k, o, '#c4beb2', false)
    lights(k, bar, { frame: white, parts: 2, glass: plate })
    ledge(k, bar, '#c4beb2')
    door2(k, way)
  })
  wall(k, s, end, far, { tops: eaves, bands: plain, phase: 40 })
}

// Keep the room open around the corner. The glass piano by the entrance
// and the division between drinkers and diners follow the CAMRA description.
// The concert posters, positions of tables and length of the bar are estimates.
function saloon(k: Kit, door: Vec2[], end: Vec2, far: Vec2) {
  const ceiling = 3.28
  taproom(k, [[0, 0], ...door, end, far], [end, far], ceiling, '#b98058', '#745644')
  k.at(2.98, 0, -5.1, 0.55, () => pumps(k, 3.68, '#603d30', 5))
  for (const [x, z, yaw] of [
    [1.44, -1.54, 0.24],
    [5.6, -3.72, 1.21],
    [2.52, -9.34, -0.82],
    [1.15, -10.66, 0.2],
    [-1.13, -8.34, 0.21],
  ]) {
    k.at(x, 0, z, yaw, () => bistro(k, '#80563d', '#694031'))
    pendant(k, x, z, ceiling, '#a76b35', 1.17)
  }
  // Upright piano with a clear case and visible brass strings.
  k.at(4.13, 0, -1.87, 0.23, () => {
    k.box(0, 0.68, -0.12, 1.49, 1.36, 0.36, 'plateGlass:#a6bcb6')
    for (const e of [-1, 1]) k.box(e * 0.73, 0.68, -0.13, 0.06, 1.36, 0.39, black)
    k.box(0, 1.37, -0.13, 1.57, 0.044, 0.43, black)
    for (let j = -9; j <= 9; j++)
      k.rod(j * 0.068, 0.17, -0.116, j * 0.065 + 0.05, 1.26, -0.116, 0.009, '#cc9c57', 5)
    k.box(0, 0.74, 0.189, 1.5, 0.12, 0.32, black)
    k.box(0, 0.821, 0.19, 1.38, 0.044, 0.282, white)
    for (let i = 0; i < 23; i++) k.box((i - 11) * 0.06, 0.86, 0.16, 0.027, 0.034, 0.19, black)
  })
  onEdge(k, far, end, (w) => {
    for (const [i, hue] of ['#884b3c', '#375356', '#73534c'].entries()) {
      const x = (w * (i + 1)) / 4
      k.box(x, 1.85, 0.14, 1.29, 1.17, 0.06, black)
      k.box(x, 1.85, 0.18, 1.17, 1.05, 0.03, hue)
      k.cyl(x, 1.85, 0.21, 0.38, 0.38, 0.034, black, 14, Math.PI / 2)
      k.cyl(x, 1.85, 0.24, 0.126, 0.126, 0.034, '#dbb068', 8, Math.PI / 2)
    }
  })
}

function roof(k: Kit, s: Site, plan: Vec2[]) {
  // Eaves run round the plan, `over` outside the walls.
  const lip = plan.map((p, i): Point => {
    const [a, b] = [plan[(i + plan.length - 1) % plan.length], plan[(i + 1) % plan.length]]
    const unit = (u: Vec2, v: Vec2): Vec2 => {
      const d = Math.hypot(v[0] - u[0], v[1] - u[1])
      return [(v[0] - u[0]) / d, (v[1] - u[1]) / d]
    }
    const [u, v] = [unit(a, p), unit(p, b)]
    // Outside lies to the right of the way round from the left end of the front.
    const [m, n]: Vec2[] = [
      [-u[1], u[0]],
      [-v[1], v[0]],
    ]
    const t = over / (1 + m[0] * n[0] + m[1] * n[1])
    return [p[0] + t * (m[0] + n[0]), eaves - 0.25, p[1] + t * (m[1] + n[1])]
  })
  const [A, B, C, D, E] = lip
  const near: Point = [2.75, top, -3.95],
    far: Point = [0.75, top, -8.7]
  roofs(
    k,
    s,
    [
      [A, B, near],
      [B, C, near],
      [C, D, far, near],
      [D, E, far],
      [E, A, near, far],
    ],
    slates,
    eaves
  )
  const clay = '#55504c'
  ridge(k, near, far, clay, 0.09)
  for (const [p, q] of [
    [A, near],
    [B, near],
    [C, near],
    [D, far],
    [E, far],
  ])
    ridge(k, p, q, clay, 0.075)
  // Horned tiles stand at the feet of the hips over the corner.
  for (const p of [B, C]) {
    k.box(p[0] - 0.12, p[1] + 0.16, p[2] - 0.05, 0.26, 0.2, 0.3, '#37322f', 0, 0.7, 0.5)
    k.box(p[0] - 0.12, p[1] + 0.28, p[2] - 0.05, 0.14, 0.12, 0.18, '#37322f', 0, 0.7, 0.8)
  }
  plan.forEach((p, i) =>
    eavesBoard(k, p, plan[(i + 1) % plan.length], eaves, {
      trim: '#26282c',
      gutter: iron,
      out: over,
      drop: 0.2,
      ends: [i === 1 || i === 2 ? 0.12 : 0.2, i === 0 || i === 1 ? 0.12 : 0.2],
    })
  )
  const [x, z] = [0.95, -3.7]
  stack(k, { x, z, wide: 0.86, long: 0.98, low: 7, top: 10.75, pots: 0, brick: yellow })
  const brick = yellow.tint
  k.box(x, 9.35, z, 0.92, 0.075, 1.04, brick)
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6 - 0.5
    for (const e of [-1, 1]) {
      k.box(x + t * 0.92, 10.4, z + e * 0.52, 0.075, 0.09, 0.06, brick)
      k.box(x + e * 0.46, 10.4, z + t * 1.04, 0.06, 0.09, 0.075, brick)
    }
  }
  for (const [u, v] of [
    [-0.2, -0.24],
    [0.2, -0.24],
    [-0.2, 0.24],
    [0.2, 0.24],
  ]) {
    k.cyl(x + u, 11.05, z + v, 0.13, 0.15, 0.6, '#b39a6c', 9)
    k.cyl(x + u, 11.34, z + v, 0.16, 0.15, 0.09, '#a88f63', 9)
  }
}

const model: BuildingDetail = {
  id: pubId,
  name: 'The Geldart',
  aliases: ['Geldart pub', 'The Geldart public house', '1 Ainsworth Street'],
  view: [1704.6, 24.2, 1695.5, 33.4, 3.4],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      const door = pubCorner.door.map(s.local) as [Vec2, Vec2],
        sign = pubCorner.board.map(s.local) as [Vec2, Vec2]
      const [far, , , , end] = s.ring
      eastFront(k, s, door[0], sign[0])
      corner(k, s, door, sign)
      northFront(k, s, door[1], sign[1], end)
      behind(k, s, end, far)
      k.at(0, 0.16, 0, 0, () => saloon(k, door, end, far))
      roof(k, s, [[0, 0], ...sign, end, far])
      yard(k, s)
    })
    if (k.scope === 'district')
      pave(k, [[1684, 43.5], [1693.9, 41.4], [1693.7, 44], [1691, 54.2], [1682, 53.2], [1683, 47]], 0.012, 'asphalt:#a9a5a1') // prettier-ignore
    return true
  },
}
export default model
