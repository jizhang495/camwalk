import type { Kit } from '../kit'
import { sheet } from './botolphMasonry'
import { counter, lining, shelves } from './displayJoinery'
import { mannequin } from './shopDisplays'

const oak = 'wood:#996c46'
const gold = 'metal:#b99d6a'
const ink = '#25262a'
const chalk = '#ece4d1'

// Waist-high trestles, with separate piles of folded shirts.
export function knitwear(k: Kit, shades: string[], wood = oak) {
  k.box(0, 0.757, 0, 1.62, 0.056, 0.81, wood)
  for (const s of [-1, 1]) {
    k.box(s * 0.667, 0.365, 0, 0.061, 0.73, 0.662, wood)
    for (let j = 0; j < 3; j++) {
      const n = j + (s === 1 ? 3 : 0)
      for (let i = 0; i < 2 + ((2 * n) % 3); i++)
        k.box(
          (j - 1) * 0.49,
          0.821 + i * 0.072,
          s * 0.18,
          0.403,
          0.071,
          0.289,
          shades[n % shades.length],
          0,
          i * 0.034
        )
    }
  }
}

export function rail(k: Kit, cloth: string[], metal = gold) {
  for (const s of [-1, 1]) {
    k.box(s * 0.846, 0.958, 0, 0.032, 1.916, 0.036, metal)
    k.box(s * 0.846, 0.028, 0, 0.074, 0.056, 0.606, metal)
  }
  k.box(0, 1.915, 0, 1.728, 0.032, 0.036, metal)
  for (let i = 0; i < 10; i++) {
    const x = (i - 4.5) * 0.148
    const h = 0.854 + (i % 4) * 0.072
    const tone = cloth[Math.floor(i / 2) % cloth.length]
    k.box(x, 1.849, 0, 0.016, 0.134, 0.018, gold)
    k.box(x, 1.786 - h / 2, 0, 0.116, h, 0.382, tone, 0, 0.064)
    k.box(x, 1.393, 0.198, 0.092, 0.651, 0.113, tone, -0.164, 0.064)
  }
}

// One open sales floor round the turret. The Market Hill window line
// recedes 0.5 m between the corner and the white shop to the south.
// Run the rear partition perpendicular to Market Hill so the back of
// the adjoining Anthropologie room stays clear of the shirt rails.
export function boss(k: Kit) {
  const cloth = ['#333844', '#977764', '#777572', '#353f41', '#c7beb2']
  sheet(k, [0, 0.109, 0], [15, 0.109, 0], [15, 0.109, -6.213], [0.5, 0.109, -7.221], '#c3b7a3')
  sheet(k, [15, 2.805, 0], [0, 2.805, 0], [0.5, 2.805, -7.221], [15, 2.805, -6.213], '#f0e7d9')
  k.box(14.94, 1.457, -3.114, 0.118, 2.696, 6.228, '#bda787')
  for (const z of [-1.01, -3.74, -5.313]) {
    k.box(7.71, 2.772, z, 13.98, 0.066, 0.08, ink)
    for (let i = 0; i < 7; i++) {
      if (i === 1 && z === -3.74) continue
      k.cyl(1.88 + i * 1.951, 2.707, z, 0.062, 0.074, 0.072, '!#ffe9bc', 8)
    }
  }
  // Amber light box over the island and the darker plinth underneath.
  k.box(3.51, 2.752, -2.925, 1.145, 0.104, 1.521, ink)
  k.box(3.51, 2.524, -2.925, 1.393, 0.327, 1.987, '!#f9c371')
  for (const y of [2.353, 2.697]) k.box(3.51, y, -2.925, 1.438, 0.025, 2.031, ink)
  k.box(3.51, 0.318, -2.925, 0.744, 0.418, 1.313, 'wood:#845e42')
  k.at(0.5, 0, -7.221, -0.0693, () => {
    k.box(7.267, 1.457, 0.037, 14.534, 2.696, 0.074, ink)
    for (const x of [1.32, 3.52, 10.47, 12.67]) {
      k.box(x, 1.423, 0.101, 2.073, 2.375, 0.052, '#c9ae88')
      k.box(x, 2.517, 0.309, 1.96, 0.036, 0.387, '!#ffe1a4')
      k.at(x, 0.109, 0.677, 0, () => rail(k, cloth, ink))
    }
    k.at(7.103, 0.109, 1.614, 0, () => counter(k, 3.07, ink, '#a2896d'))
    k.sign(7.103, 1.964, 0.085, 1.411, 0.414, 'BOSS', 'transparent', chalk, 0, { border: false })
  })
  for (const x of [3.51, 7.6, 11.69])
    k.at(x, 0.109, -2.925, x === 7.6 ? 0 : Math.PI / 2, () => knitwear(k, cloth, ink))
  k.at(14.592, 0.109, -3.557, -Math.PI / 2, () => shelves(k, 3.04, ink, cloth, 5))
}

const dyes = ['#af6559', '#f1c997', '#96b2aa', '#cfaa87', '#607a71']

