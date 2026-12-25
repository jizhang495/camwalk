import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { stripe, yellow } from '../yardParts'
import plan, { at, board } from './plans/suezJunction'

// The barrier at the junction of Suez Road and Hobart Road. Two black boards in white
// frames hang on dark posts over block paving. Seen in July 2023:
//   https://www.geograph.org.uk/photo/7549252
// Sizes are read off that photograph and are estimates to about 10 cm. The Environment
// Agency survey of 11 December 2019 shows the hedge and the bed as low growth on both
// sides of the way. The backs of the boards and the ends of the yellow lines are not seen.
const white = 'matte:#e4e3dc',
  black = 'matte:#292b30',
  post = 'matte:#26282a',
  straw = ['#c9b98a', '#b7ad78', '#d3c59c', '#a9a86c'],
  leaf = '#7c9f55'
// Kerb on the outside of the bend, 2.95 m from the mapped middle of the road.
const kerb: Vec2[] = [
  [2212.4, 1126],
  [2213.1, 1129.2],
  [2215.3, 1133.85],
  [2220.1, 1136.75],
  [2222.2, 1137.55],
]

function* paint(k: Kit) {
  // Blocks between the pavement and the kerb, then earth below the grass. The bed ends
  // before the garden hedge on the corner.
  pave(k, [at(-1.9, -1), at(2, -1), at(2, 2), at(0, 1.6), at(-1.9, 1.6)], 0.012, 'pavers:#bdc1bd')
  const bed = [at(2.05, -0.7), at(2.05, 0.8), at(3, 1.3), at(4.1, 1.8), at(4, 0.6), at(3.5, -0.4)]
  pave(k, bed, 0.016, 'aggregate:#76604d')
  for (const [i, b] of kerb.slice(1).entries())
    for (const inset of [0.2, 0.38])
      stripe(k, [kerb[i], b], [0, length(kerb[i], b)], -inset, { wide: 0.075, finish: yellow })
  yield
  const [near, far] = board,
    wide = far - near,
    yaw = yawOf(at(0), at(1))
  terrain(k, () => {
    for (const side of [-1, 1]) {
      const [u, v] = at(side * (far + 0.08)),
        [x, z] = at((side * (near + far)) / 2)
      k.at(u, 0, v, yaw, () => k.box(0, 0.45, 0, 0.16, 1.1, 0.16, post))
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.52, 0, wide - 0.1, 0.62, 0.03, black)
        for (const y of [0.17, 0.87]) k.box(0, y, 0, wide, 0.1, 0.07, white)
        for (const s of [-1, 1]) k.box((s * (wide - 0.1)) / 2, 0.52, 0, 0.1, 0.6, 0.07, white)
      })
    }
  })
  yield
  // Long grass, bleached in July.
  for (let s = 2.3, n = 0; s < 3.9; s += 0.3)
    for (let r = s < 3.3 ? -0.4 : 0; r < 0.55 + (s - 2) * 0.5; r += 0.32, n++) {
      const [x, z] = at(s + ((n * 7) % 5) * 0.06 - 0.12, r + ((n * 3) % 4) * 0.07 - 0.1),
        tall = 0.6 + ((n * 5) % 7) * 0.06
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, 0, z], tall, 0.95, straw[n % straw.length], { seed: n, cards: 8 })
      )
    }
  yield
  // The hedge has grown round, with broad leaves. Three domes run into each other.
  const [, [a, b], deep, high] = plan.walls.find(([name]) => name === 'hedge')!
  for (const [i, t] of [0.2, 0.52, 0.84].entries()) {
    const [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.03, z], deep + 0.35, high * (i === 1 ? 1.08 : 0.98), foliage(leaf), {
        seed: i * 1.7,
        sides: 8,
        cards: 190,
      })
    )
  }
}
export default { paint } satisfies Place
