import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, course, downpipe, plane, side, type Item } from '../regional/catharineParts'
import { door, lights, onEdge, onFront, stack, type Bands, type Opening, type Site } from '../regional/gwydirParts'
import { coat, dim, panel, sheet, type Point } from '../regional/homeFinish'
import { item, P, up } from '../regional/newStreetWorksParts'
import { hallAt, hallId, hedge as hedgeLine, link } from '../regional/newStreetWorksPlan'
import { hedge, pave } from '../regional/placeParts'
import { hang } from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import type { BuildingDetail } from './types'

// Hall of St Matthew's Church, beside the church of 1866, https://britishlistedbuildings.co.uk/101268345
// Grey-brown brick with red bands and arches, steep slates and bright blue woodwork.
// https://www.geograph.org.uk/photo/5913727 (David Hallam-Jones, 27 August 2018, the street side)
// https://www.geograph.org.uk/photo/5913742 (the same day, the gable on St Matthew's Court)
// Plan and roof follow the height survey of 2019. The ridge is drawn between its 6.9 m and the
// 7.5 m of the photographs. The north side, the inside corner of the link and the joint with the
// church are estimates.
const brick = coat('gault:#968568'),
  pale = coat('gault:#ab9d80'),
  red = coat('brick:#c2603f'),
  slate = coat('slate:#5e636d'),
  bands: Bands = [[99, brick]],
  east: Bands = [[99, pale]]
const blue = '#36a0d6',
  eaves = 3.3,
  ridge = 7.25,
  mid = 4.22,
  S = 8.45,
  N = -2.7,
  back = 14.42,
  wall = 1.9
/** Where the north slope grows flatter over the aisle, and the eaves there. */
const bend: Vec2 = [0.55, eaves + (0.55 * (ridge - eaves)) / mid],
  low = 2.8

const bend_ = (v: number): Vec2 => [bend[0], v]

const casement =
  (parts: number, transom?: number): Item['paint'] =>
  (k, o) => {
    lights(k, o, { frame: blue, parts, transom })
    k.box(o.x, o.low - 0.045, 0.03 - o.deep / 2, o.w + 0.1, 0.07, o.deep + 0.08, blue)
  }
/** Blue door on a stone a little above the floor of its opening. */
const leaf = (k: Kit, o: Opening, kind: 'boards' | 'glazed' = 'boards', step = '#a9a397') =>
  door(k, { ...o, low: o.low + 0.014 }, { paint: blue, frame: blue, kind, step })
const redHead = (k: Kit, o: Opening, rise: number, high = 0.3) => archBricks(k, o, rise, red, high, '#d9a48c')
/** Tall narrow light in the gable, on a sill of dark bricks. */
const slim = (x: number, w: number, sill: number, top: number, transom?: number): Item =>
  item(
    x,
    w,
    sill,
    top,
    (k, o) => {
      lights(k, o, { frame: blue, parts: 1, transom })
      redHead(k, o, 0.09, 0.36)
      k.box(o.x, o.low - 0.09, 0.02, o.w + 0.22, 0.16, 0.12, '#5b4b41')
    },
    { arch: 0.09, deep: 0.16 }
  )
const strip = (k: Kit, from: number, to: number, y: number, high = 0.15, out = 0.006) => course(k, from, to, y, y + high, red, out)

/** Notched red bricks under the edge of a roof, along a line in the plane of the wall. */
function notches(k: Kit, line: Vec2[]) {
  for (let i = 1; i < line.length; i++) {
    const [[x, y], [u, v]] = [line[i - 1], line[i]],
      long = Math.hypot(u - x, v - y),
      turn = Math.atan2(v - y, u - x),
      n = Math.round(long / 0.16)
    k.box((x + u) / 2, (y + v) / 2 - 0.05, 0.05, long, 0.1, 0.1, '#6d655c', 0, 0, turn)
    const [nx, ny] = [Math.sin(turn), -Math.cos(turn)].map((c) => c * 0.15)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      k.box(x + (u - x) * t + nx, y + (v - y) * t + ny, 0.022, 0.09, 0.12, 0.05, j % 2 ? '#a9523a' : '#8c4633', 0, 0, turn)
    }
  }
}
const slabs = (k: Kit, s: Site, y: number, ...ring: Point[]) => plane(k, s, slate, y, ...ring)
const gutter = (k: Kit, a: Vec2, b: Vec2, y: number) => {
  const [p, q] = [up(a, y), up(b, y)]
  k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.065, blue, 7)
}

