import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, plot, post, type Yard } from '../../yardPlan'

// w185306650, east elevation from the rear doors to Arbury Road.
const east: Vec2[] = [
  [755.2, -2326],
  [762, -2349.2],
]
export const at = (s: number, d: number) => offset(east, s, -d)
export const angle = Math.atan2(23.2, 6.8)

// Keep the opening opposite the service drive w4075954 and leave
// room beyond the other end to walk in from the pavement w723918744.
export const gate = at(12.716, -24.017)
export const fence = [
  [at(-3.136, -15.468), at(8.124, -21.367)],
  [gate, at(32.15, 3.821), at(31.58, 8.74)],
]
export const poles = [at(26.334, 2.812), at(26.36, 7.497)]
export const storage = [at(13.052, -22.476), at(14.256, -20.769)]
export const storageAngle = angle + Math.atan2(1.707, 1.204)
export const yard = {
  edges: [
    {
      kind: 'board',
      line: [at(-3.211, -6.202), at(-3.208, -10.014), at(0.771, -10.014), at(0.771, -7.633)],
      height: 1.873,
      tint: '#544c45',
    },
  ],
  shrubs: [
    [...at(8.799, -0.428), 0.779, '#535b36'],
    [...at(9.547, -0.485), 0.726, '#65713d'],
    [...at(28.988, -0.843), 0.931, '#75833b'],
    [...at(30.882, 5.389), 1.509, '#736e32'],
    [...at(30.623, 7.058), 1.193, '#807838'],
    [...at(30.434, 8.34), 1.021, '#857e45'],
  ],
  cars: [parked(at(4.241, -3.411), at(4.821, -0.33), 4, 0.925)],
} satisfies Yard
type Solid = NonNullable<PlacePlan['solids']>[number]
const guardsOfYard = guards(yard)
export default {
  bounds: [736, -2368, 792, -2315],
  // EA first returns in TL4560 and the public road photographs
  // indicate a low crown beside the car park and two behind the roof.
  trees: [
    [...at(21.171, -15.317), 8.81, 6.218],
    [...at(6.98, 14.928), 8.692, 7.171],
    [...at(32.33, 15.66), 7.811, 6.489],
  ],
  walls: [
    ...guardsOfYard.walls,
    ...fence.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['pale-' + i, line, 0.122, 1.322]),
  ],
  solids: [
    ...guardsOfYard.solids,
    ...bushes(yard),
    ...poles.map((p, i): Solid => ['flag-' + i, post(p, 0.108), 4.987]),
    ...storage.map((p, i): Solid => ['bin-' + i, plot(p, storageAngle, 1.643, 1.061), i ? 1.775 : 1.326]),
  ],
} satisfies PlacePlan
