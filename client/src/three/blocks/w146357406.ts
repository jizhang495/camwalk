import { coat } from '../regional/homeFinish'
import { both, crestOf, mews, range, ridges, roofs, type Hole, type P2 } from '../regional/honeyMews'
import type { BuildingDetail } from './types'

// Houses round a small court between Honey Hill and St Peter's Street. No photograph was
// found. The heights and the form of every roof come from the Environment Agency 1 m
// survey: two storeys on the south-west side, low wings along Honey Hill and the lane
// behind. Brick, tiles, windows and doors are estimates, kept quiet on purpose.
//
// The frame runs along the south-west side, with z away from the court.
const brick = coat('gault:#b69e76').tint,
  tile = coat('plain:#574539').tint,
  white = '#efece3',
  iron = '#33373a',
  door = '#3d4f4a'
const p: P2[] = [
  [11.22, 0],
  [11.07, 3.25],
  [15.33, 3.2],
  [15.09, -0.51],
  [17.17, -0.68],
  [16.64, -25.15],
  [11.66, -24.24],
  [12.31, -9.13],
  [3.6, -8.63],
  [3.38, -22.91],
  [-2.05, -22.54],
  [-1.87, -15.78],
  [-0.37, -15.86],
  [0, 0],
]
const high: [number, number] = [5.6, 0.36]
const main = range([p[13], [17.18, -0.35], [16.98, -9], [-0.21, -8.9]], [high, 'gable', high, 'gable'], 0.3),
  north = range([p[9], p[10], p[11], [3.49, -15.75]], ['gable', [2.6, 0.72], 'gable', [2.6, 0.72]], 0.24),
  link = range([[3.49, -15.7], p[12], [-0.2, -8.6], [3.6, -8.6]], ['open', [2.85, 0.8], 'open', [2.85, 0.8]], 0.24),
  east = range([[16.99, -8.8], p[5], p[6], [12.32, -8.8]], [[2.3, 0.24], 'gable', [2.3, 0.24], 'open'], 0.22),
  store = range([p[1], p[2], [15.1, -0.3], [11.2, 0.05]], [[2.4, 0.21], 'gable', 'open', 'gable'], 0.2)
const all = [main, north, link, east, store]

