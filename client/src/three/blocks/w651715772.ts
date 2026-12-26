import type { Vec2 } from '../../geo'
import { annexe, column, faceWall, flatRoof, lower, metalStorey, outlineOf, type Face } from '../regional/foundryRear'
import { onPlot } from '../regional/millRoadWork'
import type { BuildingDetail } from './types'

// The Cam Foundry, the rear block across the north end of the court.
// Sources: ../regional/foundryRear.ts. The face towards the court was measured in the
// picture of the court. The top storey follows the 2019 survey. The west, north and
// east sides repeat the same windows and are estimates.
const top = 9.2,
  crown = 12.1
/** Metal storey, inside the brick parapet. */
const ring: Vec2[] = [
  [-12.9, 4.4],
  [-6.2, 2.55],
  [0.1, 0.75],
  [18.2, 0.75],
  [22.9, 1.45],
  [30.2, -0.55],
  [33.9, 9.9],
  [24, 11],
  [19, 11.9],
  [0.6, 12],
  [0.3, 11],
  [-11.5, 14.3],
]

const model: BuildingDetail = {
  id: 'w651715772',
  name: 'The Cam Foundry, north rear block',
  partOf: 'w651715770',
  view: [2438.5, 756.2, 2436, 738.2, 5.2],
  wall: 'gault:#b8ad98',
  roof: 'metal:#777b7d',
  eaves: top,
  mass(k, site) {
    const { points } = site
    onPlot(k, site, points[3], points[4], (plot) => {
      const plan = outlineOf(plot, points)
      const court: Face = {
        bays: [
          ...column(0.95, 1.4, 1),
          ...column(4.7, 1.4, 2, true),
          ...column(7.6, 1.4, 4),
          ...column(10.4, 1.4, 5),
          ...column(13.35, 1.4, 7, true),
          ...column(17, 1.4, 8),
          lower(10.4, 1.4, 5),
        ],
        doors: [
          { x: 1.3, w: 1.9 },
          { x: 4.6, w: 2.5, timber: 1.15 },
          { x: 7.6, w: 1.9 },
          { x: 13.6, w: 2.5, timber: 1.15 },
          { x: 16.7, w: 1.9 },
        ],
        lamps: [2.9, 9, 15.2],
      }
      const wing = (a: number, b: number) => {
        // Upper storeys behind an annexe of one storey.
        const [p, q] = [plan[a], plan[b]],
          w = Math.hypot(q[0] - p[0], q[1] - p[1])
        faceWall(plot, p, q, top, { bays: [0.27, 0.73].flatMap((t, j) => column(w * t, 1.3, a + j)) }, 3.1)
      }
      for (let i = 0; i < plan.length; i++) {
        // Points 1, 2, 5 and 6 belong to the low annexes.
        if (i < 3 || (i > 3 && i < 7)) continue
        const p = plan[i],
          q = plan[(i + 1) % plan.length]
        const w = Math.hypot(q[0] - p[0], q[1] - p[1])
        if (i === 3) {
          faceWall(plot, p, q, top, court)
          continue
        }
        const n = w > 5 ? Math.round(w / 3.05) : w > 2.4 ? 1 : 0
        faceWall(plot, p, q, top, {
          bays: Array.from({ length: n }, (_, j) => {
            const x = ((j + 0.5) * w) / n
            return [...column(x, 1.4, i + j, (i + j) % 3 === 0), lower(x, 1.4, i + j)]
          }).flat(),
        })
      }
      wing(0, 3)
      wing(4, 7)
      const main = plan.filter((_, i) => ![1, 2, 5, 6].includes(i))
      flatRoof(k, main, top - 0.25)
      annexe(plot, [plan[0], plan[1], plan[2], plan[3]], 3, 3.3, {
        1: { bays: [{ x: 3.1, w: 2.2, low: 0.75, top: 2.45, side: 'right' }], lamps: [5.4] },
      })
      annexe(plot, [plan[4], plan[5], plan[6], plan[7]], 3, 3.3, {
        1: { bays: [{ x: 1.6, w: 1.5, low: 0.75, top: 2.45, side: 'left' }] },
      })
      metalStorey(plot, ring, top - 0.25, crown, (i, w) => {
        if (i === 2)
          return {
            windows: [1.2, 7.3, 10.6, 16.7],
            louvres: [
              [2.8, 5.4],
              [12.5, 15],
            ],
          }
        if (w < 3) return { windows: [] }
        const n = Math.max(1, Math.round(w / 4.6)),
          d = w / n
        return {
          windows: Array.from({ length: n }, (_, j) => j * d + d * 0.28),
          louvres: d > 3.6 ? Array.from({ length: n }, (_, j): Vec2 => [j * d + d * 0.5, j * d + d * 0.88]) : [],
        }
      })
    })
    return true
  },
}
export default model
