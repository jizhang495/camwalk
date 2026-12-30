import type { Kit } from '../kit'
import { bistro, counter, lining } from './displayJoinery'

// Display depth and furniture positions behind the two Downing Street bars
// are estimates. Set the optics high enough to read over the window rails.
const brass = 'metal:#c2a467'
const black = '#312825'
const spirit = ['#8b3d25', '#abbcac', '#375549', '#daa44f', '#8c4956']

function backBar(k: Kit, w: number, front: string, seat: string) {
  k.box(0, 1.43, -1.799, w, 2.32, 0.1, black)
  for (const s of [-1, 1]) {
    const x = s * w * 0.326
    k.box(x, 1.839, -1.724, w * 0.281, 1.31, 0.038, '#645246')
    for (let i = 0; i < 3; i++) {
      const y = 1.172 + i * 0.465
      k.box(x, y, -1.577, w * 0.306, 0.047, 0.323, brass)
      k.box(x, y - 0.031, -1.508, w * 0.288, 0.02, 0.037, '!#ffd892')
      for (let j = 0; j < 7; j++) {
        const u = x + (j - 3) * w * 0.039
        const colour = spirit[(j + s * i + 4) % spirit.length]
        const h = 0.195 + ((i + j) % 4) * 0.022
        k.box(u, y + 0.024 + h / 2, -1.552, 0.111, h, 0.114, colour)
        k.box(u, y + h + 0.071, -1.552, 0.048, 0.094, 0.048, colour)
        k.box(u, y + 0.134, -1.49, 0.095, 0.087, 0.014, '#e8d8b7')
      }
    }
  }
  counter(k, w, front, '#ae835b')
  for (const s of [-1, 1]) {
    k.cyl(s * 0.218, 1.128, 0, 0.031, 0.031, 0.38, brass, 8)
    k.cyl(s * 0.218, 1.322, 0.091, 0.081, 0.081, 0.177, brass, 8, Math.PI / 2)
    k.box(s * 0.218, 1.402, 0.012, 0.026, 0.224, 0.034, black, -0.224)
  }
  for (const i of [-2, -1, 1, 2]) {
    const x = i * w * 0.19
    k.cyl(x, 0.056, 0.792, 0.112, 0.221, 0.112, black, 8)
    k.cyl(x, 0.37, 0.792, 0.046, 0.056, 0.623, brass, 8)
    k.cyl(x, 0.676, 0.792, 0.207, 0.19, 0.112, seat, 10)
  }
}

// The lounge occupies the wider windows beyond the lower, awninged range.
export function revolution(k: Kit) {
  // Keep the floor behind the kickplates and clear of the sloping pavement.
  k.at(0, 0.11, 0, 0, () => revolutionLounge(k))
}

function revolutionLounge(k: Kit) {
  k.at(15.828, 0.06, 0, 0, () => lining(k, 31.264, 2.97, 5.64, 'brick:#905b47', 'honedStone:#624c42'))
  k.at(10.58, 0.06, -3.638, 0, () => backBar(k, 7.76, '#235a57', '#ae7346'))
  k.sign(10.58, 2.036, -5.211, 2.164, 0.512, 'RƎVOLUTION', 'transparent', '#f5cb8d')
  k.at(2.69, 0.06, -3.338, 0, () => counter(k, 2.688, '#23403c', '#bd9363'))
  // A book of menus and warm downlights pick out the host stand.
  k.box(2.69, 0.826, -3.01, 2.631, 0.047, 0.036, brass)
  k.box(1.856, 1.036, -3.339, 0.433, 0.057, 0.342, black, 0, 0.176)
  k.box(1.856, 1.07, -3.339, 0.405, 0.013, 0.325, '#f5e1b3', 0, 0.176)
  for (const x of [1.51, 3.78]) {
    k.box(x, 2.576, -3.313, 0.018, 0.908, 0.018, brass)
    k.cyl(x, 2.113, -3.313, 0.073, 0.229, 0.223, brass, 10)
    k.cyl(x, 1.998, -3.313, 0.21, 0.21, 0.019, '!#ffe0ae', 10)
    k.box(x, 1.607, -5.507, 1.726, 1.681, 0.109, brass)
    k.box(x, 1.607, -5.433, 1.623, 1.579, 0.056, '#203231')
    k.sign(x, 2.11, -5.397, 1.45, 0.29, x < 2 ? 'Cocktails' : 'Food', 'transparent', '#ffddae')
    for (let j = 0; j < 5; j++) {
      k.box(x - 0.147, 1.833 - 0.193 * j, -5.397, 0.984 - 0.124 * (j % 3), 0.037, 0.021, '#e8d4b2')
      k.box(x + 0.54, 1.833 - 0.193 * j, -5.397, 0.181, 0.037, 0.021, '#dbae68')
    }
  }
  for (const x of [16.41, 19.74, 23.98, 28.22]) {
    k.box(x, 1.626, -5.51, 1.433, 1.776, 0.124, brass)
    k.box(x, 1.626, -5.427, 1.332, 1.655, 0.056, 'glass:#68767a')
  }
  for (const x of [5.17, 15.182, 19.76, 22.29, 24.79, 27.29, 29.79]) {
    const seat = x < 17 ? '#844937' : '#984537'
    k.at(x, 0.06, -1.17, x % 0.8, () => bistro(k, '#b98757', seat))
    if (x > 17) {
      k.box(x, 0.296, -4.911, 2.463, 0.472, 0.811, black)
      k.box(x, 0.593, -4.873, 2.448, 0.145, 0.72, seat)
      k.box(x, 0.947, -5.228, 2.454, 0.963, 0.219, seat)
      k.box(x, 0.42, -3.928, 0.114, 0.721, 0.114, black)
      k.box(x, 0.812, -3.928, 1.419, 0.073, 0.732, '#b68958')
      k.box(x, 1.006, -4.106, 0.221, 0.314, 0.064, '#e5ccb0', 0, -0.182)
      k.cyl(x + 0.392, 0.958, -3.891, 0.055, 0.041, 0.217, '#b77334', 8)
      k.cyl(x + 0.392, 1.069, -3.891, 0.055, 0.056, 0.018, '#f9e4b3', 8)
    }
    k.box(x, 2.592, -1.17, 0.018, 0.876, 0.018, black)
    k.cyl(x, 2.132, -1.17, 0.075, 0.218, 0.214, brass, 10)
    k.cyl(x, 2.019, -1.17, 0.206, 0.206, 0.018, '!#ffe0ae', 10)
  }
}

