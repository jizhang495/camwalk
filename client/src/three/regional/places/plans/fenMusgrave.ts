import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// North side of Fen Ditton High Street. Each frontage has its own axis.
// No. 8 is well back from the line of the two older houses.
export const cottage: Vec2 = [3782, -1835.01]
export const farmhouse: Vec2 = [3751.16, -1846.95]
export const eight: Vec2 = [3775.01, -1852.81]
export const cottageAngle = Math.atan2(-5.74, 19.03)
export const farmAngle = Math.atan2(-4.71, 10.04)
export const eightAngle = Math.atan2(-2.37, 5.65)
export const front = 0.642
const c = frameAt(cottage, cottageAngle)
const m = frameAt(farmhouse, farmAngle)
const h = frameAt(eight, eightAngle)
const brick = 'stock:#bc9675'
const coping = 'stone:#b8ab94'

// Run the old tarmac under the flags along the road's axis. A darker
// strip follows the red plinth in the 2022 view from the junction.
// https://www.geograph.org.uk/photo/7346129
const verge = (x: number) => c(x, 0.596 + 0.106 * x)
const stain = [c(2.648, 0.724), c(6.2, 0.768), c(9.873, 0.807), c(13.356, 0.791), c(16.148, 0.851)]

export const yard: Yard = {
  paving: [
    // Set the approach back inside the gate piers.
    {
      ring: [c(-13.773, -0.723), c(-9.737, -0.392), h(2.427, 0.026), h(-2.302, 0.047)],
      finish: 'aggregate:#ac9d83',
      y: -0.013,
    },
    {
      ring: [c(0.003, 0.011), c(2.648, 0.011), verge(2.648), verge(0.003)],
      finish: 'asphalt:#b49a87',
      y: -0.013,
    },
    {
      ring: [c(16.148, 0.011), c(20.061, 0.011), verge(20.061), verge(16.148)],
      finish: 'asphalt:#ae9280',
      y: -0.013,
    },
    {
      ring: [...stain, verge(16.148), verge(2.648)],
      finish: 'asphalt:#c19d89',
      y: -0.013,
    },
    {
      ring: [c(2.648, front - 0.006), c(16.148, front - 0.006), ...stain.slice().reverse()],
      finish: 'asphalt:#9f806e',
      y: -0.013,
    },
    {
      ring: [m(-2.778, -5.349), m(-0.024, -5.351), m(-0.017, -0.019), m(-2.663, 0.126)],
      finish: 'aggregate:#b39f82',
      y: -0.011,
    },
  ],
  edges: [
    // The two low returns at the corner enclose the lean-to, leaving
    // the triangular grass verge on the public side.
    {
      kind: 'wall',
      line: [c(20.119, -0.134), c(20.221, -2.694), c(26.129, -7.236), c(29.735, -9.912)],
      height: 1.453,
      depth: 0.269,
      tint: brick,
      coping,
    },
    {
      kind: 'leaves',
      line: [c(20.551, -2.135), c(23.927, -4.722), c(26.318, -6.448)],
      height: 1.253,
      depth: 0.71,
      tint: '#384c2c',
      sprays: 5.25,
    },
    {
      kind: 'wall',
      line: [c(-21.317, -1.851), c(-14.127, -1.041)],
      height: 1.664,
      depth: 0.298,
      tint: 'stock:#b68568',
      coping,
    },
    {
      kind: 'wall',
      line: [c(-9.283, -0.544), c(-5.477, -0.262), c(-0.311, 0.021)],
      height: 1.703,
      depth: 0.305,
      tint: brick,
      coping,
    },
    {
      kind: 'leaves',
      line: [c(-20.562, -3.775), c(-19.105, -3.814), c(-17.128, -9.728)],
      height: 2.916,
      depth: 1.486,
      tint: '#4b5f2e',
      sprays: 3.12,
    },
    {
      kind: 'privet',
      line: [c(-7.917, -2.663), c(-2.023, -3.042)],
      height: 3.233,
      depth: 1.764,
      tint: '#55652f',
    },
    {
      kind: 'wall',
      line: [m(-6.014, 0.114), m(-3.122, 0.054)],
      height: 1.553,
      depth: 0.276,
      tint: 'stock:#ad926f',
      coping,
    },
    {
      kind: 'wall',
      line: [m(-1.318, -0.212), m(-0.219, -0.218)],
      height: 1.441,
      depth: 0.246,
      tint: 'stock:#af9373',
      coping,
    },
  ],
  shrubs: [
    [...c(-18.26, -2.722), 1.245, '#516936'],
    [...c(-5.724, -5.089), 1.463, '#46612f'],
    [...m(-3.997, -0.934), 1.029, '#596d38'],
  ],
}

const barrier = guards(yard)
export default {
  bounds: [3745, -1854, 3814, -1826],
  homes: ['w677150656', 'w677150657', 'w211724292', 'w211724327'],
  walls: barrier.walls,
  solids: [
    ...barrier.solids,
    ...bushes(yard),
    // The 2022 surface puts the striped wall ahead of the mapped
    // rectangle. Block only that measured projection.
    ['cottages', [c(2.648, 0.007), c(16.148, 0.007), c(16.148, front), c(2.648, front)], 4.714],
  ],
  trees: [
    [...m(1.673, -18.601), 15.611, 9.723, 'Fraxinus'],
    [...c(-17.389, -11.757), 4.823, 3.177],
  ],
} satisfies PlacePlan
