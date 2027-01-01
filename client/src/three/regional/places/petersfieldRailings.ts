import { stand } from '../parkerFurniture'
import { pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { column, rails } from '../yardParts'
import { plot } from '../yardPlan'
import { cycle, depth, entrances, front, lamp, span, yaw } from './plans/petersfieldRailings'

const iron = 'enamel:#282724'

export default {
  *paint(k) {
    pave(k, plot(front(span / 2, depth / 2), yaw, span, depth), -0.021, 'flags:#6a6356')
    for (let i = 0; i <= entrances.length; i++) {
      const left = i === 0 ? 0 : entrances[i - 1] + 0.619
      const right = i === entrances.length ? span : entrances[i] - 0.619
      rails(k, [front(left, depth), front(right, depth)], 1.225, 'brick:#50493c', 'stone:#aba496', 0.102, iron)
    }
    for (const x of entrances)
      for (const side of [-1, 1]) {
        stand(k, front(x + side * 0.619, depth), yaw, () => {
          k.box(0, 0.665, 0, 0.049, 1.365, 0.049, iron)
          k.cyl(0, 1.351, 0, 0.014, 0.049, 0.093, iron, 6)
          k.rod(0, 1.227, 0, 0, 1.881, -1.317, 0.024, iron, 6)
          k.box(0, 1.882, -1.522, 0.04, 0.041, 0.436, iron)
          for (let j = 1; j < 7; j++)
            k.box(0, 0.702 + 0.109 * j, -0.188 * j, 0.02, 1.05 - 0.031 * j, 0.02, iron)
        })
      }
    rails(k, [front(span, depth), front(span, 0)], 1.225, 'brick:#50493c', 'stone:#aba496', 0.102, iron)
    stand(k, lamp, yaw + Math.PI / 2, () => column(k, 4.427, 'metal:#979686'))
    stand(k, cycle, yaw, () => lightBicycle(k, 7))
    shrub(k, ...front(49.084, 0.916), 1.49, '#576541')
    shrub(k, ...front(50.145, 0.85), 1.843, '#455839')
    yield
  },
} satisfies Place
