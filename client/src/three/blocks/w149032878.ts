import type { Kit } from '../kit'
import { pendant, tearoom } from './fitzbilliesTearoom'
import type { BuildingDetail } from './types'
import { sash } from './trumpingtonSashes'

// 52 Trumpington Street. The original café frontage with separate house
// entrance, curved transom and paired, glazed display cases under the blind.
// https://www.fitzbillies.com/cdn/shop/files/trumpington.jpg
const oak = '#553729',
  brass = 'metal:#b9864a',
  gilt = '#edd09a',
  glass = 'plateGlass:#b8c2be'

function windowDisplay(k: Kit, s: number) {
  const x = 0.55 + s * 1.761
  k.box(x, 0.27, -0.118, 2.234, 0.54, 0.774, oak)
  k.box(x, 0.266, 0.275, 2.011, 0.305, 0.041, '#6b4835')
  k.box(x, 0.534, 0.235, 2.247, 0.083, 0.339, oak)
  k.box(x, 0.661, -0.107, 2.222, 0.212, 0.653, '#795338')
  k.box(x, 0.768, -0.098, 2.237, 0.045, 0.692, oak)
  k.box(x, 1.926, 0.208, 2.212, 2.298, 0.007, glass)
  k.sign(x, 0.652, 0.224, 1.746, 0.166, 'E. & A. MASON', 'transparent', gilt, 0, {
    border: false,
    tracking: 0.16,
  })
  k.sign(x, 1.103, 0.219, 0.919, 0.25, s < 0 ? 'CAFE' : 'CAKES', 'transparent', '#edbf76', 0, {
    border: false,
    font: 'Arial',
    weight: 900,
    height: 0.98,
    raised: true,
  })
  // Three staggered lamps hang inside each window, following the curve above.
  for (let i = 0; i < 3; i++) pendant(k, x + s * (0.619 - 0.526 * i), 1.79 + 0.307 * i, -0.032)
  const cake = x - s * 0.667
  const porcelain = '#fff0d6'
  k.cyl(cake, 0.905, -0.066, 0.035, 0.083, 0.231, porcelain)
  k.cyl(cake, 1.029, -0.066, 0.217, 0.217, 0.019, porcelain)
  for (let i = 0; i < 3; i++) {
    const r = 0.176 - 0.033 * i
    k.cyl(cake, 1.107 + i * 0.137, -0.066, r, r, 0.137, porcelain)
    k.cyl(cake, 1.055 + i * 0.137, -0.066, r + 0.004, r + 0.004, 0.027, s < 0 ? '#ebb7ab' : '#b7d7c2')
  }
  // A tray of glazed buns, and a framed card at the far end of the sill.
  k.box(x, 0.806, -0.041, 0.65, 0.031, 0.414, brass)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const u = x + 0.155 * i - 0.232,
        z = 0.048 - j * 0.173
      k.ball(u, 0.858, z, 0.076, 0.055, 0.078, j ? '#d69249' : '#b86a2f')
      k.cyl(u, 0.902, z, 0.037, 0.037, 0.009, '#803b1e', 8)
    }
  k.box(x + s * 0.776, 1.113, -0.162, 0.478, 0.657, 0.048, oak, -0.134)
  k.box(x + s * 0.776, 1.113, -0.133, 0.418, 0.596, 0.016, '#efddb8', -0.134)
  for (let i = 0; i < 5; i++)
    k.box(x + s * 0.776, 1.284 - i * 0.075, -0.144 + i * 0.01, i === 0 ? 0.159 : 0.287, 0.017, 0.008, '#865a3b')
}

