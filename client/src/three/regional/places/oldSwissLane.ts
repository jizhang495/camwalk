import type { Vec2 } from '../../../geo'
import { bistro } from '../../blocks/displayJoinery'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { footwayBack, forecourt } from '../footwayBack'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, benches, firstTroughYaw, tables, terrace, totem, treeBox, tubs, yaw } from './plans/oldSwissLane'

// https://www.geograph.org.uk/photo/7946496
// https://www.geograph.org.uk/photo/7768186
const black = 'metal:#292e34'
const copper = 'metal:#bb6b44'
const stone = '#b9b6aa'
const grey = 'pavers:#c0d0d5'
const sides = 'pavers:#c4ab8f'

function stand(k: Kit, [x, z]: Vec2, draw: () => void, rotation = yaw) {
  rigid(k, k.ground(x, z), () => k.at(x, 0.016, z, rotation, draw))
}

function paving(k: Kit) {
  // A pale stretcher course marks both sides of the pedestrian lane.
  // The drive narrows beside the timber screen before meeting the road.
  function run(l: number, r: number, a: number, b: number, material: string) {
    for (let v = a; v < b; v += 4) {
      const end = Math.min(v + 4, b)
      pave(k, [at(l, v), at(r, v), at(r, end), at(l, end)], 0.022, material)
    }
  }
  run(-10.53, -8.43, -63.1, -34.62, sides)
  run(-8.43, -8.29, -63.1, -34.62, stone)
  run(-8.29, -4.56, -63.1, -34.62, grey)
  pave(k, [at(-10.53, -34.62), at(-8.43, -34.62), at(-6.79, -30.44), at(-10.53, -30.44)], 0.022, sides)
  pave(k, [at(-8.43, -34.62), at(-8.29, -34.62), at(-6.65, -30.44), at(-6.79, -30.44)], 0.022, stone)
  pave(k, [at(-8.29, -34.62), at(-4.56, -34.62), at(-4.56, -30.44), at(-6.65, -30.44)], 0.022, grey)
  run(-10.53, -6.79, -30.44, -22.55, sides)
  run(-6.79, -6.65, -30.44, -22.55, stone)
  run(-6.65, -4.56, -30.44, -11.16, grey)
  run(-4.56, -4.43, -63.1, -17.79, stone)
  run(-4.43, -2.54, -63.1, -17.79, sides)
  run(-4.56, 0.08, -17.79, -0.04, grey)
  run(-6.65, -4.56, -11.16, 8.41, grey)
  for (const [l, r] of [
    [-4.56, 0.08],
    [0.08, 4.65],
    [4.65, 9.22],
    [9.22, 13.83],
    [13.83, 18.416],
  ])
    run(l, r, -0.04, 8.41, grey)
  const back = footwayBack('w44367572', 1)
  terrain(k, () => forecourt(back, [at(18.416, 8.39), at(-4.56, 8.39)], (a, b, c) => k.tri(a, b, c, grey)))
}

function marker(k: Kit) {
  k.box(0, 0.052, 2.02, 1.596, 0.164, 6.27, stone)
  k.box(0, 0.122, 2.02, 1.445, 0.039, 6.093, '#47342a')
  k.box(0, 1.461, 0, 1.499, 2.832, 0.201, 'enamel:#ce562d')
  for (const [x, text] of [
    [-0.253, 'Old'],
    [0.253, 'Swiss'],
  ] as const) {
    k.sign(
      x,
      text === 'Old' ? 1.827 : 2.064,
      0.112,
      text === 'Old' ? 1.029 : 1.486,
      0.548,
      text,
      'transparent',
      '#16191a',
      0,
      {
        font: 'Arial,sans-serif',
        weight: 700,
        vertical: 'up',
        border: false,
        height: 0.84,
      }
    )
  }
  for (let i = 0; i < 14; i++) {
    const x = (i % 2 ? -0.31 : 0.31) + 0.072 * Math.sin(i * 2),
      z = 0.577 + 0.672 * Math.floor(i / 2)
    leafyShrub(
      k,
      [x, 0.141, z],
      0.746,
      0.79 + 0.174 * Math.cos(i * 1.46),
      foliage(i % 3 ? '#c0975b' : '#a87839'),
      { seed: i, cards: 22, size: 0.29 }
    )
  }
}

