import type { BuildingDetail, Elevation } from './types'
import type { Kit } from '../kit'
import { near } from './regionalDetails'
import { panel, reveal, sheet } from '../regional/westCambridgeLabs'
import { laboratoryEntry } from '../regional/engineeringGlazing'

// Grimshaw and RHP, 2019. The cast shadows come from fins on the outer faces.
// The narrow court catches light through its uninterrupted upper glazing.
// https://www.eng.cam.ac.uk/uploads/pages/files/issue26engineeringnewsletter.pdf#page=3
// https://www.ribaj.com/buildings/regional-awards-2022-east-grimshaw-with-rhp-civil-engineering-building-university-of-cambridge-education
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/civil-engineering-building
const grey = 'metal:#596168'
const trim = 'metal:#c1c7c5'
const channel = 'enamel:#293641'
const cladding = 'enamel:#71838c'

// Hugh Venables, 4 March 2024, https://www.geograph.org.uk/photo/7723378
// Dark recessed lights and square posts turn onto the west walk.
// Keep the backing wall continuous behind the posts.
function groundLights(k: Kit, x: number, w: number, posts: number[]) {
  panel(k, x, 1.29, 0.046, w, 2.63, 'glass:#141e25')
  k.box(x, 2.61, 0.122, w, 0.128, 0.268, channel)
  for (const u of posts) k.box(u, 1.24, 0.137, 0.222, 2.64, 0.244, 'enamel:#343e43')
}

// The south end facing Car Park 2 is clad in flat cassettes. Two panels
// deep per storey, with a darker horizontal channel at the slab edges.
function southEnd(k: Kit, { a, w, h }: Elevation) {
  const left = near(a, -1595.9, -715.9)
  const middle = near(a, -1589.5, -716.2)
  const right = near(a, -1578.1, -710.9)
  const corner = near(a, -1599.6, -721.3)
  const half = w / 2
  const slot = left ? half - 0.95 : middle ? -1.43 : right ? 0.94 - half : undefined
  const wide = middle ? 1.87 : 1.21
  const reflection = middle ? 'glass:#54839c' : 'glass:#4a748a'
  const levels = [0.12, 4.14, 8.38, 12.46]
  panel(k, 0, h / 2, 0.024, w, h, channel)
  for (let i = 0; i < 3; i++) {
    const low = corner && !i ? 2.65 : levels[i] + 0.102
    const top = levels[i + 1] - 0.102
    const fill = (l: number, r: number) => {
      const count = Math.max(1, Math.round((r - l) / 0.94))
      const pitch = (r - l) / count
      for (let j = 0; j < count; j++) {
        const x = l + (j + 0.5) * pitch
        for (const f of [0.25, 0.75])
          panel(k, x, low + (top - low) * f, 0.118, pitch - 0.034, (top - low) / 2 - 0.037, cladding)
      }
    }
    if (slot === undefined) fill(-half, half)
    else {
      fill(-half, slot - wide / 2)
      fill(slot + wide / 2, half)
      // The blue lights are recessed below a dark opaque panel on
      // each floor. Leave the strip continuous across the floor bands.
      const height = top - low - 1.03
      reveal(k, slot, low + height / 2, 0.046, wide, height, 0.095, channel, i ? reflection : 'glass:#233946')
      k.box(slot, low - 0.032, 0.139, wide - 0.073, 0.039, 0.053, trim)
      panel(k, slot, top - 0.49, 0.066, wide - 0.08, 0.95, 'enamel:#374852')
    }
    const y = levels[i + 1]
    k.box(0, y, 0.059, w, 0.204, 0.092, 'enamel:#4c5d69')
  }
  for (const s of [-1, 1]) {
    k.box(s * (half - 0.027), 6.29, 0.07, 0.054, 12.45, 0.146, grey)
    if (slot !== undefined) k.box(slot + (s * wide) / 2, 6.29, 0.069, 0.042, 12.45, 0.154, channel)
  }
  const parapet = left || right ? h + 0.29 : h
  k.box(0, (12.54 + parapet) / 2, 0.013, w, parapet - 12.54, 0.205, 'enamel:#50606a')
  // The dark folded edge continues around both returns underneath
  // the bright coping, above the lighter grey cassettes.
  k.box(0, 12.584, 0.119, w + 0.023, 0.087, 0.135, channel)
  k.box(0, parapet, 0.018, w + 0.034, 0.082, 0.286, trim)
  if (corner) groundLights(k, 0, w, [0.41 - half, 0, half - 0.41])
}

