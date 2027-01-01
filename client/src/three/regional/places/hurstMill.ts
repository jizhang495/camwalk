import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, piers, screen, yard, yaw } from './plans/hurstMill'

// The front stack rises just behind the timber gable. At No. 32 the
// white stack is on the rear slope. At No. 26 the short one is near a hip.
function chimney(k: Kit, id: string, u: number, v: number, high: number, pots: number) {
  const [home] = homePlans.get(id)!
  const {
    frame: { x, z, dx, dz },
    datum,
  } = home
  k.at(x, datum, z, Math.atan2(-dz, dx), () => paintStack(k, home, u, v, high, pots))
}

// The three groups of windows step down under the long slope.
function side(k: Kit) {
  const [{ datum }] = homePlans.get('w170739125')!
  // Diamond end of the tie plate on the white gable. The fine rods in
  // the photograph include an aerial and overhead lines beyond the site.
  k.at(765.464, datum, -1807.167, Math.atan2(-7.167, -8.764), () => {
    const graphite = 'enamel:#544b45'
    k.tri([5.588, 6.81, 0.019], [5.763, 7.062, 0.019], [5.588, 7.322, 0.019], graphite)
    k.tri([5.588, 6.81, 0.019], [5.588, 7.322, 0.019], [5.411, 7.062, 0.019], graphite)
    for (const [u, h, wide] of [
      [3.171, 5.282, 0.461],
      [5.673, 5.328, 1.38],
      [8.754, 4.057, 1.746],
    ]) {
      k.box(u, h + 0.138, 0.027, wide + 0.207, 0.03, 0.125, 'stone:#73655b')
    }
  })
}

function trellis(k: Kit) {
  for (const [x, z] of piers) {
    const y = terrainHeight(x, z)
    k.at(x, y, z, yaw, () => {
      k.box(0, 0.425, 0, 0.303, 1.045, 0.307, masonry('brick:#8f533c'))
      k.box(0, 0.943, 0, 0.352, 0.049, 0.347, masonry('brick:#7d493a'))
      k.box(0, 1.012, 0, 0.322, 0.107, 0.327, masonry('brick:#6e4232'))
    })
  }
  const [[x, z], [u, v]] = screen,
    span = Math.hypot(u - x, v - z)
  k.at(x, terrainHeight(x, z), z, Math.atan2(z - v, u - x), () => {
    const wood = 'weatheredOak:#977656'
    for (let j = 0; j <= 21; j++) k.box((j * span) / 21, 1.398, 0, 0.032, 0.666, 0.038, wood)
    for (let i = 0; i <= 3; i++) k.box(span / 2, 1.111 + i * 0.192, 0.028, span + 0.05, 0.037, 0.034, wood)
    for (let i = 0; i <= 3; i++) k.box((i * span) / 3, 1.385, -0.023, 0.072, 0.764, 0.069, wood)
  })
}

// The white blossom spills over the first pier. Keep the walk on the
// left and the entrance to the side drive on the right clear.
function flowers(k: Kit) {
  const blooms = foliage('#e5dec3')
  for (let i = 0; i < 16; i++) {
    const [x, z] = at(3.233 + i * 0.198, 5.459 + Math.sin(i * 2.448) * 0.419)
    const y = terrainHeight(x, z) + 0.772 + 0.361 * Math.sin((i + 0.8) * 0.196) + Math.sin(i * 0.85) * 0.15
    leafyShrub(k, [x, y, z], 0.838, 0.448, blooms, { seed: i * 0.61, cards: 25, sides: 5, size: 0.155 })
  }
}

export default {
  *paint(k) {
    chimney(k, 'w170739152', 5.864, 1.347, 8.335, 2)
    chimney(k, 'w170739125', 0.392, 7.972, 8.673, 1)
    chimney(k, 'w170739026', 3.728, 3.744, 8.382, 1)
    side(k)
    yield
    yield* paintYard(k, yard)
    trellis(k)
    yield
    flowers(k)
  },
} satisfies Place
