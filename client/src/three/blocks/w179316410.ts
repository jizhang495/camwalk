import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { leafCard } from '../plants'
import { pitched, stack } from '../regional/placeParts'
import { entrance, run } from './grantchesterCottages'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// Grape House. The shutters, fanlight, vines and pair of end stacks
// are clear across Coton Road in John Sutton’s photograph of April 2020.
// https://www.geograph.org.uk/photo/6441748
// https://historicengland.org.uk/listing/the-list/list-entry/1331092
const brick = 'stock:#e4d5ae'
const slate = 'slate:#665e60'
const joinery = '#eeebe2'
const lead = '#494341'
const depth = 8.588
const eaves = 5.647
const height = 7.529

function sash(k: Kit, x: number, upper: boolean) {
  const y = upper ? 4.243 : 1.738
  const h = upper ? 1.758 : 1.538
  k.box(x, y, 0.009, 1.041, h + 0.112, 0.032, '#685b4b')
  sashWindow(k, x, y, 0.023, 0.983, h, 3, joinery)
  k.box(x, y - h / 2 - 0.062, 0.068, 1.147, 0.086, 0.156, 'stone:#cac3a8')
  if (!upper) return
  for (const s of [-1, 1]) {
    const u = x + s * 0.759
    k.box(u, y, 0.046, 0.459, h + 0.156, 0.067, joinery)
    for (const h of [-0.756, 0, 0.759]) k.box(u, y + h, 0.091, 0.45, 0.058, 0.039, '#d6d4cf')
    for (const side of [-1, 1]) k.box(u + side * 0.196, y, 0.088, 0.04, 1.866, 0.053, '#faf8ed')
  }
}

function vine(k: Kit, x: number, d: number) {
  const stem = '#54432b'
  k.rod(x, 0, 0.086, x + 0.312 * d, 1.683, 0.092, 0.031, stem, 6)
  k.rod(x + 0.312 * d, 1.683, 0.092, x, 2.581, 0.109, 0.027, stem, 5)
  for (const side of [-1, 1]) {
    const u = x + side * 1.231
    k.rod(x, 2.581, 0.109, u, 2.715 + 0.114 * d, 0.132, 0.017, stem, 5)
    k.rod(u, 2.715 + 0.114 * d, 0.132, u + side * 0.368, 3.246, 0.095, 0.012, stem, 4)
    for (let i = 0; i < 9; i++) {
      const a = x + side * i * 0.174,
        b = 2.569 + 0.126 * Math.sin(3 * i + x) + i * 0.036
      leafCard(k, (u, v) => [a + u * 0.161, b + v * 0.199, 0.157 + u * 0.076], i % 2 ? '#819140' : '#697539')
    }
  }
}

function front(k: Kit) {
  for (const x of [3.18, 6.563, 9.975]) sash(k, x, true)
  for (const x of [3.222, 10.044]) sash(k, x, false)
  const x = 6.622
  entrance(k, x, 0.083, '#275843')
  for (const s of [-1, 1]) k.box(x + s * 0.581, 1.294, 0.083, 0.109, 2.501, 0.151, joinery)
  k.box(x, 2.324, 0.027, 0.985, 0.313, 0.068, 'glass:#54595b')
  for (const a of [-0.263, 0, 0.263]) k.box(x + a, 2.327, 0.084, 0.025, 0.322, 0.058, joinery)
  k.box(x, 2.529, 0.128, 1.361, 0.133, 0.267, joinery)
  k.box(x, 2.611, 0.146, 1.462, 0.051, 0.335, 'stone:#c1b79f')
  k.box(11.621, 5.149, 0.101, 0.229, 0.176, 0.184, joinery)
  for (const [x, d] of [
    [1.157, -1],
    [4.667, 1],
    [8.337, -1],
    [11.284, 1],
  ])
    vine(k, x, d)
}

export default {
  id: 'w179316410',
  name: 'Grape House, Grantchester',
  view: [-1717.456, 2562.924, -1722.15, 2542.9, 3.019],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: height - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1722.15, 2542.903) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[5], p[0], (w) => {
        k.box(w / 2, (eaves - 0.56) / 2, -depth / 2, w, eaves + 0.56, depth, brick)
        k.at(w / 2, 0, -depth / 2, 0, () =>
          pitched(k, {
            w: w / 2,
            d: depth / 2,
            hips: [3.089, 3.374],
            eaves,
            ridge: height,
            over: 0.162,
            trim: lead,
            finish: slate,
            wall: brick,
          })
        )
        for (const x of [0.708, w - 0.728]) {
          stack(k, x, -2.063, 5.508, 8.362, brick, 1)
          k.box(x, 7.992, -2.063, 0.739, 0.113, 0.691, 'stock:#b7a279')
        }
        front(k)
        for (const x of [0.05, w - 0.065]) k.cyl(x, 2.734, 0.058, 0.039, 0.039, 5.718, lead, 8)
        // The eastern return in the mapped footprint rises to a lower
        // ridge in the survey. Its western junction is screened.
        k.box(9.146, 2.405, -10.286, 8.045, 5.881, 3.511, brick)
        k.at(9.146, 0, -8.832, Math.PI / 2, () =>
          pitched(k, {
            w: 3.21,
            d: 4.021,
            eaves: 5.337,
            ridge: 6.949,
            over: 0.161,
            trim: lead,
            wall: brick,
            finish: slate,
            hips: [0, 2.053],
          })
        )
        k.at(13.094, 0, -12.057, Math.PI, () => {
          for (const x of [1.562, 4.036, 6.627])
            for (const y of [1.628, 4.146]) plainSash(k, x, y, 0, 0.942, 1.379)
        })
        k.at(4.936, 0, -depth, Math.PI, () => plainSash(k, 2.298, 4.123, 0, 0.939, 1.428))
      })
    )
    return true
  },
} satisfies BuildingDetail
