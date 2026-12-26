import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, downpipe, plane, side, type Item } from '../regional/catharineParts'
import { door, onEdge, onFront, sash, sill, stack, type Bands, type Site } from '../regional/gwydirParts'
import { coat, dim, panel } from '../regional/homeFinish'
import { at, hang, P, slates, vergeLine } from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import { albert as plan, albertId } from '../regional/youngCampusPlan'
import type { BuildingDetail } from './types'

// Albert House at the corner of Young Street and Sturton Street: a house of two storeys with a
// wing behind it, a yard with walls, and a lower building with its own roof at the back. The
// shape and the heights of all parts are measured in the height survey of 2019. No picture of the
// walls with a date could be used, so brick, windows and doors are estimates after the houses of
// the same age on Sturton Street.
const gault = coat('gault:#c2ae7c'),
  slate = coat('slate:#5a5c62')
const bands: Bands = [[99, gault]]
const white = '#eeece4',
  gutter = '#26282a'
const window = (mid: number, w: number, low: number, top: number, lights = 2): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.1,
  arch: 0.08,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights, rows: 1 })
    archBricks(k, o, 0.08, coat('gault:#cdbb8c'))
    sill(k, o, '#d5cdb6')
  },
})
const entrance = (mid: number, w: number, top: number, paint: string, over = 0.36): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep: 0.14,
  arch: 0.08,
  paint: (k, o) => {
    door(k, { ...o, low: o.low + 0.012 }, { paint, frame: white, over, kind: over ? 'panels' : 'boards' })
    archBricks(k, o, 0.08, coat('gault:#cdbb8c'))
  },
})
/** Projecting course between the floors. */
const string = (k: Kit, w: number, y = 2.95) => k.box(w / 2, y, 0.015, w, 0.1, 0.05, dim('#c2ae7c', 0.92))
const southEaves = 5.6,
  northEaves = 6.05,
  top = 7.8,
  wingEaves = 4.9,
  wingTop = 5.95

