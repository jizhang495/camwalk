import type { Kit } from '../kit'
import { arch, coat, door, endWall, onWall, panel, roof, stack, type Door, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { course } from '../regional/defrevilleParts'
import { black, boarding, clay, dim, elevation, glaze, house, land, pipe, skylight, slab, slate, stand, white, yardWall } from '../regional/parsonageParts' // prettier-ignore
import { deep, glazed, pairs, terrace, wings, yard } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

// 22 to 42 Parsonage Street, five stepped pairs of banded gault brick, and the room which
// CAMAL Architects added to No. 42 at the north end in 2012.
const brick = coat('gault:#a7a593'),
  red = coat('brick:' + clay),
  buff = coat('gault:#c9bd98'),
  stock = coat('gault:#ab986f'),
  look: Look = { brick, red, stone: white, frame: white }
const eaves = 5.5,
  ridge = 7.5,
  at = 3.9
const doors = ['#31485c', '#5c2430', '#3d5647', '#6e2230', '#b5242c', '#2b3a4e', '#7d8b8f', '#74202c', '#dcd9d0', '#46685a'] // prettier-ignore

/** Bricks on end over an opening, red and buff by turns. */
function zebra(k: Kit, x: number, y: number, w: number) {
  const n = 2 * Math.round((w + 0.12) / 0.15) + 1,
    size = (w + 0.12) / n
  for (let i = 0; i < n; i++) {
    const l = x - (w + 0.12) / 2 + i * size
    panel(k, l + 0.004, l + size - 0.004, y, y + 0.23, 0.014, { ...(i % 2 ? buff : red), turn: Math.PI / 2 })
  }
}
/** Two red courses with red and buff headers by turns between them. */
function band(k: Kit, w: number, y: number, gaps: Vec2[]) {
  course(k, w, y, 0.075, red, gaps)
  course(k, w, y + 0.15, 0.075, red, gaps)
  const n = Math.round(w / 0.235)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    if (!gaps.some(([a, b]) => x > a - 0.055 && x < b + 0.055)) panel(k, x - 0.055, x + 0.055, y + 0.075, y + 0.15, 0.012, red) // prettier-ignore
  }
}
function frontWall(k: Kit, i: number, ground: (u: number) => number) {
  const [u0, u1] = [pairs[i], pairs[i + 1]],
    h = (u1 - u0) / 2,
    both = (x: number) => [x * h, 2 * h - x * h]
  const sashes: Sash[] = [
    ...both(0.4).map((x): Sash => ({ x, w: 1.12, low: 0.82, top: 2.5, cols: 2, head: 'none' })),
    ...[...both(0.385), ...both(0.8)].map((x): Sash => ({ x, w: 0.82, low: 3.42, top: 4.98, head: 'none' })),
  ]
  const ways = both(0.845).map((x): Door => ({ x, w: 0.88, foot: ground(u0 + x) + 0.06, top: 2.42, deep: 0.16 }))
  elevation(k, [u0, 0], [u1, 0], eaves, look, {
    base: -1,
    sashes,
    doors: ways,
    more: (w) => {
      const over = (list: { x: number; w: number }[]) => list.map(({ x, w }): Vec2 => [x - w / 2 - 0.06, x + w / 2 + 0.06]) // prettier-ignore
      const [low, high] = [[...sashes.slice(0, 2), ...ways], sashes.slice(2)]
      for (const s of low) zebra(k, s.x, s.top, s.w)
      for (const s of high) zebra(k, s.x, s.top, s.w)
      band(k, w, 2.51, over(low))
      band(k, w, 4.985, over(high))
      course(k, w, 3.3, 0.075, red)
      course(k, w, 0.68, 0.075, red, over(ways))
      // Cream dentils on a dark course below the gutter.
      k.box(w / 2, 5.32, 0.005, w, 0.1, 0.02, '#4b473d')
      const n = Math.round(w / 0.225)
      for (let j = 0; j < n; j++) k.box(((j + 0.5) * w) / n, 5.32, 0.028, 0.11, 0.095, 0.05, '#e2dcc6')
      // Dark bricks at the foot, which stay level while the street climbs.
      for (const [a, b] of [[0, ways[0].x - 0.44], [ways[0].x + 0.44, ways[1].x - 0.44], [ways[1].x + 0.44, w]]) panel(k, a, b, -1, 0.3, 0.012, coat('gault:#77715f')) // prettier-ignore
      ways.forEach((d, j) =>
        door(k, { x: d.x, w: d.w, foot: d.foot, top: 2.06, light: 0.35, paint: doors[2 * i + j], style: j + i === 3 ? 'glazed' : 'four', z: -0.13, frame: white }) // prettier-ignore
      )
      pipe(k, w - 0.12, 5.3, ground(u1) + 0.05)
    },
  })
}

