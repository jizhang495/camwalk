import { opening, panel } from './botolphMasonry'
import { iron, tiled } from './downingCycleSheds'
import { downingRange, type Wall } from './downingLabs'
import type { BuildingDetail } from './types'

// D029, directly south of the vehicle gate. The road side is almost
// blank, with a louvre behind the railings and a deep dark fascia.
const brick = 'brick:#e3ad98'
const roof = 'pantile:#d39c77'
const eaves = 2.713

function louvres(wall: Wall, x: number, w: number) {
  const { k, holes } = wall
  holes.push(opening(x, w, 1.244, 1.961, 0.088))
  panel(k, x, 1.603, -0.088, w, 0.719, '#272528')
  for (let i = 0; i < 7; i++) k.box(x, 1.297 + i * 0.097, -0.026, w, 0.047, 0.121, '#63574e', 0.262)
  k.box(x, 1.204, 0.008, w + 0.103, 0.076, 0.204, 'stone:#a18d77')
}

function service(wall: Wall) {
  const { k, grade, holes, base } = wall
  for (const x of [-2.603, 2.388]) {
    const y = grade(x)
    holes.push(opening(x, 2.164, base, 2.276))
    panel(k, x, (2.276 + base) / 2, -0.16, 2.164, 2.276 - base, '#292629')
    k.box(x, y - 0.037, -0.043, 2.163, 0.184, 0.311, 'stone:#ad977d')
    k.box(x, 2.375, 0.024, 2.532, 0.184, 0.199, 'brick:#d09e84')
    for (const s of [-1, 1]) {
      const u = x + s * 0.515
      panel(k, u, (2.232 + y) / 2, -0.129, 1.004, 2.192 - y, 'metal:#584f49', 0.77, 0.964)
      panel(k, u, 1.694, -0.094, 0.787, 0.516, '#332e2c')
      for (let j = 0; j < 5; j++) panel(k, u, 1.508 + 0.093 * j, -0.069, 0.783, 0.049, 'metal:#716962')
      for (const v of [0.413, 1.987]) k.box(x + s * 0.911, v, -0.048, 0.248, 0.058, 0.064, iron)
      k.box(x + s * 0.084, 1.036, -0.032, 0.046, 0.237, 0.073, 'metal:#a8a293')
    }
  }
}

export default {
  id: 'w28364438',
  name: 'Downing Site west gate outbuilding',
  view: [248.289, 194.825, 251.513, 202.43, 2.1],
  wall: brick,
  roof,
  eaves,
  mass(k, site) {
    const face = downingRange(k, site, 'stone:#baa289', eaves)
    face(0, 3, (w) => louvres(w, 0.691, 1.382), brick)
    face(3, 2, (w) => louvres(w, 0.492, 1.139), brick)
    face(2, 1, service, brick)
    face(
      1,
      0,
      (wall) => {
        const x = -0.348
        k.cyl(x, 1.276, 0.089, 0.059, 0.059, 2.667, iron, 8)
        for (const h of [0.52, 1.983, 2.485]) k.box(x, h, 0.096, 0.162, 0.054, 0.153, 'metal:#484142')
        k.box(x, 2.531, 0.094, 0.195, 0.14, 0.185, iron)
        k.box(0, 0.105, 0.036, wall.w, 0.273, 0.091, 'brick:#ac887d')
      },
      brick
    )
    const [a, b, c, d] = site.points
    tiled(k, [a, d, c, b], eaves, 1.676, roof)
    return true
  },
} satisfies BuildingDetail
