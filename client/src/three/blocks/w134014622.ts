import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import { band, holeOf, joinery, type Light } from '../regional/millRoadEastParts'
import { bar, onPlot, opening, pitch, rect, slope, wall } from '../regional/millRoadWork'
import { lowPorch } from '../regional/millRoadEastPlan'
import type { BuildingDetail } from './types'

// The low stores and offices behind the pines at Brookfields Hospital. Orange
// buff brick, a wide roof of brown tiles, dark brown flush doors.
// David Gruar, 28 August 2005, https://www.geograph.org.uk/photo/44555
// From the west, 2013:
// https://capturingcambridge.org/mill-road-area/mill-road/isolation-hospital/
// The doors and windows of the south and west were measured in these views. The
// north and the east side are estimates.
const buff = coat('gault:#ad8a60'),
  brown = '#473a35',
  dark = '#322d2b',
  white = '#e4e2da',
  tiles = 'concrete:#6a4c3d'
const wide = 16.8,
  deep = 8.45,
  eaves = 2.55,
  ridge = 4.85,
  mid = deep / 2,
  rise = (ridge - eaves) / mid

const model: BuildingDetail = {
  id: 'w134014622',
  name: 'Brookfields Hospital, low building',
  partOf: 'w134014621',
  view: [2465.4, 838.6, 2472.6, 828.3, 2],
  wall: 'gault:#ad8a60',
  roof: tiles,
  eaves,
  mass(k, site) {
    const { points } = site
    onPlot(k, site, points[3], points[0], (plot) => {
      const { floor } = plot
      type Door = { x: number; w: number; double?: boolean }
      const side = (
        p: Vec2,
        q: Vec2,
        tops: number | Vec2[],
        doors: Door[],
        wins: Light[],
        lamps: number[],
        porch?: typeof lowPorch
      ) =>
        wall(plot, {
          p,
          q,
          tops,
          paint: buff,
          holes: [
            ...doors.map((d) => opening(d.x, d.w, 0, 2.08, 0.08)),
            ...wins.map(holeOf),
            ...(porch ? [opening(porch.at, porch.w, 0, porch.high, porch.deep)] : []),
          ],
          dress: (w) => {
            const at = (x: number): Vec2 => [
              p[0] + ((q[0] - p[0]) * x) / w,
              p[1] + ((q[1] - p[1]) * x) / w,
            ]
            for (const { x, w: d, double } of doors) {
              const step = floor(...at(x))
              k.box(x, (step + 2.08) / 2, -0.05, d, 2.08 - step, 0.05, brown)
              for (const s of [-1, 1]) k.box(x + s * (d / 2 - 0.03), 1.04, -0.02, 0.06, 2.08, 0.08, dark)
              k.box(x, 2.05, -0.02, d, 0.06, 0.08, dark)
              if (double) k.box(x, 1.04, -0.022, 0.025, 2.02, 0.01, '#231e1c')
              k.box(x + (double ? 0.12 : d / 2 - 0.16), 1.05, -0.01, 0.03, 0.2, 0.05, 'metal:#a9a49a')
            }
            for (const win of wins) {
              joinery(k, win, white)
              k.box(win.x, win.low - 0.04, 0.02, win.w + 0.06, 0.07, 0.16, coat('brick:#8a6a50').tint)
            }
            if (porch) {
              const { at: x, w: d, deep: back, high } = porch
              k.box(x, high / 2, -back + 0.02, d, high + 0.1, 0.05, brown)
              k.box(x, 1.45, -back + 0.06, d * 0.55, 1.2, 0.03, 'glass:#39424a')
              k.box(x, high + 0.01, -back / 2, d, 0.03, back, '#6b5d4c')
            }
            for (const x of lamps) {
              k.box(x, 2.12, 0.06, 0.09, 0.09, 0.12, dark)
              k.box(x, 1.98, 0.14, 0.18, 0.24, 0.16, '#c9b98a')
              k.box(x, 2.12, 0.14, 0.22, 0.05, 0.2, dark)
            }
            band(k, 0, w, 0.12, 0.08, coat('brick:#7a5f4a').tint, 0.012)
          },
        })
      side(
        [0, 0],
        [wide, 0],
        eaves,
        [
          { x: 4.2, w: 1.45, double: true },
          { x: 7.15, w: 1.45, double: true },
        ],
        [
          { x: 10.4, w: 0.85, low: 0.95, top: 2.12, bars: [0.6], seed: 2 },
          { x: 14.7, w: 1.9, low: 1.5, top: 2.12, lights: [1, 1, 1], seed: 5 },
        ],
        [2.9, 5.7, 8.5],
        lowPorch
      )
      const gable: Vec2[] = [
        [0, eaves],
        [mid, ridge],
        [deep, eaves],
      ]
      side([0, deep], [0, 0], gable, [{ x: 2.6, w: 1.6, double: true }, { x: 7.4, w: 0.95 }], [], [3.9])
      side(
        [wide, 0],
        [wide, deep],
        gable,
        [],
        [{ x: 4.2, w: 1.5, low: 1, top: 2.12, lights: [1, 1], seed: 3 }],
        []
      )
      side(
        [wide, deep],
        [0, deep],
        eaves,
        [{ x: 8.4, w: 0.95 }],
        [2.2, 5.4, 11.4, 14.6].map((x, i) => ({ x, w: 1.4, low: 1, top: 2.12, lights: [1, 1], seed: i })),
        [9.6]
      )
      const out = 0.32
      slope(plot, rect(-0.12, wide + 0.12, -out, mid), pitch(0, eaves, rise), tiles)
      slope(plot, rect(-0.12, wide + 0.12, mid, deep + out), pitch(mid, ridge, -rise), tiles)
      for (const s of [-1, 1]) {
        const v = s < 0 ? -out : deep + out,
          y = eaves - rise * out
        bar(k, [[-0.12, v], y], [[wide + 0.12, v], y], 0.11, 0.1, dark)
        k.box(wide / 2, y - 0.03, -(v - (s * out) / 2), wide + 0.2, 0.03, out, '#4a403a')
        for (const u of [-0.1, wide + 0.1]) bar(k, [[u, v], y - 0.07], [[u, mid], ridge - 0.07], 0.05, 0.19, dark)
      }
      k.rod(-0.1, ridge + 0.02, -mid, wide + 0.1, ridge + 0.02, -mid, 0.1, 'matte:#5b4136', 6)
      // Steel flue on a lead patch.
      k.cyl(1.9, 5, -3.1, 0.13, 0.13, 1.6, 'metal:#a5a8a9', 10)
      k.cyl(1.9, 5.85, -3.1, 0.19, 0.16, 0.2, 'metal:#8d9193', 10)
      k.box(1.9, eaves + rise * 3.0 + 0.05, -3, 0.9, 0.03, 0.9, '#a9adae', Math.atan(rise))
    })
    return true
  },
}
export default model
