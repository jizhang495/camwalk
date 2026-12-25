import { beam, black, brick, coping, dim, lead, slab, steel } from '../regional/economicsFronts'
import { along, cover, footing, front } from '../regional/sidgwickFronts'
import type { BuildingDetail } from './types'

// Small service building between the Austin Robinson Building and Sidgwick Avenue.
// No photograph or name was found. The outline is mapped, and the 2022 surface shows
// a square block 5.6 m high with a lower room on its north side. The brick, the door
// and the high windows are estimates in the style of the building beside it.
const high = 5.6,
  low = 3.4

const detail: BuildingDetail = {
  id: 'w132558216',
  name: 'Service building beside the Austin Robinson Building',
  partOf: 'w132558143',
  view: [-611.5, 380.5, -623.7, 373.5, 3],
  mass(k, site) {
    const [sw, se, ne, inner, corner, nw] = site.points
    // The lower room takes the north end of the east side.
    const step = along(se, ne, 0.72)
    const wall = (a: typeof sw, b: typeof sw, top: number, paint?: (w: number) => void, foot?: number) =>
      front(k, a, b, (w) => {
        const base = foot ?? footing(k, site, a, b)
        slab(k, 0, base, 0, w, top - base, 0.2, brick)
        k.at(0, top, 0, 0, () => coping(k, w))
        paint?.(w)
      })
    const lights = (x: number, w: number, y: number) => {
      slab(k, x, y, 0.012, w, 0.6, 0.05, dim)
      slab(k, x - 0.05, y - 0.06, 0.05, w + 0.1, 0.06, 0.1, black)
      const n = Math.max(1, Math.round(w / 0.9))
      for (let i = 0; i <= n; i++) k.box(x + (w * i) / n, y + 0.3, 0.03, 0.05, 0.6, 0.05, black)
    }
    wall(sw, se, high, (w) => {
      lights(1.2, w - 2.4, 4.3)
      beam(k, 0, w, 3.3, 3.6)
    })
    wall(se, step, high, (w) => {
      lights(1.1, 2.7, 4.3)
      beam(k, 0, w, 3.3, 3.6)
      slab(k, 4.9, -0.1, 0.03, 1.9, 2.3, 0.06, steel)
      for (const x of [4.86, 5.83, 6.76]) slab(k, x, -0.1, 0.06, 0.06, 2.34, 0.08, black)
      slab(k, 4.86, 2.2, 0.06, 1.96, 0.07, 0.08, black)
    })
    wall(step, ne, low)
    wall(ne, inner, low, (w) => lights(0.8, w - 1.6, 2.3))
    wall(inner, corner, low)
    wall(corner, nw, high)
    // Above the lower room.
    wall(step, corner, high, undefined, low - 0.1)
    wall(nw, sw, high, (w) => {
      lights(1.4, w - 2.8, 4.3)
      beam(k, 0, w, 3.3, 3.6)
    })
    cover(k, [sw, se, step, corner, nw], high - 0.01, lead)
    cover(k, [step, ne, inner, corner], low - 0.01, lead)
    // A low plant box, where the surface rises to about 6.3 m.
    const [x, z] = along(sw, along(se, step, 0.9), 0.52)
    k.box(x, high + 0.35, z, 2.6, 0.7, 2.2, 'metal:#8b9294')
    return true
  },
}
export default detail
