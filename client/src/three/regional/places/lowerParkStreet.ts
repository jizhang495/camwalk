import type { Vec2 } from '../../../geo'
import { bin } from '../devonshireParts'
import { kerbside } from '../kerbside'
import { heritageLamp } from '../lowerPark'
import { bikes as drawBikes, column as greyColumn, parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import {
  bikes,
  bins,
  blocks,
  cars,
  cobbles,
  column,
  corner,
  cornerKerb,
  cycleSign,
  edges,
  lamp,
  lines,
  open,
  playground,
  way,
  zigzag,
} from './plans/lowerParkStreet'

// The road, its tarmac pavements and the things that stand on them. plans/lowerParkStreet.ts has the sources.
const sides = { [-1]: kerbOf(edges[-1], open[-1], []), 1: kerbOf(edges[1], open[1], []) }
const tarmac = 'asphalt:#aeaaa2',
  yellow = 'marking:#cbb057'

/** A painted line on the road in short pieces, which follow the ground. */
function marking(k: Parameters<typeof pave>[0], [a, b]: [Vec2, Vec2], wide: number, y: number, finish: string) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(-(b[1] - a[1]) / l) * (wide / 2), ((b[0] - a[0]) / l) * (wide / 2)],
    n = Math.ceil(l / 1.2)
  const mix = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  for (let i = 0; i < n; i++) {
    const [p, q] = [mix(i / n), mix((i + 1) / n)]
    pave(
      k,
      [
        [p[0] - u, p[1] - v],
        [q[0] - u, q[1] - v],
        [q[0] + u, q[1] + v],
        [p[0] + u, p[1] + v],
      ],
      y,
      finish
    )
  }
}

export default {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, sides[-1])
    kerbside(k, f, index, section, 1, sides[1])
    if (index === 0) kerbMarks(k, way, edges, lines, [], sides)
  },
  *paint(k) {
    pave(k, blocks, 0.006, 'herringbone:#b3a199')
    pave(k, corner, 0.02, tarmac)
    pave(k, cobbles, 0.064, 'cobble:#cdbda6')
    along(k, cornerKerb, 0.6, (size) => k.box(0, -0.03, 0, size + 0.03, 0.11, 0.13, 'stone:#b2ada3'))
    zigzag.slice(1).forEach((p, i) => marking(k, [zigzag[i], p], 0.1, -0.002, yellow))
    yield
    pave(k, playground, 0.006, 'asphalt:#a5a29b')
    yield
    drawBikes(k, bikes)
    parked(k, cars)
    yield
    for (const { at, yaw } of bins)
      stand(k, at, yaw, () => {
        bin(k, 0, 0, 'enamel:#1f57a8', 0, 1.25, 1.95)
        for (const s of [-1, 1]) k.box(s * 0.62, 1.05, 0, 0.05, 0.1, 0.12, '#17181a')
      })
    heritageLamp(k, lamp)
    yield
    greyColumn(k, column.at, column.yaw, column.high)
    // Blue sign of the cycle route, with a white bicycle and an arrow.
    stand(k, cycleSign.at, cycleSign.yaw, () => {
      const white = '#e9ebe8'
      k.cyl(0, 1.3, 0, 0.036, 0.036, 2.7, 'metal:#232628', 8)
      k.box(0, 2.42, 0.045, 0.62, 0.32, 0.014, white)
      k.box(0, 2.42, 0.05, 0.59, 0.29, 0.014, 'enamel:#1d4f9b')
      const z = 0.06
      for (const x of [-0.2, 0])
        for (let i = 0; i < 10; i++) {
          const [a, b] = [i, i + 1].map((n) => (n * Math.PI) / 5)
          k.rod(
            x + 0.065 * Math.cos(a),
            2.39 + 0.065 * Math.sin(a),
            z,
            x + 0.065 * Math.cos(b),
            2.39 + 0.065 * Math.sin(b),
            z,
            0.007,
            white,
            4
          )
        }
      for (const [a, b, c, d] of [
        [-0.2, 2.39, -0.15, 2.47],
        [-0.15, 2.47, -0.03, 2.47],
        [-0.15, 2.47, -0.1, 2.39],
        [-0.1, 2.39, -0.03, 2.47],
        [0, 2.39, -0.04, 2.5],
        [0.11, 2.36, 0.23, 2.48],
        [0.23, 2.48, 0.15, 2.48],
        [0.23, 2.48, 0.23, 2.4],
      ])
        k.rod(a, b, z, c, d, z, 0.008, white, 4)
    })
  },
} satisfies Place
