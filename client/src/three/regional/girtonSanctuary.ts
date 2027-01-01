import type { Kit } from '../kit'
import { pointed, russet, terra } from './girtonJoinery'
import { sheet } from './placeParts'
import { quad, type Hole } from './wychfieldParts'

// The sanctuary from the nave on 26 June 2018. Only the furnishings visible
// here are modelled. Represent the colours and divisions of the glass with
// small pieces of geometry rather than trying to reconstruct the artwork.
// https://commons.wikimedia.org/wiki/File:Girton_College_Chapel_Window.jpg
const ivory = 'plaster:#f4e0bf',
  timber = '#744830',
  beam = '#432c22',
  stone = 'stone:#ddc4a5',
  brass = 'metal:#c5a163'

function roundel(k: Kit, x: number, y: number, r: number) {
  k.cyl(x, y, 0.072, r, r, 0.042, stone, 12, Math.PI / 2)
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3
    k.cyl(
      x + r * 0.56 * Math.cos(a),
      y + r * 0.56 * Math.sin(a),
      0.097,
      r * 0.276,
      r * 0.276,
      0.021,
      j % 2 ? 'light:#cd776d' : 'light:#88b7cf',
      7,
      Math.PI / 2
    )
  }
  k.cyl(x, y, 0.118, r * 0.265, r * 0.265, 0.032, 'light:#ffdc86', 8, Math.PI / 2)
}

function eastGlass(k: Kit) {
  quad(k, -1.775, 1.775, 3.27, 8.65, 0.004, 'light:#e6e1cc')
  for (const i of [-1, 0, 1]) {
    const x = i * 1.13,
      high = i === 0 ? 7.63 : 7.44
    for (let j = 0; j < 6; j++)
      for (const s of [-1, 1]) {
        const a = x + s * 0.444,
          b = 3.46 + j * 0.41
        k.box(a, b, 0.033, 0.092, 0.386, 0.033, (j + i) % 2 ? 'light:#aa7781' : 'light:#7394b3')
        for (const t of [-1, 1])
          k.box(x + s * 0.243, b + 0.112, 0.055, 0.574, 0.015, 0.021, '#806e58', 0, 0, t * 0.713)
      }
    const robe = ['light:#a75853', 'light:#87a9c2', 'light:#8ea587'][i + 1]
    sheet(
      k,
      [
        [x - 0.28, 3.53, 0.086],
        [x + 0.29, 3.53, 0.086],
        [x + 0.148, 5.19, 0.086],
        [x - 0.17, 5.19, 0.086],
      ],
      robe
    )
    const border = ['light:#853e4a', 'light:#476fa0', 'light:#547266'][i + 1]
    for (const s of [-1, 1]) {
      sheet(
        k,
        [
          [x, 5.18, 0.109],
          [x + s * 0.18, 5.22, 0.109],
          [x + s * 0.282, 4.73, 0.109],
          [x, 4.36, 0.109],
        ],
        border
      )
      sheet(
        k,
        [
          [x + s * 0.109, 4.32, 0.113],
          [x + s * 0.21, 3.591, 0.113],
          [x + s * 0.04, 3.621, 0.113],
        ],
        'light:#eece89'
      )
      k.box(x + s * 0.158, 4.746, 0.139, 0.039, 0.471, 0.019, 'light:#ead9b3', 0, 0, -s * 0.612)
      roundel(k, x + s * 0.222, 6.517, 0.129)
    }
    k.cyl(x, 5.252, 0.111, 0.061, 0.099, 0.227, 'light:#d49e6b', 8)
    k.box(x, 4.47, 0.125, 0.047, 1.34, 0.021, 'light:#dbab60', 0, 0, -0.134 + i * 0.111)
    k.cyl(x, 5.47, 0.093, 0.233, 0.233, 0.049, 'light:#edc36e', 12, Math.PI / 2)
    k.cyl(x, 5.421, 0.124, 0.129, 0.129, 0.023, 'light:#c49074', 10, Math.PI / 2)
    for (const y of [3.72, 4.48, 5.28, 5.98]) k.box(x, y, 0.144, 1.026, 0.021, 0.028, '#5a524b')
    pointed(k, x, 5.83, 1.012, 0.517, stone, 0.089, 0.166, false)
    for (const s of [-1, 1]) {
      pointed(k, x + s * 0.235, 6.62, 0.427, 0.294, stone, 0.059, 0.142, false)
      k.box(x + s * 0.549, (3.27 + high) / 2, 0.108, 0.092, high - 3.27, 0.206, stone)
    }
    k.box(x, 6.517, 0.131, 0.071, 0.619, 0.103, stone)
    roundel(k, x, i === 0 ? 7.768 : 7.16, i === 0 ? 0.468 : 0.201)
  }
  for (const s of [-1, 1]) k.box(s * 1.77, 4.968, 0.113, 0.174, 3.43, 0.264, stone)
  pointed(k, 0, 6.59, 3.55, 2.061, stone, 0.209, 0.171, ivory)
  k.box(0, 3.209, 0.144, 3.83, 0.149, 0.279, stone)
}

