import { rng } from '../../../art/pixel'
import { terrain, type Kit } from '../../kit'
import { gault } from '../brooksideParts'
import { broadTree } from '../castleEndTrees'
import { bend, strip, stripe } from '../madingleyRoad'
import { bush, deepYew, hedge as clipped } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { gardenWall, hedge, pave, type P3 } from '../placeParts'
import { disc, granite, noEntry, tarmac } from '../regentRoad'
import {
  border,
  eastHedge,
  eastTree,
  exitYaw,
  gardenTree,
  hall,
  hallEntrance,
  junction,
  noEntryPosts,
  returnHedge,
  screen,
  shrubs,
  south,
  timberPosts,
  wall,
} from './plans/brooksideBateman'

// Front boundaries in Bateman Street, from the garden buildings to St Mary's
// School and before Freemasons' Hall. No photograph of the south side was compared:
// the low wall, both hedges there and the paths to the doors are estimates in the
// manner of the street. The low hedge at the hall doorway is visible from the
// corner in Mr Ignavy's 2016 photograph. Its extent is estimated.
const flags = 'flags:#cfc6b5',
  leaves = '#56763f'

// Mr Ignavy, 29 October 2016, https://www.geograph.org.uk/photo/5511493.
// The no-entry faces look south, consistent with the southbound one-way w148699123.
// Paint wear, curve radii and the reach of the planting are estimates. The skip was temporary.
function junctionPaint(k: Kit) {
  // In the St Eligius frame the centre of w903232504 passes 12 cm south of the
  // last node. Both carriageways are 5.9 m wide. Stay within their dropped kerbs.
  const edge = (x: number) => -2.83 + 0.016 * x
  for (const side of [-1, 1]) {
    const x = side * 2.95,
      tip = junction(x, edge(x)),
      route = bend([
        ...junction(6.8 * side, edge(6.8 * side)),
        0,
        ...tip,
        0.8,
        ...junction(x, side < 0 ? -11.5 : -35),
        0,
      ]),
      curve = route.slice(1, -1)
    // The underlying dropped pavement is 15 mm below terrain. Round only the corner.
    const onRoad = ([u, v]: [number, number]): P3 => [u, -0.005, v]
    for (let i = 1; i < curve.length; i++) {
      const [a, b] = side > 0 ? [i - 1, i] : [i, i - 1]
      k.tri(onRoad(tip), onRoad(curve[a]), onRoad(curve[b]), tarmac)
    }
    strip(k, curve, Math.min(0, side * 0.17), Math.max(0, side * 0.17), 0.003, 0.003, granite)
    for (const inset of [0.19, 0.335])
      stripe(k, route, -side * inset, 0.052, side > 0 ? 'marking:#b39948' : 'marking:#a18d5d')
  }
  // The give-way dashes break up across the wheel tracks.
  const chalk = ['marking:#87837e', 'marking:#b5b1a6', 'marking:#959388']
  for (const y of [0.24, 0.57])
    for (let i = 0; i < 6; i++) {
      const x = (i - 3) * 0.91 + 0.15,
        n = (i + (y > 0.4 ? 1 : 0)) % 3,
        split = 0.18 + n * 0.1,
        at = (u: number) => junction(x + u, edge(x + u) - y)
      stripe(k, [at(0), at(split)], 0, 0.085 + n * 0.022, chalk[n])
      stripe(k, [at(split + (n ? 0.015 : 0.06)), at(0.58)], 0, 0.122, chalk[(n + 1) % 3])
    }
  stripe(k, [junction(-12, -0.072), junction(1.7, 0.147)], 0, 0.065, 'marking:#94928a')
  strip(k, [junction(0.66, -5.9), junction(0.72, -7.65)], -0.23, 0.23, -0.004, -0.004, 'asphalt:#a5a39e')
  // Flush access cover at the dropped crossing, just south of the western sign.
  strip(k, [junction(-3.58, -3.74), junction(-3.58, -4.46)], -0.265, 0.265, -0.003, -0.003, 'grate:#69665e')
  strip(k, [junction(-3.58, -3.78), junction(-3.58, -4.42)], -0.23, 0.23, 0.002, 0.002, 'castConcrete:#b3ac99')
}

function* corner(k: Kit) {
  terrain(k, () => junctionPaint(k))
  for (const [i, at] of noEntryPosts.entries())
    disc(k, at, exitYaw + (i ? -0.08 : 0.24), 'enamel:#9f1b29', noEntry, '', 2.66)
  terrain(k, () => {
    for (const [i, [x, z]] of timberPosts.entries()) {
      k.box(x, 0.3, z, 0.11, 0.78, 0.11, i % 2 ? '#88755a' : '#796952', 0, exitYaw)
      k.box(x, 0.69, z, 0.112, 0.024, 0.112, '#a29781', 0, exitYaw)
    }
  })
  yield
  // The pale clipped border follows the turn. Darker rounded shrubs stand behind it.
  const front = [...hallEntrance, ...returnHedge.slice(1)]
  for (const [i, b] of front.slice(1).entries()) {
    clipped(k, front[i], b, 0.5, 0.58, ['#d2e3a0', '#ffefbd', '#bfd9a7'], 'foliage:#abc787')
    yield
  }
  hedge(k, eastHedge, 2.35, 0.78, '#456a39')
  const random = rng(5511493)
  for (const at of shrubs) bush(k, random, ...at, 2.1, 1.6, deepYew, 'foliage:#35502b')
  // The reddish shrub beneath the four-light window is lower than the sill.
  const russet = ['#ed8739', '#d66635', '#cf573c']
  for (const x of [-6.93, -6.17])
    bush(k, random, ...junction(x, -9.83), 1.12, x < -6.5 ? 0.86 : 0.72, russet, 'foliage:#b16736')
  yield
  broadTree(k, {
    at: gardenTree,
    h: 2.76,
    clear: 1.05,
    r: 1.05,
    girth: 0.04,
    bark: '#796345',
    tints: ['#bd9461', '#afaa5e', '#c87763'],
    limbs: 10,
    sprays: 23,
    size: 0.29,
  })
  broadTree(k, {
    at: eastTree,
    h: 8.65,
    clear: 3.35,
    r: 4.3,
    girth: 0.145,
    bark: '#645744',
    tints: ['#d0b35d', '#e2ba48', '#e4cc68', '#b99d51'],
    limbs: 16,
    sprays: 54,
    size: 0.55,
    lean: [-1.13, 0.4],
    stems: 2,
  })
}

export default {
  *paint(k) {
    yield* corner(k)
    for (const line of wall)
      for (const [i, b] of line.slice(1).entries()) {
        gardenWall(k, [line[i], b], 0.6, gault)
        yield
      }
    for (const line of screen) {
      hedge(k, line, 1.6, 0.8, leaves)
      yield
    }
    hedge(k, border, 0.9, 0.6, leaves)
    yield
    hedge(k, hall, 1.3, 0.7, leaves)
    yield
    // Paths to the door of the villas and to the main door of the school
    pave(k, [south(477.3, 4.5), south(480.3, 4.5), [480.3, 1002.1], [477.3, 1002.5]], -0.022, flags)
    pave(k, [south(503.6, 4.5), south(507.7, 4.5), [507.7, 989.8], [503.6, 990.3]], -0.022, flags)
  },
} satisfies Place
