import { rigid } from '../../kit'
import { yaw } from '../fenShepherdsPlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { board, menu, yard } from './plans/fenShepherdsYard'

// The post stands between the western door and the kerb. Retain the
// plain cream blade with the present name. Menu details vary.
const turn = Math.PI / 2
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    const [x, z] = board,
      [u, v] = menu
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        const wood = 'weatheredOak:#bca680'
        const paper = '#e9e2c6',
          ink = '#443d32'
        k.box(0, 1.941, 0, 0.162, 4.117, 0.162, wood)
        k.box(0, 3.421, 0, 0.197, 1.157, 1.322, '#382d28')
        for (const s of [-1, 1]) {
          k.at(s * 0.103, 3.421, 0, s * turn, () => {
            k.box(0, 0, 0, 1.214, 1.054, 0.029, paper)
            k.sign(0, 0.181, 0.017, 1.142, 0.257, 'ANCIENT', paper, ink, 0, { font: 'Georgia', height: 0.758 })
            k.sign(0, -0.028, 0.017, 1.142, 0.194, 'SHEPHERDS', paper, ink, 0, {
              font: 'Georgia',
              height: 0.791,
            })
            k.sign(0, -0.301, 0.017, 1.075, 0.113, 'Restaurant & Rooms', paper, ink, 0, { height: 0.693 })
          })
          k.rod(0, 3.984, s * 0.568, 0, 4.167, s * 0.221, 0.018, '#342e2b', 6)
        }
      })
    )
    rigid(k, k.ground(u, v), () =>
      k.at(u, 0, v, yaw - turn, () => {
        for (const s of [-1, 1]) {
          k.box(0, 0.556, s * 0.122, 0.656, 1.083, 0.054, '#af885d', -s * 0.209)
          k.box(0, 0.556, s * 0.151, 0.597, 0.957, 0.038, '#303431', -s * 0.209)
        }
        for (let i = 0; i < 8; i++)
          k.box(0, 0.829 - 0.073 * i, 0.116 + 0.015 * i, i % 3 ? 0.36 : 0.429, 0.013, 0.012, '#c5bda3')
      })
    )
  },
} satisfies Place