// Four concentrations in the 2019 EA return reach 16.5–17.2 m.
// The front pair sits just clear of the mapped courtyard. Venables
// shows three slender silver pipes above each of these pitched tops.
function cowl(k: Kit, rise: number, pipes: number) {
  const eave = rise - 0.66
  k.box(0, eave / 2, 0, 1.95, eave, 3.34, grey)
  for (let i = 0; i < 5; i++) k.box(0, eave - 0.89 + i * 0.18, 0, 2.04, 0.093, 3.46, channel)
  for (const s of [-1, 1]) {
    const z = s * 1.74
    k.tri([-s, eave, z], [s, eave, z], [0, rise, z], channel)
    sheet(k, [0, rise, -z], [0, rise, z], [s, eave, z], [s, eave, -z], grey)
    for (const end of [-1.74, 1.74]) k.rod(0, rise, end, s, eave, end, 0.04, trim, 5)
  }
  if (pipes) {
    for (const x of [-0.46, 0, 0.46]) {
      k.cyl(x, rise + pipes / 2 - 0.2, -0.88, 0.157, 0.157, pipes + 0.4, trim, 10)
      k.cyl(x, rise + pipes - 0.03, -0.88, 0.169, 0.169, 0.059, grey, 10)
    }
  }
}

const model: BuildingDetail = {
  id: 'r9133710',
  name: 'Civil Engineering Building',
  view: [-1605.7, -711.6, -1592.5, -748.2, 5.3],
  eaves: 13.3,
  roofRise: 0,
  wall: grey,
  roof: 'grass:#8e9264',
  facade(k, face) {
    const { a, b, w, h } = face
    if (a[1] > -722 && b[1] > -722) {
      southEnd(k, face)
      return true
    }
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
    const fin = arrival ? 'enamel:#1e302e' : trim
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
        if (arrival && !row && i >= bays - 2) {
          groundLights(k, x, span, [x - span / 2])
          panel(k, x, 3.76, 0.045, span - 0.061, 2.18, 'glass:#263a41')
          continue
        }
        const solid = !court && row < 2 && (w < 10 || (i + row) % 6 === 0)
        panel(k, x, y, 0.03, span - 0.11, high, solid ? 'metal:#879398' : 'glass:#66818c')
        if (!solid) {
          panel(k, x, y, 0.051, 0.064, high, 'metal:#303c41')
          panel(k, x, y + high * 0.3, 0.056, span - 0.11, 0.064, 'metal:#3e4a50')
        }
        const depth = court ? 0.14 : 0.39
        k.box(x - span / 2 + 0.044, y, depth / 2, 0.092, high + 0.4, depth, fin)
        // The west fins have pale leading edges when seen head-on.
        if (arrival) panel(k, x - span / 2 + 0.044, y, depth + 0.006, 0.092, high + 0.4, trim)
        if (!court && !solid) k.box(x, y, 0.118, 0.064, high + 0.25, 0.255, fin)
      }
    }
    if (arrival) laboratoryEntry(k, -span, true)
    return true
  },
  extra(k, _site, h) {
    // The metre survey resolves the broad housings. The additional
    // pipe heights are estimates from the March 2024 photograph.
    // https://www.netzerocarbonguide.co.uk/guide/designing-and-building/materials-strategy/civil-engineering-building-university-of-cambridge
    for (const [x, z, top, pipes] of [
      [-1577.15, -759.42, 17.01, 0],
      [-1568.3, -756.41, 17.17, 0],
      [-1584.55, -730.1, 17.15, 3.16],
      [-1575.4, -727.68, 16.54, 3.65],
    ]) {
      k.at(x, h, z, -0.26, () => cowl(k, top - h, pipes))
    }
  },
}
export default model
