import type { PlacePlan } from '../../places'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'
import { closed, home } from './avalonWay'

// Local X runs towards Avalon Way. The one-metre surface survey puts
// the red row deeper into the gardens than the mapped front walls.
// Keep Otter Close open between 5 and 7 and the apron east of No 10.
export const street = axis([-780.7, 3545.7], 1.056)
const p = street.at
const y = street.yaw
const east = y + Math.PI
export const houses = {
  w389554565: home(p(1.315, -2.684), y, 5.822, 9.46, -3.263, 'red', 15),
  w389554546: home(p(-7.74, -2.611), y, 5.762, 9.485, -3.084, 'red', 13),
  w389554548: home(p(-16.599, -2.708), y, 5.788, 9.42, -3.26, 'red', 11),
  w389554551: home(p(-25.614, -2.641), y, 5.722, 9.317, -2.731, 'red', 9),
  w389554553: home(p(-33.802, -2.663), y, 5.157, 9.293, 0, 'red', 7),
  w389554561: home(p(-50.331, -2.326), y, 5.332, 9.176, -3.294, 'russet', 5),
  w389554562: home(p(-58.946, -2.216), y, 5.31, 9.178, -2.863, 'russet', 3),
  w389554564: home(p(-67.313, -1.973), y, 5.696, 9.161, 0, 'russet', 1),
  w389554570: home(p(-19.046, 11.954), east, 6.474, 9.512, -3.405, 'gable', 12),
  w389554549: home(p(-29.328, 12.054), east, 7.251, 9.653, -3.417, 'gable', 10),
  w389554550: home(p(-40.286, 12.443), east, 6.037, 9.473, -3.32, 'gable', 8),
  w389554557: home(p(-48.933, 12.011), east, 5.245, 8.524, -3.006, 'pair', 6),
  w389554558: home(p(-54.178, 12.011), east, 5.245, 8.524, 3.169, 'pair', 4, 0.027),
}
export const herewardRoadGround = closed(houses)

export const lamp = p(-15.226, 11.306)
export const plate = p(-44.191, 11.326)
export const yards: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [p(-16.17, 11.092), p(-19.324, 11.134)],
      height: 0.79,
      tint: '#ceae7a',
      coping: '#dfbc89',
    },
    {
      kind: 'wall',
      line: [p(-25.921, 11.082), p(-29.537, 11.117)],
      height: 0.832,
      tint: '#d1ac7d',
      coping: '#e2be8c',
    },
    {
      kind: 'wall',
      line: [p(-42.939, 11.717), p(-44.958, 11.552)],
      height: 0.812,
      tint: '#c8a277',
      coping: '#d9b287',
    },
    {
      kind: 'wall',
      line: [p(-47.012, 11.373), p(-49.048, 11.362)],
      height: 0.799,
      tint: '#d4ab7c',
      coping: '#d8b589',
    },
    {
      kind: 'wall',
      line: [p(-53.956, 11.308), p(-58.314, 11.283)],
      height: 0.784,
      tint: '#d3b48a',
      coping: '#e1be8d',
    },
    {
      kind: 'privet',
      line: [p(-36.174, 1.111), p(-33.751, 1.059)],
      height: 0.827,
      depth: 0.804,
      tint: '#5e7232',
    },
    {
      kind: 'privet',
      line: [p(-46.731, 0.646), p(-49.086, 0.745)],
      height: 0.76,
      depth: 0.76,
      tint: '#6d7b36',
    },
  ],
  paving: [
    ...[-3.197, -12.093, -21.123, -30.359, -54.63, -63.009].map((x) => ({
      ring: plot(p(x, -0.19), y, 3.121, 4.936),
      finish: 'castConcrete:#b5a591',
      y: 0.011,
    })),
    ...[-14.093, -23.994, -35.6, -44.807, -58.372].map((x) => ({
      ring: plot(p(x, 11.32), y, 3.066, 1.551),
      finish: 'flags:#a08b71',
      y: 0.009,
    })),
  ],
  shrubs: [
    [...p(-35.952, 0.146), 1.088, '#667e3d'],
    [...p(-35.539, -1.056), 1.715, '#516b2c'],
    [...p(-34.649, -0.473), 1.162, '#627b3e'],
    [...p(-32.78, 1.359), 0.892, '#808c46'],
    [...p(-35.342, 1.439), 0.541, '#b9ba84'],
    [...p(-32.419, 0.642), 0.649, '#7d8841'],
    [...p(-47.258, -0.14), 1.145, '#6d8941'],
    [...p(-48.501, -0.449), 1.327, '#66793b'],
    [...p(-61.381, 13.781), 1.772, '#637b39'],
    [...p(-60.802, 11.829), 1.187, '#788c3f'],
    [...p(-8.488, 0.845), 0.717, '#72853c'],
    [...p(-9.66, 1.154), 0.658, '#86974e'],
    [...p(-18.866, 0.35), 0.649, '#5c7535'],
    [...p(-26.567, 0.593), 0.684, '#6d8437'],
  ],
}
const { walls, solids } = guards(yards)
export const margins = { [-1]: [3.36, 4.832], 1: [2.54, 3.805] } as const
const way = 'w389554559'
export default {
  homes: [...herewardRoadGround.keys()],
  bounds: [-820, 3541, -766, 3609],
  ways: [way],
  unraised: [way],
  kerbs: { [way]: { [-1]: [[0, ...margins[-1]]], 1: [[0, ...margins[1]]] } },
  walls,
  solids: [
    ...solids,
    ...bushes(yards),
    ['lamp', post(lamp, 0.181), 5.921],
    ['plate', plot(plate, y, 1.171, 0.096), 1.013],
  ],
  trees: [
    [...p(-34.652, -0.389), 4.036, 2.67],
    [...p(-62.334, 12.948), 5.443, 3.366],
    [...p(-52.891, 0.671), 4.328, 2.316],
  ],
} satisfies PlacePlan
