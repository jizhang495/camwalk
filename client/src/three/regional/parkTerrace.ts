import type { Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { absolute, rigid, terrain, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import { yawOf } from '../roadPlan'
import { walkHeight } from '../walkHeight'
import { homePlans } from './homePlan'
import { wallFaces } from './laneMasonry'
import {
  behind,
  conifer,
  hedges,
  houseAt,
  leaves,
  onWall,
  parkWay,
  pavement,
  shrubs,
  stretches,
  wall,
  wallLine,
  wallPoints,
} from './parkTerracePlan'
import { hedge } from './placeParts'
import { threshold } from './suburbanHome'

// Everything in front of 5 to 16 Park Street that the house kit cannot say: the old garden wall
// with its rounded top, piers and gates, the planting, the doors to the two passages and the
// painted flank of 14. The photographs are named in parkTerracePlan.ts.
type P = [number, number, number]
const brick = 'stock:#aeb09c',
  moss = 'stock:#8f9272',
  stain = 'stone:#8d9070',
  flags = 'pavement:#cbc5b9',
  iron = 'metal:#232628',
  white = '#efece3',
  blue = 'enamel:#1f3a78',
  gauged = 'stock:#b3a184'
const length = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** Drawn with the stretch of the street that it stands beside. */
export function paintParkTerrace(k: Kit, way: string, segment: number) {
  if (way !== parkWay || segment) return
  pave(k)
  let run = 0
  for (const s of stretches) {
    const points = wallPoints(s),
      high = s.hedge ? 0.5 : wall.h
    for (let i = 1; i < points.length; i++) run = brickwork(k, points[i - 1], points[i], high, run)
    s.piers.forEach((pier, end) => {
      if (!pier) return
      const at = end ? s.to - wall.pier / 2 : s.from + wall.pier / 2
      gatePier(k, onWall(at), yawOf(onWall(at - 0.1), onWall(at + 0.1)))
    })
    // The low wall between 11 and 12 carries a laurel hedge as high as the piers.
    if (s.hedge) hedge(k, behind(points, 0.02), 1.55, 0.62, '#5c7a45')
    const green = hedges.find((h) => h.no === s.no)
    if (green) hedge(k, behind(points, 0.42), green.high, 0.5, green.no === 14 ? '#7a9c4e' : '#5d7b47')
  }
  for (const { hinge, far } of leaves) gate(k, hinge, far)
  fir(k)
  shrubs.forEach(([no, u, v, wide, high], i) => {
    const [x, z] = houseAt(no).at(u, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], wide, high, foliage(['#6c8049', '#587043', '#7c8a50'][i % 3]), {
        seed: i * 1.7,
        cards: Math.round(70 * wide * high),
      })
    )
  })
  passageDoor(k, 13, 5.07, 0.4, 0.17, 2.02, gauged)
  passageDoor(k, 16, 5.3, 0.38, 0.2, 2.02, 'paintedStock:#ece9df')
  flank(k)
  frontDoors(k)
}

