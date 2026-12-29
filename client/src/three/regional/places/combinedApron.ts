import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub, leafSprays } from '../../plants'
import type { Place } from '../placePainters'
import { along, cycleStand, pave } from '../placeParts'
import plan, { hedgeLine, side, stands, yaw } from './plans/combinedApron'

// The two straight runs of w304067419. The cap lies on the landward
// side, with just its nosing over the existing water-stained bank.
const bank: Vec2[] = [
  [1485.6, -809.17],
  [1511.9, -815],
  [1534.8, -821],
]

// Fill out the existing western trees under their measured tops. The EA
// first returns reach 19.4 m beside the marina, with a broad shoulder
// over the finger at 18.7 m. Keep the slips below those branches open.
function westCanopy(k: Kit) {
  const [, marina, nearHall, nearRiver] = plan.trees
  const r = rng(164951845)
  function crown([x, z]: (typeof plan.trees)[number], tint: string, heads: number[][]) {
    const y = k.ground(x, z)
    const leaves = foliage(tint)
    for (const [u, v, h, radius] of heads) {
      // Only the larger heads need a shaded interior. Leave a deep
      // fringe of individual branches and gaps between the lobes.
      if (radius >= 3.15 || (h < 8 && radius >= 2.6))
        k.ball(u, y + h, v, radius * 0.61, radius * 0.68, radius * 0.55, leaves.core)
      leafSprays(k, [u, y + h, v], radius, leaves, r)
    }
  }
  crown(marina, '#607449', [
    [1459.6, -823.9, 16.1, 3.4],
    [1461.7, -819.8, 15.3, 3.4],
    [1458.5, -818.4, 11.5, 3.8],
    [1459.4, -822.1, 10.7, 3.8],
    [1463.1, -824.9, 12.5, 3.65],
    [1462.7, -826.6, 10.5, 3],
    [1457.1, -820.3, 8.8, 3.05],
    [1460.2, -819.6, 7.3, 3.2],
    [1461.2, -823.6, 6.8, 3.5],
    [1463.2, -825.5, 6.3, 2.95],
  ])
  crown(nearHall, '#586f37', [
    [1478.6, -822.35, 7.3, 2.65],
    [1478.7, -821.54, 4.7, 2.3],
    [1479.36, -822.51, 3.41, 1.8],
  ])
  crown(nearRiver, '#656b3e', [
    [1481.64, -815, 5.96, 2.34],
    [1481.12, -812.28, 5.22, 2.55],
    [1480.8, -814.1, 3.67, 2.6],
    [1481.51, -811.41, 4.27, 2.53],
    [1482.6, -816.54, 3.05, 1.69],
  ])
}

// The riverward skirt of the willow runs out to a 5.3 m first return
// over the grass. The upper sprays fall onto the lower boughs. Keep
// the near tips clear of both the river and the bicycle stands.
function willow(k: Kit) {
  const [x, z] = plan.trees[0]
  const y = k.ground(x, z)
  const r = rng(7659637)
  const tints = ['#c6bd8b', '#afb28a', '#b8b37a', '#dbce97', '#a69f76']
  // A secondary limb from the foot anchors the sprays independently
  // of the generated main trunk's lean.
  const bark = 'bark:#67533e'
  k.rod(x, y + 0.55, z, x - 1.57, y + 9, z + 1.09, 0.129, bark, 6)
  for (const [u, v, rise, skirt, radius] of [
    [1519.8, -825.93, 8.8, 2.44, 1.91],
    [1522, -823.35, 8.2, 2.32, 2.07],
    [1525.8, -821.74, 7.4, 2.39, 2.12],
    [1521.58, -820.05, 5.2, 2.34, 0.96],
    [1519.1, -828.1, 11.5, 5.52, 2.04],
    [1520.78, -829.75, 13.6, 8.15, 2.8],
    [1521.85, -827.43, 12.6, 6.26, 2.98],
    [1524.52, -825.1, 10.8, 4.54, 3.1],
    [1526.95, -824.96, 10.1, 2.86, 2.97],
    [1522.91, -831.02, 14.94, 8.14, 2.79],
  ]) {
    const fork = Math.min(9, Math.max(3.3, rise - 4.6))
    const t = (fork - 0.55) / 8.45
    const fx = x - 1.57 * t,
      fz = z + 1.09 * t
    k.rod(fx, y + fork, fz, u, y + rise - 0.56, v, 0.064, bark, 6)
    // Follow each spray continuously from its arched shoulder down
    // to its tip. The upper limbs shed shorter strands into the lower
    // ones. Keep the smallest forward branch close to its measured end.
    const sprays = Math.round(18 + radius * 3.4)
    for (let i = 0; i < sprays; i++) {
      const fraction = 0.79 + r(0.21)
      const a = fx + (u - fx) * fraction,
        b = fz + (v - fz) * fraction,
        h = fork + (rise - 0.56 - fork) * fraction
      const turn = i * 2.4 + r(0.77)
      const reach = radius * (0.48 + r(0.52))
      const dx = Math.cos(turn) * reach,
        dz = Math.sin(turn) * reach
      const fall = h - skirt - r(0.71)
      const lift = 0.67 + r(0.56) + fall * 0.16
      const count = Math.ceil((fall + lift + reach * 0.48) / 0.86)
      const tint = tints[i % tints.length]
      for (let j = 0; j < count; j++) {
        const angle = turn + 1.17 + r(0.79),
          width = (0.183 + r(0.102)) * (1 - (0.4 * j) / count)
        leafCard(
          k,
          (across, down) => {
            const t = (j + 1.14 * down) / count
            const bend = Math.min(1, 3.05 * t)
            const bow = bend * (2 - bend)
            return [
              a + bow * dx + across * width * Math.cos(angle),
              y + h + lift * bow - (fall + lift) * t,
              b + bow * dz + across * width * Math.sin(angle),
            ]
          },
          tint,
          [0.82, 1.14]
        )
      }
    }
  }
}

