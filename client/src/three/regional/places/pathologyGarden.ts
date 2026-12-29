import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { boundarySpan } from '../boundarySpan'
import { clippedHedge } from '../clippedHedge'
import { pathologyGate } from '../pathologyGate'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { flanks, lawn, recess } from './plans/pathologyGarden'

// The photograph cuts off the ends. Keep them back from the cross path
// and round off the last few inches inside each planted strip.
function approach(k: Kit, [name, [a, b], depth, height]: typeof recess) {
  const north = name === 'north'
  const tint = north ? '#687d3f' : '#60743b'
  const length = Math.hypot(b[0] - a[0], b[1] - a[1])
  const inset = (d: number): Vec2 => [b[0] + ((a[0] - b[0]) * d) / length, b[1] + ((a[1] - b[1]) * d) / length]
  pave(k, boundarySpan(a, b, depth).points, -0.006, 'aggregate:#64513c')
  clippedHedge(k, [a, inset(0.19)], height, depth, tint, north ? 3.2 : 3.45)
  const [x, z] = inset(0.37 * depth)
  absolute(k, () =>
    leafyShrub(k, [x, k.ground(x, z), z], depth, height * 1.04, foliage(tint), {
      seed: north ? 4 : 7,
      size: 0.14,
      cards: 116,
    })
  )
}

// The taller plants break the top of the hedge below the laboratory windows.
// Individual colours are estimates in the low November sun.
function crowns(
  k: Kit,
  [, [a, b], depth, height]: typeof recess,
  base: number,
  plants: [fraction: number, rise: number, tint: string][]
) {
  absolute(k, () => {
    for (const [t, rise, tint] of plants) {
      const x = a[0] + t * (b[0] - a[0]),
        z = a[1] + t * (b[1] - a[1])
      leafyShrub(k, [x, k.ground(x, z) + base, z], depth, height * rise - base, foliage(tint), {
        seed: t * 37,
        size: 0.18,
        cards: base < 0 ? 156 : 85,
      })
    }
  })
}

export default {
  *paint(k) {
    yield* pathologyGate(k)
    for (const border of flanks) {
      approach(k, border)
      yield
    }
    clippedHedge(k, recess[1], 1.53, recess[2], '#465139', 2.75)
    crowns(k, recess, 1.03, [
      [0.07, 1.11, '#526139'],
      [0.19, 0.96, '#758046'],
      [0.31, 1.09, '#8e5239'],
      [0.42, 0.87, '#a19c55'],
      [0.58, 0.97, '#757b4d'],
      [0.73, 1.04, '#8c9148'],
      [0.86, 0.9, '#6a7745'],
      [0.94, 1.02, '#4b6036'],
    ])
    yield
    // A rounded, much lighter shrub beside the south edge of the tower.
    const [, [a, b], depth] = lawn
    pave(k, boundarySpan(a, b, depth).points, -0.006, 'aggregate:#64513c')
    crowns(k, lawn, -0.03, [
      [0.24, 0.94, '#928e43'],
      [0.49, 1.06, '#aba451'],
      [0.75, 0.93, '#8b9549'],
    ])
    crowns(k, lawn, 0.88, [
      [0.31, 1.01, '#aaa54f'],
      [0.59, 1.04, '#a5a051'],
    ])
  },
} satisfies Place
