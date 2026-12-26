import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, front, planes, rect, slate, type Light } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'
import { footGault } from './w165370805'

// The gabled house over the river behind 33 Bridge Street, part of the same
// late twentieth-century group as the Warehouse. Its brick gable faces the
// bridge: a stack runs up the middle between two glazed corners, the roof
// comes far out on timber over the river, and a balcony with a round end
// stands on one white column.
// https://commons.wikimedia.org/wiki/File:Cambridge_Quayside_Magdalene_Bridge.jpg (22 June 2011)
// Measured on that picture. Ridge and eaves agree with the 2022 lidar surface.
// The sides away from the river and all of the back are estimates.
const oak = 'matte:#8a6242',
  dark = 'matte:#745039',
  glass = 'glass:#465463',
  white = '#eceae2',
  steel = 'enamel:#3b4148'
const ridge = 9.45,
  pitch = 0.6,
  mid = 2.42,
  /** Edges of the roof beside the front, towards the yard and over the river. */
  verge = { yard: -0.62, river: 6.2 },
  transom = 7.5,
  deck = 5.05,
  /** The balcony runs from the front corner along the river wall. */
  balcony = { from: 0.35, to: 5.2, out: 1.9 }
const slope = (s: number) => ridge - pitch * Math.abs(s - mid)

/** A window of several lights in stained timber. */
function timberLights(k: Kit, l: number, r: number, low: number, high: number, n: number, z = 0) {
  const each = (r - l) / n
  k.box((l + r) / 2, (low + high) / 2, z - 0.05, r - l, high - low, 0.02, glass)
  for (let i = 0; i <= n; i++) k.box(l + i * each, (low + high) / 2, z, 0.09, high - low + 0.09, 0.13, oak)
  for (const y of [low, high]) k.box((l + r) / 2, y, z, r - l, 0.09, 0.125, oak)
}