/** Flags from the back of the drawn pavement up to the wall, falling to the ground in the first half metre. */
function pave(k: Kit) {
  const strip = (
    near: [Vec2, Vec2],
    far: [Vec2, Vec2],
    from: number,
    to: number,
    start: number,
    out: number
  ) => {
    const corners: { p: P; uv: Vec2 }[] = [near[0], near[1], far[1], far[0]].map((q, i) => {
      const [a, b] = near,
        d = length(a, b)
      const along = ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / d,
        across = ((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / d
      return { p: [q[0], i < 2 ? from : to, q[1]], uv: [start + along, out + Math.abs(across)] }
    })
    for (const face of [
      [0, 1, 2],
      [0, 2, 3],
    ]) {
      const [a, b, c] = face.map((i) => corners[i].p)
      const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
      const [p, q, r] = (up ? face : [face[0], face[2], face[1]]).map((i) => corners[i])
      k.tri(p.p, q.p, r.p, flags, [p.uv, q.uv, r.uv])
    }
  }
  let run = 0
  terrain(k, () => {
    for (let i = 1; i < pavement.length; i++) {
      const [a, b] = [pavement[i - 1], pavement[i]],
        [c, d] = [wallLine[i - 1], wallLine[i]]
      const mix = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      const at = (p: Vec2, q: Vec2, m: number) => mix(p, q, m / length(p, q))
      const [m, n] = [at(a, c, 0.55), at(b, d, 0.55)]
      // The first strip lies hidden under the drawn flags, so no grass shows where the two lines part at a bend.
      strip([at(a, c, -0.35), at(b, d, -0.35)], [a, b], 0.02, 0.045, run, -0.35)
      strip([a, b], [m, n], 0.045, 0.004, run, 0)
      strip([m, n], [c, d], 0.004, 0.004, run, 0.55)
      run += length(a, b)
    }
  })
}

/** Gault wall under a course of rounded bricks, which has gone green. Returns the length built so far. */
function brickwork(k: Kit, a: Vec2, b: Vec2, high: number, run: number) {
  const l = length(a, b),
    n = Math.max(1, Math.round(l / 2.6)),
    w = l / n
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    terrain(k, () =>
      k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yawOf(a, b), () => {
        k.box(0, high / 2 - 0.2, 0, w, high + 0.16, wall.d - 0.012, brick)
        wallFaces(k, w, -0.25, high - 0.11, wall.d, brick, run)
        k.cyl(0, high - 0.115, 0, 0.128, 0.128, w + 0.004, moss, 10, 0, 0, Math.PI / 2)
      })
    )
    run += w
  }
  return run
}
function gatePier(k: Kit, [x, z]: Vec2, yaw: number) {
  const { pier, pierHigh: h } = wall
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, h / 2 - 0.2, 0, pier, h + 0.26, pier, brick)
      k.box(0, h - 0.035, 0, pier + 0.09, 0.075, pier + 0.09, stain)
    })
  )
}
/** Iron gate with plain bars, left open. */
function gate(k: Kit, a: Vec2, b: Vec2) {
  const w = length(a, b),
    h = 1.02,
    n = Math.round(w / 0.115)
  rigid(k, k.ground(...a), () =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      for (const y of [0.13, 0.62, h - 0.03]) k.box(0, y, 0, w, 0.03, 0.014, iron)
      for (const s of [-1, 1]) k.box((s * (w - 0.03)) / 2, h / 2 + 0.03, 0, 0.032, h, 0.032, iron)
      for (let i = 1; i < n; i++) k.box((i / n - 0.5) * w, h / 2 + 0.03, 0, 0.014, h - 0.14, 0.014, iron)
    })
  )
}

