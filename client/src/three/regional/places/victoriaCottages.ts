import { terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { boundarySpan } from '../boundarySpan'
import { bin } from '../devonshireParts'
import type { HomePlan } from '../homePlan'
import { atHome } from '../lichfieldFronts'
import type { Place } from '../placePainters'
import { bins } from './plans/victoriaCottages'

// Victoria Road looking east, John Sutton, 19 April 2021.
// https://commons.wikimedia.org/wiki/File:-2021-04-19_Victoria_Road,_Cambridge.jpg
// Estimate the low planting, meter box and small window hood against the
// doors. The open strip at the left of 204 is the path to its front door.
const row = 'w136647979'

// The concrete runs to the next threshold across a transverse joint.
// Follow the path plan to the bend, just under the public pavement.
function apron(k: Kit, plan: HomePlan, width: number, finish: string) {
  const path = plan.garden?.paving[0]
  if (!path) return
  const [[a, v], [b, w]] = path
  if (b <= a) return
  const reach = (u: number) => -v + ((u - a) * (v - w)) / (b - a)
  terrain(k, () => {
    k.convexGround(
      [
        [0, 0.006],
        [0, reach(0)],
        [width, reach(width)],
        [width, 0.006],
      ],
      -0.002,
      finish
    )
    k.convexGround(
      [
        [0, 0.01],
        [0, reach(0)],
        [0.02, reach(0)],
        [0.02, 0.01],
      ],
      0.004,
      '#796b56'
    )
  })
}

// atHome is rigid. Sample the slope at each root and keep the shaded
// leaf triangles together above it.
function garden(k: Kit, datum: number) {
  // Behind the blue pickets. Leave the middle open enough to see through.
  for (const [u, out, h] of [
    [2, 0.66, 1.11],
    [2.64, 0.52, 0.88],
    [3.33, 0.62, 0.8],
    [3.94, 0.55, 1.05],
  ])
    leafyShrub(k, [u, k.ground(u, out) - datum - 0.045, out], 0.91, h, foliage(u > 3 ? '#7ea344' : '#98b843'), {
      seed: u * 7,
      cards: 41,
      size: 0.29,
    })
  for (let i = 0; i < 9; i++) {
    const u = 1.83 + i * 0.29
    clump(k, [u, k.ground(u, 0.94) - datum - 0.05, 0.94], 0.57 + 0.14 * Math.sin(i * 2), 0.43, '#a2c34a', {
      seed: i,
      cards: 5,
    })
  }
  for (const [u, out] of [
    [1.53, 0.04],
    [1.53, 1.25],
    [4.41, 1.12],
  ]) {
    const y = k.ground(u, out) - datum
    k.box(u, y + 0.37, out, 0.078, 0.92, 0.078, '#435365')
    k.box(u, y + 0.83, out, 0.092, 0.038, 0.092, '#526576')
  }
}

export default {
  *paint(k) {
    atHome(k, row, (plan) => apron(k, plan, plan.wide, 'castConcrete:#8a785e'), 1)
    // Low green clumps at the foot of 206, against the pale concrete.
    atHome(
      k,
      row,
      (plan) => {
        const { datum } = plan
        apron(k, plan, plan.wide, 'castConcrete:#a48b66')
        // Short projecting drip and a painted sill at 206.
        const x = plan.wide * 0.66
        k.box(x, 2.46, 0.036, 1.5, 0.052, 0.106, 'enamel:#dad8ca')
        k.box(x, 0.646, 0.074, 1.46, 0.034, 0.086, '#9f886c')
        for (let i = 0; i < 6; i++) {
          const u = 1.86 + i * 0.4
          const h = 0.32 + (i % 3) * 0.078
          leafyShrub(k, [u, k.ground(u, 0.28) - datum - 0.035, 0.28], 0.62, h, foliage('#8cae43'), {
            seed: i,
            cards: 22,
            size: 0.19,
            sides: 4,
          })
        }
      },
      2
    )
    yield
    atHome(
      k,
      row,
      (plan) => {
        const { wide, door, datum } = plan
        apron(k, plan, 1.51, 'castConcrete:#998160')
        garden(k, datum)
        // Meter cupboard, conduit and small white fitting beside the door.
        const y = k.ground(door - 0.71, 0.12) - datum
        k.box(door - 0.71, y + 0.32, 0.093, 0.38, 0.63, 0.2, 'enamel:#b4ad9c')
        k.box(door - 0.71, y + 0.32, 0.201, 0.31, 0.56, 0.018, '#e8e3d6')
        k.box(door - 0.68, 1.55, 0.023, 0.018, 1.93, 0.024, '#b8b8af')
        k.box(door - 0.68, 2.55, 0.049, 0.1, 0.16, 0.1, '#dbdad3')
        k.cyl(door - 0.68, 2.54, 0.158, 0.051, 0.067, 0.22, '#e4e2d6', 8, Math.PI / 2)
        // Folded triangular hood above the single blue lower light.
        const x = wide * 0.66,
          hood = 'metal:#a9a8a2'
        k.tri([x - 0.6, 2.43, 0.135], [x + 0.6, 2.43, 0.135], [x, 2.73, 0.02], hood)
        for (const s of [-1, 1])
          k.tri([x + s * 0.6, 2.43, 0.135], [x, 2.73, 0.02], [x + s * 0.6, 2.43, 0.02], hood)
        k.box(x, 2.42, 0.075, 1.22, 0.032, 0.14, '#384555')
      },
      3
    )
    yield
    atHome(
      k,
      row,
      () =>
        terrain(k, () => {
          k.convexGround(
            [
              [1.69, 0.01],
              [1.69, 0.79],
              [3.74, 0.76],
              [3.74, 0.01],
            ],
            -0.008,
            'castConcrete:#958a76'
          )
        }),
      4
    )
    terrain(k, () => {
      for (const [a, b, paint] of bins) {
        const {
          centre: [x, z],
          yaw,
        } = boundarySpan(a, b, 0.64)
        bin(k, x, z, paint, yaw, 0.95)
      }
    })
  },
} satisfies Place
