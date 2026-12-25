import { rigid, type Kit } from '../../kit'
import { streetName } from '../defrevilleGrounds'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import plan, { pillarBox } from './plans/suezHobart'

// Small things beside the rows of Hobart Road.
//   https://www.geograph.org.uk/photo/8052241 (20 May 2025), the pillar box before the white wall
//   https://www.geograph.org.uk/photo/7549252 (23 July 2023), both street names at 108 Suez Road
const red = 'enamel:#b5232a',
  black = '#1e1f20'

/** Pillar box with its slot to the pavement. */
function letters(k: Kit) {
  const [x, z] = pillarBox
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -1.784, () => {
      k.cyl(0, 0.1, 0, 0.225, 0.235, 0.24, black, 20)
      k.cyl(0, 0.68, 0, 0.2, 0.2, 0.95, red, 20)
      k.cyl(0, 1.2, 0, 0.215, 0.205, 0.1, red, 20)
      k.cyl(0, 1.29, 0, 0.235, 0.235, 0.09, red, 20)
      k.cyl(0, 1.36, 0, 0.1, 0.235, 0.06, red, 20)
      // Door, slot and the plate with the times.
      k.box(0, 0.68, 0.185, 0.24, 0.8, 0.03, red)
      k.box(0, 1.08, 0.2, 0.2, 0.035, 0.018, black)
      k.box(0, 0.9, 0.203, 0.13, 0.16, 0.008, '#e8e6dc')
    })
  )
}

function* paint(k: Kit) {
  letters(k)
  yield
  streetName(k, 2206.2, -1143.5, Math.PI / 2, 'SUEZ ROAD', 1.05)
  streetName(k, 2193.8, -1132.9, 2.923, 'HOBART ROAD', 1.25)
  yield
  for (const [, line, deep, high] of plan.walls)
    thicket(k, line, deep, high, { rough: 0.09, sprays: 6, size: 0.55 })
}
export default { paint } satisfies Place