const back = { brick: coat('gault:#a8a28a'), red, stone: white, frame: white }
/** Dark roof rooms, with the height where their walls start. */
type Loft = { u: Vec2; v: Vec2; top: number; base: number }
type Upper = { u: Vec2; to: number; eaves: number; ridge?: number }
const uppers: Upper[] = [
  { u: [2.8, 8.4], to: 11.5, eaves: 4.6, ridge: 5.75 },
  { u: [12, 17.2], to: 10.8, eaves: 4.5, ridge: 5.7 },
  { u: [20.73, 26.6], to: 13.5, eaves: 5, ridge: 6 },
  { u: [31.4, 34.4], to: 11.5, eaves: 5.1 },
  { u: [40.39, 46.85], to: 12.55, eaves: 5.2, ridge: 6.2 },
]
const lofts: (Loft | undefined)[] = [
  undefined,
  undefined,
  { u: [23.3, 27.4], v: [4.2, 10.2], top: 7.75, base: 5 },
  { u: [34.43, 37], v: [4.4, 11.3], top: 7.8, base: 2.6 },
  { u: [41, 45.8], v: [4.2, 11.8], top: 7.6, base: 5 },
]
const loftLook: Look = { brick: coat('zinc:#3a3f44'), red: coat('zinc:#3a3f44'), stone: white, frame: white }

function rear(k: Kit, i: number) {
  const [u0, u1] = [pairs[i], pairs[i + 1]],
    [w0, w1, to] = wings[i],
    { u, to: far, eaves: high, ridge: top } = uppers[i],
    loft = lofts[i]
  // Seen from behind, the high end of the street is on the left.
  const x = (a: number) => u1 - a
  const free = [u0 + 0.45, u1 - 0.5].filter((a) => a < Math.min(u[0], w0) - 0.35 || a > Math.max(u[1], w1) + 0.35)
  elevation(k, [u1, deep], [u0, deep], 5.45, back, {
    base: -1,
    sashes: free.flatMap((a) => [
      { x: x(a), w: 0.62, low: 3.5, top: 4.8, cols: 2, head: 'red' as const },
      { x: x(a), w: 0.62, low: 1, top: 2.2, cols: 2, head: 'red' as const },
    ]),
  })
  house(k, {
    u: [w0, w1],
    v: [deep, to],
    look: back,
    eaves: 2.75,
    base: -1,
    skip: ['front'],
    board: '#8a8c8a',
    panes: {
      back: [{ x: (w1 - w0) / 2, w: 2.1, low: 0.15, top: 2.2, lights: [1, 1, 1], frame: i % 2 ? '#3a3e42' : white }],
      left: [{ x: 1.6, w: 1.1, low: 0.95, top: 2.1, lights: [1, 1] }],
    },
  })
  house(k, {
    u,
    v: [deep, far],
    look: back,
    eaves: high,
    ridge: top,
    along: 'v',
    ends: ['plain', 'gable'],
    over: 0.14,
    cover: slate,
    gutter: black,
    base: 2.4,
    skip: ['front'],
    panes: {
      back: [{ x: (u[1] - u[0]) / 2, w: 1.15, low: 3.35, top: 4.45, lights: [1, 1] }],
      left: [{ x: far - deep - 1.5, w: 0.8, low: 3.4, top: 4.4 }],
    },
  })
  if (!loft) return
  const [a, b] = loft.u,
    [c, d] = loft.v
  house(k, {
    u: loft.u,
    v: loft.v,
    look: loftLook,
    eaves: loft.top,
    base: loft.base,
    board: '#2b2f33',
    panes: {
      back: [{ x: (b - a) / 2, w: Math.min(2.4, b - a - 0.7), low: 5.9, top: 7.2, lights: [1, 1] }],
      left: [{ x: 1.6, w: 1.2, low: 6.1, top: 7.15, lights: [1, 1] }],
    },
  })
  // Seams of the dark sheets.
  for (const [p, q] of [[[b, d], [a, d]], [[a, d], [a, c]], [[b, c], [b, d]]] as [Vec2, Vec2][]) // prettier-ignore
    onWall(k, p, q, (w) => {
      for (let s = 0.5; s < w - 0.2; s += 0.5) k.box(s, loft.top - 0.25, 0.01, 0.03, 0.42, 0.03, '#2b2f33')
    })
}

