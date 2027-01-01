import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The west public rooms are skewed to the long wing along the A14.
// From the Geograph views and Olympian Homes' photographs. Keep the
// mapped paving and access to the car park between the planting beds.
export const endYaw = -Math.atan2(11.7, 9.27)
export const wingYaw = Math.atan2(9.88, 91.39)
export const end = frameAt([197.74, -3470.89], endYaw)
export const wing = frameAt([218.05, -3484.41], wingYaw)
export const deer = end(-2.779, 13.45)
export const limes = [end(2.226, -5.694), end(2.329, -8.748), end(4.604, -12.823)]
export const lights = [
  end(-1.81, 0.711),
  end(-7.27, 2.446),
  end(3.147, 3.253),
  end(5.91, -4.992),
  end(7.74, -8.42),
  end(4.632, 10.019),
]
export const lamps = [wing(15.5, 4.114), wing(40.63, 3.683)]
const tree = (p: Vec2, h: number, w: number): [number, number, number, number] => [...p, h, w]

// w207066386 turns from the three cars visible west of the hotel to
// the six accessible bays beside the reception apron.
export const bays = frameAt([188.15, -3495.76], Math.atan2(2.2, 19.86))
export const post = end(-23.99, -1.503)
export const shelter = end(-22.987, -7.734)
export const cars = [0.386, 3.14, 5.893].map((z, i) => ({
  centre: end(-28.172 + 0.086 * Math.sin(i * 4), z),
  yaw: endYaw + Math.PI / 2,
  scale: 0.951 + i * 0.021,
  height: i === 2 ? 1.037 : 0.981,
  paint: [0, 4, 3][i],
}))

export default {
  bounds: [163, -3505, 306, -3459],
  solids: [
    ['west-lamp', plot(post, endYaw, 0.136, 0.136), 8.277],
    ['shelter-back', plot(end(-23.827, -7.734), endYaw, 0.104, 3.557), 2.31],
    ...cars.map(({ centre, yaw, scale }, i): [string, ReturnType<typeof plot>, number] => [
      'car-' + i,
      plot(centre, yaw, 1.819, 4.418 * scale),
      1.474,
    ]),
    ['deer', plot(deer, endYaw, 1.585, 1.011), 1.614],
    ...[...limes, ...lights, ...lamps].map((p, i): [string, ReturnType<typeof plot>, number] => [
      'post-' + i,
      plot(p, endYaw, 0.181, 0.181),
      i < limes.length ? 3.66 : i < limes.length + lights.length ? 0.823 : 6.1,
    ]),
  ],
  walls: [
    ['corner', [end(2.35, -1.614), end(2.348, -10.157)], 0.67, 0.753],
    ['lawn', [end(3.61, -3.16), end(5.83, -8.911), end(7.116, -13.005)], 0.718, 0.674],
    ['stair', [end(7.117, -13.004), end(7.974, -20.31)], 0.714, 0.663],
    ['car-park', [end(-17.473, 3.245), end(-18.534, 5.054), end(-19.789, 7.778)], 0.624, 0.813],
    ['long', [wing(0.382, 1.484), wing(38.639, 1.446), wing(46.484, 1.643)], 0.757, 0.593],
    ['east', [wing(49.614, 1.151), wing(87.5, 1.151)], 0.624, 0.649],
  ],
  trees: [
    tree(end(-12.82, 4.197), 4.738, 2.955),
    tree(end(-18.882, 2.429), 5.132, 3.227),
    tree(end(-20.326, 2.02), 5.221, 2.802),
    tree(wing(11.06, 2.561), 6.947, 3.555),
    tree(wing(21.74, 2.601), 6.552, 3.818),
    tree(wing(31.691, 2.519), 6.716, 3.954),
    tree(wing(44.316, 2.58), 7.306, 4.082),
    tree(wing(56.71, 2.224), 6.706, 4.072),
    tree(wing(68.787, 2.344), 7.23, 3.571),
    tree(wing(80.81, 2.179), 5.901, 3.632),
  ],
} satisfies PlacePlan
