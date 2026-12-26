import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, ground, oldDoor, oldSash, plane, side, type Item } from '../regional/catharineParts'
import { besidePhilip, corner69 as plan } from '../regional/catharinePlan'
import { eavesBoard, onEdge, onFront, ridge as crest, type Bands, type Site } from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 67 and 69 Catharine Street, the end of the cottages from no. 41 at the corner
// of St Philip's Road. No photograph of the two was found. The directories for
// 1913 and 1939 on Capturing Cambridge list private residents at both numbers,
// https://capturingcambridge.org/romsey/catharine-street/67-catharine-street/
// so they have plain fronts like their neighbours and no shop window. The
// outline, with its cut corner, comes from the map, and the heights and the
// back range from the 2019 survey. The order of the doors and windows, the
// finishes and the colours of the doors are estimates.
const { party, splay, deep, range, low } = plan
const brick = coat('gault:#a89670'),
  yardBrick = coat('gault:#a08f6c'),
  slates = coat('slate:#5a5d63')
const trim = '#3a3a38',
  gutter = '#26282a'
const eaves = 5.15,
  ridge = 7.6,
  mid = 3.98,
  rise = (ridge - eaves) / mid
const bands: Bands = [[99, brick]],
  rear: Bands = [[99, yardBrick]]
const p = ([u, v]: Vec2): Vec2 => [u, -v]
const lower = (at: number, w = 0.9): Item => oldSash(at, w, 0.76, 2.3),
  upper = (at: number, w = 0.86): Item => oldSash(at, w, 3.33, 4.75)

function fronts(k: Kit, s: Site) {
  const [a, b] = splay
  side(
    k,
    s,
    [0, 0],
    p(a),
    {
      tops: eaves,
      bands,
      items: [
        oldDoor(0.8, 0.86, 2.32, '#3d5a68'),
        lower(2.5),
        upper(2.5),
        lower(5),
        upper(5),
        oldDoor(6.72, 0.86, 2.32, '#5b2d2c'),
      ],
    },
    (w) => {
      downpipe(k, party, s.grade(party, 0.1), eaves - 0.1, 0.07, gutter, 0.034)
      eavesBoard(k, [0, 0], [w, 0], eaves, { trim, gutter, out: 0.14, drop: 0.14 * rise })
    }
  )
  // The cut corner. The slates end over it at a slant.
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1])
  side(k, s, p(a), p(b), {
    tops: [
      [0, eaves],
      [wide, eaves + rise * b[1]],
    ],
    bands,
    items: [lower(wide / 2 + 0.05), upper(wide / 2 + 0.05)],
    phase: a[0],
  })
}

