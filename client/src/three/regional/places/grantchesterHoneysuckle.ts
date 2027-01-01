import type { Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { paintAvenueTree } from '../avenueTrees'
import { detached, terrace } from '../honeysuckleRow'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { stand } from '../parkerFurniture'
import { paintYard } from '../yardParts'
import { front, gardens, pickets, shade, wickets, yaw } from './plans/grantchesterHoneysuckle'

// The board ends have weathered to uneven grey. Leave actual gaps for
// glimpses through the hedge, including across the lower wicket at No. 38.
function* rails(k: Kit, left: number, right: number, high: number, gate: boolean) {
  const oak = 'weatheredOak:#695443'
  yield* alongParts(k, [front(left), front(right)], 2.11, (w, part, last) => {
    for (const h of [0.22, high - 0.21]) k.box(0, h, -0.014, w, 0.066, 0.054, oak)
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) {
      // The ironwork and fence meet at the same pair of gateposts.
      if (!gate && wickets.some(({ left: a, right: b }) => (x > 0 ? right === a : part === 0 && left === b)))
        continue
      const post = gate && left === wickets[0].left ? 2.12 : high
      k.box(x, post / 2 - 0.05, 0, 0.102, post + 0.187, 0.107, gate ? 'weatheredOak:#4d4639' : oak)
      k.box(x, post + 0.052, 0, 0.112, 0.041, 0.116, 'matte:#8f846c')
    }
    const count = Math.round(w / (gate ? 0.13 : 0.182))
    for (let i = 1; i < count; i++) {
      const h =
        high + (gate ? 0.088 * Math.sin((i * Math.PI) / count) : 0.024 * Math.sin((part * 13 + i) * 2.19))
      const colour = gate
        ? 'weatheredOak:#4f4637'
        : i % 3 === 0
          ? 'weatheredOak:#88775c'
          : 'weatheredOak:#766952'
      const x = w * (i / count - 0.5)
      k.box(x, h / 2, 0.027, 0.083, h - 0.064, 0.034, colour)
      k.cyl(x, h - 0.011, 0.027, 0.003, 0.046, 0.052, colour, 4, 0, Math.PI / 4)
    }
    if (gate) {
      k.rod(-w / 2, 0.22, -0.076, w / 2, high - 0.21, -0.076, 0.033, oak, 4)
      k.box(w / 2 - 0.102, high - 0.16, 0.059, 0.156, 0.03, 0.027, 'metal:#393833')
    }
  })
}

export default {
  homes: { w201277397: terrace, w201277398: terrace, w201277399: terrace, w179316465: detached },
  *paint(k) {
    yield* paintYard(k, gardens)
    for (const { left, right, top } of wickets) yield* rails(k, left, right, top, true)
    for (const [a, b] of pickets) yield* rails(k, a, b, 1.31, false)
    // Low, uneven planting in front of the pickets, visible in the 2022 walk.
    for (const start of [6.54, 8.91, 13.42, 16.19]) {
      stand(k, front(start), yaw, () => {
        for (let i = 0; i < 5; i++) {
          const h = 0.39 + 0.32 * Math.sin(i * 1.76 + start) ** 2
          clump(k, [i * 0.19, 0, 0.16], h, 0.35, i % 3 ? '#81934e' : '#9a8150', { seed: start + i, cards: 8 })
        }
      })
    }
    // A vine arches over the path at No. 38 in the lead photograph.
    stand(k, front(-1.435), yaw, () => {
      k.box(0, 2.11, 0, 1.37, 0.069, 0.074, 'weatheredOak:#584633')
      for (let i = -2; i <= 2; i++) {
        const x = 0.324 * i
        leafyShrub(k, [x, 1.982 - 0.31 * x * x, 0], 0.73, 0.49, foliage(i % 2 ? '#83954f' : '#8a974f'), {
          seed: i + 9,
          cards: 23,
          size: 0.243,
        })
      }
    })
    for (const [u, high] of [
      [-0.34, 1.86],
      [1.53, 1.56],
      [2.22, 1.93],
    ]) {
      stand(k, front(u), yaw, () => {
        leafyShrub(k, [0, high - 0.58, 0.24], 0.76, 0.75, foliage('#8d9d5b'), { seed: high, cards: 31 })
      })
    }
    for (const tree of shade) {
      paintAvenueTree(k, tree)
      yield
    }
  },
} satisfies Place
