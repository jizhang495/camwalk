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

// The 2024 closing sale still had a signed entrance, a tall clear bay and
// three lower covered windows before the gym. Keep the frame, omit the tenant.
// https://www.geograph.org.uk/photo/7841802
// https://cambridgeretailpark-future.com/proposals/
// https://docs.planning.org.uk/20240913/179/SI9KCRDXFL800/f0ojkjbodutcooh7.pdf#page=3
// https://cambridgeretailpark-future.com/wp-content/uploads/2025/05/Cambridge-Retail-Park-Banners-May-2025.pdf#page=3
const eaves = 8.6
const brick = 'stock:#dfac85'

// The three poster bays retained a narrow dark frame within the buff piers.
// Unlettered backing boards stand in for the changing promotional graphics.
function covered(tint: string) {
  return (k: Kit, w: number, h: number, d: number) => {
    panel(k, 0, h / 2, 0, w, h, tint)
    panel(k, 0, 0.58, 0.026, w, 1.16, '#36604f')
    for (let i = -1; i <= 1; i++) panel(k, (i * w) / 4, h / 2, 0.042, 0.038, h, '#727675')
    panel(k, 0, h / 2, d - 0.09, w, h, 'plateGlass:#889799')
    for (const s of [-1, 1]) k.box((s * (w - 0.105)) / 2, h / 2, d - 0.075, 0.105, h, 0.15, frame)
    for (const y of [0.06, h - 0.07]) k.box(0, y, d - 0.058, w, 0.123, 0.157, frame)
    k.box(0, -0.032, d / 2 + 0.03, w + 0.06, 0.08, d + 0.084, alloy)
  }
}

export default {
  id: 'w42231372',
  name: 'Cambridge Retail Park Unit 10B',
  view: [1902.437, -519.208, 1934.04, -518.63, 3.85],
  wall: brick,
  roof: skin,
  eaves,
  roofRise: 1.7,
  mass(k, site) {
    unitTenRoof(k, site, eaves, false)
    walls(k, site, eaves, (face, base, i) => {
      const { w, h } = face,
        l = -w / 2,
        r = w / 2
      if (i === 0) {
        service(k, site, face, base, -14.2, 7.6)
        // High lean-to over the yard, cut short of the detached shelters.
        k.box(5.3, 5.82, 1.04, 30.6, 0.22, 2.18, alloy, 0.072)
        k.box(5.3, 5.687, 2.13, 30.7, 0.31, 0.105, frame)
        for (const x of [-9, -2, 5, 12, 19]) k.rod(x, 4.64, 0.04, x, 5.598, 1.86, 0.083, alloy, 6)
        return
      }
      if (i === 1) {
        service(k, site, face, base, -12.7, -6.8)
        louvre(k, 8.92, 5.75, 3.72, 1.17)
        louvre(k, 13.48, 5.75, 3.72, 1.17)
        return
      }
      if (i !== 3) {
        // Blank party faces against the other span and the gym.
        panel(k, 0, (h + base) / 2, -0.035, w, h - base, skin)
        return
      }
      const head = h - 5.46,
        top = h - 1.36,
        joint = l + 10.1,
        pier = l + 14.28
      const entry = l + 3.12,
        grade = threshold(k, site, face, entry) + 0.04
      const openings: Opening[] = [
        { x: entry, w: 5.89, y: grade, h: head - grade, deep: 0.24, fill: sliders },
        {
          x: l + 8.07,
          w: 3.79,
          y: 0.235,
          h: head - 0.235,
          fill: light({ cols: 2, frame, rail: 1.86, tint: 'glass:#454c50' }),
        },
        {
          x: (joint + pier) / 2,
          w: pier - joint - 0.18,
          y: 0.26,
          h: top - 0.26,
          fill: light({ cols: 2, frame, rail: head - 0.26, tint: 'glass:#45555b' }),
        },
        {
          x: -0.08,
          y: top,
          w: w - 0.33,
          h: h - top - 0.26,
          fill: light({ cols: 18, frame, tint: 'glass:#586b71', sill: false }),
        },
      ]
      const pitch = (r - pier - 0.63) / 3
      for (let j = 0; j < 3; j++)
        openings.push({
          x: pier + 0.31 + (j + 0.5) * pitch,
          w: pitch - 0.94,
          y: 0.36,
          h: 5.2,
          deep: 0.33,
          fill: covered(['#808981', '#777e78', '#818989'][j]),
        })
      for (const o of openings) {
        o.plain = true
        o.lining = frame
      }
      pierced(k, [l, r], [base, h], brick, openings)
      vacantFascia(k, l, joint, head, top)
      for (const x of [l + 0.066, joint, pier])
        k.box(x, (base + top) / 2, 0.058, 0.125, top - base, 0.157, frame)
      for (const y of [3.91, 6.75]) {
        k.box(l + 3.8, y, 0.153, 7.56, 0.068, 0.064, 'metal:#7c7064')
        for (const x of [l + 0.65, l + 3.75, l + 6.5]) k.box(x, y, 0.196, 0.148, 0.12, 0.046, frame)
      }
      visor(k, w, h)
    })
    return true
  },
} satisfies BuildingDetail
