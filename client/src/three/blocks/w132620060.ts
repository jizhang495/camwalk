import type { Vec2 } from '../../geo'
import type { Plane } from '../regional/homePlan'
import {
  brick,
  cover,
  eaves,
  holes,
  onParade,
  pane,
  pipe,
  pitch,
  ridge,
  roofs,
  size,
  stack,
  wall,
  type Pane,
} from '../regional/cromwellShops'
import { sheet } from '../regional/homeFinish'
import { slope } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// 31 and 33 Cromwell Road, two houses at the north end of the shops, under the same roof. Windows,
// low bays and white doors follow the edge of https://www.geograph.org.uk/photo/7960360 (17 January
// 2025), where 33 is half hidden by a tree. It repeats 31 the other way round. Back an estimate.
const wide = 11.76,
  { deep, eaves: e, over } = size,
  half = deep / 2,
  white = '#e9e8e2'
const mirror = (list: Pane[]) => [...list, ...list.map((p) => ({ ...p, x: wide - p.x }))]
const upper = mirror([
  { x: 1.85, w: 1.7, low: 3.98, h: 1.28, posts: [0.33, 0.67] },
  { x: 4.75, w: 0.85, low: 3.98, h: 1.28 },
])
const doors = [4.75, wide - 4.75]
const hip: Plane = [-pitch, 0, e + pitch * wide]

const houses: BuildingDetail = {
  id: 'w132620060',
  name: '31 and 33 Cromwell Road',
  aliases: ['31 Cromwell Road', '33 Cromwell Road'],
  view: [2005.7, 225.5, 1997, 222, 2.8],
  mass(k, b) {
    onParade(k, b, [1995.1, 229.7], [1998, 218.3], (bed) => {
      wall(bed, [0, 0], [wide, 0], {
        brick,
        under: e,
        openings: [...holes(upper), ...doors.map((x) => ({ x, w: 1, low: 0.05, top: 2.15, deep: 0.1 }))],
        detail: (w) => {
          for (const one of upper) pane(k, one)
          for (const x of doors)
            k.at(x, 0, 0, 0, () => {
              // White door with a glazed panel in a white surround under a flat hood.
              sheet(k, -0.5, 0.5, 0.05, 2.15, -0.09, '#e6e8ea')
              k.box(0.1, 1.45, -0.075, 0.42, 0.9, 0.02, 'glass:#5a666d')
              k.box(0.36, 1, -0.05, 0.03, 0.14, 0.05, 'metal:#9a9d9e')
              for (const s of [-1, 1]) k.box(s * 0.56, 1.12, 0.05, 0.13, 2.24, 0.16, white)
              k.box(0, 2.27, 0.2, 1.4, 0.14, 0.5, white)
              k.box(0, 0, 0.16, 1.2, 0.14, 0.4, 'stone:#a39d92')
            })
          for (const x of [2.25, wide - 2.25]) bay(x)
          pipe(k, wide / 2, e - 0.2)
          eaves(k, 0, w + over)
        },
      })
      // Shallow square bay with a tiled lean-to roof.
      const bay = (x: number) => {
        const [w, out] = [2.7, 0.55]
        k.box(x, 0.35, out / 2, w, 1, out, 'brick:#8d5b47')
        k.at(x, 0, out + 0.05, 0, () => pane(k, { x: 0, w, low: 0.88, h: 1.35, posts: [0.25, 0.5, 0.75], bar: 0.72 }))
        for (const s of [-1, 1]) {
          k.box(x + s * (w / 2 - 0.02), 1.55, out / 2, 0.05, 1.36, out - 0.02, white)
        }
        k.box(x, 2.28, out / 2 + 0.05, w + 0.2, 0.1, out + 0.2, white)
        const lean: Plane = [0, 0.75, 2.88]
        slope(bed, [[x - w / 2 - 0.14, -out - 0.2], [x + w / 2 + 0.14, -out - 0.2], [x + w / 2 + 0.14, 0], [x - w / 2 - 0.14, 0]], lean, cover)
        for (const s of [-1, 1]) {
          const u = x + s * (w / 2 + 0.12)
          k.tri([u, 2.31, 0], [u, 2.31, out + 0.2], [u, 2.87, 0], white)
        }
      }
      wall(bed, [wide, 0], [wide, deep], {
        brick,
        under: e,
        openings: holes([{ x: 4.6, w: 0.6, low: 4.1, h: 1.1 }]),
        detail: (w) => {
          pane(k, { x: 4.6, w: 0.6, low: 4.1, h: 1.1 })
          eaves(k, -over, w + over)
        },
      })
      const back = mirror([{ x: 1.6, w: 1.5, low: 4, h: 1.25, posts: [0.5] }, { x: 4.4, w: 0.9, low: 4, h: 1.25 }, { x: 1.9, w: 1.8, low: 0.95, h: 1.3, posts: [0.5] }])
      wall(bed, [wide, deep], [0, deep], {
        brick,
        under: e,
        openings: [...holes(back), ...[4.6, wide - 4.6].map((x) => ({ x, w: 0.9, low: 0.05, top: 2.1, deep: 0.1 }))],
        detail: (w) => {
          for (const one of back) pane(k, one)
          for (const x of [4.6, wide - 4.6]) {
            k.box(x, 1.07, -0.08, 0.9, 2.05, 0.05, '#dfe0dc')
            k.box(x, 1.5, -0.05, 0.55, 0.85, 0.02, 'glass:#59656c')
          }
          eaves(k, -over, w)
        },
      })
      const far = wide + over
      const lap = -0.04
      roofs(
        bed,
        [[lap, -over], [far, -over], [wide - half, half], [lap, half]],
        [[lap, half], [wide - half, half], [far, deep + over], [lap, deep + over]] as Vec2[]
      )
      slope(bed, [[far, -over], [far, deep + over], [wide - half, half]], hip, cover)
      const foot = e - pitch * over
      ridge(k, [lap, half], [wide - half, half], size.ridge)
      ridge(k, [far, -over], [wide - half, half], foot, size.ridge)
      ridge(k, [far, deep + over], [wide - half, half], foot, size.ridge)
      stack(k, wide / 2 + 0.2, half + 0.7, 0.75, 1, 7.4, 9.3, [-0.25, 0.25])
    })
    return true
  },
}
export default houses
