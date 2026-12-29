import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { marksOn } from '../rossRoad'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'
import { kerbs } from './plans/narrowStreets'
import { lines, signs, slabs, yard } from './plans/romseyMews'

// Yellow lines and signs of Romsey Terrace, the parking at its end and the gardens round Romsey
// Mews. The photographs are named in the plan.
const way = 'w4196794'

/** Blue plate with a white road that ends in a red bar, on a bracket from the wall. */
function deadEnd(k: Kit, bracket?: number) {
  if (bracket) {
    // Both rails run into the gable above the walk. The rim clears the
    // downpipe at D = 0.19 m and the lower edge is 2.26 m above the flags.
    const metal = 'metal:#5c6061'
    for (const y of [2.37, 2.67]) k.box(bracket / 2, y, -0.036, bracket + 0.025, 0.035, 0.04, metal)
    k.box(bracket, 2.52, -0.036, 0.04, 0.4, 0.09, metal)
    k.box(0, 2.52, -0.007, 0.492, 0.52, 0.019, '#ededdf')
    k.box(0, 2.52, 0.007, 0.465, 0.492, 0.015, 'enamel:#3167af')
    k.box(0, 2.44, 0.018, 0.084, 0.278, 0.009, '#eceae3')
    k.box(0, 2.636, 0.018, 0.277, 0.105, 0.009, '#c83f34')
    return
  }
  k.box(0, 2.62, 0, 0.45, 0.6, 0.02, 'enamel:#2b5a9e')
  k.box(0, 2.62, -0.006, 0.47, 0.62, 0.014, '#c9ccc9')
  k.box(0, 2.53, 0.013, 0.1, 0.36, 0.008, '#eceae3')
  k.box(0, 2.76, 0.013, 0.29, 0.1, 0.008, '#b8392f')
}

export default {
  // One paving for the path and the strip before the doors, which cross at a small angle.
  ribbon: (k, _f, _i, section) => strip(k, section, -section.half, section.half, slabs, -0.021),
  *paint(k) {
    const marks = marksOn(way, kerbs[way])
    terrain(k, () => {
      for (const [side, from, to] of lines) marks.double(k, side, from, to)
    })
    yield
    for (const [[x, z], yaw, bracket] of signs) terrain(k, () => k.at(x, 0, z, yaw, () => deadEnd(k, bracket)))
    yield* paintYard(k, yard)
  },
} satisfies Place
