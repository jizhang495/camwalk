import type { BuildingDetail } from './types'
import { near } from './regionalDetails'
import { panel } from '../regional/westCambridgeLabs'
import { laboratoryEntry } from '../regional/engineeringGlazing'

// Grimshaw and RHP, 2019. The cast shadows come from fins on the outer faces.
// The narrow court catches light through its uninterrupted upper glazing.
// https://www.eng.cam.ac.uk/uploads/pages/files/issue26engineeringnewsletter.pdf#page=3
// https://www.ribaj.com/buildings/regional-awards-2022-east-grimshaw-with-rhp-civil-engineering-building-university-of-cambridge-education
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/civil-engineering-building
const grey = 'metal:#596168'
const trim = 'metal:#c1c7c5'
const model: BuildingDetail = {
  id: 'r9133710',
  name: 'Civil Engineering Building',
  view: [-1605.7, -711.6, -1592.5, -748.2, 5.3],
  eaves: 13.3,
  roofRise: 0,
  wall: grey,
  roof: 'grass:#8e9264',
  facade(k, { a, w, h }) {
    const arrival = near(a, -1587, -769.1)
    const court = [
      [-1578.8, -751],
      [-1569.3, -748.5],
      [-1574.4, -729.5],
      [-1583.9, -732.1],
    ].some(([x, z]) => near(a, x, z))
    k.box(0, h - 0.03, 0.056, w, 0.15, 0.22, trim)
    if (w < 4) return true
    const bays = Math.max(2, Math.round(w / 3.04)),
      span = w / bays
    for (const [row, base, rise] of [
      [0, 0, 5.1],
      [1, 5.1, 4.2],
      [2, 9.3, 3.9],
    ]) {
      const high = rise - (row === 0 ? 1.15 : 0.93)
      const y = base + rise - 0.46 - high / 2
      k.box(0, base + rise - 0.19, 0.071, w, 0.33, 0.172, 'metal:#414b54')
      for (let i = 0; i < bays; i++) {
        const x = span * (i + 0.5 - bays / 2)
        if (arrival && !row && Math.abs(x + span) < span * 1.03) continue
        const solid = !court && row < 2 && (w < 10 || (i + row) % 6 === 0)
        panel(k, x, y, 0.03, span - 0.11, high, solid ? 'metal:#879398' : 'glass:#66818c')
        if (!solid) {
          panel(k, x, y, 0.051, 0.064, high, 'metal:#303c41')
          panel(k, x, y + high * 0.3, 0.056, span - 0.11, 0.064, 'metal:#3e4a50')
        }
        const depth = court ? 0.14 : 0.39
        k.box(x - span / 2 + 0.044, y, depth / 2, 0.092, high + 0.4, depth, trim)
        if (!court && !solid) k.box(x, y, 0.118, 0.064, high + 0.25, 0.255, trim)
      }
    }
    if (arrival) laboratoryEntry(k, -span, true)
    return true
  },
  extra(k) {
    // The four wind cowls clear the courtyard and sit on the two
    // long roof strips. Locations and heights are approximate.
    // https://www.netzerocarbonguide.co.uk/guide/designing-and-building/materials-strategy/civil-engineering-building-university-of-cambridge
    for (const [x, z] of [
      [-1584, -755],
      [-1590.5, -730],
      [-1563, -749],
      [-1569.5, -724],
    ]) {
      k.at(x, 13.3, z, -0.26, () => {
        k.box(0, 0.96, 0, 2.45, 1.92, 2.4, grey)
        k.box(0, 1.89, 0, 2.58, 0.8, 2.51, 'metal:#354249')
        for (let i = 0; i < 5; i++) k.box(0, 1.55 + i * 0.18, 0, 2.7, 0.065, 2.63, trim)
        k.box(0, 2.33, 0, 2.73, 0.1, 2.65, grey)
      })
    }
  },
}
export default model
