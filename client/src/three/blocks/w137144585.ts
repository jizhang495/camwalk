import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, on, slope, wall } from '../regional/defrevilleParts'
import { glassShade, shop, sited, slates, tiles, yardLook } from '../regional/napierParts'
import { court, north, northDeep } from '../regional/napierPlan'
import type { BuildingDetail } from './types'

// South side of Cobble Yard, with its small tower.
//
// Seen: https://www.geograph.org.uk/photo/8401511 (September 2025), the tower with its red pyramid
// roof and dark window, and the slope beside it, from the car park.
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019, which shows the west
// part 4.5 m deep and not 6.5 m as on the map. Estimates: the shopfronts to the court.
const clay = coat('pantile:#a4593c')
const eave = 2.9,
  high = 4.95,
  over = 0.55,
  pitch = (high - eave) / northDeep
const black = '#262321'
const tower = { u: [1.9, 7] as Vec2, v: [3.6, 9.2] as Vec2, eaves: 5.6, peak: 7.6 }

function build(k: Kit) {
  const look = yardLook
  wall(k, [0, 0], [17.6, 0], eave, look, {
    more: () => {
      shop(k, 3.4, 3.2)
      shop(k, 9.6, 3.4)
      shop(k, 14.4, 3.6)
    },
  })
  wall(k, [17.6, 0], [17.6, northDeep], [[0, eave], [northDeep, high]], look) // prettier-ignore
  wall(k, [17.6, northDeep], [7, northDeep], high, look, {
    lights: [2.6, 6.2].map((x) => ({ x, w: 1.1, low: 1.2, top: 2.2, panes: [2, 1] as [number, number], head: 'brick' as const })),
  }) // prettier-ignore
  wall(k, [7, northDeep], [7, 9.2], tower.eaves, look)
  // South side to the car park: the tower, then the slope down to the passage.
  wall(k, [7, 9.2], [tower.u[0], 9.2], tower.eaves, look, {
    more: (w) => {
      k.box(w * 0.62, 5.0, 0.0, 1.3, 0.62, 0.08, black)
      for (const s of [-1, 0, 1]) k.box(w * 0.62 + s * 0.4, 5.0, 0.035, 0.33, 0.48, 0.04, glassShade)
      k.box(w / 2, 3.35, 0.012, w, 0.24, 0.05, look.red.tint)
    },
  })
  wall(k, [tower.u[0], 9.2], [0.1, 9.2], [[0, 4.2], [1.8, 3.25]], look, {
    more: () => {
      k.box(0.9, 1.05, 0.01, 1.0, 2.1, 0.08, '#e4e1d8')
      k.box(0.9, 1.0, 0.05, 0.82, 1.95, 0.05, '#59666b')
    },
  }) // prettier-ignore
  wall(k, [0.1, 9.2], [0, 0], [[0, 3.25], [9.2 - 3.6, 3.25], [9.2, eave]], look) // prettier-ignore
  // Upper walls of the tower over the lower roofs.
  wall(k, [tower.u[0], 9.2], [tower.u[0], tower.v[0]], tower.eaves, look, { base: 3.9 })
  wall(k, [tower.u[0], tower.v[0]], [7, tower.v[0]], tower.eaves, look, { base: 4 })
  wall(k, [7, tower.v[0]], [7, northDeep], tower.eaves, look, { base: 4 })

  // Roof along the court, and the slope east of the tower.
  const low = eave - over * pitch
  slope(k, [[-0.2, low, over], [17.8, low, over], [17.8, high + 0.02, -northDeep], [-0.2, high + 0.02, -northDeep]], tiles) // prettier-ignore
  slope(k, [[-0.25, 3.12, -tower.v[0]], [-0.25, 3.12, -9.35], [tower.u[0], 4.25, -9.35], [tower.u[0], 4.25, -tower.v[0]]], slates) // prettier-ignore
  on(k, [-0.2, -over], [17.8, -over], (w) => {
    k.box(w / 2, low - 0.02, -over / 2, w, 0.03, over, '#2c2825')
    k.box(w / 2, low, 0.05, w, 0.1, 0.11, black)
  })
  k.box(12.3, high + 0.05, -northDeep + 0.03, 11, 0.08, 0.3, '#4d5154')

  // Red pyramid.
  const [a, b] = [tower.u[0] - 0.4, 7.4],
    [c, d] = [tower.v[0] - 0.4, 9.6],
    y = tower.eaves - 0.12
  const tip: [number, number, number] = [(a + b) / 2, tower.peak, -(c + d) / 2]
  const corners: [number, number, number][] = [[a, y, -c], [b, y, -c], [b, y, -d], [a, y, -d]] // prettier-ignore
  corners.forEach((p, i) => {
    slope(k, [p, corners[(i + 1) % 4], tip], clay)
    k.rod(p[0], p[1] + 0.02, p[2], tip[0], tip[1] + 0.02, tip[2], 0.08, '#8f4a32', 6)
  })
  k.box((a + b) / 2, y - 0.03, -(c + d) / 2, b - a, 0.05, d - c, '#2c2825')
  for (const v of [c, d]) k.box((a + b) / 2, y, -v, b - a + 0.1, 0.11, 0.1, black)
  for (const u of [a, b]) k.box(u, y, -(c + d) / 2, 0.1, 0.11, d - c + 0.1, black)
}

export default {
  id: north.id,
  partOf: court.id,
  name: 'Cobble Yard Tower',
  view: [1166, -381.5, 1158.8, -391, 3.6],
  eaves: eave,
  roofRise: 4.7,
  mass: (k) => {
    sited(k, north, () => build(k))
    return true
  },
} satisfies BuildingDetail