// The lower part of the east wall has a warm woven hanging and panelling.
// The altar stands clear of that wall under the three lights.
function altar(k: Kit) {
  k.box(0, 1.873, 0.054, 3.439, 2.53, 0.069, '#b88a59')
  for (const x of [-1.135, 0, 1.135])
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        k.box(x + s * 0.272, 1.901 + t * 0.59, 0.099, 0.028, 1.292, 0.017, '#e4bd84', 0, 0, s * t * 0.431)
  for (const s of [-1, 1]) {
    k.box(s * 2.698, 1.809, 0.042, 0.71, 0.533, 0.093, beam)
    k.box(s * 1.019, 0.58, 1.42, 0.131, 0.911, 0.622, timber)
    k.cyl(s * 0.916, 1.168, 1.196, 0.041, 0.137, 0.172, brass, 8)
    k.cyl(s * 0.916, 1.37, 1.196, 0.038, 0.038, 0.271, '#ebddc1', 8)
  }
  k.box(0, 1.033, 1.439, 2.497, 0.138, 0.911, timber)
  k.box(0, 1.115, 1.448, 1.73, 0.024, 0.973, '#fff7e1')
  k.box(0, 0.742, 1.928, 1.73, 0.746, 0.024, '#eee6cd')
  k.box(0, 1.404, 1.211, 0.036, 0.591, 0.044, brass)
  k.box(0, 1.508, 1.211, 0.338, 0.046, 0.046, brass)
}

// +Z points back towards the nave. Both pitched linings sit below the
// external clay slopes. Repeated ribs are set out from the chancel arch.
export function sanctuary(k: Kit) {
  quad(k, -3.64, 3.64, 0, 6.89, 0, ivory)
  sheet(
    k,
    [
      [-3.64, 6.89, 0],
      [3.64, 6.89, 0],
      [0, 10.56, 0],
    ],
    ivory
  )
  eastGlass(k)
  altar(k)
  k.box(0, 0.083, 1.629, 7.15, 0.167, 3.252, 'flags:#c2ae8f')
  k.box(0, 0.055, 3.35, 7.15, 0.115, 0.387, 'stone:#a38b77')
  for (const s of [-1, 1]) {
    k.box(s * 3.61, 3.519, 1.495, 0.163, 7.041, 3.24, ivory)
    k.box(s * 3.476, 0.872, 1.507, 0.173, 1.463, 3.147, timber)
    k.box(s * 3.354, 1.624, 1.543, 0.246, 0.141, 3.27, beam)
    for (let j = 0; j < 9; j++) k.box(s * 3.36, 0.863, j * 0.354 + 0.145, 0.112, 1.328, 0.08, beam)
    k.box(s * 1.814, 8.72, 1.54, 5.193, 0.132, 3.17, timber, 0, 0, -s * 0.785)
    k.box(s * 2.18, 9.26, 12.254, 5.934, 0.182, 18.49, timber, 0, 0, -s * 0.742)
    for (const z of [0.239, 1.463, 2.81])
      k.box(s * 1.782, 8.544, z, 5.108, 0.171, 0.147, beam, 0, 0, -s * 0.785)
    for (let i = 0; i < 6; i++)
      k.box(s * 2.15, 9.123, 4.13 + i * 3.02, 5.976, 0.252, 0.224, beam, 0, 0, -s * 0.742)
    k.box(s * 3.82, 3.17, 3.059, 0.64, 6.345, 0.47, russet)
  }
  k.at(0, 0, 3.121, 0, () => pointed(k, 0, 6.235, 7.092, 3.813, russet, 0.39, 0.014, false))
}

// Thin side panes keep the sightline to the altar from Campbell Court.
// The surrounding building footprint and all door restrictions remain.
export function naveLight(k: Kit, { l, r, y, Y }: Hole) {
  const w = (r - l) / 3
  quad(k, l, r, y, Y, -0.254, 'plateGlass:#94a6ad')
  for (let i = 0; i < 3; i++) {
    const x = l + w * (i + 0.5)
    pointed(k, x, Y - 0.412, w - 0.116, 0.375, terra, 0.101)
    k.box(x, (Y + y) / 2, -0.217, 0.022, Y - y, 0.023, '#534e49')
  }
  for (let i = 0; i <= 3; i++) k.box(l + w * i, (y + Y) / 2, -0.109, 0.136, Y - y, 0.319, terra)
  for (let j = 1; j < 7; j++) k.box((l + r) / 2, y + ((Y - y) * j) / 7, -0.21, r - l, 0.017, 0.029, '#584f46')
  k.box((l + r) / 2, y - 0.08, 0, r - l + 0.27, 0.156, 0.373, terra)
}
