import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { exchange } from '../longExchange'
import { blisters, seg, stripe } from '../madingleyRoad'
import { parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, lampColumn, pave, shrub } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import study from '../streets/w169132025'
import { rails } from '../yardParts'
import plan, { cars, gates, poles, posts, roadLamp, white } from './plans/longExchange'

// The Long Road edge of Cambridge Trunks. Mr Ignavy, 10 April 2026.
// https://www.geograph.org.uk/photo/8292181
// https://www.geograph.org.uk/photo/8292179
// https://www.geograph.org.uk/photo/8292180
// The older view shows the railing plinth. The current gates stand open.
// https://www.geograph.org.uk/photo/6531757
const black = 'enamel:#272827',
  rust = 'metal:#734a3a',
  cream = 'castConcrete:#d9d6cf'
const hard = 'asphalt:#a79a90',
  line = 'marking:#c9b266'

// A low continuous verge, free of the edge left by a second pavement.
// Keep the northern path and both drives at the mapped height.
const ribbon: NonNullable<Place['ribbon']> = (k, _way, _index, section) => {
  const { d } = section
  strip(k, section, -4, 4, study.surface, -0.009)
  for (const [a, b] of [
    [0, 51.68],
    [64.47, 105.72],
  ]) {
    strip(k, section, -4.16, -4, 'stone:#b6ab99', 0.008, a / d, b / d)
    strip(k, section, -4, -3.85, 'asphalt:#776d61', -0.005, a / d, b / d)
  }
  for (const [a, b] of [
    [0, 63.49],
    [73.92, d],
  ]) {
    strip(k, section, 4, 4.15, 'stone:#b6ab99', 0.008, a / d, b / d)
    strip(k, section, 4.15, 5.92, 'asphalt:#a39a8d', -0.013, a / d, b / d)
  }
}

function entrance(k: Kit, leaf: Vec2[], i: number) {
  const sign = i % 2 ? -1 : 1
  along(k, leaf, Infinity, (w) => {
    const count = Math.round(w / 0.154)
    for (let j = 0; j <= count; j++) {
      const end = j === 0 || j === count
      k.box((j / count - 0.5) * w, 0.987, 0, end ? 0.069 : 0.024, 1.84, end ? 0.089 : 0.024, black)
    }
    k.box(-w / 2, 0.9, 0, 0.115, 2.04, 0.116, black)
    k.box(0, 1.89, 0, w, 0.054, 0.052, black)
    k.box(0, 0.193, 0, w, 0.241, 0.042, i ? black : rust)
    for (const x of [-0.36 * w, 0.36 * w]) k.cyl(x, 0.059, 0, 0.062, 0.062, 0.047, black, 6, Math.PI / 2)
    k.at(0.128, 1.27, 0, sign > 0 ? 0 : Math.PI, () => {
      k.box(0, 0, 0.028, 0.432, 0.594, 0.028, 'enamel:#e4c435')
      k.sign(0, 0.157, 0.047, 0.405, 0.107, i < 2 ? 'Warning' : 'Keep secure', 'transparent', '#272526', 0, {
        border: false,
      })
      k.sign(0, -0.013, 0.047, 0.369, 0.091, 'CCTV', 'transparent', '#3a3527', 0, { border: false })
      for (const y of [-0.116, -0.153, -0.205]) k.box(0, y, 0.046, 0.309, 0.013, 0.006, '#706342')
    })
  })
  const [x, z] = leaf[0],
    side = i % 2 ? -1 : 1
  const r = Math.hypot(leaf[1][0] - x, leaf[1][1] - z)
  // Worn wheel tracks in the drive in front of each parked leaf.
  const arc: Vec2[] = Array.from({ length: 11 }, (_, j) => {
    const a = j * 0.12
    return [x + side * r * Math.cos(a), z - r * Math.sin(a)]
  })
  terrain(k, () => stripe(k, arc, 0, 0.042, 'metal:#665b4d'))
}

