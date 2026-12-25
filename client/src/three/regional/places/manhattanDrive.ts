import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { along, gardenWall, hedge, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { stripe, yellow } from '../yardParts'
import {
  axis,
  bench,
  border,
  cabinet,
  low,
  passage,
  path,
  posts,
  rail,
  tall,
  wall,
} from './plans/manhattanDrive'

// Paint and small things of Manhattan Drive. The pictures are named in the plan.
const stone = 'stone:#9c9384',
  grey = 'matte:#a7a195',
  black = 'metal:#1f2123',
  half = 2.95

/** Turquoise slats on two cast ends, with its back to the houses. */
function seat(k: Kit) {
  const slat = 'enamel:#2fa79b'
  rigid(k, k.ground(...bench.at), () =>
    k.at(bench.at[0], 0, bench.at[1], bench.yaw, () => {
      for (const x of [-0.66, 0.66]) {
        for (const z of [-0.2, 0.22]) k.box(x, 0.2, z, 0.05, 0.44, 0.05, black)
        k.box(x, 0.41, 0.01, 0.05, 0.05, 0.48, black)
        k.rod(x, 0.4, -0.2, x, 0.86, -0.36, 0.025, black, 6)
        k.box(x, 0.6, 0.02, 0.05, 0.04, 0.44, black)
        k.box(x, 0.5, 0.22, 0.05, 0.22, 0.04, black)
      }
      for (let i = 0; i < 5; i++) k.box(0, 0.45, -0.17 + i * 0.095, 1.42, 0.03, 0.075, slat)
      for (let i = 0; i < 4; i++)
        k.box(0, 0.54 + i * 0.095, -0.235 - i * 0.033, 1.42, 0.075, 0.025, slat, 0, -0.33)
    })
  )
}

/** Round-topped posts, each with a red and a white reflector, under one rail. */
function railing(k: Kit) {
  along(k, rail, 2.1, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, 0.28, 0, 0.11, 0.76, 0.11, grey)
      for (const s of [-1, 1]) {
        k.box(x, 0.5, s * 0.06, 0.07, 0.1, 0.012, 'enamel:#b5262b')
        k.box(x, 0.36, s * 0.06, 0.07, 0.1, 0.012, 'enamel:#e6e4dc')
      }
    }
    k.box(0, 0.6, 0, size, 0.1, 0.06, grey)
  })
}

function* paint(k: Kit) {
  // From the corner of Midsummer Meadows to Acrefield Drive, and on past the flats.
  for (const [line, from, to] of [
    [axis.slice(0, 3), 6.2, 54.4],
    [axis.slice(2), 6.4, 33.2],
  ] as [typeof axis, number, number][])
    for (const inset of [0.2, 0.36]) stripe(k, line, [from, to], inset - half, { wide: 0.06, finish: yellow })
  yield
  for (const [[a, b], wide, finish] of [
    ...passage.slice(1).map((_, i) => [passage.slice(i, i + 2), 0.96, 'asphalt:#8f8a83']),
    [path, 1.05, 'concrete:#8f8a80'],
  ] as [typeof axis, number, string][]) {
    const d = (2 * Math.hypot(b[0] - a[0], b[1] - a[1])) / wide,
      [nx, nz] = [(b[1] - a[1]) / d, (a[0] - b[0]) / d]
    pave(
      k,
      [
        [a[0] + nx, a[1] + nz],
        [b[0] + nx, b[1] + nz],
        [b[0] - nx, b[1] - nz],
        [a[0] - nx, a[1] - nz],
      ],
      0.012,
      finish
    )
  }
  gardenWall(k, wall, 0.5, stone, 'stone:#aea594', 0.3)
  gardenWall(k, low, 0.45, stone, 'stone:#aea594', 0.3)
  hedge(k, border, 0.7, 0.4, '#6d8a46')
  hedge(k, tall, 2.2, 1.2, '#3f5a34')
  yield
  seat(k)
  railing(k)
  yield
  terrain(k, () => {
    k.at(cabinet[0], 0, cabinet[1], bench.yaw, () => {
      k.box(0, 0.04, 0, 0.8, 0.16, 0.42, 'stone:#a29c90')
      k.box(0, 0.68, 0, 0.76, 1.16, 0.38, 'enamel:#54714f')
      k.box(0, 1.28, 0, 0.82, 0.05, 0.44, 'enamel:#4a6546')
      for (const x of [-0.19, 0.19]) k.box(x, 0.7, 0.196, 0.35, 1.04, 0.014, 'enamel:#5b7955')
      k.box(0.05, 0.74, 0.208, 0.02, 0.1, 0.014, black)
    })
    for (const [x, z] of posts)
      k.at(x, 0, z, 0, () => {
        k.cyl(0, 0.33, 0, 0.07, 0.075, 0.76, 'matte:#dcdad2', 12)
        k.ball(0, 0.71, 0, 0.07, 0.045, 0.07, 'matte:#dcdad2')
      })
  })
  // Clipped domes between the white posts.
  for (const [i, [x, z]] of posts.entries())
    rigid(k, k.ground(x + 0.95, z + 0.1), () =>
      leafyShrub(k, [x + 0.95, -0.03, z + 0.1], 1.25, 0.75, foliage(i % 2 ? '#48663a' : '#557545'), { seed: i })
    )
}
export default { paint } satisfies Place
