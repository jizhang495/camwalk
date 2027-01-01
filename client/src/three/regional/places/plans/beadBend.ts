import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'
import { entry, estateRails, gardenFronts, range } from './avalonMeadows'

// Z runs east along the park-facing turn. EA shows four separate
// ridges in red brick. The bright dormer over the double doors
// continues the third roof from the eastern corner.
export const bend = axis([-780.7, 3511.9], 1.356)
const p = bend.at
const y = bend.yaw + Math.PI / 2 + 0.039
const end = range(p(56.706, 66.674), y, 8.546, 9.017, 5.497, 9.946)
const mid = range(p(56.189, 56.012), y, 9.233, 8.764, 5.288, 8.373)
const large = range(p(55.857, 38.172), y, 9.091, 8.694, 5.416, 9.532)
const wing = range(large.at(-7.616, -0.289), y, 6.141, 8.421, 3.011, 7.434)
const corner = range(p(54.896, 27.232), y, 9.131, 8.632, 5.298, 9.386)
export const houses = {
  w389547793: { roofs: [end], doors: [entry(end, 0.103, 1, 2.72, 0.474)] },
  w389547789: {
    roofs: [mid],
    doors: [entry(mid, 0.372, -1, 2.726, 0.618)],
    projections: [plot(mid.at(-2.687, 0.214), y, 1.577, 0.446)],
  },
  w389547785: { roofs: [large, wing], doors: [entry(large, 0.292, -1, 2.716, 0.466)] },
  w389547787: { roofs: [corner], doors: [entry(corner, 0.509, -1, 2.741, 0.926)] },
}
export const beadBendGround = gardenFronts(houses)
// The gaps in the low rail line up with the inset doors. The narrow
// strips on either side of each gate sit behind the public kerb.
export const rails = [
  [end.at(-4.101, 0.407), end.at(-0.65, 0.407)],
  [end.at(0.858, 0.407), end.at(4.211, 0.407)],
  [mid.at(-4.453, 0.592), mid.at(-0.402, 0.592)],
  [mid.at(1.153, 0.592), mid.at(4.531, 0.592)],
  [large.at(-3.891, 0.408), large.at(-0.492, 0.408)],
  [large.at(1.113, 0.408), large.at(4.402, 0.408)],
  [corner.at(-4.407, 0.959), corner.at(-0.291, 0.959)],
  [corner.at(1.286, 0.959), corner.at(4.46, 0.959)],
]
export const yards: Yard = {
  paving: [
    { ring: plot(p(56.867, 46.005), y, 5.717, 2.591), finish: 'herringbone:#a69d90', y: 0.007 },
    ...Object.values(houses).map(({ doors: [d] }) => ({
      ring: plot(d.at(0, 0.771), y, 1.277, 1.543),
      finish: 'flags:#ae9f93',
      y: 0.008,
    })),
  ],

  shrubs: [
    [...p(57.006, 68.212), 0.639, '#4f7236'],
    [...p(57.075, 69.483), 0.622, '#557736'],
    [...p(56.928, 64.69), 0.611, '#456433'],
    [...p(56.867, 63.565), 0.562, '#597933'],
    [...p(56.511, 53.734), 0.685, '#53733b'],
    [...p(56.455, 52.675), 0.679, '#66803a'],
    [...p(56.176, 39.946), 0.623, '#658047'],
    [...p(56.201, 41.013), 0.696, '#618336'],
    [...p(56.046, 35.991), 0.727, '#507537'],
    [...p(56.011, 34.878), 0.611, '#577638'],
  ],
}
const { walls, solids } = guards(yards)
export default {
  homes: [...beadBendGround.keys()],
  bounds: [-747, 3462, -699, 3472],
  walls: [...walls, ...estateRails(rails)],
  solids: [...solids, ...bushes(yards)],
} satisfies PlacePlan
