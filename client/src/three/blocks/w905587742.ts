import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump } from '../regional/camFoundry'
import { annexe, column, faceWall, flatRoof, lower, metalStorey, outlineOf, type Face } from '../regional/foundryRear'
import { forecourt } from '../regional/millRoadEastParts'
import { foundryGarden, foundryPorch } from '../regional/millRoadEastPlan'
import { onPlot, rect } from '../regional/millRoadWork'
import type { BuildingDetail } from './types'

// The Cam Foundry, the rear block on the east side of the court. Brick bays with
// porches stand along the court, garden rooms towards the hospital.
// Sources: ../regional/foundryRear.ts. The bays follow the mapped outline and the
// top storey the 2019 survey. The pictures show the porches and the windows above
// them, one garden room and its doors. The south end is an estimate.
const top = 9.15,
  crown = 12

/** Low leaves in the recesses between the bays on the court. */
function planting(k: Kit) {
  if (k.scope === 'building') return
  const random = rng(31)
  terrain(k, () => {
    for (const u of [3.1, 5.7, 9.4, 12, 16.2, 19.2, 23.1, 25.7, 29.8, 32.4]) clump(k, random, u, 0, 0.35, 0.5)
  })
}

const model: BuildingDetail = {
  id: 'w905587742',
  name: 'The Cam Foundry, east rear block',
  partOf: 'w651715770',
  view: [2433.5, 772.5, 2442.4, 760.4, 4.6],
  wall: 'gault:#b8ad98',
  roof: 'metal:#777b7d',
  eaves: top,
  mass(k, site) {
    const { points } = site
    onPlot(k, site, points[38], points[60], (plot) => {
      const plan = outlineOf(plot, points)
      // Grey blocks along the court, slabs before the bays, and a terrace beside each garden room.
      forecourt(k, [-0.6, 39], [-6.2, -1.5], 'pavement:#9b9995')
      forecourt(k, [-0.6, 39], [-1.5, 0.6], 'flags:#c0b9ab')
      for (const { u } of foundryGarden.rooms) forecourt(k, [u[0] - 4.2, u[0]], [9.9, 14.8], 'flags:#c0b5a2')
      planting(k)
      plan.forEach((p, i) => {
        const q = plan[(i + 1) % plan.length]
        const w = Math.hypot(q[0] - p[0], q[1] - p[1])
        const mid = (p[0] + q[0]) / 2
        const along = Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1])
        const face: Face = {}
        if (along && w > 1.5) {
          const west = (p[1] + q[1]) / 2 < 5,
            bay = west ? w < 2.9 : p[1] > 10.6
          if (mid > 39.5) {
            // The south end has no metal storey.
            face.bays = [...column(w / 2, Math.min(1.5, w * 0.55), i), lower(w / 2, Math.min(1.5, w * 0.55), i)]
          } else if (west && bay) {
            face.porch = foundryPorch
            face.bays = column(w / 2, 1.45, i % 4 ? 1 : 2)
            face.lamps = [w - 0.3]
          } else if (west) {
            const x = w > 3.5 ? [w * 0.27, w * 0.73] : [w / 2]
            face.bays = x.flatMap((c, j) => [...column(c, 0.95, i + j, j === 0), lower(c, 0.95, i + j)])
          } else if (bay) {
            const exit = foundryGarden.rooms.some(({ u }) => u[0] - mid > 0 && u[0] - mid < 3.4)
            face.bays = [...column(w / 2, 1.6, i), ...(exit ? [] : [lower(w / 2, 1.6, i)])]
            if (exit) face.doors = [{ x: w / 2, w: 1.9 }]
          } else face.bays = column(w / 2, 1.05, i, i % 4 === 2)
        } else if (w > 6) {
          const south = p[0] > 20
          face.bays = [0.17, 0.5, 0.83].flatMap((t, j) => [
            ...column(w * t, 1.4, i + j, j === 1),
            ...(south && j === 1 ? [] : [lower(w * t, 1.4, i + j)]),
          ])
          if (south) face.doors = [{ x: w / 2, w: 1.9 }]
        } else if (w > 3) face.bays = [...column(w / 2, 1.4, i), lower(w / 2, 1.4, i)]
        faceWall(plot, p, q, top, face)
      })
      flatRoof(k, plan, top - 0.25)
      metalStorey(plot, rect(0, 39.2, 1, 9.6), top - 0.25, crown, (i, w) => {
        if (w < 12) return { windows: [w * 0.3, w * 0.72] }
        const n = 6,
          d = w / n
        const at = (x: number) => (i ? w - x : x)
        return {
          windows: Array.from({ length: n }, (_, j) => at(j * d + 1.2)),
          louvres: Array.from({ length: n }, (_, j) => [at(j * d + 3.1), at(j * d + 5.3)].sort((a, b) => a - b) as Vec2),
        }
      })
      // Garden rooms with a glazed door to the north.
      for (const { u, v, high } of foundryGarden.rooms) {
        const ring = rect(u[0], u[1], v[0], v[1])
        annexe(plot, ring, 0, high, {
          1: { bays: [{ x: 3.1, w: 1.5, low: 0.75, top: 2.45, side: 'left' }], lamps: [1.2] },
          2: { bays: [{ x: 1.35, w: 1.5, low: 0.75, top: 2.45, side: 'right' }] },
          3: { doors: [{ x: 1.75, w: 1.6, fixed: true }], lamps: [3.6] },
        })
      }
    })
    return true
  },
}
export default model
