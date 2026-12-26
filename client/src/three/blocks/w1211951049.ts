import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

const cladding = 'slate:#a8afb0'
const flashing = 'metal:#798087'
const frame = 'enamel:#e2ded3'
const lead = 'enamel:#3b4044'

// Short bands of lights at the landings, with a deeper head flashing
// across the slate hanging and a continuous metal sill below the frames.
function landing(k: Kit, x: number, y: number, count: number) {
  const w = 0.625 * count + 0.07
  k.box(x, y, 0.033, w + 0.108, 1.102, 0.095, '#303539')
  k.box(x, y, 0.077, w, 1.024, 0.066, frame)
  for (let i = 0; i < count; i++) {
    const dx = x + (i - (count - 1) / 2) * 0.625
    panel(k, dx, y, 0.12, 0.55, 0.89, i === 1 ? 'glass:#566572' : 'glass:#42515b')
  }
  k.box(x, y - 0.54, 0.076, w + 0.168, 0.065, 0.211, flashing, 0.082)
  k.box(x, y + 0.563, 0.06, w + 0.216, 0.043, 0.162, flashing)
}

function stairDoor(k: Kit) {
  k.box(0, 1.287, 0.043, 1.569, 2.58, 0.112, lead)
  k.box(0, 1.29, 0.106, 1.448, 2.511, 0.068, frame)
  panel(k, 0, 2.307, 0.149, 1.307, 0.332, 'glass:#3c4850')
  k.box(0, 1.065, 0.141, 1.302, 2.062, 0.046, 'enamel:#475758')
  for (const s of [-1, 1]) {
    panel(k, s * 0.293, 1.515, 0.17, 0.489, 0.952, 'glass:#273841')
  }
  panel(k, 0, 0.17, 0.172, 1.26, 0.192, flashing)
  k.box(-0.56, 1.013, 0.193, 0.038, 0.349, 0.051, 'metal:#aea798')
  k.box(0, 2.62, 0.114, 1.79, 0.099, 0.283, flashing)
  k.box(0, 2.543, 0.17, 0.526, 0.059, 0.124, '#efe8d5')
}

export default {
  id: 'w1211951049',
  name: 'Henry Martyn Hall stair wing',
  view: [183.02, -191.16, 179.62, -193.55, 3.45],
  wall: cladding,
  eaves: 8.7,
  roof: flashing,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    // The other faces back directly on to the original hall and department store.
    const passage = x > 179
    if (!passage && !(x < 171 && z < -195)) return true
    k.box(0, 0.376, 0.019, w, 0.79, 0.066, 'stock:#c5b597')
    k.box(0, 0.785, 0.037, w, 0.066, 0.093, flashing)
    k.box(0, h - 0.05, 0.049, w + 0.084, 0.196, 0.167, flashing)
    k.box(0, h - 0.142, 0.112, w, 0.118, 0.143, lead)
    for (const y of [2.97, 5.874]) {
      panel(k, 0, y, 0.014, w, 0.092, '#5c6366')
      k.box(0, y + 0.062, 0.031, w, 0.041, 0.092, flashing)
    }
    if (passage) {
      k.at(-1.57, 0, 0, 0, () => stairDoor(k))
      for (const y of [4.496, 7.395]) landing(k, -1.57, y, 3)
      for (const dx of [0.19, 2.69]) k.box(dx, 4.687, 0.021, 0.051, 7.776, 0.048, flashing)
    } else {
      for (const y of [3.955, 6.872]) landing(k, 0.09, y, 2)
    }
    const drain = w / 2 - 0.184
    k.cyl(drain, 4.252, 0.12, 0.061, 0.061, 8.525, lead, 8)
    for (const y of [0.195, 2.838, 5.742, 8.28]) k.box(drain, y, 0.088, 0.17, 0.074, 0.183, flashing)
    return true
  },
  extra(k, { points }, h) {
    // The main gable faces south. The short chamfered bay next to the
    // neighbouring yard retains the lower, flat lead roof.
    type Point = [number, number, number]
    const eave = ([x, z]: Vec2): Point => [x, h, z]
    const [, nw, ne, se, sw] = points.map(eave)
    const north: Point = [174.885, 10.8, -197.62]
    const south: Point = [177.385, 10.8, -190.28]
    k.tri(sw, se, south, cladding)
    k.tri(ne, nw, north, cladding)
    const tile = 'slate:#988f82'
    k.tri(nw, sw, south, tile)
    k.tri(nw, south, north, tile)
    k.tri(north, south, se, tile)
    k.tri(north, se, ne, tile)
    k.rod(...north, ...south, 0.096, flashing, 8)
    for (const end of [se, sw]) k.rod(...end, ...south, 0.071, frame, 6)
  },
} satisfies BuildingDetail
