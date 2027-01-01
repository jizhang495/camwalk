import type { Vec2 } from '../../../geo'
import type { Point } from '../../blocks/botolphMasonry'
import { bistro } from '../../blocks/displayJoinery'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { boardFence, gravelUV, pave, sheet } from '../placeParts'
import type { Place } from '../placePainters'
import { cycleStand } from '../stEdmundsCycles'
import { boxes, cycles, east, gate, tables, treePot, yaw } from './plans/meadowLarkTerrace'

// The Meadow Lark, Trumpington. Five scalloped parasols and staggered timber
// tubs in Heartwood Inns' December 2026 terrace view. https://meadowlarktrumpington.com/
const oak = '#a47a4e',
  canvas = '#e4cbb0'

function parasol(k: Kit, r: number) {
  k.cyl(0, 1.66, 0, 0.022, 0.024, 1.846, oak, 7)
  k.cyl(0, 2.589, 0, 0.043, 0.066, 0.092, oak, 7)
  const top: Point = [0, 2.55, 0]
  const rim = (i: number, y: number): Point => [
    r * Math.cos((i * Math.PI) / 5),
    y,
    r * Math.sin((i * Math.PI) / 5),
  ]
  for (let i = 0; i < 10; i++) {
    const a = rim(i, 2.085),
      b = rim(i + 1, 2.085)
    const low = rim(i, 2.037),
      high = rim(i + 1, 2.037)
    const mid: Point = [(a[0] + b[0]) / 2, 1.969, (a[2] + b[2]) / 2]
    k.tri(top, b, a, i % 2 ? canvas : '#dcc9ad')
    k.tri(a, b, mid, canvas)
    k.tri(low, a, mid, '#d1b092')
    k.tri(mid, b, high, '#d1b092')
    k.rod(...top, ...a, 0.009, '#f6ead6', 4)
    // Small repeated motifs along the hem without an extra texture.
    for (let j = 0; j < 7; j++) {
      const point = (t: number, h: number): Point => [
        (a[0] * (1 - t) + b[0] * t) * h,
        2.558 - 0.465 * h,
        (a[2] * (1 - t) + b[2] * t) * h,
      ]
      const t = (j + 1) / 8,
        h = j % 2 ? 0.693 : 0.899
      for (const s of [-1, 1])
        k.tri(point(t - 0.093, h), point(t, h + s * 0.079), point(t + 0.093, h), '#ae805d')
    }
  }
}

function tub(k: Kit, i: number) {
  for (let j = 0; j < 3; j++) {
    const tint = ['#967453', '#ac8960', '#98744d'][(i + j) % 3]
    const y = 0.093 + 0.183 * j,
      x = j === 1 ? 0.426 : 0.456,
      z = j === 1 ? 0.387 : 0.35
    k.box(0, y, 0, 2 * x, 0.18, 2 * z, tint)
    for (const s of [-1, 1]) {
      const back = s * (z + 0.004),
        side = s * (x + 0.004)
      sheet(
        k,
        [
          [-x, y - 0.09, back],
          [-x, y + 0.09, back],
          [x, y + 0.09, back],
          [x, y - 0.09, back],
        ],
        'weatheredOak:' + tint
      )
      sheet(
        k,
        [
          [side, y - 0.09, -z],
          [side, y + 0.09, -z],
          [side, y + 0.09, z],
          [side, y - 0.09, z],
        ],
        'weatheredOak:' + tint
      )
    }
  }
  k.box(0, 0.535, 0, 0.754, 0.045, 0.625, '#56412d')
  leafyShrub(k, [0.124, 0.507, 0.023], 0.672, 0.389, foliage(i % 3 ? '#91a348' : '#708f54'), {
    seed: 13 + i,
    size: 0.14,
    cards: 54,
  })
  for (let n = 0; n < 18; n++) {
    const a = (i + n) * 2.39996,
      dx = Math.cos(a),
      dz = Math.sin(a),
      reach = 0.166 + 0.032 * (n % 4)
    k.tri(
      [-0.197 - 0.018 * dz, 0.536, 0.018 * dx],
      [-0.197 + 0.018 * dz, 0.536, -0.018 * dx],
      [-0.197 + reach * dx, 0.827 + 0.077 * (n % 3), reach * dz],
      n % 2 ? '#82933f' : '#a3ae64'
    )
  }
}

export default {
  *paint(k) {
    const stand = ([x, z]: Vec2, draw: () => void) => rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
    pave(
      k,
      [
        gate[0],
        east(-2.46, 5.11),
        east(22.15, 16.344),
        east(22.15, -7.89),
        east(18.362, -7.89),
        east(18.362, -11.89),
        east(13.872, -11.89),
        east(14.26, 0),
        east(0, 0),
      ],
      0.011,
      'aggregate:#8b7d6a',
      gravelUV
    )
    boardFence(k, gate, 2.018, '#a58863')
    stand(cycles, () => k.at(0, 0, 0, Math.PI / 2 + 0.032, () => cycleStand(k, 27, 2)))
    stand(treePot, () => {
      k.cyl(0, 0.213, 0, 0.229, 0.164, 0.441, '#776049', 8)
      k.cyl(0, 0.834, 0, 0.022, 0.037, 1.106, oak, 6)
      leafyShrub(k, [0, 1.135, 0], 0.729, 0.991, foliage('#737c55'), { seed: 26, cards: 82 })
    })
    yield
    for (const { at, r } of tables) {
      stand(at, () => {
        bistro(k, oak, '#69805a')
        parasol(k, r)
      })
      yield
    }
    for (const [i, at] of boxes.entries()) {
      stand(at, () => tub(k, i))
      yield
    }
  },
} satisfies Place
