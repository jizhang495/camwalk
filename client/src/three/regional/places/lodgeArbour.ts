import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { foliage, leafCard, leafSprays, leafyShrub } from '../../plants'
import { bead } from '../shopProps'
import type { Place } from '../placePainters'
import { arbour } from './plans/lodgeArbour'

type Point = [number, number, number]
const { west, east, front, back } = arbour
const iron = 'metal:#393f37'
const shade = foliage('#425e2b'),
  sun = foliage('#7c963b'),
  ivy = foliage('#536f2a')

// The climbing plants, vaulted iron hoops and short rail are visible below
// the Warehouse in Coulson's photograph of 23 June 2026. The number of ribs,
// the side facing the stables and the planting species are estimates.
// https://coulson.co.uk/wp-content/uploads/2026/07/Ext-35-scaled.jpg
function hoops(k: Kit, y: number) {
  const bay = (back - front) / 4
  const rise = 1.09
  for (let i = 0; i <= 4; i++) {
    const z = front + bay * i
    for (const x of [west, east]) k.rod(x, k.ground(x, z) - 0.13, z, x, y, z, 0.03, iron, 6)
    const at = (j: number): Point => {
      const a = (j * Math.PI) / 8
      return [(west + east) / 2 - ((east - west) / 2) * Math.cos(a), y + rise * Math.sin(a), z]
    }
    for (let j = 0; j < 8; j++) k.rod(...at(j), ...at(j + 1), 0.021, iron, 5)
    if (i === 0)
      for (const j of [0, 2, 4, 6, 8]) {
        const [x, h] = at(j)
        k.rod(x, h, front, x, h, back, 0.017, iron, 5)
      }
  }
  const l = west - 1.174,
    base = k.ground(l, front)
  k.rod(l, base - 0.053, front, l, base + 1.087, front, 0.022, iron, 6)
  for (const h of [0.088, 1.071]) k.rod(l, base + h, front, west, base + h, front, 0.023, iron, 6)
}

function climbers(k: Kit, y: number) {
  const rand = rng(965374921)
  for (const side of [-1, 1]) {
    const x = side < 0 ? west : east
    for (let i = 0; i < 7; i++) {
      const z = front + 0.126 + i * 1.045
      const h = k.ground(x, z)
      const high = y - h + 0.28 + rand(0.73)
      leafyShrub(k, [x, h - 0.08, z], 0.87 + rand(0.29), high, i % 2 ? ivy : shade, {
        size: 0.377,
        cards: 52,
        seed: rand(6.28),
      })
      const spread = 0.529 + rand(0.168)
      leafSprays(k, [x - 0.132 * side, y + 0.322, z], spread, sun, rand, 29)
      if (i === 1 || i === 4)
        for (let j = 0; j < 4; j++)
          bead(
            k,
            x + 0.31 * side,
            h + 1.522 + rand(0.419),
            z - 0.459 + rand(0.17),
            0.036,
            0.044,
            0.037,
            j % 2 ? '#e78571' : '#b72639'
          )
    }
  }
  // Keep some sky between the brighter sprays over the path.
  for (let i = 0; i < 15; i++) {
    const a = rand(Math.PI)
    const x = (east + west) / 2 + Math.cos(a) * 1.32
    const z = front + 0.11 + i * 0.45
    leafSprays(k, [x, y + 1.026 * Math.sin(a), z], 0.446 + rand(0.207), i % 2 ? ivy : sun, rand, 26)
  }
}

// Follow the two straight edges of w148187173. Trailing sprays hang part
// way down the existing masonry. Keep their roots on the garden side.
function bank(k: Kit) {
  const rand = rng(158913943)
  const edge = (z: number) =>
    z < -600.33 ? -95.25 - ((z + 607.57) * 3.33) / 7.24 : -98.58 - ((z + 600.33) * 3.91) / 15.04
  for (let i = 0; i < 17; i++) {
    const z = -605.121 + i * 0.776
    const x = edge(z) + 0.342,
      h = k.ground(x, z)
    const high = 0.764 + 0.183 * Math.sin(0.76 * i) + rand(0.245)
    leafyShrub(k, [x, h - 0.092, z], 1.235, high, i % 3 ? ivy : shade, {
      cards: 46,
      size: 0.348,
      seed: rand(6.28),
    })
    const drop = 0.249 + rand(0.512)
    for (let j = 0; j < 12; j++) {
      const w = z + rand(0.788) - 0.394,
        r = edge(w) - 0.042 - rand(0.063)
      const start = h + 0.287 + rand(0.254)
      const fall = Math.min(0.6 * start, drop + rand(0.555))
      leafCard(
        k,
        (u, v) => [r - v * 0.053, start - v * fall, w + u * 0.169 + v * 0.079],
        ivy.tints[j % 4],
        [1.08, 0.514]
      )
    }
  }
}

export default {
  *paint(k) {
    const spring = k.ground(west, front) + 1.967
    absolute(k, () => hoops(k, spring))
    yield
    absolute(k, () => climbers(k, spring))
    yield
    absolute(k, () => bank(k))
  },
} satisfies Place