export default {
  id: 'w149032878',
  shopOpenings: [{ from: [37.72, 210.45], to: [40.46, 217.1], head: 3.06, span: [0.17, 0.98] }],
  name: 'Fitzbillies · 52 Trumpington Street',
  view: [30.82, 217.01, 39.09, 213.775, 3.58],
  eaves: 8.5,
  wall: 'stock:#d6c1a1',
  facade(k, { x, w, z }) {
    if (x > 40 || z < 213 || z > 215 || w < 7) return false
    k.box(0, 8.42, 0.097, w, 0.129, 0.246, 'stock:#d4c1a7')
    for (const u of [-1.338, 1.154]) {
      sash(k, u, 4.888, 0.92, 1.427)
      sash(k, u, 7.012, 0.93, 1.555)
    }
    k.rod(-w / 2 + 0.086, 0, 0.103, -w / 2 + 0.086, 8.41, 0.103, 0.064, 'metal:#292622')
    tearoom(k)
    k.box(0, -0.185, 0.069, w, 0.37, 0.294, oak)
    k.box(-2.948, 1.507, 0.031, 1.238, 3.078, 0.141, oak)
    k.box(3.516, 1.516, 0.039, 0.149, 3.073, 0.142, oak)
    k.box(0, 3.368, 0.166, w, 0.633, 0.345, oak)
    k.box(0, 3.723, 0.168, w, 0.096, 0.473, '#3c281c')
    k.sign(0, 3.356, 0.346, 3.919, 0.556, 'Fitzbillies', oak, gilt, 0, {
      font: '"Segoe Script", "Brush Script MT", cursive',
      height: 0.932,
      border: false,
    })
    for (const s of [-1, 1])
      k.sign(s * 2.599, 3.355, 0.347, 0.728, 0.438, '52', oak, gilt, 0, { border: false })
    for (const u of [-w / 2 + 0.146, -2.37, -0.062, 1.183, w / 2 - 0.146]) {
      k.box(u, 1.516, 0.202, 0.133, 3.065, 0.235, oak)
      k.box(u, 0.21, 0.221, 0.194, 0.456, 0.296, oak)
    }
    k.box(-2.938, 1.277, 0.182, 1.019, 2.553, 0.122, oak)
    k.box(-2.938, 1.422, 0.251, 0.686, 1.391, 0.042, '#6f4b36')
    k.box(-2.938, 0.841, 0.292, 0.44, 0.081, 0.066, brass)
    k.box(-2.938, 2.806, 0.186, 1.015, 0.478, 0.121, 'glass:#745b46')
    for (const u of [-3.211, -2.938, -2.665]) k.box(u, 2.811, 0.253, 0.028, 0.463, 0.056, oak)
    for (const s of [-1, 1]) windowDisplay(k, s)
    // Rolled blind, traced arch across the glazing, and fanlight bars.
    k.rod(-w / 2 + 0.07, 3.779, 0.42, w / 2 - 0.07, 3.779, 0.42, 0.071, '#342b24')
    const top = (u: number) => 1.183 + 1.719 * Math.sqrt(Math.max(0, 1 - u * u))
    for (let i = 0; i < 24; i++) {
      const a = -1 + i / 12,
        b = a + 1 / 12
      k.rod(0.55 + 2.867 * a, top(a), 0.245, 0.55 + 2.867 * b, top(b), 0.245, 0.019, brass)
      if (i % 2 === 0) k.rod(0.55 + 2.867 * a, top(a), 0.241, 0.55 + 2.867 * a, 3.064, 0.241, 0.018, oak)
    }
    // The closed leaf, including its fanlight, shares one pane on both sides.
    k.box(0.55, 1.781, 0.175, 1.147, 2.56, 0.007, glass)
    k.box(0.55, 0.296, 0.175, 1.132, 0.486, 0.105, oak)
    k.box(0.55, 0.359, 0.241, 0.834, 0.201, 0.042, '#704735')
    k.box(0.55, 0.175, 0.234, 0.933, 0.17, 0.025, 'metal:#cbb595')
    for (const s of [-1, 1]) k.box(0.55 + s * 0.512, 1.462, 0.175, 0.127, 2.31, 0.109, oak)
    for (const y of [0.528, 2.266, 2.496, 2.712]) k.box(0.55, y, 0.177, 1.139, 0.063, 0.128, oak)
    k.box(0.55, 2.606, 0.175, 1.126, 0.17, 0.105, oak)
    for (let i = -2; i <= 2; i++) k.box(0.55 + i * 0.155, 2.38, 0.175, 0.029, 0.229, 0.068, oak)
    const crest = (i: number) => 1.814 + 0.103 * Math.cos((i * Math.PI) / 6)
    for (let i = -6; i < 6; i++)
      k.rod(0.55 + i * 0.08, crest(i), 0.201, 0.63 + i * 0.08, crest(i + 1), 0.201, 0.028, oak)
    for (const y of [0.932, 1.408]) k.rod(0.972, y, 0.22, 0.972, y, 0.326, 0.017, brass)
    k.rod(0.972, 0.902, 0.326, 0.972, 1.438, 0.326, 0.023, brass)
    k.box(0.55, -0.055, 0.232, 1.196, 0.272, 0.472, 'honedStone:#c7b598')
    return true
  },
} satisfies BuildingDetail
