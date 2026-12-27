import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { lid } from '../regional/forumFrame'
import { cycleStand } from '../regional/stEdmundsCycles'
import { elevation, panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The 2024 college plan marks a long cycle shelter across the drive from
// the lodge. Trees screen part of its low roof in the 1 m surface survey.
// https://www.lucy.cam.ac.uk/sites/default/files/inline-files/Lucy-map-2024.pdf
const top = 2.48,
  grey = 'metal:#797f81',
  steel = 'enamel:#3b4746'
const clear = 'plateGlass:#a9b4af'

function screen(k: Kit, width: number, base: number, back: boolean, gate: boolean) {
  const bays = Math.max(1, Math.round(width / 2.96)),
    span = width / bays
  const rail = gate ? 0.09 : 0.26
  // A lower kick rail and framed panels mark the existing solid edge. The
  // drive side is open to view through the grille, including the clipped corner.
  for (let i = 0; i < bays; i++) {
    const x = -width / 2 + (i + 0.5) * span
    if (back) {
      panel(k, x, (base + 1.64) / 2, -0.06, span, 1.64 - base, i % 2 ? '#796449' : '#71634f')
      const boards = Math.round(span / 0.17)
      for (let j = 1; j < boards; j++)
        panel(k, x + span * (j / boards - 0.5), (base + 1.64) / 2, -0.054, 0.014, 1.64 - base, '#433931')
      k.box(x, 1.64, -0.052, span, 0.083, 0.11, steel)
      panel(k, x, 1.99, -0.08, span - 0.1, 0.62, clear)
    } else {
      const bars = Math.ceil(span / 0.18)
      for (let j = 1; j < bars; j++) k.box(x + span * (j / bars - 0.5), 1.17, 0.006, 0.023, 2.31, 0.029, steel)
      if (gate) {
        const edge = x + span / 2 - 0.22
        k.box(edge, 1.08, 0.036, 0.18, 0.37, 0.056, steel)
        k.box(edge, 1.08, 0.09, 0.034, 0.26, 0.045, 'metal:#afb5af')
      }
      k.box(x, (base + rail) / 2, -0.04, span, rail - base, 0.125, '#656461')
    }
  }
  for (let i = 0; i <= bays; i++) {
    const x = (width - 0.096) * (i / bays - 0.5)
    k.box(x, (base + top - 0.08) / 2, -0.042, 0.099, top - base - 0.08, 0.096, steel)
    k.box(x, 0.19, -0.04, 0.135, 0.21, 0.14, grey)
  }
  for (const y of [rail, 2.24]) k.box(0, y, 0.005, width, 0.071, 0.071, steel)
  k.box(0, 2.406, -0.015, width + 0.065, 0.185, 0.24, grey)
  k.box(0, 2.318, 0.085, width + 0.048, 0.044, 0.098, '#454844')
}

export default {
  id: 'w151911707',
  name: 'Cycle shelter opposite Oldham Hall, Lucy Cavendish College',
  partOf: 'w130068004',
  view: [-461.2, -786.7, -467, -798.4, 1.65],
  eaves: top,
  roofRise: 0,
  wall: steel,
  roof: grey,
  mass(k, site) {
    const p = site.points
    lid(k, p, top, grey)
    lid(k, p, 2.328, '#646869', true)
    p.forEach((a, i) =>
      elevation(k, site, a, p[(i + 1) % p.length], (w, base) => {
        screen(k, w, Math.min(base, -0.18), i === 2 || i === 3, i === 1)
        if (i === 4) {
          for (let j = -2; j <= 2; j++) k.box(j * 2.88, 2.264, -2.63, 0.087, 0.129, 5.19, steel)
          // Leave room for the paved entrance drive along this side.
          const level = foundationLevel(site)
          for (let j = -6; j <= 6; j++) {
            const x = j * 1.24
            const y = k.scope === 'building' ? 0 : k.ground(x, -1.13) - level
            k.at(x, y, -1.13, j % 2 ? 1.37 : -1.53, () =>
              cycleStand(k, 8 + j, [-6, -4, -1, 0, 4, 6].includes(j) ? 1 : 0)
            )
          }
        }
      })
    )
    return true
  },
} satisfies BuildingDetail
