import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import {
  basket,
  board,
  door,
  eavesBoard,
  meet,
  onEdge,
  onFront,
  ridge as crest,
  stack,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, face, flat, shaded, sheet, type Point } from '../regional/homeFinish'
import { flatRoof } from '../regional/stMartinParts'
import { wirePole } from '../regional/parkerFurniture'
import { boards, boundary } from '../regional/sturtonCorners'
import { gableCoping } from '../regional/sturtonParts'
import { before } from '../regional/sturtonCornersPlan'
import { empress as plan, empressFront, pole } from '../regional/thodayCornersPlan'
import { armLamp, doorcase, letters, listBoard, sashAt, serif, white } from '../regional/thodayCornerParts'
import { bistro } from './displayJoinery'
import { pendant, pumps, taproom } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// The Empress, 72 Thoday Street, with No. 74 under the same paint. The pub of 1887 turns the
// corner of St Philip's Road below a dated gablet. Fronts, signs, doorcases and the curved
// wall at the end follow the picture of 3 September 2021 at
// https://capturingcambridge.org/romsey/thoday-street/38-thoday-street/ and Keith Edkins's
// views of 22 February 2018 and 31 May 2008:
// https://www.geograph.org.uk/photo/5688452 and https://www.geograph.org.uk/photo/823971.
// Widths are measured in the picture of 2021 against the mapped fronts. The roofs, the wing and
// the low rooms at the back follow the height survey. The walls to the yard, the length of its
// fence and the places of the stacks are estimates. The badges and signs of breweries are left out.
const red = coat('painted:#c71537'),
  foot = coat('painted:#1f1f22'),
  cream = coat('painted:#eee2c3'),
  gault = coat('gault:#8d7d5e'),
  slates = coat('slate:#55575a'),
  felt = flat('#55575a')
const green = '#1c4030',
  paint = '#1b4a34',
  gutter = '#26272a'
const bands: Bands = [
    [0.52, foot],
    [99, red],
  ],
  rear: Bands = [[99, gault]]
const { south: X, north: N, end: L } = plan
const eaves = 5.9,
  m = 0.49,
  o = 0.15,
  back = 3.1,
  ridge = eaves + m * back,
  half = (X - N) / 2,
  top = eaves + m * half,
  /** Where the end of the lower roof meets the slope behind the corner. */
  hip = 6.55,
  valley = (ridge + hip - eaves + m * N) / (1 + m),
  low = eaves + m * (valley - N)
const ground = [0.92, 2.85] as Vec2,
  upper = [3.94, 5.66] as Vec2
const pubSash = (at: number, w = 0.88) => sashAt(at, w, ...ground, { lights: 4, rows: 2, tint: green, glass: 'plateGlass:#aec1c1' })
const plain = (at: number, w: number) =>
  sashAt(at, w, ...upper, { tint: green, blind: at > 9 ? 0.5 : undefined })
/** Recessed door between the posts of a case. */
const leaf = (at: number, w: number, head: number, tint: string, deep = 0.3, over = 0.34): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top: head,
  deep,
  lining: '#e2dfd6',
  paint: (k, p) => {
    door(k, p, { paint: tint, frame: white, over, kind: 'panels', step: '' })
    // The step lies a finger over the lining of the opening.
    k.box(p.x, p.low - 0.068, 0.02 - deep / 2, w + 0.12, 0.16, deep + 0.22, '#8f897e')
  },
})

