import type { Kit } from '../kit'
import { roofBand, type RoofSection } from './botolphBrickwork'
import { drain } from './garretWindows'
import type { BuildingDetail } from './types'

// The Cambridge Archaeological Unit locates the yard behind 52–53. The
// December 2019 last returns here fall below the usual storey threshold.
// https://www.repository.cam.ac.uk/items/badd18d0-f3e1-4b2b-b6d0-067cb3e5a548
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
const brick = 'stock:#c6ab89',
  iron = 'metal:#3f4342',
  lintel = 'stone:#b8ac99',
  sash = 'enamel:#b7b8a8',
  slate = 'slate:#82878d'

function highLight(k: Kit, x: number, w: number, n: number) {
  k.box(x, 1.844, 0.053, w + 0.143, 0.967, 0.124, iron)
  k.box(x, 1.844, 0.115, w, 0.839, 0.032, 'glass:#5a676b')
  k.box(x, 2.048, 0.139, w, 0.04, 0.049, sash)
  for (let i = 1; i < n; i++) k.box(x + w * (i / n - 0.5), 1.844, 0.142, 0.044, 0.878, 0.061, sash)
  k.box(x, 1.321, 0.079, w + 0.243, 0.09, 0.216, lintel)
  k.box(x, 2.396, 0.03, w + 0.278, 0.124, 0.107, lintel)
}

function grille(k: Kit, x: number, y: number) {
  k.box(x, y, 0.052, 0.946, 0.563, 0.11, iron)
  k.box(x, y, 0.111, 0.844, 0.47, 0.041, '#272927')
  for (let j = -2; j <= 2; j++) k.box(x, y + j * 0.092, 0.141, 0.852, 0.037, 0.081, 'metal:#777972', 0.35)
}

function yardEnd(k: Kit, w: number, h: number) {
  // Verge boards, gable ventilator and paired service doors.
  for (const s of [-1, 1]) k.rod((s * w) / 2, h, 0.042, -0.339, 4.256, 0.042, 0.088, iron, 6)
  grille(k, -0.339, 3.211)
  k.box(0, 0.207, 0.023, w, 0.447, 0.072, 'stock:#87765d')
  highLight(k, 1.207, 1.856, 3)
  k.at(-1.237, 0, 0, 0, () => {
    const rise = k.scope === 'district' ? 0.27 : 0
    k.box(0, 1.166, 0.077, 1.998, 2.365, 0.155, iron)
    k.box(0, 2.411, 0.054, 2.264, 0.132, 0.158, lintel)
    for (const s of [-1, 1]) {
      k.box(s * 0.467, 1.158, 0.151, 0.912, 2.217, 0.056, 'enamel:#53625d')
      k.box(s * 0.467, 1.721, 0.181, 0.506, 0.741, 0.034, iron)
      k.box(s * 0.467, 1.721, 0.201, 0.429, 0.662, 0.029, 'glass:#515c5e')
      k.box(s * 0.467, 0.174 + rise, 0.176, 0.893, 0.173, 0.042, 'metal:#969483')
    }
    k.box(0.159, 1.04 + rise, 0.202, 0.181, 0.043, 0.076, 'metal:#a8a998')
  })
}

function pitchedRange(k: Kit, w: number, h: number) {
  const ridge: RoofSection = [-5.662, 5.578, 4.288, -2.536]
  roofBand(k, [-w / 2, w / 2, h, 0], ridge, slate, h, brick)
  roofBand(k, ridge, [-5.754, 5.571, h, -5.647], slate, h, brick)
  k.rod(-5.662, 4.291, -2.536, 5.578, 4.291, -2.536, 0.095, iron, 7)
  k.box(0, h - 0.029, 0.045, w, 0.144, 0.161, iron)
  // The first 2.9 m abuts the rear wing of Nos. 4–5.
  highLight(k, -0.657, 1.764, 3)
  highLight(k, 2.814, 2.158, 4)
  drain(k, w / 2 - 0.156, h)
}

function rooflight(k: Kit, x: number, h: number) {
  k.at(x, h, -1.549, 0, () => {
    k.box(0, 0.11, 0, 1.62, 0.246, 1.831, iron)
    const tilt = Math.atan2(0.612, 0.907)
    for (const s of [-1, 1]) {
      k.box(0, 0.54, s * 0.453, 1.558, 0.071, 1.094, 'glass:#6e7e83', s * tilt)
      for (const u of [-0.784, 0, 0.784]) k.box(u, 0.572, s * 0.453, 0.047, 0.088, 1.106, sash, s * tilt)
      k.tri([s * 0.781, 0.218, 0.921], [s * 0.781, 0.855, 0], [s * 0.781, 0.218, -0.921], iron)
    }
    k.box(0, 0.879, 0, 1.643, 0.094, 0.131, sash)
  })
}

export default {
  id: 'w1546255793',
  name: 'Service yard behind Trumpington Street',
  view: [70.968, 195.168, 67.616, 196.801, 2.147],
  wall: brick,
  eaves: 2.735,
  roof: 'metal:#757675',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (x > 67) yardEnd(k, w, h)
    else if (x > 63) pitchedRange(k, w, h)
    else if (x > 60) {
      k.box(0, h - 0.051, 0.042, w, 0.166, 0.321, iron)
      drain(k, -w / 2 + 0.164, h)
      for (const u of [-2.747, 0.526, 3.542]) highLight(k, u, 1.743, 3)
    } else if (z > 204 && w > 8) {
      rooflight(k, -1.715, h)
      rooflight(k, 1.148, h)
      k.box(0, h - 0.058, 0.027, w, 0.165, 0.195, iron)
      highLight(k, -2.522, 2.103, 3)
      grille(k, 0.281, 1.931)
      drain(k, -w / 2 + 0.158, h)
    } else if (z < 200 && w > 7) {
      k.box(0, h - 0.036, 0.061, w, 0.174, 0.215, iron)
      highLight(k, -1.919, 1.763, 3)
      grille(k, 0.338, 2.042)
      drain(k, -w / 2 + 0.158, h)
    }
    return true
  },
} satisfies BuildingDetail