/** The room of 2012: brick below, weathered boards and a long window under a wide gable. */
function room(k: Kit) {
  const { out, deep: back, eaves: [west, low], ridge: high, at: mid, set } = glazed
  const boards = '#8a7b69',
    timber = '#96623c',
    wood: Look = { brick: coat('plank:' + boards), red: coat('plank:' + boards), stone: timber, frame: timber },
    base: Look = { brick: stock, red: stock, stone: '#cbbf9f', frame: white }
  const u1 = pairs[0]
  // Brick on the ground floor.
  elevation(k, [out, back], [out, 0], 2.65, base, {
    base: -0.8,
    panes: [{ x: 3.45, w: 1.4, low: 0.95, top: 2.45, lights: [1, 1], sill: '#cbbf9f' }],
    more: () => {
      k.box(3.45, 2.53, 0.05, 1.62, 0.17, 0.16, '#34383b')
      pipe(k, 0.12, 2.6, 0)
    },
  })
  elevation(k, [out, 0], [u1, 0], 2.65, base, { base: -0.8 })
  elevation(k, [u1, back], [out, back], 2.65, base, { base: -0.8 })
  // A brick pier carries the corner of the roof. The room stands back behind it.
  k.box(out + 0.3, 3.05, -0.33, 0.6, 0.86, 0.66, stock.tint)
  k.box(out + 0.3, 3.5, -0.33, 0.68, 0.07, 0.74, '#8b6b4c')
  slab(k, [[out, 2.66, 0], [u1, 2.66, 0], [u1, 2.66, -set], [out, 2.66, -set]], '#8d9092') // prettier-ignore
  k.box((out + u1) / 2, west - 0.12, -set / 2 + 0.2, u1 - out + 0.9, 0.04, set + 0.42, '#e4e2dc')
  // Boards from there up to the eaves.
  const x = back - mid,
    w = back - set,
    side = high - ((high - west) * (w - x)) / mid
  elevation(k, [out, back], [out, set], [[0, low], [x, high], [w, side]], wood, { // prettier-ignore
    base: 2.65,
    panes: [{ x: 3.66, w: 4.6, low: 2.98, top: 4.98, lights: [1, 1, 1, 1], frame: timber, sill: timber, deep: 0.14, t: 0.1 }], // prettier-ignore
    more: () => {
      k.box(w / 2, 2.72, 0.02, w, 0.14, 0.08, dim(boards, 0.8))
      for (let y = 2.95; y < high - 0.2; y += 0.17) {
        const a = y < low ? 0 : (x * (y - low)) / (high - low),
          b = y < side ? w : w - ((w - x) * (y - side)) / (high - side)
        for (const [p, q] of y < 5 ? [[a, 1.33], [5.99, b]] : [[a, b]]) if (q > p + 0.05) k.box((p + q) / 2, y, 0.003, q - p - 0.03, 0.018, 0.014, dim(boards, 0.55)) // prettier-ignore
      }
      // Hanging lamp and the back of a chair behind the glass.
      k.ball(2.3, 4.55, -0.13, 0.16, 0.16, 0.02, '#8f7450')
      k.box(1.95, 3.35, -0.13, 0.4, 0.62, 0.02, '#8d9290')
    },
  })
  for (const [a, b, top] of [[[out, set], [u1, set], side], [[u1, back], [out, back], low]] as [Vec2, Vec2, number][]) // prettier-ignore
    onWall(k, a, b, (l) => {
      boarding(k, 0, l, 2.65, top, boards, 0.17, false, 0)
      glaze(k, a[1] > 1 ? { x: 1.1, w: 0.9, low: 3.2, top: 4.3, frame: timber } : { x: 0.75, w: 1.15, low: 2.98, top: 4.98, frame: timber }, 0.02) // prettier-ignore
      if (a[1] > 1) pipe(k, l - 0.3, 4.4, 2.6, '#eceae4')
    })
  roof(k, { u: [out, u1], v: [0, back], along: 'u', eaves: [west, low], ridge: high, at: mid, ends: ['gable', 'plain'], over: 0.45, verge: 0.55, cover: slate, board: '#f1f0ec', gutter: '#e9e8e3' }) // prettier-ignore
  for (let u = out - 0.4; u < u1; u += 0.36) k.box(u, high + 0.02, -mid, 0.34, 0.09, 0.24, '#9c5540')
  skylight(k, -0.1, 5.4, [back, low], [mid, high], 0.75, 1.05)
}