function hall(k: Kit, s: Site) {
  // Lean-to on the street, with six small windows and a door in its south end.
  side(
    k,
    s,
    P([0, 0]),
    P([S, 0]),
    {
      tops: 2.2,
      bands,
      items: [1.12, 2.04, 3.67, 4.62, 6.25, 7.2].map((x) =>
        item(x, 0.5, 1.12, 2.02, (c, o) => {
          lights(c, o, { frame: blue, parts: 1 })
          c.box(o.x, o.low - 0.05, 0.02, o.w + 0.14, 0.08, 0.12, '#6c4b3f')
        })
      ),
    },
    (w) => {
      strip(k, 0, w, 0.86)
      k.box(w / 2, 2.13, 0.05, w + 0.1, 0.13, 0.1, blue)
    }
  )
  const leanTo: Vec2[] = [
    [0, 2.2],
    [wall, 3.42],
  ]
  side(
    k,
    s,
    P([S, 0]),
    P([S, wall]),
    {
      tops: leanTo,
      bands,
      items: [
        item(
          0.92,
          0.86,
          undefined,
          2.28,
          (c, o) => {
            leaf(c, o, 'boards', '#8d857a')
            archBricks(c, o, 0.42, red, 0.25, '#d9a48c')
          },
          { deep: 0.14, arch: 0.42 }
        ),
      ],
    },
    (w) => {
      for (const [a, b] of [
        [0, 0.22],
        [1.62, w],
      ])
        strip(k, a, b, 0.86)
      notches(k, [
        [0, 2.2],
        [w, 3.42],
      ])
      k.box(1.5, 2.62, 0.09, 0.16, 0.24, 0.14, '#d9d4c4')
    }
  )
  side(k, s, P([0, wall]), P([0, 0]), {
    tops: [
      [0, 3.42],
      [wall, 2.2],
    ],
    bands,
  })
  slabs(k, s, 2.2, up([-0.12, -0.16], 2.1), up([S + 0.12, -0.16], 2.1), up([S + 0.12, wall], 3.42), up([-0.12, wall], 3.42))
  gutter(k, [-0.12, -0.21], [S + 0.12, -0.21], 2.12)
  k.box(S / 2, 3.46, -wall + 0.05, S - 0.2, 0.16, 0.05, '#b9bec1', 0.3)
  // West gable, over the lean-to.
  const gable: Vec2[] = [
    [0, eaves],
    [mid, ridge],
    [S, eaves],
  ]
  side(
    k,
    s,
    P([0, wall]),
    P([S, wall]),
    {
      tops: gable,
      bands,
      base: 2.9,
      items: [
        item(
          4.3,
          2.35,
          3.78,
          5.42,
          (c, o) => {
            lights(c, o, { frame: blue, parts: 4, transom: 4.66 })
            c.box(o.x, o.low - 0.04, 0.03, o.w + 0.16, 0.08, 0.16, blue)
            redHead(c, o, 0.12, 0.34)
          },
          { arch: 0.12 }
        ),
        item(
          mid,
          0.46,
          6.02,
          6.72,
          (c, o) => {
            sheet(c, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.09, dim(blue, 0.55))
            for (let i = 0; i < 6; i++) c.box(o.x, o.low + 0.07 + i * 0.105, -0.05, o.w, 0.03, 0.08, blue, 0.5)
            redHead(c, o, 0.05, 0.22)
            c.box(o.x, o.low - 0.06, 0.02, o.w + 0.14, 0.09, 0.1, '#5b4b41')
          },
          { arch: 0.05 }
        ),
      ],
    },
    () => {
      for (const [a, b] of [
        [2.0, 3.05],
        [5.55, 6.4],
      ])
        strip(k, a, b, 5.12)
      notches(k, gable)
      // Worn name stone beside the window.
      k.box(1.95, 4.02, 0.012, 1.3, 0.2, 0.02, '#a08f74')
    }
  )
  // South side to the link: two windows of six panes between piers.
  side(
    k,
    s,
    P([S, wall]),
    P([S, 7.23]),
    {
      tops: eaves,
      bands,
      items: [
        item(1.45, 1.6, 0.95, 3.02, casement(3, 2.35)),
        item(4.1, 1.6, 0.95, 3.02, casement(3, 2.35)),
      ],
    },
    (w) => {
      for (const x of [0.35, 2.78, w - 0.25]) k.box(x, 1.55, 0.05, 0.42, 3.1, 0.1, brick.tint)
      strip(k, 0, w, 3.08, 0.15, 0.005)
      downpipe(k, w - 0.5, s.grade(S + 0.2, -6.8), eaves - 0.2, 0.09, blue, 0.05)
    }
  )
  side(k, s, P([S, 7.23]), P([S, back]), { tops: eaves, bands, base: 2.2 })
  // Gable on St Matthew's Court, with the aisle at its north end.
  const line: Vec2[] = [
    [0, eaves],
    [S - mid, ridge],
    [S - bend[0], bend[1]],
    [S - N, low],
  ]
  side(
    k,
    s,
    P([S, back]),
    P([bend[0], back + 0.036]),
    {
      tops: line.slice(0, 3),
      bands: east,
      items: [
        slim(3.0, 0.62, 2.6, 5.02, 4.05),
        slim(5.5, 0.72, 2.6, 5.12, 4.1),
        slim(4.23, 0.32, 5.62, 6.32),
      ],
    },
    () => {
      const w = S - N
      panel(k, 0, w, s.foot(P([S, back]), P([N, back])), 0.35, 0.004, coat('gault:#6d6453'))
      strip(k, 0, w, 1.98)
      const at = (y: number, gaps: Vec2[]) => {
        // Only where the wall is that high.
        const span = (h: number): Vec2 => [
          ((h - eaves) * (S - mid)) / (ridge - eaves),
          S - mid + ((ridge - h) * mid) / (ridge - eaves),
        ]
        let [from, end] = y + 0.15 < low ? [0, w] : span(y + 0.15)
        from = Math.max(0, from + 0.2)
        for (const [a, b] of gaps) {
          if (a > from) strip(k, from, a, y)
          from = Math.max(from, b)
        }
        if (end - 0.2 > from) strip(k, from, end - 0.2, y)
      }
      strip(k, 0, 2.69, 2.84)
      strip(k, 3.31, 5.14, 2.84)
      strip(k, 5.86, 9, 2.84)
      at(4.72, [
        [2.68, 3.32],
        [5.13, 5.87],
      ])
      at(5.5, [[4.02, 4.44]])
      notches(k, line)
      for (const [x, y] of [
        [2.6, 0.55],
        [7.4, 0.5],
      ])
        k.box(x, y, 0.01, 0.16, 0.24, 0.02, blue)
      k.box(5.2, 0.95, 0.02, 0.24, 0.2, 0.04, '#6a5a4c')
    }
  )
  // The aisle has its own piece of wall, because the roof turns between them.
  const turn = S - bend[0]
  side(k, s, P([bend[0], back + 0.036]), P([N, back + 0.05]), {
    tops: [
      [0, bend[1]],
      [bend[0] - N, low],
    ],
    bands: east,
    phase: turn,
    items: [slim(9.55 - turn, 0.46, 2.2, 2.92)],
  })
  // North side: the aisle in the east, the main eaves in the west.
  side(
    k,
    s,
    P([N, back + 0.05]),
    P([N, 7.33]),
    { tops: low, bands, items: [item(2.2, 1.3, 1.1, 2.2, casement(2)), item(5.2, 1.3, 1.1, 2.2, casement(2))] },
    (w) => {
      strip(k, 0, w, 1.98)
      downpipe(k, 0.32, s.grade(N - 0.2, -back + 0.4), low - 0.12, 0.09, blue, 0.055)
    }
  )
  const inner = low + ((bend[1] - low) * -N) / (bend[0] - N)
  side(k, s, P([N, 7.33]), P([0, 7.33]), {
    tops: [
      [0, low],
      [-N, inner],
    ],
    bands,
    items: [item(1.4, 0.9, undefined, 2.1, (c, o) => leaf(c, o))],
  })
  k.tri(up([0, 7.3], eaves), up(bend_(7.3), bend[1]), up([0, 7.3], inner), 'stock:#8f7f66')
  side(
    k,
    s,
    P([0, 7.34]),
    P([0, wall]),
    { tops: eaves, bands, items: [item(1.5, 1.5, 1.1, 2.9, casement(3, 2.3)), item(4, 1.5, 1.1, 2.9, casement(3, 2.3))] },
    (w) => downpipe(k, w - 0.4, s.grade(-0.2, -2.3), eaves - 0.15, 0.09, blue, 0.05)
  )
  // Roof: the south slope, the north slope with its flatter foot, red crest.
  const [W, E] = [wall - 0.12, back + 0.14]
  const south = (v: number) => hang(up([S, v], eaves), up([mid, v], ridge), 0.24),
    north = (v: number) => hang(up([0, v], eaves), up([mid, v], ridge), 0.24)
  slabs(k, s, eaves, south(W), south(E), up([mid, E], ridge), up([mid, W], ridge))
  slabs(k, s, eaves, north(W), north(7.3), up([mid, 7.3], ridge), up([mid, W], ridge))
  slabs(k, s, eaves, up(bend_(7.3), bend[1]), up(bend_(E), bend[1]), up([mid, E], ridge), up([mid, 7.3], ridge))
  const foot = (v: number) => hang(up([N, v], low), up([bend[0], v], bend[1]), 0.2)
  slabs(k, s, low, foot(7.2), foot(E), up([bend[0], E], bend[1]), up([bend[0], 7.2], bend[1]))
  k.box(bend[0], bend[1] + 0.03, -(7.3 + E) / 2, 0.16, 0.03, E - 7.3, '#c3c8ca', 0, 0, 0.5)
  crestTiles(k, up([mid, W], ridge), up([mid, E], ridge))
  gutter(k, [S + 0.24, W], [S + 0.24, 7.6], eaves - 0.2)
  gutter(k, [-0.24, W], [-0.24, 7.2], eaves - 0.2)
  gutter(k, [N - 0.24, 7.2], [N - 0.24, E], low - 0.1)
  stack(k, { x: 3.62, z: -(back - 0.56), wide: 1.02, long: 1.08, low: 5.6, top: 9.45, pots: 0, brick: coat('gault:#7d6f59') })
}