/** Spruce with whorls of drooping branches from above the wall to the tip. */
function fir(k: Kit) {
  const {
      at: [x, z],
      h,
      r: reach,
      girth,
    } = conifer,
    r = rng(1117),
    { core, tints, light = 1 } = foliage('#55663f'),
    foot = 2.35,
    edge = (t: number) => reach * (1 - t) ** 0.88 + 0.05
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 1.3, 0, girth * 0.82, girth * 1.1, 2.9, '#5d4c40', 9)
      k.cyl(0, h * 0.5, 0, 0.03, girth * 0.8, h * 0.94, '#5d4c40', 7)
      for (let i = 0; i < 5; i++) {
        const [a, b] = [i / 5, (i + 1) / 5]
        k.cyl(
          0,
          foot + 0.5 + ((h - foot - 0.8) * (a + b)) / 2,
          0,
          edge(b) * 0.4,
          edge(a) * 0.5,
          (h - foot - 0.8) / 5,
          core,
          8
        )
      }
      const put = (p: P, up: P, side: P, l: number, bright: number) =>
        leafCard(
          k,
          (u, along) => [0, 1, 2].map((m) => p[m] + l * (up[m] * along + side[m] * 0.45 * u)) as P,
          tints[Math.floor(r(tints.length))],
          [0.5 * bright * light, 1.1 * bright * light]
        )
      const rings = 27
      for (let j = 0; j < rings; j++) {
        const t = (j + 0.4) / rings,
          y = foot + (h - foot - 0.3) * t,
          d = edge(t),
          arms = Math.max(5, Math.round(12 * Math.sqrt(d / reach)))
        for (let i = 0; i < arms; i++) {
          const a = ((i + (j % 2) * 0.5 + r(0.5)) / arms) * Math.PI * 2,
            [c, s] = [Math.cos(a), Math.sin(a)],
            long = d * (0.82 + r(0.34)),
            n = Math.max(1, Math.round(long / 0.8))
          for (let m = 0; m < n; m++) {
            const f = 1 - m / n,
              out = Math.max(0.05, long * f - 0.62),
              p: P = [c * out, y + 0.4 - 0.16 * (1 - t) * long * f, s * out]
            put(p, [c, 0.1 + 0.5 * t, s], [-s, 0.12 - r(0.24), c], 0.92, 0.85 + 0.3 * f)
            put(p, [c * 0.72, -0.42, s * 0.72], [s * 0.35, 0.8, -c * 0.35], 0.74, 0.65 + 0.2 * f)
          }
        }
      }
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4
        put([0, h - 0.8, 0], [0, 1, 0], [Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6], 0.78, 1.05)
      }
    })
  )
}

/**
 * Boarded and glazed door of a passage to the gardens behind, under a half-round light. The wall of
 * the house is closed behind it, so the frame stands a little proud of the bricks.
 */
function passageDoor(k: Kit, no: number, u: number, r: number, ring: number, spring: number, finish: string) {
  const { at, yaw } = houseAt(no)
  const [x, z] = at(u, 0)
  rigid(k, walkHeight(...at(u, 0.4)), () =>
    k.at(x, 0, z, yaw, () => {
      const arc = (from: number, to: number, z: number, tint: string, steps = 12) => {
        for (let i = 0; i < steps; i++) {
          const [s, t] = [i, i + 1].map((n) => Math.PI - (n * Math.PI) / steps)
          const p = (a: number, d: number): P => [d * Math.cos(a), spring + d * Math.sin(a), z]
          const [m, n] = [(i * Math.PI * to) / steps, ((i + 1) * Math.PI * to) / steps]
          // Turned so that the joints of the bricks point to the middle.
          if (from > 0.01)
            k.tri(p(s, from), p(t, from), p(t, to), tint, [
              [0, m],
              [0, n],
              [to - from, n],
            ])
          k.tri(p(s, from), p(t, to), p(s, to), tint, [
            [0, m],
            [to - from, n],
            [to - from, m],
          ])
        }
      }
      arc(0, r, 0.02, 'glass:#39404a')
      arc(r - 0.045, r + 0.01, 0.036, white)
      arc(r, r + ring, 0.03, finish)
      for (let i = 1; i < 5; i++) {
        const t = (i * Math.PI) / 5
        k.rod(
          0,
          spring + 0.03,
          0.03,
          (r - 0.03) * Math.cos(t),
          spring + (r - 0.03) * Math.sin(t),
          0.03,
          0.011,
          white,
          4
        )
      }
      k.box(0, spring / 2 - 0.03, 0.006, 2 * r, spring + 0.06, 0.03, blue)
      for (const s of [-1, 1]) {
        k.box(s * (r - 0.02), spring / 2 - 0.02, 0.024, 0.055, spring + 0.04, 0.05, white)
        for (const [y, h] of [
          [0.5, 0.62],
          [1.38, 0.86],
        ])
          k.box((s * r) / 2.35, y, 0.026, r * 0.62, h, 0.012, blue)
      }
      k.box(0, spring + 0.015, 0.03, 2 * r, 0.07, 0.055, white)
      k.ball(r - 0.12, 1.02, 0.05, 0.024, 0.024, 0.024, 'metal:#b6975a')
      k.box(0, -0.03, 0.1, 2 * r + 0.1, 0.1, 0.24, 'stone:#a39b8c')
    })
  )
}

