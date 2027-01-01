import type { Kit } from '../kit'
import { plate } from './magdaleneRiver'
import { dark, gilt, hangingSign } from './mitreParts'
import { disc } from './shopProps'

// 14 June 2025, looking along the row. The two boards have quite different
// silhouettes. The faces below use plain lettering and simplified motifs.
// https://commons.wikimedia.org/wiki/File:1126261_II_THE_MITRE_PUBLIC_HOUSE,_17_AND_18,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
// https://commons.wikimedia.org/wiki/File:1338552_II_THE_BARON_OF_BEEF_PUBLIC_HOUSE,_19,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
const brass = 'metal:#bd9040',
  ink = '#20201d',
  paper = '#e2d1a6'
const type = { border: false, weight: 700, font: 'Georgia, serif', height: 0.86, pixelsPerMetre: 450 }

// Narrow guards in front of the high sills, above and below the string course.
export function sillGuard(k: Kit, x: number, y: number, w: number) {
  k.at(x, y, 0, 0, () => {
    for (const h of [0.015, 0.432]) k.box(0, h, 0.263, w + 0.027, 0.025, 0.028, dark)
    for (const s of [-1, 1]) {
      for (const h of [0.033, 0.429]) k.box((s * w) / 2, h, 0.126, 0.021, 0.021, 0.292, dark)
      k.box((s * w) / 2, 0.263, 0.262, 0.029, 0.533, 0.031, dark)
      k.box((s * w) / 2, 0.511, 0.252, 0.058, 0.036, 0.05, dark)
    }
    const n = Math.round(w / 0.129)
    for (let i = 1; i < n; i++) {
      const a = (i / n - 0.5) * w
      k.box(a, 0.224, 0.264, 0.013, 0.442, 0.015, dark)
      if (i % 2) k.box(a, 0.444, 0.26, 0.049, 0.049, 0.014, dark, 0, 0, Math.PI / 4)
    }
  })
}

export function mitreSign(k: Kit) {
  const x = 7.861
  k.at(x, 5.144, 0.731, Math.PI / 2, () => {
    k.box(0.089, 0.676, 0, 1.369, 0.047, 0.042, ink)
    k.box(0.702, 0.633, 0, 0.069, 0.602, 0.053, ink)
    k.rod(0.721, 0.318, 0, 0.336, 0.678, 0, 0.012, ink, 6)
    for (const s of [-1, 1]) {
      k.box(s * 0.214, 0.513, 0, 0.021, 0.344, 0.063, ink)
      k.box(s * 0.387, 0.773, 0, 0.023, 0.216, 0.058, ink, 0, 0, 0.296 * s)
    }
    k.box(0, 0.858, 0, 0.832, 0.206, 0.066, ink)
    k.box(0, -0.526, 0, 0.865, 0.218, 0.063, ink)
    for (const yaw of [0, Math.PI])
      k.at(0, 0, 0, yaw, () => {
        k.sign(0, 0.858, 0.038, 0.783, 0.092, 'NICHOLSON’S', 'transparent', gilt, 0, type)
        k.sign(0, -0.526, 0.039, 0.758, 0.13, 'THE MITRE', 'transparent', gilt, 0, type)
        plate(
          k,
          [
            [-0.354, -0.182],
            [-0.288, -0.344],
            [0, -0.398],
            [0.288, -0.344],
            [0.354, -0.182],
            [0.273, 0.136],
            [0, 0.527],
            [-0.273, 0.136],
          ],
          [],
          ink,
          0.031
        )
        plate(
          k,
          [
            [-0.303, -0.176],
            [-0.259, -0.293],
            [0, -0.333],
            [0.259, -0.293],
            [0.303, -0.176],
            [0.212, 0.106],
            [0, 0.462],
            [-0.212, 0.106],
          ],
          [],
          '#c38d2a',
          0.035
        )
        k.box(0, 0.049, 0.04, 0.067, 0.755, 0.007, '#843c2b')
        for (let i = 0; i < 6; i++) disc(k, 0, 0.348 - 0.113 * i, 0.046, 0.015, gilt, 7)
        for (const s of [-1, 1])
          k.box(s * 0.169, -0.256, 0.046, 0.377, 0.046, 0.012, '#793c2e', 0, 0, s * 0.155)
        k.box(0, -0.374, 0.044, 0.609, 0.041, 0.055, brass)
      })
  })
}

