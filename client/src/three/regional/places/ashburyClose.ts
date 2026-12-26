import { hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { lantern, meters } from './goldingGreen'
import { parked } from '../parkerFurniture'
import { terrain } from '../../kit'
import plan, { aprons, cars, forecourt, lanterns, posts, shrubs } from './plans/ashburyClose'

// What stands between the homes of Ashbury Close, in the parts of the same estate on Golding
// Road. Photographs by John Sutton, CC BY-SA 2.0:
// lawns, lantern, shrubs and hedge, 9 April 2014: https://www.geograph.org.uk/photo/3947604
// lantern, trees and meter cupboards, 2 February 2019: https://www.geograph.org.uk/photo/6042063
// the road with its trees and hedges, 6 November 2022: https://www.geograph.org.uk/photo/7333533
//
// Estimates: the tarmac before the garages, and the cupboards on all houses but 47 and 48.
const cupboards: [id: string, at: number[][]][] = [
  ['w430040852', [[1.3]]],
  ['w430040799', [[1.3]]],
  ['w430040721', [[1.3]]],
  ['w172659392', [[1.3]]],
  ['w430040980', [[1.3]]],
  ['w430040943', [[1.32]]],
  ['w172659378', [[1.32]]],
  ['w173033835', [[1.32]]],
  ['w173034793', [[1.3]]],
  ['w173034792', [[1.3]]],
  ['w172659405', [[1.3], [1.3], [1.3], [1.3]]],
  ['w173042205', [[1.3]]],
  ['w173042217', [[1.32]]],
  ['w173042204', [[1.3]]],
  ['w173042222', [[1.4]]],
  ['w173042207', [[1.4]]],
  ['w173042214', [[1.3]]],
]

export default {
  *paint(k) {
    for (const [x, z] of lanterns) lantern(k, x, z)
    yield
    for (const [id, at] of cupboards) meters(k, id, at)
    yield
    for (const [i, [x, z, size]] of shrubs.entries())
      shrub(k, x, z, size, ['#6f8a48', '#55763f', '#5f8047'][i % 3])
    yield
    for (const [, line, depth, height] of plan.walls) hedge(k, line, height, depth, '#4f7040')
    yield
    for (const apron of [...aprons, forecourt]) pave(k, apron, -0.026, 'asphalt:#c6c1b7')
    yield
    terrain(k, () => {
      for (const [x, z] of posts) k.box(x, 0.4, z, 0.15, 1.1, 0.15, '#7d6c55')
    })
    parked(k, cars)
  },
} satisfies Place
