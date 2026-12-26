import { rigid, type Kit } from '../kit'
import type { Store } from './cromwellStoresPlan'
import { garageDoor, pitched } from './placeParts'
import { masonry } from './yardParts'

/** Garages and stores of cromwellStoresPlan.ts, in map coordinates. */
export function* paintStores(k: Kit, stores: Store[]) {
  for (const { at, yaw, size, wall, doors, paint } of stores) {
    const [x, z] = at,
      [wide, deep, eaves, ridge = eaves] = size,
      finish = masonry(wall)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, eaves / 2 - 0.15, 0, wide, eaves + 0.3, deep, finish)
        if (ridge > eaves)
          k.at(0, 0, 0, Math.PI / 2, () =>
            pitched(k, {
              w: deep / 2,
              d: wide / 2,
              eaves,
              ridge,
              finish: 'matte:#77736c',
              wall: finish,
              over: 0.12,
              verge: 0.1,
              trim: '#d8d4c8',
            })
          )
        else {
          k.box(0, eaves + 0.03, 0, wide + 0.2, 0.16, deep + 0.2, '#dedad0')
          k.box(0, eaves + 0.1, 0, wide + 0.12, 0.06, deep + 0.12, 'matte:#6b6c6d')
        }
        const bay = wide / Math.max(1, doors)
        for (let i = 0; i < doors; i++)
          k.at((i + 0.5) * bay - wide / 2, 0, deep / 2, 0, () =>
            garageDoor(k, 0, 0.02, Math.min(2.4, bay - 0.4), paint)
          )
      })
    )
    yield
  }
}
