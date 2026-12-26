import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  at,
  black,
  flatDormer,
  front,
  gault,
  gaultArch,
  gaultDark,
  gauged,
  lining,
  planes,
  rect,
  redTrim,
  slate,
  wall,
  white,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe, paveWay } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 32–36 Thompson's Lane, hostels of Magdalene College. No. 36 is a plain gault
// house of three storeys on the corner side, Grade II. Nos 32–35 are cottages
// of the later nineteenth century with red string courses and dentilled eaves.
// https://www.geograph.org.uk/photo/744003 (22 March 2008)
// https://www.geograph.org.uk/photo/6964241 (5 October 2020)
// https://www.geograph.org.uk/photo/6939654 (3 October 2020)
// https://www.greatercambridgeplanning.org/media/ajqhfgg0/bridge-street.pdf
// Roofs follow the 2022 lidar surface. The openings are read from oblique views,
// and those of the yard side are estimates.
const eaves = 6.3,
  tall = 10.6

const model: BuildingDetail = {
  id: 'w1229099909',
  name: '32–36 Thompson’s Lane',
  view: [22.5, -621.8, 17.7, -613, 3.2],
  wall: gaultDark,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 10) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    // No. 36.
    along(k, p[0], p[1], (w) => {
      const upper = [2.1, 5.3, 8.6],
        doorway = rect(4.05, 0.28, 5.05, 2.55)
      paveWay(k, -0.4, w + 0.4, 0.1, 'flags:#c4bdb0', 1.5)
      front(
        k,
        w,
        base,
        tall,
        gault,
        [
          { x: 1.35, sill: 1.1, w: 1.1, h: 2.15, frame: 'enamel:#28374c' },
          { x: 8.1, sill: 0.85, w: 1.35, h: 1.95, frame: black, ledge: black },
          ...upper.map((x): Light => ({ x, sill: 4.15, w: 0.98, h: 1.8 })),
          ...upper.map((x): Light => ({ x, sill: 7.25, w: 0.95, h: 1.45 })),
        ],
        gaultArch,
        [doorway]
      )
      // A white door set deep in the brick.
      lining(k, doorway, 0, -0.32, gault)
      k.box(4.55, 1.42, -0.32, 1, 2.3, 0.06, '#e4e1d6')
      for (const s of [-1, 1]) k.box(4.55 + s * 0.46, 1.42, -0.27, 0.08, 2.3, 0.08, white)
      gauged(k, { x: 4.55, sill: 0.28, w: 1, h: 2.27 })
      for (const [y, h] of [
        [0.8, 0.62],
        [1.75, 0.86],
      ])
        for (const s of [-1, 1]) k.box(4.55 + s * 0.19, y, -0.285, 0.26, h, 0.015, '#d6d2c5')
      k.box(4.55, 0.22, 0, 1.16, 0.14, 0.66, 'stone:#b9ae99')
      k.box(8.1, 2.98, 0.12, 1.75, 0.12, 0.3, black)
      downpipe(k, 0.1, 0.25, tall - 0.4, black, 0.08)
      downpipe(k, 6.7, 0.25, tall - 0.4, '#dedbd2', 0.08)
      k.box(w / 2, tall + 0.04, -0.12, w + 0.04, 0.09, 0.36, 'stone:#b9ad94')
    })
    const up = ([x, z]: Vec2, h: number): Point => [x, h, z]
    const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const [r0, r1] = [mid(p[9], p[0]), mid(p[8], p[1])]
    planes(
      k,
      [
        [up(p[0], tall - 0.3), up(p[1], tall - 0.3), up(r1, 10.95), up(r0, 10.95)],
        [up(p[8], tall - 0.3), up(p[9], tall - 0.3), up(r0, 10.95), up(r1, 10.95)],
      ],
      slate
    )
    along(k, p[1], p[8], (w) =>
      plate(
        k,
        [
          [0, 5.5],
          [w, 5.5],
          [w, tall],
          [w / 2, 10.96],
          [0, tall],
        ],
        [],
        gault
      )
    )
    along(k, p[9], p[0], (w) =>
      plate(
        k,
        [
          [0, 9.8],
          [w, 9.8],
          [w, tall],
          [w / 2, 10.96],
          [0, tall],
        ],
        [],
        gault
      )
    )
    wall(
      k,
      p[8],
      p[9],
      base,
      tall,
      gault,
      [2.6, 7.2].flatMap((x) => [1.1, 4.2, 7.3].map((sill): Light => ({ x, sill, w: 0.95, h: 1.5 })))
    )

    // Nos 32–35: four cottages in mirrored pairs.
    const F = axes(p[1], p[2]),
      each = F.w / 4
    along(k, p[1], p[2], (w) => {
      const lights: Light[] = []
      for (let i = 0; i < 4; i++) {
        const x = (d: number) => (i % 2 ? (i + 1) * each - d : i * each + d)
        for (const d of [1.35, 4]) {
          lights.push({ x: x(d), sill: 1.05, w: 0.95, h: 1.68, arch: 0.12 })
          lights.push({ x: x(d), sill: 3.72, w: 0.95, h: 1.6, arch: 0.12 })
        }
        const c = x(6.55)
        k.box(c, 1.32, 0.0, 0.92, 2.5, 0.08, black)
        k.box(c, 1.2, 0.035, 0.8, 2.06, 0.05, 'enamel:#252a28')
        for (const s of [-1, 1])
          for (const [y, h] of [
            [0.66, 0.62],
            [1.6, 0.92],
          ])
            k.box(c + s * 0.19, y, 0.065, 0.26, h, 0.015, 'enamel:#313734')
        k.box(c, 2.42, 0.045, 0.76, 0.26, 0.03, 'glass:#47525c')
        k.box(c, 0.13, 0.12, 1, 0.14, 0.3, 'stone:#b9ae99')
        k.box(c, 2.7, 0.012, 1.24, 0.24, 0.02, redTrim)
        flatDormer(k, x(2.7), 7.35, -0.42, 1.2, 1.3, 1.6, 'metal:#8d959b', 2)
      }
      front(k, w, base, eaves, gaultDark, lights, redTrim)
      for (const y of [3.3, 5.62]) k.box(w / 2, y, 0.02, w, 0.14, 0.07, redTrim)
      // Dentils in red brick below the gutter.
      const n = Math.round(w / 0.24)
      for (let i = 0; i < n; i++) k.box((w * (i + 0.5)) / n, eaves - 0.22, 0.04, 0.12, 0.09, 0.1, redTrim)
      k.box(w / 2, eaves - 0.12, 0.06, w, 0.1, 0.15, redTrim)
      k.box(w / 2, eaves - 0.02, 0.12, w, 0.1, 0.18, black)
      for (const x of [each, 3 * each, w - 0.1]) downpipe(k, x, 0.05, eaves - 0.1, black, 0.09)

      // Mansard: a steep front, a shallow top, and the back as the map steps.
      const ridge = 3.4,
        high = 9.75
      planes(
        k,
        [
          [at(0, eaves, -0.12), at(w, eaves, -0.12), at(w, 8.75, 1.3), at(0, 8.75, 1.3)],
          [at(0, 8.75, 1.3), at(w, 8.75, 1.3), at(w, high, ridge), at(0, high, ridge)],
        ],
        slate
      )
      const [a, b] = [F.local(p[7])[0] - 0.12, F.local(p[5])[0] + 0.05]
      const parts: [number, number, number, number][] = [
        [0, a, F.local(p[8])[1], F.local(p[7])[1]],
        [a, b, F.local(p[6])[1], F.local(p[5])[1]],
        [b, w, F.local(p[4])[1], F.local(p[3])[1]],
      ]
      for (const [l, r, d0, d1] of parts)
        planes(k, [[at(l, high, ridge), at(r, high, ridge), at(r, 6, d1 + 0.1), at(l, 6, d0 + 0.1)]], slate)
      // Cheeks where the back steps out.
      const cheek = (x: number, d0: number, d1: number) => {
        const y = (d: number, deep: number) => high - ((high - 6) * (d - ridge)) / (deep - ridge)
        for (const flip of [0, 1]) {
          const q: Point[] = [
            at(x, 5.9, d1),
            at(x, 5.9, d0),
            at(x, 6, d0),
            at(x, high, ridge),
            at(x, y(d1, d1), d1),
          ]
          const f = flip ? q.slice().reverse() : q
          for (let i = 2; i < f.length; i++) k.tri(f[0], f[i - 1], f[i], gaultDark)
        }
      }
      cheek(a, parts[0][3], parts[1][2])
      cheek(b, parts[2][2], parts[1][3])
      for (const x of [0.6, each, 2 * each, 3 * each, w - 0.5])
        stack(k, x, -ridge, 0.7, 1.5, 8.6, 11.5, 'stock:#c6c5bd', 4)
    })
    along(k, p[2], p[3], (w) =>
      plate(
        k,
        [
          [0, 5],
          [w, 5],
          [w, 6],
          [3.4, 9.74],
          [1.3, 8.74],
          [0, eaves],
        ],
        [],
        gaultDark
      )
    )
    for (let i = 3; i < 8; i++)
      along(k, p[i], p[i + 1], (w) => {
        const n = i === 4 || i === 6 ? 0 : Math.round(w / 2.9)
        const lights = Array.from({ length: n }, (_, j) => (w * (j + 0.5)) / n).flatMap((x) =>
          [1, 3.75].map((sill): Light => ({ x, sill, w: 0.92, h: 1.5 }))
        )
        front(k, w, base, 6.05, gaultDark, lights)
      })
    return true
  },
}
export default model