function thoday(k: Kit, s: Site, corner: Vec2) {
  side(
    k,
    s,
    [0, 0],
    corner,
    {
      tops: eaves,
      bands,
      items: [
        leaf(1.36, 0.82, 2.42, '#6d6f70'),
        leaf(2.58, 0.82, 2.42, paint),
        sashAt(4.38, 0.68, 0.92, 2.72, { lights: 3, rows: 2, tint: green }),
        sashAt(5.92, 0.68, 0.92, 2.72, { lights: 3, rows: 2, tint: green }),
        pubSash(9.42),
        pubSash(12.12),
        plain(1.5, 0.66),
        plain(5.9, 0.68),
        plain(9.35, 0.86),
        plain(12.06, 0.86),
      ],
    },
    (w) => {
      const y = s.grade(1.9, 0.3) + 0.03
      doorcase(k, { at: 1.97, posts: [0.83, 1.97, 3.11], low: y, top: 2.44, wide: 2.75, post: 0.26 })
      listBoard(k, 7.83, 1.42, 0.62, 1.55, [
        'THE',
        'EMPRESS',
        'TRADITIONAL BEERS',
        'CASK CONDITIONED ALES',
        'PREMIUM LAGERS',
      ])
      award(k, 10.72, 1.35)
      letters(k, 'THE EMPRESS', 10.62, 3.6, 0.03, 3, 0.4, '#12281d')
      armLamp(k, 8.95, 4.2, 0.75)
      armLamp(k, 11.4, 4.2, -0.7)
      downpipe(k, 6.86, s.grade(6.86, 0.1), eaves - 0.15, 0.08, '#b31333', 0.05)
      k.rod(7.5, 5.72, 0.08, 6.95, 4.9, 0.08, 0.035, '#b31333', 6)
      eavesBoard(k, [0, 0], [w, 0], eaves, { trim: '#3a3b3d', gutter, out: o, drop: 0.06 })
    }
  )
}
/** Framed certificate, without its small print. */
function award(k: Kit, x: number, y: number) {
  k.box(x, y + 0.62, 0.02, 0.66, 1.24, 0.04, '#8a7a5c')
  sheet(k, x - 0.3, x + 0.3, y + 0.03, y + 1.21, 0.042, '#d8cdb0')
  for (const [i, w] of [0.34, 0.28, 0.2, 0.36, 0.3, 0.24].entries())
    sheet(k, x + 0.05 - w / 2, x + 0.05 + w / 2, y + 1.02 - i * 0.14, y + 1.06 - i * 0.14, 0.045, '#6f6552')
  k.cyl(x - 0.17, y + 0.24, 0.046, 0.06, 0.06, 0.008, '#40684b', 12, Math.PI / 2)
}

/** A crowned head on maroon with the name of the pub, as on the board of 2021 but with no brewery. */
function portrait(c: CanvasRenderingContext2D, w: number, h: number) {
  const gold = '#d9bd76'
  c.fillStyle = '#5e1521'
  c.fillRect(0, 0, w, h)
  c.strokeStyle = gold
  c.lineWidth = w * 0.022
  c.strokeRect(w * 0.035, w * 0.035, w * 0.93, h - w * 0.07)
  c.fillStyle = gold
  c.font = `italic 700 ${h * 0.08}px ${serif}`
  c.fillText('The', w / 2, h * 0.085)
  c.font = `700 ${h * 0.115}px ${serif}`
  c.fillText('EMPRESS', w / 2, h * 0.185, w * 0.84)
  c.fillStyle = '#2f4a38'
  c.beginPath()
  c.ellipse(w / 2, h * 0.5, w * 0.37, h * 0.235, 0, 0, 7)
  c.fill()
  c.fillStyle = '#5e1521'
  c.beginPath()
  c.ellipse(w / 2, h * 0.5, w * 0.3, h * 0.19, 0, 0, 7)
  c.fill()
  c.save()
  c.translate(w * 0.5, h * 0.5)
  c.scale(w * 0.0042, w * 0.0042)
  // Hair and shoulders, then the face to the left, the necklace and the crown.
  c.fillStyle = '#20312b'
  c.beginPath()
  c.moveTo(-6, -40)
  c.bezierCurveTo(30, -46, 42, -12, 26, 14)
  c.bezierCurveTo(34, 34, 40, 46, 44, 60)
  c.lineTo(-34, 60)
  c.bezierCurveTo(-26, 40, -14, 30, -10, 18)
  c.closePath()
  c.fill()
  c.fillStyle = '#e2c27e'
  c.beginPath()
  c.moveTo(4, -38)
  c.bezierCurveTo(-14, -40, -22, -26, -22, -16)
  c.lineTo(-30, -2)
  c.lineTo(-23, 1)
  c.lineTo(-24, 8)
  c.lineTo(-20, 16)
  c.bezierCurveTo(-14, 19, -8, 16, -5, 14)
  c.bezierCurveTo(-3, 30, -12, 42, -24, 54)
  c.lineTo(12, 54)
  c.bezierCurveTo(10, 36, 8, 20, 12, 4)
  c.bezierCurveTo(16, -12, 14, -28, 4, -38)
  c.fill()
  c.beginPath()
  c.moveTo(-18, -38)
  c.lineTo(-20, -54)
  c.lineTo(-10, -46)
  c.lineTo(-2, -60)
  c.lineTo(5, -46)
  c.lineTo(16, -52)
  c.lineTo(14, -36)
  c.closePath()
  c.fill()
  c.restore()
  c.fillStyle = gold
  c.beginPath()
  c.moveTo(w * 0.1, h * 0.775)
  c.quadraticCurveTo(w * 0.5, h * 0.715, w * 0.9, h * 0.775)
  c.lineTo(w * 0.88, h * 0.865)
  c.quadraticCurveTo(w * 0.5, h * 0.805, w * 0.12, h * 0.865)
  c.closePath()
  c.fill()
  c.fillStyle = '#5e1521'
  c.font = `700 ${h * 0.055}px ${serif}`
  c.fillText('1837', w * 0.25, h * 0.805)
  c.fillText('1901', w * 0.75, h * 0.805)
}

