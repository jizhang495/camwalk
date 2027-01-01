import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

export const highfield: Vec2 = [3594.69, -1859.38]
export const highYaw = Math.atan2(3.09, -10.98)
export const bungalow: Vec2 = [3609.74, -1885.58]
export const bungalowYaw = Math.atan2(3.76, -13.2)
export const shed: Vec2 = [3631.38, -1873.07]
export const shedYaw = Math.atan2(4.4, -13.29)
export const rear: Vec2 = [3624.02, -1865.96]
export const rearYaw = Math.atan2(1.84, -5.43)
const b = frameAt(bungalow, bungalowYaw)
const s = frameAt(shed, shedYaw)

// The white gable belongs to a narrow outbuilding beside the mapped
// bungalow. The ridge and its two steep slopes show up in both returns.
export const coach = b(-4.194, -1.487)
export const pole = b(-5.946, 3.567)
export const gate = [b(2.038, 3.391), b(4.153, 3.497)]
export const rail: Vec2[] = [s(2.997, 10.557), s(3.49, 7.296), s(7.634, 7.463), s(13.577, 7.647)]
export const yard: Yard = {
  paving: [
    {
      ring: [b(-6.019, 2.912), b(-2.291, 2.927), b(1.858, 2.822), b(2.456, 9.307), b(-5.663, 8.409)],
      finish: 'asphalt:#a39b8d',
      y: -0.013,
    },
    {
      ring: [b(-2.291, 2.927), b(1.858, 2.822), b(2.193, 0.016), b(0.191, 0.027), b(-2.309, -0.421)],
      finish: 'aggregate:#a3937d',
      y: -0.013,
    },
    {
      ring: [
        s(-3.822, -11.623),
        s(-0.046, -11.571),
        s(-0.046, 0.061),
        s(2.294, 0.061),
        s(2.512, 12.427),
        s(-3.557, 12.038),
      ],
      finish: 'aggregate:#af9b7d',
      y: -0.013,
    },
    {
      ring: [s(-0.046, -11.571), s(4.521, -11.467), s(4.466, -8.147), s(-0.046, -8.126)],
      finish: 'aggregate:#a8977c',
      y: -0.013,
    },
    {
      ring: [s(2.294, 0.061), s(13.919, 0.051), s(13.813, 2.485), s(2.335, 2.482)],
      finish: 'aggregate:#9f937b',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'palings',
      line: [gate[0], gate[1], b(8.049, 3.693), b(16.402, 3.699)],
      height: 1.472,
      depth: 0.127,
      tint: '#91846e',
    },
    {
      kind: 'palings',
      line: [b(-8.54, 2.894), b(-6.127, 2.926)],
      height: 1.447,
      depth: 0.125,
      tint: '#817256',
    },
    {
      kind: 'leaves',
      line: [b(8.467, 2.554), b(13.327, 2.582)],
      height: 1.791,
      depth: 1.259,
      tint: '#455b36',
      sprays: 3.85,
    },
    {
      kind: 'palings',
      line: [s(14.179, 0.092), s(17.83, 0.014)],
      height: 1.473,
      depth: 0.118,
      tint: '#91826c',
    },
    {
      kind: 'palings',
      line: [s(-4.384, 2.616), s(-4.273, -11.857), s(-0.864, -12.194)],
      height: 1.733,
      depth: 0.113,
      tint: '#8c806d',
    },
  ],
  shrubs: [
    [...b(16.079, -0.825), 1.273, '#5e6931'],
    [...b(15.031, 1.354), 1.781, '#536231'],
    [...s(13.22, 2.617), 1.281, '#566535'],
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3593, -1896, 3639, -1860],
  homes: ['w211713407', 'w211713418', 'w677150650', 'w677150651'],
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['coach', plot(coach, bungalowYaw, 3.531, 8.851), 5.862],
    ['pole', plot(pole, bungalowYaw, 0.178, 0.178), 7.12],
  ],
  walls: [...boundary.walls, ['rail', rail, 0.126, 0.589]],
  trees: [
    [...s(11.721, 6.273), 14.451, 19.168, 'Aesculus'],
    [...s(-2.481, -15.762), 7.864, 5.731],
    [...b(20.947, 0.837), 11.615, 8.158, 'Robinia'],
    [...b(22.763, -12.574), 14.317, 10.879, 'Tilia'],
  ],
} satisfies PlacePlan
