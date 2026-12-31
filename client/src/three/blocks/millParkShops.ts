import type { Kit } from '../kit'
import { face } from '../regional/stationSquareFacades'
import { bistro, counter, lining, shelves } from './displayJoinery'

// 50/60 Station Road, facing Mill Park. Estimate the restaurant and
// juice bar in the southern and northern pairs of existing windows.
// The central two lights belong to neither unit.
// https://cb1community.org.uk/eat-drink-shop/
// https://www.tawakitchen.co.uk/
// https://cambridgefoodies.me.uk/2023/04/10/tawa-cambridge/
const iron = 'metal:#2d3033',
  copper = 'metal:#ca8348',
  oak = '#bd8d60',
  milk = '#f4edde'

function globes(k: Kit, x: number, z: number) {
  for (const n of [-1, 0, 1]) {
    const u = x + n * 0.48,
      d = n === 0 ? 1.38 : 1.145
    k.cyl(u, 3.52 - d / 2, z, 0.012, 0.012, d, copper, 5)
    k.cyl(u, 3.52 - d, z, 0.058, 0.065, 0.073, copper, 8)
    k.ball(u, 3.354 - d, z, 0.153, 0.153, 0.153, 'light:#ffe7b8')
  }
}

function tawa(k: Kit) {
  // Peacock wall, a fan of tipped feathers above the grey banquette.
  k.box(-3.17, 1.676, -6.99, 5.231, 3.34, 0.081, '#745041')
  for (let i = -7; i <= 7; i++) {
    const angle = i * 0.163
    const dx = Math.sin(angle),
      dy = Math.cos(angle)
    k.rod(
      -3.17,
      0.57,
      -6.88,
      -3.17 + dx * 2.32,
      0.57 + dy * 2.32,
      -6.88,
      0.057,
      i % 2 ? '#446555' : '#407673',
      6
    )
    for (const [n, tint] of ['#c7a24c', '#287776', '#183942'].entries()) {
      const r = 0.176 - n * 0.05
      k.cyl(-3.17 + dx * 2.32, 0.57 + dy * 2.32, -6.822 + n * 0.017, r, r, 0.016, tint, 9, Math.PI / 2)
    }
  }
  k.ball(-3.17, 1.034, -6.749, 0.365, 0.564, 0.091, '#204e56')
  k.rod(-3.17, 1.34, -6.718, -3.04, 1.962, -6.718, 0.089, '#1d646b')
  k.ball(-3.026, 1.97, -6.708, 0.146, 0.119, 0.07, '#1d646b')
  k.box(-3.17, 0.454, -6.392, 4.93, 0.181, 0.65, '#716862')
  k.box(-3.17, 0.642, -6.637, 4.93, 0.803, 0.143, '#625e59')
  for (const x of [-4.527, -1.817, 4.751]) {
    for (const d of [1.371, 3.584]) k.at(x, 0, -d, 0, () => bistro(k, milk, '#726f6b'))
    globes(k, x, -1.379)
  }
  k.at(2.38, 0, -5.36, 0, () => {
    counter(k, 4.91, '#92563c', milk)
    for (const x of [-1.854, -1.051, -0.248]) {
      k.cyl(x, 1.032, 0, 0.208, 0.184, 0.181, copper, 10)
      k.cyl(x, 1.129, 0, 0.192, 0.219, 0.035, 'metal:#d2cbb5', 10)
      k.cyl(x, 1.169, 0, 0.031, 0.04, 0.053, iron, 6)
    }
  })
  k.box(1.44, 3.163, -5.93, 3.236, 0.724, 0.769, iron)
  k.box(1.44, 2.798, -5.93, 3.64, 0.113, 1.094, copper)
  k.box(1.44, 2.729, -5.535, 3.44, 0.034, 0.066, 'light:#ffe4c6')
  k.at(2.13, 0, -6.78, 0, () => shelves(k, 4.75, '#6a4636', ['#bf6b33', '#b19453', '#866449', '#9e482a']))
}

