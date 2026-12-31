import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

// Both antique shops flank the party pier at Dale’s Brewery. Approximate the
// changing stock shown in the December 2013 Mill Road Traders photographs.
const walnut = '#653f2c'
const oak = '#a37046'
const brass = 'metal:#bd9452'
const china = '#eadfc8'

export function dresser(k: Kit, w: number, wood: string) {
  shelves(k, w, wood, [], 4)
  for (const [row, colour] of ['#69807e', '#58718c', china, '#9c593a'].entries()) {
    const y = 0.144 + row * 0.489
    const n = Math.floor(w / 0.39)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * (w - 0.06)
      if ((i + row) % 2) {
        k.cyl(x, y + 0.176, 0, 0.173, 0.173, 0.045, china, 12, 1.31)
        k.cyl(x, y + 0.184, 0.03, 0.125, 0.125, 0.016, colour, 12, 1.31)
      } else {
        k.cyl(x, y + 0.108, 0, 0.127, 0.074, 0.216, colour, 8)
        k.cyl(x, y + 0.274, 0, 0.044, 0.127, 0.116, colour, 8)
        k.cyl(x, y + 0.348, 0, 0.057, 0.043, 0.044, brass, 8)
      }
    }
  }
}

function chest(k: Kit, wood: string) {
  k.box(0, 0.48, 0, 1.14, 0.88, 0.54, wood)
  k.box(0, 0.955, 0, 1.24, 0.07, 0.65, wood)
  for (let i = 0; i < 3; i++) {
    const y = 0.23 + i * 0.265
    k.box(0, y, 0.284, 1.07, 0.242, 0.054, '#905937')
    for (const s of [-1, 1]) k.cyl(s * 0.34, y, 0.33, 0.027, 0.035, 0.048, brass, 8, Math.PI / 2)
  }
  for (const s of [-1, 1]) k.box(s * 0.47, 0.025, 0, 0.093, 0.05, 0.48, wood)
}

// A lamp with a silk shade and two brass candlesticks.
function lighting(k: Kit) {
  k.cyl(-0.3, 1.018, 0, 0.11, 0.14, 0.056, brass, 10)
  k.cyl(-0.3, 1.262, 0, 0.021, 0.044, 0.432, brass, 8)
  k.cyl(-0.3, 1.538, 0, 0.14, 0.231, 0.264, '#b15e43', 12)
  k.cyl(-0.3, 1.408, 0, 0.23, 0.237, 0.023, brass, 12)
  for (const s of [-1, 1]) {
    const x = 0.25 + 0.14 * s
    k.cyl(x, 1.02, 0, 0.04, 0.082, 0.06, brass, 8)
    k.cyl(x, 1.159, 0, 0.034, 0.018, 0.219, brass, 8)
    k.cyl(x, 1.29, 0, 0.055, 0.032, 0.045, brass, 8)
    k.cyl(x, 1.397, 0, 0.019, 0.02, 0.17, china, 8)
  }
}

export function lampChest(k: Kit) {
  chest(k, walnut)
  lighting(k)
}

// https://millroadtraders.wordpress.com/2013/12/26/the-hive/
export function hiveAntiques(k: Kit, w: number, h: number) {
  lining(k, w - 0.37, h + 0.12, 6.1, '#916d52', '#654431')
  k.at(0, 0, -0.43, -0.09, () => lampChest(k))
  k.at(1.85, 0, -2.35, -Math.PI / 2, () => dresser(k, 2.64, walnut))
  k.at(-0.32, 0, -5.86, 0, () => shelves(k, 3.32, oak, ['#714338', '#cfb27a', '#463839', '#44615a'], 5))
  k.at(0.9, 0, -4.27, 0, () => counter(k, 1.78, '#4c3633', oak))
  // Framed sailing scene on a small easel beside the drawers.
  k.at(1.54, 0, -0.39, -0.22, () => {
    for (const s of [-1, 1]) k.rod(s * 0.4, 0, 0, 0, 1.89, -0.21, 0.026, oak, 6)
    k.box(0, 0.84, 0, 1.06, 0.065, 0.26, walnut)
    k.box(0, 1.249, 0.026, 0.93, 0.76, 0.07, brass)
    k.box(0, 1.249, 0.068, 0.85, 0.68, 0.017, china)
    k.box(0, 1.249, 0.08, 0.72, 0.51, 0.01, '#82abb2')
    k.box(0, 1.084, 0.092, 0.72, 0.18, 0.01, '#48655f')
    k.tri([-0.18, 1.18, 0.1], [0.16, 1.18, 0.1], [-0.18, 1.45, 0.1], china)
    k.tri([-0.29, 1.18, 0.1], [-0.204, 1.18, 0.1], [-0.204, 1.382, 0.1], '#b15e43')
    k.box(-0.192, 1.312, 0.1, 0.013, 0.291, 0.01, walnut)
    k.box(-0.048, 1.164, 0.106, 0.502, 0.038, 0.01, '#694436')
  })
}

