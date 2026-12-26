import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { course, downpipe, ground, side, type Item } from '../regional/catharineParts'
import { eavesBoard, onEdge, onFront, ridge as crest, stack, type Site } from '../regional/gwydirParts'
import { coat, dim, shaded, sheet, type Coat, type Point } from '../regional/homeFinish'
import {
  black,
  brickDormer,
  buff,
  chalk,
  cream,
  gauged,
  hood,
  pair,
  plain,
  plaque,
  plinth,
  portal,
  quoins,
  slate,
  stoneBay,
  string,
  tall,
  villaDoor,
  white,
} from '../regional/rochesterParts'
import { millBays, millCorner as plan, millEdge, millYard, millYardParts } from '../regional/rossPlan'
import { at, hang, P, slates, vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// 201 Mill Road to the corner of Ross Street, one outline on the map: a terrace of red
// brick villas with stone bays, three of them with tall brick dormers, and a gabled end
// house whose arched front door is on Ross Street. The Mill Road front follows a picture
// of 31 August 2021, https://capturingcambridge.org/mill-road-area/mill-road/203-mill-road/.
// The side to Ross Street, the gault wing with its low slate-roofed room and the yard follow
// N Chadwick's pictures of 3 October 2020, https://www.geograph.org.uk/photo/6927575,
// and 25 June 2021, https://www.geograph.org.uk/photo/7150069. Heights, the wings at the back
// and the length of the gault wing come from the survey of 2019. The backs, and what
// the hedges hide, are estimates.
const eaves = 6.4,
  top = 8.55,
  high = 7,
  peak = 9.1
/** Bricks of the houses from the west. The first is dark with soot. */
const bricks = ['#6b4439', '#8f4d3b', '#8d5140', '#874f3f', '#874f3f', '#7f4b3e'].map((c) => coat('brick:' + c))
const gault = coat('gault:#8f8265'),
  band = coat('brick:#82503f')
const { start, joint, party, gable, step, back, rear, wings, gault: wing, room, bays, fences, hedges } = plan
const [F0, F1, B1, B0] = gable
const far: Vec2 = [party, joint[1]]
const size = ([a, b]: Vec2, [c, d]: Vec2) => Math.hypot(c - a, d - b)
const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

function toothed(k: Kit, w: number, y: number) {
  course(k, 0, w, y - 0.32, y - 0.24, gauged, 0.03)
  for (let x = 0.12; x < w; x += 0.24) k.box(x, y - 0.19, 0.04, 0.12, 0.09, 0.08, '#834a3b')
}
/** One stretch of the terrace: brick and doors of each house, then stone, dormers and pipes. */
function villas(
  k: Kit,
  s: Site,
  a: Vec2,
  b: Vec2,
  houses: {
    to: number
    brick: Coat
    bay: number
    door: number
    paint: string
    stone: string
    frame: string
    dormer?: boolean
  }[],
  fittings: (w: number) => void
) {
  let from = 0
  const w = size(a, b)
  for (const h of houses) {
    const [p, q] = [mix(a, b, from / w), mix(a, b, h.to / w)],
      x0 = from
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: eaves,
        bands: [[99, h.brick]],
        items: [...pair(h.bay - x0, h.frame), villaDoor(h.door - x0, h.paint, h.stone)],
        phase: x0,
      },
      (long) => {
        hood(k, h.bay - x0, h.stone, h.stone === chalk)
        toothed(k, long, eaves)
      }
    )
    if (h.dormer) brickDormer(k, s, P(a), P(b), h.bay, eaves, h.brick, h.stone)
    from = h.to
  }
  onEdge(k, P(a), P(b), () => fittings(w))
}
function millRoad(k: Kit, s: Site) {
  const west = size(start, joint)
  villas(
    k,
    s,
    start,
    joint,
    [
      { to: 5, brick: bricks[0], bay: bays.west[0], door: 0.78, paint: '#25428a', stone: cream, frame: white },
      {
        to: west,
        brick: bricks[1],
        bay: bays.west[1],
        door: 9.12,
        paint: '#3b2620',
        stone: cream,
        frame: '#4a3a33',
      },
    ],
    (w) => {
      quoins(k, 0.02, 1, 0.1, eaves - 0.35, cream)
      quoins(k, w - 0.02, -1, 0.1, eaves - 0.35, cream)
      downpipe(k, 5, s.grade(-4.8, -1.4), eaves - 0.1, 0.1, black)
      // Meter box beside the first door.
      k.box(1.52, 0.62, 0.09, 0.42, 0.6, 0.18, '#e6e6e2')
    }
  )
  villas(
    k,
    s,
    joint,
    far,
    [
      {
        to: 4.85,
        brick: bricks[2],
        bay: bays.row[0],
        door: 0.92,
        paint: '#1d1f22',
        stone: cream,
        frame: white,
        dormer: true,
      },
      {
        to: 9.45,
        brick: bricks[3],
        bay: bays.row[1],
        door: 8.65,
        paint: '#26352f',
        stone: chalk,
        frame: white,
        dormer: true,
      },
      {
        to: size(joint, far),
        brick: bricks[4],
        bay: bays.row[2],
        door: 10.25,
        paint: '#2a2c33',
        stone: chalk,
        frame: white,
        dormer: true,
      },
    ],
    (w) => {
      for (const x of [1.72, 4.86, 11, w - 0.12]) downpipe(k, x, s.grade(x, -0.3), eaves - 0.1, 0.1, black)
      plaque(k, 9.45)
    }
  )
  // Gable of the end house.
  const w = size(F0, F1),
    [mid, apex] = [w / 2, 9.45]
  const attic: Item = { ...tall(mid, 0.72, 6.95, 8.2), arch: 0.08 }
  side(
    k,
    s,
    P(F0),
    P(F1),
    {
      tops: [
        [0, high],
        [mid, apex],
        [w, high],
      ],
      bands: [[99, bricks[5]]],
      items: [...pair(bays.end, '#4b3c35', 4.02, 5.86), attic],
    },
    () => {
      hood(k, bays.end, '#d9c08f', false, 4.02, 5.86)
      quoins(k, w - 0.02, -1, 0.1, high - 0.15, '#d6c39c')
      k.box(mid, 8.36, 0.04, 1.2, 0.2, 0.12, '#d6c39c')
      for (const t of [-1, 1]) {
        k.box(mid + t * 0.52, 8.2, 0.04, 0.16, 0.18, 0.12, '#d6c39c')
        // Brick parapet over the roof under a stone coping, on shaped ends.
        const [x, y, n, a] = [
          mid + (t * mid) / 2,
          (high + apex) / 2,
          Math.hypot(mid, apex - high),
          -t * Math.atan2(apex - high, mid),
        ]
        k.box(x, y - 0.17, -0.13, n, 0.34, 0.24, '#7a4a3d', 0, 0, a)
        k.box(x, y + 0.03, -0.11, n + 0.1, 0.09, 0.38, '#b9ad94', 0, 0, a)
        k.box(mid + t * (mid - 0.02), high - 0.06, -0.06, 0.4, 0.3, 0.32, '#c4b797')
      }
      k.box(mid, apex + 0.07, -0.1, 0.34, 0.24, 0.36, '#b9ad94')
      downpipe(k, 0.1, s.grade(party, -0.2), high - 0.2, 0.08, black)
    }
  )
  // Its corner stands in front of the row.
  side(k, s, P([party, 0.7]), P(F0), { tops: high, bands: [[99, bricks[5]]] })
  const rings = millBays()
  rings.forEach((ring, i) => {
    const last = i === rings.length - 1
    stoneBay(
      k,
      s,
      ring,
      last ? buff : i > 2 ? chalk : cream,
      i === 1 || last ? '#4a3a33' : white,
      last ? 3 : 2,
      i ? (i === 1 || last ? black : undefined) : '#27356b'
    )
  })
}
const thin = (k: Kit, w: number, from = 0) => {
  for (const y of [4.02, 5.42]) course(k, from, w, y, y + 0.08, band, 0.004)
}
function rossStreet(k: Kit, s: Site) {
  const door = 3.66
  side(
    k,
    s,
    P(F1),
    P(B1),
    {
      tops: high,
      bands: [
        [3.72, bricks[5]],
        [3.98, gauged],
        [99, bricks[5]],
      ],
      items: [
        ...[1, door, 6.5].map((x) => tall(x, 0.88, 4.16, 5.9)),
        tall(1, 1.02, 1.02, 3),
        tall(6.5, 0.88, 1.02, 3),
        portal(door),
      ],
    },
    (w) => {
      plinth(k, w, (x) => s.grade(...P(mix(F1, B1, x / w))), [[door - 0.92, door + 0.92]])
      string(k, w, [[door - 1.03, door + 1.03]])
      toothed(k, w, high)
      downpipe(k, w - 0.14, s.grade(...P(B1)), high - 0.1, 0.1, black)
    }
  )
  // Gault wing: its wall stands back from the pavement, over the low room.
  const [a, b, c, d] = wing,
    [low, tall1] = [5.7, 6.6],
    pale: [number, Coat][] = [[99, gault]]
  side(
    k,
    s,
    P(a),
    P(b),
    { tops: low, bands: pale, items: [plain(2.35, 0.6, 4.3, 5.3, gault), plain(3.6, 0.8, 1, 2.2, gault)] },
    (w) => {
      thin(k, w)
      for (const x of [1.15, 3.05])
        downpipe(k, x, x < 2 ? 3.3 : s.grade(...P(mix(a, b, x / w))), low - 0.1, 0.07, black)
    }
  )
  const north = size(b, c)
  side(
    k,
    s,
    P(b),
    P(c),
    {
      tops: [
        [0, low],
        [north, tall1],
      ],
      bands: pale,
      items: [plain(1.5, 0.8, 1, 2.3, gault)],
    },
    (w) => {
      thin(k, w)
      vergeLine(k, [
        [-0.2, low - 0.02],
        [w + 0.05, tall1 + 0.05],
      ])
    }
  )
  side(k, s, P(c), P(d), { tops: tall1, bands: pale, items: [plain(1.6, 0.9, 4, 5.4, gault)] })
  slates(
    k,
    s,
    slate,
    low,
    at([a[0] + 0.24, a[1] - 0.3], low - 0.07),
    at([b[0] + 0.24, b[1] + 0.12], low - 0.07),
    at([c[0] - 0.05, c[1] + 0.12], tall1),
    at([d[0] - 0.05, d[1] - 0.3], tall1)
  )
  eavesBoard(k, P(a), P(b), low, { trim: '#2a2a2c', gutter: black, out: 0.22, drop: 0.08 })
}
/** Low room on the pavement under a slate lean-to. */
function lowRoom(k: Kit, s: Site) {
  const [a, b, c] = room,
    [low, up] = [2.45, 3.32],
    paint: [number, Coat][] = [[99, shaded(gault, 0.94)]]
  side(
    k,
    s,
    P(a),
    P(b),
    {
      tops: low,
      bands: paint,
      items: [
        {
          from: 0.5,
          to: 2.15,
          low: 0.92,
          top: 2.2,
          deep: 0.09,
          paint: (k, o) => {
            // One wide light, and a narrow one with a top light.
            const z = -o.deep,
              split = 1.6
            sheet(k, 0.55, 2.1, 0.97, 2.15, z + 0.012, 'glass:#8f979a')
            for (const x of [0.53, split, 2.12]) k.box(x, 1.56, z + 0.04, 0.06, 1.28, 0.09, white)
            for (const y of [0.95, 2.17]) k.box(1.325, y, z + 0.04, 1.59, 0.06, 0.09, white)
            k.box((split + 2.12) / 2, 1.8, z + 0.04, 0.48, 0.05, 0.08, white)
            k.box(1.325, 0.89, 0, 1.78, 0.06, 0.24, white)
          },
        },
      ],
    },
    (w) => k.box(w / 2, low - 0.09, 0.05, w + 0.1, 0.16, 0.08, '#d9d6cc')
  )
  const n = size(b, c)
  side(k, s, P(b), P(c), {
    tops: [
      [0, low],
      [n, up - 0.05],
    ],
    bands: paint,
  })
  const e0 = at([a[0] + 0.2, a[1] + 0.02], low - 0.15),
    e1 = at([b[0] + 0.2, b[1] + 0.14], low - 0.15),
    [h0, h1] = [at([wing[0][0], a[1] + 0.02], up), at([c[0] - 0.02, c[1] + 0.14], up)]
  slates(k, s, slate, low, e0, e1, h1, h0)
  k.rod(e0[0], e0[1] - 0.02, e0[2], e1[0], e1[1] - 0.02, e1[2], 0.055, black, 7)
  k.rod(h0[0] + 0.04, up + 0.03, h0[2], h1[0] + 0.04, up + 0.03, h1[2], 0.07, '#6e7378', 6)
}
/** Two slopes and three walls of a wing behind the terrace. */
function rearWing(k: Kit, s: Site, [w0, w1, w2, w3]: Vec2[], low: number, tip: number) {
  const bands: [number, Coat][] = [[99, gault]],
    w = size(w2, w1),
    long = size(w0, w1)
  const items = [plain(w / 2 - 0.75, 0.85, 3.5, 4.75, gault), plain(w / 2 + 0.75, 0.85, 1, 2.3, gault)]
  side(k, s, P(w3), P(w2), { tops: low, bands, items: [plain(long * 0.6, 0.85, 1, 2.3, gault)] })
  side(k, s, P(w2), P(w1), {
    tops: [
      [0, low],
      [w / 2, tip],
      [w, low],
    ],
    bands,
    items,
  })
  side(k, s, P(w1), P(w0), { tops: low, bands, items: [plain(long * 0.45, 0.85, 3.5, 4.7, gault)] })
  const [m0, m1] = [mix(w0, w3, 0.5), mix(w1, w2, 0.5)],
    r0 = at(mix(m0, m1, -0.75), tip),
    r1 = at(mix(m0, m1, 1.04), tip)
  for (const [p, q] of [
    [w0, w1],
    [w3, w2],
  ]) {
    const e = [mix(p, q, -0.3), mix(p, q, 1.04)].map((v, i) => hang(at(v, low), i ? r1 : r0, 0.2))
    slates(k, s, slate, low, e[0], e[1], r1, r0)
  }
  crest(k, r0, r1)
}
function backs(k: Kit, s: Site) {
  const bands: [number, Coat][] = [[99, gault]],
    y = 6.1
  side(k, s, P(step), P(back), {
    tops: y,
    bands,
    items: [6.6, 8.8].flatMap((x) => [plain(x, 0.95, 3.9, 5.4, gault), plain(x, 0.95, 0.95, 2.5, gault)]),
  })
  side(k, s, P(back), P(rear), {
    tops: y,
    bands,
    items: [plain(2.4, 0.95, 3.9, 5.4, gault), plain(2.4, 0.95, 0.95, 2.5, gault)],
  })
  // West end, against the higher house next door.
  const end = size(rear, start)
  side(k, s, P(rear), P(start), {
    tops: [
      [0, y],
      [end / 2, top],
      [end, eaves],
    ],
    bands,
  })
  side(k, s, P(B0), P(F0), { tops: high, bands })
  const w = size(B1, B0)
  side(k, s, P(B1), P(B0), {
    tops: [
      [0, high],
      [w / 2, peak],
      [w, high],
    ],
    bands,
    items: [plain(2.9, 0.8, 7, 8.05, gault)],
  })
  const tips: [number, number][] = [
    [5, 6.3],
    [5.3, 6.75],
    [5.6, 7.4],
  ]
  wings.forEach((ring, i) => rearWing(k, s, ring, ...tips[i]))
}
function roofs(k: Kit, s: Site) {
  // One ridge from the west end over the bend and into the roof of the end house.
  const R0 = at(mix(start, rear, 0.5), top),
    R1 = at([0.72, 4.2], top),
    R2 = at([16.1, 3.8], top),
    y = 6.1
  const f = [start, joint, [party + 0.02, joint[1]] as Vec2].map((p, i) =>
    hang(at(p, eaves), [at(mix(start, rear, 0.5), top), R1, at([14.6, 3.85], top)][i], 0.26)
  )
  slates(k, s, slate, eaves, f[0], f[1], R1, R0)
  slates(k, s, slate, eaves, f[1], f[2], R2, R1)
  const b = [rear, back, step].map((p, i) => hang(at(p, y), [R0, R1, R2][i], 0.24))
  slates(k, s, slate, y, b[0], b[1], R1, R0)
  slates(k, s, slate, y, b[1], b[2], R2, R1)
  // End house: its ridge runs back from the gable.
  const G0 = at([(F0[0] + F1[0]) / 2, 0.1], peak),
    G1 = at([(B0[0] + B1[0]) / 2, (B0[1] + B1[1]) / 2 + 0.1], peak)
  for (const [p, q] of [
    [F0, B0],
    [F1, B1],
  ])
    slates(k, s, slate, high, hang(at([p[0], 0.1], high), G0, 0.22), hang(at(q, high), G1, 0.22), G1, G0)
  for (const [p, q] of [
    [R0, R1],
    [R1, R2],
    [G0, G1],
  ] as [Point, Point][])
    crest(k, p, q, '#54565b')
  const board = (p: Vec2, q: Vec2, h: number) =>
    eavesBoard(k, P(p), P(q), h, { trim: '#2a2a2c', gutter: black, out: 0.25, drop: 0.14 })
  board(start, joint, eaves)
  board(joint, far, eaves)
  board(F1, B1, high)
  board(step, back, y)
  board(back, rear, y)
  const red = bricks[4]
  for (const [u, v, long, pots, t] of [
    [-4.4, 5.3, 1.15, 3, 9.7],
    [0.6, 4.9, 1.1, 4, 9.45],
    [9.75, 4.6, 2.5, 8, 9.5],
  ])
    stack(k, { x: u, z: -v, long, wide: 0.62, low: 7.3, top: t, pots, brick: red, clay: '#a94f38' })
  stack(k, { x: 18.6, z: -7.2, long: 1, wide: 0.6, low: 8, top: 10, pots: 3, brick: red, clay: '#a94f38' })
}

