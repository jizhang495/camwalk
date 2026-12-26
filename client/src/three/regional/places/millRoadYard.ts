import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { poster, yard } from './plans/millRoadYard'

// Tarmac, cars and bins in the yard behind 233 to 247 Mill Road, and the poster on its corner.

/** Large poster in a grey frame. The picture is only areas of colour. */
function hoarding(k: Kit) {
  const [w, h] = [6.1, 3.05]
  k.box(0, 0, 0, w + 0.24, h + 0.24, 0.12, '#c9cac6')
  k.box(0, 0, 0.064, w, h, 0.012, '#5d8792')
  k.box(0, -0.98, 0.073, w, 1.09, 0.008, '#7c8f52')
  k.box(1.55, 0.1, 0.079, 2.1, 1.5, 0.008, '#c0713c')
  k.box(-1.6, 0.75, 0.079, 2.2, 0.34, 0.008, '#e9e7df')
  k.box(-1.9, 0.28, 0.079, 1.6, 0.2, 0.008, '#e9e7df')
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    const { at, yaw, high } = poster
    terrain(k, () => k.at(at[0], high, at[1], yaw, () => hoarding(k)))
  },
} satisfies Place
