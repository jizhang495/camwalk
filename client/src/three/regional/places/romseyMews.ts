import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { marksOn } from '../rossRoad'
import { paintYard } from '../yardParts'
import { kerbs } from './plans/narrowStreets'
import { lines, signs, yard } from './plans/romseyMews'

// Yellow lines and signs of Romsey Terrace, the parking at its end and the gardens round Romsey
// Mews. The photographs are named in the plan.
const way = 'w4196794'

/** Blue plate with a white road that ends in a red bar, on a bracket from the wall. */
function deadEnd(k: Kit) {
  k.box(0, 2.62, 0, 0.45, 0.6, 0.02, 'enamel:#2b5a9e')
  k.box(0, 2.62, -0.006, 0.47, 0.62, 0.014, '#c9ccc9')
  k.box(0, 2.53, 0.013, 0.1, 0.36, 0.008, '#eceae3')
  k.box(0, 2.76, 0.013, 0.29, 0.1, 0.008, '#b8392f')
}

export default {
  *paint(k) {
    const marks = marksOn(way, kerbs[way])
    terrain(k, () => {
      for (const [side, from, to] of lines) marks.double(k, side, from, to)
    })
    yield
    for (const [[x, z], yaw] of signs) terrain(k, () => k.at(x, 0, z, yaw, () => deadEnd(k)))
    yield* paintYard(k, yard)
  },
} satisfies Place
