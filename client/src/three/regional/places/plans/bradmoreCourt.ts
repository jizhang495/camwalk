import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'
import { plot } from '../../yardPlan'

// From Bradmore Street towards the park. The named road runs close to
// the right hand garden wall, with a wider footway beside the flats.
// https://www.geograph.org.uk/photo/8389316 (21 August 2026)
export const way = 'w145125459'
export const kerbs: Record<string, Record<-1 | 1, Edge>> = {
  [way]: {
    [-1]: [
      [0, 2.95, 4.43],
      [4.8, 2.564, 4.35],
      [8.6, 1.646, 3.978],
      [13.2, 1.494, 3.756],
      [21.7, 1.363, 3.239],
      [27.1, 1.237, 2.883],
      [32.4, 1.071, 2.525],
      [36.4, 0.983, 2.311],
    ],
    1: [
      [0, 2.95, 4.43],
      [4.8, 2.561, 4.206],
      [8.6, 1.785, 3.431],
      [13.2, 1.668, 3.277],
      [20.71, 1.612, 2.574],
      [26.36, 1.678, 2.947],
      [32.46, 1.715, 3.16],
      [36.4, 1.736, 3.483],
    ],
  },
}
// Leave the turning into Bradmore Lane and the shared end with the
// Petersfield path free of raised kerbs.
export const mouths: Record<string, Record<-1 | 1, Vec2[]>> = {
  [way]: {
    [-1]: [
      [0, 4.78],
      [34.62, 36.4],
    ],
    1: [
      [0, 4.71],
      [12.233, 20.71],
      [34.62, 36.4],
    ],
  },
}

export const yaw = Math.atan2(-27.1, -17.5)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const front = (x: number, z: number): Vec2 => [1090.6 + x * c + z * s, 80.1 - x * s + z * c]
export const lantern = front(9.293, 1.981)
export const cabinet = front(24.437, 5.759)
export const posts = [front(19.893, 5.263), front(22.153, 5.209), front(25.757, 5.234), front(27.348, 4.85)]
export const west = [front(19.317, 6.201), front(27.914, 5.974)]
export const railHeight = 1.362
export const railDepth = 0.234
export const fence = [front(-1.19, -3.618), front(-1.19, 0.056), front(3.108, 0.056), front(3.108, -2.861)]
export const bays = [front(4.864, -2.861), front(4.864, 0.056), front(29.834, 0.056), front(29.834, -3.618)]
export const steps = front(3.848, -3.104)

export default {
  bounds: [1069, 67, 1096, 108],
  ways: [way],
  kerbs,
  // The 2022 TL4555 returns identify a single 10 m crown behind
  // the parking court. The species follows 26/0762/TTCA, July 2026.
  // A proposed reduction is not evidence of work completed.
  trees: [
    [...front(26.74, -21.146), 9.986, 7.463, 'Robinia'],
    // Opposite the mouth of the walk. First returns in the strip
    // beside Bradmore Street peak above 19 m. The trunk is estimated.
    [1106.179, 71.678, 17.888, 12.94, 'Platanus'],
  ],
  solids: [
    ['lamp', plot(lantern, yaw, 0.14, 0.14), 5.141],
    ['cabinet', plot(cabinet, yaw, 0.516, 0.327), 0.849],
    ['steps', plot(steps, yaw, 1.956, 1.087), 0.373],
    ...posts.map((p, i): [string, ReturnType<typeof plot>, number] => [
      'post-' + i,
      plot(p, yaw, 0.12, 0.12),
      0.886,
    ]),
  ],
  walls: [
    ['western-garden', west, 0.231, 1.772],
    ['north-rail', fence, railDepth, railHeight],
    ['court-rail', bays, railDepth, railHeight],
  ],
} satisfies PlacePlan
