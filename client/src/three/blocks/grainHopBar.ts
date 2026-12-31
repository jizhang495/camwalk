import type { Kit } from '../kit'
import { panel } from './botolphMasonry'
import { bistro, counter, lining } from './displayJoinery'

// The tiled bar, opal lights, copper tanks and ochre seats follow Greene
// King and the refit photographs. Their distances from the windows are estimates.
// https://www.greeneking.co.uk/pubs/cambridgeshire/grain-and-hop-store
// https://www.morgansignsanddesign.co.uk/grainandhopstore
const brass = 'metal:#ca9e53',
  copper = 'metal:#bc7546',
  oak = '#ad7b46'
const green = '#28614e',
  iron = '#292827',
  gold = '#c9973c',
  white = '#f9edcd'
const sides = [-1, 1]

function brewTanks(k: Kit) {
  for (const s of sides) for (const z of [-0.356, 0.356]) k.box(s * 0.913, 1.175, z, 0.064, 2.35, 0.064, iron)
  for (const y of [0.756, 1.742]) {
    k.box(0, y - 0.375, 0, 1.87, 0.066, 0.766, iron)
    k.cyl(0, y, 0, 0.341, 0.341, 1.669, copper, 12, 0, 0, Math.PI / 2)
    for (const s of sides) k.cyl(s * 0.552, y, 0, 0.353, 0.353, 0.053, brass, 12, 0, 0, Math.PI / 2)
    k.cyl(0, y, 0.342, 0.105, 0.105, 0.053, brass, 10, Math.PI / 2)
    k.cyl(0, y, 0.371, 0.084, 0.084, 0.019, white, 10, Math.PI / 2)
    k.box(0, y + 0.024, 0.391, 0.012, 0.084, 0.019, iron, 0, 0, -0.42)
  }
}

function pumps(k: Kit) {
  for (const side of sides) k.cyl(side * 0.461, 1.256, 0, 0.036, 0.036, 0.422, brass, 8)
  k.rod(-0.512, 1.462, 0, 0.512, 1.462, 0, 0.046, brass)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.227
    k.cyl(x, 1.375, 0.043, 0.025, 0.025, 0.18, iron, 8)
    k.cyl(x, 1.479, 0.061, 0.088, 0.088, 0.047, brass, 10, Math.PI / 2)
    k.cyl(x, 1.479, 0.089, 0.068, 0.068, 0.017, [gold, '#8e322b', green, white][i], 10, Math.PI / 2)
  }
}

export function grainHopBar(k: Kit, w: number, windows: number[], door: number) {
  k.at(w / 2, 0.1, -0.024, 0, () => lining(k, w - 0.29, 3.17, 7.87, '#846a50', '#634f3f'))
  for (const x of windows) {
    k.at(x, 0.1, -1.279, 0, () => {
      bistro(k, oak, gold)
      k.box(0, 2.757, 0, 0.016, 0.826, 0.016, iron)
      k.cyl(0, 2.347, 0, 0.067, 0.092, 0.13, brass, 8)
      k.ball(0, 2.212, 0, 0.142, 0.142, 0.142, 'light:#ffdda5')
      k.cyl(-0.133, 0.838, 0, 0.046, 0.038, 0.176, '#ba762b', 8)
      k.cyl(-0.133, 0.934, 0, 0.046, 0.046, 0.016, white, 8)
    })
  }
  k.at(door - 2.94, 0.1, -5.173, 0, () => {
    k.box(0, 0.5, 0, 6.61, 1, 0.678, green)
    k.box(0, 1.036, 0, 6.75, 0.072, 0.86, white)
    for (let i = 0; i < 32; i++)
      panel(k, (i - 15.5) * 0.205, 0.53, 0.345, 0.196, 0.932, i % 2 ? '#24604c' : '#2c6956')
    for (const y of [0.32, 0.59, 0.86]) panel(k, 0, y, 0.35, 6.56, 0.009, '#b3ad91')
    k.rod(-3.26, 0.19, 0.46, 3.26, 0.19, 0.46, 0.021, brass)
    for (const x of [-2.19, 0, 2.19]) {
      k.at(x, 0, 0, 0, () => pumps(k))
      k.cyl(x, 0.371, 1.043, 0.065, 0.065, 0.742, iron, 8)
      k.cyl(x, 0.04, 1.043, 0.191, 0.191, 0.08, iron, 10)
      k.cyl(x, 0.764, 1.043, 0.237, 0.237, 0.107, gold, 10)
    }
    k.at(4.242, 0, 0, 0, () => counter(k, 1.731, green, white))
    k.at(4.267, 0, -2.139, 0, () => brewTanks(k))
    k.box(0, 1.531, -2.604, 6.483, 2.197, 0.097, '#49382d')
    k.sign(0, 2.347, -2.505, 3.502, 0.398, 'GRAIN & HOP STORE', '#1f342d', '#ebca84')
    const bottles = ['#2a4b36', '#824336', '#ab772e', '#495853']
    for (let i = 0; i < 2; i++) {
      const y = 0.986 + i * 0.597
      k.box(0, y, -2.351, 6.434, 0.057, 0.379, oak)
      k.box(0, y - 0.034, -2.207, 6.319, 0.017, 0.027, 'light:#ffd293')
      for (let j = 0; j < 21; j++) {
        const x = (j - 10) * 0.302,
          shade = bottles[(j + i) % 4]
        k.cyl(x, y + 0.151, -2.308, 0.073, 0.073, 0.245, shade, 8)
        k.cyl(x, y + 0.334, -2.308, 0.033, 0.033, 0.121, shade, 8)
        panel(k, x, y + 0.156, -2.231, 0.107, 0.092, white)
      }
    }
  })
  for (const x of [2.342, 5.464, w - 5.291, w - 2.319]) {
    k.at(x, 0.1, -5.701, 0, () => {
      for (const s of sides) {
        k.box(s * 1.041, 0.231, 0, 0.539, 0.462, 1.793, green)
        k.box(s * 1.271, 0.751, 0, 0.117, 0.61, 1.793, green)
      }
      k.box(0, 0.374, 0, 0.289, 0.748, 0.572, iron)
      k.box(0, 0.759, 0, 1.014, 0.065, 1.621, oak)
      k.box(0, 2.613, 0, 0.019, 1.114, 0.019, iron)
      k.cyl(0, 2.066, 0, 0.097, 0.35, 0.293, green, 10)
      k.cyl(0, 1.909, 0, 0.312, 0.312, 0.025, 'light:#ffde9b', 10)
    })
  }
}
