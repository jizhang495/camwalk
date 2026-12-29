import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump, foliage, leafCard, leafyShrub } from '../plants'
import { broadTree } from './castleEndTrees'
import { onEdge, type Site } from './gwydirParts'
import { dim, flat, panel } from './homeFinish'
import { hedge as clipped } from './placeParts'
import { block, leaves, planted, redBrick, steel } from './stMartinParts'
import { lightBicycle } from './stEdmundsCycles'
import {
  bench,
  bollards,
  chair,
  corner,
  hedge,
  hoops,
  lowHedge,
  pampas,
  pickets,
  planters,
  shrubs,
  tree,
  turn,
} from './stMartinPlan'

// Court between St Martin's Church, its former vicarage and the road. Brown
// blocks, the red walk to the church doors, slabs, bollards, beds and planters
// follow the court view in the case study named in stMartinParts.ts, the picket
// fence the view in snow there. Places are good to about half a metre.
const blocks = 'brindle:#bcbcae',
  red = 'herringbone:#ba9481',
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
      // Two short remnants of white bay marks by the garage, November 2021.
      for (const v of [6.2, 8.64]) {
        lay(rect([-2.2, -1.86], [v - 0.029, v + 0.029]), 'marking:#dedacc', 0.019)
        lay(rect([-2.2, -2.14], [v - 0.2, v - 0.029]), 'marking:#d6d1c5', 0.019)
      }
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

// Fill the upper crown of the existing conifer behind No. 125 (q7227561974).
// The 2019 scan reaches 10.28 m. In 2021 the tips stand about a metre
// higher and the boughs spread across the hall. Keep the mapped trunk.
function evergreen(k: Kit, s: Site) {
  const [x, z] = s.local([2227.5, 1197.4]),
    rand = rng(125),
    shades = ['#354331', '#4c5935', '#414d2f'].map(foliage)
  k.at(x, s.grade(x, z), z, 0, () => {
    k.cyl(0, 7.26, 0, 0.58, 2.05, 4.6, shades[0].core, 9)
    for (let i = 0; i < 72; i++) {
      const t = i / 72,
        angle = i * 2.4 + rand(0.45),
        c = Math.cos(angle),
        d = Math.sin(angle),
        y = 4.88 + 5.36 * t,
        length = (3.45 + rand(0.65)) * (1 - t) ** 0.66,
        rise = 0.44 + rand(0.47),
        { tints, light = 1 } = shades[i % shades.length]
      k.rod(0, y, 0, c * length * 0.85, y + rise * 0.85, d * length * 0.85, 0.035, '#463d32', 5)
      // Pairs of flat sprays fan out and up from the bough.
      for (let j = 0; j < 12; j++) {
        const along = 0.28 + j * 0.058,
          a = angle + (j % 2 ? 1 : -1) * (0.35 + rand(0.58)),
          reach = 0.42 + rand(0.42),
          u = reach * Math.cos(a),
          v = reach * Math.sin(a),
          lift = 0.32 + rand(0.42)
        leafCard(
          k,
          (side, up) => [
            c * length * along + u * up - v * side * 0.46,
            y + rise * along + lift * up + side * 0.08,
            d * length * along + v * up + u * side * 0.46,
          ],
          tints[j % tints.length],
          [0.65 * light, light]
        )
      }
    }
  })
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

  // The boards face Suez Road. Sun and rain have exposed the ends
  // below the red stain. Keep the gap between the two runs open.
  const paint = '#794833'
  for (const [[u, a], [, b]] of pickets) {
    const n = Math.round((b - a) / 1.7),
      step = (b - a) / n
    onEdge(k, [u, a], [u, b], () => {
      for (let i = 0; i <= n; i++)
        k.box(i * step, s.grade(u, a + i * step) + 0.46, -0.025, 0.08, 1.02, 0.075, dim(paint, 0.85))
      for (let i = 0; i < n; i++) {
        const g = s.grade(u, a + (i + 0.5) * step)
        for (const y of [0.22, 0.79])
          k.box((i + 0.5) * step, g + y, 0, step - 0.08, 0.086, 0.04, dim(paint, 0.86))
      }
      const count = Math.round((b - a) / 0.135)
      for (let j = 0; j < count; j++) {
        const x = ((j + 0.5) * (b - a)) / count,
          g = s.grade(u, a + x),
          bottom = g + 0.035 + 0.006 * ((j * 3) % 5),
          worn = bottom + 0.018 + 0.009 * ((j * 5) % 7),
          top = g + 0.955 - 0.004 * (j % 3),
          tint = dim(paint, 0.86 + 0.058 * ((j * 7) % 6))
        k.box(x, (bottom + top) / 2, 0.027, 0.084, top - bottom, 0.016, tint)
        panel(k, x - 0.042, x + 0.042, bottom, worn, 0.038, flat('weatheredOak:#9f876f'), a, 0.52, 0.9)
        panel(k, x - 0.042, x + 0.042, worn, top, 0.038, flat('weatheredOak:' + tint), a, 0.77, 1.19)
      }
    })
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
  planted(k, s, () => clipped(k, lowHedge.line, lowHedge.high, lowHedge.deep, '#7f9158'))
  const bed: [number, number, number, string][] = [
    [2.2, 4.68, 1.32, '#a4a344'],
    [3.45, 4.33, 1.55, '#b3a653'],
    [4.75, 4.05, 1.45, '#97933b'],
    [6, 3.85, 1.35, '#aca94e'],
    [7.2, 3.64, 1.26, '#929343'],
  ]
  bed.forEach(([u, v, w, tint], i) =>
    leafyShrub(k, [u, s.grade(u, v) - 0.02, v], w, 0.43, leaves(tint), { seed: i, size: 0.23, cards: 74 })
  )

  const [u, v] = chair.at,
    oak = '#9a5a35'
  k.at(u, s.grade(u, v), v, chair.turn, () => {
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
  evergreen(k, s)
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
  shrubs.forEach(([u, v, w, h, tint], i) =>
    leafyShrub(k, [u, s.grade(u, v) - 0.03, v], w, h, leaves(tint), { seed: i * 2.1 })
  )
  const y = s.grade(...pampas)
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
