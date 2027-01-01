import type { Kit } from '../../kit'
import { graphite, silver } from '../babbageParts'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cycleStand } from '../stEdmundsCycles'
import { court, ends, racks, seats, yaw } from './plans/sportsCentreCourt'

// Slatted seats turn the corner of the flagged apron. Set the
// supports into the existing paving by babbageOutbuildings.
// https://commons.wikimedia.org/wiki/File:Sports_Centre_Exterior_2.jpg
function seat(k: Kit, w: number) {
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.327), 0.174, 0, 0.225, 0.489, 0.572, 'castConcrete:#c1c0b8')
    k.box(0, 0.391, s * 0.252, w - 0.201, 0.083, 0.087, graphite)
  }
  if (w > 4) k.box(0, 0.176, 0, 0.218, 0.484, 0.572, 'castConcrete:#c1c0b8')
  for (let i = -4; i <= 4; i++) k.box(0, 0.454, i * 0.076, w, 0.072, 0.064, i % 3 ? '#b88e63' : '#cfa37d')
}

function shelter(k: Kit) {
  // 2019 return heights around 13.3 m over game water.
  k.box(0, 2.387, 0, 3.896, 0.061, 5.647, 'metal:#979b99')
  for (const s of [-1, 1]) {
    k.box(0, 2.352, s * 2.819, 3.916, 0.132, 0.049, graphite)
    k.box(s * 1.933, 2.348, 0, 0.049, 0.133, 5.614, graphite)
  }
  for (const z of [-2.624, 0, 2.624]) {
    k.box(0, 1.079, z, 0.113, 2.534, 0.113, graphite)
    k.box(0, 2.286, z, 3.774, 0.137, 0.116, silver)
    for (const s of [-1, 1]) k.rod(0, 1.994, z, s * 1.079, 2.238, z, 0.041, silver, 6)
  }
}

export default {
  *paint(k) {
    for (const [p, a, w] of seats) stand(k, p, a, () => seat(k, w))
    for (const p of ends)
      stand(k, p, yaw, () => {
        k.cyl(0, 0.391, 0, 0.077, 0.077, 0.972, graphite, 10)
        k.cyl(0, 0.902, 0, 0.069, 0.069, 0.078, '#eee8d7', 10)
        k.cyl(0, 0.968, 0, 0.081, 0.081, 0.082, graphite, 10)
      })
    yield
    for (const [i, x] of racks.entries()) {
      stand(k, court(x, 5.995), yaw, () => shelter(k))
      for (const s of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          const seed = i * 11 + j + (s > 0 ? 5 : 0)
          stand(k, court(x + s * 0.943, 3.927 + 1.034 * j), yaw, () =>
            cycleStand(k, seed, seed % 4 === 1 ? 1 : 0)
          )
        }
      }
      yield
    }
  },
} satisfies Place
