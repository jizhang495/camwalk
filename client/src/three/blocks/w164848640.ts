import type { Kit } from '../kit'
import { at, mix, panel } from './botolphMasonry'
import { lead, range, slateRoof } from './kingsSouth'
import type { BuildingDetail } from './types'

// The eastern of the two low structures between the service yard and
// Queens' Fellows' Garden. The dark roof has transverse standing seams.
// https://www.collywestonstoneslatemine.co.uk/projects/
// https://historicengland.org.uk/listing/the-list/list-entry/1326651
const frame = 'enamel:#303334'
const sheet = 'metal:#596064'
const coping = 'stone:#b09c7c'
const eaves = 2.212,
  ridge = 2.712

function end(k: Kit, w: number, west: boolean) {
  k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [0, ridge, 0], frame)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.057), eaves / 2 - 0.121, 0.026, 0.127, eaves + 0.271, 0.113, frame)
    k.rod((s * w) / 2, eaves, 0.022, 0, ridge, 0.022, 0.071, sheet, 6)
    if (west) {
      panel(k, s * 0.667, 1.079, 0.028, 1.269, 2.128, '#252728', 0.96, 0.54)
      k.box(s * 0.084, 1.091, 0.058, 0.046, 2.182, 0.073, frame)
      k.box(s * 0.148, 1.084, 0.083, 0.158, 0.071, 0.101, sheet)
    }
  }
  k.box(0, eaves - 0.046, 0.049, w, 0.097, 0.133, frame)
}

export default {
  id: 'w164848640',
  name: 'Bodley’s Court, east outbuilding',
  view: [-177.865, 91.569, -180.532, 82.447, 1.714],
  wall: frame,
  roof: sheet,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    range(k, site, p[0], p[3], eaves, frame, (w) => end(k, w, true))
    range(k, site, p[2], p[1], eaves, frame, (w) => end(k, w, false))

    // Confine the masonry backing to the mapped length of the building.
    range(k, site, p[3], p[2], eaves, 'rubble:#cfc4a9', (w) => {
      // Short brick repairs to the older clunch, stepped by the course.
      for (const [x, y, width] of [
        [-4.531, 0.35, 1.214],
        [-1.814, 1.512, 0.714],
        [3.543, 0.724, 0.966],
        [5.964, 0.351, 0.692],
      ]) {
        panel(k, x, y, 0.014, width, 0.167, 'brick:#998778')
        panel(k, x - 0.047, y + 0.165, 0.014, width - 0.292, 0.163, 'brick:#a08a75')
      }
      k.box(0, 0.071, 0.044, w, 0.362, 0.178, 'stone:#87785e')
      k.box(0, 1.872, 0.051, w + 0.095, 0.161, 0.185, coping)
      k.box(0, 2.049, 0.014, w, 0.201, 0.074, frame)
      k.box(0, eaves, 0.039, w + 0.129, 0.134, 0.142, sheet)
      for (let i = 1; i < 6; i++) k.box((i / 6 - 0.5) * w, 2.044, 0.075, 0.081, 0.249, 0.104, frame)
      k.box(-w / 2 + 0.653, 2.022, 0.118, 1.163, 0.113, 0.084, 'enamel:#dcb945')
    })
    range(k, site, p[1], p[0], eaves, 'enamel:#323635', (w) => {
      for (let i = 0; i < 6; i++) {
        const x = ((i - 2.5) * w) / 6
        panel(k, x, 1.128, 0.019, w / 6 - 0.104, 2.049, '#444948', 0.861, 0.389)
        k.box(x, 1.119, 0.048, 0.041, 2.102, 0.07, frame)
        k.box(x, 1.184, 0.075, 0.216, 0.061, 0.09, sheet)
        for (const y of [0.42, 1.912]) panel(k, x, y, 0.048, w / 6 - 0.062, 0.064, frame)
        if (i !== 0) k.box(x - w / 12, 1.013, 0.054, 0.096, 2.412, 0.132, frame)
      }
      k.box(0, eaves - 0.023, 0.078, w + 0.132, 0.144, 0.172, sheet)
      k.box(0, 0.031, 0.053, w, 0.123, 0.211, coping)
    })
    const west = mix(p[0], p[3], 0.5),
      east = mix(p[1], p[2], 0.5)
    slateRoof(k, site, sheet, eaves, ridge, [
      [p[3], p[2], west, east],
      [p[1], p[0], east, west],
    ])
    k.rod(...at(west, ridge), ...at(east, ridge), 0.06, lead, 6)
    for (let i = 1; i < 6; i++) {
      const top = at(mix(west, east, i / 6), ridge)
      k.rod(...top, ...at(mix(p[3], p[2], i / 6), eaves), 0.036, lead, 6)
      k.rod(...top, ...at(mix(p[0], p[1], i / 6), eaves), 0.036, lead, 6)
    }
    return true
  },
} satisfies BuildingDetail