/** Free wall between two local points, with a coping. */
function freeWall(
  k: Kit,
  s: Site,
  a: Vec2,
  b: Vec2,
  high: number,
  half = 0.11,
  paint = gault,
  cope = '#8b7a5d'
) {
  const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [((b[0] - a[0]) / n) * half, ((b[1] - a[1]) / n) * half],
    peak = (s.grade(...a) + s.grade(...b)) / 2 + high
  const c: Vec2[] = [
    [a[0] - z, a[1] + x],
    [b[0] - z, b[1] + x],
    [b[0] + z, b[1] - x],
    [a[0] + z, a[1] - x],
  ]
  c.forEach((p, i) => side(k, s, p, c[(i + 1) % 4], { tops: peak, bands: [[99, paint]] }))
  k.box(
    (a[0] + b[0]) / 2,
    peak + 0.035,
    (a[1] + b[1]) / 2,
    n + 0.06,
    0.07,
    2 * half + 0.07,
    cope,
    0,
    Math.atan2(a[1] - b[1], b[0] - a[0])
  )
  return peak
}
/** Fence, walls and hedges before the terrace. */
function gardens(k: Kit, s: Site) {
  if (k.scope === 'building') return
  const line = (u: number, v = 0.12) => P(millEdge(u, v))
  // Bare ground behind the fence, tiles to the doors and flags as far as the pavement.
  const strip = (paint: string, from: number, to: number, up: number, front: (u: number) => Vec2) =>
    ground(k, up, paint, line(from, 0), line(to, 0), P(front(to)), P(front(from)))
  const onWest = (u: number): Vec2 => mix(start, joint, (u - start[0]) / (joint[0] - start[0])),
    onRow = (u: number): Vec2 => [u, joint[1]]
  strip('soil:#6b5f4c', -9.7, 0.08, 0.012, onWest)
  strip('soil:#5b5140', 0.08, party, 0.012, onRow)
  strip('soil:#5b5140', party, 19.3, 0.012, (u) => [u, 0])
  strip('pavers:#8d8379', -9.7, -8.4, 0.024, onWest)
  ground(k, 0.014, 'flags:#a39e96', [-11.6, 1.5], line(-9.7, 0), P(start), [-11.2, -2.6])
  strip('pavers:#8d8379', -1.5, 0.08, 0.024, onWest)
  strip('pavers:#8d8379', 0.08, 1.6, 0.024, onRow)
  strip('pavers:#8d8379', 8.2, 10.9, 0.024, onRow)
  const [timber, ...walls] = fences
  // Orange pickets on two rails.
  const oak = '#a5643a',
    run = timber[1] - timber[0],
    n = Math.round(run / 0.125)
  const turn = Math.atan2(line(timber[0])[1] - line(timber[1])[1], run)
  for (let i = 0; i <= n; i++) {
    const p = line(timber[0] + (i * run) / n)
    k.at(p[0], s.grade(...p), p[1], turn, () => {
      k.box(0, 0.47, 0, 0.075, 0.9, 0.022, i % 3 ? oak : dim(oak, 0.9))
      if (i < n) for (const y of [0.25, 0.7]) k.box(0.063, y, -0.03, 0.14, 0.07, 0.035, dim(oak, 0.8))
      if (i % 14 === 0) k.box(0, 0.48, -0.08, 0.09, 1, 0.09, dim(oak, 0.75))
    })
  }
  const paints = [coat('gault:#b09c72'), coat('render:#7c7970'), coat('render:#7c7970'), coat('brick:#7d463a')]
  walls.forEach(([a, b], i) => {
    freeWall(
      k,
      s,
      line(a),
      line(b),
      i === 3 ? 0.95 : 0.8,
      0.1,
      paints[i],
      ['#9f8c66', '#8b887f', '#8b887f', '#6e4034'][i]
    )
    // Concrete piers of the grey wall.
    if (i === 1 || i === 2)
      for (let j = 0, m = Math.round((b - a) / 2.3); j <= m; j++) {
        const p = line(a + 0.12 + ((b - a - 0.24) * j) / m)
        k.at(p[0], s.grade(...p), p[1], 0, () => {
          k.box(0, 0.48, 0, 0.27, 1.1, 0.27, '#807d74')
          k.box(0, 1.05, 0, 0.33, 0.07, 0.33, '#8f8c83')
        })
      }
  })
  const greens = [
    ['#3f5a33', '#4a663a'],
    ['#44602f', '#567239'],
    ['#7d8a43', '#8d9650'],
  ].map((set) => set.map(foliage))
  hedges.forEach(([a, b, deep, tallness], i) => {
    const m = Math.round((b - a) / (0.42 * tallness))
    for (let j = 0; j < m; j++) {
      const p = line(a + ((j + 0.5) * (b - a)) / m, 0.3 + deep / 2)
      leafyShrub(
        k,
        [p[0], s.grade(...p), p[1]],
        deep + 0.45,
        tallness * (1 + 0.05 * ((j * 7) % 4)),
        greens[i][j % 2],
        { seed: j + 11 * i, sides: 5, cards: 52 }
      )
    }
  })
  // Low plants in the first two gardens.
  const weeds = ['#6f7c42', '#7f7a45'].map(foliage)
  for (let i = 0; i < 7; i++) {
    const p = line(-7.9 + i * 0.95, 0.75 + (i % 3) * 0.4)
    leafyShrub(k, [p[0], s.grade(...p), p[1]], 0.5, 0.3 + (i % 3) * 0.08, weeds[i % 2], {
      seed: i,
      sides: 5,
      cards: 14,
    })
  }
}
function yard(k: Kit, s: Site) {
  if (k.scope === 'building' || !millYard) return
  const pale = coat('gault:#b7a375')
  const { from, low, gate, deep } = millYardParts
  const on = (u: number, v: number) => s.local(millYard!.at(u, v))
  const pier = (p: Vec2, high: number) => {
    const y = s.grade(...p)
    k.at(p[0], y, p[1], 0.3, () => {
      k.box(0, high / 2 - 0.05, 0, 0.3, high + 0.1, 0.3, '#ab976b')
      k.box(0, high + 0.03, 0, 0.36, 0.06, 0.36, '#8b7a5d')
    })
  }
  // Paving from the side to the mapped pavement.
  const flags = 'flags:#a39e96'
  ground(k, 0.012, flags, [19.3, 2.1], [22.4, 2.1], [23.2, 0], [23.3, -8.2], [21.9, -8.2], [19.4, 0])
  ground(k, 0.012, flags, on(0, 0), on(0, -1.4), on(millYard.long, -1.4), on(millYard.long, 0))
  // Low wall with two piers before a bed, and the orange trellis on the wing behind it.
  freeWall(k, s, on(from, 0.12), on(low - 0.15, 0.12), 0.72, 0.11, pale)
  for (const t of [from + 0.1, low - 0.12]) pier(on(t, 0.12), 1.1)
  const oak = '#a8683c',
    [t0, t1] = [P(mix(wing[0], wing[1], 0.64)), P(wing[1])],
    span = Math.hypot(t1[0] - t0[0], t1[1] - t0[1])
  k.at(t0[0] + 0.14, s.grade(...t0), t0[1], Math.atan2(t0[1] - t1[1], t1[0] - t0[0]), () => {
    for (let i = 0; i <= 8; i++) k.box((i * span) / 8, 2.3, 0, 0.03, 2.9, 0.02, oak)
    for (let i = 0; i <= 15; i++) k.box(span / 2, 0.95 + i * 0.18, 0.02, span, 0.03, 0.02, oak)
    for (const x of [0, span]) k.box(x, 1.9, 0.01, 0.07, 3.8, 0.07, dim(oak, 0.8))
  })
  const leaf = ['#4d6b38', '#5f7d44', '#6d8650'].map(foliage)
  for (let i = 0; i < 3; i++) {
    const p = on(from + 0.4 + i * 0.5, 0.55)
    leafyShrub(k, [p[0], s.grade(...p), p[1]], 0.6, 0.95 + (i % 3) * 0.25, leaf[i % 3], {
      seed: i + 3,
      cards: 30,
      sides: 5,
    })
  }
  // Dark boarded gate.
  const [g0, g1] = [on(low, 0.2), on(gate, 0.2)],
    g = s.grade(...g0)
  k.at((g0[0] + g1[0]) / 2, g, (g0[1] + g1[1]) / 2, Math.atan2(g0[1] - g1[1], g1[0] - g0[0]), () => {
    const w = gate - low
    k.box(0, 0.98, 0, w - 0.1, 1.9, 0.05, '#24282c')
    for (let i = 1; i < 6; i++) k.box(-w / 2 + (i * w) / 6, 0.98, 0.026, 0.012, 1.86, 0.004, '#121416')
    for (const t of [-1, 1]) k.box((t * (w - 0.08)) / 2, 1.02, 0, 0.08, 2.04, 0.09, '#1c1f22')
    k.box(0, 2.07, 0, w, 0.08, 0.12, '#1c1f22')
  })
  // Flat-roofed brick store with a white board, up to the ivy wall of 1A.
  const end = millYard.long,
    ring: Vec2[] = [on(gate, 0), on(end, 0), on(end, deep), on(gate, deep)],
    base = Math.max(...ring.map((p) => s.grade(...p)))
  const high = base + 2.2
  ring.forEach((p, i) =>
    side(k, s, p, ring[(i + 1) % 4], { tops: high, bands: [[99, pale]] }, (w) =>
      k.box(w / 2, high + 0.09, 0.05, w + 0.2, 0.24, 0.12, '#dcdad2')
    )
  )
  k.at(
    (ring[0][0] + ring[2][0]) / 2,
    high + 0.19,
    (ring[0][1] + ring[2][1]) / 2,
    Math.atan2(ring[0][1] - ring[1][1], ring[1][0] - ring[0][0]),
    () => k.box(0, 0, 0, end - gate + 0.24, 0.06, deep + 0.24, '#6a6b6a')
  )
}

export default {
  id: 'w129700119',
  name: '201 Mill Road to the corner of Ross Street',
  view: [2019.4, 757.9, 2008.4, 750.2, 3.4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      millRoad(k, s)
      rossStreet(k, s)
      lowRoom(k, s)
      backs(k, s)
      roofs(k, s)
      gardens(k, s)
      yard(k, s)
    })
    return true
  },
} satisfies BuildingDetail
