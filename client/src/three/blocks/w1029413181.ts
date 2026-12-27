import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { opening } from '../regional/accordiaParts'
import { light, pierced, upright, type Opening } from '../regional/ironworksParts'
import { threshold, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Empty Common Community Garden, by the west approach to the footbridge.
// https://emptycommongarden.blogspot.com/2021/ (reclaimed materials)
// https://emptycommongarden.blogspot.com/2022/10/?m=0 (solar panels)
// https://emptycommongarden.blogspot.com/ (3 November 2024 review)
// The 2018 design gave a height of 3 m but a different plan. Fit the low
// roof to the mapped corners. Openings, boards and roof fall are estimates.
const eaves = 2.62,
  rise = 0.38
const timber = 'matte:#997457',
  trim = 'matte:#634c39',
  paint = 'enamel:#498f8d',
  rain = 'metal:#505650'

function leaf(k: Kit, w: number, h: number, depth: number) {
  k.box(0, h / 2, 0.022, w, h, 0.06, paint)
  const pane = w - 0.26
  panel(k, 0, h - 0.61, 0.061, pane, 0.91, 'glass:#48585b')
  for (const s of [-1, 1]) {
    k.box(s * (pane / 2 + 0.021), h - 0.61, 0.074, 0.042, 0.99, 0.048, 'matte:#7bb6ae')
    k.box(0, h - 0.61 + 0.475 * s, 0.074, pane, 0.04, 0.048, 'matte:#7bb6ae')
    panel(k, s * w * 0.199, 0.44, 0.064, w * 0.327, 0.61, 'enamel:#397d7e')
  }
  k.box(-w / 2 + 0.083, 0.96, 0.093, 0.051, 0.18, 0.044, rain)
  k.box(-w / 2 + 0.137, 0.99, 0.135, 0.164, 0.032, 0.033, 'metal:#c1c4b9')
  k.box(0, 0.012, depth / 2 + 0.044, w + 0.04, 0.053, depth + 0.12, 'stone:#aba493')
}

export default {
  id: 'w1029413181',
  name: 'Empty Common Community Garden meeting hut',
  view: [658.358, 1732.919, 647.49, 1733.755, 1.68],
  eaves,
  roofRise: rise,
  wall: timber,
  roof: 'matte:#454944',
  mass(k, site) {
    const low = eaves - 0.131,
      high = low + rise
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face,
        r = w / 2
      const holes: Opening[] = []
      const window = (x: number, sill: number, width: number, n: number, colour = 'matte:#ddd4ba') => {
        holes.push(
          opening(
            x,
            sill,
            width,
            2.12 - sill,
            light({ frame: colour, cols: n, rail: sill < 0.9 ? 0.83 : 0 }),
            0.124,
            trim
          )
        )
      }
      if (i === 1) {
        window(-3.19, 0.81, 1.56, 2)
        window(-1.29, 0.81, 1.56, 2)
        const x = 0.59,
          y = threshold(k, site, face, x) + 0.03
        holes.push(opening(x, y, 1.04, 2.17 - y, leaf, 0.153, trim))
        window(2.79, 1.05, 1.68, 3, 'matte:#acb9a4')
        for (const s of [-1, 1]) k.box(x + s * 0.569, (2.17 + y) / 2, 0.05, 0.099, 2.17 - y, 0.108, trim)
        k.box(x, 2.233, 0.067, 1.46, 0.127, 0.209, trim)

        // Rise away from the drain at the south end. Keep the solar
        // panels in the plane of the timber roof, clear of the flue.
        const pitch = Math.atan(rise / w),
          mid = eaves + rise / 2
        k.box(0, mid - 0.084, -2.255, w + 0.38, 0.168, 5.06, 'matte:#52463c', 0, 0, pitch)
        k.box(0, mid + 0.013, -2.255, w + 0.43, 0.048, 5.1, 'matte:#454944', 0, 0, pitch)
        for (const x of [-2.82, -1.74, -0.66]) {
          const y = mid + (rise * x) / w
          k.box(x, y + 0.07, -2.27, 1.048, 0.078, 1.81, 'metal:#adb6b8', 0, 0, pitch)
          k.box(x, y + 0.109, -2.27, 0.986, 0.026, 1.75, 'glass:#2e3c4b', 0, 0, pitch)
        }
        k.cyl(3.38, 3.334, -3.59, 0.091, 0.091, 0.886, rain, 9)
        k.cyl(3.38, 3.82, -3.59, 0.058, 0.17, 0.113, rain, 9)
      } else if (i === 3) {
        window(-2.87, 1.32, 1.16, 2, 'matte:#aec0aa')
        window(0.13, 0.78, 1.91, 3)
        window(2.43, 0.78, 1.91, 3)
      } else if (i === 0) {
        window(0.27, 0.9, 2.13, 3)
        k.box(0, 2.476, 0.256, w + 0.48, 0.106, 0.11, rain)
        k.cyl(0.28 - r, (2.49 + base) / 2, 0.158, 0.061, 0.061, 2.49 - base, rain, 8)
        k.box(0.28 - r, 2.422, 0.197, 0.133, 0.124, 0.18, rain)
      } else window(-0.75, 1.34, 1.68, 2, 'matte:#acb9a4')

      // Clip the weatherboard joints to the frames. Different salvaged
      // windows keep their own sill heights and pane divisions.
      pierced(k, [-r, r], [base, low], timber, holes)
      if (i !== 0)
        upright(
          k,
          [
            [-r, low],
            [r, low],
            [r, i === 3 ? low : high],
            [-r, i === 1 ? low : high],
          ],
          timber
        )
      for (let y = 0.14; y < low; y += 0.165) {
        let start = -r
        for (const o of holes) {
          if (y < o.y || y > o.y + o.h) continue
          const end = o.x - o.w / 2
          panel(k, (start + end) / 2, y, 0.01, end - start, 0.018, trim)
          start = o.x + o.w / 2
        }
        panel(k, (start + r) / 2, y, 0.01, r - start, 0.018, trim)
      }
      for (const s of [-1, 1]) {
        const top = i === 2 || (i === 1 && s === 1) || (i === 3 && s === -1) ? high : low
        k.box(s * (r - 0.05), (base + top) / 2, 0.025, 0.138, top - base, 0.096, trim)
      }
    })
    return true
  },
} satisfies BuildingDetail
