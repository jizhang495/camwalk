import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archedSash,
  coat,
  dim,
  flat,
  mullioned,
  on,
  panel,
  rooflight,
  slope,
  wall,
  white,
  type Coat,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { grounds, onSite, pave, railing } from '../regional/hamiltonParts'
import { metalWall } from '../regional/modernParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 13 Hamilton Road, a house of buff brick with a date stone of 2021: two gables to
// the street over a parking bay, French windows with iron balconies in stone frames
// and a tall round-headed window at the side.
// https://www.geograph.org.uk/photo/8438865 (19 October 2026)
// The height survey shows the older building here, so heights are read from that
// photograph. The side towards the white house and the back are estimates.
const brick = coat('gault:#c0a477'),
  slate = coat('slate:#5f6266')
const stone = '#ddd3bc'
const look: Look = { brick, red: brick, stone }
const eaves = 5.7,
  under = 2.6
/** Corners of the plan: the sides lean towards the west. */
const A: Vec2 = [0, 0],
  B: Vec2 = [6.1, 0],
  C: Vec2 = [4.83, 9.18],
  D: Vec2 = [-1.28, 8.57]
const gables: [number, number][] = [
  [0, eaves],
  [1.75, 7.35],
  [3.5, 5.85],
  [4.8, 6.95],
  [6.1, eaves + 0.05],
]
/** Depth of the parking bay. */
const bay = 2.6

function front(k: Kit) {
  const french = [1.72, 4.78]
  wall(
    k,
    A,
    B,
    gables.map(([x, y]): Vec2 => [x, y]),
    look,
    {
      base: under,
      lights: french.map(
        (x): Light => ({ x, w: 1.12, low: 2.95, top: 5.2, panes: 'open', head: 'none', deep: 0.14 })
      ),
      more: (w) => {
        for (const x of french) {
          k.at(x - 0.56, 0, -0.06, 0, () => mullioned(k, 1.12, 2.95, 5.2, 2, { transom: 0.8, frame: white }))
          // Smooth stone frame with a projecting head.
          for (const s of [-1, 1]) k.box(x + s * 0.67, 4.08, 0.02, 0.2, 2.3, 0.08, stone)
          k.box(x, 5.32, 0.02, 1.54, 0.24, 0.08, stone)
          k.box(x, 5.46, 0.05, 1.66, 0.07, 0.15, stone)
          // Iron balcony with a few pots of geraniums.
          k.at(x - 0.85, 0, 0.3, 0, () => railing(k, 1.7, 2.86, 3.95, { spikes: false, every: 0.11 }))
          for (const s of [-1, 1])
            k.at(x + s * 0.85, 0, s < 0 ? 0 : 0.3, (s * Math.PI) / 2, () =>
              railing(k, 0.3, 2.86, 3.95, { spikes: false, every: 0.12 })
            )
          k.box(x, 2.86, 0.16, 1.74, 0.05, 0.32, '#26282a')
          for (const s of [-0.5, 0.1, 0.5]) k.ball(x + s, 3.02, 0.22, 0.12, 0.1, 0.09, '#a5433d')
        }
        k.box(3.3, 5.05, 0.012, 0.44, 0.26, 0.04, stone)
        k.sign(3.3, 5.05, 0.034, 0.4, 0.22, '2021', '#ddd3bc', '#7d735e', 0, {
          font: 'Georgia, serif',
          height: 0.62,
          weight: 500,
          border: false,
          pixelsPerMetre: 640,
        })
        k.box(w / 2, under + 0.02, -0.02, w, 0.08, 0.1, dim('#c0a477', 0.8))
        for (const x of [0.1, w - 0.1]) downpipe(k, x, eaves - 0.2, under - 0.02, '#2b2d2f', 0.07)
      },
    }
  )
  // Parking bay: soffit, back wall with the front door and a pier on each side.
  k.at(0, 0, 0, 0, () => {
    k.tri([0, under, 0], [-0.39, under, -bay], [5.74, under, -bay], '#d9d2c0')
    k.tri([0, under, 0], [5.74, under, -bay], [6.1, under, 0], '#d9d2c0')
  })
  metalWall(
    k,
    [-0.39, bay],
    [5.74, bay],
    under,
    look,
    [
      { x: 1.5, w: 1.05, low: 0.05, top: 2.2 },
      { x: 4.1, w: 2.1, low: 0.9, top: 2.15, lights: 3 },
    ],
    {
      more: () => {
        panel(k, 0.98, 2.02, 0.05, 2.2, -0.05, flat('#24282b'))
        leaves(k, 1.5, 0.07, 0.94, 2.08, 0, 1, '#2a2f33', [[1.25, 1.85, true]])
      },
    }
  )
  // The wall towards the white house closes the bay on the east.
  for (const [a, b] of [
    [B, [5.74, bay]],
    [
      [5.62, bay],
      [5.98, 0],
    ],
  ] as [Vec2, Vec2][])
    on(k, a, b, (w) => panel(k, 0, w, -0.16, under, 0, brick))
  // The near end of the west wall and the wall beside the white house carry the upper floor.
  for (const [a, b] of [
    [[-0.075, 0.5], A],
    [A, [0.42, 0]],
    [
      [0.42, 0],
      [0.345, 0.5],
    ],
    [[5.62, 0], B],
    [
      [5.55, 0.5],
      [5.62, 0],
    ],
    [
      [0.345, 0.5],
      [-0.075, 0.5],
    ],
  ] as [Vec2, Vec2][])
    on(k, a, b, (w) => panel(k, 0, w, -0.16, under, 0, brick))
}

