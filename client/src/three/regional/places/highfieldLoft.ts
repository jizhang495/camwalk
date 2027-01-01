import { terrainHeight } from '@camwalk/shared'
import { foliage, leafyShrub } from '../../plants'
import { palm } from '../judgeParts'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, clipped, fan, yard, yaw } from './plans/highfieldLoft'

const ivory = 'enamel:#efeadd'
const lead = 'metal:#3b4244'

// Moulded stone jambs and the rising shoulders of the pediment.
// https://media.onthemarket.com/properties/17149609/1565985278/image-0-1024x1024.jpg
function doorway(k: Kit) {
  const stone = 'matte:#c69d64',
    edge = 'matte:#d2af72'
  const profile = [
    [0, 3.191],
    [0.319, 3.183],
    [0.422, 3.124],
    [0.503, 2.949],
    [0.557, 2.788],
    [0.634, 2.67],
    [0.769, 2.601],
    [0.935, 2.581],
  ]
  k.box(0, 2.335, 0.154, 1.745, 0.237, 0.306, stone)
  for (const s of [-1, 1]) {
    k.box(s * 0.784, 1.142, 0.146, 0.276, 2.216, 0.279, stone)
    k.box(s * 0.565, 1.161, 0.061, 0.159, 2.129, 0.123, 'matte:#a68157')
    k.box(s * 0.779, 2.253, 0.155, 0.366, 0.145, 0.357, edge)
    k.box(s * 0.789, 0.239, 0.153, 0.337, 0.289, 0.34, 'matte:#ac7e49')
    for (let i = 1; i < profile.length; i++) {
      const [a, h] = profile[i - 1],
        [b, t] = profile[i]
      k.tri([s * a, 2.441, 0.217], [s * b, 2.441, 0.217], [s * b, t, 0.217], stone)
      k.tri([s * a, 2.441, 0.217], [s * b, t, 0.217], [s * a, h, 0.217], stone)
      k.box(
        (s * (a + b)) / 2,
        (h + t) / 2,
        0.172,
        Math.hypot(b - a, t - h) + 0.025,
        0.131,
        0.318,
        edge,
        0,
        0,
        s * Math.atan2(t - h, b - a)
      )
    }
  }
  k.box(0, 2.651, 0.314, 0.096, 0.584, 0.187, 'metal:#454037')
  k.box(0, 2.581, 0.425, 0.147, 0.187, 0.146, 'glass:#9d8865')
  k.box(0, 2.702, 0.42, 0.217, 0.063, 0.197, 'metal:#3c372b')
  k.box(0, 1.24, 0.055, 0.717, 1.78, 0.063, 'glass:#514942')
  for (let i = -1; i <= 1; i++) k.box(i * 0.332, 1.233, 0.104, 0.036, 1.785, 0.038, ivory)
  for (let i = 0; i <= 5; i++) k.box(0, 0.351 + 0.353 * i, 0.101, 0.728, 0.036, 0.035, ivory)
  k.box(0, 0.268, 0.067, 0.219, 0.054, 0.042, 'metal:#756044')
}

// A single, nearly full-width, tile-faced dormer on the garden slope.
// The tall opening to its left has a shallow guard in front of the glass.
function loft(k: Kit) {
  const tint = '#354543'
  k.box(4.768, 7.111, -1.976, 8.636, 2.58, 3.572, coat('tile:#524f55').tint)
  k.box(4.769, 8.413, -1.934, 8.831, 0.176, 3.881, coat('felt:#5f6061').tint)
  k.box(4.767, 8.298, 0.032, 8.922, 0.117, 0.094, lead)
  for (const [x, w, h] of [
    [2.196, 2.864, 2.211],
    [4.794, 1.29, 1.167],
    [7.384, 1.678, 1.193],
  ]) {
    casement(k, x, 8.128 - h, w, h, -0.147, w > 2 ? 4 : 2, 'plain', tint, 1, 0.081, 'glass:#536972')
    k.box(x, 8.082 - h, -0.063, w + 0.093, 0.088, 0.212, 'enamel:#b0b2aa')
  }
  for (const x of [0.699, 3.684, 8.641]) k.box(x, 7.09, -0.112, 0.06, 2.338, 0.076, lead)
  k.box(2.191, 6.927, 0.01, 3.021, 0.042, 0.053, lead)
  k.box(2.191, 5.955, 0.01, 3.021, 0.033, 0.05, lead)
  for (const x of [0.713, 2.186, 3.671]) k.box(x, 6.434, 0.006, 0.042, 1.026, 0.037, lead)
}

