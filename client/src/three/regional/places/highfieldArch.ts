import type { Kit } from '../../kit'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, yaw, yard } from './plans/highfieldArch'

const ivory = 'enamel:#e8e5d9'

// Two glazed leaves share a round head. Continue the centre stile up
// through the fanlight without closing off the brick reveal.
function doors(k: Kit) {
  const glass = 'glass:#595745'
  k.box(0, 1.006, -0.038, 1.133, 1.882, 0.044, ivory)
  for (const x of [-0.254, 0.254]) {
    k.box(x, 1.507, -0.007, 0.436, 0.882, 0.026, glass)
    k.box(x, 0.519, -0.004, 0.438, 0.748, 0.024, 'enamel:#d8d5cb')
  }
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * i) / 12,
      b = (Math.PI * (i + 1)) / 12
    k.tri(
      [0, 1.946, 0.005],
      [0.475 * Math.cos(a), 1.946 + 0.475 * Math.sin(a), 0.005],
      [0.475 * Math.cos(b), 1.946 + 0.475 * Math.sin(b), 0.005],
      glass
    )
    k.box(
      0.523 * Math.cos((a + b) / 2),
      1.946 + 0.523 * Math.sin((a + b) / 2),
      -0.011,
      0.092,
      0.142,
      0.061,
      ivory,
      0,
      0,
      (a + b) / 2
    )
  }
  k.box(0, 1.258, 0.021, 0.077, 2.373, 0.052, ivory)
  k.box(0.268, 0.911, 0.029, 0.289, 0.059, 0.041, 'metal:#906e41')
  k.box(-0.047, 0.993, 0.048, 0.041, 0.141, 0.048, 'metal:#4c4639')
}

export default {
  *paint(k) {
    const [house] = homePlans.get('w170739118')!
    const [x, z] = at(house.door, 0)
    k.at(x, house.datum, z, yaw, () => doors(k))
    const [next] = homePlans.get('w430531413')!
    k.at(next.frame.x, next.datum, next.frame.z, Math.atan2(-next.frame.dz, next.frame.dx), () => {
      const pitch = Math.atan(0.644)
      k.box(5.363, 7.384, -2.879, 0.923, 0.086, 1.158, 'metal:#423832', pitch)
      k.box(5.363, 7.444, -2.837, 0.736, 0.068, 0.974, 'glass:#899694', pitch)
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