/** The cut corner with its boards, and the gablet of 1887 over it. */
function splay(k: Kit, s: Site, a: Vec2, b: Vec2) {
  side(k, s, a, b, { tops: eaves, bands }, (w) => {
    const c = w / 2
    k.box(c, 4.4, 0.03, 1.02, 1.9, 0.06, '#24201d')
    k.box(c, 5.38, 0.09, 1.1, 0.06, 0.14, '#1f1d1c')
    board(k, c, 4.4, 0.066, 0.96, 1.82, portrait, { scale: 420 })
    listBoard(k, c + 0.03, 1.36, 0.92, 1.42, [
      'THE',
      'EMPRESS',
      'TRADITIONAL BEERS',
      'CASK CONDITIONED ALES',
      'PREMIUM LAGERS',
      'BEER GARDEN',
    ])
    k.box(c, 0.86, 0.025, 1.3, 0.94, 0.05, paint)
    sheet(k, c - 0.59, c + 0.59, 0.45, 1.27, 0.053, '#1c1e1f')
  })
  const deep = 0.36,
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    peak = 7.16,
    foot = 6.58
  const paper: Bands = [[99, cream]]
  onEdge(k, a, b, () => {
    // Front and back of the gablet, its two ends, then the coping.
    for (const [turn, x, z, by] of [
      [0, 0, 0, 1],
      [Math.PI, w, -deep, 0.9],
    ])
      k.at(x, 0, z, turn, () => {
        const c = shaded(paper[0][1], by),
          base = turn ? 5.7 : eaves
        face(
          k,
          [
            [0, base, 0],
            [w, base, 0],
            [w, foot, 0],
            [w / 2, peak, 0],
            [0, foot, 0],
          ],
          c,
          [
            [0, base],
            [w, base],
            [w, foot],
            [w / 2, peak],
            [0, foot],
          ]
        )
      })
    for (const [x, z, turn] of [
      [w, 0, Math.PI / 2],
      [0, -deep, -Math.PI / 2],
    ])
      k.at(x, 0, z, turn, () =>
        face(
          k,
          [
            [0, 5.7, 0],
            [deep, 5.7, 0],
            [deep, foot, 0],
            [0, foot, 0],
          ],
          cream,
          [
            [0, 5.7],
            [deep, 5.7],
            [deep, foot],
            [0, foot],
          ]
        )
      )
    const run = w / 2 + 0.24,
      turn = Math.atan2(peak - foot, w / 2),
      long = run / Math.cos(turn),
      tint = '#d9cfb6'
    for (const t of [-1, 1]) {
      const at = (d: number, up: number): Vec2 => [
        w / 2 + t * (d * Math.cos(turn) + up * Math.sin(turn)),
        peak - d * Math.sin(turn) + up * Math.cos(turn),
      ]
      const slab = (up: number, high: number, wide: number, z: number, shade: number) => {
        // Both slabs run on to the middle, over the peak of the wall.
        const from = -(up + high / 2) * Math.tan(turn),
          [x, y] = at((long + from) / 2, up)
        k.box(x, y, z, long - from, high, wide, dim(tint, shade), 0, 0, -t * turn)
      }
      slab(0.03, 0.06, deep + 0.1, -deep / 2 + 0.03, 0.88)
      slab(0.15, 0.06, deep + 0.3, -deep / 2 + 0.05, 0.96)
      slab(0.2, 0.05, deep + 0.38, -deep / 2 + 0.05, 1)
      const n = 11
      for (let i = 0; i < n; i++) {
        const [x, y] = at(((i + 0.6) * long) / n, 0.09)
        k.box(x, y, 0.045, 0.055, 0.075, 0.13, tint, 0, 0, -t * turn)
      }
    }
    k.box(w / 2, 6.42, 0.012, 0.66, 0.36, 0.024, '#d5cbb2')
    letters(k, '1887', w / 2, 6.42, 0.03, 0.5, 0.2, '#aea48c', { font: '600 1em Georgia, serif' })
  })
}

