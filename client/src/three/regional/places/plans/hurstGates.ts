import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, thicketEnds, type Yard } from '../../yardPlan'

// No. 31 on the left, 33 on the right. The narrow side gate beside
// the cycle store closes on the board fence behind No. 29's drive.
// https://www.cheffins.co.uk/residential/property/4-bed-hurst-park-avenue-cambridge-cb4-34918807
export const yaw = Math.atan2(12.8, -10.5)
export const at = frameAt([743, -1766.5], yaw)
export const doors = [
  [-0.734, 0.03, 0.254],
  [0.037, 0.754, 0.254],
  [0.762, 1.456, 0.254],
  [15.994, 16.857, -0.517],
  [16.866, 17.875, -0.517],
]
export const frontRail = [at(3.17, 5.921), at(5.565, 6.981)]
const paving = 'pavement:#a99d91'
const strip = (a: number, b: number, finish = paving) => ({
  ring: [at(a, 0.234), at(b, 0.234), at(b, 7.704 + 0.253 * b), at(a, 7.704 + 0.253 * a)],
  finish,
})
export const yard: Yard = {
  paving: [
    strip(-0.704, -0.119),
    strip(-0.119, 0.997, 'aggregate:#b49878'),
    strip(0.997, 1.62),
    strip(1.62, 2.133, 'aggregate:#ad9275'),
    strip(2.133, 3.038),
    { ring: [at(3.038, 1.303), at(6.175, 1.303), at(6.175, 2.135), at(3.038, 2.135)], finish: paving },
    {
      ring: [at(15.943, -0.55), at(17.891, -0.55), at(18.423, 12.288), at(15.119, 11.479)],
      finish: 'aggregate:#b09577',
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(8.418, 0.645), at(8.406, 3.215), at(8.328, 7.698)],
      depth: 1.114,
      height: 1.094,
      tint: '#556530',
    },
    {
      kind: 'board',
      line: [at(17.958, -2.293), at(18.017, 2.652), at(18.51, 10.337)],
      height: 1.142,
      tint: '#6d5940',
    },
  ],
  shrubs: [
    [...at(1.903, 0.634), 0.548, '#617448'],
    [...at(2.538, 0.718), 0.481, '#6f8040'],
    [...at(3.232, 0.907), 0.528, '#71824b'],
    [...at(4.198, 0.857), 0.378, '#63743b'],
    [...at(5.293, 0.713), 0.529, '#5b703a'],
    [...at(7.921, 0.963), 0.886, '#4f6b32'],
    [...at(8.34, 0.918), 1.397, '#607c45'],
    [...at(7.868, 1.995), 0.877, '#8e9133'],
    [...at(8.637, 3.128), 1.072, '#728537'],
    [...at(8.178, 4.266), 1.236, '#879535'],
    [...at(9.035, 5.672), 0.686, '#63763b'],
    [...at(8.451, 6.522), 1.313, '#72833c'],
    [...at(12.172, 1.326), 0.962, '#687e33'],
    [...at(13.404, 2.41), 1.346, '#7d842b'],
    [...at(14.322, 1.894), 2.069, '#6d722e'],
    [...at(13.525, 6.149), 1.725, '#536831'],
    [...at(14.18, 6.768), 1.142, '#697c3d'],
  ],
}
const { walls } = guards(yard)
export default {
  bounds: [729, -1789, 751, -1762],
  walls: [
    ...walls,
    ['side', [at(-0.748, 0.254), at(1.471, 0.254)], 0.095, 1.987],
    ['store', [at(15.986, -0.517), at(17.903, -0.517)], 0.091, 1.914],
    ['low-rail', frontRail, 0.09, 0.489],
  ],
  solids: [
    ...bushes(yard),
    ...thicketEnds(yard),
    ['porch', plot(at(8.457, 0.14), yaw, 0.266, 0.371), 2.345],
    ['valve', plot(at(3.282, 5.929), yaw, 0.191, 0.134), 0.539],
  ],
} satisfies PlacePlan
