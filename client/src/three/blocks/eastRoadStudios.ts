import type { Kit } from '../kit'
import { counter, lining } from './displayJoinery'

const black = '#201f22',
  cream = '#efe2c8',
  chrome = 'metal:#c0c0b9',
  brass = 'metal:#cd9d53',
  wine = '#79212e'

// The chair can swivel on its hydraulic base. Its open footrest faces
// the mirror and ledge at z = 0.
function station(k: Kit, leather: string, wood: string, yaw: number) {
  k.box(0, 1.524, 0.043, 1.097, 1.263, 0.086, wood)
  k.box(0, 1.524, 0.094, 0.969, 1.151, 0.026, 'glass:#93a4a4')
  for (const s of [-1, 1]) k.box(s * 0.503, 1.535, 0.111, 0.022, 1.143, 0.028, 'light:#ffefcc')
  k.box(0, 0.902, 0.192, 1.315, 0.074, 0.384, wood)
  for (const s of [-1, 1]) {
    k.box(s * 0.529, 0.435, 0.142, 0.247, 0.87, 0.284, wood)
    for (let j = 0; j < 3; j++) {
      const x = s * (0.285 + j * 0.13)
      const h = 0.134 + 0.041 * j
      k.cyl(x, 0.939 + h / 2, 0.229, 0.044, 0.048, h, [cream, '#916343', '#225863'][j], 7)
      k.cyl(x, 0.965 + h, 0.229, 0.021, 0.023, 0.052, black, 6)
    }
  }
  k.at(0, 0, 1.054, yaw, () => {
    k.cyl(0, 0.04, 0, 0.214, 0.319, 0.08, chrome, 12)
    k.cyl(0, 0.272, 0, 0.072, 0.103, 0.4, chrome, 8)
    k.box(0, 0.535, 0, 0.585, 0.144, 0.598, leather)
    k.box(0, 0.837, 0.268, 0.58, 0.52, 0.149, leather, 0.134)
    k.box(0, 1.12, 0.325, 0.099, 0.164, 0.041, chrome)
    k.box(0, 1.198, 0.309, 0.323, 0.161, 0.154, leather)
    for (const s of [-1, 1]) {
      k.box(s * 0.314, 0.621, 0, 0.051, 0.255, 0.34, chrome)
      k.box(s * 0.314, 0.773, 0, 0.11, 0.086, 0.494, leather)
      k.rod(s * 0.19, 0.5, -0.236, s * 0.19, 0.188, -0.532, 0.022, chrome, 6)
    }
    k.box(0, 0.182, -0.536, 0.474, 0.05, 0.185, black)
  })
}

// Peppy's, Batim House. Two chairs down the left wall with the waiting
// bench under the front window. Wash basin positions are estimated.
export function peppy(k: Kit) {
  lining(k, 4.73, 2.87, 7.84, '#d4c9b8', '#827d74')
  for (const [z, turn] of [
    [-2.578, 0.42],
    [-4.623, -0.153],
  ])
    k.at(-2.323, 0, z, Math.PI / 2, () => station(k, wine, '#51352d', turn))
  k.box(-0.768, 0.237, -0.509, 2.42, 0.474, 0.532, black)
  k.box(-0.768, 0.704, -0.286, 2.427, 0.49, 0.101, '#432126')
  for (let j = -1; j <= 1; j++) k.box(-0.768 + j * 0.805, 0.711, -0.351, 0.791, 0.445, 0.07, wine)
  k.at(1.843, 0, -3.268, -Math.PI / 2, () => counter(k, 1.638, '#57262e', cream))
  // Product shelves over the wash stations, with a towel cupboard beside them.
  k.box(1.598, 1.11, -7.478, 1.06, 2.22, 0.551, '#583c30')
  for (const s of [-1, 1]) {
    k.box(1.598 + s * 0.258, 1.16, -7.19, 0.489, 2.034, 0.042, 'wood:#875a43')
    k.box(1.598 + s * 0.076, 1.098, -7.149, 0.028, 0.246, 0.045, brass)
  }
  for (const y of [1.47, 1.952]) {
    k.box(-0.52, y, -7.623, 2.895, 0.043, 0.277, black)
    for (let i = 0; i < 12; i++) {
      const x = -1.816 + 0.224 * i
      const h = 0.187 + (i % 3) * 0.039
      k.box(x, y + 0.022 + h / 2, -7.61, 0.133, h, 0.113, [cream, wine, black][Math.floor(i / 4)])
      k.box(x, y + 0.037 + h, -7.61, 0.059, 0.033, 0.075, brass)
    }
  }
  for (const x of [-1.28, 0.318]) {
    k.cyl(x, 0.454, -7.14, 0.216, 0.179, 0.908, black, 8)
    k.cyl(x, 0.99, -7.14, 0.354, 0.191, 0.216, cream, 10)
    k.cyl(x, 1.101, -7.14, 0.295, 0.287, 0.011, '#859399', 10)
    k.rod(x, 1.086, -7.456, x, 1.255, -7.307, 0.028, chrome)
  }
}
