import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub, leafSprays } from '../../plants'
import { clump, strapGrass } from '../hauserParts'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { railings } from '../trumpingtonFronts'
import { divider, railHeight } from './plans/brooksideLawn'

// In front of the two-window link the paler shrub has open, forked
// stems. Keep the ironwork visible through it (Geograph 7780757).
function shrubs(k: Kit) {
  const random = rng(7780757)
  const x = 359.3,
    z = 921.53
  rigid(k, k.ground(x, z), () => {
    const leaves = foliage('#8e8950')
    leafyShrub(k, [x, 0.45, z], 1.53, 1.01, leaves, { cards: 62 })
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.4,
        radius = 0.27 + random(0.42)
      const u = Math.cos(angle) * radius,
        v = Math.sin(angle) * radius
      const y = 1.42 - radius * 0.46 + random(0.18)
      k.rod(x, -0.04, z, x + u, y, z + v, 0.016, '#685647', 5)
      k.rod(
        x + u * 0.56,
        y * 0.56,
        z + v * 0.56,
        x + u - v * 0.36,
        y - 0.15,
        z + v + u * 0.36,
        0.009,
        '#86725d',
        4
      )
      leafSprays(k, [x + u, y, z + v], 0.37, leaves, random, 12)
    }
  })

  // Low growth runs along the foot of the rail, with one taller,
  // spreading shrub under the right window and gaps between the groups.
  const greens = ['#7b9047', '#607339', '#8c994c'].map(foliage)
  for (const [i, [u, v, w, h]] of [
    [359.73, 918.31, 1.23, 0.93],
    [359.44, 919.14, 1.31, 0.54],
    [359.52, 920.17, 0.96, 0.35],
    [359.39, 921.63, 0.93, 0.38],
    [359.95, 923.18, 1.23, 0.57],
    [359.62, 923.94, 2.15, 1.63],
    [359.54, 924.63, 1.04, 0.72],
    [360.37, 927.47, 1.11, 0.32],
    [360.49, 928.22, 1.35, 0.58],
    [360.78, 936.35, 1.12, 0.44],
    [361.2, 937.12, 1.3, 0.52],
  ].entries()) {
    rigid(k, k.ground(u, v), () =>
      leafyShrub(k, [u, -0.06, v], w, h, greens[i % 3], { seed: i, cards: Math.round(28 * w * h) })
    )
  }
}

// The large tree in the Brookside plan carries two low limbs over the
// garden. Follow the lean of its trunk and leave gaps between the sprays.
function overhang(k: Kit) {
  const random = rng(9327)
  const leaves = foliage('#576932')
  const limb = (a: P3, b: P3, radius: number) => k.rod(...a, ...b, radius, 'bark:#70634b', 6)
  function fork(a: P3, b: P3, tips: P3[], spread: number) {
    limb(a, b, 0.093)
    leafSprays(k, b, spread, leaves, random, 45)
    for (const tip of tips) {
      limb(b, tip, 0.038)
      leafSprays(k, tip, spread * (0.79 + random(0.34)), leaves, random, 63)
    }
  }
  rigid(k, k.ground(357.3, 937.75), () => {
    fork(
      [357.67, 5.9, 937.88],
      [356.8, 7.55, 934.25],
      [
        [356.2, 7.43, 931.99],
        [355.74, 9.18, 930.21],
        [356.21, 9.78, 929.99],
        [357.9, 7.86, 932.65],
      ],
      1.34
    )
    fork(
      [357.45, 2.4, 937.8],
      [357.4, 3.4, 935.9],
      [
        [358.2, 4.12, 935.2],
        [357.1, 5.3, 934.8],
        [358.52, 3.2, 936.2],
        [358.6, 3.6, 934.61],
      ],
      1.06
    )
  })
}

// The 16 m terrain grid smooths out most of the fall towards the
// brook. Set each tuft on the walking surface, leaving the centre cut.
function margin(k: Kit, x: number, z: number, spread: number, count: number) {
  const random = rng(Math.round(z * 10))
  // Individual blades with a few purple tips. Scatter their feet
  // across the bed so they form a loose sward at walking distance.
  for (let i = 0; i < count; i++) {
    const angle = i * 2.4 + random(0.45),
      radius = Math.sqrt(random())
    const u = x + 1.08 * radius * Math.cos(angle),
      v = z + spread * radius * Math.sin(angle)
    const straw = random() < 0.09
    const plume = !straw && random() < 0.28 ? '#9370a1' : undefined
    clump(
      k,
      [u, v],
      {
        ...strapGrass,
        width: 0.29 + random(0.32),
        height: (straw ? 0.66 : plume ? 0.52 : 0.32) + random(0.26),
        blade: straw ? 0.009 : 0.016,
        count: 4,
        tints: straw ? ['#bbb379', '#a49c69'] : strapGrass.tints,
        plume,
      },
      random
    )
  }
}

export default {
  *paint(k) {
    railings(k, divider, { high: railHeight, foot: -0.02, gap: 0.13 })
    yield
    shrubs(k)
    yield
    overhang(k)
    yield
    margin(k, 349.5, 924.5, 1.95, 96)
    yield
    margin(k, 350.6, 929, 1.42, 78)
  },
} satisfies Place
