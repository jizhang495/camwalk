import type { BuildingDetail } from './types'
import { blockwork } from '../regional/fawcettCourt'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { cladding, frame, panel, screen, steel } from './franklinCourt'

// Between Franklin and Fawcett, at the north end of w164365712. The 2017
// planning statement places the nursery at ground level in the north group.
// Its front and garden screens are estimated within the 5.8 m survey envelope.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=134
// https://reports.ofsted.gov.uk/provider/16/EY396219
const top = 5.8,
  split = 2.74,
  finish = 'matte:#717370'
export default {
  id: 'w164348317',
  name: 'West Cambridge Nursery',
  view: [-1909.5, -638.1, -1906.9, -656.9, 2.55],
  wall: 'portland:#ece5d6',
  roof: finish,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    walls(k, site, top, (face, base, i) => {
      const { w } = face
      const half = w / 2
      const step = (x: number) => threshold(k, site, face, x)
      cladding(k, w, split, top, i * 9 + 4)
      if (i === 3) {
        const centre = -0.2,
          y = step(centre)
        blockwork(k, -half, centre - 2.08, base, split)
        blockwork(k, centre + 2.08, half, base, split)
        // The broad central light sits above the glazed lobby, on the path axis.
        k.box(centre, (split + base) / 2, -0.19, 4.16, split - base, 0.09, frame)
        screen(k, centre, y, -0.14, 4.16, 2.22, 4, 2)
        screen(k, centre, 2.23, -0.14, 4.16, 0.48, 4)
        k.box(centre, y - 0.04, -0.02, 4.16, 0.105, 0.41, 'portland:#c9c5bb')
        k.box(centre, 1, -0.027, 4.04, 0.036, 0.013, '#ced2cd')
        k.box(centre, 2.71, 0.255, 4.58, 0.15, 1.04, steel)
        k.box(centre, 2.79, 0.76, 4.6, 0.07, 0.067, 'metal:#8b908f')
        screen(k, centre, 3, 0.015, 4.17, 2.17, 4)
        for (const side of [-1, 1]) {
          const x = centre + side * 3.41
          screen(k, x, 1.01, 0, 1.46, 1.32, 2)
          screen(k, x, 3.54, 0.015, 1.46, 1.45, 2)
        }
        k.box(centre + 2.29, 1.32, 0.049, 0.17, 0.34, 0.092, 'metal:#757d7e')
        panel(k, centre + 2.29, 1.29, 0.103, 0.126, 0.14, frame)
        k.box(centre + 2.29, 1.21, 0.11, 0.09, 0.037, 0.031, 'enamel:#dde0dc')
      } else if (i === 1) {
        // The north side looks into the gardens. Leave a deeper strip of
        // masonry below the quieter upper lights.
        blockwork(k, -half, half, base, split)
        screen(k, -2.31, step(-2.31), 0, 3.94, 2.38, 4, 1)
        screen(k, 2.19, 0.43, 0, 3.76, 1.95, 4)
        for (const x of [-2.36, 2.23]) screen(k, x, 3.35, 0.015, 3.51, 1.71, 3)
      } else {
        blockwork(k, -half, half, base, split)
        // High narrow lights where the adjoining wings almost meet the link.
        const direction = i === 0 ? 1 : -1
        for (const x of [-4.31, -1.57]) {
          screen(k, x * direction, 1.58, 0, 1.52, 0.77, 2)
          screen(k, x * direction, 3.75, 0.015, 1.46, 1.13, 2)
        }
        screen(k, direction * 3.02, 0.78, 0, 4.26, 1.58, 4)
        screen(k, direction * 3.02, 3.37, 0.015, 4.26, 1.5, 4)
      }
    })
    sheet(
      k,
      site.points.map(([x, z]): P3 => [x, top - 0.085, z]),
      finish
    )
    return true
  },
} satisfies BuildingDetail