function philips(k: Kit, s: Site, a: Vec2) {
  const p: Vec2 = [X, a[1]],
    q: Vec2 = [X, L]
  side(
    k,
    s,
    p,
    q,
    {
      tops: eaves,
      bands,
      items: [
        pubSash(1.1, 0.9),
        leaf(3.72, 0.92, 2.5, paint, 0.36, 0),
        pubSash(6.02, 0.9),
        plain(1.05, 0.9),
        plain(3.5, 0.8),
        plain(6, 0.9),
      ],
    },
    (w) => {
      const y = s.grade(X + 0.3, a[1] - 3.7) + 0.03
      doorcase(k, {
        at: 3.72,
        posts: [3.13, 4.31],
        low: y,
        top: 2.52,
        wide: 1.95,
        post: 0.24,
        head: 0.18,
        out: 0.36,
        pediment: '#cf1539',
      })
      letters(k, 'THE EMPRESS', 3.72, 3.6, 0.03, 3, 0.4, '#12281d')
      award(k, 2.25, 1.42)
      listBoard(k, 7.12, 1.4, 0.55, 1.4, ['THE', 'EMPRESS', 'CASK ALES', 'BEER GARDEN'])
      armLamp(k, 2.6, 4.25, 0.75)
      armLamp(k, 4.25, 4.25, 0.75)
      basket(k, 2.82, 1.95, 0.4, flowers)
      basket(k, 4.78, 1.95, 0.4, flowers)
      basket(k, 7.78, 2, 0.4, flowers)
      downpipe(k, w - 0.12, s.grade(X + 0.1, L + 0.1), eaves - 0.12, 0.07, '#b31333', 0.035)
      eavesBoard(k, [0, 0], [w, 0], eaves, { trim: '#e0ddd2', gutter, out: o, drop: 0.06 })
    }
  )
}
const flowers = ['#b8434e', '#d98b3a', '#7c4a68', '#d7b2b8', '#c0563f']

