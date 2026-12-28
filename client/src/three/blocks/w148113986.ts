import type { BuildingDetail } from './types'
import { deck } from '../regional/accordiaParts'
import { light, masonry, opening, stone } from '../regional/barnabasChurch'
import { brick, eave, gardenGable, porch } from '../regional/homertonHall'
import { walls } from '../regional/placeParts'

// Great Hall. Edge 5 faces the south lawn, edge 8 the path from the
// Cavendish range. EA range 8.8–14.6 m. Use the lower sample at
// the eaves and retain the 15.6 m ridge. The spire and bays are
// estimates from Geograph 2608795, Marathon, 18 September 2011.
const model: BuildingDetail = {
  id: 'w148113986',
  name: 'Homerton College Great Hall',
  partOf: 'w148113995',
  view: [1282.1, 2038.8, 1271.5, 2013.8, 8.1],
  eaves: eave,
  roofRise: 15.6 - eave,
  wall: brick,
  mass(k, site) {
    const low = 4.52
    // Only cover the two aisles. A deck through the middle of the
    // hall would cut the deep reveals of the lawn windows in half.
    const p = site.points
    const back = (t: number): [number, number] => [
      p[10][0] + (p[11][0] - p[10][0]) * t,
      p[10][1] + (p[11][1] - p[10][1]) * t,
    ]
    deck(k, [...p.slice(7, 11), back(0.2)], low, 'metal:#716960')
    deck(k, [back(0.8), ...p.slice(11), ...p.slice(0, 5)], low, 'metal:#716960')
    walls(k, site, low, ({ w }, base, i) => {
      if (i === 5) return gardenGable(k, w, base)
      if (i === 8) return porch(k, w, base, low)
      // The high range already supplies the two short returns.
      if (i === 4 || i === 6) return
      const n = [0, 1, 2, 3, 7, 14].includes(i) ? Math.round(w / 2.25) : 0
      const windows = Array.from({ length: n }, (_, j) => ({
        x: w * ((j + 0.5) / n - 0.5),
        sill: 1.18,
        spring: 2.75,
        w: Math.min(1.36, w / n - 0.6),
        splay: 0.12,
        lights: 2,
      }))
      masonry(
        k,
        [
          [-w / 2, base],
          [w / 2, base],
          [w / 2, low],
          [-w / 2, low],
        ],
        windows.map(opening),
        brick
      )
      windows.forEach((o) => light(k, o))
      if (n) k.box(0, low, 0, w + 0.12, 0.19, 0.34, stone)
    })
    return true
  },
}
export default model
