import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { box, on } from '../churchillCollegeGrids'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { table } from '../prospectParts'
import { bench } from '../wychfieldParts'
import { cowan, lowLight, seat, tableLine, tables } from './plans/cowanCourt'

// North lawn, https://www.geograph.org.uk/photo/7818478. Keep the path
// between the timber seat and the tables free for the private entrance.
function stand(k: Kit, u: number, v: number, paint: () => void) {
  const [x, z] = on(cowan, u, v)
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, cowan.yaw + Math.PI, paint))
}

export default {
  *paint(k) {
    pave(k, box(cowan, 16, -40.2, 28.4, -37.07), 0.016, 'flags:#867a6a')
    stand(k, 42.9, -35.85, () => {
      for (let i = 0; i < 13; i++)
        clump(k, [0.56 * Math.cos(i * 2.4), 0, 0.42 * Math.sin(i * 2.4)], 0.22, 0.7, '#8f904f', {
          seed: i,
          cards: 6,
        })
    })
    stand(k, ...seat, () => bench(k, 2.1, 'matte:#827a64'))
    stand(k, ...lowLight, () => {
      k.box(0, 0.24, 0, 0.19, 0.57, 0.17, 'castConcrete:#71695d')
      k.box(0, 0.5, 0.05, 0.23, 0.12, 0.29, 'castConcrete:#928978')
      k.box(0, 0.39, 0.108, 0.11, 0.1, 0.06, 'enamel:#e6decb')
    })
    for (const x of tables) {
      stand(k, x, tableLine, () => table(k, 'matte:#766451'))
      yield
    }
  },
} satisfies Place
