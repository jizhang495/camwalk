import type { Kit } from '../kit'

const steel = 'metal:#767b7c',
  black = 'metal:#292e30'

/** Both wheels and the stand share one level. Local +Z points towards the headlamp. */
export function motorcycle(k: Kit) {
  const blue = 'enamel:#283449'
  for (const z of [-0.684, 0.684]) {
    k.cyl(0, 0.317, z, 0.306, 0.306, 0.154, '#282727', 12, 0, 0, Math.PI / 2)
    k.cyl(0, 0.317, z, 0.193, 0.193, 0.167, steel, 12, 0, 0, Math.PI / 2)
    for (const x of [-0.079, 0.079]) k.rod(x, 0.314, z, x, 0.73, z * 0.613, 0.029, 'metal:#bec0c3', 6)
  }
  k.box(0, 0.537, -0.047, 0.397, 0.391, 0.709, black)
  k.ball(0, 0.726, 0.202, 0.223, 0.237, 0.334, blue)
  k.box(0, 0.83, -0.403, 0.342, 0.132, 0.636, '#343333', 0.111)
  k.rod(-0.266, 0.297, -0.763, -0.266, 0.218, -0.029, 0.072, steel)
  k.box(0, 0.874, 0.493, 0.423, 0.38, 0.251, blue, -0.187)
  k.box(0, 1.091, 0.44, 0.397, 0.23, 0.046, 'glass:#42434b', -0.26)
  k.box(0, 0.895, 0.63, 0.285, 0.086, 0.057, 'light:#dfddd2')
  k.rod(-0.341, 0.961, 0.321, 0.341, 0.961, 0.321, 0.025, black, 6)
}
