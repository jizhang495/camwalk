import type { Kit } from '../../kit'
import { homePlans } from '../homePlan'
import { gablet, paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, yard, yaw } from './plans/hurstCorner'

const wood = 'weatheredOak:#634c3c'

// The boards are paler on this corner than the dark fascia behind.
function timbers(k: Kit, x: number, z: number) {
  k.box(x, 5.373, z, 5.202, 0.173, 0.082, wood)
  for (let i = -2; i <= 2; i++) {
    const h = 2.054 - 0.603 * Math.abs(i)
    k.box(x + i * 0.71, 5.452 + h / 2, z, 0.103, h, 0.061, wood)
  }
}

export default {
  *paint(k) {
    const [home] = homePlans.get('w170756185')!
    const [x, z] = at(0, 0)
    k.at(x, home.datum, z, yaw, () => {
      timbers(k, 2.733, 0.046)
      // The stair light drops below the normal sill on the return.
      k.box(-1.028, 4.249, -1.497, 1.425, 0.138, 0.146, masonry('brick:#984832'))
      k.box(-1.028, 4.324, -1.455, 1.503, 0.028, 0.141, 'enamel:#514643')
      k.box(-3.053, 2.651, -1.463, 0.089, 5.478, 0.081, 'enamel:#383433')
    })
    const [a, b] = at(-3.346, -10.317)
    k.at(a, home.datum, b, yaw - Math.PI / 2, () => {
      gablet(k, home, {
        u0: 0.035,
        u1: 5.414,
        front: -0.413,
        eaves: 5.372,
        apex: 7.568,
        wall: 'dash:#f2e7d5',
        from: 5.15,
      })
      timbers(k, 2.725, 0.445)
      const arch = masonry('brick:#8b4c33')
      for (const end of [-1, 1]) k.box(5.629 + 0.711 * end, 0.892, 0.062, 0.165, 1.711, 0.119, arch)
      for (let i = 0; i < 13; i++) {
        const turn = (Math.PI * (i + 0.5)) / 13
        k.box(
          5.629 + 0.711 * Math.cos(turn),
          1.73 + 0.711 * Math.sin(turn),
          0.061,
          0.177,
          0.16,
          0.136,
          arch,
          0,
          0,
          turn
        )
      }
    })
    k.at(home.frame.x, home.datum, home.frame.z, yaw, () => paintStack(k, home, 3.821, 5.18, 7.639, 3))
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
