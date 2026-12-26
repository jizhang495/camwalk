import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  at,
  brown,
  footway,
  front,
  planes,
  rect,
  shopfront,
  tileOld,
  type Light,
} from '../regional/bridgeLaneParts'
import { joints, office, officeId } from '../regional/bridgeLanePlan'
import { plate, type Point } from '../regional/magdaleneRiver'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 27–28 Bridge Street: brown brick of the twentieth century with bands of dark
// framed windows, a tiled roof to the street and a long range behind it.
// https://commons.wikimedia.org/wiki/File:29_Bridge_Street,_Cambridge.jpg (14 August 2022, its west end)
// https://commons.wikimedia.org/wiki/File:25-26_Bridge_Street,_Cambridge.jpg (14 August 2022, its east end)
// No photograph shows the middle of the front: how the windows divide there is
// an estimate. Roofs follow the 2022 lidar surface, which gives the front 2.3 m
// of the map plot of No. 26. The yard side is an estimate.
const frame = 'enamel:#2d2926',
  concrete = 'stone:#d8cdb4',
  blue = 'enamel:#5a7286',
  top = 9.7

/** A band of narrow lights in dark metal, every other one opening. */
function band(k: Kit, l: number, r: number, sill: number, h: number, count: number) {
  const each = (r - l) / count,
    y = sill + h / 2
  k.box((l + r) / 2, y, -0.12, r - l, h, 0.02, 'glass:#39444f')
  for (let i = 0; i <= count; i++) k.box(l + i * each, y, -0.08, 0.07, h, 0.1, frame)
  for (const s of [-1, 1]) k.box((l + r) / 2, y + s * (h / 2 - 0.03), -0.08, r - l, 0.07, 0.1, frame)
  for (let i = 0; i < count; i++) {
    if (i % 3 === 1) continue
    const x = l + (i + 0.5) * each
    k.box(x, sill + h * 0.62, -0.06, each - 0.08, 0.05, 0.08, frame)
    for (const s of [-1, 1]) k.box(x + s * (each / 2 - 0.06), y, -0.07, 0.04, h - 0.1, 0.07, frame)
  }
  k.box((l + r) / 2, sill - 0.05, 0.02, r - l + 0.1, 0.09, 0.16, '#5b5147')
}

