import { bicycle } from '../../furniture'
import { rigid, terrain, type Kit } from '../../kit'
import { boxAt } from '../laidStreet'
import { dropped, kerb, lip, low, pairs, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { cycleStand, pave } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { angle, at, beds, front, railings, row, shelter } from './plans/whittleNorth'

// Whittle forecourt. The three risers, rails, drainage and tactile landing
// follow the 29 June 2026 photograph. The side approaches remain level.
// https://commons.wikimedia.org/wiki/File:Whittle_front.jpg
const slab = 'pavement:#d5cdbd',
  kerbStone = 'castConcrete:#cbcbc0',
  steel = 'metal:#adacab'
const near = pairs([
  -1769.56, -870.42, -1758, -867.33, -1748, -864.66, -1740, -863.56, -1726, -859.64, -1708, -854.1, -1699.41,
  -850.23,
])

function forecourt(k: Kit) {
  // Taper the private spur to its mapped width at both ends. The service
  // lane for the laboratories now approaches the yard from the east.
  pave(
    k,
    [...near, [-1700.39, -846.77], [-1708, -849.02], [-1737.9, -857.19], [-1758, -861.66], [-1770.82, -865.58]],
    -0.009,
    'asphalt:#999894'
  )
  pave(
    k,
    [...near.slice(0, -1), [-1710, -864.8], [-1729.1, -869.4], [-1758.7, -872.5], [-1766.8, -874.6]],
    -0.018,
    slab
  )
  pave(k, boxAt(at(0, 5.59), angle, 7.21, 0.81), 0.01, 'tactile:#d4bb81')
  pave(k, boxAt(at(0, 4.37), angle, 7.52, 0.12), 0.011, 'grate:#777a79')
  terrain(k, () => {
    const edge = dropped(near)
    kerb(k, low(edge, 0.65), -1)
    lip(k, low(edge, 0.34), -1, 0.62, -0.017, slab)
    for (const r of [0.3, 0.46]) stripe(k, near, r, 0.064, 'marking:#d5b568')
    k.at(front[0], 0, front[1], angle, () => {
      for (const u of beds) {
        k.box(u, 0.005, 3.5, 10.24, 0.075, 2.1, 'grass:#716b46')
        for (const v of [2.47, 4.55]) k.box(u, 0.062, v, 10.22, 0.14, 0.116, kerbStone)
        for (const s of [-1, 1]) k.box(u + 5.068 * s, 0.064, 3.51, 0.122, 0.142, 2.1, kerbStone)
      }
    })
  })
}

function entrance(k: Kit) {
  const top = k.ground(...at(0, 3.14)) + 0.36
  rigid(k, top, () =>
    k.at(front[0], 0, front[1], angle, () => {
      k.box(0, -0.29, 1.015, 6.48, 0.58, 2.23, slab)
      for (let i = 0; i < 3; i++) {
        const y = -i * 0.12,
          z = 2.33 + i * 0.374
        k.box(0, y - 0.2, z, 6.44, 0.4, 0.375, kerbStone)
        k.box(0, y + 0.002, z + 0.14, 6.45, 0.015, 0.057, 'metal:#939497')
      }
      for (const x of railings) {
        for (const [z, y] of [
          [1.57, 1],
          [3.62, 0.64],
        ])
          k.rod(x, -0.4, z, x, y, z, 0.026, steel, 8)
        k.rod(x, 1, 1.41, x, 1, 2.43, 0.027, steel, 8)
        k.rod(x, 1, 2.43, x, 0.64, 3.25, 0.027, steel, 8)
        k.rod(x, 0.64, 3.25, x, 0.64, 3.88, 0.027, steel, 8)
      }
      for (const side of [-1, 1]) {
        k.box(3.37 * side, -0.26, 2.92, 0.2, 0.45, 1.84, kerbStone, 0.266)
        k.box(3.46 * side, -0.35, 2.42, 0.07, 0.51, 1.05, 'metal:#888780')
      }
    })
  )
}

function cycleParking(k: Kit) {
  // Slim covered racks occupy the cleared eastern office site. The count
  // and roof frame are estimated from the architect's completion aerial.
  pave(k, boxAt(shelter, row, 18.4, 7.2), -0.008, 'pavement:#b2aea6')
  rigid(k, k.ground(...shelter), () =>
    k.at(shelter[0], 0, shelter[1], row, () => {
      for (let i = -4; i <= 4; i++) {
        k.box(2 * i, 2.8, 0, 1.96, 0.063, 3.57, 'metal:#c8ced1', 0.035)
        k.box(2 * i, 2.722, 0, 0.055, 0.092, 3.59, steel, 0.035)
        if (i % 2 === 0) k.box(2 * i, 1.29, 0, 0.092, 2.84, 0.098, steel)
      }
      for (const v of [-1.38, 1.38]) k.box(0, 2.62, v, 18, 0.113, 0.075, steel)
    })
  )
  terrain(k, () =>
    k.at(shelter[0], 0, shelter[1], row, () => {
      for (let i = -7; i <= 7; i++) {
        cycleStand(k, i, 0)
        if (i === -4 || i === 2)
          k.at(i + 0.17, 0, 0, 0.061, () => bicycle(k, i < 0 ? '#294756' : '#883e34', false))
      }
    })
  )
}

const place: Place = {
  *paint(k) {
    // The footway flares into a paved apron against the display window.
    pave(k, pairs([-1752.09, -934.32, -1752.19, -933.55, -1754.76, -908.61, -1758.99, -908.36]), -0.016, slab)
    forecourt(k)
    yield
    entrance(k)
    yield
    for (const u of beds) {
      thicket(k, [at(u - 4.57, 3.18), at(u + 4.57, 3.18)], 1.22, u < 0 ? 0.55 : 0.76, { size: 0.34, sprays: 7 })
      for (let i = 0; i < 21; i++) {
        const point = at(u - 4.67 + i * 0.46, 4.01 + (i % 3) * 0.058)
        tuft(k, ...point, 0.46 + (i % 4) * 0.095, i % 3 ? '#a7a76c' : '#c6b675')
      }
      yield
    }
    cycleParking(k)
    yield
    pave(
      k,
      pairs([
        -1724.76, -900.7, -1697, -902.41, -1673.1, -899.2, -1652, -889.98, -1632.3, -884.2, -1632.3, -880.7,
        -1683.3, -887.41, -1693, -889.54, -1726.7, -893.1,
      ]),
      -0.024,
      'asphalt:#a19e97'
    )
  },
}
export default place
