import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { elevation, masonry, opening, panel } from './botolphMasonry'
import { both, flatRoof } from './sidneyCourts'

const facing = 'brick:#e0c2af',
  coping = 'metal:#6f7376'
const spandrel = 'metal:#484746',
  frame = 'metal:#d2d0c8'
const roof = 3.213,
  deck = 2.536

// The low garden projection has a terrace behind the brick piers.
// The upper accommodation of Blundell Court has its own footprint.
function terrace(k: Kit, w: number, base: number, bays: number) {
  const pitch = (w - 0.381) / bays
  const lights = Array.from({ length: bays }, (_, i) =>
    opening((i + 0.5 - bays / 2) * pitch, pitch - 0.387, 0.598, 2.356, 0.154)
  )
  masonry(k, w, base, roof, facing, lights, '#9a674f')
  for (const o of lights) {
    const { x, w, sill, head } = o
    panel(k, x, (sill + head) / 2, -0.151, w, head - sill, 'glass:#364249', 1, 0.623)
    for (const s of both) {
      panel(k, x + s * (w / 2 - 0.144), 1.479, -0.135, 0.221, 1.689, '#796958', 0.851, 0.502)
      panel(k, x + s * (w / 2 - 0.035), 1.479, -0.115, 0.071, 1.76, frame)
    }
    k.box(x, 1.479, -0.073, 0.069, 1.754, 0.139, frame)
    k.box(x, 0.557, 0.021, w + 0.064, 0.119, 0.226, coping)
    k.box(x, 2.764, 0.014, w, 0.812, 0.112, spandrel)
    panel(k, x, 2.749, 0.085, 0.025, 0.764, '#232422')
    k.box(x, 3.188, 0.035, w + 0.071, 0.081, 0.18, coping)
  }
  for (let j = 0; j <= bays; j++) {
    const x = (j - bays / 2) * pitch
    k.box(x, (base + 3.427) / 2, 0.021, 0.377, 3.427 - base, 0.191, facing)
    k.box(x, 3.457, 0.016, 0.433, 0.093, 0.239, coping)
  }
  k.box(0, 3.393, -0.041, w, 0.098, 0.123, coping)
}

function barDoor(k: Kit, w: number, base: number, grade: number) {
  const x = 3.014 - w / 2
  const door = opening(x, 2.019, grade + 0.113, grade + 2.474, 0.228)
  const strip = opening(-w / 2 + 1.102, 0.924, 0.713, 2.231)
  masonry(k, w, base, roof, facing, [door, strip])
  panel(k, strip.x, 1.471, -0.149, strip.w, 1.523, 'glass:#584b42', 0.948, 0.611)
  k.box(strip.x, 0.672, -0.019, 1.045, 0.124, 0.228, coping)
  panel(k, x, grade + 1.291, -0.217, door.w, 2.384, 'glass:#383739', 0.877, 0.502)
  for (const s of both) {
    const u = x + s * 0.507
    k.box(u, grade + 0.436, -0.167, 0.971, 0.688, 0.113, '#825138')
    for (const y of [0.798, 2.191]) k.box(u, grade + y, -0.14, 0.985, 0.11, 0.102, '#966241')
    k.box(x + s * 0.967, grade + 1.284, -0.137, 0.111, 2.347, 0.135, '#75452c')
    k.box(x + s * 0.117, grade + 1.213, -0.056, 0.039, 0.453, 0.059, frame)
  }
  k.box(x, grade + 1.293, -0.137, 0.09, 2.352, 0.115, '#825138')
  k.box(x, grade + 0.046, -0.073, 2.224, 0.139, 0.433, 'flags:#c2b7a6')
  k.box(x, 2.806, 0.044, 2.473, 0.593, 0.162, spandrel)
  k.box(x, 2.583, 0.139, 2.547, 0.089, 0.224, coping)
  k.box(x + 1.228, grade + 1.383, 0.074, 0.167, 0.276, 0.083, spandrel)
  k.box(x + 1.228, grade + 1.437, 0.124, 0.1, 0.064, 0.021, '#a3ada7')
  k.box(0, roof, 0.027, w, 0.129, 0.216, coping)
  k.box(0, 3.393, -0.041, w, 0.098, 0.123, coping)
  for (const s of both) k.box(s * (w / 2 - 0.101), 3.304, -0.063, 0.137, 0.253, 0.137, coping)
  k.box(-w / 2 + 0.339, (roof + base) / 2, 0.087, 0.096, roof - base, 0.133, coping)
}

export default {
  id: 'w147456506',
  name: 'Sidney Sussex, Blundell Court garden terrace',
  view: [256.669, -411.395, 262.629, -400.728, 3.4],
  wall: facing,
  roof: coping,
  eaves: roof,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[6], p[5], (w, base) => terrace(k, w, base, 4))
    elevation(k, site, p[5], p[2], (w, base, grade) => barDoor(k, w, base, grade(3.014 - w / 2)))
    elevation(k, site, p[7], p[6], (w, base) => terrace(k, w, base, 1))
    elevation(k, site, p[8], p[7], (w, base) => terrace(k, w, base, 1))
    for (const [i, j] of [
      [2, 14],
      [12, 10],
      [10, 8],
    ]) {
      elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base, roof, facing))
    }
    // The last metre of the link coincides with the Blundell Court wall
    // on w147456496. Close this end only when exporting the bar alone.
    if (k.scope !== 'district') elevation(k, site, p[14], p[12], (w, base) => masonry(k, w, base, roof, facing))
    // The dark panels rise past the terrace floor and form its parapet.
    flatRoof(k, p, deck, 'flags:#b3a593')
    // The 2019 grid is flat over the lawn front. Its sole high patch is
    // beside the library, in the narrow link back to the adjoining block.
    elevation(k, site, p[2], p[14], (w) => {
      k.box(-w / 2 + 0.988, (7.16 + deck) / 2, -0.601, 1.91, 7.16 - deck, 1.126, facing)
      k.box(-w / 2 + 0.988, 7.522, -0.601, 1.927, 0.817, 1.137, spandrel)
      k.box(-w / 2 + 0.988, 7.985, -0.601, 2.093, 0.139, 1.273, coping)
      for (let i = 0; i < 6; i++) panel(k, -w / 2 + 0.989, 7.222 + i * 0.114, -0.009, 1.781, 0.043, coping)
    })
    return true
  },
} satisfies BuildingDetail
