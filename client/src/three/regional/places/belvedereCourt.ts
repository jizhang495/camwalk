import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { apartments, lights, type ApartmentFace } from '../glenalmondParts'
import { pierced, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// The Belvedere, Homerton Street. Two long wings meeting at a round tower,
// a third enclosing the garden. Cambridge 2000, 2 March 2007:
// https://www.cambridge2000.com/cambridge2000/html/2007/P30217591.html
// Garden and projecting glass rails (Tylers brochure, 2019):
// https://media.onthemarket.com/properties/7671051/1146461236/document-0.pdf
// The triplex occupies the 8th to 10th floors:
// https://search.savills.com/property-detail/gbcarscas230255
// The 33 m top, radii, bay spacing and the lobby recess on the
// Homerton Street side are estimates.
const stock = 'stock:#e0c399:#d9ccb6:0.65'
const crown = 'metal:#abb3b7'
const dark = 'metal:#515756'

// Hugh Venables, 19 September 2022, https://www.geograph.org.uk/photo/7358819
// The railway side has tall paired doors with shallow guards instead of
// the projecting glass balconies on the garden side. The silver band
// below them turns down over dark screened openings at track level.
const railway: ApartmentFace = (k, { w, h }, base) => {
  const pitch = (w - 1.4) / 6
  const holes: Opening[] = []
  for (let bay = 0; bay < 6; bay++) {
    const centre = (bay + 0.5) * pitch - w / 2
    for (const side of [-1, 1]) {
      const x = centre + side * 3.55
      holes.push({
        x,
        y: 0.16,
        w: 3.23,
        h: 3.28,
        plain: true,
        deep: 0.38,
        lining: dark,
        fill(k, width, height) {
          panel(k, 0, height / 2, 0, width, height, 'metal:#292e2c')
          for (let i = 1; i < 9; i++) panel(k, 0, (height * i) / 9, 0.02, width, 0.048, dark)
        },
      })
      for (let floor = 0; floor < 3; floor++) {
        const y = 4.48 + 3.04 * floor
        const shade = (bay + 2 * floor + side) % 5 === 0
        holes.push(
          { x, y, w: 2.53, h: 2.51, deep: 0.28, plain: true, lining: dark, fill: lights(3, false, shade) },
          {
            x: centre + 0.91 * side,
            y: y + 0.88,
            w: 1.09,
            h: 1.63,
            plain: true,
            fill: lights(1, false, !shade && bay === floor),
          }
        )
        panel(k, x, y + 0.53, 0.055, 2.55, 1.02, 'plateGlass:#758985')
        k.box(x, y + 1.05, 0.068, 2.68, 0.055, 0.061, dark)
        for (const dx of [-1.23, 0, 1.23]) panel(k, x + dx, y + 0.55, 0.084, 0.058, 1.06, dark)
      }
      holes.push({ x, y: 13.82, w: 2.59, h: 0.55, plain: true, fill: lights(3) })
    }
    if (bay) k.box(centre - pitch / 2, 9.39, 0.07, 1.04, 10.57, 0.2, 'brick:#996b51')
  }
  pierced(k, [-w / 2, w / 2], [base, 14.68], stock, holes, [[3.46, 4.28, 'concreteBlock:#c7c4b8']])
  k.box(0, 4.32, 0, w, 0.11, 0.28, crown)
  k.box(0, 13.5, 0, w, 0.15, 0.25, crown)
  // Recess the roof rooms behind a continuous terrace. The original
  // roof covers the walkway between the metal uprights.
  k.box(0, 14.71, -0.66, w, 0.14, 1.79, crown)
  k.box(0, h - 0.05, -0.65, w, 0.18, 1.95, crown)
  panel(k, 0, (h + 14.68) / 2, -1.48, w, h - 14.68, 'glass:#536469')
  panel(k, 0, 15.27, 0.04, w, 1.02, 'plateGlass:#879fa2')
  k.box(0, 15.82, 0.05, w, 0.06, 0.055, dark)
  for (let i = 0; i < 30; i++) {
    const x = ((i - 14.5) * w) / 30
    k.box(x, 16.13, -0.06, 0.081, 2.82, 0.09, crown)
    panel(k, x, 16.13, -1.46, 0.093, 2.82, crown)
  }
}

function wings(k: Kit, site: Feature) {
  // EA TL4555, 2019. Heights above terrain fall from 17–18 m to 15 m
  // at the end of edge 24, then to 12 m by the notch after edge 26.
  // Split only the roofs. All three ranges share the mapped footprint
  // and foundation, with the open garden confined to the main block.
  const p = site.points
  const main = 17.6,
    link = 15.1,
    end = 11.95
  apartments({
    floors: 6,
    height: main,
    plaster: 'stock:#c6ad81',
    crown: 'metal:#899195',
    court: 'wBff',
    outline: p.slice(7, 26),
    adjoining: { 18: link },
    faces: {
      0: 'fwBwffBwf',
      2: 'D',
      3: 'f',
      5: 'BfwffwBfwfwB',
      6: 'BfwwBfwwBfwwBfwwBfwwBfw',
      9: 'ff',
      10: 'f',
      11: 'f',
      12: 'f',
      13: 'f',
      14: 'f',
      15: 'f',
      16: 'f',
      17: railway,
      18: '.',
    },
  })(k, site)
  const wing = { ...site, holes: [] }
  apartments({
    floors: 5,
    height: link,
    plaster: stock,
    crown,
    outline: [...p.slice(25, 29), ...p.slice(3, 8)],
    adjoining: { 3: end, 8: main },
    faces: { 1: 'wfwwfwwfw', 3: '.', 5: 'BwfwwBwfww' },
  })(k, wing)
  apartments({
    floors: 4,
    height: end,
    plaster: 'brick:#b57058',
    crown,
    outline: [...p.slice(0, 4), ...p.slice(28)],
    adjoining: { 3: link },
    faces: { 2: 'wfBwfwwBwfwwBwfwwB', 6: 'fwwffwwf', 10: 'fwwffwwf' },
  })(k, wing)
}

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
