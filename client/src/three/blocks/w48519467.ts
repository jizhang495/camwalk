import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import {
  door,
  eavesBoard,
  lintel,
  onEdge,
  onFront,
  sash,
  sill,
  stack,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, panel, sheet } from '../regional/homeFinish'
import { at, P } from '../regional/rossParts'
import { crestTiles } from '../regional/schoolCourtParts'
import { corner as plan, cornerId, cornerStep } from '../regional/youngCampusPlan'
import type { BuildingDetail } from './types'

// 78 Young Street, the end of the terrace at Sturton Street. Its corner is cut off, with a sash
// on each floor and a small gable of its own over them that holds a blank stone. The wall to
// Sturton Street has no windows and carries two stacks. Hugh Venables' picture of 12 May 2018
// shows all of this: https://www.geograph.org.uk/photo/5995654
// Levels are those of 76 beside it in regional/streets/w3987020.ts, from the height survey of
// 2019. The windows and the door at the back are estimates.
const gault = coat('gault:#b9ab84'),
  red = coat('brick:#a8573c'),
  slate = coat('slate:#5b5c60')
const eaves = 5.43,
  ridge = 7.4,
  crown = plan.front + 4,
  pace = (ridge - eaves) / (crown - plan.front),
  roof = (v: number) => (v < crown ? eaves + (v - plan.front) * pace : ridge - (v - crown) * pace)
const bands: Bands = [
  [2.24, gault],
  [2.39, red],
  [3.2, gault],
  [3.42, red],
  [5, gault],
  [5.15, red],
  [99, gault],
]
const white = '#f0efea',
  bare = 'render:#cdb281',
  gutter = '#24262a'

/** White sash of two lights under a white head with notched ends. */
const window = (mid: number, w: number, low: number, top: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 2 })
    // Curtains drawn to one side.
    sheet(k, o.x - w / 2 + 0.07, o.x - w / 2 + 0.25, low + 0.07, top - 0.07, -0.052, '#b9bdb6')
    k.box(o.x, top + 0.17, 0.012, w + 0.42, 0.24, 0.045, '#eeece4')
    k.box(o.x, top + 0.03, 0.012, w + 0.26, 0.06, 0.044, '#e6e4db')
    sill(k, o, '#e8e5da', 0.08, 0.1, 0.13)
  },
})
const plainWindow = (mid: number, w: number, low: number, top: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.09,
  paint: (k, o) => {
    sash(k, o, { frame: white })
    lintel(k, o, bare, 0.22, 0.1, 0)
    sill(k, o, '#cfc6ad')
  },
})

