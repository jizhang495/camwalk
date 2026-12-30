import type { Kit } from '../kit'
import { panel } from './botolphMasonry'

// https://luisbarbershop.co.uk/home/photos/
// The shop's portraits catch the slate wall, silver surrounds, waiting bench,
// framed prints, pump bottles and hydraulic chairs behind the sitters.
const chrome = 'metal:#bec1bd'
const vinyl = '#262729'
const linen = '#f0ede6'
const slate = '#555f68'

function chair(k: Kit) {
  k.cyl(0, 0.034, 0, 0.306, 0.336, 0.068, chrome)
  k.cyl(0, 0.268, 0, 0.084, 0.084, 0.411, chrome, 8)
  k.box(0, 0.493, 0, 0.514, 0.096, 0.446, chrome)
  k.box(0, 0.568, -0.023, 0.534, 0.13, 0.492, vinyl)
  k.box(0, 0.853, 0.216, 0.525, 0.482, 0.118, vinyl, 0.114)
  k.box(0, 1.109, 0.247, 0.104, 0.164, 0.047, chrome)
  k.box(0, 1.219, 0.231, 0.262, 0.145, 0.117, vinyl)
  for (const s of [-1, 1]) {
    k.rod(s * 0.243, 0.494, -0.096, s * 0.293, 0.782, -0.172, 0.026, chrome)
    k.box(s * 0.292, 0.78, 0, 0.081, 0.067, 0.46, vinyl)
    k.rod(s * 0.197, 0.508, -0.176, s * 0.197, 0.214, -0.479, 0.018, chrome)
  }
  k.box(0, 0.206, -0.526, 0.487, 0.035, 0.184, chrome)
  k.box(0, 0.228, -0.526, 0.419, 0.014, 0.143, vinyl)
}

// Local +Z points away from the mirror.
export function station(k: Kit, turn: number) {
  k.box(0, 1.532, 0.034, 1.204, 1.301, 0.072, chrome)
  panel(k, 0, 1.537, 0.072, 1.075, 1.173, 'glass:#a2abae')
  k.box(0, 0.42, 0.18, 1.173, 0.84, 0.363, linen)
  k.box(0, 0.869, 0.215, 1.253, 0.063, 0.43, vinyl)
  for (const s of [-1, 1]) k.box(0.145 * s, 0.729, 0.372, 0.166, 0.021, 0.038, chrome)
  for (const [i, colour] of ['#43674a', '#d9b688', '#2e505c', linen].entries()) {
    const x = -0.5 + i * 0.103,
      h = [0.17, 0.122, 0.2, 0.147][i]
    k.cyl(x, 0.9 + h / 2, 0.218, 0.039, 0.039, h, colour, 6)
    k.cyl(x, 0.918 + h, 0.218, 0.02, 0.02, 0.038, vinyl, 6)
  }
  // Hair dryer slung from the end of the worktop.
  k.cyl(0.487, 0.809, 0.46, 0.059, 0.059, 0.215, vinyl, 8, 0, 0, Math.PI / 2)
  k.rod(0.46, 0.786, 0.46, 0.509, 0.617, 0.46, 0.026, vinyl)
  k.at(0, 0, 1.366, turn, () => chair(k))
}

export { chair as hydraulicChair, station as hairStation }

function prints(k: Kit) {
  for (const [i, colour] of ['#924032', '#4c6873', '#956b42'].entries()) {
    const x = (i - 1) * 0.69
    k.box(x, 1.544, 0.026, 0.571, 0.789, 0.049, vinyl)
    panel(k, x, 1.544, 0.052, 0.531, 0.743, linen)
    panel(k, x, 1.544, 0.054, 0.435, 0.642, colour)
    // Scissors, with the second print reversed.
    k.at(x, 1.544, 0.064, 0, () => {
      for (const s of [-1, 1]) {
        const d = i === 1 ? -1 : 1
        k.rod(s * 0.085, -0.131 * d, 0, -s * 0.12, 0.229 * d, 0, 0.014, linen, 6)
        k.cyl(s * 0.097, -0.163 * d, 0, 0.061, 0.061, 0.014, linen, 10, Math.PI / 2)
        k.cyl(s * 0.097, -0.163 * d, 0.004, 0.037, 0.037, 0.015, colour, 10, Math.PI / 2)
      }
    })
  }
}

export function barber(k: Kit) {
  // Floor bounds -3.76 to -0.86. Keep the lobby entrance clear of the bench.
  for (let i = 0; i < 15; i++) {
    const wood = ['#be9c75', '#cca881', '#c6a57f', '#bfa183'][i % 4]
    k.box(-3.665 + 0.194 * i, -0.018, -3.7, 0.194, 0.036, 7.32, wood)
  }
  k.box(-3.797, 1.18, -3.71, 0.093, 2.407, 7.41, slate)
  k.box(-2.31, 1.18, -7.376, 2.983, 2.407, 0.095, linen)
  k.at(-0.864, 0, -3.693, -Math.PI / 2, () => prints(k))
  k.box(-2.31, 1.641, -7.311, 1.329, 1.057, 0.051, chrome)
  panel(k, -2.31, 1.641, -7.282, 1.214, 0.938, 'glass:#9babae')
  k.box(-2.329, 0.51, -6.995, 1.856, 1.02, 0.472, slate)
  k.box(-2.329, 1.039, -6.995, 1.916, 0.054, 0.513, linen)
  for (const [i, z] of [-2.071, -3.934, -5.846].entries()) {
    k.at(-3.751, 0, z, Math.PI / 2, () => station(k, [0.315, -0.119, 0][i]))
    k.box(-2.448, 2.335, z, 0.296, 0.045, 1.201, '!#fff9e8')
  }
  // Continuous back and individual cushions beneath the street blind.
  k.box(-2.531, 0.536, -0.105, 1.917, 0.293, 0.128, vinyl)
  k.box(-2.531, 0.199, -0.339, 1.894, 0.398, 0.434, '#414245')
  for (const i of [-1, 0, 1]) k.box(-2.531 + i * 0.635, 0.417, -0.37, 0.626, 0.127, 0.491, vinyl)
  k.box(-2.531, 2.198, -0.02, 2.071, 0.22, 0.024, '#a7a7a6')
  k.box(-2.531, 2.088, -0.02, 2.071, 0.031, 0.047, chrome)
}
