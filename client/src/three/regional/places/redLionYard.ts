import { rng } from '../../../art/pixel'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafSprays, leafyShrub } from '../../plants'
import { length } from '../../roadPlan'
import { clippedHedge } from '../clippedHedge'
import { youngTree } from '../girtonGarden'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { pubPoint } from '../redLionPlan'
import { beside } from '../ruralParts'
import { paintYard } from '../yardParts'
import { angle, beds, bollards, cars, verge } from './plans/redLionYard'

// John Sutton, Geograph 7300907, October 2022. Fine clipped tips at the
// top, looser ivy towards the foot and a drift of leaves by the tarmac.
function hedge(k: Kit) {
  clippedHedge(k, verge, 1.22, 0.81, '#52683c', 2.16)
  const random = rng(7300907)
  const ivy = foliage('#4d663a')
  const span = length(verge[0], verge[1]) + length(verge[1], verge[2])
  for (let i = 0; i < 241; i++) {
    const { x, z, yaw } = beside(verge, random(span), 0.377)
    const h = 0.05 + random(0.83)
    const size = 0.127 + random(0.182)
    rigid(k, k.ground(x, z), () =>
      k.at(x, h, z, yaw + random(1.05) - 0.525, () => {
        const lean = random(1.4) - 0.7
        leafCard(
          k,
          (u, v) => [size * (u * 0.32 + lean * v), size * v, v * 0.088],
          ivy.tints[i % ivy.tints.length]
        )
      })
    )
  }
  terrain(k, () => {
    const colours = ['#9a7040', '#b69554', '#796044', '#8c7441']
    for (let i = 0; i < 272; i++) {
      const { x, z } = beside(verge, random(span), 0.38 + random() ** 4 * 1.94)
      const a = random(2 * Math.PI),
        s = 0.026 + random(0.04),
        dx = s * Math.cos(a),
        dz = s * Math.sin(a)
      k.tri(
        [x - dx, -0.012, z - dz],
        [x - dz * 0.64, -0.007, z + dx * 0.64],
        [x + dx, -0.012, z + dz],
        colours[i % colours.length]
      )
    }
  })
}

// EA TL4055 shows a broad crown above the first planter. The main stem
// is in the district survey, behind the bollards. Its low fork frames the
// right edge of the lane. Keep both limbs high over the car park.
function canopy(k: Kit) {
  const bark = 'weatheredOak:#605748'
  const random = rng(7549766)
  const leaves = foliage('#7f9e48')
  rigid(k, k.ground(-1510.8, 2648.4), () =>
    k.at(-1510.8, 0, 2648.4, 0, () => {
      k.rod(0, 2.1, 0, 0.53, 4.83, -2.38, 0.14, bark, 7)
      for (const [x, y, z, r] of [
        [0.82, 6.44, -4.37, 1.91],
        [2.96, 5.66, -3.83, 1.81],
        [1.73, 8.43, -5.08, 2.28],
        [3.14, 7.37, -4.96, 1.6],
      ]) {
        k.rod(0.53, 4.83, -2.38, x, y, z, 0.075, bark, 6)
        k.ball(x, y, z, r * 0.59, r * 0.52, r * 0.67, leaves.core)
        leafSprays(k, [x, y, z], r, leaves, random, 138)
      }
    })
  )
  // Anthony Parkes, Geograph 7549766 and 7651644 (2023). The small
  // spreading tree is rooted in the bed, inside the existing bollards.
  youngTree(k, beds[1], 4.58, 3.76, 'round', 0.63)
  rigid(k, k.ground(-1465.4, 2634.5), () => {
    k.rod(-1465.4, 1.87, 2634.5, -1467.19, 5.97, 2633.6, 0.135, bark, 6)
    k.ball(-1467.19, 5.97, 2633.6, 2.06, 2.85, 2.02, foliage('#405b2f').core)
    leafSprays(k, [-1467.19, 5.97, 2633.6], 3.1, foliage('#486234'), random, 214)
    leafyShrub(k, [-1466.1, 0.03, 2634.42], 2.57, 2.99, foliage('#608037'), { seed: 3, cards: 63 })
  })
}

export default {
  *paint(k) {
    // Close the two triangular patches between the mapped street and
    // the edges of the yard. The narrower brick apron belongs to the pub.
    pave(
      k,
      [...verge, pubPoint(10.5, 1.22), pubPoint(10.5, 3.22), pubPoint(1, 5.77), pubPoint(-6.2, 8.77)],
      -0.021,
      'asphalt:#aeaca8'
    )
    pave(
      k,
      [
        [-1511.7, 2641.29],
        [-1493, 2639.94],
        [-1480, 2640.1],
        [-1479.78, 2648.73],
        [-1508.74, 2648.87],
        [-1511.64, 2645.6],
      ],
      -0.021,
      'asphalt:#a9a59e'
    )
    hedge(k)
    yield
    canopy(k)
    yield
    const iron = 'enamel:#212323'
    for (const [x, z] of bollards)
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 0.45, z, 0.061, 0.079, 0.96, iron, 7)
        for (const h of [0.11, 0.74, 0.85]) k.cyl(x, h, z, 0.084, 0.084, 0.038, iron, 7)
        k.ball(x, 0.926, z, 0.076, 0.068, 0.076, iron)
      })
    for (const [x, z] of beds) {
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, angle, () => {
          k.box(0, 0.088, 0, 2.45, 0.39, 1.08, 'stock:#b7a581')
          k.box(0, 0.31, 0, 2.51, 0.068, 1.12, 'stock:#d0bea4')
          k.box(0, 0.35, 0, 2.21, 0.034, 0.83, '#44392d')
        })
      )
      for (const s of [-0.73, 0, 0.73])
        shrub(k, x + s * Math.cos(angle), z - s * Math.sin(angle), s ? 0.86 : 1.15)
    }
    yield* paintYard(k, { cars })
  },
} satisfies Place
