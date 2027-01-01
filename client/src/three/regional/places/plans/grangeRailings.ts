import type { PlacePlan } from '../../places'
import { frameOf } from '../../solidSpans'

// Newnham Grange, Silver Street. Frames of the main and service fronts of
// w143469258. The two sets of bars return beside the steps, w143469274.
export const wing = frameOf([-230.745, 332.455], [-239.208, 339.101])
export const door = frameOf([-239.208, 339.101], [-251.08, 348.18])

// The rear edge of the southern pavement runs across the line of the
// house. Follow that edge eastwards, tapering in at the narrow point.
export const bed = [wing(-5.26, 0.32), wing(-2.54, 0.35), wing(7.26, 0.825)]
export const east = [door(-3.08, 1.053), door(-1.27, 1.098), door(-1.27, 0.22)]
export const west = [door(2.81, 1.01), door(1.27, 1.05), door(1.27, 0.22)]

export default {
  bounds: [-250, 330, -229, 346],
  walls: [
    ['standards', bed, 0.2, 1.16],
    ['east', east, 0.2, 1.16],
    ['west', west, 0.2, 1.16],
  ],
} satisfies PlacePlan
