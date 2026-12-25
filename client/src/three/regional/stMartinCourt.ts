import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump, leafyShrub } from '../plants'
import { broadTree } from './castleEndTrees'
import type { Site } from './gwydirParts'
import { dim } from './homeFinish'
import { hedge as clipped } from './placeParts'
import { block, leaves, planted, redBrick, steel } from './stMartinParts'
import { lightBicycle } from './stEdmundsCycles'
import { bench, bollards, corner, hedge, hoops, pickets, planters, tree, turn } from './stMartinPlan'

// Court between St Martin's Church, its former vicarage and the road. Brown
// blocks, the red walk to the church doors, slabs, bollards, beds and planters
// follow the court view in the case study named in stMartinParts.ts, the picket
// fence the view in snow there. Places are good to about half a metre.
const blocks = 'brindle:#d3c0a4',
  red = 'herringbone:#d3886c',
  slabs = 'flags:#a4a7a8'
/** Line between the red walk and the slabs. */
const curve: Vec2[] = [
  [1.2, 6.6],
  [4, 5],
  [9, 3.2],
  [15.6, 2.4],
]

export function courtGround(k: Kit) {
  k.at(corner[0], 0, corner[1], turn, () =>
    terrain(k, () => {
      const lay = (points: Vec2[], tint: string, y = 0.012) => k.convexGround(points, y, tint)
      const rect = (u: Vec2, v: Vec2): Vec2[] => [
        [u[0], v[0]],
        [u[0], v[1]],
        [u[1], v[1]],
        [u[1], v[0]],
      ]
      lay(rect([-9.2, -2.6], [-12.6, -1.95]), blocks)
      lay(rect([-9.2, 1.2], [-1.95, 8.75]), blocks)
      lay(rect([-9.2, -2.7], [8.75, 12.7]), blocks)
      for (let i = 1; i < curve.length; i++) {
        const [a, b] = [curve[i - 1], curve[i]]
        lay([[a[0], -1.2], a, b, [b[0], -1.2]], red)
      }
      lay([...curve, [15.6, 11.3], [1.2, 11.3]].reverse() as Vec2[], slabs)
      // Way through to the garden beside the vicarage.
      lay(rect([15.6, 26], [-0.25, 1.04]), slabs)
    })
  )
}

function hoop(k: Kit, s: Site, [u, v]: Vec2) {
  const g = s.grade(u, v),
    line: [number, number][] = [
      [-0.36, -0.1],
      [-0.36, 0.62],
      [-0.29, 0.74],
      [-0.17, 0.79],
      [0.17, 0.79],
      [0.29, 0.74],
      [0.36, 0.62],
      [0.36, -0.1],
    ]
  for (let i = 1; i < line.length; i++)
    k.rod(u, g + line[i - 1][1], v + line[i - 1][0], u, g + line[i][1], v + line[i][0], 0.025, steel, 7)
}

/** Everything that stands in the court, on the pavement line and beside the ramp. */
export function courtThings(k: Kit, s: Site) {
  bollards.forEach(([u, v], i) => {
    const g = s.grade(u, v),
      tint = i % 2 ? 'aggregate:#cdbd9f' : 'aggregate:#b7a98f'
    k.cyl(u, g + 0.42, v, 0.115, 0.165, 0.94, tint, 10)
    k.cyl(u, g + 0.91, v, 0.085, 0.115, 0.05, tint, 10)
  })
  for (const at of hoops) hoop(k, s, at)

  // Red-brown pickets on two rails. Each bay follows the ground.
  const paint = '#6e2a24'
  for (const [[u, a], [, b]] of pickets) {
    const n = Math.round((b - a) / 1.7),
      step = (b - a) / n
    for (let i = 0; i <= n; i++)
      k.box(u - 0.06, s.grade(u, a + i * step) + 0.46, a + i * step, 0.08, 1.02, 0.09, dim(paint, 0.85))
    for (let i = 0; i < n; i++) {
      const v = a + (i + 0.5) * step,
        g = s.grade(u, v)
      for (const y of [0.3, 0.76]) k.box(u - 0.03, g + y, v, 0.04, 0.09, step, dim(paint, 0.9))
      const count = Math.round(step / 0.13)
      for (let j = 0; j < count; j++)
        k.box(
          u + 0.005,
          g + 0.52,
          a + i * step + ((j + 0.5) * step) / count,
          0.022,
          0.84,
          0.082,
          dim(paint, 1 + 0.07 * ((j * 3) % 4))
        )
    }
  }

  // Planters of brown brick, one with a wide grey shrub, one as a seat below the hedge.
  planters.forEach(({ at: [u, v], size: [w, d], high }, i) => {
    const g = s.grade(u, v)
    block(
      k,
      { u: [u - w / 2, u + w / 2], v: [v - d / 2, v + d / 2], top: g + high },
      g - 0.12,
      redBrick,
      i ? '#3d3934' : '#4b3d30'
    )
    if (!i)
      leafyShrub(k, [u - 0.1, g + high - 0.12, v - 0.1], 2.1, 1.25, leaves('#7f8f78'), { seed: 3, size: 0.42 })
  })
  // Low clipped hedge below the first window of the vicarage.
  planted(k, s, () =>
    clipped(
      k,
      [
        [15.05, 1.6],
        [15.05, 3.45],
      ],
      0.8,
      0.6,
      '#7f9158'
    )
  )
  const bed: [number, number, number, string][] = [
    [4.6, 4.75, 1.25, '#a98a5e'],
    [5.7, 4.25, 1, '#b08c5a'],
    [7, 3.95, 0.95, '#8f9180'],
    [8.3, 3.6, 0.9, '#ab8455'],
    [9.4, 3.5, 0.8, '#8b8d7d'],
  ]
  bed.forEach(([u, v, w, tint], i) =>
    leafyShrub(k, [u, s.grade(u, v) - 0.02, v], w, 0.34, leaves(tint), { seed: i, size: 0.2 })
  )

  // Wooden armchair beside the beds, turned to the west.
  const [u, v] = [11, 4.35],
    oak = '#9a5a35'
  k.at(u, s.grade(u, v), v, -1.9, () => {
    for (const x of [-0.29, 0.29]) {
      k.box(x, 0.3, 0.24, 0.055, 0.62, 0.055, oak)
      k.box(x, 0.48, -0.24, 0.055, 0.98, 0.055, oak)
      k.box(x, 0.62, 0.02, 0.075, 0.03, 0.6, dim(oak, 1.1))
    }
    for (let i = 0; i < 5; i++) k.box(0, 0.4, 0.22 - i * 0.11, 0.56, 0.025, 0.09, dim(oak, 1 + 0.05 * (i % 2)))
    for (let i = 0; i < 6; i++) k.box(-0.22 + i * 0.088, 0.68, -0.24, 0.05, 0.44, 0.02, oak)
    k.box(0, 0.93, -0.24, 0.58, 0.09, 0.035, dim(oak, 1.1))
  })

  // Bicycles at the hoops beside the garage.
  hoops
    .slice(2)
    .forEach(([u, v], i) =>
      k.at(u + 0.17, s.grade(u, v), v, Math.PI / 2 + i * Math.PI, () => lightBicycle(k, 3 + i * 5))
    )
}

