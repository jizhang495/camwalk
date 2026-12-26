import type { Kit } from '../kit'
import { along, both, front, plain, sheet, type Front, type P2, type V3 } from '../regional/castleEndTimber'
import { leaded, louvres, rake } from '../regional/northamptonRange'
import type { BuildingDetail } from './types'

// The squash court of St John's College behind the School of Pythagoras. Two courts
// lie side by side under lead slopes, each with a glazed ridge light. A band of dark
// timber louvres looks over the roofs of a small walled yard on the lawn side.
// https://www.geograph.org.uk/photo/742893 (29 March 2008, from the lawn)
// https://www.geograph.org.uk/photo/2557450 (28 April 2007, from the Cripps roof)
//
// Louvre bays and ridge lights were scaled from the two views, and the roof level
// comes from the 1 m survey. The outline was redrawn in October 2025 and the yard may
// have changed since 2008. The two sides away from the lawn were never photographed:
// their brick, doors and lack of windows are estimates.
//
// The frame is the north-west wall: x from the north corner, z out of the building.
const top = 6.2,
  brick = 'stock:#e9e0c8',
  render = 'plaster:#aeabab',
  stain = 'matte:#3a2a22',
  sheeting = 'metal:#81888c',
  soot = 'stock:#7d7468',
  grey = '#8e9297'

const main: P2[] = [
  [0, 0],
  [19.4, 0],
  [19.36, -11.89],
  [17.8, -11.95],
  [5.72, -11.41],
  [-0.09, -11.39],
]
const yard: P2[] = [
  [17.8, -11.95],
  [17.76, -15.49],
  [13.8, -15.43],
  [13.82, -19.04],
  [5.75, -19.06],
  [5.72, -11.41],
]
const store = 8.25 // west side of the brick store in the corner of the yard