// Bar -OH occupies the eastern arches, separate from the central hotel
// portico. The cocktail counter and theatrical lighting are illustrative.
export function barOH(k: Kit) {
  lining(k, 10.53, 4.72, 5.74, '#442642', '#483035')
  k.at(0, 0, -3.793, 0, () => backBar(k, 5.96, '#382635', '#bf6271'))
  k.sign(0, 1.937, -5.49, 1.941, 0.58, 'Bar -OH', '#382635', '#ffb49e')
  k.box(0, 0.873, -3.456, 5.904, 0.033, 0.047, '!#fa9c86')
  for (let j = -8; j <= 8; j++) k.box(j * 0.35, 0.467, -3.467, 0.033, 0.746, 0.046, brass)
  for (const s of [-1, 1]) {
    const x = s * 3.893
    k.at(x, 0, -1.466, -s * 0.48, () => {
      bistro(k, '#a27357', '#92475b')
      k.cyl(-0.124, 0.814, 0, 0.013, 0.014, 0.127, brass, 6)
      k.cyl(-0.124, 0.931, 0, 0.088, 0.019, 0.113, '#eb7d75', 8)
      k.cyl(-0.168, 0.993, 0, 0.041, 0.041, 0.019, '#d4bc4b', 8, Math.PI / 2)
    })
    // A high-backed booth around the corner from each window table.
    k.at(5.144 * s, 0, -3.985, (-s * Math.PI) / 2, () => {
      k.box(0, 0.25, 0.381, 2.659, 0.5, 0.766, '#71324d')
      for (let j = -4; j <= 4; j++) k.box(j * 0.292, 1.039, 0.154, 0.279, 1.118, 0.215, '#98405c', -0.075)
      k.box(0, 1.62, 0.136, 2.661, 0.046, 0.061, brass)
      k.cyl(0, 0.377, 1.106, 0.044, 0.142, 0.754, brass, 8)
      k.box(0, 0.79, 1.106, 1.367, 0.072, 0.613, '#ba8664')
      for (const j of [-1, 0, 1]) {
        k.box(j * 0.937, 2.407, 0.037, 0.722, 1.26, 0.129, brass)
        k.box(j * 0.937, 2.407, 0.114, 0.663, 1.201, 0.045, 'glass:#965576')
        k.box(j * 0.937, 2.407, 0.163, 0.049, 0.967, 0.064, '!#f88a92')
      }
    })
    for (let i = 0; i < 3; i++) {
      const u = x + (i - 1) * 0.486
      const h = 2.032 + i * 0.321
      k.box(u, 4.72 - h / 2, -1.398, 0.018, h, 0.018, brass)
      k.ball(u, 4.62 - h, -1.398, 0.136, 0.136, 0.136, i === 1 ? '!#ffa393' : '!#ffdfa8')
    }
    k.box(s * 4.62, 1.796, -5.604, 0.849, 3.266, 0.138, '#65314d')
    for (let i = -1; i <= 1; i++) k.box(s * 4.62 + i * 0.284, 1.77, -5.473, 0.032, 3.098, 0.095, brass)
  }
}
