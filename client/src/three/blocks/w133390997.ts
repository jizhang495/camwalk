import type { BuildingDetail } from './types'
import { sheet } from '../regional/placeParts'
import { between, door, elevations, light, pitch, point } from './brickyardEstate'

// The low buff gable beside Coldhams Road is separate from the shed behind.
// Railpen's May 2025 boards, pp. 1 and 4, show the roof from the railway side.
const brick = 'stock:#e5d5ae'
const slate = 'slate:#85848b'
const h = 5.2

export default {
  id: 'w133390997',
  name: 'Brickyard Industrial Estate',
  aliases: ['Cambridge Electrical Wholesale', "Hilary's Wholesale"],
  view: [2187.646, -692.995, 2195.503, -688.772, 2.34],
  wall: brick,
  roof: slate,
  eaves: h,
  roofRise: 2.5,
  mass(k, site) {
    const p = site.points
    // Carry the south gable width through to the opposite gable. The rest
    // of the stepped footprint forms a shallower roof behind the ridge.
    const rear = between(p[6], p[5], 0.83)
    pitch(k, [p[6], p[7], p[0], rear], h, 2.5, slate, brick)
    const wing = [rear, p[1], p[2], p[3], p[4], p[5]]
    const hip = point(between(p[1], p[4], 0.48), h + 0.87)
    wing.forEach((a, i) => sheet(k, [point(a, h), point(wing[(i + 1) % wing.length], h), hip], slate))
    elevations(
      k,
      site,
      h,
      { brick },
      {
        0: { openings: [light(0, 1.02, 3.44, 0.92, 2)] },
        1: { openings: [door(-0.88, 'enamel:#5e6962'), light(0.75, 1.34, 1.09, 1.05, 2)], pipes: [1.64] },
        2: { openings: [light(0, 1.71, 3.25, 1.27, 3)] },
        4: { openings: [light(0.28, 1.45, 1.12, 1.01, 2)] },
        5: {
          gutter: false,
          openings: [
            light(-2.96, 1.58, 3.24, 1.26, 2),
            light(1.44, 1.32, 1.06, 1.27, 2),
            light(1.44, 1.32, 3.24, 1.26, 2),
          ],
        },
        6: {
          pipes: [-4.31, 4.31],
          openings: [
            light(-2.87, 1.53, 1.07, 1.29, 2),
            door(0.09, 'enamel:#424c50', true),
            light(2.83, 1.53, 1.07, 1.29, 2),
            light(-2.87, 1.39, 3.19, 1.27, 2),
            light(0.09, 1.07, 3.19, 1.27, 2),
            light(2.83, 1.39, 3.19, 1.27, 2),
          ],
        },
        7: { gutter: false, openings: [light(0.86, 1.49, 1.72, 0.57, 2)] },
      },
      (edge, { w }) => {
        // Turn the gutter and fascia around both exposed corners of the
        // wing. The sleeves stand proud of the two straight runs.
        if (edge === 2) {
          for (const side of [-1, 1]) {
            k.box(side * (w / 2 + 0.09), h - 0.034, 0.09, 0.24, 0.14, 0.24, 'metal:#4c4745')
            k.box(side * (w / 2 + 0.05), h - 0.14, 0.05, 0.13, 0.1, 0.13, 'enamel:#e7e2d5')
          }
        }
        if (edge === 1) k.box(1.64, h - 0.106, 0.12, 0.163, 0.13, 0.184, 'metal:#4c4745')
        if (edge === 6) {
          k.box(0.09, 2.49, 0.13, 1.57, 0.11, 0.48, 'stone:#d4cdbf')
          k.box(0.09, 2.557, 0.13, 1.62, 0.04, 0.5, 'metal:#555553')
          for (const x of [-2.87, 2.83]) k.box(x, 2.447, 0.012, 1.81, 0.15, 0.062, 'stock:#ceba93')
          k.box(0, 2.799, 0.022, w, 0.12, 0.083, 'stock:#d3bc96')
        }
        if (edge === 7) k.box(0, 2.799, 0.022, w, 0.12, 0.083, 'stock:#d3bc96')
      }
    )
    return true
  },
} satisfies BuildingDetail
