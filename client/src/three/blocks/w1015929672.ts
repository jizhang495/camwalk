import type { Vec2 } from '../../geo'
import { leafyShrub, foliage } from '../plants'
import type { Kit } from '../kit'
import { coat, creeper, dim, on, panel, sheet, slope, type Point } from '../regional/defrevilleParts'
import { beam, grounds, lining, onSite, planks } from '../regional/kimberleyCornerParts'
import type { BuildingDetail } from './types'

// Seven old garages beside The Studio, Aylestone Road: boarded doors in faded colours
// between yellow brick piers, under one low roof covered in moss.
// Seen on 13 December 2015: https://www.geograph.org.uk/photo/6025514 (Hugh Venables,
// CC BY-SA 2.0). The De Freville Conservation Area Appraisal of May 2020 says that they
// had been sold for conversion. Their present state is unknown, so this is the one of 2015.
const long = 20.3,
  deep = 5.42,
  front = 2.42,
  back = 3.1
const brick = coat('gault:#b7a477')
/** Colours of the doors from the east end. Ivy covers most of the first and part of the fourth. */
const doors = ['#a08a58', '#8e5c54', '#93a898', '#b08a90', '#adbac4', '#8f897c', '#9c8088']
const bay = long / doors.length,
  half = 1.17,
  head = 2.16

function fronts(k: Kit) {
  on(k, [0, 0], [long, 0], () => {
    let from = 0
    doors.forEach((tint, i) => {
      const x = (i + 0.5) * bay
      panel(k, from, x - half, -0.16, front, 0, brick)
      from = x + half
      sheet(k, x - half, x + half, -0.1, head, -0.11, '#262523')
      for (const s of [-1, 1])
        k.at(x + (s * half) / 2, 0, -0.09, 0, () => {
          planks(k, [-half / 2 + 0.012, half / 2 - 0.012], [0.05, head], 0, tint, { pitch: 0.15, dark: 0.7 })
          // Worn boards at the foot and dark strap hinges.
          k.box(0, 0.12, 0.004, half - 0.04, 0.12, 0.012, dim(tint, 0.72))
          for (const y of [0.42, 1.78]) k.box(s * 0.26, y, 0.012, 0.5, 0.04, 0.016, '#3a3734')
        })
      k.box(x, 1.12, -0.06, 0.1, 0.14, 0.04, '#33332f')
      k.box(x, (head + front) / 2, -0.05, 2 * half, front - head, 0.12, '#4d463c')
      for (const s of [-1, 1]) k.box(x + s * half, head / 2, -0.05, 0.06, head, 0.1, dim(tint, 0.6))
    })
    panel(k, from, long, -0.16, front, 0, brick)
  })
}

const model: BuildingDetail = {
  id: 'w1015929672',
  name: 'Garages beside The Studio',
  partOf: 'w170216452',
  view: [1023.4, -957.9, 1016.8, -949.1, 1.5],
  wall: 'stock:#c4b083',
  roof: 'slate:#6f7a3e',
  roofRise: 0.6,
  eaves: front,
  mass(k) {
    onSite(k, 'garages', () => {
      fronts(k)
      const sideOf = (a: Vec2, b: Vec2, tops: Vec2) =>
        on(k, a, b, (l) => {
          panel(k, 0, l, -0.16, Math.min(...tops), 0, brick)
          const [p, q] = tops
          const tip: Point[] =
            p > q
              ? [
                  [0, q, 0],
                  [l, q, 0],
                  [0, p, 0],
                ]
              : [
                  [0, p, 0],
                  [l, p, 0],
                  [l, q, 0],
                ]
          if (Math.abs(p - q) > 0.01)
            k.tri(tip[0], tip[1], tip[2], brick.tint, undefined, [brick.gain, brick.gain, brick.gain])
        })
      sideOf([0, deep], [0, 0], [back, front])
      sideOf([long, 0], [long, deep], [front, back])
      sideOf([long, deep], [0, deep], [back, back])
      // Corrugated sheets under thick moss, with a dark edge.
      const fall = (back - front) / deep,
        o = 0.28
      const at = (u: number, v: number): Point => [u, front + 0.06 + v * fall, -v]
      const n = 14
      for (let i = 0; i < n; i++) {
        const [a, b] = [-0.15 + ((long + 0.3) * i) / n, -0.15 + ((long + 0.3) * (i + 1)) / n]
        slope(k, [at(a, -o), at(b, -o), at(b, deep + 0.15), at(a, deep + 0.15)], {
          tint: 'grass:' + ['#8fa33e', '#82963b', '#9aaa45', '#7a8b3a'][(i * 3) % 4],
          gain: 1,
          scale: 1,
        })
      }
      lining(
        k,
        [at(-0.15, -o), at(long + 0.15, -o), at(long + 0.15, deep + 0.15), at(-0.15, deep + 0.15)].map(
          ([x, y, z]): Point => [x, y - 0.09, z]
        ),
        '#4a4640'
      )
      for (let u = 0; u <= long; u += 0.34) beam(k, at(u, -o), at(u, deep * 0.42), 0.05, 0.07, '#6f7b3b')
      k.box(long / 2, front - 0.05, o - 0.01, long + 0.3, 0.12, 0.05, '#38342f')
      k.box(long / 2, front - 0.1, o + 0.05, long + 0.3, 0.07, 0.1, '#4a4c4a')
      for (const u of [-0.15, long + 0.15]) beam(k, at(u, -o), at(u, deep + 0.15), 0.12, 0.05, '#4a463f')
      k.cyl(long + 0.02, front / 2, 0.12, 0.035, 0.035, front, '#8b8f90', 8)
      // Ivy over the east end and down one pier.
      const ivy = ['#7d9c58', '#6a8a49', '#8dac66', '#728f50']
      k.at(0, 0, 0.02, 0, () => {
        creeper(
          k,
          [
            [0.1, 0.5],
            [0.3, 1.5],
            [1, 2.05],
            [3.3, 2.15],
          ],
          0.9,
          230,
          ivy,
          0.34,
          0.12
        )
        const x = 3.92 * bay
        creeper(
          k,
          [
            [x, 0.1],
            [x + 0.05, 1.1],
            [x - 0.05, 2.05],
          ],
          0.7,
          170,
          ivy,
          0.32,
          0.08
        )
      })
      leafyShrub(k, [0.7, front, -0.9], 2.6, 1.1, foliage('#7d9a55'), { seed: 3 })
    })
    grounds(k, 'garages', {
      boards: '#b09a58',
      paving: [
        {
          ring: [
            [0, -1.1],
            [long, -1.1],
            [long, 0],
            [0, 0],
          ],
          finish: 'grass:#7d8a4c',
        },
        {
          ring: [
            [0, -4.6],
            [long, -4.7],
            [long, -1.1],
            [0, -1.1],
          ],
          finish: 'aggregate:#8f8a78',
          y: -0.02,
        },
      ],
      shrubs: [
        { at: [8.6, -0.35], wide: 1.7, high: 0.6, tint: '#6d8a3f' },
        { at: [6.4, -0.3], wide: 1.3, high: 0.35, tint: '#7f9a48' },
        { at: [-1, -0.9], wide: 2, high: 1.9, tint: '#6a8a3c' },
      ],
    })
    return true
  },
}
export default model
