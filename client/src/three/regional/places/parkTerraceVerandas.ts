import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { bench, litter } from '../kiteFurniture'
import { type Hole, band, lining, panel, pierced } from '../libraryParts'
import { parked } from '../parkerFurniture'
import { flatCap, grid } from '../parkSideLights'
import { pitched, sheet, threshold, walls } from '../placeParts'
import type { Place } from '../placePainters'
import { bins, cars, seats, yaw } from './plans/parkTerraceVerandas'

// Nos. 1–6 (1835) and 9–14 (1839–40). The latter entry records
// eighteen lights and six-panel doors. The appraisal shows how the thin
// projecting copper roofs and ironwork read across both groups.
// https://historicengland.org.uk/listing/the-list/list-entry/1126129
// https://www.greatercambridgeplanning.org/media/1529/historic-core-appraisal-2016-park-terrace.pdf#page=5
// Internal plans, rear fenestration, fanlights and cast motifs estimated.
// No excavated basements or ironwork across the public approach.
const stone = 'stone:#ded3ba',
  ivory = '#f2f0e6',
  iron = 'metal:#2d3534'

function veranda(k: Kit, w: number, deck: number, copper: string) {
  const pitch = w / 18
  k.box(0, deck - 0.1, 0.62, w, 0.18, 1.3, stone)
  k.box(0, deck - 0.04, 1.28, w, 0.12, 0.09, iron)
  for (const y of [0.11, 0.88, 0.99, 2.98]) k.box(0, deck + y, 1.17, w, 0.045, 0.054, iron)
  // Two falls in the canopy, the steepest at the outboard edge.
  k.box(0, deck + 3.25, 0.44, w, 0.066, 0.96, copper, 0.138)
  k.box(0, deck + 3.074, 1.135, w, 0.066, 0.54, copper, 0.42)
  k.box(0, deck + 2.975, 1.381, w, 0.114, 0.083, iron)
  for (let j = 0; j <= 18; j++) {
    const x = (j - 9) * pitch
    k.box(x, deck + 1.47, 1.172, 0.055, 2.99, 0.055, iron)
    k.box(x, deck + 2.9, 1.172, 0.119, 0.15, 0.119, iron)
    // The brackets are set on the piers, leaving the door heads open.
    k.box(x, deck - 0.525, 0.58, 0.069, 0.081, 1.25, iron, -0.57)
    if (j === 18) continue
    for (let bar = 1; bar < 13; bar++) {
      const a = x + (pitch * bar) / 13
      panel(k, a - 0.012, a + 0.012, deck + 0.12, deck + 0.89, iron, 1.17)
    }
    for (let motif = 0; motif < 3; motif++) {
      const mx = x + (pitch * (motif + 0.5)) / 3
      for (const side of [-1, 1]) {
        // Keystone pattern cast into the narrow frieze.
        const x0 = mx + Math.min(0, 0.35 * side),
          x1 = x0 + 0.35,
          y0 = deck + 2.835 - side * 0.111,
          y1 = deck + 2.835 + side * 0.111
        sheet(
          k,
          [
            [x0, y0, 1.172],
            [x1, y1, 1.172],
            [x1, y1 + 0.038, 1.172],
            [x0, y0 + 0.038, 1.172],
          ],
          iron
        )
      }
    }
  }
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.015), deck + 1, 0.58, 0.042, 0.053, 1.18, iron)
    for (let i = 1; i < 7; i++) k.box(s * (w / 2 - 0.015), deck + 0.48, i * 0.166, 0.026, 0.98, 0.026, iron)
  }
}