const model: BuildingDetail = {
  id: officeId,
  name: '27–28 Bridge Street',
  view: [-31.4, -602.2, -22.4, -611.7, 4.8],
  wall: brown,
  roof: tileOld,
  eaves: top,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 5) return false
    const base = k.scope === 'building' ? -0.12 : -0.7
    const F = office(),
      { middle, east } = joints()
    along(k, middle[0], east[0], (w) => {
      footway(k, w, 2.2)
      const bands: [number, number][] = [
        [0.55, 4.35],
        [4.95, w - 0.5],
      ]
      const holes = [4.3, 7.1].flatMap((sill) => bands.map(([l, r]) => rect(l, sill, r, sill + 1.56)))
      plate(k, rect(0, 3.4, w, top), holes, brown)
      for (const sill of [4.3, 7.1]) for (const [l, r] of bands) band(k, l, r, sill, 1.56, 6)
      // Buff concrete beam under the eaves, and its end block.
      k.box(w / 2, top - 0.24, 0.1, w + 0.04, 0.46, 0.34, concrete)
      k.box(w / 2, top + 0.02, 0.14, w + 0.08, 0.08, 0.46, 'metal:#6f7476')
      // Recessed entrance on the left, then a blue shop between brick piers.
      plate(k, rect(0, base, w, 3.4), [rect(0.5, 0.2, 1.85, 2.72), rect(2.15, 0.2, w - 0.45, 3.3)], brown)
      k.box(1.17, 1.46, -0.5, 1.35, 2.5, 0.03, 'glass:#2f3a42')
      for (const x of [0.54, 1.17, 1.81]) k.box(x, 1.46, -0.46, 0.07, 2.5, 0.08, frame)
      for (const y of [0.3, 1.2, 2.2, 2.68]) k.box(1.17, y, -0.46, 1.3, 0.08, 0.08, frame)
      for (const s of [0.52, 1.83]) k.box(s, 1.46, -0.25, 0.04, 2.5, 0.48, brown)
      k.box(1.17, 0.16, -0.18, 1.4, 0.14, 0.6, '#c9b04b')
      k.box(1.17, 3.06, 0.05, 1.65, 0.62, 0.12, '#4b3b33')
      k.at(2.15, 0, 0.02, 0, () =>
        shopfront(
          k,
          0,
          w - 2.6,
          0.1,
          blue,
          [
            { l: 0.2, r: 2.1, bays: 2, sill: 0.55 },
            { l: 2.35, r: 3.3, bays: 1, door: true },
            { l: 3.55, r: w - 2.8, bays: 3, sill: 0.55 },
          ],
          { foot: 0.24, head: 2.66, low: 2.74, high: 3.28, panel: 'enamel:#4f6576' }
        )
      )
      planes(
        k,
        [
          [
            at(-0.02, top + 0.02, 0),
            at(w + 0.02, top + 0.02, 0),
            at(w + 0.02, 11.75, 2.1),
            at(-0.02, 11.75, 2.1),
          ],
          [at(-0.02, 11.75, 2.1), at(w + 0.02, 11.75, 2.1), at(w + 0.02, top, 4.3), at(-0.02, top, 4.3)],
        ],
        tileOld
      )
      k.box(w / 2, 11.77, -2.1, w, 0.1, 0.24, 'slate:#8f6f58')
    })
    // The brick gables rise above the tiles and end in a step, as in both photographs.
    const gable = (a: Vec2, b: Vec2, left: boolean) =>
      along(k, a, b, (w) => {
        const q: Vec2[] = [
          [0, base],
          [w, base],
          [w, top + 0.1],
          [4.6, top + 0.1],
          [2.5, 12.1],
          [1.7, 12.1],
          [0, 10.35],
        ]
        const ring = left ? q.map(([s, y]): Vec2 => [w - s, y]).reverse() : q
        plate(k, ring, [], brown)
        for (const z of [-0.3])
          plate(
            k,
            ring
              .slice()
              .reverse()
              .map(([s, y]): Vec2 => [s, Math.max(y, top)]),
            [],
            brown,
            z
          )
        const t = (s: number) => (left ? w - s : s)
        k.box(t(2.1), 12.14, -0.15, 0.84, 0.08, 0.34, concrete)
        k.box(t(0.9), 11.26, -0.15, 2.46, 0.08, 0.34, concrete, 0, 0, (left ? -1 : 1) * Math.atan2(1.75, 1.7))
        k.box(t(3.55), 11.14, -0.15, 2.95, 0.08, 0.34, concrete, 0, 0, (left ? 1 : -1) * Math.atan2(2, 2.1))
      })
    const line = (d: number) => 0.057 * d
    const E = [F.local(east[0]), F.local(east[1]), F.local(p[1]), F.local(p[2])]
    const right = (d: number) => {
      const [a, b] = d < E[1][1] ? [E[0], E[1]] : [E[2], E[3]]
      return a[0] + ((b[0] - a[0]) * (d - a[1])) / (b[1] - a[1])
    }
    const inner = (d: number) => (d < 10.7 ? 0.6 + 0.02 * d : line(d))
    gable(east[0], F.map([right(4.3), 4.3]), false)
    gable(F.map([inner(4.3), 4.3]), middle[0], true)

    /** One stretch of the rear range under a flat roof, or under a ridge along it. */
    const part = (d0: number, d1: number, foot: number, high: number, rise = 0, windows: number[] = []) => {
      const q = [
        [inner(d0), d0],
        [right(d0 + 0.01), d0],
        [right(d1 - 0.01), d1],
        [inner(d1), d1],
      ].map((c) => F.map(c as Vec2))
      const up = ([x, z]: Vec2, h = high): Point => [x, h, z]
      const openings = (w: number): Light[] =>
        windows.flatMap((sill) =>
          Array.from(
            { length: Math.max(1, Math.floor(w / 2.7)) },
            (_, i, a = Math.max(1, Math.floor(w / 2.7))) => ({
              x: (w * (i + 0.5)) / a,
              sill,
              w: 1.3,
              h: 1.35,
              ledge: '#5b5147',
            })
          )
        )
      along(k, q[1], q[2], (w) => front(k, w, foot, high, brown, openings(w)))
      along(k, q[3], q[0], (w) => front(k, w, d0 > 10 ? base : foot, high, brown, d0 > 10 ? openings(w) : []))
      const ends = (a: Vec2, b: Vec2) =>
        along(k, a, b, (w) =>
          plate(
            k,
            [[0, foot], [w, foot], [w, high], ...(rise ? [[w / 2, high + rise] as Vec2] : []), [0, high]],
            [],
            brown
          )
        )
      ends(q[0], q[1])
      ends(q[2], q[3])
      if (!rise) return planes(k, [q.map((c) => up(c))], 'matte:#7d8183')
      const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const [m0, m1] = [mid(q[0], q[1]), mid(q[2], q[3])]
      planes(
        k,
        [
          [up(q[1]), up(q[2]), up(m1, high + rise), up(m0, high + rise)],
          [up(q[3]), up(q[0]), up(m0, high + rise), up(m1, high + rise)],
        ],
        'slate:#8f959b'
      )
    }
    part(4.3, 9.6, base, top)
    part(9.6, 19, base, 12.4, 1.5, [1.1, 4.3, 7.4, 10.2])
    part(19, 24.4, base, 10.4, 0, [1.1, 4.3, 7.4])
    part(24.4, 33.35, base, 7.3, 1, [1.1, 4.3])
    return true
  },
}
export default model