function walls(k: Kit, s: Site) {
  const { front, back, party, cut, side: foot, step, wing, stacks } = plan
  side(
    k,
    s,
    P(cut[0]),
    P([party, front]),
    {
      tops: eaves,
      bands,
      items: [
        window(1.42, 0.95, 0.55, 2.4),
        window(1.42, 0.9, 3.55, 5.1),
        {
          from: 3.72,
          to: 4.57,
          top: 2.4,
          deep: 0.12,
          paint: (k, o) => {
            door(k, o, { paint: '#eceae2', frame: white, over: 0.36, kind: 'glazed' })
            lintel(k, o, bare, 0.22, 0.12, 0)
            k.box(o.x + 0.02, o.low + 1.0, -0.055, 0.24, 0.045, 0.02, '#8d9092')
          },
        },
      ],
    },
    (w) => {
      // Dentils in two rows under the gutter.
      for (const [y, high, out] of [
        [5.2, 0.05, 0.035],
        [5.35, 0.09, 0.075],
      ])
        k.box(w / 2, y, out / 2, w, high, out, '#a8573c')
      for (let x = 0.08; x < w; x += 0.225) k.box(x, 5.265, 0.03, 0.11, 0.08, 0.06, dim('#a8573c', 0.85))
    }
  )
  eavesBoard(k, P([cut[0][0] + 0.12, front]), P([party, front]), eaves, {
    trim: white,
    gutter,
    out: 0.16,
    drop: 0.02,
  })
  // The cut corner and its gable.
  const shoulder = 6.55,
    peak = 7.4,
    wide = Math.hypot(cut[0][0] - cut[1][0], cut[0][1] - cut[1][1])
  const line: Vec2[] = [
    [0, shoulder],
    [wide / 2, peak],
    [wide, shoulder],
  ]
  side(
    k,
    s,
    P(cut[1]),
    P(cut[0]),
    { tops: line, bands, items: [window(wide / 2, 1, 0.55, 2.4), window(wide / 2, 0.98, 3.55, 5.1)] },
    () => {
      const mid = wide / 2
      k.box(mid, 6.3, 0.012, 0.94, 0.56, 0.024, '#a8573c')
      k.box(mid, 6.3, 0.02, 0.72, 0.36, 0.03, '#c9b78f')
      for (const [x, y] of [
        [-0.33, -0.15],
        [0.33, -0.15],
        [-0.33, 0.15],
        [0.33, 0.15],
      ])
        k.box(mid + x, 6.3 + y, 0.034, 0.08, 0.08, 0.008, '#a8573c')
      const turn = Math.atan2(peak - shoulder, mid),
        long = Math.hypot(peak - shoulder, mid)
      for (const t of [-1, 1]) {
        k.box(
          mid + (t * mid) / 2,
          (peak + shoulder) / 2 + 0.05,
          -0.1,
          long + 0.12,
          0.08,
          0.36,
          '#9c927a',
          0,
          0,
          -t * turn
        )
        k.box(mid + t * (mid + 0.02), shoulder - 0.03, 0.02, 0.2, 0.16, 0.16, '#a59a80')
      }
      k.box(mid, peak + 0.12, -0.1, 0.17, 0.2, 0.2, '#b3a98f')
      k.cyl(mid, peak + 0.29, -0.1, 0.05, 0.09, 0.16, '#b3a98f', 8)
    }
  )
  // Back of that gable, and its return over the front.
  const inner = [cut[0], cut[1]].map(([u, v]): Vec2 => [u + 0.17, v + 0.171])
  onEdge(k, P(inner[0]), P(inner[1]), (w) => {
    panel(k, 0, w, 5.4, shoulder, 0, gault)
    k.tri([0, shoulder, 0], [w, shoulder, 0], [w / 2, peak, 0], 'gault:#b9ab84')
  })
  onEdge(k, P(cut[0]), P([inner[0][0], cut[0][1]]), (w) => panel(k, 0, w, eaves, shoulder, 0, gault))
  onEdge(k, P([inner[0][0], cut[0][1]]), P(inner[0]), (w) => panel(k, 0, w, eaves - 0.05, shoulder, 0, gault))

  // The wall to Sturton Street in two parts, the back one a little behind the front one.
  const wall = (a: Vec2, b: Vec2, tops: Vec2[], fittings?: (w: number) => void) => {
    side(k, s, P(a), P(b), { tops, bands }, (w) => {
      for (let i = 1; i < tops.length; i++) {
        const [p, q] = [tops[i - 1], tops[i]],
          long = Math.hypot(q[0] - p[0], q[1] - p[1]),
          turn = Math.atan2(q[1] - p[1], q[0] - p[0])
        k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 0.02, -0.11, long, 0.09, 0.32, '#a0957b', 0, 0, turn)
        // Inner face of the parapet over the slates.
        k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 0.2, -0.13, long, 0.36, 0.22, '#a79a74', 0, 0, turn)
      }
      fittings?.(w)
    })
  }
  const from = cut[1],
    whole = Math.hypot(1.75 - from[0], 8 - from[1]),
    deepAt = (d: number) => from[1] + (d * (8 - from[1])) / whole
  const top = (d: number) => Math.max(roof(deepAt(d)) + 0.24, d < 0.85 ? shoulder : 0)
  const peakAt = ((crown - from[1]) * whole) / (8 - from[1])
  const chimney = (k: Kit, x: number, wide: number, high: number) =>
    stack(k, {
      x,
      z: -0.3,
      wide: 0.6,
      long: wide,
      low: 5.2,
      top: high,
      pots: 2,
      brick: gault,
      clay: '#b98b5e',
      across: true,
      tall: 0.42,
    })
  wall(
    cornerStep[0],
    from,
    [0, step.at - peakAt, step.at - 0.84, step.at - 0.82, step.at].map((x): Vec2 => [x, top(step.at - x)]),
    (w) => {
      k.at(0, 0, 0.012, 0, () => chimney(k, w - stacks[0][0], stacks[0][1], 9.35))
      k.box(w - 0.95, 1.95, 0.03, 0.95, 0.42, 0.05, '#1d2023')
      sheet(k, w - 1.36, w - 0.54, 2.09, 2.11, 0.057, '#b9bcbc')
      sheet(k, w - 1.36, w - 0.54, 1.79, 1.81, 0.057, '#b9bcbc')
      k.cyl(w - 0.7, 3.05, 0.05, 0.04, 0.05, 0.1, '#2b2c2e', 6)
    }
  )
  onEdge(k, P(cornerStep[1]), P(cornerStep[0]), (w) => panel(k, 0, w, -0.5, top(step.at) - 0.02, 0, gault))
  const rest = whole - step.at
  wall(
    foot,
    cornerStep[1],
    [0, rest].map((x): Vec2 => [x, top(whole - x)]),
    (w) => {
      chimney(k, whole - stacks[1][0], stacks[1][1], 8.9)
      downpipe(k, 0.14, s.grade(1.6, -8), 5.5, 0.06, '#33312f')
      // Satellite dish.
      k.rod(0.75, 2.62, 0, 0.75, 2.7, 0.24, 0.018, '#4a4c4e', 6)
      k.at(0.75, 2.75, 0.27, -0.35, () => k.cyl(0, 0, 0, 0.29, 0.26, 0.05, '#2d2f31', 14, Math.PI / 2 - 0.2))
    }
  )
  // The back, and the rear wing under one slope against the party wall.
  side(k, s, P([wing.u[0], back]), P([foot[0], back]), {
    tops: roof(back),
    bands: [[99, gault]],
    items: [plainWindow(0.5, 0.62, 3.4, 4.8)],
  })
  const [near, far] = [4.9, 6]
  side(k, s, P([wing.u[0], wing.end]), P([wing.u[0], back]), {
    tops: near,
    bands: [[99, gault]],
    items: [
      plainWindow(0.95, 0.95, 0.95, 2.2),
      {
        from: 2.1,
        to: 2.95,
        top: 2.1,
        deep: 0.1,
        paint: (k, o) => {
          door(k, o, { paint: '#e6e5df', frame: white, kind: 'glazed' })
          lintel(k, o, bare, 0.22, 0.1, 0)
        },
      },
      plainWindow(1.7, 0.85, 3.15, 4.45),
    ],
  })
  side(
    k,
    s,
    P([party - 0.01, wing.end]),
    P([wing.u[0], wing.end]),
    {
      tops: [
        [0, far],
        [party - wing.u[0] - 0.01, near],
      ],
      bands: [[99, gault]],
      items: [plainWindow(1.2, 0.9, 0.95, 2.2)],
    },
    (w) => downpipe(k, w - 0.12, s.grade(3, -wing.end - 0.2), near - 0.1)
  )
  onEdge(k, P([party - 0.01, back - 0.6]), P([party - 0.01, wing.end]), (w) =>
    panel(k, 0, w, 2.4, far, 0, gault)
  )
}

