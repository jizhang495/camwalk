import type { Kit } from '../../kit'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { yard } from './plans/hurstGables'

// Short rows of red brick set flush in the cream roughcast.
function lozenge(k: Kit, x: number) {
  const widths = [0.116, 0.223, 0.327, 0.223, 0.116]
  const clay = masonry('brick:#9b4a31')
  for (let i = 0; i < widths.length; i++) k.box(x, 6.461 + i * 0.076, 0.132, widths[i], 0.075, 0.024, clay)
}

// A trellis continues the shared fence and a second short run
// fits between the arch and sill to its right.
function lattice(k: Kit) {
  const wood = 'weatheredOak:#866b51'
  for (let i = 0; i < 12; i++) k.box(6.609, 1.413, 0.058 + i * 0.265, 0.043, 0.609, 0.029, wood)
  for (let j = 0; j < 4; j++) k.box(6.579, 1.185 + j * 0.17, 1.511, 0.027, 0.028, 2.982, wood)
  for (let i = 0; i <= 6; i++) k.box(6.812 + i * 0.255, 3.087, 0.068, 0.036, 0.953, 0.036, wood)
  for (let j = 0; j <= 4; j++) k.box(7.579, 2.684 + j * 0.215, 0.091, 1.611, 0.033, 0.028, wood)
}

// The white gates close the side of the drive under the shallow canopy.
function gate(k: Kit) {
  const timber = 'enamel:#62483a'
  const face = 'enamel:#eee7df'
  k.box(-1.453, 2.425, -3.783, 2.938, 0.083, 3.907, 'ribbedMetal:#746f64')
  for (const z of [-1.884, -4.523]) k.box(-1.447, 2.347, z, 2.931, 0.164, 0.114, timber)
  for (const z of [-2.128, -4.523]) {
    k.box(-2.941, 1.142, z, 0.102, 2.429, 0.121, timber)
    k.box(-0.052, 1.142, z, 0.102, 2.429, 0.121, timber)
  }
  k.box(-1.461, 0.086, -2.016, 2.839, 0.323, 0.061, 'enamel:#d5cec4')
  k.box(-1.443, 0.953, -1.997, 0.039, 1.867, 0.034, face)
  k.box(-1.571, 1.238, -1.959, 0.081, 0.036, 0.048, 'metal:#756e60')
}

export default {
  *paint(k) {
    const [left, right] = homePlans.get('w170739151')!
    for (const home of [left, right]) {
      const {
        frame: { x, z, dx, dz },
        datum,
      } = home
      k.at(x, datum, z, Math.atan2(-dz, dx), () => {
        lozenge(k, home.bay!.centre)
        if (home === left) {
          gate(k)
          lattice(k)
          k.box(0.694, 2.623, 0.046, 0.058, 5.329, 0.078, 'enamel:#e0e1d6')
          for (const x of [4.591, 6.302]) k.box(x, 0.129, 0.515, 0.266, 0.331, 0.277, 'render:#cfb89e')
        } else paintStack(k, home, 3.421, 3.45, 9.272, 3)
      })
    }
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
