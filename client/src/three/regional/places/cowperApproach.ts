import { rigid, terrain, type Kit } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { footwayBack, forecourt } from '../footwayBack'
import { bins as wheelieBins } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { gardenWall, pave, type P3 } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { stripe } from '../yardParts'
import { at, axis, bins, cycles, pallets, pole, wall } from './plans/cowperApproach'

// John Sutton, 8 January 2022. https://www.geograph.org.uk/photo/7063913
// Three orange wheel guards on the forecourt. These parked cycles are
// scenery, with no company markings. The shop and apron are in cowperShops.
function orangeCycle(k: Kit) {
  lightBicycle(k, 17)
  const orange = 'enamel:#ff652d'
  k.box(0.45, 0.835, 0, 0.235, 0.138, 0.3, '#242524')
  k.box(0.45, 0.915, 0, 0.265, 0.022, 0.33, '#444645')
  k.rod(-0.075, 0.31, 0, 0.35, 0.72, 0, 0.049, orange, 6)
  k.rod(-0.09, 0.29, 0, -0.2, 0, 0.18, 0.012, 'metal:#4c4e4d', 5)
  k.box(-0.52, 0.329, 0, 0.6, 0.032, 0.083, '#262522')
  const point = (i: number, side: number): P3 => {
    const a = (Math.PI * i) / 8
    return [-0.52 + 0.343 * Math.cos(a), 0.335 + 0.343 * Math.sin(a), side * 0.04]
  }
  for (const side of [-1, 1]) {
    k.box(-0.54, 0.563, side * 0.042, 0.133, 0.034, 0.006, '#efebe2', 0, 0, 0.26)
    const hub: P3 = [-0.52, 0.335, side * 0.04]
    for (let i = 0; i < 8; i++) {
      const j = side > 0 ? i : i + 1
      const a = point(j, side),
        b = point(j + side, side)
      k.tri(hub, a, b, orange)
      k.tri(b, a, point(j + side, -side), orange)
    }
  }
}

function shopPallets(k: Kit) {
  const [x, z] = pallets
  rigid(k, k.ground(x, z) + 0.03, () =>
    k.at(x, 0, z, -0.243, () => {
      for (const [i, tint] of ['#18355c', '#174677'].entries()) {
        const y = i * 0.13,
          dx = i * 0.065 - 0.0325
        k.box(dx, y + 0.015, 0, 1.02, 0.03, 0.7, tint)
        for (const leg of [-0.44, 0, 0.44]) k.box(dx + leg, y + 0.065, 0, 0.105, 0.07, 0.68, tint)
        k.box(dx, y + 0.115, 0, 1.02, 0.03, 0.7, tint)
      }
    })
  )
}

function approach(k: Kit) {
  // Carry the existing asphalt to the two house paths beside the shop.
  // Stay on the landward side of the kerb and meet the shop apron end-on.
  const back = footwayBack('w436110096', 1)
  terrain(k, () => {
    forecourt(back, [at(11.32, 6.83), at(17.78, 6.83)], (a, b, c) => k.tri(a, b, c, 'asphalt:#ab9e95'))
    // The birch stands in a dark soil cut-out on the dropped apron. Follow
    // its 81 mm rise over 1.5 m and the slight fall towards the shop wall.
    const soil = (s: number, r: number): P3 => {
      const [x, z] = at(s, r)
      return [x, -0.009 + (s - 5.38) * 0.054 - (r - 6.12) * 0.0048, z]
    }
    const near = soil(5.81, 6.16),
      far = soil(6.79, 7.04)
    k.tri(near, soil(5.81, 7.04), far, 'matte:#484333')
    k.tri(near, far, soil(6.79, 6.16), 'matte:#484333')
    // Rust-red tactile slabs at the pole, following the shared path's fall.
    const slab = (s: number, r: number): P3 => {
      const [x, z] = at(s, r)
      return [x, 0.036 + ((r - 2.95) * 0.036) / 3.2, z]
    }
    const a = slab(17.11, 3.12),
      b = slab(17.11, 3.92),
      c = slab(18.71, 3.92),
      d = slab(18.71, 3.12)
    k.tri(a, b, c, 'tactile:#ac725a', [
      [0, 0],
      [0, 2],
      [4, 2],
    ])
    k.tri(a, c, d, 'tactile:#ac725a', [
      [0, 0],
      [4, 2],
      [4, 0],
    ])
  })
  pave(k, [at(11.32, 6.83), at(13.8, 6.83), at(13.8, 8.48), at(11.32, 8.48)], 0.03, 'asphalt:#ab9e95')
  gardenWall(k, wall, 0.61, 'brick:#a77d65:#9b816b:0.94', 'brick:#93674f', 0.23)
  wheelieBins(k, bins)
  shopPallets(k)
}

export default {
  *paint(k) {
    approach(k)
    yield
    // A single two-way pedestrian crossing post. The view shows green
    // along Cherry Hinton Road. There is no simulated signal phase here.
    signal(k, pole, [-1.814, 1.328], true)
    stripe(k, axis, [5.55, 8.85], 2.79, { wide: 0.073, finish: 'marking:#b79e67' })
    yield
    for (const cycle of cycles) {
      const [x, z] = cycle.at
      // The raised apron falls a few millimetres back from the footway.
      rigid(k, k.ground(x, z) + 0.058, () => k.at(x, 0, z, cycle.yaw, () => orangeCycle(k)))
      yield
    }
  },
} satisfies Place