const model: BuildingDetail = {
  id: 'w146357406',
  name: 'Houses round a court, Honey Hill',
  view: [-273.7, -784.6, -271.6, -792.7, 3],
  wall: brick,
  roof: tile,
  eaves: 5.6,
  mass(k, site) {
    mews(k, site, 13, 8.35, (s) => {
      const light = ({ x, y, w, h }: Hole, i: number) => {
        const n = w > 1.3 ? 3 : w > 0.8 ? 2 : 1,
          iw = w - 0.11
        k.box(x, y + h / 2, -0.085, w, h, 0.012, 'glass:#5b676e')
        for (const t of both) {
          k.box(x + t * (w / 2 - 0.028), y + h / 2, -0.055, 0.056, h, 0.07, white)
          k.box(x, y + h / 2 + t * (h / 2 - 0.028), -0.055, iw, 0.056, 0.07, white)
        }
        for (let j = 1; j < n; j++) k.box(x + iw * (j / n - 0.5), y + h / 2, -0.053, 0.075, h - 0.1, 0.07, white)
        if (i % 3) for (const t of both) k.box(x + t * iw * 0.38, y + h / 2, -0.076, iw * 0.2, h - 0.12, 0.004, '#cbc6b9')
        k.box(x, y - 0.03, 0.02, w + 0.1, 0.06, 0.16, '#cfc8b8')
      }
      const side = (a: P2, b: P2, windows: Hole[], doors: number[] = [], pipes: number[] = []) => {
        const long = Math.hypot(b[0] - a[0], b[1] - a[1])
        const g = (x: number) => s.ground(a[0] + ((b[0] - a[0]) * x) / long - ((b[1] - a[1]) * 0.3) / long, a[1] + ((b[1] - a[1]) * x) / long + ((b[0] - a[0]) * 0.3) / long)
        const ways = doors.map((x) => ({ x, y: s.foot, w: 0.96, h: g(x) + 2.08 - s.foot, deep: 0.12 }))
        s.wall({ a, b, top: crestOf(all, a, b), tint: brick, holes: [...windows, ...ways] }, () => {
          windows.forEach((o, i) => light(o, i))
          for (const { x } of ways) {
            const y = g(x) + 0.02,
              top = g(x) + 2.08
            for (const t of both) k.box(x + t * 0.445, (y + top) / 2, -0.08, 0.07, top - y, 0.08, white)
            k.box(x, top - 0.035, -0.08, 0.82, 0.07, 0.08, white)
            k.box(x, (y + top) / 2 - 0.03, -0.1, 0.82, top - y - 0.06, 0.04, door)
            k.box(x, y + 1.45, -0.078, 0.4, 0.62, 0.012, 'glass:#69757a')
            k.box(x + 0.3, y + 1, -0.068, 0.03, 0.13, 0.04, '#b6b4ae')
            k.box(x, y - 0.09, -0.02, 1.02, 0.16, 0.24, '#b9b3a6')
          }
          for (const x of pipes) {
            const top = crestOf(all, a, b).reduce((t, [q, y]) => (q <= x + 0.3 ? y : t), 2)
            k.rod(x, top - 0.05, 0.08, x, g(x) - 0.05, 0.08, 0.036, iron, 6)
          }
        })
      }
      const two = (x: number, w = 1.2): Hole[] => [
        { x, y: 0.95, w, h: 1.2 },
        { x, y: 3.55, w, h: 1.2 },
      ]
      side(p[13], p[0], [...two(1.9), ...two(5.3), { x: 8.6, y: 3.55, w: 1.2, h: 1.2 }], [8.6], [0.25])
      side(p[0], p[1], [])
      side(p[1], p[2], [{ x: 2.1, y: 0.95, w: 1.4, h: 1.05 }])
      side(p[2], p[3], [], [2.3])
      side([11.2, -0.05], [15.1, -0.4], [{ x: 2, y: 3.7, w: 1.2, h: 1.05 }])
      side(p[3], p[4], [])
      // Gable end and low wing along Honey Hill
      side(p[4], p[5], [...two(2.1), ...two(6.1), ...[11, 14.2, 17.4].map((x): Hole => ({ x, y: 1.05, w: 0.95, h: 0.85 }))], [21.4], [8.75])
      side(p[5], p[6], [{ x: 2.5, y: 1.05, w: 1.2, h: 0.95 }])
      side(p[6], p[7], [2.6, 8.2, 12.4].map((x) => ({ x, y: 0.95, w: 1.3, h: 1.05 })), [5.4, 10.4])
      side(p[7], p[8], [...two(1.7), ...two(7), { x: 4.4, y: 3.55, w: 1.2, h: 1.2 }], [4.4], [0.3])
      side(p[8], p[9], [2, 7.6, 12].map((x) => ({ x, y: 0.95, w: 1.3, h: 1.2 })), [4.8], [6.4])
      side(p[9], p[10], [{ x: 2.7, y: 0.95, w: 1.5, h: 1.2 }])
      side(p[10], p[11], [{ x: 3.4, y: 1.2, w: 1.2, h: 0.95 }])
      side(p[11], p[12], [])
      side(p[12], p[13], [{ x: 3.4, y: 1.3, w: 1, h: 0.9 }, { x: 11.4, y: 3.55, w: 0.8, h: 1.2 }], [], [6.6])
      // The two storeys rise above both low wings
      s.wall({ a: [16.98, -9], b: [11.9, -9], from: 1.6, top: crestOf([main], [16.98, -8.98], [11.9, -8.96]), tint: brick })
      s.wall({ a: [3.8, -8.86], b: [-0.21, -8.86], from: 2, top: crestOf([main], [3.8, -8.86], [-0.21, -8.86]), tint: brick })
      roofs(k, all, tile, iron)
      ridges(k, all, [
        [[0, -4.45], [17.05, -4.6]],
        [[0.75, -22.6], [0.8, -15.8]],
        [[1.6, -15.6], [1.7, -9.4]],
        [[14.15, -24.5], [14.64, -9.5]],
      ], coat('plain:#4c3b30').tint)
      for (const x of [3.2, 13.4]) {
        const t = 7.15
        k.box(x, t + 0.25, -4.5, 0.86, 1.7, 0.62, brick)
        k.box(x, t + 1.12, -4.5, 0.94, 0.12, 0.7, coat('gault:#8d795b').tint)
        for (const u of both) k.cyl(x + u * 0.2, t + 1.3, -4.5, 0.09, 0.11, 0.28, '#b98b6a', 8)
      }
    })
    return true
  },
}
export default model
