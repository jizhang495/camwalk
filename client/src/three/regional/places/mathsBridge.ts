import { absolute, type Kit } from '../../kit'
import { concrete, edge as silver, rail, steel, zinc } from '../mathsCentreParts'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import {
  at,
  bridge,
  canopy,
  edge,
  ends,
  flights,
  gap,
  level,
  origin,
  soffit,
  toe,
  treadLevel,
  yaw,
} from './plans/mathsBridge'

// The upper link carries on from the paved strip on the roof of A.
// Leave the lower one open at each side. The rails below the white
// render are visible in the glass of the September 2024 link survey.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-a-central-core
function span(k: Kit) {
  const [a, b] = ends,
    middle = -(a + b) / 2,
    length = b - a
  const width = 2 * edge + 0.106
  k.box(middle, (level + soffit) / 2 - 0.002, 0, length, level - soffit - 0.004, width, concrete)
  // Use metre coordinates on the long thin deck. A single scaled
  // box stretches the paving joints along the entire walkway.
  const paving = 'flags:#a39889'
  k.tri([-a, level, edge], [-a, level, -edge], [-b, level, -edge], paving, [
    [a, edge],
    [a, -edge],
    [b, -edge],
  ])
  k.tri([-a, level, edge], [-b, level, -edge], [-b, level, edge], paving, [
    [a, edge],
    [b, -edge],
    [b, edge],
  ])
  k.box(middle, canopy + 0.118, 0, length, 0.236, width, zinc)
  k.box(middle, canopy + 0.235, 0, length, 0.03, width - 0.082, 'flags:#b4afa1')
  for (const side of [-edge, edge]) {
    k.box(middle, level - 0.138, side, length, 0.208, 0.117, steel)
    k.box(middle, canopy + 0.15, side, length, 0.196, 0.117, silver)
    rail(
      k,
      [
        [-0.68, side],
        [-11.02, side],
      ],
      () => canopy + 0.25
    )
    const intervals =
      side < 0
        ? [[0.08, 11.02]]
        : [
            [0.18, gap[0]],
            [gap[1], 11.02],
          ]
    for (const [l, r] of intervals)
      rail(
        k,
        [
          [-l, side],
          [-r, side],
        ],
        () => level
      )
  }
  // Two short transverse members over the stair opening. The props
  // end at the slab so the path below has no hidden obstruction.
  for (const u of gap) {
    k.box(-u, canopy - 0.072, 0, 0.112, 0.146, width, silver)
    for (const side of [-edge, edge])
      k.cyl(-u, (level + canopy) / 2, side, 0.053, 0.053, canopy - level, steel, 8)
  }
}

function stair(k: Kit) {
  const [a, b] = gap,
    w = b - a,
    x = -(a + b) / 2
  for (let i = 1; i < flights.length; i++) {
    const [from, h] = flights[i - 1],
      [to, y] = flights[i]
    const n = h === y ? 1 : 9,
      d = (to - from) / n
    for (let j = 0; j < n; j++) {
      const v = from + (j + 0.5) * d,
        top = treadLevel(v)
      k.box(x, (top + 2.19) / 2, v, w, top - 2.23, d, concrete)
      k.box(x, top - 0.018, v, w + 0.052, 0.036, d - 0.002, 'honedStone:#bcb19a')
      k.box(x, top + 0.002, v + d / 2 - 0.024, w - 0.115, 0.004, 0.038, 'metal:#756756')
    }
  }
  for (const u of gap)
    rail(
      k,
      flights.map(([v]) => [-u, v]),
      (_, v) => treadLevel(v)
    )
}

export default {
  ribbon(k, way) {
    absolute(k, () => k.at(origin[0], 0, origin[1], yaw, () => (way.id === bridge ? span(k) : stair(k))))
    if (way.id !== bridge)
      pave(k, [at(gap[0], toe), at(gap[1], toe), at(6.834, 10.896), at(5.194, 10.896)], -0.032, 'flags:#b3a389')
  },
} satisfies Place
