import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { angle, at, lamp, next, yard, yaw } from './plans/highfieldRoses'

const iron = 'metal:#2d2a2c'

// The front tiles stop at the square bay. A second slope carries
// a single low-profile window part way up the main roof.
function tiles(k: Kit) {
  const tile = coat('pantile:#a55b37').tint
  const pitch = Math.atan2(0.568, 0.839)
  k.box(4.293, 2.999, -0.397, 3.59, 0.118, 1.032, tile, pitch)
  k.box(4.293, 2.697, 0.038, 3.633, 0.124, 0.105, iron)
  k.box(4.293, 3.331, -0.798, 3.593, 0.143, 0.062, 'metal:#746b5d')
  const roof = Math.atan(0.59)
  k.box(6.658, 7.126, -3.594, 0.965, 0.083, 1.298, iron, roof)
  k.box(6.658, 7.178, -3.568, 0.79, 0.054, 1.098, 'glass:#829295', roof)
  for (const u of [4.425, 4.935]) {
    k.box(u, 0.536, -0.923, 0.463, 0.697, 0.037, 'enamel:#512d20')
    k.box(u, 1.457, -0.928, 0.429, 0.892, 0.029, 'glass:#494334')
  }
  k.box(4.677, 1.198, -0.893, 0.056, 2.289, 0.063, 'enamel:#602e22')
}

// The vertical shoots break into trained arms over the curved entrance.
function climber(k: Kit) {
  const twig = 'matte:#66523d'
  k.rod(3.391, 0.118, 0.217, 3.795, 1.649, 0.138, 0.053, twig)
  k.rod(3.795, 1.649, 0.138, 3.997, 2.726, 0.093, 0.038, twig)
  for (const [x, y, a, b, c, d] of [
    [3.652, 1.337, 2.751, 2.529, 1.546, 2.798],
    [3.994, 2.725, 3.241, 3.12, 3.134, 3.931],
    [3.799, 1.674, 3.169, 2.668, 2.371, 3.413],
    [3.932, 2.442, 4.431, 2.851, 5.179, 3.394],
    [3.932, 2.518, 4.214, 3.352, 3.796, 4.061],
    [2.752, 2.531, 1.289, 2.652, 0.573, 3.344],
    [1.301, 2.656, 0.589, 2.339, 0.417, 1.276],
  ]) {
    k.rod(x, y, 0.133, a, b, 0.111, 0.024, twig, 5)
    k.rod(a, b, 0.111, c, d, 0.104, 0.016, twig, 5)
    k.rod(a, b, 0.111, a - 0.297, b + 0.287, 0.135, 0.011, twig, 5)
    leafyShrub(k, [c, d, 0.119], 0.391, 0.273, foliage('#516430'), { seed: a * 2.9, cards: 11, size: 0.08 })
  }
}

function dormer(k: Kit) {
  // The window faces the side drive. The photograph shows the
  // dark boarded cheek and the thin edge of the flat roof.
  k.box(1.355, 6.592, -4.67, 2.221, 2.079, 3.284, 'matte:#544b41')
  for (let i = 0; i < 7; i++) k.box(1.348, 6.664 + i * 0.143, -3.021, 2.237, 0.027, 0.034, 'matte:#392f2a')
  k.box(1.339, 7.659, -4.662, 2.352, 0.122, 3.425, iron)
  k.at(0.238, 0, -4.637, -Math.PI / 2, () => casement(k, 0, 6.226, 2.544, 1.192, 0.003, 3, 'top', '#e3e1d6'))
}

// This glazed triangle survived the refit. The curtains are visible
// through both side lights, with a darker opening in the middle.
function loft(k: Kit) {
  const white = 'enamel:#eeeae5'
  const pitch = Math.atan2(1.631, 1.925)
  k.box(3.936, 6.357, -7.351, 3.851, 0.631, 1.04, 'matte:#58524a')
  k.tri([2.011, 6.656, -7.884], [3.936, 8.287, -7.884], [5.861, 6.656, -7.884], 'glass:#878d93')
  k.box(3.936, 6.668, -7.917, 3.868, 0.133, 0.109, white)
  for (const side of [-1, 1]) {
    const x = 3.936 + side * 0.9625
    k.box(x, 7.478, -6.064, 2.609, 0.136, 3.804, 'pantile:#835639', 0, 0, -side * pitch)
    k.box(x, 7.465, -7.998, 2.629, 0.189, 0.092, white, 0, 0, -side * pitch)
    k.box(3.936 + side * 0.512, 7.174, -7.937, 0.084, 1.041, 0.095, white)
  }
  k.box(3.936, 7.195, -7.912, 0.986, 0.998, 0.023, 'glass:#536270')
  k.box(3.936, 7.676, -7.954, 1.067, 0.071, 0.089, white)
  k.box(3.936, 7.525, -7.932, 0.978, 0.039, 0.046, white)
}

// The exterior blind sits behind the deep battens. The upper ones
// run all the way to the sloping verge, stopping at the hood below.
function gardenRoom(k: Kit) {
  const red = 'enamel:#cf3324'
  const mid = 1.724
  for (const y of [0.091, 0.614, 2.545]) {
    k.box(mid, y, -13.826, 3.619, 0.049, 0.126, red)
  }
  for (let i = -4; i <= 4; i++) {
    const x = mid + i * 0.449
    const low = Math.abs(i) < 2 ? 2.555 : 0.072
    const top = 3.862 - Math.abs(i) * 0.291
    k.box(x, (low + top) / 2, -13.847, 0.048, top - low, 0.131, red)
    if (low > 2) k.box(x, 0.348, -13.846, 0.047, 0.501, 0.121, red)
  }
  k.box(mid, 1.583, -13.801, 1.721, 1.853, 0.028, iron)
  k.box(mid, 1.583, -13.825, 1.648, 1.762, 0.029, 'matte:#777577')
  for (const y of [0.691, 2.471]) k.box(mid, y, -13.852, 1.677, 0.042, 0.046, 'metal:#928f8e')
  for (let i = 0; i < 7; i++) {
    const x = i * 0.581
    const z = -14.478 - 0.121 * Math.sin(i * 3.9)
    leafyShrub(k, [x, 0, z], 0.764, 0.331, foliage('#657632'), { seed: i + 1, cards: 17, size: 0.159 })
    leafyShrub(k, [x, 0.253, z], 0.619, 0.223, foliage('#9264a7'), { seed: i + 9, cards: 21, size: 0.086 })
  }
}

export default {
  *paint(k) {
    const [nineteen] = homePlans.get('w170739063')!
    const [a, b] = at(0, 0)
    k.at(a, nineteen.datum, b, yaw, () => tiles(k))
    const [house] = homePlans.get('w170739084')!
    const [x, z] = next(0, 0)
    k.at(x, house.datum, z, angle, () => {
      climber(k)
      dormer(k)
      loft(k)
      gardenRoom(k)
    })
    const [s, t] = lamp
    k.at(s, k.ground(s, t), t, yaw, () => {
      k.rod(0, -0.099, 0, 0, 1.146, 0, 0.092, iron)
      k.rod(0, 1.122, 0, 0, 6.873, 0, 0.059, iron)
      k.box(0, 6.931, 0.232, 0.289, 0.112, 0.638, iron)
      k.box(0, 6.858, 0.302, 0.244, 0.052, 0.473, 'enamel:#dddcca')
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
