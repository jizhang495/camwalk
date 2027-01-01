import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { bistro, cup } from '../shopProps'
import { bistros, tables } from './plans/granbyTables'

const steel = 'metal:#696961',
  oak = 'weatheredOak:#724934'

function table(k: Kit, width: number, stool: number) {
  const x = stool * -0.107
  k.box(0, 0.426, -0.353, width, 0.063, 0.328, oak)
  for (const side of [-1, 1]) {
    k.box(side * (width / 2 - 0.089), 0.2, -0.353, 0.084, 0.411, 0.298, oak)
    k.box(x, 0.058, 0.152, 0.529, 0.041, 0.046, steel, 0, (side * Math.PI) / 4)
  }
  cup(k, x, 0.397, 0.152, 0.023, 0.037, 0.681, steel)
  cup(k, x, 0.745, 0.152, 0.296, 0.277, 0.041, 'metal:#797877', 10)
  if (!stool) return
  k.at(0.431 * stool, 0, 0.231, 0.24 * stool, () => {
    k.box(0, 0.441, 0, 0.329, 0.048, 0.329, steel)
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        k.box(0.144 * i, 0.219, j * 0.144, 0.032, 0.44, 0.032, steel, -0.113 * j, 0, 0.113 * i)
  })
}

export default {
  paint(k) {
    for (const { at, yaw } of bistros) stand(k, at, yaw, () => bistro(k, 'metal:#474346', '#3c3131'))
    for (const { at, yaw, w, stool } of tables) stand(k, at, yaw, () => table(k, w, stool))
  },
} satisfies Place
