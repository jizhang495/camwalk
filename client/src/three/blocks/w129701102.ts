import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side, type Item } from '../regional/catharineParts'
import { eavesBoard, onFront, type Site } from '../regional/gwydirParts'
import type { Point } from '../regional/homeFinish'
import { at, P, saddle, slates, vergeLine } from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import {
  blueSlate,
  buffBrick,
  doorOf,
  fitting,
  rafterFeet,
  sashBay,
  sashOf,
} from '../regional/thodayCourtsParts'
import { briggsNorth as plan } from '../regional/thodayCourtsPlan'
import type { BuildingDetail } from './types'

// North end of Bill Briggs Court on Ross Street, beyond the wide arch: a narrow sash on both
// floors, then a canted bay under a pair of sashes.
// The front follows John Sutton's pictures of 20 December 2016,
// https://www.geograph.org.uk/photo/5231450, and 9 July 2025,
// https://www.geograph.org.uk/photo/8092207, to about half a metre. The wing and the low room
// behind follow the height survey of 2019. Their windows and doors are estimates.
const { wide, deep, wing, low } = plan
const eaves = 5.3,
  ridge = 7.5,
  mid = deep / 2,
  rise = (ridge - eaves) / mid,
  rear = (v: number) => ridge - rise * (v - mid)
const wingEaves = 4.85,
  wingTop = 6.5,
  wingMid = (wing.from + wing.to) / 2,
  wingFall = (wingTop - wingEaves) / (wing.to - wingMid)
const bands: [number, typeof buffBrick][] = [[99, buffBrick]]

function walls(k: Kit, s: Site) {
  side(
    k,
    s,
    P([0, 0]),
    P([wide, 0]),
    {
      tops: eaves,
      bands,
      items: [
        sashOf(3.35, 0.9, 3.42, 4.86, 0.12),
        sashOf(3.35, 0.8, 0.78, 2.2, 0.12),
        ...[8.52, 9.88].map((x) => sashOf(x, 0.9, 3.42, 4.86, 0.12)),
      ],
    },
    (w) => {
      for (const x of [6.4, w - 0.12]) downpipe(k, x, s.grade(x, 0.15), eaves - 0.25, 0.08, '#2c2e31', 0.045)
      rafterFeet(k, 0.3, w - 0.1, eaves - 0.28 * rise - 0.15)
      fitting(k, 5.6, 2, 0.12, 0.2, '#2f2d2b')
      fitting(k, 1.7, 4.9, 0.12, 0.2, '#e6e2d4')
    }
  )
  for (const u of plan.bays) sashBay(k, s, u, plan.bay, 3.02)
  const gable: Vec2[] = [
    [0, eaves],
    [mid, ridge],
    [deep, eaves],
  ]
  side(k, s, P([0, deep]), P([0, 0]), { tops: gable, bands })
  side(k, s, P([wide, 0]), P([wide, deep]), { tops: gable, bands }, (w) =>
    vergeLine(k, [
      [-0.28, eaves - 0.12],
      [mid, ridge + 0.04],
      [w + 0.28, eaves - 0.12],
    ])
  )
  const back = (a: number, b: number, items: Item[]) =>
    side(k, s, P([b, deep]), P([a, deep]), { tops: eaves, bands, items })
  back(wing.to, wide, [sashOf(1.5, 0.9, 0.8, 2.2), sashOf(1.5, 0.9, 3.42, 4.75)])
  back(0, wing.from, [doorOf(1.2), sashOf(1.3, 0.9, 3.42, 4.75)])
}

