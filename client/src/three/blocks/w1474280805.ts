import type { Kit } from '../kit'
import { light, pierced, type Opening } from '../regional/ironworksParts'
import { threshold, walls } from '../regional/placeParts'
import { panel } from '../wallPanel'
import {
  alloy,
  frame,
  louvre,
  service,
  skin,
  sliders,
  unitTenRoof,
  vacantFascia,
  visor,
} from './southRetailPark'
import type { BuildingDetail } from './types'

// Northern part of the old Unit 10. The glass begins at Dunelm's setback.
// https://www.geograph.org.uk/photo/6567493
// https://cambridgeretailpark-future.com/wp-content/uploads/2025/05/Cambridge-Retail-Park-Banners-May-2025.pdf#page=4
// https://cambridgeretailpark.co.uk/stores/lidl/
// https://democracy.cambridge.gov.uk/documents/s45145/18-0858-FUL%20Cambridge%20Retail%20Park%20Unit%2010%20Newmarket%20Road.pdf#page=2
const eaves = 8.7

// Suspended square sign above the sliding doors, with a raised disc and i.
function shopSign(k: Kit, x: number) {
  k.box(x, 5.29, 0.165, 4.02, 4.02, 0.362, 'enamel:#123a77')
  k.cyl(x, 5.29, 0.36, 1.87, 1.87, 0.062, '#c12c31', 36, Math.PI / 2)
  k.cyl(x, 5.29, 0.402, 1.78, 1.78, 0.054, '#f8d03f', 36, Math.PI / 2)
  k.sign(x, 5.25, 0.45, 3.37, 1.05, 'L   DL', 'transparent', '#143165', 0, {
    font: 'Georgia',
    height: 0.99,
    weight: 900,
    border: false,
  })
  k.box(x - 0.52, 5.23, 0.493, 0.32, 0.96, 0.068, '#cc2c31', 0, 0, 0.59)
  k.cyl(x - 0.78, 5.83, 0.49, 0.205, 0.205, 0.068, '#c8282f', 12, Math.PI / 2)
}

// Baskets, shelf edges and cartons behind a single continuous sheet of
// plate glass. The inner frame sits 7 cm behind the outer reveal.
function grocery(k: Kit, w: number, h: number, deep: number) {
  const spacing = w / 10
  const colours = ['#bb4834', '#e7bf61', '#759b53', '#a34b42', '#ddd6a8', '#e0934b']
  panel(k, 0, h / 2, 0, w, h, '#394349')
  k.box(0, h - 0.08, deep / 2, w, 0.1, deep, '#b4b1a2')
  for (let i = 0; i < 10; i++) {
    const x = (i - 4.5) * spacing
    if (i % 3 === 0) {
      k.box(x, 0.46, 0.26, spacing * 0.81, 0.92, 0.46, '#394541')
      for (let j = -1; j <= 1; j++)
        k.box(x + j * spacing * 0.256, 0.93, 0.288, spacing * 0.244, 0.25, 0.37, colours[(i + j + 7) % 6], 0.16)
    } else {
      for (let j = 0; j < 3; j++) {
        const y = 0.34 + j * 0.43
        k.box(x, y, 0.268, spacing - 0.065, 0.065, 0.46, '#c3bbb0')
        for (let c = 0; c < 3; c++)
          k.box(
            x + (c - 1) * spacing * 0.29,
            y + 0.2,
            0.267,
            spacing * 0.265,
            0.31,
            0.357,
            colours[(2 * j + i + c) % 6]
          )
      }
    }
    k.box(x, 2.44, 0.174, spacing * 0.68, 0.056, 0.16, '#e3dfbf')
  }
  panel(k, 0, h / 2, deep - 0.075, w, h, 'plateGlass:#93a7a7')
  for (let i = 0; i <= 10; i++) k.box((i - 5) * spacing, h / 2, deep - 0.052, 0.086, h, 0.141, frame)
  for (const y of [0.08, h - 0.042]) k.box(0, y, deep - 0.029, w, 0.092, 0.136, frame)
}

export default {
  id: 'w1474280805',
  name: 'Lidl Cambridge Retail Park',
  view: [1915.108, -556.2, 1947.4, -555.1, 3.95],
  eaves,
  roofRise: 1.7,
  roof: skin,
  wall: skin,
  mass(k, site) {
    unitTenRoof(k, site, eaves, true)
    walls(k, site, eaves, (face, base, i) => {
      const { w, h } = face,
        l = -w / 2,
        r = w / 2
      if (i === 0 || i === 1) {
        if (i === 0) {
          service(k, site, face, base, 3.2, 8.15)
          louvre(k, -9.8, 5.73, 4.1, 0.94)
        } else {
          service(k, site, face, base, -5.6)
          louvre(k, 2.75, 4.8, 2.37, 1.28)
        }
        return
      }
      if (i !== 3) {
        panel(k, 0, (base + h) / 2, 0, w, h - base, skin)
        if (i === 2) {
          // Only the last five metres stand clear of the adjoining wall.
          for (const y of [1.38, 2.85, 4.32, 5.79, 7.26]) panel(k, r - 2.52, y, 0.016, 5.04, 0.027, '#787f87')
          k.box(r - 2.56, h - 0.143, 0.064, 5.12, 0.3, 0.22, frame)
        }
        return
      }
      const first = l + 1.36,
        divide = r - 11.26,
        entry = first + 2.89
      const grade = threshold(k, site, face, entry) + 0.037
      const head = h - 5.46,
        top = h - 1.36
      const openings: Opening[] = [
        { x: entry, y: grade, w: 5.68, h: head - grade, deep: 0.242, fill: sliders },
        {
          x: (first + 5.84 + divide) / 2,
          y: 0.33,
          w: divide - first - 5.84,
          h: head - 0.33,
          deep: 0.72,
          fill: grocery,
        },
        {
          x: (first + divide) / 2,
          y: head,
          w: divide - first,
          h: top - head,
          fill: light({ cols: 13, frame, rail: 2.03, tint: 'glass:#4a5e6a', sill: false }),
        },
        {
          x: (first + r - 0.06) / 2,
          y: top,
          w: r - first - 0.06,
          h: h - top - 0.26,
          fill: light({ cols: 18, frame, tint: 'glass:#586b71', sill: false }),
        },
        {
          x: (divide + r) / 2,
          y: 0.29,
          w: r - divide - 0.19,
          h: head - 0.29,
          fill: light({ cols: 6, frame, rail: 1.87, tint: 'glass:#454c50' }),
        },
      ]
      for (const o of openings) {
        o.plain = true
        o.lining = frame
      }
      pierced(k, [l, r], [base, h], skin, openings)
      k.box((first + divide) / 2, head, 0.045, divide - first, 0.14, 0.18, frame)
      k.box(divide, (top + base) / 2, 0.014, 0.138, top - base, 0.253, alloy)
      for (const y of [1.38, 2.85, 4.32, 5.79, 7.26]) panel(k, l + 0.68, y, 0.017, 1.35, 0.028, '#787f87')
      k.box(l + 0.68, 5.69, 0.094, 0.46, 0.24, 0.2, frame)
      panel(k, l + 0.68, 5.69, 0.21, 0.38, 0.166, '#e8e9df')
      shopSign(k, entry)
      vacantFascia(k, divide, r, head, top)
      visor(k, w, h)
    })
    return true
  },
} satisfies BuildingDetail
