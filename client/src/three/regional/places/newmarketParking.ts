import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard, stand, stripe } from '../yardParts'
import { at, bed, cars, yaw } from './plans/newmarketParking'

// Match the grey setts, the two yellow edge lines and the bay aisles
// visible in https://www.geograph.org.uk/photo/7346502. Preserve the
// mapped centre lines and leave the path to the crossing unobstructed.
function bays(k: Kit) {
  pave(
    k,
    [
      at(-0.71, -0.045),
      at(27.54, -0.045),
      at(27.71, 1.818),
      at(33.482, 3.112),
      at(31.582, 7.046),
      at(-0.71, 7.046),
    ],
    -0.036,
    'pavers:#b5aa99'
  )
  pave(
    k,
    [at(-0.71, 7.046), at(31.582, 7.046), at(32.184, 16.213), at(30.398, 36.147), at(-0.71, 36.147)],
    -0.034,
    'setts:#8b8278'
  )
  const line = (x: number, z: number, dx: number, dz: number, wide = 0.083, finish = 'marking:#d9d2bb') =>
    stripe(k, [at(x, z), at(x + dx, z + dz)], [0, Math.hypot(dx, dz)], 0, { wide, finish, y: -0.014 })
  line(0.176, 6.77, 31.311, 0, 0.123)
  for (let i = 0; i < 8; i++) line(5.911, 13.301 + 2.529 * i, 11.683, 0)
  line(11.711, 13.386, 0, 17.598)
  for (const x of [26.399, 26.773]) line(x, 19.571, 0, 11.852, 0.095, 'marking:#ceb348')
  for (const x of [23.63, 26.138]) line(x, 19.873, 0, 5.193, 0.069)
}

function divider(k: Kit) {
  stand(k, bed, yaw, () => {
    k.box(0, 0.007, 0, 2.799, 0.19, 12.157, '#786645')
    for (const s of [-1, 1]) {
      k.box(1.368 * s, 0.021, 0, 0.143, 0.264, 12.195, '#afa493')
      k.box(0, 0.024, 6.017 * s, 2.755, 0.263, 0.155, '#afa493')
    }
    for (let i = 0; i < 12; i++) {
      k.box(0, 0.241, i - 5.5, 2.257, 0.331, 0.997, 'foliage:#506239')
      for (const s of [-1, 1]) {
        const tint = ['#6b824b', '#82684d', '#758343', '#825942', '#568049'][(i + 2 + s) % 5]
        // Let the long bed follow the slope, but anchor each crown at
        // its own foot so clipping need not split the shaded leaf cards.
        const x = s * 0.538,
          z = i - 5.5
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, 0.118, z], 1.517, 0.733 + 0.086 * ((i + s + 3) % 3), foliage(tint), {
            seed: i * 7 + s,
            cards: 46,
          })
        )
      }
    }
  })
}

export default {
  *paint(k) {
    bays(k)
    yield* paintYard(k, { cars })
    divider(k)
  },
} satisfies Place