function westWing(k: Kit, s: Site) {
  const long = wing.end - deep
  const pair = (x: number): Item[] => [sashOf(x, 0.9, 0.8, 2.2), sashOf(x, 0.9, 3.1, 4.4)]
  side(k, s, P([wing.from, wing.end]), P([wing.from, deep]), {
    tops: wingEaves,
    bands,
    items: [...pair(1.6), doorOf(3.6), sashOf(4.4, 0.7, 3.1, 4.4)],
  })
  side(k, s, P([wing.to, deep]), P([wing.to, wing.end]), {
    tops: wingEaves,
    bands,
    items: [...pair(2), sashOf(4.6, 0.9, 0.8, 2.2)],
  })
  side(
    k,
    s,
    P([wing.to, wing.end]),
    P([wing.from, wing.end]),
    {
      tops: [
        [0, wingEaves],
        [wing.to - wingMid, wingTop],
        [wing.to - wing.from, wingEaves],
      ],
      bands,
      items: pair(2.6),
    },
    (w) =>
      vergeLine(k, [
        [-0.22, wingEaves - 0.1],
        [w / 2, wingTop + 0.04],
        [w + 0.22, wingEaves - 0.1],
      ])
  )
  // The roof meets the long slope in two valleys.
  const o = 0.22,
    end = wing.end + 0.1,
    start = mid + (ridge - wingTop) / rise,
    hem = deep + 0.28,
    turn = (wingTop - rear(hem)) / wingFall
  for (const t of [-1, 1]) {
    const u = (d: number) => wingMid + t * d,
      half = wing.to - wingMid + o,
      y = (d: number) => wingTop - wingFall * d
    const slope = (...ring: [Point, Point, Point, Point]) => slates(k, s, blueSlate, wingEaves, ...ring)
    slope(
      at([u(turn), hem], y(turn)),
      at([u(turn), end], y(turn)),
      at([wingMid, end], wingTop),
      at([wingMid, start], wingTop)
    )
    slope(
      at([u(half), deep], y(half)),
      at([u(half), end], y(half)),
      at([u(turn), end], y(turn)),
      at([u(turn), deep], y(turn))
    )
  }
  crestTiles(k, at([wingMid, start], wingTop), at([wingMid, end], wingTop))
  for (const [p, q] of [
    [
      [wing.from, wing.end],
      [wing.from, deep],
    ],
    [
      [wing.to, deep],
      [wing.to, wing.end],
    ],
  ] as [Vec2, Vec2][])
    eavesBoard(k, P(p), P(q), wingEaves, { trim: '#26272a', out: o, drop: o * wingFall })
  // Low room beside the way through the arch.
  const [top, foot] = [3.9, 2.5],
    span = low.end - deep
  side(k, s, P([0, low.end]), P([0, deep]), {
    tops: [
      [0, foot],
      [span, top],
    ],
    bands,
    items: [sashOf(1.5, 0.9, 0.95, 2.1), doorOf(3.7, 2.05)],
  })
  side(k, s, P([low.to, low.end]), P([0, low.end]), { tops: foot, bands, items: [sashOf(1, 0.8, 0.95, 2.1)] })
  side(k, s, P([low.to, deep]), P([low.to, low.end]), {
    tops: [
      [0, top],
      [span, foot],
    ],
    bands,
  })
  const fall = (top - foot) / span
  slates(
    k,
    s,
    blueSlate,
    foot,
    at([-0.08, low.end + 0.2], foot - 0.2 * fall),
    at([low.to + 0.08, low.end + 0.2], foot - 0.2 * fall),
    at([low.to + 0.08, deep], top),
    at([-0.08, deep], top)
  )
  eavesBoard(k, P([low.to, low.end]), P([0, low.end]), foot, { trim: '#26272a', out: 0.2, drop: 0.2 * fall })
  for (const [u, t] of [
    [0, -1],
    [low.to, 1],
  ])
    k.at(u + t * 0.03, 0, 0, 0, () =>
      k.rod(
        ...at([0, deep], top + 0.03),
        ...at([0, low.end + 0.2], foot - 0.2 * fall + 0.03),
        0.04,
        '#4a4d53',
        5
      )
    )
}

export default {
  id: 'w129701102',
  name: '107 to 111 Ross Street',
  partOf: 'w129701099',
  view: [2123.6, 469.2, 2120.5, 459.7, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      westWing(k, s)
      saddle(k, s, {
        u: [0, wide],
        v: [0, deep],
        eaves,
        ridge,
        out: 0.28,
        ends: [0, 0.07],
        paint: blueSlate,
        crest: true,
        gutter: '#3b3d40',
      })
    })
    return true
  },
} satisfies BuildingDetail
