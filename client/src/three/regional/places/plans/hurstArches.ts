import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, thicketEnds, type Yard } from '../../yardPlan'

// The dark gates close the partly covered bicycle store at No. 64.
// The board fence between the two arches stops before the public walk.
// https://www.rightmove.co.uk/house-prices/details/5a991952-de6e-4f56-bb5f-051fa3ebdae6
export const yaw = Math.atan2(-3.7, 3.1)
export const at = frameAt([621.7, -1961.5], yaw)
const gates = [at(-2.362, 1.34), at(-0.026, 1.34)]
export const yard: Yard = {
  paving: [
    {
      ring: [at(-2.306, 1.224), at(0.014, 1.224), at(0.013, 7.477), at(-2.338, 7.462)],
      finish: 'aggregate:#ae8c67',
    },
    {
      ring: [at(-0.082, 1.854), at(5.68, 1.854), at(5.68, 2.697), at(-0.082, 2.697)],
      finish: 'pavement:#ac9479',
    },
    {
      ring: [at(9.937, 0.189), at(15.945, 0.178), at(15.984, 2.664), at(9.947, 2.661)],
      finish: 'pavement:#b7a385',
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [at(7.392, -1.174), at(7.423, 3.817), at(7.452, 7.296)],
      height: 1.05,
      tint: '#605337',
    },
    {
      kind: 'board',
      line: [at(-2.412, -2.693), at(-2.412, 1.34), at(-2.511, 7.284)],
      height: 1.231,
      tint: '#8c7452',
    },
    {
      kind: 'leaves',
      line: [at(0.694, 6.944), at(3.413, 6.892), at(4.771, 6.876)],
      depth: 0.814,
      height: 1.015,
      tint: '#526327',
    },
  ],
  shrubs: [
    [...at(0.94, 1.113), 0.733, '#668234'],
    [...at(1.698, 1.341), 0.763, '#506732'],
    [...at(2.641, 1.273), 0.612, '#747b44'],
    [...at(3.261, 1.068), 0.891, '#6f8244'],
    [...at(4.566, 0.879), 1.047, '#53612a'],
    [...at(2.242, 4.23), 2.071, '#8d912f'],
    [...at(3.147, 4.518), 2.215, '#72802d'],
    [...at(4.141, 5.622), 2.026, '#627329'],
    [...at(3.973, 4.267), 1.599, '#4f6d26'],
    [...at(1.246, 5.291), 0.778, '#678531'],
    [...at(4.948, 4.125), 0.817, '#648229'],
    [...at(5.153, 5.035), 0.693, '#699135'],
    [...at(15.197, 1.295), 0.877, '#7d9038'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [613, -1967, 633, -1944],
  walls: [...walls, ['gates', gates, 0.108, 2.047]],
  solids: [
    ...bushes(yard),
    ...thicketEnds(yard),
    ['pots', plot(at(11.696, 1.254), yaw, 2.089, 0.472), 0.427],
    ['ivy', plot(at(4.877, 0.078), yaw, 0.724, 0.857), 3.694],
    ['post', plot(at(-2.309, 1.338), yaw, 0.133, 0.159), 2.136],
    ['support', plot(at(-1.917, 0.797), yaw, 0.133, 0.126), 2.22],
    ['rear-support', plot(at(-1.917, -1.804), yaw, 0.133, 0.126), 2.22],
  ],
  trees: [
    [...at(0.497, 4.539), 4.071, 4.407, 'Malus'],
    [...at(9.596, 1.182), 5.476, 3.262],
    // Council work schedule 2571, HURSTP/42, Midland hawthorn at Nos. 62–64.
    [619.0653, -1949.587, 4.786, 3.735, 'Crataegus'],
  ],
} satisfies PlacePlan
