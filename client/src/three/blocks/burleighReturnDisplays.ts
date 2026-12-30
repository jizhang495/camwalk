import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

// Burleigh Street, looking in from the pavement. All lengths behind the
// windows and the arrangement of the furniture are estimates.
const dark = '#282729',
  ivory = '#f6f0e3',
  chrome = 'metal:#b7bec0',
  amber = '#b75a32',
  leftWall = Math.PI / 2
const sides = [-1, 1]

function styling(k: Kit, wood: string, cloth: string) {
  // Shelf, mirror and a hydraulic chair facing the mirror.
  k.box(0, 1.515, 0.034, 0.961, 1.195, 0.068, wood)
  k.box(0, 1.515, 0.074, 0.85, 1.111, 0.018, 'glass:#adbfc3')
  k.box(0, 0.881, 0.183, 1.13, 0.074, 0.366, wood)
  for (const s of sides) {
    k.box(s * 0.452, 1.521, 0.077, 0.029, 1.137, 0.019, 'light:#fff9e1')
    k.cyl(s * 0.423, 1.009, 0.203, 0.04, 0.04, 0.18, s > 0 ? amber : ivory, 7)
    k.cyl(s * 0.423, 1.121, 0.203, 0.024, 0.024, 0.044, dark, 7)
  }
  k.cyl(0, 0.029, 0.94, 0.216, 0.268, 0.058, chrome, 10)
  k.cyl(0, 0.247, 0.94, 0.057, 0.057, 0.39, chrome, 8)
  k.box(0, 0.5, 0.94, 0.514, 0.116, 0.493, cloth)
  k.box(0, 0.737, 1.158, 0.513, 0.483, 0.099, cloth, 0.097)
  for (const s of sides) {
    k.box(s * 0.267, 0.588, 0.934, 0.027, 0.196, 0.269, chrome)
    k.box(s * 0.267, 0.694, 0.934, 0.074, 0.061, 0.405, cloth)
    k.box(s * 0.156, 0.282, 0.614, 0.023, 0.399, 0.027, chrome, 0.51)
  }
  k.box(0, 0.109, 0.52, 0.43, 0.035, 0.118, dark)
}

function waiting(k: Kit, cloth: string, width: number) {
  k.box(0, 0.224, 0, width - 0.12, 0.448, 0.399, dark)
  k.box(0, 0.634, -0.204, width, 0.487, 0.127, cloth, -0.11)
  for (const s of sides) k.box(s * width * 0.25, 0.47, 0.041, 0.49 * width, 0.122, 0.441, cloth)
}

export function marcJason(k: Kit) {
  lining(k, 3.616, 2.664, 4.809, '#e9e5dc', '#b0a593')
  k.at(-0.607, 0, -0.445, 0, () => waiting(k, '#554a4e', 1.563))
  for (const z of [-1.549, -3.177]) k.at(-1.766, 0, z, leftWall, () => styling(k, '#484b50', '#332f32'))
  k.at(1.201, 0, -2.518, -leftWall, () => counter(k, 1.337, '#47494e', ivory))
  // Backwash with a reclining seat and a deep ceramic bowl.
  k.box(0.481, 0.245, -3.756, 0.63, 0.49, 0.673, dark)
  k.box(0.481, 0.672, -4.067, 0.652, 0.628, 0.143, '#423b3c', -0.378)
  k.box(0.481, 0.408, -4.453, 0.371, 0.816, 0.349, chrome)
  k.cyl(0.481, 0.865, -4.453, 0.251, 0.167, 0.187, ivory, 10)
  k.cyl(0.481, 0.959, -4.453, 0.21, 0.207, 0.022, 'glass:#96acb3', 10)
  k.box(0.481, 1.024, -4.674, 0.038, 0.149, 0.14, chrome)
  k.at(-0.439, 0, -4.515, 0, () => shelves(k, 0.872, '#47494e', [ivory, dark, amber], 4))
}
