import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, yaw, yard } from './plans/highfieldBays'

// The newer sale photographs show the open diamonds, much warmer
// garage door and deep rear dormer absent from the 2015 street view.
function gates(k: Kit) {
  const oak = 'weatheredOak:#806c51'
  for (const x of [7.381, 8.289, 9.162]) k.box(x, 1.162, 0.934, 0.107, 2.412, 0.128, oak)
  k.box(8.262, 2.499, 0.934, 2.084, 0.153, 0.218, oak, 0, 0, -0.104)
  for (const x of [7.841, 8.723]) {
    k.box(x, 1.518, 0.972, 0.312, 0.312, 0.037, 'matte:#48392e', 0, 0, Math.PI / 4)
    for (const sign of [-1, 1]) {
      k.box(x + sign * 0.079, 1.604, 1.01, 0.26, 0.037, 0.055, oak, 0, 0, -sign * 0.785)
      k.box(x + sign * 0.079, 1.439, 1.01, 0.26, 0.037, 0.055, oak, 0, 0, sign * 0.785)
    }
  }
}

function conversion(k: Kit) {
  const face = coat('tile:#ac5b41').tint
  const caps = 'metal:#363536'
  k.box(3.95, 7.084, -6.268, 7.019, 2.427, 3.156, face)
  k.box(3.936, 8.349, -6.312, 7.249, 0.129, 3.337, caps)
  k.at(7.805, 0, -7.887, Math.PI, () => {
    for (const [u, w] of [
      [1.769, 1.272],
      [4.137, 1.302],
      [6.142, 0.612],
    ]) {
      casement(k, u, 6.985, w, 1.044, 0.012, w > 1 ? 2 : 1, 'plain', '#e2dfd4', 6)
      k.box(u, 6.933, 0.098, w + 0.107, 0.091, 0.183, 'matte:#c9c8bb')
    }
  })
}

// No. 9 has two sets of French windows under one lintel, spanning
// several very short segments in the footprint. Set the garden
// casements once in the house frame and keep the doors closed.
function gardenWindows(k: Kit) {
  const white = '#e6e2d8'
  k.at(0, 0, 0, Math.PI, () => {
    casement(k, -5.412, 3.788, 1.265, 1.434, 7.698, 2, 'top', white)
    casement(k, -1.943, 3.786, 1.854, 1.425, 7.721, 3, 'top', white)
    casement(k, -7.54, 1.223, 1.164, 1.044, 18.553, 2, 'top', white)
    for (const x of [-1.177, -3.576]) {
      casement(k, x, 0.104, 1.844, 2.11, 12.416, 2, 'plain', white)
    }
    k.box(-2.374, 2.274, 12.419, 4.566, 0.104, 0.11, coat('gault:#c8af89').tint)
  })
  k.at(7.314, 0, -5.52, Math.PI / 2, () => casement(k, 0, 3.749, 0.731, 1.298, 0.016, 1, 'top', white))
}

export default {
  *paint(k) {
    const [nine] = homePlans.get('w170739012')!
    const [eleven] = homePlans.get('w430531369')!
    const [seven] = homePlans.get('w430531639')!
    const [x, z] = at(0, 0)
    k.at(x, nine.datum, z, yaw, () => {
      gates(k)
      gardenWindows(k)
      for (const u of [1.235, 3.487, 4.753]) {
        const pitch = -Math.atan(0.748 / 4.71)
        k.box(u, 3.13, -9.784, 0.938, 0.097, 1.183, 'metal:#463e3c', pitch)
        k.box(u, 3.202, -9.795, 0.739, 0.063, 0.959, 'glass:#657788', pitch)
      }
    })
    yield
    k.at(seven.frame.x, seven.datum, seven.frame.z, Math.atan2(5, 6.1), () => {
      conversion(k)
      k.box(-0.888, 1.103, 0.245, 1.772, 2.184, 0.083, 'weatheredOak:#ab6035')
      k.box(-0.888, 1.135, 0.31, 0.066, 2.17, 0.051, 'weatheredOak:#8c452e')
      k.box(-0.888, 2.251, 0.219, 1.923, 0.157, 0.127, 'weatheredOak:#ba7248')
    })
    // The long return at No. 11 is seen from the next garden.
    k.at(eleven.frame.x, eleven.datum, eleven.frame.z, Math.atan2(-eleven.frame.dz, eleven.frame.dx), () => {
      const pitch = Math.atan(0.742 / 1.692)
      for (const v of [10.544, 14.873]) {
        k.box(0.946, 2.801, -v, 0.974, 0.089, 1.093, 'metal:#47403a', 0, 0, pitch)
        k.box(0.914, 2.869, -v, 0.779, 0.073, 0.901, 'glass:#647c86', 0, 0, pitch)
      }
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