export default {
  id: 'w165370806',
  name: '33A Bridge Street',
  partOf: 'w165370805',
  view: [-70.6, -651.2, -79.1, -627.2, 6.4],
  wall: footGault,
  roof: slate,
  eaves: 7.3,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const base = k.scope === 'building' ? -0.12 : -1.4,
      F = axes(p[3], p[4]),
      q = p.map(F.local)
    along(k, p[3], p[4], (w) => {
      const wall = ([s, d]: Vec2, [t, e]: Vec2, paint: (run: number) => void) =>
        along(k, [s, -d], [t, -e], paint)
      const L = q[5][1],
        back = L + 0.35,
        side = q[1][0]

      // Gable: brick to the transom, glass above it on both sides of the stack.
      const [cl, cr] = [3.62, w - 0.14]
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, transom],
          [cr, transom],
          [cr, 6.1],
          [cl, 6.1],
          [cl, transom],
          [0, transom],
        ],
        [],
        footGault
      )
      for (const [a, b] of [
        [0.02, 1.95],
        [2.9, w - 0.02],
      ]) {
        const line = [a, b].map((s): Vec2 => [s, slope(s) - 0.18])
        plate(k, [[a, transom], [b, transom], line[1], line[0]], [], glass, -0.09)
        k.box((a + b) / 2, transom + 0.04, -0.02, b - a, 0.13, 0.17, oak)
        strip(k, [a, line[0][1], -0.02], [b, line[1][1], -0.02], 0.13, 0.17, oak)
        for (const s of a < 1 ? [0.06, 1.05] : [3.8, w - 0.06])
          k.box(s, (transom + slope(s) - 0.15) / 2, -0.03, 0.09, slope(s) - 0.15 - transom, 0.14, oak)
      }
      timberLights(k, 3.7, w - 0.1, 6.16, transom - 0.05, 1, -0.05)
      k.box(w - 0.05, 6.8, -0.05, 0.16, 1.5, 0.16, oak)
      k.box((1.95 + 2.9) / 2, (base + 10.6) / 2, -0.26, 0.95, 10.6 - base, 0.7, footGault)
      k.box((1.95 + 2.9) / 2, 10.66, -0.26, 1.05, 0.14, 0.8, footGault)
      k.box((1.95 + 2.9) / 2, 10.76, -0.26, 1.14, 0.08, 0.9, '#5b544b')
      k.cyl((1.95 + 2.9) / 2, 11.2, -0.26, 0.13, 0.16, 0.85, '#b56e4c', 10)

      // River side: brick below, a long timber window under the eaves above the balcony.
      const lights: Light[] = [1.3, 2.7, 4.1].map((x) => ({
        x,
        sill: 0.35,
        w: 1.05,
        h: 2.4,
        plain: true,
        lights: 2,
      }))
      wall([w, 0], [w, L], (run) => {
        front(k, run, base, 4.6, footGault, lights)
        const cuts = [rect(0.12, 5.1, 5.6, 7.05), rect(7.2, 5.6, 11.6, 6.9)]
        plate(k, rect(0, 4.6, run, 7.35), cuts, footGault)
        timberLights(k, 0.16, 5.56, 5.14, 7.0, 6, -0.04)
        timberLights(k, 7.24, 11.56, 5.65, 6.85, 5, -0.04)
        // Boards between the two windows.
        for (let y = 5.16; y < 7; y += 0.2) k.box(6.38, y, 0.02, 1.5, 0.18, 0.05, oak)
        downpipe(k, run - 0.5, base + 1, 7, steel)
      })
      wall([w, L], [q[0][0], q[0][1]], (run) => {
        const m = run - (mid - q[0][0])
        front(k, run, base, 5.6, footGault, [
          { x: 1.7, sill: 3.6, w: 1.2, h: 1.4, plain: true, lights: 2 },
          { x: 4.2, sill: 3.6, w: 1.2, h: 1.4, plain: true, lights: 2 },
        ])
        const edge = (s: number): Vec2 => [q[5][0] - s, slope(q[5][0] - s) - 0.12]
        plate(k, [[0, 5.6], [run, 5.6], edge(run), edge(q[5][0] - mid), edge(0)], [], footGault)
        timberLights(k, m * 0.62, m * 0.62 + 2.1, 6, 7.4, 3, 0.02)
      })
      // Yard side with its short outer part, then the set-back in front of it.
      wall(q[0], q[1], (run) =>
        front(k, run, base, slope(side) - 0.05, footGault, [
          { x: 2, sill: 4.3, w: 1.1, h: 1.4, plain: true, lights: 2 },
          { x: 5.6, sill: 4.3, w: 1.1, h: 1.4, plain: true, lights: 2 },
          { x: 3.8, sill: 1, w: 1.1, h: 1.5, plain: true, lights: 2 },
        ])
      )
      wall(q[1], q[2], (run) => {
        plate(k, rect(0, base, run, slope(side)), [], footGault)
        plate(
          k,
          [
            [0, slope(side) - 0.01],
            [run, slope(side) - 0.01],
            [run, slope(0)],
          ],
          [],
          footGault
        )
        k.box(run / 2, 5.95, 0.02, run - 0.24, 1.1, 0.04, glass)
        for (const s of [0.12, run - 0.12]) k.box(s, 5.95, 0.03, 0.09, 1.2, 0.1, oak)
        for (const y of [5.4, 6.5]) k.box(run / 2, y, 0.03, run - 0.16, 0.09, 0.1, oak)
      })
      wall(q[2], [0, 0], (run) => plate(k, rect(0, base, run, slope(0) - 0.05), [], footGault))

      // Slates over boarded eaves. The near slope steps back beside the yard.
      const near = -0.55,
        notch = q[1][1] - 0.45,
        far = back
      const roofs: Point[][] = [
        [
          at(verge.yard, slope(verge.yard), notch),
          at(verge.yard, slope(verge.yard), near),
          at(mid, ridge, near),
          at(mid, ridge, notch),
        ],
        [
          at(side - 0.35, slope(side - 0.35), far),
          at(side - 0.35, slope(side - 0.35), notch),
          at(mid, ridge, notch),
          at(mid, ridge, far),
        ],
        [
          at(verge.river, slope(verge.river), near),
          at(verge.river, slope(verge.river), far),
          at(mid, ridge, far),
          at(mid, ridge, near),
        ],
      ]
      planes(k, roofs, slate)
      for (const ring of roofs) {
        const low = ring.map(([x, y, z]): Point => [x, y - 0.12, z])
        // Boarding, seen from below.
        for (const [a, b, c] of [
          [0, 2, 1],
          [0, 3, 2],
        ])
          k.tri(low[a], low[b], low[c], 'matte:#8a6446')
      }
      // Bargeboards at both ends and at the step, and boards under the gutters.
      const barge = (s: number, t: number, d: number) =>
        strip(k, [s, slope(s) - 0.12, -d], [t, slope(t) - 0.12, -d], 0.3, 0.07, dark)
      barge(verge.yard, mid, near)
      barge(mid, verge.river, near)
      barge(side - 0.35, verge.yard + 0.05, notch)
      barge(side - 0.35, mid, far)
      barge(mid, verge.river, far)
      const eaves = (s: number, d: number, e: number) => {
        k.box(s, slope(s) - 0.1, -(d + e) / 2, 0.06, 0.2, e - d, dark)
        k.box(s + Math.sign(s - mid) * 0.08, slope(s) - 0.05, -(d + e) / 2, 0.13, 0.11, e - d, steel)
      }
      eaves(verge.yard, near, notch)
      eaves(side - 0.35, notch, far)
      eaves(verge.river, near, far)
      k.box(mid, ridge + 0.02, -(near + far) / 2, 0.22, 0.1, far - near, 'slate:#7d8389')

      // Balcony on its column, with a quarter-round corner towards the bridge.
      const { from, to, out } = balcony,
        r = 1.5,
        n = 6
      const rim: Vec2[] = [
        [w, from],
        ...Array.from({ length: n + 1 }, (_, i): Vec2 => {
          const a = (Math.PI / 2) * (i / n)
          return [w + out - r + r * Math.sin(a), from + r - r * Math.cos(a)]
        }),
        [w + out, to],
        [w, to],
      ]
      const top = rim.map(([s, d]) => at(s, deck, d)),
        under = rim.map(([s, d]) => at(s, deck - 0.34, d))
      for (let i = 2; i < rim.length; i++) {
        k.tri(top[0], top[i - 1], top[i], 'matte:#8d7a62')
        k.tri(under[0], under[i], under[i - 1], dark)
      }
      for (let i = 1; i < rim.length; i++) {
        const [a, b] = [rim[i - 1], rim[i]]
        strip(k, at(a[0], deck - 0.17, a[1]), at(b[0], deck - 0.17, b[1]), 0.36, 0.06, oak)
        for (const y of [0.12, 0.3, 0.48, 0.66, 0.84])
          strip(k, at(a[0], deck + y, a[1]), at(b[0], deck + y, b[1]), 0.022, 0.022, white)
        strip(k, at(a[0], deck + 1.06, a[1]), at(b[0], deck + 1.06, b[1]), 0.06, 0.07, white)
        const run = Math.hypot(b[0] - a[0], b[1] - a[1]),
          posts = Math.max(1, Math.round(run / 0.9))
        for (let j = 1; j <= posts; j++) {
          const t = j / posts
          k.box(a[0] + (b[0] - a[0]) * t, deck + 0.53, -(a[1] + (b[1] - a[1]) * t), 0.05, 1.04, 0.05, white)
        }
      }
      k.cyl(w + 1.05, (base + deck - 0.34) / 2, -1.7, 0.16, 0.16, deck - 0.34 - base, white, 12)
      // The pole which leans out from the balcony.
      k.rod(w + out - 0.2, deck + 0.7, -1.6, w + out + 1.5, deck + 2.3, -1.2, 0.03, white, 6)
    })
    return true
  },
} satisfies BuildingDetail