export function baronSign(k: Kit) {
  const x = 3.812,
    y = 4.699
  hangingSign(k, x, y, 0.837, 1.166, ink, '#23362a')
  k.at(x, y, 0.674, Math.PI / 2, () => {
    k.box(0, 0.881, 0, 0.84, 0.212, 0.06, '#235139')
    for (const s of [-1, 1]) k.box(s * 0.356, 0.823, 0, 0.024, 0.353, 0.027, dark)
    k.cyl(0, 1.017, 0, 0.065, 0.035, 0.096, brass, 6)
    for (const yaw of [0, Math.PI])
      k.at(0, 0, 0, yaw, () => {
        k.sign(0, 0.881, 0.034, 0.739, 0.097, 'GREENE KING', 'transparent', paper, 0, type)
        k.sign(0, 0.411, 0.034, 0.748, 0.092, 'THE BARON OF BEEF', 'transparent', paper, 0, type)
        // Horns and the dark brown head visible below the brewery name.
        for (const s of [-1, 1]) k.box(s * 0.222, 0.121, 0.033, 0.285, 0.046, 0.009, '#c3ae88', 0, 0, s * 0.526)
        plate(
          k,
          [
            [-0.116, -0.297],
            [0.116, -0.297],
            [0.211, 0.018],
            [0.175, 0.16],
            [-0.175, 0.16],
            [-0.211, 0.018],
          ],
          [],
          '#684331',
          0.041
        )
        for (const s of [-1, 1]) disc(k, s * 0.117, 0.04, 0.046, 0.017, gilt)
        k.box(0, -0.255, 0.045, 0.259, 0.096, 0.013, '#ad8563')
        for (const s of [-1, 1]) disc(k, s * 0.073, -0.255, 0.054, 0.021, ink)
        k.box(0, -0.433, 0.036, 0.498, 0.015, 0.007, brass)
      })
  })
}

export function mitreLettering(k: Kit) {
  k.sign(1.879, 3.087, 0.192, 2.493, 0.208, 'FOUNDED IN 1754', 'transparent', gilt, 0, type)
  k.sign(10.223, 3.076, 0.192, 0.37, 0.196, '17', 'transparent', gilt, 0, type)
  for (const [x, w] of [
    [1.854, 3.148],
    [6.464, 5.011],
    [10.27, 1.463],
  ]) {
    for (const y of [2.904, 3.256]) k.box(x, y, 0.192, w, 0.014, 0.017, brass)
    for (const s of [-1, 1]) k.box(x + s * w * 0.5, 3.08, 0.192, 0.011, 0.344, 0.014, brass)
  }
  k.box(1.904, 2.698, -0.06, 2.75, 0.198, 0.089, dark)
  k.sign(1.904, 2.678, -0.01, 2.071, 0.117, 'BLACKMOOR HEAD YARD', 'transparent', paper, 0, type)
  // Notices remain flush against the inside wall, away from the walk line.
  k.at(0.363, 1.512, -1.265, Math.PI / 2, () => {
    k.box(0, 0, 0, 1.326, 1.401, 0.034, ink)
    for (const [i, t] of ['THE', 'BARON OF BEEF', 'FOOD & DRINK', 'COURTYARD'].entries())
      k.sign(0, 0.515 - i * 0.303, 0.023, i === 0 ? 0.364 : 1.203, 0.177, t, 'transparent', paper, 0, type)
  })
  k.box(9.123, 1.81, 0.171, 0.332, 0.774, 0.041, '#805b31')
  k.box(9.123, 1.81, 0.195, 0.296, 0.736, 0.016, ink)
  for (const [i, t] of ['PUB', 'FOOD', 'ALES'].entries())
    k.sign(9.123, 2.022 - i * 0.176, 0.206, 0.251, 0.094, t, 'transparent', gilt, 0, type)
  k.at(11.108, 1.942, 0.132, 0, () => {
    disc(k, 0, 0, 0.023, 0.166, brass, 16)
    disc(k, 0, 0, 0.026, 0.141, '#765231', 16)
    k.sign(0, 0, 0.031, 0.227, 0.058, 'MITRE', 'transparent', paper, 0, type)
  })
}
