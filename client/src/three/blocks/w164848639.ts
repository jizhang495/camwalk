import type { Kit } from '../kit'
import { at, mix, opening, panel, stroke } from './botolphMasonry'
import { lead, range, slateRoof } from './kingsSouth'
import type { BuildingDetail } from './types'

// The short pale gable immediately west of the sheet roof at Bodley's.
// https://www.collywestonstoneslatemine.co.uk/projects/
// https://historicengland.org.uk/listing/the-list/list-entry/1326651
const lime = 'plaster:#d6c7a8'
const slate = 'slate:#b3aea5'
const eaves = 2.327,
  ridge = 3.966

function end(k: Kit, w: number) {
  k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [0, ridge, 0], lime)
  for (const s of [-1, 1]) {
    k.box(
      (s * w) / 4,
      (eaves + ridge) / 2,
      0.015,
      Math.hypot(w / 2, ridge - eaves) + 0.164,
      0.113,
      0.152,
      'slate:#888482',
      0,
      0,
      -s * Math.atan2(ridge - eaves, w / 2)
    )
  }
  k.box(0, 0.069, 0.023, w, 0.357, 0.117, 'stone:#a39277')
}

// The service opening faces the paved strip between the outbuilding and
// the range. Both leaves sit inside a masonry reveal.
function doors(k: Kit, x: number, sill: number) {
  const h = 2.069 - sill
  k.at(x, sill, 0, 0, () => {
    panel(k, 0, h / 2, -0.148, 1.913, h, '#30271f')
    for (const s of [-1, 1]) {
      for (let j = 0; j < 6; j++)
        panel(k, s * (j + 0.5) * 0.156, h / 2, -0.134, 0.148, h - 0.042, '#675447', 0.86, 0.66)
      k.box(s * 0.965, h / 2, -0.052, 0.103, h, 0.166, '#514334')
      for (const y of [0.283, h - 0.271]) k.box(s * 0.693, y, -0.115, 0.471, 0.069, 0.041, lead)
      stroke(k, s * 0.126, h - 0.374, s * 0.815, 0.367, -0.109, 0.084, '#574134')
    }
    k.box(0, 1.043, -0.072, 0.268, 0.08, 0.092, lead)
    k.box(0, 0.954, -0.024, 0.091, 0.118, 0.051, 'metal:#a38a61')
    k.box(0, h + 0.079, 0.014, 2.219, 0.149, 0.147, 'stone:#ac997c')
    k.box(0, -0.03, 0.012, 2.127, 0.089, 0.273, 'stone:#95876f')
  })
}

export default {
  id: 'w164848639',
  name: 'Bodley’s Court, west outbuilding',
  view: [-189.117, 92.197, -190.977, 85.947, 1.951],
  wall: lime,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    for (const [a, b] of [
      [0, 3],
      [2, 1],
    ])
      range(k, site, p[a], p[b], eaves, lime, (w) => end(k, w))
    range(k, site, p[3], p[2], eaves, 'rubble:#cfc4a9', (w) => {
      // The median level falls 185 mm here from the adjoining east
      // outbuilding. Hold the coping of the garden wall level across both.
      k.box(0, 0.167, 0.044, w, 0.416, 0.178, 'stone:#87785e')
      k.box(0, 2.057, 0.051, w + 0.096, 0.161, 0.185, 'stone:#b09c7c')
      panel(k, -1.974, 1.783, 0.016, 0.617, 0.153, 'brick:#998778')
      panel(k, -2.033, 1.63, 0.016, 0.834, 0.153, 'brick:#a08a75')
      panel(k, 1.71, 0.518, 0.016, 0.56, 0.231, 'brick:#998778')
      k.box(0, 2.178, 0.019, w, 0.087, 0.111, lime)
      k.box(0, eaves - 0.059, 0.074, w + 0.114, 0.128, 0.159, lead)
    })
    range(k, site, p[1], p[0], eaves, lime, (w, holes, grade) => {
      const x = 0.809,
        sill = grade(x)
      holes.push(opening(x, 1.913, sill, 2.069, 0.148))
      doors(k, x, sill)
      holes.push(opening(-1.694, 1.094, 1.398, 1.928, 0.122))
      panel(k, -1.694, 1.663, -0.122, 1.094, 0.53, '#352e28')
      for (let i = 0; i < 5; i++)
        k.box(-1.694, 1.457 + i * 0.103, -0.034, 1.094, 0.063, 0.137, '#75634c', -0.325)
      k.box(-1.694, 1.359, 0.029, 1.228, 0.105, 0.172, 'stone:#aa987d')
      k.box(0, eaves - 0.059, 0.082, w + 0.141, 0.129, 0.163, lead)
      const pipe = w / 2 - 0.207
      k.cyl(pipe, 1.019, 0.099, 0.053, 0.053, 2.469, lead, 8)
      for (const h of [0.371, 1.839, 2.175]) k.box(pipe, h, 0.091, 0.201, 0.053, 0.166, lead)
    })
    const west = mix(p[0], p[3], 0.5),
      east = mix(p[1], p[2], 0.5)
    slateRoof(k, site, slate, eaves, ridge, [
      [p[3], p[2], west, east],
      [p[1], p[0], east, west],
    ])
    k.rod(...at(west, ridge), ...at(east, ridge), 0.106, 'metal:#a9a59f', 8)
    return true
  },
} satisfies BuildingDetail
