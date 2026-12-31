import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { mertonHome } from '../mertonCottages'
import { daisy, garden, gate, homes, rail } from './plans/mertonSouth'

export default {
  homes: Object.fromEntries(homes.map((id) => [id, mertonHome])),
  *paint(k) {
    const paint = '#f4f3ec'
    // The bay and the pickets end at the edge of the private plot.
    // A gap before the right post opens onto the path up to the door.
    pave(
      k,
      [daisy(0.01, 0), daisy(0.01, garden), daisy(3.069, garden), daisy(3.069, 0)],
      0.018,
      'gravel:#ac9681'
    )
    pave(
      k,
      [daisy(3.069, 0), daisy(3.069, garden), daisy(4.592, garden), daisy(4.592, 0)],
      0.032,
      'stone:#b1a694'
    )
    along(k, rail, 0.146, (width) => {
      k.box(0, 0.443, 0, 0.092, 0.801, 0.039, paint)
      k.box(0, 0.845, 0, 0.066, 0.066, 0.039, paint, 0, 0, Math.PI / 4)
      for (const y of [0.217, 0.648]) k.box(0, y, -0.041, width, 0.075, 0.045, '#d3d2c9')
    })
    for (const [x, z] of [...rail, gate]) {
      k.box(x, 0.524, z, 0.127, 0.958, 0.127, paint)
      k.box(x, 1.009, z, 0.165, 0.068, 0.165, '#e3ded2')
    }
    yield
  },
} satisfies Place