function gardenRoom(k: Kit) {
  const a = 0.381,
    b = 2.25,
    c = 4.099
  k.tri([a, 2.627, -16.014], [b, 3.727, -16.014], [c, 2.627, -16.014], 'glass:#535f57')
  k.box(b, 3.127, -16.047, 0.094, 1.129, 0.087, ivory)
  k.box(b, 2.562, -16.049, 3.996, 0.132, 0.141, ivory)
  for (const s of [-1, 1]) {
    k.box(b + s * 0.993, 3.201, -16.061, 2.344, 0.143, 0.178, ivory, 0, 0, -s * 0.526)
    k.box(b + s * 1.185, 3.236, -11.519, 0.948, 0.079, 1.52, lead, 0, 0, -s * 0.523)
    k.box(b + s * 1.218, 3.294, -11.519, 0.781, 0.061, 1.337, 'glass:#768591', 0, 0, -s * 0.523)
  }
}

function greenGarage(k: Kit) {
  // Circular light above the doors and a pair of tall framed leaves.
  const green = 'enamel:#2c5d4e'
  k.rod(0.073, 3.181, -9.298, 0.073, 3.181, -9.156, 0.345, ivory, 16)
  k.rod(0.073, 3.181, -9.159, 0.073, 3.181, -9.124, 0.285, 'glass:#37433e', 16)
  k.box(0.073, 3.181, -9.113, 0.601, 0.035, 0.031, ivory)
  k.box(0.073, 3.181, -9.113, 0.035, 0.601, 0.031, ivory)
  k.box(0.073, 1.156, -9.131, 0.061, 2.218, 0.076, green)
  for (const s of [-1, 1]) casement(k, 0.073 + s * 0.628, 1.524, 1.13, 0.47, -9.146, 3, 'plain', '#365d50', 5)
}

// The view from the garden sees turf between these clipped shrubs.
// The two narrow crowns sit on the same line as the fan palm.
function garden(k: Kit) {
  const [u, v] = fan
  palm(k, u, terrainHeight(u, v), v, 4.632, 1.217)
  for (const [x, z] of clipped) {
    const y = terrainHeight(x, z)
    k.rod(x, y - 0.041, z, x, y + 0.802, z, 0.064, 'weatheredOak:#59452e', 6)
    leafyShrub(k, [x, y + 0.236, z], 0.838, 2.483, foliage('#547028'), { cards: 57, seed: x, size: 0.194 })
    leafyShrub(k, [x, y + 1.684, z], 0.98, 1.194, foliage('#829b32'), { cards: 40, seed: z, size: 0.159 })
  }
}

export default {
  *paint(k) {
    const [red] = homePlans.get('w170739142')!
    const [white] = homePlans.get('w170739093')!
    const [x, z] = at(0, 0)
    k.at(x, red.datum, z, yaw, () => {
      k.at(4.72, 0, 0, 0, () => doorway(k))
      // All four lights sit high up the front pitch below the ridge.
      const pitch = Math.atan(0.75)
      for (const u of [2.047, 4.201, 6.639, 7.834]) {
        k.box(u, 7.974, -2.929, 1.029, 0.089, 1.151, lead, pitch)
        k.box(u, 8.031, -2.886, 0.826, 0.068, 0.965, 'glass:#84939e', pitch)
      }
      k.at(9.598, 0, -7.746, Math.PI, () => loft(k))
      gardenRoom(k)
      // Bright low growth on the stone retaining wall.
      for (let i = 0; i < 6; i++)
        leafyShrub(k, [0.637 + i * 0.553, 0.643, 5.562], 0.686, 0.378, foliage('#bdd438'), {
          seed: 13 + i,
          cards: 19,
          size: 0.124,
        })
      casement(k, 10.201, 1.521, 2.07, 0.43, -9.615, 5, 'plain', '#dcdcd5', 4)
    })
    yield
    k.at(white.frame.x, white.datum, white.frame.z, Math.atan2(4.8, 5.9), () => greenGarage(k))
    yield* paintYard(k, yard)
    garden(k)
  },
} satisfies Place