/** Planting beside the ramp and before the terrace, from the garden view of the case study. */
export function gardenThings(k: Kit, s: Site) {
  // Clipped beech, which keeps its copper leaves through the winter.
  planted(k, s, () => clipped(k, hedge, 1.8, 1, '#cc7c45'))
  const loose = leaves('#c67d46')
  for (let i = 0; i < 12; i++) {
    const u = hedge[0][0] + 0.6 + i * 1.16,
      v = hedge[0][1] + (i % 2 ? 0.14 : -0.1)
    leafyShrub(k, [u, s.grade(u, v) + 0.1, v], 1.16, 1.68, loose, { seed: i * 1.3, size: 0.42, cards: 26 })
  }
  // The broad tree which stands in the hedge.
  planted(k, s, () =>
    broadTree(k, {
      at: tree,
      h: 9.2,
      r: 4.2,
      clear: 2.1,
      girth: 0.27,
      tints: ['#8ea35f', '#7a9252', '#9bb06c', '#83995a'],
      bark: '#8b8370',
      stems: 2,
      limbs: 20,
      sprays: 90,
      size: 0.55,
    })
  )
  const beds: [number, number, number, number, string][] = [
    [57.4, -8.9, 1.5, 1.05, '#5d6a3c'],
    [57.5, -10.3, 1.5, 1.25, '#a8483c'],
    [57.9, -11.6, 1.6, 1.6, '#8d8a5a'],
    [58.9, -12.3, 1.3, 1.3, '#44552f'],
    [60.1, -12.7, 1.1, 0.95, '#d3b23a'],
  ]
  beds.forEach(([u, v, w, h, tint], i) =>
    leafyShrub(k, [u, s.grade(u, v) - 0.03, v], w, h, leaves(tint), { seed: i * 2.1 })
  )
  // Pampas grass near the foot of the ramp.
  const pampas: [number, number] = [62, -12.7],
    y = s.grade(...pampas)
  clump(k, [pampas[0], y, pampas[1]], 1.35, 1.7, '#a9a06c', { cards: 26, light: 1.2 })
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4,
      r = 0.12 + 0.05 * i,
      [u, v] = [pampas[0] + r * Math.cos(a), pampas[1] + r * Math.sin(a)],
      [x, z, h] = [u + r * 0.9 * Math.cos(a), v + r * 0.9 * Math.sin(a), 1.75 + (i % 3) * 0.16]
    k.rod(
      pampas[0] + (u - pampas[0]) * 0.3,
      y,
      pampas[1] + (v - pampas[1]) * 0.3,
      x,
      y + h,
      z,
      0.008,
      '#b3a473',
      3
    )
    k.cyl(x, y + h + 0.12, z, 0.02, 0.06, 0.46, 'foliage:#dccba0', 5, r * Math.sin(a), 0, -r * Math.cos(a))
  }
  // Picnic table with a bench on each side.
  const [u, v] = bench,
    oak = '#a3793f'
  k.at(u, s.grade(u, v), v, 0, () => {
    for (let i = 0; i < 5; i++) k.box(-0.3 + i * 0.15, 0.73, 0, 0.135, 0.04, 1.8, dim(oak, 1 + 0.05 * (i % 2)))
    for (const t of [-1, 1]) {
      k.box(t * 0.72, 0.43, 0, 0.24, 0.04, 1.8, oak)
      k.box(0, 0.4, t * 0.62, 1.6, 0.09, 0.04, dim(oak, 0.8))
      k.box(0, 0.67, t * 0.62, 0.74, 0.09, 0.04, dim(oak, 0.8))
      for (const e of [-1, 1]) k.rod(e * 0.62, 0, t * 0.66, e * 0.24, 0.7, t * 0.66, 0.045, dim(oak, 0.8), 4)
    }
  })
}
