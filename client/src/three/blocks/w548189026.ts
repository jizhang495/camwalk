import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// AECOM, 16 September 2024, site photograph 6. The dark blue units,
// pale windows and shallow roof are visible across the reeds.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_5.pdf#page=27
const blue = 'enamel:#334980',
  frame = 'metal:#ced0c8',
  sill = 'metal:#9aa6ac'
const trim = 'metal:#2b3959',
  seal = '#222b3a'
const eaves = 3.25

function light(k: Kit, x: number, tint: string) {
  k.box(x, 1.78, 0.027, 1.18, 1.226, 0.039, seal)
  k.box(x, 1.78, 0.055, 1.088, 1.132, 0.028, tint)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.561, 1.78, 0.078, 0.069, 1.211, 0.091, frame)
    k.box(x, 1.78 + s * 0.57, 0.085, 1.086, 0.063, 0.082, frame)
  }
  k.box(x, 2.058, 0.086, 1.069, 0.043, 0.064, frame)
  k.box(x, 1.151, 0.113, 1.254, 0.058, 0.196, sill)
}

function door(k: Kit, x: number, base: number, vision: boolean) {
  k.at(x, base, 0, 0, () => {
    k.box(0, 1.094, 0.032, 1.13, 2.188, 0.041, seal)
    k.box(0, 1.08, 0.061, 1.004, 2.087, 0.042, 'enamel:#445987')
    for (const s of [-1, 1]) k.box(s * 0.551, 1.082, 0.088, 0.056, 2.18, 0.111, frame)
    k.box(0, 2.176, 0.094, 1.16, 0.055, 0.119, frame)
    k.box(0, -0.052, 0.098, 1.17, 0.194, 0.231, 'stone:#b8b3ab')
    if (vision) {
      k.box(0, 1.49, 0.092, 0.478, 0.781, 0.024, sill)
      k.box(0, 1.49, 0.109, 0.389, 0.691, 0.019, 'glass:#65757a')
    }
    k.box(0.364, 0.975, 0.096, 0.067, 0.221, 0.029, sill)
    k.box(0.31, 1.027, 0.124, 0.17, 0.039, 0.067, frame)
    k.box(0, 2.325, 0.093, 0.37, 0.122, 0.135, trim)
    k.box(0, 2.315, 0.155, 0.319, 0.077, 0.042, '#e4e2cf')
  })
}

export default {
  id: 'w548189026',
  name: 'Loverose Way site office from Brook Leys',
  // This is a view over the pond from the public grass walk. The haul
  // road and the car park serving the cabins are both private.
  view: [-2467.7, -1616.8, -2465.93, -1504.65, 2.1],
  eaves,
  roofRise: 0,
  wall: blue,
  roof: 'metal:#a5abac',
  facade(k, { w, x }) {
    const long = w > 10,
      yard = long && x < -2468,
      east = !long && x > -2464
    const modules = long ? 8 : east ? 1 : 3
    const pitch = w / modules
    k.box(0, 0.045, 0.021, w, 0.45, 0.064, trim)
    k.box(0, 0.275, 0.033, w, 0.066, 0.095, sill)
    k.box(0, eaves - 0.134, 0.047, w + 0.025, 0.232, 0.109, 'enamel:#2b4275')
    k.box(0, eaves + 0.006, 0.033, w + 0.06, 0.062, 0.161, trim)
    for (let i = 0; i <= modules; i++) {
      const u = (i - modules / 2) * pitch
      k.box(u, 1.654, 0.041, i === 0 || i === modules ? 0.11 : 0.055, 2.912, 0.072, trim)
    }
    if (east) {
      // Group of four pale openings at the end of the blue range.
      for (let i = 0; i < 4; i++) light(k, -2.81 + i * 1.57, i === 2 ? 'glass:#a7b4aa' : 'glass:#7a8b8e')
      k.box(3.649, 1.62, 0.072, 0.077, 2.851, 0.069, frame)
    } else if (!long) {
      k.box(1.79, 2.112, 0.076, 1.24, 0.671, 0.104, trim)
      for (let i = 0; i < 6; i++) k.box(1.79, 1.874 + 0.096 * i, 0.133, 1.159, 0.069, 0.078, sill, 0.32)
    } else {
      const openings = yard ? [0, 1, 3, 4, 6, 7] : [0, 2, 3, 5, 7]
      for (const i of openings) {
        light(k, (i - 3.5) * pitch + (yard ? -0.29 : 0.24), i % 3 ? 'glass:#657986' : 'glass:#869391')
      }
      if (yard) {
        door(k, -1.5 * pitch, 0.132, true)
      } else {
        door(k, 0.5 * pitch, 0.096, false)
        for (const s of [-1, 1]) k.cyl(s * (w / 2 - 0.27), 1.688, 0.118, 0.055, 0.055, 2.967, sill, 7)
      }
    }
    return true
  },
} satisfies BuildingDetail
