import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { signal } from '../coleridgeRoadParts'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { allia, beds, cabinet, crossing, doorPosts, lamps, posts, workshop, yard } from './plans/alliaCourt'

const flags = 'flags:#b5b0a7'

function street(k: Kit) {
  pave(
    k,
    [
      [-1.243, -0.893],
      [0.004, -0.899],
      [0.004, -0.048],
      [63.609, -0.048],
      [63.609, 1.722],
      [26.057, 1.499],
      [25.023, 6.554],
      [18.527, 6.567],
      [16.947, 1.427],
      [-0.955, 1.411],
    ],
    0.043,
    flags
  )
  signal(k, crossing[0], [-1.41, 1.433], true)
  signal(k, crossing[1], [1.723, -1.692], true)
  for (const [x, z] of lamps) lampColumn(k, x, z, 0, 9.453, 'metal:#a8a9a6')
  const [x, z, a] = cabinet
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, a, () => {
      k.box(0, 0.576, 0, 0.964, 1.298, 0.513, 'metal:#17594e')
      k.box(0, 1.224, 0, 0.976, 0.051, 0.518, 'metal:#176250')
      k.box(0.303, 0.618, 0.262, 0.033, 0.093, 0.024, 'metal:#a7a098')
    })
  )
  // The rear walk and the two door guards sit beside the mapped footway.
  pave(
    k,
    [
      [18.544, -28.147],
      [24.308, -29.101],
      [40.021, -19.939],
      [40.147, -15.641],
      [31.901, -15.786],
      [21.184, -27.103],
    ],
    -0.027,
    flags
  )
  for (const [x, z] of doorPosts)
    rigid(k, k.ground(x, z), () => k.cyl(x, 0.594, z, 0.052, 0.052, 1.349, 'metal:#bab8b1', 8))
  for (const line of beds) clippedHedge(k, line, 1.227, 0.873, '#776239')
}

function court(k: Kit) {
  pave(
    k,
    [
      [0.141, 0],
      [12.233, 0],
      [12.338, 6.163],
      [0.157, 5.924],
    ],
    0.044,
    flags
  )
  pave(
    k,
    [
      [-4.6, 10.948],
      [16.489, 12.261],
      [11.747, 17.841],
      [-4.443, 17.352],
    ],
    0.017,
    'aggregate:#c09d71'
  )
  for (const [i, [x, z]] of posts.entries())
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.466, z, 0.044, 0.045, 0.968, 'metal:#adb1b1', 8)
      if (i === 2 || i === 5) k.box(x, 0.821, z + 0.047, 0.211, 0.354, 0.031, 'enamel:#e6e4da')
    })
}

export default {
  *paint(k) {
    k.at(...allia, () => street(k))
    yield
    k.at(...workshop, () => court(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