// https://millroadtraders.wordpress.com/2013/12/09/cambridge-antiques-centre/
export function cambsAntiques(k: Kit, w: number, h: number) {
  lining(k, w - 0.36, h + 0.12, 5.5, '#b4ae94', '#806550')
  // Brass-rimmed mantel clock and a small stack of clothbound books.
  k.at(0.08, 0, -0.59, 0.12, () => {
    chest(k, oak)
    k.box(-0.23, 1.032, 0, 0.66, 0.084, 0.33, walnut)
    k.box(-0.23, 1.189, 0, 0.5, 0.236, 0.268, walnut)
    k.cyl(-0.23, 1.3, 0, 0.25, 0.25, 0.26, walnut, 20, Math.PI / 2)
    k.cyl(-0.23, 1.3, 0.14, 0.22, 0.22, 0.033, brass, 20, Math.PI / 2)
    k.cyl(-0.23, 1.3, 0.16, 0.186, 0.186, 0.012, china, 20, Math.PI / 2)
    for (const s of [-1, 1]) {
      k.box(-0.23 + 0.162 * s, 1.3, 0.169, 0.032, 0.019, 0.008, walnut)
      k.box(-0.23, 1.3 + 0.162 * s, 0.169, 0.019, 0.032, 0.008, walnut)
    }
    k.rod(-0.23, 1.3, 0.174, -0.313, 1.35, 0.174, 0.013, walnut, 5)
    k.rod(-0.23, 1.3, 0.174, -0.146, 1.41, 0.174, 0.009, walnut, 5)
    for (const [i, colour] of ['#624b50', '#545f65', '#927a59', '#664037'].entries()) {
      k.at(0.33, 1.021 + i * 0.062, 0, i % 2 ? -0.11 : 0.06, () => {
        k.box(0, 0, 0, 0.374 - 0.013 * i, 0.062, 0.26, colour)
        k.box(0, 0, 0.131, 0.341 - 0.013 * i, 0.042, 0.008, china)
      })
    }
  })
  k.at(-1.89, 0, -3.1, Math.PI / 2, () =>
    shelves(k, 2.9, walnut, ['#624b50', '#927a59', '#545f65', '#664037'], 5)
  )
  k.at(-0.67, 0, -5.25, 0, () => dresser(k, 2.81, oak))
  k.at(1.18, 0, -3.66, 0.36, () => counter(k, 1.65, '#866145', walnut))
  // Spinning wheel on a trestle behind the left-hand light.
  k.at(-1.58, 0, -0.51, 0.18, () => {
    for (const s of [-1, 1]) {
      k.rod(s * 0.41, 0, 0, s * 0.29, 0.53, 0, 0.038, walnut, 6)
      k.rod(s * 0.29, 0.53, -0.12, 0, 0.98, -0.12, 0.032, oak, 6)
    }
    k.box(0, 0.5, -0.06, 1.2, 0.09, 0.24, walnut)
    k.box(0.529, 0.774, -0.06, 0.056, 0.47, 0.069, oak)
    k.cyl(0.529, 1.023, -0.06, 0.058, 0.058, 0.25, china, 8, Math.PI / 2)
    for (const z of [-0.194, 0.074]) k.cyl(0.529, 1.023, z, 0.085, 0.085, 0.025, walnut, 8, Math.PI / 2)
    k.cyl(0, 0.98, 0, 0.076, 0.076, 0.35, brass, 8, Math.PI / 2)
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * i) / 9
      k.box(0.43 * Math.cos(a), 0.98 + 0.43 * Math.sin(a), 0, 0.047, 0.159, 0.064, walnut, 0, 0, a)
      if (i % 2 === 0) k.rod(0, 0.98, 0, 0.43 * Math.cos(a), 0.98 + 0.43 * Math.sin(a), 0, 0.014, oak, 5)
    }
  })
}
