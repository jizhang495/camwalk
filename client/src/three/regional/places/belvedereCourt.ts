import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { apartments } from '../glenalmondParts'
import { pave } from '../placeParts'
import { panel } from '../../wallPanel'

// The Belvedere, Homerton Street. Two long wings meeting at a round tower,
// a third enclosing the garden. Cambridge 2000, 2 March 2007:
// https://www.cambridge2000.com/cambridge2000/html/2007/P30217591.html
// Garden and projecting glass rails (Tylers brochure, 2019):
// https://media.onthemarket.com/properties/7671051/1146461236/document-0.pdf
// The triplex occupies the 8th to 10th floors:
// https://search.savills.com/property-detail/gbcarscas230255
// The EA 2019 roof range (11.9–17.6 m) captures the wings, not the crown.
// The long south-west return is modelled continuously with the main block
// as in the local OSM relation. 33 m top, radii, bay spacing and the lobby
// recess on the Homerton Street side are estimates.
const wings = apartments({
  floors: 6,
  height: 17.6,
  plaster: 'stock:#c6ad81',
  crown: 'metal:#899195',
  court: 'wBff',
  faces: {
    2: 'wfBwfwwBwfwwBwfwwB',
    4: 'BwfwwBwfww',
    7: 'fwBwffBwf',
    9: 'D',
    10: 'f',
    12: 'BfwffwBfwfwB',
    13: 'BfwwBfwwBfwwBfwwBfwwBfw',
    16: 'ff',
    17: 'f',
    18: 'f',
    19: 'f',
    20: 'f',
    21: 'f',
    22: 'f',
    23: 'f',
    24: 'wfBwwfBwwfBwwfBwwfBwwfB',
    26: 'wBfwffBwf',
    30: 'wfBwwBwf',
    34: 'wfBwwBwf',
  },
})

function lantern(k: Kit) {
  const silver = 'metal:#abb1b2'
  const centre = [1205.8, 1553.8]
  const radius = 9.45
  const sides = 32
  const sector = Math.PI / sides
  const fascia = radius * Math.cos(sector)
  k.at(centre[0], 17.56, centre[1], 0, () => {
    for (let floor = 0; floor < 5; floor++) {
      const y = floor * 3.06
      const r = radius - (floor === 4 ? 0.95 : 0)
      k.cyl(0, y + 1.53, 0, r, r, 3.06, 'glass:#45535a', sides)
      k.cyl(0, y + 0.1, 0, r + 1.16, r + 1.16, 0.21, silver, sides)
      // Match the chord of each glass panel to the radius of the floor slab.
      for (let i = 0; i < sides; i++) {
        k.at(0, y, 0, (2 * i + 1) * sector, () => {
          const z = r * Math.cos(sector)
          const outer = (r + 1.08) * Math.cos(sector)
          panel(k, 0, 1.52, z + 0.025, 0.089, 3.06, silver)
          if ((i + floor * 2) % 8 < 2) panel(k, 0, 2.82, z + 0.019, 2 * r * Math.sin(sector), 0.46, silver)
          panel(k, 0, 0.72, outer, 2 * (r + 1.08) * Math.sin(sector), 1.02, 'plateGlass:#889da0')
          panel(k, 0, 1.24, outer + 0.014, 2 * (r + 1.08) * Math.sin(sector), 0.055, silver)
        })
      }
    }
    // Two cornices with a dark reveal between them.
    k.cyl(0, 15.34, 0, radius + 0.56, radius + 0.56, 0.17, silver, sides)
    k.cyl(0, 15.49, 0, fascia, fascia, 0.15, 'metal:#536166', sides)
    k.cyl(0, 15.63, 0, radius + 0.38, radius + 0.38, 0.16, silver, sides)
    k.cyl(0, 15.87, 0, 4.05, 4.05, 0.36, 'metal:#868f93', sides)
  })
}

export default {
  homes: {
    r2998620(k, site) {
      wings(k, site)
      lantern(k)
    },
  },
  *paint(k) {
    // Preserve the triangular lawn and carry the pale court paving right up
    // to the irregular inside wall. No public through-route is assumed.
    pave(
      k,
      [
        [1173.1, 1624.9],
        [1199.7, 1563.3],
        [1224.8, 1625.2],
        [1198.8, 1638],
        [1175.3, 1630.4],
      ],
      -0.029,
      'flags:#cdc3af'
    )
    yield
    pave(
      k,
      [
        [1183.2, 1618.9],
        [1198.9, 1578.7],
        [1215.7, 1617.4],
        [1201.5, 1623.8],
      ],
      -0.015,
      'grass:#95a367'
    )
    yield
    pave(
      k,
      [
        [1193.7, 1647],
        [1198, 1652.6],
        [1200.8, 1650.6],
        [1198, 1657.8],
        [1190.5, 1654.7],
      ],
      -0.024,
      'flags:#c1b7a3'
    )
  },
} satisfies Place
