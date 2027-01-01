import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, yard, yaw } from './plans/hurstArches'

const dark = 'enamel:#29292c'
const tile = coat('plain:#7f6251').tint

// The forward ends are slightly out of line. Each carries five upright
// timbers with a deep tie directly above the row of top lights.
function gable(k: Kit, x: number, w: number, z: number) {
  k.box(x, 5.322, z, w - 0.183, 0.187, 0.092, dark)
  for (let i = -2; i <= 2; i++) {
    const h = 1.952 - 0.528 * Math.abs(i)
    k.box(x + i * 0.12 * w, 5.415 + h / 2, z, 0.129, h, 0.078, dark)
  }
}

function arches(k: Kit) {
  // The shallow tiled canopy spans both first-floor windows.
  k.box(7.449, 5.087, -0.671, 5.294, 0.094, 1.49, tile, 0.504)
  k.box(7.449, 4.717, -0.022, 5.277, 0.075, 0.114, dark)
  // Small roof light on the pitch above the shared canopy.
  const slope = Math.atan(0.634)
  k.box(9.674, 6.688, -3.438, 0.529, 0.088, 0.834, 'metal:#3b322f', slope)
  k.box(9.674, 6.747, -3.399, 0.436, 0.057, 0.725, 'glass:#9dabad', slope)
  const brick = masonry('brick:#9c5939')
  k.box(7.394, 3.636, -1.141, 0.256, 2.391, 0.079, brick)
  for (let i = 0; i < 5; i++) k.box(7.392, 2.721 + 0.462 * i, -1.132, 0.436, 0.231, 0.078, brick)
  k.box(7.454, 2.468, -1.143, 5.31, 0.081, 0.171, brick)
}

function store(k: Kit) {
  // Boarded gates sit forward of the small roof below the side return.
  const black = 'weatheredOak:#423b35'
  for (let j = 0; j < 2; j++) {
    const x = -1.736 + j * 1.117
    for (let i = 0; i < 10; i++) k.box(x + (i - 4.5) * 0.111, 0.955, 1.341, 0.107, 2.113, 0.097, black)
    k.box(x, 2.026, 1.35, 1.113, 0.077, 0.118, 'weatheredOak:#675e51')
  }
  k.box(-2.309, 1.006, 1.338, 0.133, 2.249, 0.159, 'weatheredOak:#716450')
  k.box(-1.917, 2.298, -0.57, 0.169, 0.182, 2.776, 'weatheredOak:#685744')
  for (const z of [0.797, -1.804]) k.box(-1.917, 1.071, z, 0.133, 2.299, 0.126, 'weatheredOak:#735b45')
  k.box(-0.98, 2.686, -0.674, 2.253, 0.09, 2.559, tile, 0, 0, 0.349)
}

function plants(k: Kit) {
  const ivy = foliage('#526b35')
  for (let i = 0; i < 6; i++) {
    const centre = i < 3 ? 4.867 : 4.944
    leafyShrub(k, [centre, 0.657 * i, 0.099], 1.184 - i * 0.052, 1.562, ivy, {
      seed: i * 0.582,
      size: 0.314,
      cards: 64,
    })
  }
  for (let i = 0; i < 4; i++) {
    const x = 10.957 + 0.507 * i,
      h = 0.263 + 0.059 * (i % 2)
    k.box(x, h / 2 - 0.039, 1.255, 0.272, h + 0.077, 0.256, 'matte:#ac7454')
    k.box(x, h, 1.255, 0.341, 0.067, 0.334, 'matte:#995f46')
    leafyShrub(k, [x, h, 1.255], 0.487, h * 1.47, foliage(i % 2 ? '#6f8441' : '#697839'), {
      seed: i + 0.46,
      cards: 24,
      size: 0.152,
    })
  }
}

export default {
  *paint(k) {
    const [left, right] = homePlans.get('w170756174')!
    const [x, z] = at(0, 0)
    k.at(x, left.datum, z, yaw, () => {
      gable(k, 2.413, 4.813, 0.029)
      gable(k, 12.662, 5.249, 0.344)
      arches(k)
      store(k)
    })
    k.at(left.frame.x, left.datum, left.frame.z, yaw, () => paintStack(k, left, 0.684, 1.331, 8.052, 2))
    k.at(right.frame.x, right.datum, right.frame.z, yaw, () => paintStack(k, right, 2.08, 4.204, 8.306, 2))
    yield
    yield* paintYard(k, yard)
    k.at(x, terrainHeight(x, z), z, yaw, () => plants(k))
  },
} satisfies Place
