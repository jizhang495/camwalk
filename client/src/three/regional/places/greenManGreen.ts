import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { greenManHouse } from '../greenManHouse'
import { along, boardFence, gravelUV, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { table } from '../prospectParts'
import { wheeledBin } from '../yardParts'
import {
  barrel,
  bin,
  boundary,
  front,
  garden,
  markers,
  menu,
  pot,
  tables,
  tree,
  yaw,
} from './plans/greenManGreen'

// John Sutton, 3 August 2026. The circular seat appears after Mr Ignavy's Boxing Day
// view of 26 December 2025. The latter shows the granite kerb, marker posts and grass.
// https://www.geograph.org.uk/photo/8376621
// https://www.geograph.org.uk/photo/8219397
// Keep the estimated island within the three mapped kerbs. The earlier EA composite
// reads 7.6 m at the crown. Its full summer sprays stand higher against the two gables.
const island: Vec2[] = [
  [-1548.66, 2668.32],
  [-1548.72, 2667.97],
  [-1547.15, 2667.14],
  [-1544.66, 2666.38],
  [-1544.2, 2666.45],
  [-1542.28, 2667.1],
  [-1542.1, 2667.34],
  [-1543.6, 2674.05],
  [-1544.03, 2674.64],
  [-1544.26, 2674.33],
  [-1548.31, 2668.96],
]
const timber = '#9a7752',
  light = '#c6a675',
  dark = '#353732',
  paint = '#ebe8dd'
function seat(k: Kit) {
  // Slatted back around the trunk and three concentric tiers of short seat boards.
  for (let i = 0; i < 12; i++)
    k.at(0, 0, 0, (Math.PI * i) / 6, () => {
      for (const r of [0.62, 0.79, 0.96]) k.box(0, 0.476, r, 0.526 * r, 0.048, 0.156, i % 3 ? light : '#b99669')
      for (const x of [-0.092, 0.043]) k.box(x, 0.714, 0.538, 0.107, 0.465, 0.037, light, -0.16)
      k.box(0, 0.956, 0.496, 0.263, 0.046, 0.063, timber)
      k.box(0, 0.419, 0.79, 0.054, 0.088, 0.55, timber)
      if (i % 2 === 0) for (const z of [0.579, 0.95]) k.box(0, 0.213, z, 0.066, 0.444, 0.082, timber)
    })
}

export default {
  homes: { w200837805: greenManHouse },
  *paint(k) {
    const stand = ([x, z]: Vec2, draw: () => void) => rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
    pave(k, island, 0.018, 'grass:#dabc71')
    along(k, [...island, island[0]], 0.231, (span, i) =>
      k.box(0, 0.031, 0, span - 0.006, 0.124, 0.157, i % 3 ? 'stone:#c7b9a2' : 'stone:#b3a183')
    )
    stand(tree, () => seat(k))
    for (const at of markers)
      stand(at, () => {
        k.box(0, 0.407, 0, 0.123, 0.914, 0.123, 'weatheredOak:#8f8171')
        for (const h of [0.68, 0.752]) k.box(0, h, 0, 0.13, 0.045, 0.13, 'enamel:#aa3228')
      })
    yield
    pave(
      k,
      [
        front(4.54, -0.13),
        front(8.85, 1.31),
        front(16.88, 1.14),
        front(16.88, -0.7),
        front(10.7, -0.64),
        front(10.7, -2.43),
        front(4.54, -2.43),
      ],
      0.011,
      'flags:#c5b49a'
    )
    hedge(k, boundary, 1.36, 0.72, '#7e9139')
    shrub(k, -1542.84, 2657.55, 2.46, '#658331')
    stand(barrel, () => {
      for (const s of [-1, 1]) {
        const radius = 0.33 - s * 0.021
        k.cyl(0, 0.462 + s * 0.233, 0, radius, 0.66 - radius, 0.468, '#976a43', 12)
        for (const h of [0.169, 0.384])
          k.cyl(0, 0.462 + s * h, 0, 0.36 - h * 0.084, 0.36 - h * 0.084, 0.047, 'metal:#646156', 12)
      }
      k.cyl(0, 0.94, 0, 0.374, 0.374, 0.044, light, 12)
    })
    for (const { at, angle } of tables)
      stand(at, () =>
        k.at(0, 0, 0, angle, () => {
          table(k, '#b2b6a2')
          for (const s of [-1, 1])
            for (const t of [-1, 1])
              k.rod(0.67 * s, 0.72, t * 0.33, 0.67 * s, 0, -t * 0.36, 0.063, '#a1a697', 4)
        })
      )
    stand(menu, () => {
      for (const s of [-1, 1]) {
        k.box(0, 0.56, 0.12 * s, 0.765, 1.115, 0.046, timber, -0.218 * s)
        k.box(0, 0.56, 0.147 * s, 0.684, 1.01, 0.014, dark, -0.218 * s)
      }
      k.sign(0, 0.889, 0.119, 0.603, 0.133, 'THE GREEN MAN', 'transparent', paint, 0, { border: false })
    })
    stand(pot, () => {
      k.box(0, 0.48, 0.36, 1.507, 0.116, 0.45, '#c8cbbd')
      for (const x of [-0.59, 0.59]) k.box(x, 0.218, 0.36, 0.081, 0.443, 0.38, '#bbc0af')
      k.cyl(0, 0.23, -0.173, 0.347, 0.243, 0.49, '#514637', 9)
      k.cyl(0, 1.36, -0.173, 0.054, 0.082, 1.82, '#807054', 7)
      const leaves = foliage('#a5b280')
      leafyShrub(k, [0, 1.52, -0.17], 2.42, 2.98, leaves, { cards: 192, seed: 19 })
      leafyShrub(k, [-0.38, 1.23, -0.17], 1.84, 1.72, leaves, { cards: 115, seed: 21 })
    })
    wheeledBin(k, bin[0], bin[1], yaw, '#b82f2d')
    // The lane at No. 61 runs up to the sill. Leave the mapped customer drive clear.
    boardFence(k, garden, 1.83, '#5d4636')
    shrub(k, -1535.31, 2686.7, 2.8, '#5a7132')
    pave(
      k,
      [
        [-1537, 2677.1],
        [-1539.22, 2676.82],
        [-1539.68, 2684.64],
        [-1536.9, 2684.7],
      ],
      0.011,
      'aggregate:#938f88',
      gravelUV
    )
  },
} satisfies Place