// Fruit bins, blenders and takeaway beakers under the pink counter sign.
function juice(k: Kit) {
  const blush = '#e8abaf',
    leather = '#945940'
  for (const x of [-4.43, -1.69, 4.459]) {
    k.box(x, 0.238, -2.127, 1.879, 0.459, 0.747, leather)
    k.box(x, 0.63, -2.396, 1.879, 0.553, 0.16, leather, -0.092)
    for (const s of [-1, 1])
      k.box(x + s * 0.446, 0.561, -2.164, 0.497, 0.308, 0.187, s > 0 ? blush : '#4e6452', -0.266)
    k.cyl(x, 0.348, -1.207, 0.055, 0.1, 0.698, iron, 8)
    k.cyl(x, 0.704, -1.207, 0.463, 0.463, 0.065, oak, 10)
    k.cyl(x, 0.813, -1.207, 0.057, 0.041, 0.157, blush, 8)
    k.cyl(x, 0.923, -1.207, 0.007, 0.007, 0.137, iron, 5)
  }
  k.at(-2.1, 0, -5.196, 0, () => {
    counter(k, 5.821, '#573c31', oak)
    for (const [i, tint] of ['#b95243', '#faaf43', '#9ea944'].entries()) {
      const x = -2.06 + i * 0.782
      k.box(x, 1.018, 0, 0.272, 0.155, 0.27, iron)
      k.cyl(x, 1.261, 0, 0.132, 0.088, 0.339, tint, 7)
      k.cyl(x, 1.461, 0, 0.139, 0.139, 0.059, iron, 7)
      k.cyl(x + 0.306, 1.134, 0, 0.08, 0.058, 0.387, blush, 7)
    }
  })
  for (let i = 0; i < 3; i++) {
    const y = 1.041 + i * 0.413
    k.box(2.793, y, -5.066, 2.919, 0.12, 0.524, oak)
    for (let n = 0; n < 14; n++) {
      const tint = ['#c55331', '#88a93e', '#eba739', '#f4d25a'][(i + Math.floor(n / 4)) % 4]
      k.ball(2.793 + (n - 6.5) * 0.198, y + 0.164, -5.063, 0.094, 0.107, 0.102, tint)
    }
  }
  for (const s of [-1, 1]) k.box(2.793 + s * 1.489, 1.029, -5.066, 0.073, 2.06, 0.478, iron)
  k.box(-2.024, 1.49, -6.986, 5.96, 2.98, 0.081, '#624335')
  for (let i = -8; i <= 8; i++) k.box(-2.024 + i * 0.341, 1.482, -6.906, 0.06, 2.907, 0.073, oak)
  k.sign(-2.02, 2.124, -6.848, 3.541, 0.781, 'JOE & THE JUICE', '#2f252a', blush, 0, { border: false })
  globes(k, -2.606, -4.83)
}

export function millParkShops(k: Kit, openings: [number, number][]) {
  for (const first of [0, 4]) {
    const cafe = first === 4
    for (const bay of [first, first + 1]) {
      const [l, r] = openings[bay],
        w = r - l,
        x = (l + r) / 2
      face(k, x, 2.034, -0.338, w, 3.168, 'plateGlass:#9ab4bf')
      face(k, x, 4.606, -0.338, w, 1.988, 'glass:#43555b')
      for (const u of [l + 0.04, l + 0.33 * w, l + 0.67 * w, r - 0.04])
        k.box(u, 3.025, -0.31, 0.08, 5.15, 0.08, iron)
      for (const y of [0.496, 3.615, 5.554]) k.box(x, y, -0.305, w, 0.09, 0.092, iron)
      if (bay === first) continue
      k.box(x, 1.549, -0.298, 0.053, 2.126, 0.081, iron)
      k.box(x, 2.617, -0.298, 1.773, 0.082, 0.081, iron)
      for (const s of [-1, 1]) k.cyl(x + s * 0.112, 1.41, -0.222, 0.019, 0.019, 0.726, copper, 7)
      k.sign(
        x,
        3.107,
        -0.243,
        3.552,
        0.599,
        cafe ? 'JOE & THE JUICE' : 'TAWA KITCHEN',
        cafe ? '#2f252a' : '#75452f',
        cafe ? '#efb8c1' : milk,
        0,
        { border: false, tracking: 0.052 }
      )
    }
    const l = openings[first][0],
      r = openings[first + 1][1]
    k.at((l + r) / 2, 0.048, -0.36, 0, () => {
      lining(k, r - l + 0.42, 3.52, 7.1, cafe ? '#d6b59e' : '#d1ab79', cafe ? '#94694c' : '#aa9980')
      if (cafe) juice(k)
      else tawa(k)
    })
  }
}
