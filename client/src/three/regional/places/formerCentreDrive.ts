import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { drive, gate, rear, yaw } from './plans/formerCentreDrive'

const white = '#eae6dc'
const iron = 'enamel:#34312e'

function sideDoor(k: Kit) {
  // A single white bracket carries the short return of the lean-to.
  k.box(4.837, 2.766, 1.208, 1.21, 0.124, 2.543, 'concreteTile:#655042', 0.248)
  k.box(4.837, 2.376, 2.441, 1.293, 0.167, 0.119, white)
  k.box(4.317, 2.107, 2.347, 0.112, 0.662, 0.105, white)
  k.box(4.608, 2.062, 2.345, 0.107, 0.698, 0.093, white, 0, 0, -0.818)
  k.box(8.59, 4.541, 0.063, 0.183, 0.223, 0.159, '#dbc396')
  k.box(8.59, 4.538, 0.159, 0.147, 0.119, 0.052, white)
}

export default {
  *paint(k) {
    yield* paintYard(k, drive)
    const [a, b, z] = gate
    const span = b - a
    onGround(k, rear(a, z), yaw, () => {
      for (const x of [0, span]) k.box(x, 0.492, 0, 0.097, 1.186, 0.101, iron)
      for (const y of [0.083, 0.929]) k.box(span / 2, y, 0, span, 0.032, 0.037, iron)
      for (let i = 1; i < 24; i++) k.box((i * span) / 24, 0.499, 0, 0.018, 0.911, 0.019, iron)
      k.box(span / 2, 0.503, 0, 0.061, 0.982, 0.068, iron)
      k.box(span / 2 + 0.049, 0.759, 0.056, 0.162, 0.043, 0.042, iron)
    })
    onGround(k, rear(0, 0), yaw, () => sideDoor(k))
    yield
  },
} satisfies Place