/** Gable end and back range along St Philip's Road, and the walls to the yard. */
function sides(k: Kit, s: Site) {
  const start = besidePhilip(splay[1][1]),
    turn = besidePhilip(deep),
    end = besidePhilip(range.end)
  const long = (v: number) => (v - start[1]) * Math.hypot(1, 0.0899)
  side(
    k,
    s,
    p(start),
    p(turn),
    {
      tops: [
        [0, eaves + rise * start[1]],
        [long(mid), ridge],
        [long(deep), eaves],
      ],
      bands,
      items: [lower(3.1), upper(3.1, 0.8)],
    },
    () => {
      const board = (x: number, y: number, u: number, v: number) =>
        k.box(
          (x + u) / 2,
          (y + v) / 2 - 0.02,
          0.05,
          Math.hypot(u - x, v - y),
          0.1,
          0.08,
          trim,
          0,
          0,
          Math.atan2(v - y, u - x)
        )
      board(0, eaves + rise * start[1] + 0.03, long(mid), ridge + 0.03)
      board(long(mid), ridge + 0.03, long(deep), eaves + 0.03)
    }
  )
  side(
    k,
    s,
    p(turn),
    p(end),
    {
      tops: eaves,
      bands,
      items: [oldDoor(1.05, 0.86, 2.32, '#3c4a42'), lower(2.9), upper(2.2, 0.8)],
      phase: long(deep),
    },
    (w) => {
      eavesBoard(k, [0, 0], [w, 0], eaves, { trim, gutter, out: 0.12, drop: 0.08 })
      downpipe(k, w - 0.15, s.grade(end[0] + 0.1, -end[1]), eaves - 0.1, 0.07, gutter, 0.034)
    }
  )
  // Back of the two storeys, seen from the yard.
  side(k, s, [range.left, -deep], [0, -deep], {
    tops: eaves,
    bands: rear,
    items: [oldSash(0.95, 0.7, 3.5, 4.6, { plain: true })],
  })
  const mean = (range.left + end[0]) / 2,
    peak = 6.35,
    w = end[0] - range.left
  side(
    k,
    s,
    [range.left, -range.end],
    [range.left, -deep],
    {
      tops: eaves,
      bands: rear,
      items: [
        oldSash(1.1, 0.75, 1, 2.2, { plain: true }),
        oldDoor(2.6, 0.8, 2.25, '#59605c'),
        oldSash(2.2, 0.75, 3.4, 4.55, { plain: true }),
      ],
    },
    (w) => eavesBoard(k, [0, 0], [w, 0], eaves, { trim, gutter, out: 0.12, drop: 0.08 })
  )
  side(k, s, p(end), [range.left, -range.end], {
    tops: [
      [0, eaves],
      [w / 2, peak],
      [w, eaves],
    ],
    bands: rear,
    items: [oldSash(w / 2 + 1, 0.75, 3.4, 4.5, { plain: true })],
  })
  // Slates of the main roof, with the slant over the cut corner.
  const o = 0.14,
    y = eaves - o * rise,
    [a, b] = splay
  const gable = (v: number, out = 0.07): Point => [
    besidePhilip(v)[0] + out,
    eaves + rise * (v < mid ? v : 2 * mid - v),
    -v,
  ]
  const cut = (v: number): Point => [a[0] + ((b[0] - a[0]) * v) / b[1] + 0.04, eaves + rise * v, -v + 0.06]
  plane(k, s, slates, eaves, [0, y, o], [a[0] - 0.02, y, o], cut(b[1]), gable(mid), [0, ridge, -mid])
  const back = 2 * mid
  plane(k, s, slates, eaves, [0, y, -back - o], [0, ridge, -mid], gable(mid), [
    besidePhilip(back)[0] + 0.07,
    y,
    -back - o,
  ])
  crest(k, [0, ridge, -mid], gable(mid), '#5e5f62')
  // Back range: its ridge runs into the main slope.
  const meet = mid + (ridge - peak) / rise
  const drop = 0.1
  plane(
    k,
    s,
    slates,
    eaves,
    [range.left - 0.12, eaves - drop, -deep],
    [mean, peak, -meet],
    [mean, peak, -range.end - 0.08],
    [range.left - 0.12, eaves - drop, -range.end - 0.08]
  )
  plane(
    k,
    s,
    slates,
    eaves,
    [turn[0] + 0.12, eaves - drop, -deep],
    [mean, peak, -meet],
    [mean, peak, -range.end - 0.08],
    [end[0] + 0.12, eaves - drop, -range.end - 0.08]
  )
  crest(k, [mean, peak, -meet], [mean, peak, -range.end - 0.08], '#5e5f62')
  lowPart(k, s)
}
/** Pavement as far as the foot of the walls, round the cut corner. */
function pavement(k: Kit) {
  const [a, b] = splay,
    end = besidePhilip(low.end),
    paint = 'pavement:#c4beb2'
  ground(k, 0.008, paint, p(a), [a[0], 0.7], [b[0] + 1.1, 0.7], [b[0] + 1.1, -b[1]], p(b))
  ground(k, 0.008, paint, p(b), [b[0] + 1.1, -b[1]], [end[0] + 1.1, -end[1]], p(end))
}
/** One-storey end of the back range. */
function lowPart(k: Kit, s: Site) {
  const from = besidePhilip(range.end),
    to = besidePhilip(low.end),
    [high, foot] = [2.95, 2.2]
  const tops = (rising: boolean): Vec2[] => [
    [0, rising ? foot : high],
    [low.end - range.end, rising ? high : foot],
  ]
  side(k, s, p(from), p(to), { tops: tops(false), bands })
  side(k, s, p(to), [low.left, -low.end], {
    tops: foot,
    bands: rear,
    items: [oldSash(3.2, 0.8, 1, 1.9, { plain: true })],
  })
  side(k, s, [low.left, -low.end], [low.left, -range.end], {
    tops: tops(true),
    bands: rear,
    items: [oldDoor(1.2, 0.8, 2.1, '#59605c')],
  })
  plane(
    k,
    s,
    slates,
    foot,
    [low.left - 0.08, foot - 0.04, -low.end - 0.12],
    [to[0] + 0.08, foot - 0.04, -low.end - 0.12],
    [from[0] + 0.08, high, -range.end],
    [low.left - 0.08, high, -range.end]
  )
  onEdge(k, p(to), [low.left, -low.end], (w) => k.box(w / 2, foot - 0.06, 0.16, w, 0.09, 0.09, gutter))
}

export default {
  id: 'w133641306',
  name: '67 and 69 Catharine Street',
  view: [1956.4, 535.4, 1949.6, 537.6, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      fronts(k, s)
      sides(k, s)
      pavement(k)
    })
    return true
  },
} satisfies BuildingDetail
