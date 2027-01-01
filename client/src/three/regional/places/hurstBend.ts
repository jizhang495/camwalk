import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { at, cabinets, start, end, line, yaw } from './plans/hurstBend'

// Each concrete slat has one bevel under its lower edge. Keep the joints
// at the posts so the fence can follow the slope in short steps.
function fence(k: Kit) {
  const count = 19,
    span = (end - start) / count
  const tints = ['#807d75', '#77776f', '#77736c', '#817d74', '#76756c']
  for (let i = 0; i < count; i++) {
    const [x, z] = at(start + span * (i + 0.5), line)
    k.at(x, terrainHeight(x, z), z, yaw, () => {
      for (let j = 0; j < 6; j++) {
        const high = (j + 1) * 0.272,
          tint = tints[(i * 3 + j * 4) % tints.length]
        k.box(
          0,
          high - (j === 0 ? 0.218 : 0.136),
          0,
          span - 0.094,
          j === 0 ? 0.433 : 0.269,
          0.084,
          'castConcrete:' + tint
        )
        k.box(0, high - 0.022, -0.044, span - 0.088, 0.037, 0.026, 'castConcrete:#69645c')
      }
      for (const side of i === count - 1 ? [-1, 1] : [-1])
        k.box((side * span) / 2, 0.779, 0, 0.111, 1.87, 0.15, 'castConcrete:#8b8983')
    })
  }
}

function boxes(k: Kit) {
  for (const {
    centre: [x, z],
    wide,
    high,
    deep,
    colour,
  } of cabinets) {
    k.at(x, terrainHeight(x, z), z, yaw, () => {
      const paint = 'enamel:' + colour,
        dark = 'matte:#2e302e'
      k.box(0, 0.047, 0, wide + 0.036, 0.171, deep + 0.038, 'castConcrete:#615f4f')
      k.box(0, high / 2 + 0.085, 0, wide, high - 0.1, deep, paint)
      k.box(0, high + 0.07, 0, wide + 0.055, 0.066, deep + 0.049, paint, 0.04)
      const front = -deep / 2
      k.box(0, high / 2 + 0.11, front, 0.023, high - 0.19, 0.018, dark)
      for (let j = 0; j < 4; j++)
        k.box(-wide * 0.286, 0.284 + 0.047 * j, front - 0.007, wide * 0.286, 0.018, 0.012, dark)
      k.box(0.058, high * 0.687, front - 0.016, 0.032, 0.082, 0.037, 'metal:#9b968f')
    })
  }
}

export default {
  *paint(k) {
    fence(k)
    yield
    boxes(k)
    const tints = ['#49663b', '#698240', '#516733', '#7b853d'].map((tint) => foliage(tint))
    for (let i = 0; i < 46; i++) {
      const s = 15.897 + i * 0.768
      if ((s > 16.072 && s < 17.022) || (s > 19.348 && s < 21.191)) continue
      const [x, z] = at(s, 5.87 + 0.178 * Math.sin(i * 1.84))
      const h = 0.364 + 0.125 * Math.cos(1.77 * i)
      leafyShrub(k, [x, terrainHeight(x, z) - 0.035, z], 1.029, h, tints[i % 4], {
        seed: i * 3.3,
        cards: 26,
        sides: 5,
        size: 0.146,
      })
      if (i % 10 === 9) yield
    }
  },
} satisfies Place
