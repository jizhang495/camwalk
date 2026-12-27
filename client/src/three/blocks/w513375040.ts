import { door, light, pierced, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { alloy, frame, louvre } from './southRetailPark'
import type { BuildingDetail } from './types'

// The low square building by the roundabout is visible below the gym in
// the second aerial on page 1, and at the lower right of the site on page 3.
// https://cambridgeretailpark-future.com/wp-content/uploads/2025/05/Cambridge-Retail-Park-Banners-May-2025.pdf#page=3
// https://www.openstreetmap.org/way/513375040
const eaves = 3.18,
  panels = 'metal:#626d75'

export default {
  id: 'w513375040',
  name: 'Cambridge Retail Park south entrance',
  tenantUnverified: true,
  view: [1897.299, -440.427, 1905.107, -437.73, 1.61],
  wall: panels,
  roof: alloy,
  eaves,
  roofRise: 0,
  mass(k, site) {
    sheet(
      k,
      site.points.map(([x, z]): P3 => [x, eaves, z]),
      alloy
    )
    walls(k, site, eaves, (face, base, i) => {
      const { w, h } = face,
        holes: Opening[] = []
      if (i === 2) {
        holes.push({
          x: 0,
          y: 0.91,
          w: 4.73,
          h: 1.19,
          plain: true,
          deep: 0.151,
          lining: frame,
          fill: light({ frame, cols: 3, tint: 'glass:#6a858a', shade: 0.23 }),
        })
        k.box(0, 2.57, 0.272, w + 0.36, 0.174, 0.734, frame)
        for (const s of [-1, 1]) {
          k.box(s * 2.46, 1.57, 0.06, 0.11, 1.815, 0.184, frame)
          k.rod(s * 2.462, 2.17, 0.092, s * 2.462, 2.49, 0.574, 0.033, frame, 6)
        }
        // Ribbed lid with a low vent near its north-east corner.
        for (let j = -7; j <= 7; j++) k.box(0, h + 0.032, -2.85 + j * 0.33, 5.42, 0.076, 0.043, 'metal:#dadbd7')
        k.box(-1.28, h + 0.163, -4.18, 0.84, 0.35, 0.71, panels)
        k.box(-1.28, h + 0.37, -4.18, 0.99, 0.099, 0.84, alloy)
      } else if (i === 1) {
        const exit = 1.57
        holes.push({
          x: exit,
          y: threshold(k, site, face, exit) + 0.028,
          w: 1.03,
          h: 2.21,
          plain: true,
          fill: door('enamel:#42515a', frame),
        })
        k.box(exit, 2.374, 0.074, 0.41, 0.113, 0.165, '#e3e2ce')
      } else if (i === 3) {
        k.box(0.26, 2.053, 0.112, 4.86, 1.96, 0.174, 'enamel:#dd5328')
        k.sign(0.26, 2.43, 0.231, 4.36, 0.825, 'WELCOME', 'transparent', '#fff8e6', 0, {
          font: 'Arial',
          tracking: 0.015,
          height: 0.952,
          border: false,
        })
        panel(k, 0.26, 1.794, 0.221, 4.33, 0.044, '#f09e70')
      } else {
        louvre(k, 1.59, 2.36, 1.35, 0.5)
        k.box(-1.73, 1.06, 0.067, 0.76, 1.23, 0.144, 'metal:#7c888b')
        k.box(-1.49, 1.04, 0.17, 0.05, 0.205, 0.08, frame)
      }
      pierced(k, [-w / 2, w / 2], [base, h], panels, holes)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.072), h / 2, 0.027, 0.132, h, 0.096, frame)
      if (i !== 1) panel(k, 0, (base + 0.31) / 2, 0.021, w, 0.31 - base, '#303941')
      if (i === 0 || i === 1) for (let j = -2; j <= 1; j++) panel(k, j, 1.55, 0.015, 0.025, 2.98, frame)
      k.box(0, h - 0.03, -0.018, w + 0.074, 0.237, 0.264, 'metal:#8d969c')
    })
    return true
  },
} satisfies BuildingDetail