// A row of small clipped shrubs above a woody foot. Follow the two
// existing guard segments, leaving the boat handling space unchanged.
function border(k: Kit) {
  const r = rng(14022163)
  const looks = [foliage('#617731'), foliage('#657d36'), foliage('#526b30')]
  for (let i = 1; i < hedgeLine.length; i++) {
    const [x, z] = hedgeLine[i - 1]
    const [u, v] = hedgeLine[i]
    const count = Math.round(Math.hypot(u - x, v - z) / 0.71)
    for (let j = 0; j < count; j++) {
      const a = x + ((j + 0.5) * (u - x)) / count,
        b = z + ((j + 0.5) * (v - z)) / count
      leafyShrub(k, [a, k.ground(a, b), b], 1.34, 1.44 + r(0.17), looks[j % 3], {
        seed: r(6),
        size: 0.28,
        cards: 45,
      })
    }
  }
}

function* paint(k: Kit) {
  // Meet the single concrete slab in logansBoatyard at the fifth bay.
  pave(k, [side(0, 0), side(4.25, 0), side(4.25, 10.4), side(0, 10.4)], -0.028, 'aggregate:#b8ae98')
  pave(k, [side(0, 0), side(19.6, 0), [1534.8, -821.33], [1515.3, -816.22]], -0.028, 'grass:#aca95e')
  along(k, bank, 2.55, (width, i) => {
    k.box(0, -0.093, -0.143, width - 0.008, 0.166, 0.354, i % 3 ? 'honedStone:#f1ece1' : 'honedStone:#dedbd1')
    k.box(0, -0.195, 0.029, width - 0.008, 0.055, 0.037, 'matte:#555849')
  })
  yield
  for (const [x, z] of stands) {
    terrain(k, () => k.at(x, -0.028, z, yaw + Math.PI / 2, () => cycleStand(k, 0, 0, 'metal:#969d99')))
  }
  yield
  absolute(k, () => border(k))
  yield
  absolute(k, () => {
    const r = rng(14022162)
    for (const [x, z, w, h] of [
      [1480.4, -820.83, 2.77, 4.55],
      [1480.97, -817.65, 2.41, 2.71],
      [1482.15, -815.43, 2.24, 3.36],
      [1482.8, -811.78, 2.32, 2.06],
    ]) {
      leafyShrub(k, [x, k.ground(x, z), z], w, h, foliage('#5d7539'), { seed: r(9), cards: 92, size: 0.36 })
    }
    for (let i = 0; i < 24; i++) {
      const x = 1483.4 + r(1.96),
        z = -811.1 + r(1.33)
      clump(k, [x, k.ground(x, z) - 0.06, z], 0.45 + r(0.5), 0.74, '#a1ac64', { seed: r(6), cards: 6 })
    }
  })
  yield
  absolute(k, () => westCanopy(k))
  yield
  absolute(k, () => willow(k))
}

export default { paint } satisfies Place