/** Low link to the church, a small porch on the court, and the joint with the north arm. */
function lowLink(k: Kit, s: Site) {
  const [w, e] = [7.23, back - 0.04],
    m = (w + e) / 2,
    [foot, top] = [2.45, 3.72],
    [a, b] = link.v,
    [end, far] = [link.to, link.end]
  side(
    k,
    s,
    P([S, w]),
    P([end, w]),
    {
      tops: foot,
      bands,
      items: [item(2.1, 2.3, 1.1, 2.24, casement(4)), item(6.6, 2.3, 1.1, 2.24, casement(4))],
    },
    (x) => k.box(x / 2, foot - 0.07, 0.03, x, 0.12, 0.08, dim(blue, 0.9))
  )
  side(
    k,
    s,
    P([end, e]),
    P([S, e]),
    {
      tops: foot,
      bands: east,
      items: [
        item(1.4, 1.02, undefined, 2.12, (c, o) => leaf(c, o, 'boards', '#9a9388'), {
          deep: 0.2,
        }),
      ],
    },
    (x) => {
      strip(k, 2.1, x, 1.98)
      for (const p of [5.1, 7.4]) k.box(p, 1.15, 0.05, 0.34, 2.36, 0.1, brick.tint)
      for (const p of [0.12, 2.75, x - 0.12]) downpipe(k, p, s.grade(end - p, -e + 0.2), foot - 0.1, 0.09, blue, 0.05)
      for (const p of [0.55, 2.25]) panel(k, p - 0.18, p + 0.18, -0.1, foot, 0.006, red)
      // Gablet of the porch with its blue boards.
      const [l, r, high] = [0.05, 2.75, 3.95],
        c = (l + r) / 2
      k.tri([l, foot, 0.004], [r, foot, 0.004], [c, high, 0.004], brick.tint)
      for (const q of [-1, 1]) {
        const long = Math.hypot(c - l + 0.15, high - foot + 0.16)
        k.box(c + (q * (c - l + 0.1)) / 2, (foot + high) / 2 + 0.03, 0.16, long, 0.17, 0.06, blue, 0, 0, -q * Math.atan2(high - foot, c - l))
      }
    }
  )
  const porch = end - 1.4,
    half = 1.45
  for (const q of [-1, 1])
    slabs(k, s, foot, up([porch + q * half, e + 0.2], foot - 0.05), up([porch + q * half, m], foot - 0.05), up([porch, m], 3.98), up([porch, e + 0.2], 3.98))
  const hangs = (v: number, u: number) => up([u, v + Math.sign(v - m) * 0.2], foot - (0.2 * (top - foot)) / (e - m))
  const from = S - 0.55
  slabs(k, s, foot, hangs(w, from), hangs(w, end + 0.1), up([end + 0.1, m], top), up([from, m], top))
  slabs(k, s, foot, hangs(e, from), hangs(e, end + 0.1), up([end + 0.1, m], top), up([from, m], top))
  crestTiles(k, up([from, m], top), up([end + 0.1, m], top))
  gutter(k, [S, w - 0.25], [end, w - 0.25], foot - 0.1)
  gutter(k, [S, e + 0.22], [end - 2.9, e + 0.22], foot - 0.1)
  // South end beside the joint.
  const y = (v: number) => foot + ((top - foot) * (1 - Math.abs(v - m) / (m - w)))
  side(k, s, P([end, w]), P([end, a]), {
    tops: [
      [0, foot],
      [m - w, top],
      [a - w, y(a)],
    ],
    bands,
    items: [item(1.6, 0.95, undefined, 2.1, (c, o) => leaf(c, o, 'glazed'))],
  })
  // The joint runs up to the gable of the church and is a little higher.
  const [high, crest, c] = [2.95, 4.3, (a + b) / 2]
  side(k, s, P([end, a]), P([far, a]), { tops: high, bands, items: [item(1.6, 0.9, 1.2, 2.5, casement(2))] })
  side(k, s, P([far, b]), P([end, b]), { tops: high, bands: east, items: [item(1.7, 0.95, undefined, 2.2, (q, o) => leaf(q, o))] }, (x) =>
    strip(k, 0, Math.min(1.15, x), 1.98)
  )
  side(k, s, P([end, b]), P([end, a]), {
    tops: [
      [0, high],
      [b - c, crest],
      [b - a, high],
    ],
    bands,
    base: 2.4,
  })
  for (const [v, q] of [
    [a, -1],
    [b, 1],
  ]) {
    const out = v + q * 0.2,
      drop = high - (0.2 * (crest - high)) / (b - c)
    slabs(k, s, high, up([end - 0.1, out], drop), up([far, out], drop), up([far, c], crest), up([end - 0.1, c], crest))
    gutter(k, [end - 0.1, out + q * 0.04], [far, out + q * 0.04], drop)
  }
}

export default {
  id: hallId,
  name: 'St Matthew’s Church Hall',
  view: [1376.2, -204.6, 1384.3, -210.4, 3],
  mass: (k, b) => {
    onFront(k, b, 7, (s) => {
      hall(k, s)
      lowLink(k, s)
    })
    if (k.scope === 'district') {
      hedge(k, hedgeLine, 1.6, 0.8, '#6f9450')
      pave(k, [hallAt(-0.3, 0.05), hallAt(-0.3, -2.4), hallAt(9.6, -2.4), hallAt(9.6, 1.9), hallAt(8.4, 1.9), hallAt(8.4, 0.05)], -0.03, 'asphalt:#96928c')
    }
    return true
  },
} satisfies BuildingDetail
