import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { panel } from '../wallPanel'
import { arch, cream, freestone, lead, shadow, sides, worn } from './christsCourts'
import type { BuildingDetail } from './types'

// Small brick summerhouse in the Master's Garden wall. From the Third Court
// path the blind back, swept roof, ivy and stone balls are the visible parts.
const brick = 'stock:#c4a783'
const coping = 'portland:#bda881'
const copper = 'metal:#88ab9f'
const seam = 'metal:#57746b'
const red = 'brick:#ae6244'

type Point = [number, number, number]

function sheet(k: Kit, a: Point, b: Point, c: Point, d: Point) {
  const w = Math.hypot(a[0] - b[0], a[2] - b[2])
  const h = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2])
  k.tri(a, b, c, copper, [
    [0, 0],
    [w, 0],
    [w, h],
  ])
  k.tri(a, c, d, copper, [
    [0, 0],
    [w, h],
    [0, h],
  ])
}

function roof(k: Kit) {
  // A curved apron turns onto both flanks and rises towards the garden.
  const corner = (s: number, i: number): Point => {
    const a = (Math.PI * i) / 12,
      t = 1 - Math.cos(a)
    return [s * (1.435 + 0.614 * t), 3.495 - 1.085 * Math.sin(a), -0.772 - 2.187 * t]
  }
  k.box(0, 3.483, -0.432, 2.894, 0.071, 0.824, copper)
  for (let i = 0; i < 6; i++) {
    const a = corner(-1, i),
      b = corner(1, i),
      c = corner(1, i + 1),
      d = corner(-1, i + 1)
    sheet(k, a, b, c, d)
    for (const s of sides) {
      const u = corner(s, i),
        v = corner(s, i + 1)
      sheet(k, u, [u[0], u[1], 0], [v[0], v[1], 0], v)
    }
    for (let n = -2; n <= 2; n++) {
      const x = n * 0.614
      const rim = (p: Point, side: number): Point => [x + side * 0.014, p[1] + 0.014, p[2] - 0.012]
      k.tri(rim(a, -1), rim(a, 1), rim(d, 1), seam)
      k.tri(rim(a, -1), rim(d, 1), rim(d, -1), seam)
    }
  }
  const ivy = foliage('#64833c')
  for (let i = 0; i < 82; i++) {
    const x = 1.471 * Math.sin(i * 3.73),
      z = -0.806 - 0.145 * Math.cos(i * 1.73)
    leafCard(
      k,
      (a, b) => [x + 0.213 * a + 0.139 * b * Math.sin(i), 3.654 - b * (0.212 + (i % 5) * 0.054), z - 0.126 * b],
      ivy.tints[i % 4]
    )
  }
}

function garden(k: Kit, w: number) {
  k.box(0, 2.959, -0.097, w, 1.233, 0.247, brick)
  k.box(0, 3.599, -0.082, w + 0.103, 0.127, 0.342, coping)
  for (const s of sides) {
    const x = s * 1.617
    k.box(x, 1.827, -0.036, 0.417, 3.678, 0.301, brick)
    k.box(x, 3.667, -0.049, 0.467, 0.096, 0.396, coping)
    k.cyl(x, 3.758, -0.062, 0.09, 0.168, 0.172, freestone, 8)
    k.ball(x, 3.966, -0.062, 0.154, 0.173, 0.154, cream)
    for (let i = 0; i < 3; i++)
      k.box(s * (1.671 + 0.094 * i), 3.443 - i * 0.285, -0.293, 0.286, 0.298, 0.329, brick)
  }
  // Wall w147488066 runs into the front just west of centre. Keep the
  // arched garden light east of the junction, with a small eye to its west.
  k.at(0.602, 0, 0, 0, () => {
    const glass = 'glass:#435755'
    panel(k, 0, 1.011, 0.064, 1.622, 2.034, shadow)
    panel(k, 0, 1.091, 0.083, 1.431, 1.846, glass)
    arch(k, 0, 2.011, 0.102, 0.718, 0.747, 0.149, glass, red)
    for (const s of sides) {
      k.box(s * 0.807, 1.017, 0.048, 0.163, 2.042, 0.161, red)
      k.box(s * 0.805, 2.015, 0.09, 0.239, 0.104, 0.203, cream)
      panel(k, s * 0.358, 1.347, 0.122, 0.039, 2.454, cream)
    }
    k.box(0, 1.425, 0.129, 0.082, 2.598, 0.06, cream)
    for (let i = 1; i <= 5; i++) panel(k, 0, 0.144 + i * 0.371, 0.139, 1.445, i === 5 ? 0.067 : 0.038, cream)
    k.box(0, 0.066, 0.118, 1.671, 0.177, 0.208, worn)
  })
  k.cyl(-1.027, 2.61, 0.061, 0.335, 0.335, 0.092, red, 14, Math.PI / 2)
  k.cyl(-1.027, 2.61, 0.118, 0.223, 0.223, 0.028, shadow, 14, Math.PI / 2)
  roof(k)
}

export default {
  id: 'w147487983',
  name: "Christ's College Third Court summerhouse",
  view: [325.101, -248.457, 321.877, -242.312, 1.872],
  wall: brick,
  eaves: 2.394,
  roofRise: 0,
  roof: lead,
  facade(k, { w, z }) {
    if (w > 3.6 && z > -241) garden(k, w)
    else {
      k.box(0, 2.349, 0.02, w + 0.196, 0.112, 0.221, coping)
      k.box(0, 2.419, 0.018, w + 0.198, 0.054, 0.256, seam)
      k.box(0, 0.216, 0.021, w, 0.483, 0.178, 'stock:#a8856b')
      if (w > 3.6) {
        for (const s of sides) k.box(s * 1.73, 1.288, 0.013, 0.395, 2.114, 0.106, 'stock:#d7b995')
        const ivy = foliage('#567245')
        for (let i = 0; i < 62; i++) {
          const y = 0.204 + (i % 21) * 0.094,
            x = 0.755 + 0.334 * Math.sin(i * 0.34) + 0.433 * Math.sin(i * 1.774)
          leafCard(
            k,
            (a, b) => [x + a * 0.146 + b * 0.195, y + 0.363 * b, 0.092 + 0.041 * Math.sin(i * 2.97) + b * 0.04],
            ivy.tints[i % 4]
          )
        }
      }
    }
    return true
  },
} satisfies BuildingDetail