function quad(k: Kit, a: V3, b: V3, c: V3, d: V3, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

function walls({ k, grade }: Front, foot: number) {
  const edge = (w: number) => k.box(w / 2, top - 0.02, -0.12, w + 0.1, 0.09, 0.34, leaded)
  // North-west and south-west: brick over a dark plinth, one pair of doors each
  for (const [i, x, ground] of [
    [0, 2.2, grade(2.2)],
    [1, 9.6, grade(19.7, -9.6)],
  ])
    along(k, main[i], main[i + 1], (w) => {
      const y = Math.max(0, ground) + 0.07
      plain(k, 0, w, foot, top, 0, brick)
      for (const [a, b] of [
        [0, x - 0.8],
        [x + 0.8, w],
      ])
        k.box((a + b) / 2, (foot + 0.72) / 2, 0.012, b - a, 0.72 - foot, 0.024, soot)
      k.box(w / 2, top - 0.17, 0.015, w, 0.2, 0.05, stain)
      edge(w)
      for (const s of both) {
        k.box(x + s * 0.37, y + 1.03, 0.02, 0.72, 2.06, 0.06, stain)
        for (const u of [-0.18, 0, 0.18]) k.box(x + s * 0.37 + u, y + 1.03, 0.052, 0.012, 2, 0.008, '#1d1511')
        k.box(x + s * 0.09, y + 1, 0.075, 0.025, 0.3, 0.05, 'metal:#a9abaa')
        k.box(x + s * 0.77, y + 1.05, 0.03, 0.08, 2.14, 0.09, '#2a1f19')
      }
      k.box(x, y + 2.1, 0.03, 1.62, 0.08, 0.09, '#2a1f19')
      k.box(x, y - 0.06, 0.2, 1.7, 0.12, 0.5, 'stone:#a8a49b')
    })
  // Towards the lawn: louvres under a deep timber fascia, render below
  const band = (a: P2, b: P2, thick: number[]) =>
    along(k, a, b, (w) => {
      plain(k, 0, w, foot, 3.92, 0, render)
      k.box(w / 2, 3.86, 0.05, w, 0.12, 0.12, leaded)
      louvres(k, w, 3.92, 5.74, thick)
      k.box(w / 2, 5.94, -0.02, w, 0.42, 0.18, stain)
      k.box(w / 2, 5.92, 0.072, w, 0.012, 0.008, '#1f1612')
      edge(w)
    })
  band(main[2], main[3], [])
  band(main[3], main[4], [2.9, 8.8])
  band(main[4], main[5], [2.7])
  // Against the Maintenance Department
  along(k, main[5], main[0], (w) => {
    plain(k, 0, w, foot, top, 0, render)
    edge(w)
  })
}

// Lead slopes rise from every side to the foot of the glass.
const court = {
  half: 3.45,
  from: -0.5,
  to: -11.5,
  foot: 1.42,
  a: -3.05,
  b: -9.75,
  low: 6.24,
  base: 6.82,
  apex: 8.28,
}
function ridgeLight(k: Kit, x: number) {
  const { half, from, to, foot, a, b, low, base, apex } = court
  const A: V3[] = [
      [x - half, low, from],
      [x + half, low, from],
      [x + half, low, to],
      [x - half, low, to],
    ],
    B: V3[] = [
      [x - foot, base, a],
      [x + foot, base, a],
      [x + foot, base, b],
      [x - foot, base, b],
    ]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    quad(k, A[i], A[j], B[j], B[i], sheeting)
    k.rod(...A[i], ...B[i], 0.045, 'metal:#90979b', 5)
    // Standing seams
    const n = i % 2 ? 15 : 9
    for (let s = 1; s < n; s++) {
      const t = s / n,
        p = [0, 1, 2].map((m) => A[i][m] + (A[j][m] - A[i][m]) * t) as V3,
        lean = i % 2 ? (p[2] - to) / (from - to) : (p[0] - x + half) / (2 * half)
      const near = i % 2 ? (from - a) / (from - to) : (half - foot) / (2 * half)
      // Seams outside the glass die into the hips.
      const reach = Math.min(1, lean / near, (1 - lean) / near)
      const q: V3 =
        i % 2
          ? [p[0] + (B[i][0] - A[i][0]) * reach, low + (base - low) * reach, p[2]]
          : [p[0], low + (base - low) * reach, p[2] + (B[i][2] - A[i][2]) * reach]
      k.rod(p[0], p[1] + 0.01, p[2], q[0], q[1] + 0.01, q[2], 0.016, 'metal:#90979b', 4)
    }
  }
  const crest = (z: number): V3 => [x, apex, z]
  for (const s of both) {
    const p: V3 = [x + s * foot, base, a],
      q: V3 = [x + s * foot, base, b]
    if (s > 0) quad(k, p, q, crest(b), crest(a), 'enamel:#b4c6c1')
    else quad(k, q, p, crest(a), crest(b), 'enamel:#b4c6c1')
    for (let i = 0; i <= 11; i++) {
      const z = a + ((b - a) * i) / 11
      k.rod(
        x + s * (foot + 0.01),
        base + 0.02,
        z,
        x + s * 0.01,
        apex + 0.02,
        z,
        i % 11 ? 0.018 : 0.045,
        leaded,
        5
      )
    }
    k.rod(x + s * (foot + 0.02), base + 0.02, a, x + s * (foot + 0.02), base + 0.02, b, 0.05, leaded, 5)
  }
  k.rod(x, apex + 0.03, a + 0.05, x, apex + 0.03, b - 0.05, 0.07, leaded, 6)
  // Louvred ends
  for (const [z, turn] of [
    [a, 0],
    [b, Math.PI],
  ])
    k.at(x, 0, z, turn, () => {
      k.tri([-foot, base, -0.06], [foot, base, -0.06], [0, apex, -0.06], 'matte:#120f0d')
      const rise = apex - base
      for (let i = 0; i < 10; i++) {
        const t = (i + 0.4) / 10.5
        k.box(0, base + rise * t, 0, 2 * foot * (1 - t) - 0.06, 0.02, 0.1, 'matte:#4a372b', 0.6)
      }
      for (const s of both) rake(k, [s * foot, base], [0, apex], 0.03, 0.09, 0.09, 'metal:#b9bfc3')
      k.box(0, base, 0.03, 2 * foot, 0.07, 0.1, leaded)
    })
}