export default {
  id: terrace.id,
  name: '22 to 42 Parsonage Street',
  view: [957.6, -598.4, 968, -575, 3.6],
  mass: (k, b) => {
    const g = land(k, b, terrace)
    const lifts = pairs.slice(1).map((u, i) => g((u + pairs[i]) / 2, -0.3))
    lifts.forEach((lift, i) => {
      const [u0, u1] = [pairs[i], pairs[i + 1]],
        step = i ? lift - lifts[i - 1] : 0
      stand(k, terrace, lift, () => {
        frontWall(k, i, (u) => g(u, -0.2) - lift)
        rear(k, i)
        roof(k, { u: [u0, u1], v: [0, deep], along: 'u', eaves: [eaves, 5.45], ridge, at, ends: ['plain', 'plain'], over: [0.2, 0.16], cover: i % 2 ? slate : coat('slate:#666a6b'), board: '#39362f', gutter: black }) // prettier-ignore
        for (let u = u0 + 0.16; u < u1; u += 0.32) k.box(u, ridge + 0.02, -at, 0.3, 0.08, 0.22, i % 2 ? '#5a5d5f' : '#8b5442')
        // Each pair shows a strip of its end wall over the roof of the one below.
        const line: Vec2[] = [[0, eaves], [at, ridge], [deep, 5.45]] // prettier-ignore
        endWall(k, u0, -1, line, look, i ? eaves - step - 0.7 : -1)
        if (i === 4) endWall(k, u1, 1, line, look, -1)
        // Slates end in a mortared edge.
        for (const u of i === 4 ? [u0, u1] : [u0])
          for (const [p, q] of [[line[0], line[1]], [line[2], line[1]]]) k.rod(u + (u === u0 ? 0.03 : -0.03), p[1] + 0.01, -p[0], u + (u === u0 ? 0.03 : -0.03), q[1] + 0.01, -q[0], 0.05, '#8d887a', 5) // prettier-ignore
        const v: Vec2 = [3.2, 4.7]
        if (i < 4) stack(k, { u: [u1 - 0.34, u1 + 0.34], v, foot: 6.4, top: ridge + 1.2, brick, flare: 0.13, pots: 8, rows: 2, tint: '#b5573d', high: 0.5 }) // prettier-ignore
        else stack(k, { u: [u1 - 0.95, u1 - 0.3], v, foot: 6.4, top: ridge + 0.95, brick, flare: 0.13, pots: 4, tint: '#b5573d', high: 0.5 }) // prettier-ignore
        if (i % 2 === 0) {
          k.rod(u1 - 0.3, 8, -4.4, u1 - 0.3, 10.2, -4.4, 0.022, '#9a9d9e', 6)
          k.rod(u1 - 0.3, 10.15, -5, u1 - 0.3, 10.15, -3.7, 0.014, '#9a9d9e', 5)
          for (let j = 0; j < 6; j++) k.rod(u1 - 0.52, 10.15, -4.9 + j * 0.2, u1 - 0.08, 10.15, -4.9 + j * 0.2, 0.008, '#9a9d9e', 4) // prettier-ignore
        }
        for (const v of i === 1 || i === 3 ? [5.4] : []) for (const u of [u0 + 2.2, u0 + 6.6]) skylight(k, u, v, [deep, 5.45], [at, ridge]) // prettier-ignore
      })
    })
    const north = g(glazed.out, 1.5)
    stand(k, terrace, north, () => room(k))
    if (k.scope === 'building') return true
    // Yard wall with the arched door in it. The coping comes down in a slope beside the door.
    stand(k, terrace, 0, () => {
      yardWall(k, yard, g, (u, v) => g(u, v) + Math.max(1.75, 2.65 - (v - 6.8) * 0.39), stock, 'brick:#8a5a45')
      onWall(k, yard[1], yard[0], (w) => {
        const x = w - 0.78,
          y = g(-1, 7.6)
        k.box(x, y + 0.86, 0.12, 0.86, 1.72, 0.06, '#c39a5f')
        k.cyl(x, y + 1.72, 0.12, 0.43, 0.43, 0.06, '#c39a5f', 24, Math.PI / 2)
        for (const s of [-2, -1, 0, 1, 2]) k.box(x + s * 0.15, y + 1, 0.152, 0.012, 1.98 - Math.abs(s) * 0.09, 0.008, '#8c6a3c')
        arch(k, { x, w: 0.86, sill: y, head: y + 2.15, rise: 0.42 }, 0.2, coat('gault:#9c8a63').tint, 0.13)
        k.box(x + 0.3, y + 1, 0.17, 0.04, 0.12, 0.05, '#2a2b2c')
      })
    })
    return true
  },
} satisfies BuildingDetail