function range(k: Kit, site: Feature) {
  const north = site.id === 'w161131050'
  const eaves = north ? 11 : 11.8,
    ridge = north ? 13.6 : 13.9
  const deck = north ? 3.95 : 4.12,
    depth = north ? 10.38 : 8.72
  const brick = north ? 'stock:#c4b593' : 'stock:#cabc9c'
  // The rear outriggers on the north range are separate from the main ridge.
  flatCap(k, site, eaves - 0.01, 'metal:#79776f')
  walls(k, site, eaves, (face, base, i) => {
    const { w } = face,
      holes: Hole[] = []
    if (i === 0) {
      const pitch = w / 18
      for (let bay = 0; bay < 18; bay++) {
        const x = (bay - 8.5) * pitch
        const door = bay % 6 === 2 || bay % 6 === 3
        for (const [level, s, t] of [
          [0, 0.91, 3.06],
          [1, deck + 0.07, deck + 2.67],
          [2, deck + 4.39, eaves - 1.03],
        ]) {
          if (door && level === 0) {
            const y = threshold(k, site, face, x)
            const hole: Hole = [x - 0.64, x + 0.64, y, 3.06]
            holes.push(hole)
            lining(k, hole, 0, -0.2, stone)
            const green = bay % 2 ? '#314540' : '#303841'
            panel(k, x - 0.64, x + 0.64, y, 3.06, ivory, -0.2)
            panel(k, x - 0.556, x + 0.556, y + 0.04, 2.37, green, -0.18)
            panel(k, x - 0.55, x + 0.55, 2.47, 2.98, 'glass:#4a555b', -0.18)
            for (const side of [-1, 1]) {
              panel(k, x + side * 0.185 - 0.014, x + side * 0.185 + 0.014, 2.47, 2.98, ivory, -0.162)
              for (let j = 0; j < 3; j++)
                k.box(
                  x + side * 0.256,
                  y + 0.425 + (j * (2.3 - y)) / 3,
                  -0.148,
                  0.407,
                  0.55,
                  0.046,
                  bay % 2 ? '#394f49' : '#3b444e'
                )
            }
            k.box(x + 0.36, 1.07, -0.09, 0.072, 0.072, 0.1, 'metal:#c7a772')
            k.box(x, y, 0.01, 1.37, 0.095, 0.53, stone)
          } else {
            const radius = level === 1 ? 0.68 : 0.6
            grid(
              k,
              holes,
              [x - radius, x + radius, s, t],
              3,
              level === 1 ? 5 : 4,
              ivory,
              brick,
              bay % 4 === 0 ? 'glass:#59636b' : 'glass:#414c54'
            )
            if (level !== 1) band(k, x - radius - 0.07, x + radius + 0.07, s - 0.091, s, 0.075, stone)
          }
          band(k, x - 0.74, x + 0.74, t, t + 0.172, 0.015, 'stock:#b6a484')
        }
      }
      veranda(k, w, deck, north ? 'metal:#658478' : 'metal:#637b72')
      band(k, -w / 2, w / 2, eaves - 0.66, eaves - 0.46, 0.12, stone)
      band(k, -w / 2, w / 2, eaves, eaves + 0.26, 0.047, brick)
      band(k, -w / 2, w / 2, eaves + 0.26, eaves + 0.34, 0.094, stone)
      k.at(0, 0, -depth / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: depth / 2,
          eaves,
          ridge,
          finish: 'slate:#555a63',
          wall: brick,
          over: 0.025,
          verge: 0.032,
          trim: stone,
        })
      )
      for (let j = 0; j <= 6; j++) {
        const x = (w - 1.23) * (j / 6 - 0.5)
        k.box(x, ridge, -depth / 2, 0.79, 2.3, 1.38, brick)
        k.box(x, ridge + 1.11, -depth / 2, 0.92, 0.15, 1.48, stone)
        for (const z of [-0.46, 0, 0.46])
          k.cyl(x, ridge + 1.44, z - depth / 2, 0.108, 0.133, 0.55, 'brick:#a86748', 6)
      }
    } else if ((north && i % 2 === 0) || (!north && i === 2)) {
      const n = Math.floor(w / 2.16)
      for (let j = 0; j < n; j++)
        for (const s of [0.92, deck + 0.77, deck + 4.32]) {
          const x = w * ((j + 0.5) / n - 0.5)
          grid(k, holes, [x - 0.525, x + 0.525, s, s + 1.62], 2, 2, ivory, brick)
        }
    }
    pierced(k, [-w / 2, w / 2], [base, eaves], holes, brick)
  })
}

export default {
  homes: { w172008805: range, w161131050: range },
  *paint(k) {
    parked(k, cars.slice(0, 4))
    yield
    parked(k, cars.slice(4))
    yield
    for (const p of seats) bench(k, p, yaw)
    for (const p of bins) litter(k, p, yaw)
  },
} satisfies Place
