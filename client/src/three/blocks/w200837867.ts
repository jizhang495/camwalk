import type { Kit } from '../kit'
import { opening, panel, type Opening } from './botolphMasonry'
import { face } from './grantchesterSchool'
import { alarm, casement, frame, plinth, roof, white, works } from './grantchesterWorks'
import type { BuildingDetail } from './types'

// Former garage workshop. The frosted sectional doors are still in
// place in https://www.geograph.org.uk/photo/7077248, 22 January 2022.
// The earlier winter view /5681260 shows the glazing behind the cars.
const eaves = 2.973
const rail = 'enamel:#565e60'

function sectional(k: Kit, o: Opening) {
  const { x, w, head, sill, depth } = o
  const h = head - sill,
    z = -depth
  panel(k, x, (head + sill) / 2, z, w, h, rail, 0.73, 1)
  const step = h / 4
  for (let j = 1; j <= 3; j++) {
    const y = sill + (j + 0.5) * step
    for (const i of [-1, 0, 1]) {
      const u = x + (i * w) / 3
      panel(
        k,
        u,
        y,
        z + 0.008,
        w / 3 - 0.074,
        step - 0.073,
        i + j === 1 ? 'glass:#b0b8ba' : 'glass:#a2a9ab',
        0.819,
        1
      )
    }
    k.box(x, sill + j * step, z + 0.036, w, 0.07, 0.069, rail)
  }
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 6, sill + h * 0.625, z + 0.034, 0.071, h * 0.75, 0.054, rail)
    k.box(x + s * (w / 2 - 0.033), sill + h / 2, z + 0.036, 0.066, h, 0.083, frame)
  }
  k.cyl(x, sill + step * 2.5, z + 0.03, 0.196, 0.196, 0.018, '#494a44', 14, Math.PI / 2)
  panel(k, x, sill + step * 2.5, z + 0.047, 0.241, 0.027, '#b1aca1')
  k.box(x, sill - 0.043, 0.035, w, 0.134, 0.244, '#706d65')
}

export default {
  id: 'w200837867',
  name: 'Cambridge Distillery workshop',
  partOf: 'w179316467',
  view: [-1585.58, 2643.047, -1597.246, 2651.201, 1.971],
  wall: white,
  roof,
  eaves,
  roofRise: 5.18 - eaves,
  mass(k, b) {
    works(k, b, eaves, 5.18, false, (w, d) => {
      const a = opening(1.972, 2.869, 0.051, 2.569, 0.143),
        c = opening(5.011, 2.847, 0.051, 2.569, 0.143)
      face(k, w, eaves, [a, c], white)
      plinth(k, 0, a.x - a.w / 2)
      plinth(k, c.x + c.w / 2, w)
      sectional(k, a)
      sectional(k, c)
      k.box(3.497, 1.233, -0.047, 0.242, 2.69, 0.261, frame)
      k.box(3.491, 2.582, 0.031, 5.904, 0.066, 0.216, frame)
      k.box(w / 2, 4.556, 0.093, 0.347, 0.075, 0.236, frame)
      k.box(w / 2, 4.51, 0.114, 0.263, 0.038, 0.176, '#bfbd9e')
      alarm(k, 6.947, 2.63)
      k.at(0, 0, -d, -Math.PI / 2, () => {
        const lights = [d - 8.543, d - 5.127, d - 1.941].map((x) => opening(x, 1.363, 1.144, 2.444, 0.094))
        face(k, d, eaves, lights, white)
        for (const o of lights) casement(k, o, true)
      })
      k.at(w, 0, 0, Math.PI / 2, () => face(k, d, eaves, [], white))
    })
    return true
  },
} satisfies BuildingDetail