// A central servery with seating on two sides and games beyond. Keep the
// adjacent No. 74 behind its own wall. Dimensions and positions inferred.
// https://pintsandpubs.wordpress.com/2017/12/08/cambridge-pubs-the-empress/
function gamesRoom(k: Kit, a: Vec2, c: Vec2) {
  const height = 3.04
  const rear: Vec2[] = [
    [X, -8.74],
    [7.1, -8.74],
    [7.1, 0],
  ]
  taproom(k, [[7.1, 0], a, c, rear[0], rear[1]], rear, height, '#937251', '#63493b')
  k.at(10.5, 0, -3.37, 0.55, () => pumps(k, 2.96, green, 4))
  for (const [x, z, yaw] of [
    [9.1, -1.21, 0],
    [12.71, -2.46, 1.32],
    [12.57, -6.87, 0.35],
  ]) {
    k.at(x, 0, z, yaw, () => bistro(k, '#784e34', '#813737'))
    pendant(k, x, z, height, '#936634', 0.84)
  }
  k.at(9.52, 0, -6.9, 0, () => {
    for (const s of [-1, 1])
      for (const t of [-1, 1]) k.cyl(s * 0.87, 0.35, t * 0.46, 0.08, 0.09, 0.7, '#37251e', 8)
    k.box(0, 0.735, 0, 2.26, 0.18, 1.35, '#4a3026')
    k.box(0, 0.84, 0, 2.13, 0.03, 1.22, '#1b7356')
    for (const s of [-1, 1]) {
      k.box(0, 0.861, s * 0.64, 2.26, 0.08, 0.066, '#775237')
      k.box(s * 1.095, 0.861, 0, 0.066, 0.08, 1.21, '#775237')
    }
    for (const [u, v, colour] of [
      [-0.61, 0.02, white],
      [0.31, 0.13, '#b22223'],
      [0.5, -0.26, '#ecd05d'],
      [0.18, -0.09, '#222328'],
    ] as const)
      k.ball(u, 0.89, v, 0.035, 0.035, 0.035, colour)
    for (const x of [-0.6, 0, 0.6]) pendant(k, x, 0, height, green, 1.14)
  })
  for (const x of [8.28, 11.48]) {
    k.box(x, 1.68, -8.56, 1.28, 1.28, 0.13, '#462e24')
    for (const [i, r] of [0.48, 0.405, 0.345, 0.238, 0.167, 0.052].entries())
      k.cyl(
        x,
        1.68,
        -8.47 + i * 0.013,
        r,
        r,
        0.013,
        ['#242323', green, '#d6c5a1', '#8b3b2e', '#292727', '#bd3038'][i],
        16,
        Math.PI / 2
      )
  }
}

/** Low end of the front: a door under a wall which drops in a curve. */
function lowEnd(k: Kit, s: Site) {
  const { x, z } = plan.low,
    p: Vec2 = [X, L],
    q: Vec2 = [X, z],
    base = 3.45,
    roof = 3.2,
    thick = 0.24
  side(k, s, p, q, { tops: base, bands, items: [leaf(0.84, 0.8, 2.46, paint, 0.3, 0.3)] }, (w) => {
    const y = s.grade(X + 0.3, L - 0.8) + 0.03
    doorcase(k, { at: 0.84, posts: [0.32, 1.36], low: y, top: 2.48, wide: 1.5, post: 0.22, out: 0.24 })
    const line: Vec2[] = [
      [0, 4.5],
      [0.22, 4.5],
      [0.34, 4.36],
      [0.5, 4.12],
      [0.72, 3.93],
      [1, 3.81],
      [1.35, 3.74],
      [1.62, 3.72],
      [1.76, 3.66],
      [1.84, base],
      [w, base],
    ]
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      for (const [turn, at] of [
        [0, 0],
        [Math.PI, -thick],
      ])
        k.at(0, 0, at, turn, () => {
          const [l, r] = turn ? [b, a] : [a, b],
            f = turn ? -1 : 1,
            y0 = turn ? roof - 0.05 : base
          const ring: Vec2[] = [
            [f * l[0], y0],
            [f * r[0], y0],
            [f * r[0], r[1]],
            [f * l[0], l[1]],
          ]
          face(
            k,
            ring.map(([u, v]): Point => [u, v, 0]),
            red,
            ring
          )
        })
    }
    gableCoping(k, line, -thick / 2, 0.07, thick + 0.1, '#7d1a2b')
    k.box(w - 0.012, (roof + base) / 2, -thick / 2, 0.024, base - roof + 0.1, thick, '#b81335')
    basket(k, 1.78, 2, 0.38, flowers)
  })
  side(k, s, q, [x, z], { tops: roof, bands })
  side(k, s, [x, z], [x, L], { tops: roof, bands })
  flatRoof(k, s, [x, X - 0.05], [z, L], roof - 0.02, felt)
  for (const [i, to] of plan.fence.slice(1).entries())
    boundary(k, s, { from: plan.fence[i], to, high: 1.8, deep: 0.06 }, boards('#b3142f', 0.12))
}