function house(k: Kit, s: Site) {
  const { house: h, wing: w } = plan,
    [l, r] = h.u,
    [f, b] = h.v
  side(
    k,
    s,
    P([l, f]),
    P([r, f]),
    {
      tops: southEaves,
      bands,
      items: [
        window(1.65, 1.05, 0.8, 2.45),
        entrance(4.3, 1, 2.45, '#26384d'),
        window(6.95, 1.05, 0.8, 2.45),
        ...[1.65, 4.3, 6.95].map((x) => window(x, 0.98, 3.5, 5)),
      ],
    },
    (w) => {
      string(k, w)
      k.box(w / 2, southEaves - 0.14, 0.03, w, 0.12, 0.06, '#b3a070')
      downpipe(k, w - 0.16, s.grade(r, -f + 0.2), southEaves - 0.1)
    }
  )
  // The wall to Sturton Street is one plane from the gable to the end of the wing.
  const gable: Vec2[] = [
    [0, southEaves],
    [h.ridge - f, top],
    [b - f, northEaves],
    [b - f + 0.001, wingEaves],
    [w.end - f, wingEaves],
  ]
  side(
    k,
    s,
    P([r, f]),
    P([r, w.end]),
    {
      tops: gable,
      bands,
      items: [
        window(1.75, 0.98, 0.85, 2.4),
        window(4.6, 0.98, 0.85, 2.4),
        window(3.2, 0.9, 3.5, 4.95),
        window(8.6, 0.95, 0.9, 2.3),
        window(8.6, 0.9, 3.2, 4.5),
      ],
    },
    (w) => {
      string(k, w)
      vergeLine(k, gable.slice(0, 3), white)
    }
  )
  const west: Vec2[] = [
    [0, northEaves],
    [b - h.ridge, top],
    [b - f, southEaves],
  ]
  side(k, s, P([l, b]), P([l, f]), { tops: west, bands }, () => vergeLine(k, west, white))
  side(k, s, P([w.u[0], b]), P([l, b]), {
    tops: northEaves,
    bands,
    items: [
      window(1.35, 0.9, 3.6, 5),
      window(3.4, 0.9, 3.6, 5),
      window(1.5, 1, 0.9, 2.35),
      entrance(3.5, 0.9, 2.15, '#e8e6de', 0),
    ],
  })
  side(
    k,
    s,
    P([w.u[0], w.end]),
    P([w.u[0], b]),
    {
      tops: wingEaves,
      bands,
      items: [window(1.2, 0.95, 0.9, 2.3), entrance(3.3, 0.9, 2.15, '#26384d', 0), window(2.4, 0.9, 3.2, 4.5)],
    },
    () => downpipe(k, 0.15, s.grade(w.u[0], -w.end), wingEaves - 0.1)
  )
  const end: Vec2[] = [
    [0, wingEaves],
    [(r - w.u[0]) / 2, wingTop],
    [r - w.u[0], wingEaves],
  ]
  side(k, s, P([r, w.end]), P([w.u[0], w.end]), { tops: end, bands, items: [window(1.9, 0.9, 3.2, 4.4)] }, () =>
    vergeLine(k, end, white)
  )

  // Roof of the house: the back slope is shorter, with its eaves higher.
  for (const [e, y, t] of [
    [f, southEaves, -1],
    [b, northEaves, 1],
  ]) {
    const [L, R] = [l - 0.1, r + 0.1]
    const A = hang(at([L, e], y), at([L, h.ridge], top), 0.2),
      B = hang(at([R, e], y), at([R, h.ridge], top), 0.2)
    slates(k, s, slate, y, A, B, at([R, h.ridge], top), at([L, h.ridge], top))
    const wide = t < 0 ? R - L : w.u[0] - L
    k.box(L + wide / 2, y - 0.17, -e - t * 0.1, wide, 0.12, 0.2, white)
    k.box(L + wide / 2, y - 0.12, -e - t * 0.24, wide, 0.09, 0.1, gutter)
  }
  crestTiles(k, at([l - 0.1, h.ridge], top), at([r + 0.1, h.ridge], top))
  onEdge(k, P([r, b]), P([w.u[0], b]), (x) => panel(k, 0, x, wingEaves - 0.1, northEaves, 0, gault))
  // Roof of the wing, from the back wall of the house.
  const mid = (w.u[0] + r) / 2
  for (const u of [w.u[0], r]) {
    const A = hang(at([u, b - 0.02], wingEaves), at([mid, b - 0.02], wingTop), 0.18),
      B = hang(at([u, w.end + 0.1], wingEaves), at([mid, w.end + 0.1], wingTop), 0.18)
    slates(k, s, slate, wingEaves, A, B, at([mid, w.end + 0.1], wingTop), at([mid, b - 0.02], wingTop))
    k.rod(A[0], A[1] - 0.04, A[2], B[0], B[1] - 0.04, B[2], 0.055, gutter, 6)
  }
  crestTiles(k, at([mid, b], wingTop), at([mid, w.end + 0.1], wingTop))
  for (const x of [l + 0.42, r - 0.42])
    stack(k, {
      x,
      z: -h.ridge,
      long: 1.15,
      wide: 0.56,
      low: 7,
      top: 8.95,
      pots: 3,
      brick: gault,
      clay: '#b98b5e',
    })
}
function rear(k: Kit, s: Site) {
  const { back: h } = plan,
    [l, r] = h.u,
    [f, b] = h.v,
    [low, high] = [4.5, 6.6]
  const face = (w: number): Vec2[] => [
    [0, low],
    [w / 2, high],
    [w, low],
  ]
  const wide = r - l
  side(
    k,
    s,
    P([l, f]),
    P([r, f]),
    {
      tops: face(wide),
      bands,
      items: [
        entrance(2.1, 0.95, 2.15, '#3b4a3f', 0),
        window(5.2, 1.1, 0.95, 2.35),
        window(3.87, 0.95, 3.3, 4.6),
      ],
    },
    () => vergeLine(k, face(wide), white)
  )
  side(
    k,
    s,
    P([r, f]),
    P([r, b]),
    { tops: low, bands, items: [1.5, 3.75, 6].map((x) => window(x, 1.05, 1.1, 2.6)) },
    (w) => downpipe(k, w - 0.2, s.grade(r + 0.2, -b), low - 0.1)
  )
  side(k, s, P([r, b]), P([l, b]), { tops: face(wide), bands, items: [window(3.87, 0.95, 3.3, 4.6)] }, () =>
    vergeLine(k, face(wide), white)
  )
  side(k, s, P([l, b]), P([l, f]), { tops: low, bands, items: [2, 5.5].map((x) => window(x, 1.05, 1.1, 2.6)) })
  const mid = (l + r) / 2
  for (const u of [l, r]) {
    const A = hang(at([u, f - 0.1], low), at([mid, f - 0.1], high), 0.2),
      B = hang(at([u, b + 0.1], low), at([mid, b + 0.1], high), 0.2)
    slates(k, s, slate, low, A, B, at([mid, b + 0.1], high), at([mid, f - 0.1], high))
    k.rod(A[0], A[1] - 0.04, A[2], B[0], B[1] - 0.04, B[2], 0.055, gutter, 6)
  }
  crestTiles(k, at([mid, f - 0.1], high), at([mid, b + 0.1], high))
}
/** Garden walls with a coping on edge, a boarded door to the lane on the west. */
function yard(k: Kit, s: Site) {
  const { house: h, wing: w, back, wall, high } = plan
  const run = (a: Vec2, b: Vec2) => {
    for (const [p, q] of [
      [a, b],
      [b, a],
    ]) {
      const long = Math.hypot(q[0] - p[0], q[1] - p[1]),
        out: Vec2 = [((q[1] - p[1]) / long) * (wall / 2), (-(q[0] - p[0]) / long) * (wall / 2)]
      const [A, B] = [p, q].map(([u, v]): Vec2 => [u + out[0], v + out[1]])
      const foot = Math.min(s.foot(P(A), P(B)), -0.1)
      onEdge(k, P(B), P([q[0] - out[0], q[1] - out[1]]), (x) => panel(k, 0, x, foot, high - 0.08, 0, gault))
      onEdge(k, P(A), P(B), (x) => {
        panel(k, 0, x, foot, high - 0.08, 0, gault)
        k.box(x / 2, high - 0.04, -wall / 2, x + 0.04, 0.085, wall + 0.07, '#a4936a')
      })
    }
  }
  const inner = w.u[1] - wall / 2
  run([inner, w.end + 0.01], [inner, back.v[0] + 0.3])
  run([0.5, h.v[1] + 0.01], [0.9, back.v[0] - 0.01])
}

export default {
  id: albertId,
  name: 'Albert House, Young Street',
  view: [1472.6, -314.2, 1466.2, -319.8, 4],
  mass: (k, b) => {
    onFront(k, b, 0, (s) => {
      house(k, s)
      rear(k, s)
      yard(k, s)
    })
    return true
  },
} satisfies BuildingDetail