function drives(k: Kit) {
  // The two surfaced drives cross the separate cycleway. Preserve both grass
  // verges at the road and the island behind the eastern opening.
  pave(
    k,
    [
      [136.07, 2586.87],
      [143.26, 2586.41],
      [167.1, 2564.12],
      [198.53, 2567.89],
      [205.68, 2553.31],
      [217.38, 2555.25],
      [219.91, 2615.78],
      [220.75, 2621.96],
      [221.62, 2625.84],
      [210.26, 2624.18],
      [211.54, 2622.96],
      [212.41, 2617.68],
      [213.07, 2605.35],
      [211.42, 2602.77],
      [208.71, 2600.71],
      [171.8, 2594.31],
      [169.32, 2594.27],
      [168.37, 2596.31],
      [167.05, 2614.78],
      [168.68, 2619.35],
      [156.14, 2617.86],
      [157.83, 2614.29],
      [156.82, 2609.62],
      [139.9, 2606.48],
    ],
    -0.004,
    hard
  )
  pave(
    k,
    [
      [165.32, 2563.42],
      [187.49, 2566.9],
      [187.27, 2569.22],
      [164.66, 2566.88],
    ],
    -0.001,
    'pavement:#acaaa1'
  )
  pave(
    k,
    [
      [159.02, 2605.44],
      [162.24, 2605.89],
      [165.91, 2584.66],
      [162.29, 2584.11],
    ],
    -0.001,
    'asphalt:#b4aba1'
  )
  terrain(k, () => {
    for (const [a, b] of [
      seg(157.57, 2611.14, 157.21, 2613.93),
      seg(167.91, 2612.47, 167.54, 2615.25),
      seg(211.89, 2617.48, 211.54, 2620.29),
      seg(220.91, 2618.73, 220.56, 2621.54),
    ])
      blisters(k, a, b, 0.79, 'tactile:#c79962')
    stripe(k, seg(104.2, 2615.5, 221.2, 2629.4), 0, 0.1, 'marking:#d9d7ce', 3.3, 4.64)
    for (const s of [3.596, 3.75]) {
      // The double yellows pass the two dropped kerbs.
      stripe(k, seg(130.13, 2618.58, 221.2, 2629.4), -s, 0.073, line)
      stripe(k, seg(104.2, 2615.5, 127.47, 2618.26), s, 0.068, line)
    }
    // Bay marks between the access lanes.
    for (let i = 0; i < 13; i++) {
      const x = 175.32 + i * 2.74,
        z = 2587.65 + i * 0.335
      stripe(k, seg(x, z, x + 0.76, z - 4.77), 0, 0.076, 'marking:#cfccc1')
    }
    for (let i = 0; i < 6; i++)
      stripe(k, seg(167.16, 2594.37 + i * 0.72, 168.57, 2593.59 + i * 0.72), 0, 0.098, line)
    // Dark frames of the two covers crossing the western access.
    for (const [x, z] of [
      [162.16, 2613.87],
      [164.43, 2614.91],
    ])
      k.at(x, 0, z, -0.125, () => {
        k.box(0, -0.01, 0, 1.06, 0.021, 0.993, 'metal:#686157')
        k.box(0, -0.006, 0, 0.954, 0.017, 0.895, 'asphalt:#a99b87')
      })
  })
}

function signs(k: Kit) {
  for (const [i, p] of posts.entries())
    stand(k, p, i === 2 ? -0.56 : -0.163, () => {
      k.cyl(0, 1.032, 0, 0.033, 0.036, 2.21, 'metal:#898a87', 7)
      if (i === 2) {
        for (const s of [-1, 1])
          k.box(s * 0.146, 1.939, 0, 0.596, 0.054, 0.067, 'metal:#939896', 0, 0, (s * Math.PI) / 3)
        k.box(0, 2.189, 0, 0.64, 0.06, 0.063, 'metal:#939896')
        k.tri([0, 1.683, 0.013], [0.29, 2.189, 0.013], [-0.29, 2.189, 0.013], 'metal:#8b908e')
        return
      }
      const h = i ? 1.137 : 1.97
      k.cyl(0, h, 0.047, 0.257, 0.257, 0.063, 'enamel:#a62822', 18, Math.PI / 2)
      if (!i) k.box(0, h, 0.089, 0.451, 0.094, 0.023, '#f4eee6')
      else {
        k.cyl(0, h, 0.085, 0.201, 0.201, 0.026, '#f1eee5', 18, Math.PI / 2)
        k.sign(0, h, 0.106, 0.21, 0.316, '5', 'transparent', '#222522', 0, { border: false })
        k.box(0, 1.82, 0.043, 0.55, 0.59, 0.05, '#edead8')
        k.sign(0, 1.894, 0.073, 0.497, 0.114, 'Visitors', 'transparent', '#343233', 0, { border: false })
        k.sign(0, 1.742, 0.073, 0.49, 0.103, 'Keep right', 'transparent', '#343233', 0, { border: false })
      }
    })
  for (const [x, z] of white)
    stand(k, [x, z], 0, () => {
      k.cyl(0, 0.206, 0, 0.109, 0.146, 0.525, cream, 8)
      k.cyl(0, 0.047, 0, 0.149, 0.151, 0.037, 'stone:#998b74', 8)
    })
}

const place: Place = {
  homes: { w172275061: exchange },
  ribbon,
  *paint(k) {
    drives(k)
    yield
    for (const [i, leaf] of gates.entries()) entrance(k, leaf, i)
    yield
    for (const [name, points, d, h] of plan.walls) {
      if (name.startsWith('gate-')) continue
      if (name.startsWith('rails-') || name === 'side' || name === 'return')
        rails(k, points, h, 'stock:#a38361', 'stone:#a99880', 0.245, black)
      else thicket(k, points, d, h, { sprays: 3.75, rough: 0.177, size: 0.73 })
      yield
    }
    signs(k)
    for (const [x, z] of poles) lampColumn(k, x, z, 1.46, 5.55)
    lampColumn(k, ...roadLamp, Math.PI - 0.12, 8.68)
    yield
    shrub(k, 205.46, 2599.55, 6.42, '#693f3c')
    shrub(k, 203.83, 2600.01, 4.73, '#592f3a')
    for (const [x, z, r] of [
      [138.6, 2605.21, 3.49],
      [142.3, 2606.27, 2.89],
      [168.91, 2606.57, 2.12],
      [171.24, 2598.67, 1.5],
      [221.42, 2603.1, 3.51],
    ])
      shrub(k, x, z, r, '#55703c')
    yield
    parked(k, cars)
  },
}
export default place