function yard(k: Kit, s: Site) {
  const [, , , , , p5, p6, p7] = s.ring,
    { rear: r, room } = plan,
    wide = p5[0]
  const small = (at: number, w: number, a: number, b: number) =>
    sashAt(at, w, a, b, { tint: '#b7ad98', frame: white })
  // End of the range on St Philip's Road, over the low room.
  side(k, s, [X, L], [N, L], { tops: eaves, bands: [[99, red]], items: [small(5.4, 0.8, 3.9, 5.4)] }, (w) =>
    eavesBoard(k, [0, 0], [w, 0], eaves, { trim: '#3a3b3d', gutter, out: o, drop: 0.06 })
  )
  side(k, s, [N, L], [N, r], { tops: eaves, bands: rear })
  const h = ridge - m * (-r - back)
  side(k, s, [N, r], [0, r], { tops: h, bands: rear, items: [small(2.2, 0.8, 3.7, 5.1)] })
  // Two storeys beside No. 76 under one falling roof.
  const [tall, less] = [5.5, 4.62]
  side(
    k,
    s,
    [wide, r],
    p6,
    {
      tops: less,
      bands: rear,
      items: [
        small(2.5, 0.8, 3.1, 4.3),
        small(3.3, 0.9, 1, 2.3),
        leaf(1.95 + 0.1, 0.8, 2.1, '#4b5a54', 0.1, 0),
      ],
    },
    (w) => eavesBoard(k, [0, 0], [w, 0], less, { trim: '#3a3b3d', gutter, out: 0.12, drop: 0.05 })
  )
  side(k, s, p6, p7, {
    tops: [
      [0, less],
      [p6[0] - p7[0], tall],
    ],
    bands: [
      [less, gault],
      [99, gault],
    ],
    items: [small(1.3, 0.8, 3, 4.3)],
  })
  side(k, s, p7, [0, r], { tops: tall, bands: rear })
  plane(
    k,
    s,
    slates,
    less,
    [wide + 0.12, less - 0.04, r],
    [wide + 0.12, less - 0.04, p6[1] - 0.1],
    [-0.02, tall, p7[1] - 0.1],
    [-0.02, tall, r]
  )
  // One storey under a lean-to between the wing and the range on the corner.
  side(k, s, [N, room], [wide, room], {
    tops: 2.62,
    bands: rear,
    items: [small(1.2, 0.9, 1, 2.1), leaf(3.2, 0.85, 2.1, '#4b5a54', 0.1, 0)],
  })
  plane(k, s, slates, 2.6, [wide, 2.55, room - 0.12], [N, 2.55, room - 0.12], [N, 3.6, r], [wide, 3.6, r])
}