function sides(k: Kit) {
  const long = Math.hypot(D[0], D[1])
  const x = long - 1.05
  const arched: Light = { x, w: 1, low: 3, top: 5.35, rise: 0.5, panes: 'open', head: 'none', deep: 0.14 }
  // West side over the parking bay, then down to the ground.
  wall(k, D, A, eaves, look, {
    base: under,
    lights: [arched],
    more: () => {
      const hole = { x, w: 1, sill: 3, head: 5.35, rise: 0.5 }
      archedSash(k, hole, -0.12, white, 2, true)
      // Louvred shutters behind the lower panes.
      for (let i = 0; i < 16; i++) k.box(x, 3.12 + i * 0.105, -0.085, 0.84, 0.05, 0.03, '#eef0ec', 0.5)
      // Stone band round the window.
      for (const s of [-1, 1]) k.box(x + s * 0.6, 3.95, 0.02, 0.17, 1.9, 0.07, stone)
      const n = 12
      for (let i = 0; i < n; i++) {
        const t = (Math.PI * (i + 0.5)) / n
        k.box(
          x - 0.6 * Math.cos(t),
          4.85 + 0.6 * Math.sin(t),
          0.02,
          0.18,
          0.17,
          0.07,
          stone,
          0,
          0,
          Math.PI / 2 - t
        )
      }
      k.box(x, 2.94, 0.03, 1.5, 0.11, 0.14, stone)
    },
  })
  const E: Vec2 = [-0.39, bay]
  wall(k, D, E, under + 0.01, look, {
    lights: [{ x: 2.2, w: 0.9, low: 1.1, top: 2.1, panes: 'open', head: 'none' }],
    more: () => k.at(1.75, 0, -0.04, 0, () => mullioned(k, 0.9, 1.1, 2.1, 1, { transom: 0, frame: '#3a3e42' })),
  })
  const F: Vec2 = [5.74, bay]
  wall(k, B, C, eaves + 0.05, look, { base: under })
  wall(k, F, C, under + 0.01, look)
  const w = Math.hypot(C[0] - D[0], C[1] - D[1])
  metalWall(k, C, D, gables.map(([u, y]): Vec2 => [w - (u * w) / 6.1, y]).reverse(), look, [
    { x: 1.6, w: 1.2, low: 3.3, top: 4.8, lights: 2 },
    { x: 4.3, w: 1.5, low: 3.3, top: 4.8, lights: 2 },
    { x: 3, w: 3.6, low: 0.1, top: 2.3, lights: 4 },
  ])
}

function roofs(k: Kit) {
  // Both ridges run back parallel to the sides.
  const back = (t: number): Vec2 => [D[0] + ((C[0] - D[0]) * t) / 6.1, D[1] + ((C[1] - D[1]) * t) / 6.1]
  const out = 0.14
  const line = (u: number, y: number): [Point, Point] => {
    const [a, b] = back(u)
    const l = Math.hypot(a - u, b)
    const [p, q] = [(a - u) / l, b / l]
    return [
      [u - p * out, y, q * out],
      [a + p * out, y, -b - q * out],
    ]
  }
  const paint: Coat = slate
  const lines = gables.map(([u, y], i) =>
    line(u + (i === 0 ? -0.2 : i === 4 ? 0.2 : 0), y + (i === 0 || i === 4 ? -0.17 : 0.03))
  )
  for (let i = 1; i < lines.length; i++)
    slope(k, [lines[i - 1][0], lines[i][0], lines[i][1], lines[i - 1][1]], paint)
  for (const i of [1, 3]) k.rod(...lines[i][0], ...lines[i][1], 0.07, '#4e5154', 6)
  // Gutters along both sides and dark verges on the gables.
  for (const i of [0, 4]) {
    const [p, q] = lines[i]
    k.rod(p[0], p[1] - 0.02, p[2], q[0], q[1] - 0.02, q[2], 0.075, '#26292b', 6)
    k.rod(p[0], p[1] - 0.14, p[2], q[0], q[1] - 0.14, q[2], 0.05, '#2c2f31', 4)
  }
  for (const e of [0, 1])
    for (let i = 1; i < lines.length; i++) {
      const [p, q] = [lines[i - 1][e], lines[i][e]]
      k.rod(p[0], p[1] - 0.05, p[2], q[0], q[1] - 0.05, q[2], 0.05, '#3c3f42', 4)
    }
  k.rod(...lines[2][0], ...lines[2][1], 0.08, '#7f8486', 6)
  const pitch = Math.atan2(7.38 - 5.53, 1.95)
  k.at(0, 0, 0, 0, () => {
    for (const v of [4.4, 5.6]) rooflight(k, 0.75 - v * 0.149, 6.58, v, -Math.PI / 2 + 0.148, pitch, 1.05, 0.75)
  })
}

const model: BuildingDetail = {
  id: 'w310988759',
  name: '13 Hamilton Road',
  view: [764.7, -1149.4, 768.4, -1156.6, 3.8],
  wall: 'stock:#cdb287',
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onSite(k, 'juliet', () => {
      front(k)
      sides(k)
      roofs(k)
      pave(
        k,
        [
          [-0.2, -5.2],
          [6, -5.2],
          [6, bay],
          [-0.4, bay],
        ],
        'pavers:#b8a68c'
      )
    })
    grounds(k, 'juliet', { shrubs: [{ at: [0.55, -0.6], wide: 0.6, high: 1, tint: '#5f7a40' }] })
    return true
  },
}
export default model
