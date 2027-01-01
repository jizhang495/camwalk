import type { PlacePlan } from '../../places'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'
import { closed, home } from './avalonWay'

// Looking north from the bend, four west gables and their lower
// linking garages face two pairs. EA one-metre heights confirm the
// change from a two-storey house to accommodation in the roof.
export const street = axis([-780.7, 3511.9], 1.356)
const p = street.at
const y = street.yaw
const east = y + Math.PI
export const houses = {
  w389552513: home(p(4.13, 9.758), y, 5.993, 9.65, 3.446, 'gable', 1),
  w389552509: home(p(13.545, 9.951), y, 5.945, 9.662, 3.454, 'gable', 3),
  w389552512: home(p(22.878, 10.071), y, 5.813, 9.628, 3.481, 'gable', 5),
  w389552521: home(p(32.178, 10.216), y, 5.824, 9.553, 3.422, 'gable', 7),
  w389552510: home(p(0.3, 23.192), east, 6.972, 9.342, 3.134, 'pair', 2, 0.01),
  w389552519: home(p(7.272, 23.192), east, 6.972, 9.342, -3.139, 'pair', 4),
  w389550490: home(p(22.511, 23.604), east, 6.288, 8.87, 3.548, 'chimney', 6, 0.03),
  w389550487: home(p(28.799, 23.604), east, 6.288, 8.87, -3.517, 'chimney', 8),
}
export const beadRoadGround = closed(houses)

export const lamp = p(-0.216, 10.866)
export const yards: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [p(0.869, -0.143), p(0.781, 11.266), p(4.817, 11.373)],
      height: 0.739,
      tint: '#c7a475',
      coping: '#e0c18e',
    },
    {
      kind: 'wall',
      line: [p(10.651, 11.524), p(14.147, 11.561)],
      height: 0.641,
      tint: '#bca17e',
      coping: '#d1ac7b',
    },
    {
      kind: 'wall',
      line: [p(19.912, 11.629), p(23.664, 11.71)],
      height: 0.663,
      tint: '#c89d72',
      coping: '#dab587',
    },
    {
      kind: 'wall',
      line: [p(29.274, 11.668), p(32.842, 11.719)],
      height: 0.674,
      tint: '#caab83',
      coping: '#dcbc91',
    },
    {
      kind: 'privet',
      line: [p(14.648, 21.518), p(14.729, 26.209)],
      height: 0.741,
      depth: 0.632,
      tint: '#797340',
    },
  ],
  paving: [
    ...[8.86, 18.24, 27.52, 36.81].map((x) => ({
      ring: plot(p(x, 10.921), y, 3.203, 2.303),
      finish: 'castConcrete:#ad9e89',
      y: 0.011,
    })),
    { ring: plot(p(3.83, 21.995), y, 20.291, 2.792), finish: 'flags:#b1a68f', y: 0.011 },
    { ring: plot(p(25.581, 22.341), y, 19.85, 3.015), finish: 'flags:#b8ac9b', y: 0.008 },
  ],
  // A small car fits along the apron without projecting onto Bead Road.
  cars: [parked(p(31.776, 22.392), p(29.888, 22.241), 3, 0.951)],
  shrubs: [
    [...p(0.098, 10.041), 0.729, '#797648'],
    [...p(13.611, 11.086), 0.534, '#6b7346'],
    [...p(2.359, 21.039), 0.696, '#7b8245'],
    [...p(5.713, 21.062), 0.873, '#606e39'],
    [...p(10.611, 21.743), 1.052, '#928555'],
    [...p(27.561, 21.607), 1.181, '#7a9146'],
  ],
}
const { walls, solids } = guards(yards)
export default {
  bounds: [-784, 3473, -735, 3533],
  homes: [...beadRoadGround.keys()],
  walls,
  solids: [...solids, ...bushes(yards), ['lamp', post(lamp, 0.184), 6.192]],
  trees: [
    [...p(-0.147, 8.619), 5.97, 3.02],
    [...p(6.914, 21.562), 4.557, 2.382],
    [...p(19.738, 21.42), 5.354, 2.683],
  ],
} satisfies PlacePlan
