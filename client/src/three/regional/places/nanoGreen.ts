import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { angle, bollard, lamp, marker, nameboard, rail, yard, yaw } from './plans/nanoGreen'

// The sign, low timber rails and single dark plaque are in Jim Barton's
// 21 February 2019 view over the entrance walk.
// https://www.geograph.org.uk/photo/6068476
function board(k: Kit) {
  const style = { font: 'Arial,sans-serif', weight: 400, height: 0.91, border: false }
  rigid(k, k.ground(...nameboard), () =>
    k.at(nameboard[0], 0, nameboard[1], angle, () => {
      k.box(0, 0.042, 0, 2.68, 0.335, 0.538, 'castConcrete:#78736a')
      k.box(0, 0.908, 0, 2.867, 1.433, 0.613, 'castConcrete:#bbb9ae')
      k.box(0.075, 1.427, 0.332, 2.712, 1.087, 0.098, 'enamel:#272933')
      const light = '#edece6'
      k.sign(-0.389, 1.72, 0.391, 1.341, 0.191, 'The Nanoscience', 'transparent', light, 0, style)
      k.sign(-0.779, 1.48, 0.391, 0.569, 0.191, 'Centre', 'transparent', light, 0, style)
      k.sign(1.007, 1.134, 0.391, 0.662, 0.077, 'UNIVERSITY OF', 'transparent', light, 0, { weight: 400 })
      k.sign(1.007, 1.059, 0.391, 0.662, 0.097, 'CAMBRIDGE', 'transparent', light, 0, { weight: 400 })
    })
  )
}

const steel = 'metal:#b8b8b6'
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    board(k)
    along(k, rail, 3.1, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2])
        k.box(x, 0.334, 0, 0.114, 0.903, 0.121, '#827063')
      for (const y of [0.123, 0.658]) k.box(0, y, 0.08, size + 0.016, 0.101, 0.067, '#978779')
    })
    yield
    stand(k, lamp, yaw, () => {
      k.cyl(0, 2.779, 0, 0.053, 0.112, 5.812, steel, 10)
      k.rod(0, 5.342, 0, 0, 5.422, 0.962, 0.048, steel, 7)
      k.ball(0, 5.447, 1.092, 0.148, 0.079, 0.299, steel)
      k.ball(0, 5.404, 1.092, 0.143, 0.049, 0.284, '#e1e2d5')
    })
    // Only the green side of this marker can be read in the view.
    stand(k, marker, yaw, () => {
      k.cyl(0, 1.349, 0, 0.063, 0.078, 2.947, steel, 9)
      k.box(0.044, 2.412, 0, 0.129, 0.624, 0.258, 'enamel:#38795b')
      k.box(-0.037, 2.412, 0, 0.038, 0.633, 0.079, 'enamel:#77ad70')
    })
    stand(k, bollard, yaw, () => {
      k.cyl(0, 0.452, 0, 0.072, 0.083, 1.092, steel, 9)
      k.cyl(0, 0.946, 0, 0.077, 0.077, 0.09, '#cebb81', 9)
      k.ball(0, 0.995, 0, 0.073, 0.089, 0.073, steel)
    })
  },
} satisfies Place
