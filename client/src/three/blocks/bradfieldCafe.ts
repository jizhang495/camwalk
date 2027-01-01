import type { Kit } from '../kit'
import { clump } from '../plants'
import { guard } from '../regional/accordiaParts'
import { flight, railing } from '../regional/boathouseParts'
import { chair, table } from '../regional/girtonReading'
import { silver } from './scienceParkOfficeParts'

// The operator's ground-floor plan shows the café adjoining a tall
// reception hall. Use the new upholstered planters and rounded furniture
// from the later refresh. The exact positions are estimates.
// https://www.thegoodplantcompany.com/our-work/the-bradfield-centre-new-look
const warm = 'wood:#b6865c',
  pale = '#ebe7d8',
  blue = '#45777b',
  yellow = '#d6ad44'

function planter(k: Kit) {
  k.cyl(0, 0.457, 0, 0.531, 0.486, 0.914, yellow, 16)
  k.cyl(0, 0.935, 0, 0.526, 0.532, 0.049, '#302e28', 16)
  k.cyl(0, 0.967, 0, 0.472, 0.476, 0.023, 'looseGravel:#e5e0d1', 16)
  clump(k, [0, 0.965, 0], 1.331, 1.217, '#4e763f', { seed: 5, cards: 37 })
  clump(k, [0.26, 0.965, 0.048], 0.336, 0.429, '#95ae64', { seed: 3, cards: 12 })
}

function cafe(k: Kit) {
  for (const z of [-11.32, -16.15, -21.31])
    for (const x of [4.69, 8.91, 13.39]) {
      k.at(x, 0.16, z, 0, () => {
        table(k, 1.684, 0.827, warm, silver)
        for (const a of [-1, 1])
          for (const s of [-1, 1])
            k.at(a * 0.431, 0, s * 0.699, s > 0 ? Math.PI : 0, () => chair(k, s === a ? blue : pale, silver))
      })
      k.cyl(x, 3.473, z, 0.229, 0.229, 0.106, 'light:#fff1cb', 12)
    }
  k.box(1.894, 0.685, -15.62, 0.968, 1.055, 7.228, warm)
  k.box(1.894, 1.23, -15.62, 1.12, 0.097, 7.464, pale)
  k.box(1.981, 1.571, -17.947, 0.796, 0.571, 2.243, 'plateGlass:#9cbbc2')
  for (let i = 0; i < 9; i++) k.cyl(2.069, 1.353, -17.067 - i * 0.219, 0.077, 0.101, 0.116, '#b8874f', 7)
  for (const z of [-12.237, -15.87]) k.box(1.252, 2.478, z, 0.118, 0.788, 1.423, '#30383b')
}

export function atrium(k: Kit) {
  k.box(1.169, 1.68, -14.672, 0.144, 4.112, 18.591, pale)
  k.box(30.846, 5.469, -19.54, 0.154, 11.386, 19.721, '#baa682')
  k.box(8.189, 3.706, -15.119, 15.775, 0.279, 16.71, pale)
  for (const x of [16.61, 29.57])
    for (const z of [-10.46, -17.8, -26.84]) k.cyl(x, 5.653, z, 0.221, 0.211, 11.24, pale, 12)
  for (const y of [3.788, 7.413]) {
    k.box(23.489, y, -17.992, 14.218, 0.283, 3.19, pale)
    guard(k, 23.49, y + 0.124, -19.486, 13.98, true)
    guard(k, 23.49, y + 0.124, -16.506, 13.98, true)
  }
  for (let i = 0; i < 2; i++) {
    const base = 0.155 + 3.635 * i
    flight(k, [28.389, base, 10.125], [28.389, base + 3.635, 16.78], 1.86, silver, warm)
    railing(k, [27.48, base, 10.125], [27.48, base + 3.635, 16.78], { tint: silver, bars: [0.491] })
  }
  cafe(k)
  // Curved counter and planted seats in the open atrium.
  k.box(24.924, 0.734, -13.715, 2.896, 1.145, 1.194, warm)
  for (const s of [-1, 1]) k.cyl(24.924 + s * 1.447, 0.734, -13.715, 0.597, 0.597, 1.145, warm, 12)
  for (const [x, z] of [
    [18.483, -14.14],
    [16.4, -22.38],
    [27.27, -23.667],
  ]) {
    k.at(x, 0.16, z, 0, () => {
      planter(k)
      for (const s of [-1, 1]) {
        k.cyl(s * 1.017, 0.229, 0, 0.483, 0.467, 0.458, s > 0 ? blue : yellow, 14)
        k.cyl(s * 1.017, 0.493, 0, 0.492, 0.482, 0.085, s > 0 ? blue : yellow, 14)
      }
    })
  }
  for (const x of [17.47, 21.44, 25.483])
    for (const z of [-14.19, -23.781]) {
      k.box(x, 8.91, z, 0.022, 4.667, 0.022, silver)
      k.cyl(x, 6.588, z, 0.56, 0.587, 0.089, 'light:#fff0cd', 16)
    }
}
