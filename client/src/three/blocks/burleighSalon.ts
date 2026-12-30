import type { Kit } from '../kit'
import { lining } from './displayJoinery'

const brass = 'metal:#c1a17e'
const plum = '#664856'
const white = '#f7efe5'

// Helen's Hair & Nails. Fittings inferred from the advertised treatments.
// Two manicure tables in the window, tall lit mirrors towards the rear.
// https://helenshairnails.setmore.com/
export function helens(k: Kit, h: number) {
  k.at(2.47, 0, -0.08, 0, () => lining(k, 4.94, h, 5.95, '#efdcd7', '#cabeae'))
  const polish = ['#fee4dc', '#dd8e8b', '#db3945', '#8a2546', '#4e2642', '#945f7c', '#c38796']
  // Narrow stepped ledges keep the rows of nail colours visible.
  k.at(0.112, 0, -2.174, Math.PI / 2, () => {
    k.box(0, 1.41, 0, 3.334, 1.565, 0.125, plum)
    for (let row = 0; row < 5; row++) {
      const y = 0.913 + row * 0.239
      k.box(0, y, 0.13, 3.274, 0.03, 0.15, white)
      for (let i = 0; i < 18; i++) {
        const x = (i - 8.5) * 0.171
        k.box(x, y + 0.062, 0.126, 0.082, 0.094, 0.077, polish[(row + Math.floor(i / 3)) % 7])
        k.box(x, y + 0.151, 0.126, 0.046, 0.084, 0.047, '#29232a')
      }
    }
  })
  // Brush pots, colour samples and drawer pulls at the two desks.
  for (const z of [-1.13, -2.882]) {
    const x = 1.974
    k.box(x, 0.778, z, 0.694, 0.052, 1.193, white)
    for (const s of [-1, 1]) {
      k.box(x, 0.376, z + s * 0.466, 0.61, 0.752, 0.206, '#b49181')
      // Matching chairs on both sides of the desk.
      const u = x + s * 0.678
      k.cyl(u, 0.038, z, 0.214, 0.214, 0.076, brass, 10)
      k.cyl(u, 0.256, z, 0.041, 0.041, 0.36, brass, 8)
      k.box(u, 0.478, z, 0.456, 0.084, 0.502, plum)
      k.box(u + s * 0.21, 0.686, z, 0.087, 0.414, 0.488, plum, 0, 0, -s * 0.147)
    }
    // UV hood, padded hand rest and a hinged task light.
    k.box(x, 0.882, z + 0.254, 0.28, 0.156, 0.214, white)
    k.box(x, 0.863, z + 0.363, 0.219, 0.108, 0.014, '#695679')
    k.box(x, 0.865, z - 0.048, 0.119, 0.122, 0.301, '#d29396')
    k.rod(x - 0.266, 0.804, z - 0.441, x - 0.266, 1.391, z - 0.498, 0.017, brass, 6)
    k.rod(x - 0.266, 1.391, z - 0.498, x, 1.301, z - 0.048, 0.017, brass, 6)
    k.box(x, 1.281, z - 0.048, 0.267, 0.041, 0.107, 'light:#fff5df')
    k.cyl(x - 0.223, 0.871, z + 0.393, 0.051, 0.051, 0.134, brass, 9)
    for (const i of [-1, 0, 1]) {
      k.rod(
        x - 0.223 + 0.017 * i,
        0.907,
        z + 0.393,
        x - 0.223 + 0.043 * i,
        1.025 - 0.017 * i,
        z + 0.391,
        0.008,
        plum,
        5
      )
      const u = x + 0.226
      k.box(u, 0.841, z + 0.292 + i * 0.089, 0.064, 0.074, 0.064, polish[3 + i])
      k.box(u, 0.911, z + 0.292 + i * 0.089, 0.038, 0.066, 0.038, '#31282f')
      k.box(x, 0.397 + i * 0.213, z + 0.575, 0.173, 0.028, 0.022, brass)
    }
  }
  for (const x of [1.029, 2.626, 4.019]) {
    k.box(x, 0.452, -5.667, 1.211, 0.904, 0.596, plum)
    k.box(x, 0.925, -5.667, 1.244, 0.042, 0.63, white)
    // Alternating shampoo and styling products on the rear vanity ledges.
    for (const i of [-1, 0, 1]) {
      const u = x + 0.331 + i * 0.113,
        height = 0.182 + i * 0.037
      k.cyl(u, 0.946 + height / 2, -5.646, 0.039, 0.045, height, i === 0 ? plum : '#dfa284', 8)
      k.cyl(u, 0.966 + height, -5.646, 0.026, 0.026, 0.04, brass, 8)
    }
    k.box(x, 1.64, -5.927, 0.949, 1.316, 0.051, brass)
    k.box(x, 1.64, -5.892, 0.871, 1.235, 0.027, 'glass:#a6b4b4')
    for (const s of [-1, 1]) k.box(x + s * 0.419, 1.64, -5.867, 0.031, 1.201, 0.023, 'light:#fff5df')
    k.cyl(x, 0.071, -4.722, 0.22, 0.296, 0.142, brass, 10)
    k.cyl(x, 0.319, -4.722, 0.061, 0.061, 0.354, brass, 8)
    k.box(x, 0.574, -4.722, 0.66, 0.157, 0.556, '#382c31')
    k.box(x, 0.889, -4.47, 0.66, 0.502, 0.117, '#382c31', 0.104)
  }
}
