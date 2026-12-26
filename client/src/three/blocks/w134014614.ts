import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import { band, holeOf, joinery, type Light } from '../regional/millRoadEastParts'
import { bar, deck, onPlot, opening, pitch, rect, slope, wall } from '../regional/millRoadWork'
import type { BuildingDetail } from './types'

// Headway House, the long low building behind Brookfields Hospital: two ranges of
// one storey joined by a flat link. The name is the one on the map.
// Its roof, dark fascia and dark brick are seen over the hedge from the garden of
// the Cam Foundry, February 2026:
// https://www.accommodationforstudents.com/student-hall/3131
// Ridges and eaves follow the 2019 survey. No picture shows the walls, so all doors
// and windows are estimates.
const brick = coat('gault:#84715a'),
  dark = '#37322f',
  white = '#dfddd5',
  tiles = 'concrete:#837764'
const long = 45.6,
  rise = 0.647
const main = { mid: 3.4, ridge: 5.95, front: 0, back: 7.35 },
  rear = { mid: 12.75, ridge: 5.25, front: 10.1, back: 15.4, u0: 12.4, u1: 27.05 }

const model: BuildingDetail = {
  id: 'w134014614',
  name: 'Headway House',
  partOf: 'w134014621',
  view: [2484.6, 790.8, 2485, 776.1, 2.4],
  wall: 'gault:#84715a',
  roof: tiles,
  eaves: 3.75,
  mass(k, site) {
    const { points } = site
    onPlot(k, site, points[4], points[5], (plot) => {
      const { floor } = plot
      const lights = (w: number, step: number, wide = 1.7): Light[] => {
        const n = Math.max(1, Math.floor((w - 0.8) / step))
        return Array.from({ length: n }, (_, i) => ({
          x: ((i + 0.5) * w) / n,
          w: wide,
          low: 0.95,
          top: 2.15,
          lights: [1, 1],
          seed: i,
        }))
      }
      const side = (p: Vec2, q: Vec2, tops: number | Vec2[], wins: Light[], doors: number[] = []) =>
        wall(plot, {
          p,
          q,
          tops,
          paint: brick,
          holes: [...wins.map(holeOf), ...doors.map((x) => opening(x, 1.05, 0, 2.15, 0.1))],
          dress: (w) => {
            for (const o of wins) {
              joinery(k, o, white)
              k.box(o.x, o.low - 0.04, 0.02, o.w + 0.08, 0.07, 0.16, coat('gault:#8a7a66').tint)
            }
            for (const x of doors) {
              const at: Vec2 = [p[0] + ((q[0] - p[0]) * x) / w, p[1] + ((q[1] - p[1]) * x) / w]
              const step = floor(at[0] + ((q[1] - p[1]) / w) * 0.35, at[1] - ((q[0] - p[0]) / w) * 0.35)
              k.box(x, (step + 2.15) / 2, -0.07, 1.05, 2.15 - step, 0.05, '#4a5662')
              k.box(x, 1.5, -0.04, 0.5, 0.8, 0.02, 'glass:#46525a')
              for (const s of [-1, 1]) k.box(x + s * 0.5, (step + 2.15) / 2, -0.03, 0.06, 2.15 - step, 0.08, white)
              k.box(x, 2.12, -0.03, 1.05, 0.06, 0.08, white)
              k.box(x + 0.36, step + 1.02, -0.02, 0.04, 0.14, 0.06, 'metal:#b9b7ae')
              k.box(x, 2.42, 0.12, 0.2, 0.16, 0.2, '#c9c4b2')
            }
            band(k, 0, w, 0.1, 0.1, coat('gault:#6c5d4b').tint, 0.012)
          },
        })
      const gable = (from: number, to: number, r: typeof main, flip: boolean): Vec2[] => {
        const y = (v: number) => r.ridge - rise * Math.abs(v - r.mid)
        const line: Vec2[] = [
          [0, y(from)],
          [r.mid - from, r.ridge],
          [to - from, y(to)],
        ]
        return flip ? line.map(([x, h]): Vec2 => [to - from - x, h]).reverse() : line
      }
      const low = main.ridge - rise * main.mid,
        high = main.ridge - rise * (main.back - main.mid)
      // Long range.
      side([0, 0], [long, 0], low, lights(long, 3.8), [1.2 * 3.8 + 1.7, 7.2 * 3.8 + 1.4])
      side([long, 0], [long, 6.6], gable(0, 6.6, main, false), [{ x: 3.3, w: 1.2, low: 0.95, top: 2.15, lights: [1, 1], seed: 4 }])
      side([0, main.back], [0, 0], gable(0, main.back, main, true), [{ x: 3.9, w: 1.2, low: 0.95, top: 2.15, lights: [1, 1], seed: 2 }])
      side([long, 6.6], [25.4, 6.6], main.ridge - rise * (6.6 - main.mid), lights(long - 25.4, 4), [1.2])
      side([21.35, main.back], [0, main.back], high, lights(21.35, 3.6), [])
      // Rear range.
      const { u0, u1, front, back } = rear
      const eave = rear.ridge - rise * (back - rear.mid)
      side([u1, back], [u0, back], eave, lights(u1 - u0, 3.6))
      side([u0, back], [u0, front], gable(front, back, rear, true), [{ x: 2.65, w: 1.4, low: 0.95, top: 2.15, lights: [1, 1], seed: 1 }])
      side([u1, 9.7], [u1, back], gable(9.7, back, rear, false), [{ x: 2.9, w: 1.4, low: 0.95, top: 2.15, lights: [1, 1], seed: 3 }])
      side([u0, front], [21.35, front], rear.ridge - rise * (rear.mid - front), lights(8.9, 3), [])
      side([25.4, 9.7], [u1, 9.7], rear.ridge - rise * (rear.mid - 9.7), [])
      // Flat link between them.
      const link = 3.25
      side([25.4, 6.6], [25.4, 9.7], link, [], [1.5])
      side([21.35, front], [21.35, main.back], link, [{ x: 1.4, w: 1.4, low: 0.95, top: 2.15, lights: [1, 1], seed: 6 }])
      deck(k, 21.25, 25.5, 6.5, front + 0.1, link + 0.02, '#77787a')
      for (const u of [21.33, 25.42]) bar(k, [[u, main.back - 0.7], link], [[u, front], link], 0.12, 0.2, dark)
      // Tiles with a dark fascia all round.
      const roof = (a: number, b: number, r: typeof main, v0: number, v1: number) => {
        slope(plot, rect(a, b, v0, r.mid), pitch(r.mid, r.ridge, rise), tiles)
        slope(plot, rect(a, b, r.mid, v1), pitch(r.mid, r.ridge, -rise), tiles)
        k.rod(a, r.ridge + 0.02, -r.mid, b, r.ridge + 0.02, -r.mid, 0.1, '#6d6354', 6)
        for (const v of [v0, v1]) {
          const y = r.ridge - rise * Math.abs(v - r.mid)
          bar(k, [[a, v], y - 0.08], [[b, v], y - 0.08], 0.09, 0.2, dark)
          const inner = v < r.mid ? v + 0.4 : v - 0.4
          k.box((a + b) / 2, y - 0.16, -(v + inner) / 2, b - a, 0.03, 0.4, dark)
          for (const u of [a, b])
            bar(k, [[u, v], y - 0.05], [[u, r.mid], r.ridge - 0.05], 0.07, 0.2, dark)
        }
      }
      roof(-0.15, long + 0.15, main, -0.38, main.back + 0.35)
      roof(u0 - 0.15, u1 + 0.15, rear, front - 0.35, back + 0.38)
    })
    return true
  },
}
export default model
