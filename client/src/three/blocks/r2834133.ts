import type { BuildingDetail } from './types'
import { near } from './regionalDetails'
import { laboratoryEntry, stripLights } from '../regional/engineeringGlazing'
import { panel } from '../regional/westCambridgeLabs'

// RMJM, Roger Needham Building. Do not retain the former tenant's signs.
// https://www.cambridge2000.com/cambridge2000/html/2002/P3275652.html
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/roger-needham-building
// The private mapped pedestrian rectangle overlaps the west wall. Keep the
// mapped wall line and put the canopy above head height on this side.
const bronze = 'metal:#565149'
const silver = 'metal:#bebdb5'
const model: BuildingDetail = {
  id: 'r2834133',
  name: 'Roger Needham Building',
  view: [-1679.8, -796.3, -1658.6, -801.1, 4.7],
  wall: 'brick:#b57d5f',
  roof: 'metal:#777a7a',
  roofRise: 0,
  eaves: 12.7,
  facade(k, { a, w, h }) {
    const vestibule = near(a, -1656.7, -808.3)
    const recess = near(a, -1601.8, -781.4)
    k.box(0, h - 0.08, 0.057, w + 0.02, 0.19, 0.19, silver)
    k.box(0, 0.22, 0.046, w, 0.45, 0.13, 'stone:#807b73')
    if (vestibule || recess) {
      panel(k, 0, h / 2, 0.036, w - 0.08, h - 0.36, 'glass:#516c78')
      const n = vestibule ? 10 : 8
      for (let i = 0; i <= n; i++) {
        const x = (i / n - 0.5) * (w - 0.18)
        const bottom = vestibule && Math.abs(x) < 3.16 ? 3.31 : 0.06
        k.box(x, (bottom + h) / 2, 0.078, 0.092, h - bottom, 0.154, silver)
      }
      for (const y of [3.92, 4.73, 7.92, 8.72, 11.92]) k.box(0, y, 0.122, w, 0.094, 0.23, bronze)
      if (vestibule) laboratoryEntry(k, 0, false)
      return true
    }
    if (w < 5.4) return true
    // Long external ribbons grouped between brick piers. Fewer divisions
    // on the short returns and on the four walls of the open court.
    const runs = Math.max(1, Math.round(w / 10.25))
    const step = w / runs
    for (let i = 0; i < runs; i++) {
      k.at(step * (i + 0.5 - runs / 2), 0, 0, 0, () => {
        for (let j = 0; j < 3; j++) {
          const y = 0.95 + j * 3.95
          stripLights(k, step - 0.45, y, 2.24, 1.72, bronze, (i + j) % 3 ? 'glass:#6a7e82' : 'glass:#63777c')
          k.box(0, y + 2.53, 0.116, step - 0.58, 0.095, 0.28, silver)
        }
      })
    }
    return true
  },
  extra(k) {
    // Keep the plant on the west strip, clear of the inner court.
    k.at(-1645, 12.7, -805, -0.26, () => {
      k.box(0, 0.72, 0, 10.1, 1.44, 22.5, 'metal:#858888')
      for (let i = 0; i < 5; i++) k.box(0, 0.28 + i * 0.27, 0, 10.26, 0.054, 22.68, 'metal:#5c6265')
      k.box(0, 1.46, 0, 10.32, 0.08, 22.72, silver)
    })
  },
}
export default model
