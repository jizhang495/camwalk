import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along } from '../wallFrame'
import { at, front, gate } from './plans/miltonThirtyNine'

// Public exterior of the guesthouse, image 47163614. Link only.
// https://www.booking.com/hotel/gb/cambridge-bed-and-breakfast.html
const jade = 'enamel:#6c9286'
const white = 'enamel:#ebe8db'

function plant(k: Kit, x: number, d: number, size: number, tint: string, leaves: string) {
  const [a, b] = at(x, d)
  rigid(k, k.ground(a, b), () =>
    k.at(a, 0, b, 0, () => {
      k.cyl(0, size * 0.43, 0, size * 0.588, size * 0.403, size, 'matte:' + tint, 8)
      k.cyl(0, size * 0.864, 0, size * 0.628, size * 0.618, size * 0.161, 'matte:' + tint, 8)
      k.cyl(0, size * 0.94, 0, size * 0.528, size * 0.528, 0.024, 'matte:#4d3c31', 8)
      leafyShrub(k, [0, size * 0.872, 0], size * 1.399, size * 1.339, foliage(leaves), { seed: x, cards: 20 })
    })
  )
}

export default {
  *paint(k) {
    rigid(k, k.ground(...gate[0]), () =>
      along(k, gate[0], gate[1], (w) => {
        k.box(w / 2, 0.808, 0, w, 1.894, 0.076, jade)
        for (let j = 0; j <= 10; j++) k.box((j * w) / 10, 0.866, 0.044, 0.012, 1.773, 0.016, 'matte:#3b5b53')
        for (const x of [0.043, w - 0.043]) k.box(x, 0.876, 0.031, 0.096, 1.916, 0.127, jade)
        for (const y of [0.181, 1.611]) k.box(w / 2, y, 0.083, w, 0.087, 0.045, jade)
        k.box(w - 0.19, 1.016, 0.102, 0.136, 0.05, 0.037, 'metal:#524d42')
      })
    )
    const door = 5.016
    rigid(k, k.ground(...at(door, -0.3)), () =>
      along(k, front[0], front[1], () => {
        k.box(door, 2.278, 0.223, 1.368, 0.237, 0.489, white)
        for (const s of [-1, 1]) k.box(door + s * 0.636, 2.234, 0.237, 0.112, 0.322, 0.57, white)
        k.sign(door, 2.281, 0.474, 0.144, 0.104, '39', 'transparent', '#38352e', 0, {
          font: 'Georgia,serif',
          weight: 700,
          border: false,
          height: 0.921,
          pixelsPerMetre: 560,
        })
        k.box(door - 0.742, 1.459, 0.046, 0.099, 0.128, 0.065, 'metal:#564f42')
        k.box(door - 0.742, 1.467, 0.081, 0.074, 0.072, 0.016, 'enamel:#d3c9b7')
      })
    )
    yield
    plant(k, 1.758, -0.917, 0.173, '#b58663', '#64753f')
    plant(k, 2.483, -1.03, 0.229, '#865742', '#918142')
    plant(k, 3.12, -0.975, 0.199, '#ac7253', '#678342')
    plant(k, 4.296, -0.414, 0.287, '#c9bba1', '#405f3a')
  },
} satisfies Place
