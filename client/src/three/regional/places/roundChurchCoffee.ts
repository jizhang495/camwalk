import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { seat, span, baskets, angle } from './plans/roundChurchCoffee'

const ash = 'enamel:#9f9585',
  pale = '#d9cfc0',
  russet = '#af9182'

function bench(k: Kit) {
  k.box(0, 0.402, 0, span, 0.053, 0.518, ash)
  k.box(0, 0.831, -0.221, span, 0.069, 0.055, ash)
  for (const x of [-1.077, 0, 1.077]) {
    for (const z of [-0.224, 0.224]) k.box(x, 0.287, z, 0.044, 0.654, 0.049, ash)
    k.box(x, 0.634, 0, 0.051, 0.047, 0.536, ash)
    k.box(x, 0.158, 0, 0.044, 0.041, 0.467, ash)
  }
  for (let i = -14; i <= 14; i++) k.box(i * 0.075, 0.638, -0.221, 0.042, 0.422, 0.029, ash)
  for (const x of [-0.822, 0, 0.822]) {
    k.box(x, 0.46, 0.015, 0.474, 0.072, 0.468, pale)
    k.box(x, 0.718, -0.183, 0.455, 0.384, 0.079, pale, -0.09)
    k.box(x, 0.886, -0.221, 0.458, 0.057, 0.126, pale)
    for (let i = -3; i <= 3; i++) k.box(x + i * 0.061, 0.498, 0.019, 0.006, 0.005, 0.438, russet)
  }
  // Slatted tables fitted between the cushions.
  for (const x of [-0.41, 0.41]) {
    for (const z of [-0.169, 0.146]) k.box(x, 0.524, z, 0.053, 0.251, 0.051, ash)
    for (let i = -2; i <= 2; i++) k.box(x + i * 0.061, 0.653, 0, 0.054, 0.02, 0.428, ash)
  }
}

function basket(k: Kit, tree: boolean) {
  k.cyl(0, 0.243, 0, 0.201, 0.144, 0.498, '#89745d', 10)
  for (let i = 0; i < 5; i++)
    k.cyl(0, 0.074 + 0.097 * i, 0, 0.166 + 0.011 * i, 0.163 + 0.011 * i, 0.023, '#b8a080', 10)
  k.cyl(0, 0.494, 0, 0.17, 0.172, 0.013, '#6f5d43', 10)
  if (!tree) {
    for (const x of [-0.099, 0, 0.099]) k.ball(x, 0.523, 0.036, 0.065, 0.056, 0.081, '#728b42')
    return
  }
  k.cyl(0, 0.751, 0, 0.022, 0.033, 0.624, '#6c563e', 6)
  for (const [x, y, z] of [
    [0, 1.137, 0],
    [0.131, 1.104, 0.07],
    [-0.119, 1.05, 0.074],
    [-0.008, 1.05, -0.112],
  ]) {
    k.ball(x, y, z, 0.166, 0.193, 0.167, y > 1.1 ? '#647b42' : '#526337')
  }
}

export default {
  paint(k) {
    stand(k, seat, angle, () => bench(k))
    for (const [i, at] of baskets.entries()) stand(k, at, angle, () => basket(k, i === 1))
  },
} satisfies Place
