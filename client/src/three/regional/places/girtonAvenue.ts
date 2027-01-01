import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { hedge } from '../placeParts'
import type { Place } from '../placePainters'
import { at, borders, pairs, pots, yew } from './plans/girtonAvenue'

// Only the planting and furniture here. Leave w4195899 and the permissive
// section w628412554 on the existing surface, with no change of access.
// https://commons.wikimedia.org/wiki/File:Cambridge_-_Girton_College_Main_Gate_-_June_2018.jpg
function* drive(k: Kit) {
  hedge(k, yew, 2.15, 1.13, '#415a36')
  for (const line of borders) hedge(k, line, 0.79, 1.05, '#556844')
  yield
  for (const [i, [u, v]] of pots.entries()) {
    const [x, z] = at(u, v)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.26, z, 0.33, 0.242, 0.58, 'stone:#aa6a4e', 10)
      k.cyl(x, 0.52, z, 0.37, 0.37, 0.109, 'stone:#ce8e6c', 10)
      k.cyl(x, 0.578, z, 0.305, 0.305, 0.027, '#45352a', 10)
      leafyShrub(k, [x, 0.57, z], 0.52, 0.87 + 0.11 * (i % 3), foliage('#3c6139'), { seed: i + 23, cards: 21 })
    })
  }
  yield
  for (const [u, v] of pairs) {
    const [x, z] = at(u, v)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.41, z, 0.069, 0.089, 0.93, 'enamel:#343537', 8)
      k.cyl(x, 0.86, z, 0.092, 0.092, 0.081, 'enamel:#343537', 8)
      k.cyl(x, 0.775, z, 0.078, 0.078, 0.058, '#e3decf', 8)
      k.cyl(x, 0.92, z, 0.026, 0.089, 0.061, 'enamel:#343537', 8)
    })
  }
}
export default { paint: drive } satisfies Place