const ids = [
  'w100414435',
  'w100414450',
  'w100414448',
  'w100414447',
  'w100414446',
  'w100414444',
  'w100414443',
  'w100414442',
  'w100414441',
  'w100414439',
  'w100414451',
  'w100414454',
]
/** Fanlights with thin bars. Those of 10 and 13 are plain. The others are not all to be seen. */
const fans = [9, 12, 14, 15, 16]
/** What the kit leaves open at the front doors: bars in the fanlights, and wood in all four panels. */
function frontDoors(k: Kit) {
  ids.forEach((id, i) => {
    const plan = homePlans.get(id)?.at(0)
    if (!plan) return
    const { at, yaw } = houseAt(i + 5),
      [x, z] = at(plan.door, 0),
      deep = plan.options.porchSize![1]
    absolute(k, () =>
      k.at(x, plan.datum + threshold(plan), z, yaw, () => {
        if (fans.includes(i + 5)) {
          for (let j = 1; j < 6; j++) {
            const t = (j * Math.PI) / 6,
              [c, s] = [Math.cos(t), Math.sin(t)]
            k.rod(
              0.13 * c,
              2.06 + 0.13 * s,
              0.045 - deep,
              0.5 * c,
              2.06 + 0.47 * s,
              0.045 - deep,
              0.0085,
              white,
              4
            )
          }
          for (let j = 0; j < 6; j++) {
            const [a, b] = [j, j + 1].map((n) => (n * Math.PI) / 6)
            k.rod(
              0.13 * Math.cos(a),
              2.06 + 0.13 * Math.sin(a),
              0.045 - deep,
              0.13 * Math.cos(b),
              2.06 + 0.13 * Math.sin(b),
              0.045 - deep,
              0.0085,
              white,
              4
            )
          }
        }
        // The kit gives every fourth door panes in place of its upper panels.
        if (plan.seed % 4 === 1)
          for (const s of [-1, 1]) {
            k.box(s * 0.203, 1.425, 0.036 - deep, 0.33, 0.9, 0.012, '#0f2145')
            k.box(s * 0.203, 1.425, 0.045 - deep, 0.3, 0.87, 0.012, '#1f3a78')
          }
      })
    )
  })
}

/** The south side of 14 is painted cream above the roof of 13. */
function flank(k: Kit) {
  const [tall, low] = ['w100414439', 'w100414441'].map((id) => homePlans.get(id)?.at(0))
  if (!tall || !low) return
  const { at, wide } = houseAt(14)
  const [e, r, f, s] = [
    low.datum + low.eaves - 0.05,
    low.datum + low.ridge - 0.05,
    tall.datum + tall.eaves - 0.03,
    tall.datum + tall.ridge - 0.03,
  ]
  const deep = tall.depth,
    mid = deep / 2
  const p = (v: number, y: number): P => {
    const [x, z] = at(wide + 0.018, -v)
    return [x, y, z]
  }
  absolute(k, () => {
    for (const [a, b, y0, y1, y2, y3] of [
      [0, mid, e, r, s, f],
      [mid, deep, r, e, f, s],
    ]) {
      const quad: [P, Vec2][] = [
        [p(a, y0), [a, y0]],
        [p(b, y1), [b, y1]],
        [p(b, y2), [b, y2]],
        [p(a, y3), [a, y3]],
      ]
      for (const [i, j, m] of [
        [0, 1, 2],
        [0, 2, 3],
      ])
        k.tri(quad[i][0], quad[j][0], quad[m][0], 'paintedStock:#e2dbc8', [quad[i][1], quad[j][1], quad[m][1]])
    }
  })
}