function trough(k: Kit, index: number) {
  k.box(0, 0.409, 0, 2.05, 0.815, 0.65, black)
  k.box(0, 0.818, 0, 1.96, 0.023, 0.565, '#493a2c')
  for (let i = 0; i < 5; i++) {
    const seed = index * 5 + i
    leafyShrub(
      k,
      [(i - 2) * 0.384, 0.815, 0.037 * Math.cos(seed)],
      0.506,
      0.231 + 0.08 * Math.sin(seed * 3.74),
      foliage(seed % 4 ? '#606a34' : '#a0462c'),
      { seed, cards: 14, size: 0.164 }
    )
  }
}

function bench(k: Kit) {
  for (const z of [-0.661, 0.661]) {
    for (const x of [-0.17, 0.17]) k.box(x, 0.197, z, 0.035, 0.394, 0.045, black)
    k.box(0, 0.39, z, 0.451, 0.04, 0.046, black)
  }
  for (let i = 0; i < 6; i++) k.box((i - 2.5) * 0.082, 0.438, 0, 0.069, 0.052, 1.87, 'wood:#c2b497')
}

function sapling(k: Kit, base: number, seed: number) {
  const bark = 'wood:#746044'
  k.rod(0, base, 0, 0.083, base + 1.95, 0, 0.042, bark, 5)
  for (let i = 0; i < 5; i++) {
    const x = 0.54 * Math.sin(i * 2.34),
      z = 0.45 * Math.cos(i * 2.34),
      y = base + 1.355 + i * 0.173
    k.rod(0.045, y - 0.67, 0, x, y, z, 0.021, bark, 4)
    leafyShrub(k, [x, y - 0.129, z], 0.69, 0.711, foliage('#727c48'), {
      seed: seed + i,
      cards: 16,
      size: 0.267,
    })
  }
}

function shelter(k: Kit) {
  // The mapped shed sits flush against the drive. Confine the slats to
  // its north face and leave the route beside it unobstructed.
  k.box(0, 2.18, 0, 3.96, 0.16, 0.16, black)
  for (const x of [-1.916, 0, 1.916]) k.box(x, 1.09, 0, 0.076, 2.18, 0.099, black)
  for (let i = 0; i < 32; i++) {
    const x = (i - 15.5) * 0.119
    k.box(x, 1.098, -0.013, 0.079, 2.02, 0.074, i % 3 ? 'wood:#bc9b79' : 'wood:#947b65')
  }
}

export default {
  *paint(k) {
    paving(k)
    stand(k, totem, () => marker(k))
    yield
    for (const [i, p] of terrace.entries()) stand(k, p, () => trough(k, i), i === 0 ? firstTroughYaw : yaw)
    for (const p of tables) stand(k, p, () => bistro(k, '#434447', '#252932'))
    yield
    stand(k, at(-8.674, -22.61), () => shelter(k))
    for (const p of benches) stand(k, p, () => bench(k))
    for (const [i, p] of tubs.entries())
      stand(k, p, () => {
        k.cyl(0, 0.209, 0, 0.459, 0.334, 0.418, '#525554', 10)
        k.cyl(0, 0.572, 0, 0.306, 0.459, 0.308, '#525554', 10)
        if (i === 0) sapling(k, 0.721, 4)
        else leafyShrub(k, [0, 0.674, 0], 0.715, 0.537, foliage('#495138'), { seed: i, cards: 25 })
      })
    stand(k, treeBox, () => {
      k.box(0, 0.546, 0, 1.3, 1.102, 1.36, copper)
      k.box(0, 1.096, 0, 1.202, 0.029, 1.252, '#47392d')
      sapling(k, 1.106, 9)
    })
  },
} satisfies Place
