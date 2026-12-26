import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  at,
  black,
  footway,
  front,
  planes,
  rect,
  shopfront,
  sides,
  tiledDormer,
  tileOld,
  wall,
  type Light,
} from '../regional/bridgeLaneParts'
import { joints, tavern, tavernId, way } from '../regional/bridgeLanePlan'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { downpipe, paveWay } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 25 and 26 Bridge Street, Grade II, list entry 1331842: a plastered street
// range of the sixteenth century under old tiles, with a wing of the
// seventeenth behind it and a covered way to the garden at its right end.
// https://commons.wikimedia.org/wiki/File:25-26_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/6674839 (24 September 2019)
// Three tenants followed each other between 2019 and 2026, so the boards stay
// blank. Heights follow the 2022 lidar surface, and so does the west end of the
// front: the map plot is 2.3 m wider. The garden side is an estimate.
const red = 'enamel:#86383a',
  redDark = 'enamel:#743033',
  render = 'matte:#efece2',
  frame = 'enamel:#33383b',
  eaves = 6.8,
  ridge = 9.4
const { l, r, clear, deep } = way

const model: BuildingDetail = {
  id: tavernId,
  name: '25–26 Bridge Street',
  view: [-22.2, -595.4, -14.2, -604.8, 3.6],
  wall: render,
  roof: tileOld,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 8) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    const F = tavern(),
      [d0, d1] = joints().east,
      left = F.local(d0)[0]
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    along(k, p[7], p[0], (w) => {
      footway(k, w, 2.2)
      // Shopfront between fluted pilasters, with the way through at its end.
      shopfront(
        k,
        left,
        l,
        base,
        red,
        [
          { l: 2.95, r: 5.35, bays: 4, sill: 0.62 },
          { l: 5.95, r: 6.95, bays: 1, door: true },
          { l: 7.5, r: 10.3, bays: 5, sill: 0.62 },
        ],
        { foot: 0.02, head: 2.72, low: 2.84, high: 3.72, panel: redDark, cornice: 0.3, dining: true }
      )
      plate(k, rect(l, clear, r, 3.72), [], red)
      plate(k, rect(r, base, w, clear), [], 'stock:#d8cbbd')
      plate(k, rect(r, clear, w, 3.72), [], red)
      k.box((l + w) / 2, 3.28, 0.06, w - l, 0.88, 0.14, red)
      k.box((l + w) / 2, 3.75, 0.15, w - l + 0.04, 0.09, 0.3, red)
      for (const x of [2.5, 5.65, 7.22, 10.55]) {
        k.box(x, 1.4, 0.05, 0.36, 2.72, 0.12, red)
        k.box(x, 0.22, 0.07, 0.42, 0.44, 0.16, redDark)
        for (const t of [-0.09, 0, 0.09]) k.box(x + t, 1.6, 0.115, 0.045, 1.9, 0.015, redDark)
        k.box(x, 3.28, 0.15, 0.38, 0.92, 0.1, red)
        k.box(x, 3.86, 0.16, 0.46, 0.16, 0.36, red)
      }
      // Blank boards in raised mouldings.
      for (const [a, b] of [
        [2.8, 5.35],
        [7.5, 10.25],
        [10.85, w - 0.15],
      ])
        for (const s of sides) {
          k.box((a + b) / 2, 3.28 + s * 0.28, 0.138, b - a, 0.03, 0.02, 'enamel:#b87c74')
          k.box((a + b) / 2 + (s * (b - a)) / 2, 3.28, 0.138, 0.03, 0.56, 0.02, 'enamel:#b87c74')
        }
      // Dark folding windows behind the red frame, and grey awnings.
      for (const [a, b] of [
        [2.95, 5.35],
        [7.5, 10.3],
      ]) {
        const n = Math.round((b - a) / 0.3)
        for (let i = 1; i < n; i++) k.box(a + ((b - a) * i) / n, 1.05, -0.16, 0.025, 0.8, 0.025, black)
        k.box((a + b) / 2, 1.46, -0.16, b - a, 0.035, 0.035, black)
        const q: Point[] = [
          [a - 0.1, 2.3, 1.15],
          [b + 0.1, 2.3, 1.15],
          [b + 0.1, 2.8, 0.14],
          [a - 0.1, 2.8, 0.14],
        ]
        for (const [i, j, m] of [
          [0, 1, 2],
          [0, 2, 3],
          [0, 2, 1],
          [0, 3, 2],
        ])
          k.tri(q[i], q[j], q[m], 'matte:#8f9294')
        k.box((a + b) / 2, 2.2, 1.15, b - a + 0.2, 0.2, 0.012, 'matte:#8f9294')
      }
      // Four steps up to the recessed door.
      for (let i = 0; i < 3; i++)
        k.box(6.45, 0.06 + i * 0.13, 0.12 - i * 0.13, 1.3 - i * 0.06, 0.13, 0.52, 'stone:#a89f8c')
      // Lantern on a scrolled bracket over the door, and the sign bracket.
      k.rod(5.85, 3.2, 0.5, 7.05, 3.2, 0.5, 0.018, black, 5)
      for (const x of [5.85, 7.05]) k.rod(x, 3.2, 0.1, x, 3.2, 0.5, 0.018, black, 5)
      k.cyl(6.45, 3.5, 0.5, 0.17, 0.1, 0.42, 'glass:#a9a391', 6)
      k.cyl(6.45, 3.8, 0.5, 0.04, 0.2, 0.18, black, 6)
      k.rod(6.6, 5.95, 0, 6.6, 5.95, 1.05, 0.02, black, 5)
      k.rod(6.6, 6.2, 0, 6.6, 5.97, 0.9, 0.013, black, 5)
      k.box(6.6, 5.35, 0.62, 0.05, 0.95, 0.42, red)

      // Two dark sashes far apart, the coved cornice and a gutter.
      const lights: Light[] = [5.1, 9.8].map((x) => ({
        x,
        sill: 4.1,
        w: 1.08,
        h: 1.72,
        plain: true,
        ledge: frame,
      }))
      k.at(left, 0, 0, 0, () =>
        front(
          k,
          w - left,
          3.72,
          eaves,
          render,
          lights.map((o) => ({ ...o, x: o.x - left }))
        )
      )
      for (const o of lights) {
        for (const s of sides) {
          k.box(o.x + s * 0.61, o.sill + 0.86, 0.02, 0.14, 1.98, 0.08, frame)
          k.box(o.x, o.sill + 0.86 + s * 0.93, 0.02, 1.1, 0.13, 0.08, frame)
        }
        k.box(o.x, o.sill - 0.14, 0.06, 1.5, 0.07, 0.18, frame)
      }
      const cove = [
        [0, 6.05],
        [0.03, 6.25],
        [0.1, 6.45],
        [0.22, 6.6],
        [0.36, 6.68],
      ]
      for (let i = 1; i < cove.length; i++) {
        const [a, b] = [cove[i - 1], cove[i]]
        k.tri([left, a[1], a[0]], [w, a[1], a[0]], [w, b[1], b[0]], '#f3f1ea')
        k.tri([left, a[1], a[0]], [w, b[1], b[0]], [left, b[1], b[0]], '#f3f1ea')
      }
      k.box((left + w) / 2, 6.73, 0.2, w - left + 0.04, 0.1, 0.42, '#f3f1ea')
      k.box((left + w) / 2, 6.03, 0.03, w - left, 0.06, 0.07, '#f3f1ea')
      downpipe(k, w - 0.1, 3.8, 6.6, black, 0.1)

      // Street range: old tiles with two hipped dormers.
      planes(
        k,
        [
          [
            at(left - 0.05, 6.72, -0.46),
            at(w + 0.03, 6.72, -0.46),
            at(w + 0.03, ridge, 2.2),
            at(left - 0.05, ridge, 2.2),
          ],
          [
            at(left - 0.05, ridge, 2.2),
            at(w + 0.03, ridge, 2.2),
            at(w + 0.03, 6.75, 3.95),
            at(left - 0.05, 6.75, 3.95),
          ],
        ],
        tileOld
      )
      k.box((left + w) / 2, ridge + 0.02, -2.2, w - left, 0.1, 0.24, 'slate:#8f6f58')
      for (const x of [5.05, 9.75])
        tiledDormer(k, x, 7.3, -0.12, 1.5, 1.02, 2, { paint: x > 6 ? frame : '#dcdad2' })
      stack(k, left + 0.55, -1.9, 0.75, 1.3, 8.2, 10.9, 'stock:#cbb39f', 2)
      stack(k, 7.9, -3.2, 1.2, 0.75, 8, 10.6, 'stock:#d8cbbd', 3)

      // Covered way: painted brick, a boarded ceiling and paved ground.
      paveWay(k, l, r, deep, 'flags:#b9b2a4', 0.4)
      along(k, [l, 0], [l, -deep], (run) => plate(k, rect(0, base, run, clear), [], 'paintedStock:#bdbab1'))
      along(k, [r, -3.5], [r, 0], (run) => plate(k, rect(0, base, run, clear), [], 'paintedStock:#bdbab1'))
      k.tri(at(l, clear, 0), at(l, clear, deep), at(r, clear, 3.5), '#8f897c')
      k.tri(at(l, clear, 0), at(r, clear, 3.5), at(r, clear, 0), '#8f897c')
      for (const d of [0.9, 1.9, 2.9]) k.box((l + r) / 2, clear - 0.07, -d, r - l, 0.14, 0.12, '#8a7b68')
      k.box((l + r) / 2, clear - 0.09, -1.4, 0.3, 0.06, 0.14, '!#ffeccb')
    })
    // Ends of the street range, and its back above the way.
    const gable = (a: Vec2, b: Vec2, foot: number, first: boolean) =>
      along(k, a, b, (w) =>
        plate(
          k,
          [
            [0, foot],
            [w, foot],
            [w, first ? eaves : 6.75],
            [first ? w - 2.2 : 2.2, ridge],
            [0, first ? 6.75 : eaves],
          ],
          [],
          'stock:#d8cbbd'
        )
      )
    gable(p[0], F.map([12.47, 3.8]), base, false)
    gable(F.map([left, 3.8]), d0, 3, true)
    along(k, p[1], p[2], (w) => {
      const [a, b] = [F.local(p[1])[0] - r, F.local(p[1])[0] - l]
      plate(k, rect(0, base, a, clear), [], render)
      plate(k, rect(b, base, w, clear), [], render)
      front(k, w, clear, 6.85, render, [{ x: 1.7, sill: 4.2, w: 0.95, h: 1.3, plain: true }])
      k.box((a + b) / 2, clear + 0.1, 0.03, b - a + 0.3, 0.2, 0.1, '#5b5145')
    })

    // Paved garden between the wing and the kitchens of No. 24.
    if (k.scope !== 'building')
      terrain(k, () => k.convexGround([p[1], p[4], p[3], p[2]], -0.036, 'flags:#b9b2a4'))

    // Seventeenth-century wing with its own ridge, then the low rooms at the end.
    const c = [F.local(p[2]), F.local(p[3])],
      mid = 5
    const line = (d: number) => c[0][0] + ((c[1][0] - c[0][0]) * (d - c[0][1])) / (c[1][1] - c[0][1])
    const e0 = 3,
      e1 = 14.9
    planes(
      k,
      [
        [pt(left, 7.35, e1 + 0.1), pt(left, 7.35, e0), pt(mid, 9.2, e0), pt(mid, 9.2, e1 + 0.1)],
        [
          pt(line(e0) + 0.2, 6.45, e0),
          pt(line(e1) + 0.2, 6.45, e1 + 0.1),
          pt(mid, 9.2, e1 + 0.1),
          pt(mid, 9.2, e0),
        ],
      ],
      tileOld
    )
    along(k, p[2], p[3], (w) =>
      front(k, w, base, 6.6, render, [
        { x: 1.8, sill: 1, w: 1.1, h: 1.5, plain: true },
        { x: 5.2, sill: 1, w: 1.1, h: 1.5, plain: true },
        { x: 8.9, sill: 1, w: 1.1, h: 1.5, plain: true },
        { x: 1.8, sill: 4, w: 1, h: 1.35, plain: true },
        { x: 5.2, sill: 4, w: 1, h: 1.35, plain: true },
        { x: 8.9, sill: 4, w: 1, h: 1.35, plain: true },
      ])
    )
    along(k, F.map([line(e1), e1]), F.map([left, e1]), (w) =>
      plate(
        k,
        [
          [0, 5.2],
          [w, 5.2],
          [w, 7.35],
          [w - (mid - left), 9.18],
          [0, 6.55],
        ],
        [],
        render
      )
    )
    const low = [F.map([left, e1]), p[3], p[4], p[5], p[6], d1]
    planes(k, [low.map(([x, z]): Point => [x, 5.75, z])], 'matte:#85898b')
    wall(k, p[3], p[4], base, 5.85, 'stock:#d6d2c4')
    wall(k, p[4], p[5], base, 5.85, 'stock:#d6d2c4', [
      { x: 2, sill: 1, w: 1.1, h: 1.4 },
      { x: 5.4, sill: 1, w: 1.1, h: 1.4 },
      { x: 2, sill: 3.7, w: 1, h: 1.3 },
      { x: 5.4, sill: 3.7, w: 1, h: 1.3 },
    ])
    wall(k, p[5], p[6], base, 5.85, 'stock:#d6d2c4', [
      { x: 2.4, sill: 3.7, w: 1, h: 1.3 },
      { x: 6.4, sill: 3.7, w: 1, h: 1.3 },
    ])
    return true
  },
}
export default model
