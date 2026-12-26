import type { BuildingDetail } from './types'
import { terrain, type Kit } from '../kit'
import { forecourt } from './regionalDetails'
import { deck } from '../regional/accordiaParts'
import { slope, timberDoors } from '../regional/barnabasChurch'
import { sheet, walls } from '../regional/placeParts'

// Feilden Fowles, 2022. The lower L has a service return to the
// north-west. The upper hall sits over the full-width southern limb.
// There is no EA range. Roof levels, fold count, depths and the split
// between kitchens and hall are estimates based on the published elevations.
// https://www.domusweb.it/en/architecture/gallery/2022/06/09/a-manifesto-of-low-tech-principles-in-a-21st-century-arts-and-crafts-building.html
const pink = 'plaster:#c48371'
const rose = 'plaster:#ad6857'
const glass = 'glass:#415762'
const copper = 'metal:#55665e'
const glaze = ['enamel:#397369', 'enamel:#4a8672', 'enamel:#437364', 'enamel:#619884', 'enamel:#487f75']

// The folded faience tapers to expose the clerestory. Make each fold
// two ruled surfaces so it reads in silhouette as well as in sunlight.
function mantle(k: Kit, width: number, valley: boolean) {
  const count = 32,
    dx = width / count
  const height = (j: number) => (valley ? 8.35 + 4.68 * Math.abs(1 - (2 * j) / count) : 13.03)
  for (let j = 0; j < count; j++) {
    const a = dx * j - width / 2,
      b = a + dx,
      m = (a + b) / 2
    const top = height(j),
      end = height(j + 1),
      mid = (top + end) / 2
    sheet(
      k,
      [
        [a, 3.71, 0],
        [b, 3.71, 0],
        [b, end, 0],
        [a, top, 0],
      ],
      glass
    )
    const gap = valley ? 0 : 0.16
    const h = valley ? 0 : 1.42 + 0.73 * Math.sin((j * Math.PI) / 4)
    const lift = 0.11 + 0.18 * Math.sin((j * Math.PI) / 8) ** 2
    sheet(
      k,
      [
        [a, 3.79, 0.01],
        [m, 3.79, lift],
        [m, mid - 0.06, 0.28],
        [a + gap, top - h, 0.02],
      ],
      glaze[j % 5]
    )
    sheet(
      k,
      [
        [m, 3.79, lift],
        [b, 3.79, 0.01],
        [b - gap, end - h, 0.02],
        [m, mid - 0.06, 0.28],
      ],
      glaze[(j + 2) % 5]
    )
    if (j % 4 === 0) k.box(a, 6, 0.15, 0.056, 4.46, 0.33, copper)
    if (!valley) k.box(a, 11.96, 0.019, 0.046, 2.11, 0.06, copper)
  }
}
const model: BuildingDetail = {
  id: 'w1054171496',
  name: 'Homerton College Dining Hall',
  partOf: 'w148113995',
  view: [1193, 2021.6, 1173.5, 2031.2, 5.5],
  eaves: 8.35,
  roofRise: 4.68,
  wall: pink,
  mass(k, site) {
    deck(k, site.points, 3.78, copper)
    walls(k, site, 3.78, ({ w }, base, i) => {
      const n = Math.round(w / 3),
        pitch = w / n
      const service = i === 0 || i === 5
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5) * pitch - w / 2
        const entrance = (i === 3 && j === 5) || (i === 4 && j === 3)
        k.box(x, (3.65 + base) / 2, -0.085, pitch + 0.016, 3.65 - base, 0.16, service ? rose : glass)
        k.box(x - pitch / 2, (3.71 + base) / 2, 0.045, 0.32, 3.71 - base, 0.44, pink)
        k.box(x - pitch / 2, 3.21, 0.045, 0.53, 0.74, 0.46, pink)
        if (entrance) {
          // Close the small gap to the two mapped college paths w148114003
          // and w148114081. Keep these flags below their finished surface.
          if (i === 3 && k.scope === 'district') terrain(k, () => forecourt(k, x - 2.65, x + 2.65, 4.92))
          timberDoors(k, x, 2.4, 2.74, 2)
          k.box(x, 2.85, 0.38, 2.61, 0.08, 0.96, 'metal:#685147')
          for (const s of [-1, 1]) k.box(x + 0.17 * s, 1.2, 0.11, 0.05, 0.72, 0.1, 'metal:#c2985c')
        } else if (service) {
          k.box(x, 2.14, 0.019, pitch - 0.71, 1.37, 0.05, glass)
          for (let j = 0; j < 5; j++) k.box(x, 1.63 + j * 0.24, 0.09, pitch - 0.65, 0.089, 0.17, copper)
        } else {
          k.box(x, 1.65, 0.027, 0.064, 3.42, 0.082, '#805941')
          k.box(x, 2.66, 0.027, pitch - 0.18, 0.091, 0.086, '#805941')
          k.box(x, 0.17, 0.024, pitch - 0.18, 0.36, 0.14, rose)
        }
      }
      k.box(0, 3.62, 0.07, w + 0.21, 0.37, 0.66, pink)
      if (i !== 2) return
      const depth = 22.78
      // Long sides face the lawn and Harrison Drive. Both ends show the V.
      mantle(k, w, false)
      k.at(0, 0, -depth, Math.PI, () => mantle(k, w, false))
      for (const s of [-1, 1]) {
        k.at((s * w) / 2, 0, -depth / 2, (s * Math.PI) / 2, () => mantle(k, depth, true))
        const z = (depth * (s - 1)) / 2
        slope(
          k,
          [
            [-w / 2, 13.03, z],
            [w / 2, 13.03, z],
            [w / 2, 8.35, -depth / 2],
            [-w / 2, 8.35, -depth / 2],
          ],
          copper
        )
        k.box(0, 13.01, z, w + 0.16, 0.14, 0.26, copper)
      }
    })
    return true
  },
}
export default model
