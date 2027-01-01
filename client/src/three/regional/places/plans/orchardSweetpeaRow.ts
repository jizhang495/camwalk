import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// The narrow public street follows the edge of the busway. The planted
// strip beyond the road stops short of the separate cycle track.
const pair = frameAt([174.9, -3144.3], Math.atan2(6.1, 8))
export const facing = Math.atan2(4.4, 5.3)
const middle = frameAt([201.9, -3165.7], facing)
const end = frameAt([234.7, -3188.2], Math.atan2(5.5, 6.9))
export const bench = middle(-2.598, 2.448)
export const lamp = middle(-3.611, 2.478)
export const garden: Yard = {
  paving: [
    {
      ring: [pair(-10.449, 0.039), pair(10.221, -0.168), pair(10.197, 2.712), pair(-10.407, 2.175)],
      finish: 'aggregate:#ae9b82',
      y: -0.016,
    },
    {
      ring: [pair(10.205, -9.74), pair(14.385, -9.713), pair(14.704, 2.545), pair(10.174, 2.637)],
      finish: 'herringbone:#aa9279',
      y: -0.015,
    },
    {
      ring: [middle(-20.419, -0.903), middle(-10.456, -1.084), middle(-10.383, 2.11), middle(-20.376, 2.061)],
      finish: 'flags:#958170',
      y: -0.014,
    },
    {
      ring: [middle(-10.519, 1.115), middle(6.928, -0.044), middle(6.906, 3.887), middle(-10.526, 3.092)],
      finish: 'herringbone:#ac9271',
      y: -0.015,
    },
    {
      ring: [end(-22.918, -1.615), end(-2.436, -2.114), end(-2.17, 0.72), end(-22.607, 1.055)],
      finish: 'herringbone:#ae967c',
      y: -0.016,
    },
    {
      ring: [end(-2.593, -2.676), end(-0.026, -2.684), end(0.104, 1.767), end(-2.593, 1.771)],
      finish: 'herringbone:#ae967c',
      y: -0.017,
    },
    {
      ring: [end(-0.136, 0.013), end(17.538, -0.107), end(17.499, 1.789), end(-0.127, 1.825)],
      finish: 'aggregate:#b9a38b',
      y: -0.018,
    },
    ...[4.461, 13.213].map((x) => ({
      ring: [end(x - 0.505, 0.027), end(x + 0.523, 0.027), end(x + 0.528, 1.722), end(x - 0.519, 1.724)],
      finish: 'flags:#b79c7c',
      y: -0.014,
    })),
  ],
  edges: [
    { kind: 'board', line: [end(-2.292, -2.501), end(-0.113, -2.481)], height: 1.879, tint: '#825c38' },
    {
      kind: 'hedge',
      line: [middle(-9.995, 2.152), middle(-7.323, 2.194)],
      depth: 0.648,
      height: 0.922,
      tint: '#647434',
    },
    {
      kind: 'leaves',
      line: [middle(-5.174, 2.414), middle(-3.798, 2.383)],
      depth: 0.627,
      height: 1.129,
      tint: '#63703b',
    },
    {
      kind: 'hedge',
      line: [end(-11.432, -0.891), end(-8.506, -0.881)],
      depth: 0.607,
      height: 0.736,
      tint: '#596d30',
    },
    {
      kind: 'leaves',
      line: [pair(6.493, 8.849), pair(18.333, 8.775)],
      height: 1.074,
      depth: 0.739,
      tint: '#607833',
    },
    {
      kind: 'leaves',
      line: [middle(-1.328, 9.404), middle(8.274, 9.819)],
      height: 1.12,
      depth: 0.704,
      tint: '#5a722f',
    },
    {
      kind: 'leaves',
      line: [end(-6.437, 7.368), end(15.8, 7.34)],
      height: 0.987,
      depth: 0.765,
      tint: '#5c722f',
    },
  ],
  shrubs: [
    ...[
      -8.186, -6.734, -3.267, -2.264, -0.32, 0.443, 1.649, 2.388, 3.428, 6.348, 6.985, 7.964, 8.68, 9.576,
      15.486, 16.091,
    ].map((x, i): [number, number, number, string] => [
      ...pair(x, 0.899 + 0.169 * Math.cos(i * 2)),
      0.543 + 0.112 * (i % 4),
      ['#637539', '#70823f', '#5c7c38', '#858038', '#8a5454'][i % 5],
    ]),
    [...pair(9.614, 1.39), 0.861, '#49622b'],
    [...pair(7.644, 1.56), 0.847, '#804342'],
    [...pair(4.477, 1.444), 0.451, '#7c853a'],
    ...[-5.053, -4.323, -1.147, -0.387, 0.781, 1.724, 2.395, 3.618, 17.406, 19.38, 20.092].map(
      (x, i): [number, number, number, string] => [
        ...middle(x, x < 0 || x > 16 ? 2.148 : 1.781),
        0.478 + 0.137 * (i % 4),
        ['#706538', '#62713a', '#78594f'][i % 3],
      ]
    ),
    [...end(-1.141, 0.222), 0.54, '#6a713f'],
    [...end(3.706, 0.423), 0.361, '#728038'],
    [...end(5.644, 0.387), 0.422, '#617340'],
    [...end(8.722, 0.552), 0.71, '#75453d'],
    [...end(10.191, 0.635), 0.885, '#728235'],
  ],
  cars: [
    parked(pair(21.397, 6.884), pair(17.453, 6.754), 1, 0.938),
    parked(end(9.851, 5.538), end(13.681, 5.483), 4, 0.952),
  ],
}
const { walls, solids } = guards(garden)
solids.push(['bench', plot(bench, facing, 1.636, 0.597), 0.967], ['lamp', post(lamp, 0.136), 5.979])
export default {
  homes: [
    'w262596719',
    'w262596720',
    'w262596722',
    'w262596723',
    'w262596724',
    'w262596729',
    'w262596737',
    'w262598896',
    'w262598895',
    'w262596739',
    'w262596741',
    'w262596742',
  ],
  bounds: [166, -3200, 254, -3136],
  trees: [
    [...pair(-0.193, 8.856), 5.194, 2.844],
    [...pair(10.615, -0.217), 2.812, 1.399],
    [...middle(0.924, 0.768), 3.714, 1.876],
    [...end(-6.815, -1.194), 4.119, 2.097],
  ],
  walls,
  solids,
} satisfies PlacePlan
