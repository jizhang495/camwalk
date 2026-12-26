import type { Place } from '../placePainters'
import { strip } from '../ruralParts'

// OSM private service drive through Causewayside. At its southern end
// the survey point lies on a corner of w87043727. The through bay in
// streets/w1494372473 starts just east of that corner. The block kit
// supplies the asphalt between the jambs at +12 mm. Carry the approach
// surface underneath, flaring the mouths west to the adjoining drives
// w1494372474 and w1494372472. The width of each apron is an estimate.
// No kerbs, new obstructions or changes to the surveyed lines.
export default {
  ribbon(k, _f, _i, section) {
    const asphalt = 'asphalt:#a5a19a'
    strip(k, section, [-3.21, 0.2], [2.72, 3.77], asphalt, -0.012, -2.71 / section.d, 0)
    strip(k, section, [0.2, 0.29], [3.77, 3.86], asphalt, -0.012)
    strip(k, section, [0.29, -3.48], [3.86, 2.74], asphalt, -0.012, 1, 1 + 2.48 / section.d)
  },
} satisfies Place
