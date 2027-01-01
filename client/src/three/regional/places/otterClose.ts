import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { garageDoor } from '../placeParts'
import type { Place } from '../placePainters'
import {
  detached,
  dormer,
  iron,
  light,
  pale,
  panels,
  rail,
  red,
  screen,
  silver,
  volume,
} from '../avalonMeadows'
import { paintYard } from '../yardParts'
import { houses, yards } from './plans/otterClose'

function semi(k: Kit, home: typeof houses.w453548760) {
  const {
    roofs: [wall, link],
    doors: [door],
  } = home
  const wallTint = home === houses.w453548760 ? red : 'brick:#b86e56:#ab8067:0.716'
  volume(k, link, wallTint, () => {
    garageDoor(k, 0, 0, 3.296, 'wood:#845238', 'wood:#543324')
    light(k, -0.27, 3.037, 1.163, 1.377)
  })
  volume(k, wall, wallTint, () => {
    light(k, -1.418, 0.608, 1.476, 1.573)
    light(k, -1.418, 3.032, 1.447, 1.506)
    light(k, 0.761, 3.183, 0.515, 1.399)
    k.box(wall.width / 2 - 0.313, wall.ridge + 0.151, -wall.depth / 2, 0.704, 2.467, 0.886, silver)
    k.box(wall.width / 2 - 0.313, wall.ridge + 1.42, -wall.depth / 2, 0.799, 0.078, 0.912, iron)
    panels(k, wall, 0, 4)
    k.at(0, 0, -wall.depth, Math.PI, () => {
      for (const x of [-1.407, 1.299]) {
        light(k, x, 0.146, 1.357, 2.009)
        light(k, x, 2.893, 1.344, 1.683)
      }
    })
  })
  screen(k, door)
}

function terrace(k: Kit) {
  const { roofs, doors } = houses.w453551420
  for (const [i, body] of roofs.entries()) {
    volume(k, body, pale, () => {
      for (const sign of [-1, 1]) {
        const x = (sign * body.width) / 4
        light(k, x + 0.664, 3.244, 1.319, 1.566)
        light(k, x - 1.446, 3.278, 0.531, 1.502)
        light(k, x + 0.786, 0.849, 1.289, 1.301)
        if (!i && sign < 0) light(k, x - 1.467, 0.753, 0.605, 1.453)
        dormer(k, body, x + 0.692, 1.924)
        panels(k, body, x, 2, 2)
        k.box(x - 2.129, 2.876, 0.071, 0.06, 6.128, 0.068, iron)
      }
      k.at(0, 0, -body.depth, Math.PI, () => {
        for (const sign of [-1, 1]) {
          const x = (sign * body.width) / 4
          light(k, x, 0.192, 1.704, 1.9)
          light(k, x, 2.988, 1.591, 1.762)
          rail(k, x, 2.99, 1.649)
        }
      })
      const side = i ? 1 : -1
      k.at((side * body.width) / 2, 0, -body.depth / 2, (side * Math.PI) / 2, () => {
        light(k, -side * 1.79, 3.449, 0.638, 1.239)
        light(k, 0.206, 6.295, 0.548, 1.072)
      })
    })
  }
  for (const door of doors) screen(k, door)
}

// The bays visible from Charger Road have timber posts and overhanging
// rafters around much finer metal guards.
const timber = 'wood:#aa9278'
function balcony(k: Kit, x: number) {
  for (const s of [-1, 1]) k.box(x + s * 1.416, 4.124, 1.306, 0.117, 9.502, 0.119, timber)
  for (const level of [3.016, 6.038]) {
    k.box(x, level - 0.109, 0.695, 2.967, 0.218, 1.35, 'wood:#826c57')
    k.box(x, level + 1.029, 1.294, 2.919, 0.074, 0.084, silver)
    for (let j = -10; j <= 10; j++) panel(k, x + j * 0.131, level + 0.496, 1.306, 0.022, 1.014, silver)
    for (const s of [-1, 1]) {
      k.box(x + s * 1.421, level + 1.031, 0.683, 0.067, 0.066, 1.253, silver)
      k.at(x + s * 1.421, level, 0.683, (s * Math.PI) / 2, () => {
        for (let i = -4; i <= 4; i++) panel(k, i * 0.129, 0.501, 0, 0.025, 1.007, silver)
      })
    }
  }
  k.box(x, 8.733, 1.302, 2.981, 0.122, 0.124, timber)
  for (let i = -3; i <= 3; i++) k.box(x + i * 0.422, 8.806, 0.74, 0.063, 0.064, 1.418, timber)
}

function greenway(k: Kit) {
  const { roofs } = houses.w453551424
  for (const [i, body] of roofs.entries()) {
    const x = body.width / 2 - 1.514
    volume(
      k,
      body,
      pale,
      () => {
        for (const side of [-1, 1]) {
          balcony(k, x * side)
          for (const u of [x * side, x * 0.544 * side, x * 0.188 * side]) {
            for (const y of [0.149, 3.155, 6.191]) light(k, u, y, 1.51, 2.143)
          }
        }
        k.box(0, 2.657, 0.53, 2 * x - 2.89, 0.159, 1.103, timber)
        for (const u of [-x * 0.618, 0, x * 0.618]) k.box(u, 0.981, 0.977, 0.107, 3.26, 0.106, timber)
        k.box(0, 4.38, 0.091, 0.083, 9.329, 0.094, iron)
        if (i) {
          for (let j = -2; j <= 2; j++) panels(k, body, j * 3.406, 3, 2, 1)
          k.at(body.width / 2, 0, -body.depth / 2, Math.PI / 2, () => {
            for (const u of [-1.958, 1.958]) for (const y of [0.149, 3.155, 6.191]) light(k, u, y, 1.554, 2.125)
          })
        }
        // The secure side faces the parking court.
        k.at(0, 0, -body.depth, Math.PI, () => {
          for (const u of i ? [-8.099, -4.627, -0.896, 2.843, 6.875] : [-0.325, 3.698, 7.461]) {
            for (const bottom of [3.071, 6.124]) {
              panel(k, u, bottom + 1.081, 0.027, 1.257, 2.029, 'glass:#606765')
              panel(k, u, bottom + 1.081, 0.033, 0.048, 2.029, silver)
            }
            const entrance = i && u === -0.896
            panel(k, u, 1.153, 0.031, 1.325, 2.207, entrance ? 'wood:#795638' : 'glass:#506261')
            panel(k, u, 1.153, 0.039, 0.058, 2.207, silver)
          }
        })
      },
      'slate:#626464',
      i ? roofs[0].depth / 2 : 0
    )
  }
}

export default {
  homes: {
    w453551419: (k) => detached(k, houses.w453551419, red, -1),
    w453548760: (k) => semi(k, houses.w453548760),
    w453548761: (k) => semi(k, houses.w453548761),
    w453551420: terrace,
    w453551424: greenway,
  },
  *paint(k) {
    yield* paintYard(k, yards)
  },
} satisfies Place