function enclosure({ k, grade }: Front, foot: number) {
  // Concrete floor of the yard
  const floor = (...ring: [P2, P2, P2, P2]) => {
    const [a, b, c, d] = ring.map(([x, z]): V3 => [x, 0.24, z])
    quad(k, a, b, c, d, 'flags:#a9a59c')
  }
  floor(yard[5], yard[0], yard[1], [5.73, -15.43])
  floor([5.73, -15.43], yard[2], yard[3], yard[4])

  // Rendered wall on a dark brick foot, with a dark coping
  const high = 2.6
  // The second length runs on into the inner corner. The fourth stops at the store.
  const d = 0.24
  for (const [i, end] of [
    [0, 3.54],
    [1, 3.96 + d],
    [2, 3.61],
    [3, 5.65],
  ])
    along(k, yard[i], yard[i + 1], () => {
      k.box(end / 2, (foot + 0.22) / 2, -d / 2, end, 0.22 - foot, d, soot)
      k.box(end / 2, (0.22 + high) / 2, -d / 2 - 0.015, end, high - 0.22, d - 0.03, render)
      k.box(end / 2, high + 0.035, -d / 2, end + 0.06, 0.07, d + 0.08, 'stone:#6b655d')
    })

  // Brick store with a boarded grey door, its lead roof falling to the lawn
  const roof = 2.98
  along(k, [store, -19.05], yard[4], (w) => {
    const x = 1.35,
      y = Math.max(0, grade(store - x, -19.25)) + 0.06
    plain(k, 0, w, foot, roof, 0, brick)
    k.box(w / 2, roof + 0.02, -0.08, w + 0.12, 0.1, 0.34, leaded)
    k.box(x, y + 1.05, 0.012, 1.24, 2.1, 0.05, grey)
    for (let i = 1; i < 9; i++) k.box(x - 0.62 + i * 0.138, y + 1.05, 0.038, 0.01, 2.06, 0.006, '#6b6f75')
    k.box(x - 0.48, y + 1.32, 0.06, 0.03, 0.22, 0.05, '#26282b')
    k.box(x - 0.48, y + 0.98, 0.045, 0.05, 0.05, 0.02, '#26282b')
    k.box(x, y - 0.05, 0.12, 1.4, 0.1, 0.34, 'stone:#a8a49b')
    k.box(w / 2, foot + (0.12 - foot) / 2, 0.01, w, 0.12 - foot, 0.02, soot)
  })
  along(k, yard[4], yard[5], (w) => {
    plain(k, 0, w, foot, roof + 0.3, 0, brick)
    k.box(w / 2, roof + 0.32, -0.1, w, 0.09, 0.34, leaded)
  })
  along(k, [store, -11.5], [store, -19.05], (w) => {
    sheet(
      k,
      [
        [0, foot],
        [w, foot],
        [w, roof],
        [0, roof + 0.3],
      ],
      0,
      brick
    )
    rake(k, [0, roof + 0.32], [w, roof + 0.02], -0.08, 0.09, 0.26, leaded)
  })
  quad(
    k,
    [5.75, roof + 0.3, -11.42],
    [store, roof + 0.3, -11.45],
    [store, roof, -19.05],
    [5.75, roof, -19.05],
    'metal:#8d9397'
  )
  // Roof light with white edges
  k.box(6.9, roof + 0.3, -15.2, 1.1, 0.2, 1.7, '#dfe0dc')
  k.box(6.9, roof + 0.41, -15.2, 0.94, 0.03, 1.54, 'glass:#8fa0a6')

  // Lean-to against the court: corrugated sheets with three clear strips
  const l = store + 0.02,
    r = 17.62,
    hi: P2 = [-11.75, 3.72],
    lo: P2 = [-14.15, 2.96],
    clear = [10.2, 12.6, 15]
  const strips = [l, ...clear.flatMap((x) => [x - 0.3, x + 0.3]), r]
  for (let i = 1; i < strips.length; i++) {
    const [a, b] = [strips[i - 1], strips[i]],
      tint = i % 2 ? 'matte:#8b7f70' : 'enamel:#b3bcc6'
    quad(k, [b, lo[1], lo[0]], [a, lo[1], lo[0]], [a, hi[1], hi[0]], [b, hi[1], hi[0]], tint)
    quad(
      k,
      [a, lo[1] - 0.03, lo[0]],
      [b, lo[1] - 0.03, lo[0]],
      [b, hi[1] - 0.03, hi[0]],
      [a, hi[1] - 0.03, hi[0]],
      '#5d564c'
    )
    if (i % 2)
      for (let n = Math.round((b - a) / 0.19), j = 0; j < n; j++) {
        const x = a + ((b - a) * (j + 0.5)) / n
        k.rod(x, lo[1] + 0.005, lo[0], x, hi[1] + 0.005, hi[0], 0.03, 'matte:#8b7f70', 5)
      }
  }
  k.box((l + r) / 2, lo[1] - 0.09, lo[0] + 0.03, r - l, 0.12, 0.05, '#3b2a24')
  for (let i = 0; i < 6; i++)
    k.box(l + 0.1 + ((r - l - 0.2) * i) / 5, 1.55, lo[0] + 0.06, 0.09, 2.7, 0.09, '#4a2f28')
  k.box((l + r) / 2, 2.05, -12.2, r - l, 1.9, 0.04, '#d9d2c8')
  // Closed west end of the lean-to
  along(k, [r, hi[0]], [r, lo[0]], (w) =>
    sheet(
      k,
      [
        [0, 0.2],
        [w, 0.2],
        [w, lo[1]],
        [0, hi[1]],
      ],
      0,
      '#d9d2c8'
    )
  )
}

const model: BuildingDetail = {
  id: 'r19691160',
  name: 'Squash Court',
  view: [-266.5, -649.5, -266.8, -659.4, 3.6],
  mass(k, site) {
    front(k, site, 8, 0, (f) => {
      const foot = Math.min(f.base, -0.5)
      walls(f, foot)
      // Lead deck between the slopes, closed to the edge of every wall
      const [a, b, c, , , g] = main.map(([x, z]): V3 => [x, top, z])
      quad(k, a, b, c, g, sheeting)
      for (const x of [8.35, 15.25]) ridgeLight(k, x)
      enclosure(f, foot)
    })
    return true
  },
}
export default model
