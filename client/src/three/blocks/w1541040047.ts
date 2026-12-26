import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  both,
  brickWall,
  flatRoof,
  gable,
  gault,
  light,
  pipe,
  sash,
  slates,
} from '../regional/emmanuelRoadSouth'
import { pots, shaft } from '../regional/jesusLaneHouses'
import { frameOf } from '../regional/solidSpans'
import { slope } from '../regional/wesleyCourt'
import { elevation, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 5 Emmanuel Road, 1826–28 by Charles Humfrey. It was one pavilion of a mews
// and now stands against the south side of the church, behind the forecourt.
// 22 February 2008: https://www.geograph.org.uk/photo/711183
// 3 October 2020: https://www.geograph.org.uk/photo/6939583
// The survey gives a ridge of 5.9 m. The sides and the back are estimates.
const eaves = 5.15,
  ridge = 5.92,
  /** The square bay fills the outline. The gable stands this far behind it. */
  back = 0.9
const dressing = 'stone:#d2c3a2',
  brown = '#5a4330'

function bay(k: Kit, foot: number) {
  // Paired sashes between stone mullions on both floors, brick aprons between.
  const l = -1.3,
    r = 1.12,
    x = (l + r) / 2,
    wide = r - l
  const floors = [
    { low: 0.32, head: 2.2 },
    { low: 2.98, head: 4.5 },
  ]
  k.at(x, 0, 0, 0, () => {
    for (const s of both) {
      k.at((s * wide) / 2, 0, -back / 2, (s * Math.PI) / 2, () => {
        brickWall(
          k,
          back,
          foot,
          4.86,
          floors.map(({ low, head }) => light(0.05 * s, 0.4, low, head, { columns: 1, rows: 1, arch: false }))
        )
        for (const { head } of floors) k.box(0, head + 0.12, -0.02, back, 0.24, 0.12, dressing)
      })
    }
    brickWall(
      k,
      wide,
      foot,
      4.86,
      floors.flatMap(({ low, head }) =>
        both.map((s) =>
          light(s * 0.54, 0.86, low, head, { columns: 1, rows: 1, arch: false, ledge: '#e4e1d7' })
        )
      )
    )
    for (const { low, head } of floors) {
      k.box(0, (low + head) / 2, 0, 0.2, head - low, 0.12, dressing)
      k.box(0, head + 0.12, -0.02, wide + 0.05, 0.24, 0.14, dressing)
      k.box(0, low - 0.05, 0.03, 2.1, 0.1, 0.16, sash)
    }
    // Shaped stone top, a flat pediment with a level piece at each end.
    const y = 4.74,
      peak = 5.38,
      h = wide / 2 + 0.03
    const top: [number, number][] = [
      [-h, y + 0.2],
      [-h + 0.32, y + 0.22],
      [-0.42, peak - 0.13],
      [0, peak],
      [0.42, peak - 0.13],
      [h - 0.32, y + 0.22],
      [h, y + 0.2],
    ]
    for (let i = 1; i < top.length; i++) {
      const [a, b] = [top[i - 1], top[i]]
      const f: Point[] = [
        [a[0], y, 0.05],
        [b[0], y, 0.05],
        [b[0], b[1], 0.05],
        [a[0], a[1], 0.05],
      ]
      k.tri(f[0], f[1], f[2], dressing)
      k.tri(f[0], f[2], f[3], dressing)
      const t = Math.atan2(b[1] - a[1], b[0] - a[0])
      k.box(
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2 + 0.03,
        0.02,
        Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.03,
        0.07,
        0.3,
        '#5e5f5c',
        0,
        0,
        t
      )
      // Lead roof of the bay, back to the gable.
      slope(
        k,
        flatRoof,
        [a[0], a[1] + 0.02, -back - 0.05],
        [b[0], b[1] + 0.02, -back - 0.05],
        [b[0], b[1] + 0.02, 0.05],
        [a[0], a[1] + 0.02, 0.05]
      )
    }
    // Cheeks between the wall heads and the roof.
    for (const s of both) k.box(s * (wide / 2 - 0.04), 4.88, -back / 2, 0.12, 0.2, back, dressing)
  })
}

const model: BuildingDetail = {
  id: 'w1541040047',
  name: '5 Emmanuel Road',
  view: [571, -121.5, 585.4, -117.4, 3],
  wall: gault,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [p0, p1, p2, p3] = site.points,
      at = frameOf(p2, p3)
    const w = Math.hypot(p3[0] - p2[0], p3[1] - p2[1]),
      half = w / 2
    const deep = Math.hypot(p1[0] - p2[0], p1[1] - p2[1])
    const front: [Vec2, Vec2] = [at(-half, -back), at(half, -back)]
    // The gable wall, set back behind the bay, under broad brown verges.
    elevation(k, site, ...front, (wide, base) => {
      brickWall(k, wide, base, eaves)
      gable(k, wide, eaves, ridge, 0)
      const angle = Math.atan2(ridge - eaves, half),
        l = Math.hypot(half, ridge - eaves) + 0.32
      for (const s of both) {
        const u = l / 2 - 0.02
        k.box(
          s * u * Math.cos(angle),
          ridge + 0.02 - u * Math.sin(angle),
          0.26,
          l,
          0.18,
          0.05,
          brown,
          0,
          0,
          -s * angle
        )
        k.box(
          s * u * Math.cos(angle),
          ridge - 0.02 - u * Math.sin(angle),
          0.12,
          l,
          0.03,
          0.3,
          '#7a6148',
          0,
          0,
          -s * angle
        )
      }
      // White gutter pipe across the right-hand side, a white pipe on the wall.
      k.rod(1.15, 4.86, 0.09, half, 4.8, 0.09, 0.045, '#e4e3dc', 8)
      pipe(k, half - 0.12, base, 4.7)
    })
    elevation(k, site, p2, p3, (_, base) => bay(k, base))
    elevation(k, site, front[1], p0, (wide, base) => {
      brickWall(k, wide, base, eaves, [
        light(-2.6, 0.9, 3.2, 4.65),
        light(1.9, 0.9, 3.2, 4.65),
        light(1.9, 0.9, 0.95, 2.45),
      ])
      k.box(0, eaves - 0.04, 0.1, wide, 0.11, 0.2, 'metal:#2c2b29')
      // Side door to the passage, an estimate.
      k.box(-0.6, 1.1, 0.01, 1.06, 2.2, 0.06, sash)
      k.box(-0.6, 1.06, 0.03, 0.88, 2.06, 0.06, '#31403f')
    })
    elevation(k, site, p0, p1, (wide, base) => {
      brickWall(k, wide, base, eaves, [light(0.4, 0.95, 3.2, 4.65), light(-1, 0.95, 0.95, 2.45)])
      gable(k, wide, eaves, ridge, 0)
    })
    elevation(k, site, p1, front[0], (wide, base) => brickWall(k, wide, base, eaves))
    const eave = (u: number, d: number, y: number): Point => {
      const [x, z] = at(u, -d)
      return [x, y, z]
    }
    const out = 0.22,
      low = eaves - out * ((ridge - eaves) / half)
    for (const s of both)
      slope(
        k,
        slates,
        eave(s * (half + out), back - 0.3, low + 0.03),
        eave(s * (half + out), deep + 0.12, low + 0.03),
        eave(0, deep + 0.12, ridge + 0.03),
        eave(0, back - 0.3, ridge + 0.03)
      )
    // Stack on the ridge behind the bay, with red pots and a television mast.
    const [x, z] = at(-0.35, -3.1),
      yaw = Math.atan2(p2[1] - p3[1], p3[0] - p2[0])
    k.at(x, 0, z, yaw, () => {
      shaft(k, 0, 0, 1.05, 0.62, 5, 7.25, 'stock:#dccaa0')
      pots(
        k,
        [
          [-0.28, 0],
          [0.12, 0],
        ],
        7.25,
        '#b4583c',
        0.4
      )
      k.cyl(0.62, 7.7, 0, 0.02, 0.02, 3.2, 'metal:#6d7072', 6)
      for (const [y, l] of [
        [9.1, 0.5],
        [8.85, 0.9],
        [8.6, 0.65],
      ])
        k.box(0.62, y, 0, l, 0.02, 0.02, 'metal:#6d7072')
    })
    return true
  },
}
export default model
