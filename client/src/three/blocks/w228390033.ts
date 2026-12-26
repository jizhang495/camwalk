import { deck, opening } from '../regional/accordiaParts'
import { pierced, sectional, type Opening } from '../regional/ironworksParts'
import { walls, threshold } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Centre for Material Culture, viewed from the Gilpin Road footpath.
// https://historicengland.org.uk/listing/the-list/list-entry/1390525 (2003)
// https://maa.cam.ac.uk/open-cambridge-tour-stores (2025)
// The 1950s War Room has a projecting parapet and steel doors at the NE
// corner. Four intake hoods and raised vents break up the 1960s extension.
// EA 2022 composite 6.5–8.8 m. The division, roof steps, shutter lines,
// tints, exact duct positions and ivy cover are estimates.
const concrete = 'stone:#bebcb1',
  coping = 'stone:#a29f95',
  dark = 'metal:#545a57'
const model: BuildingDetail = {
  id: 'w228390033',
  name: 'Centre for Material Culture',
  aliases: ['Cambridge Nuclear Bunker', 'Regional Seat of Government'],
  view: [702.2, 1779.35, 690.55, 1784.78, 3.17],
  wall: concrete,
  roof: coping,
  eaves: 6.5,
  roofRise: 2.3,
  mass(k, site) {
    const p = site.points
    const main = p.slice(0, 8)
    const north = [p[7], p[8], p[9], p[0]]
    const paint = (old: boolean) => {
      const high = old ? 6.5 : 8.28
      const ring = old ? north : main
      walls(
        k,
        site,
        high,
        (face, foot, i) => {
          const { w } = face,
            cuts: Opening[] = []
          const joint = i === ring.length - 1
          if (old && joint) return
          const bottom = joint ? 6.44 : foot
          if (old && i === 0) {
            const x = w / 2 - 2.98
            cuts.push(opening(x, threshold(k, site, face, x) + 0.05, 2.53, 2.45, sectional(dark), 0.46, coping))
            k.box(x, 2.73, 0.46, 3.16, 0.22, 1.07, coping)
            k.box(x - 1.53, 1.52, 0.07, 0.22, 0.32, 0.105, dark)
          }
          pierced(k, [-w / 2, w / 2], [bottom, high], old ? concrete : 'stone:#b3afa2', cuts)
          for (let j = 1; j < Math.ceil(w / 2.35); j++) {
            const x = w * (j / Math.ceil(w / 2.35) - 0.5)
            if (old && i === 0 && Math.abs(x - w / 2 + 2.98) < 1.38) continue
            panel(k, x, (bottom + high) / 2, 0.006, 0.018, high - bottom, 'stone:#979589')
          }
          k.box(0, high - 0.083, old ? 0.055 : -0.04, w + 0.13, 0.19, old ? 0.52 : 0.23, coping)
          if (!old && i === 2) {
            for (const u of [-0.32, -0.19, 0.19, 0.32]) {
              const x = u * w
              panel(k, x, 6.39, 0.02, 2.51, 1.6, 'matte:#353734')
              for (let j = 0; j < 8; j++) k.box(x, 5.75 + j * 0.19, 0.09, 2.5, 0.055, 0.22, dark)
              for (const sign of [-1, 1]) k.box(x + sign * 1.31, 6.41, 0.46, 0.19, 1.78, 1.06, concrete)
              k.box(x, 7.36, 0.49, 2.86, 0.19, 1.14, concrete)
            }
          }
          if (old && i === 1) {
            for (let j = 0; j < 27; j++) {
              const x = (j - 13) * 0.36 + 1.3
              const top = 4.85 + Math.sin(j * 0.37) + 0.36 * Math.cos(j * 2.6)
              k.box(x, (top + foot) / 2, 0.078, 0.39, top - foot, 0.13 + 0.03 * Math.sin(j), 'foliage:#5e7338')
            }
          }
        },
        ring
      )
      deck(k, ring, high - 0.04, 'matte:#797b75')
    }
    paint(false)
    paint(true)
    for (const [x, z] of [
      [684.2, 1817.5],
      [691.5, 1815.1],
      [702.5, 1810.3],
      [706.7, 1820.6],
    ]) {
      k.box(x, 8.48, z, 1.19, 0.51, 1.12, dark, 0, 0.37)
      k.box(x, 8.78, z, 1.44, 0.13, 1.34, coping, 0, 0.37)
    }
    return true
  },
}
export default model