function roofs(k: Kit, s: Site, a: Vec2, b: Vec2) {
  const w = (z: number) => eaves + m * z,
    e = eaves - m * o
  // The gablet stands on the cut of the corner, so the slopes end just behind its face.
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]),
    into: Vec2 = [(b[1] - a[1]) / len / 20, (a[0] - b[0]) / len / 20]
  const p: Vec2 = [a[0] + into[0], a[1] + into[1]],
    q: Vec2 = [b[0] + into[0], b[1] + into[1]]
  const front = meet(p, q, [0, o], [1, o]),
    end = meet(p, q, [X + o, 0], [X + o, 1]),
    [hx, hz] = meet(p, q, [X, 0], [X - 1, -1])
  const H: Point = [hx, w(-hz), hz],
    W: Point = [X - half, top, -half],
    E: Point = [X - half, top, L + half],
    R0: Point = [0, ridge, -back],
    R1: Point = [hip, ridge, -back],
    V1: Point = [valley, low, -(low - eaves) / m],
    V2: Point = [valley, low, -back - (ridge - low) / m]
  const at = (...f: Point[]) => plane(k, s, slates, eaves, ...f)
  at([0, e, o], [valley, e, o], V1, R1, R0)
  at([valley, e, o], [front[0], e, o], H, W, V1)
  at([end[0], e, end[1]], [X + o, e, L - o], E, W, H)
  at([X + o, e, L - o], [N - o, e, L - o], E)
  const cross = L + half - (X - half - valley)
  at(W, E, [valley, low, cross], V1)
  at([valley, low, cross], [N - o, e, L - o], [N - o, e, -back - (ridge - e) / m], V2)
  const r = plan.rear - o,
    h = (z: number) => ridge + m * (z + back)
  at(R0, R1, V2, [N, h(-back - (ridge - eaves) / m), -back - (ridge - eaves) / m], [N, h(r), r], [0, h(r), r])
  at(R1, V2, V1)
  const tile = '#4b4d50'
  crest(k, R0, R1, tile)
  crest(k, W, E, tile)
  for (const [u, v] of [
    [H, W],
    [[X + o, e, L - o], E],
    [[N - o, e, L - o], E],
    [V1, R1],
    [V2, R1],
  ] as [Point, Point][])
    crest(k, u, v, tile, 0.065)
  // Wall under the end of the roof towards No. 76.
  side(k, s, [0, plan.rear], [0, 0], {
    base: 5,
    bands: [
      [h(plan.rear), gault],
      [99, gault],
    ],
    tops: [
      [0, h(plan.rear)],
      [-plan.rear - back, ridge],
      [-plan.rear, eaves],
    ],
  })
  const buff = '#c9b286'
  stack(k, { x: 6.2, z: -back, wide: 0.62, long: 1.5, low: 6.7, top: 8.72, pots: 4, brick: gault, clay: buff })
  stack(k, { x: 9.1, z: -3, wide: 0.6, long: 0.95, low: 6.6, top: 8.25, pots: 0, brick: gault })
  k.rod(6.2, 8.7, -2.3, 6.2, 11.4, -2.3, 0.022, '#b9bcbc', 5)
}

export default {
  id: 'w133626688',
  name: 'The Empress',
  view: [2021.6, 552.2, 2028.8, 547, 3.4],
  mass(k, b) {
    onFront(k, b, 8, (s) => {
      const a = s.ring[9],
        c: Vec2 = [X, s.ring[0][1]]
      thoday(k, s, a)
      splay(k, s, a, c)
      philips(k, s, c)
      k.at(0, 0.063, 0, 0, () => gamesRoom(k, a, c))
      lowEnd(k, s)
      yard(k, s)
      roofs(k, s, a, c)
    })
    // The pole is in the pictures of 2018 and 2021. Where its wires end is an estimate.
    if (k.scope === 'district')
      wirePole(
        k,
        pole,
        [
          [1, 5.6, 0.1],
          [9.2, 5.75, 0.1],
          [-2.4, 5.4, 0.1],
          [-6, 5.4, 0.1],
        ].map(([x, y, z]) => {
          const [u, v] = before(empressFront, [x, z])
          return [u, y, v]
        })
      )
    return true
  },
} satisfies BuildingDetail
