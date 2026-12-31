import { rng } from '../../../art/pixel'
import { later, rigid, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { broadTree } from '../castleEndTrees'
import { clippedHedge } from '../clippedHedge'
import { rails } from '../oldMaltings'
import { along } from '../placeParts'
import type { Place } from '../placePainters'
import { magnolia, privet, rail, topiary } from './plans/kingsCottage'

// The scans of the leaves are green. Use the calibrated sprays for
// magnolia flowers, with the pale petals at the ends of the branches.
function blossom(k: Kit) {
  const r = rng(713)
  const [x, z] = magnolia
  const petals = ['#ffe9ed', '#ffc6d9', '#ffefdf', '#dd93b1'].map(foliage)
  rigid(k, k.ground(x, z), () => {
    for (let i = 0; i < 22; i++) {
      const a = 2.4 * i + r(0.23)
      const reach = (2.4 + r(0.37)) * Math.sqrt(1 - (i / 23) ** 2)
      const u = x - 1.01 + reach * Math.cos(a)
      const v = z + 0.43 + reach * Math.sin(a)
      const h = 2.964 + 0.086 * i + r(0.32)
      k.rod(x - 0.39, 2.31, z + 0.173, u, h, v, 0.015, '#5a4838', 5)
      // Anchor each spray at the tip of a twig so that the flowers
      // over the street still meet their branches in silhouette.
      for (let j = 0; j < 5; j++) {
        const turn = a + j * 1.257 + r(0.352)
        const c = Math.cos(turn),
          s = Math.sin(turn)
        const d = 0.221 + r(0.306),
          rise = r(0.43) - 0.126
        const tip: [number, number, number] = [u + d * c, h + rise, v + d * s]
        k.tri([u - s * 0.012, h, v + c * 0.012], [u + s * 0.012, h, v - c * 0.012], tip, '#654c3e')
        k.tri([u, h - 0.011, v], [u, h + 0.011, v], tip, '#604638')
        const { tints, light = 1 } = petals[(i + j) % petals.length]
        for (const side of [-1, 0, 1]) {
          const angle = turn + side * 1.42,
            dx = Math.cos(angle),
            dz = Math.sin(angle)
          const length = 0.157 + r(0.141)
          leafCard(
            k,
            (b, t) => [
              tip[0] + length * dx * t - dz * 0.087 * b,
              tip[1] + t * (side ? 0.153 : 0.265) + b * 0.035,
              tip[2] + length * dz * t + dx * 0.087 * b,
            ],
            tints[side + 1],
            [0.92 * light, 1.37 * light]
          )
        }
      }
    }
  })
}

// Low stock wall with pale iron railings in front of clipped privet.
// The magnolia flowers over the south end of the pavement in both views.
export default {
  *paint(k) {
    along(k, rail, 1.838, (w) => {
      k.box(0, 0.086, 0, w + 0.009, 0.466, 0.229, 'stock:#b6a989')
      k.box(0, 0.347, 0, w + 0.014, 0.073, 0.251, 'stone:#ada291')
      k.at(-w / 2, 0, 0, 0, () => rails(k, w, 0.382, 0.585, 'enamel:#a5aaa0', 0.118))
    })
    yield
    clippedHedge(k, privet, 1.288, 0.641, '#87984d')
    clippedHedge(k, topiary, 1.206, 0.683, '#75833f')
    yield
    broadTree(k, {
      at: magnolia,
      h: 5.17,
      r: 2.811,
      clear: 2.244,
      girth: 0.13,
      tints: ['#a98079', '#8d7566', '#81795d', '#958b56', '#778557'],
      bark: '#66563f',
      limbs: 14,
      sprays: 19,
      size: 0.499,
      tight: 0.93,
      stems: 3,
      lean: [-1.916, 0.825],
    })
    later(k, () => blossom(k))
  },
} satisfies Place