// A cluster of thrown vases and shallow bowls on a timber stand.
function pottery(k: Kit) {
  k.box(0, 0.38, 0, 1.14, 0.76, 0.61, oak)
  k.box(0, 0.781, 0, 1.22, 0.042, 0.677, chalk)
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.349
    const h = 0.227 + ((2 * i) % 3) * 0.105
    k.cyl(x, 0.802 + h / 2, -0.146, 0.126, 0.086, h, dyes[i], 10)
    k.cyl(x, 0.851 + h, -0.146, 0.056, 0.126, 0.098, dyes[i], 10)
    k.cyl(x, 0.961 + h, -0.146, 0.06, 0.051, 0.122, dyes[i], 10)
    k.cyl(x, 1.024 + h, -0.146, 0.045, 0.045, 0.006, '#49392d', 10)
    for (let j = 0; j <= i; j++)
      k.cyl(x, 0.855 + j * 0.049, 0.143, 0.139, 0.071, 0.105, j % 2 ? chalk : '#547a79', 10)
  }
}

export function marketAnthropologie(k: Kit, w: number, step: number) {
  k.at(w / 2, step + 0.073, 0, 0, () => {
    lining(k, w - 0.086, 2.733 - step, 6.91, '#e8d7bf', 'wood:#c69463')
    k.at(-1.81, 0, -6.654, 0, () => shelves(k, 2.67, oak, dyes))
    k.at(1.962, 0, -6.312, 0, () => rail(k, dyes))
    // Wall displays frame the pottery stand, keeping the centre aisle open.
    k.at(-w / 2 + 0.561, 0, -3.341, Math.PI / 2, () => rail(k, dyes))
    k.at(w / 2 - 0.541, 0, -4.508, -Math.PI / 2, () => rail(k, dyes.slice().reverse()))
    for (const s of [-1, 1]) {
      k.at(s * (w / 2 - 0.156), 1.521, -1.699, (-s * Math.PI) / 2, () => {
        k.cyl(0, 0, 0, 0.529, 0.529, 0.138, gold, 18, Math.PI / 2)
        k.cyl(0, 0, 0.074, 0.484, 0.484, 0.018, 'glass:#9caeaa', 18, Math.PI / 2)
      })
    }
    k.at(-1.51, 0, -5.199, 0, () => counter(k, 2.394, '#42766d', oak))
    k.at(-1.683, 0, -1.092, 0.28, () => pottery(k))
    k.at(1.805, 0, -3.16, -0.24, () => knitwear(k, dyes))
    for (const x of [-2.1, 0, 2.1]) {
      k.box(x, 2.403, -1.758, 0.015, 0.657, 0.015, gold)
      k.cyl(x, 2.131, -1.758, 0.135, 0.278, 0.242, '#c69c6e', 10)
      k.cyl(x, 2.003, -1.758, 0.249, 0.249, 0.021, '!#ffeab2', 10)
    }
  })
  for (const [x, tone] of [
    [0.801, '#567674'],
    [w - 1.82, '#b87853'],
    [w - 0.84, '#b59b79'],
  ] as const)
    mannequin(k, x, tone, true, 0.425)
}

export function peasAnthropologie(k: Kit, w: number, step: number) {
  k.at(0, step + 0.045, 0, 0, () => {
    lining(k, w - 0.273, 3.265 - step, 6.16, '#ddd0bd', 'wood:#be966d')
    for (const x of [-6.06, -2.924, 2.923, 6.06]) {
      k.at(x, 0, -5.541, 0, () => rail(k, dyes))
      k.at(x, 0, -2.62, x < 0 ? 0.223 : -0.314, () => (Math.abs(x) > 4 ? knitwear(k, dyes) : pottery(k)))
    }
    k.at(0, 0, -4.601, 0, () => counter(k, 2.801, '#527b72', chalk))
  })
}

// The party walls at the Satchel, Giles and Seasalt shops narrow behind
// their frontages. Keep both window jambs clear and turn with the survey.
export function taperedRoom(
  k: Kit,
  half: number,
  height: number,
  depth: number,
  inset: number,
  wall: string,
  floor: string
) {
  const a = -half + Math.max(inset, 0)
  const b = half + Math.min(inset, 0)
  const d = -depth
  const h = height
  sheet(k, [-half, 0, 0], [half, 0, 0], [b, 0, d], [a, 0, d], floor)
  sheet(k, [half, h, 0], [-half, h, 0], [a, h, d], [b, h, d], '#f6eddb')
  sheet(k, [-half, 0, 0], [a, 0, d], [a, h, d], [-half, h, 0], wall)
  sheet(k, [b, 0, d], [half, 0, 0], [half, h, 0], [b, h, d], wall)
  sheet(k, [a, 0, d], [b, 0, d], [b, h, d], [a, h, d], wall)
  for (const x of [a + 0.924, b - 0.924]) {
    k.box(x, h - 0.026, d / 2, 0.094, 0.052, depth * 0.776, ink)
    for (let i = 1; i < 5; i++) k.cyl(x, h - 0.095, (i * d) / 5, 0.041, 0.078, 0.086, '!#ffe6ac', 8)
  }
}