function roofs(k: Kit, s: Site) {
  const { front, back, party, cut, side: foot, wing } = plan
  const edge = (v: number): number =>
    cut[1][0] + 0.1 + ((foot[0] - cut[1][0]) * (v - cut[1][1])) / (foot[1] - cut[1][1])
  plane(
    k,
    s,
    slate,
    eaves,
    at([cut[0][0] + 0.02, front - 0.17], roof(front - 0.17)),
    at([party, front - 0.17], roof(front - 0.17)),
    at([party, crown], ridge),
    at([edge(crown), crown], ridge),
    at([cut[1][0] + 0.05, cut[1][1]], roof(cut[1][1]))
  )
  const low = roof(back + 0.18)
  plane(
    k,
    s,
    slate,
    low,
    at([foot[0], back + 0.18], low),
    at([party, back + 0.18], low),
    at([party, crown], ridge),
    at([edge(crown), crown], ridge)
  )
  eavesBoard(k, P([wing.u[0], back]), P([foot[0], back]), roof(back), {
    trim: white,
    gutter,
    out: 0.16,
    drop: 0.08,
  })
  crestTiles(k, at([edge(crown), crown], ridge), at([party, crown], ridge))
  // One slope over the wing.
  const [a, b] = [wing.u[0] - 0.16, party],
    fall = (6 - 4.9) / (party - wing.u[0])
  plane(
    k,
    s,
    slate,
    4.9,
    at([a, wing.end + 0.1], 4.9 - 0.16 * fall),
    at([a, back - 0.05], 4.9 - 0.16 * fall),
    at([b, back - 0.05], 6),
    at([b, wing.end + 0.1], 6)
  )
  eavesBoard(k, P([wing.u[0], wing.end]), P([wing.u[0], back]), 4.9, {
    trim: white,
    gutter,
    out: 0.15,
    drop: 0.08,
  })
}

export default {
  id: cornerId,
  name: '78 Young Street',
  view: [1464.2, -314.3, 1459.6, -309.2, 3.6],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => {
      walls(k, s)
      roofs(k, s)
    })
    return true
  },
} satisfies BuildingDetail
