import { walkHeight } from '../walkHeight'
import { foundationLevel } from '../foundations'
import { pitch, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Covered bicycle racks of Magdalene College behind Nos 29 and 30, tagged as
// cycle parking on the map. The 2022 lidar surface shows a flat cover 2 to 2.8 m
// high. No photograph was found: the posts, boards and racks are estimates.
const steel = 'metal:#6f777b',
  felt = 'metal:#7d8286'
const high = 2.5

const model: BuildingDetail = {
  id: 'w137983104',
  name: 'Magdalene College bicycle store',
  view: [-100.75, -648.25, -105.6, -653.2, 1.6],
  wall: steel,
  roof: felt,
  eaves: high,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const level = foundationLevel(site)
    const roof = [p[0], p[2], p[3], p[4]].map(([x, z]): Point => [x, high, z])
    pitch(k, roof, felt)
    // The soffit, seen from below.
    k.tri(
      ...([roof[0], roof[1], roof[2]].map(([x, y, z]) => [x, y - 0.12, z]) as [Point, Point, Point]),
      '#b9b4a8'
    )
    k.tri(
      ...([roof[0], roof[2], roof[3]].map(([x, y, z]) => [x, y - 0.12, z]) as [Point, Point, Point]),
      '#b9b4a8'
    )
    k.tri(
      ...([roof[2], roof[1], roof[0]].map(([x, y, z]) => [x, y - 0.12, z]) as [Point, Point, Point]),
      '#b9b4a8'
    )
    k.tri(
      ...([roof[3], roof[2], roof[0]].map(([x, y, z]) => [x, y - 0.12, z]) as [Point, Point, Point]),
      '#b9b4a8'
    )
    for (const [i, j] of [
      [0, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ]) {
      const f = axes(p[i], p[j])
      along(k, p[i], p[j], (w) => {
        k.box(w / 2, high - 0.08, 0, w, 0.2, 0.08, steel)
        const n = Math.max(1, Math.round(w / 3.2))
        for (let a = 0; a < n; a++) {
          const s = (w * a) / n + 0.06
          const foot = k.scope === 'building' ? 0 : walkHeight(...f.map([s, 0])) - level
          k.box(s, (foot + high) / 2 - 0.1, -0.05, 0.09, high - foot + 0.1, 0.09, steel)
        }
        // Hoops along both long sides.
        if (w < 20) return
        for (let s = 1; s < w - 0.6; s += 0.95) {
          const y = k.scope === 'building' ? 0 : walkHeight(...f.map([s, 1])) - level
          for (const d of [0.6, 1.35]) k.rod(s, y - 0.05, -d, s, y + 0.78, -d, 0.024, 'metal:#a9afb1', 6)
          k.rod(s, y + 0.78, -0.6, s, y + 0.78, -1.35, 0.024, 'metal:#a9afb1', 6)
        }
      })
    }
    return true
  },
}
export default model
