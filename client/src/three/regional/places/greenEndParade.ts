import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { onGround } from '../brickWalls'
import { sheet } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import { bin, cycles, parade, yaw } from './plans/greenEndParade'

// The two cycles beside the window have their helmets hooked on.
// Keep the same little frames as the larger cycle parks, with the
// transmission and a dark frame bag visible at pedestrian height.
function takeawayCycle(k: Kit, paint: number) {
  lightBicycle(k, paint)
  const metal = 'metal:#393736'
  k.rod(-0.09, 0.29, -0.039, -0.09, 0.29, 0.041, 0.124, metal, 14)
  k.rod(-0.09, 0.29, 0.056, 0.027, 0.178, 0.056, 0.014, 'metal:#9a9794', 5)
  k.box(0.027, 0.178, 0.094, 0.082, 0.017, 0.113, metal)
  k.rod(-0.52, 0.335, -0.028, -0.52, 0.335, 0.048, 0.067, metal, 10)
  for (const side of [-1, 1])
    k.rod(-0.52, 0.335 + side * 0.067, 0.038, -0.091, 0.29 + side * 0.104, 0.038, 0.009, metal, 4)
  if (paint === 1) {
    sheet(
      k,
      [
        [-0.224, 0.746, 0.013],
        [-0.184, 0.599, 0.013],
        [0.249, 0.69, 0.013],
        [0.342, 0.783, 0.013],
      ],
      'matte:#273343'
    )
    k.rod(0.31, 0.967, 0.156, 0.326, 0.776, 0.174, 0.013, metal, 4)
    k.ball(0.339, 0.747, 0.159, 0.161, 0.077, 0.108, 'enamel:#cad339')
    k.box(0.334, 0.797, 0.17, 0.223, 0.049, 0.174, metal)
  } else {
    k.rod(0.315, 0.961, 0.146, 0.42, 0.921, 0.157, 0.011, metal, 4)
    k.ball(0.416, 0.869, 0.14, 0.139, 0.104, 0.107, metal)
    k.box(0.414, 0.857, 0.221, 0.188, 0.035, 0.062, 'enamel:#993329')
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, parade)
    for (const { where, angle, paint } of cycles) onGround(k, where, angle, () => takeawayCycle(k, paint))
    yield
    onGround(k, bin, yaw, () => {
      const dark = 'metal:#272727'
      k.box(0, 0.329, 0, 0.439, 0.702, 0.43, dark)
      for (const side of [-1, 1]) k.box(0.201 * side, 0.757, 0, 0.037, 0.182, 0.413, dark)
      k.box(0, 0.873, 0, 0.453, 0.067, 0.438, dark)
      k.sign(0, 0.556, 0.222, 0.268, 0.074, 'LITTER', 'transparent', '#d8d8d3', 0, { border: false })
    })
  },
} satisfies Place
