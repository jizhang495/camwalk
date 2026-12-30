import { sheet } from './blocks/botolphMasonry'
import type { Kit } from './kit'

const white = '#f4f0e5'
const grey = '#ada799'
const leather = '#e6daca'
const steel = 'metal:#979992'
const sides = [-1, 1]

// Philip Helliar's salon photographs show cream wire-backed chairs,
// white tables and pairs of framed mirrors beside the recessed entrance.
function station(k: Kit) {
  k.box(0, 1.637, 0.036, 0.714, 1.064, 0.074, white)
  k.box(0, 1.637, 0.078, 0.57, 0.933, 0.011, 'glass:#93a1a2')
  k.box(0, 0.927, 0.216, 0.92, 0.083, 0.433, white)
  k.box(0, 0.974, 0.216, 0.92, 0.012, 0.433, 'enamel:#b9cac3')
  k.cyl(-0.274, 1.04, 0.21, 0.054, 0.054, 0.194, '#242422', 8, 0, 0, Math.PI / 2)
  k.box(-0.229, 1.002, 0.313, 0.045, 0.043, 0.154, '#242422')
  k.cyl(0, 0.363, 0.867, 0.036, 0.036, 0.465, steel, 8)
  k.box(0, 0.589, 0.859, 0.51, 0.086, 0.418, leather)
  k.box(0, 0.806, 1.086, 0.492, 0.404, 0.076, leather, 0.172)
  for (const s of sides) {
    k.box(s * 0.416, 0.506, 0.22, 0.072, 0.787, 0.382, white)
    k.box(0, 0.145, 0.867, 0.636, 0.046, 0.045, steel, 0, (s * Math.PI) / 4)
    k.box(s * 0.259, 0.784, 0.856, 0.05, 0.061, 0.407, leather)
    k.box(s * 0.259, 0.678, 0.665, 0.025, 0.159, 0.026, steel)
  }
  for (let i = -3; i <= 3; i++) k.box(i * 0.069, 0.798, 1.129, 0.012, 0.412, 0.012, steel, 0.172)
}

// Glass shelves with short runs of shampoos, boxed tints and pump bottles.
function stock(k: Kit, x: number) {
  const finishes = ['#28292e', '#92a7b5', '#d894a4', '#dcdac3', '#355053']
  k.box(x, 1.63, -4.648, 0.848, 1.84, 0.1, '#797367')
  for (let j = 0; j < 4; j++) {
    const y = 0.846 + 0.411 * j
    k.box(x, y, -4.526, 0.85, 0.031, 0.229, 'enamel:#bdc5ba')
    for (let i = 0; i < 6; i++) {
      const u = x + (i - 2.5) * 0.12
      const h = 0.159 + 0.043 * ((i + j) % 3)
      const colour = finishes[(j * 2 + Math.floor(i / 2)) % finishes.length]
      if (j === 1) k.box(u, y + h / 2 + 0.016, -4.483, 0.101, h, 0.087, colour)
      else {
        k.cyl(u, y + h / 2 + 0.016, -4.48, 0.042, 0.042, h, colour, 6)
        k.cyl(u, y + h + 0.039, -4.48, 0.023, 0.023, 0.047, j === 2 ? steel : white, 6)
      }
    }
  }
}

function wash(k: Kit, x: number) {
  k.box(x, 0.464, -3.58, 0.754, 0.694, 0.768, leather)
  k.box(x, 0.987, -3.99, 0.642, 0.605, 0.177, leather, -0.201)
  for (const s of sides) k.box(x + s * 0.325, 0.719, -3.556, 0.127, 0.541, 0.721, white)
  k.box(x, 0.648, -4.308, 0.398, 1.06, 0.433, white)
  k.ball(x, 1.24, -4.234, 0.338, 0.135, 0.297, white)
  k.ball(x, 1.325, -4.214, 0.266, 0.061, 0.222, '#c2beb7')
  k.box(x, 1.321, -3.964, 0.194, 0.059, 0.089, '#333133')
  k.box(x + 0.11, 1.405, -4.441, 0.028, 0.154, 0.04, steel)
  k.box(x + 0.11, 1.473, -4.389, 0.028, 0.026, 0.141, steel)
}

export function helliarRoom(k: Kit, w: number) {
  // The party line angles in towards the back counter. Trim the boards
  // individually to avoid extending into the Chop House at the west.
  const mid = w / 2,
    right = w - 0.45
  const west = (z: number) => 0.741 - z * 0.257
  const back = -4.76
  for (let i = 0; i < 20; i++) {
    const z = (back * i) / 20
    const v = z + back / 20
    const tint = ['#816147', '#876750', '#775d4a', '#917359'][i % 4]
    sheet(
      k,
      [west(z), 0.118, z],
      [right, 0.118, z],
      [right, 0.118, v],
      [west(v), 0.118, v],
      'weatheredOak:' + tint
    )
  }
  sheet(k, [west(back), 3.274, back], [right, 3.274, back], [right, 3.274, 0], [west(0), 3.274, 0], white)
  k.box((west(back) + right) / 2, 1.656, back, right - west(back), 3.29, 0.119, grey)
  k.box(right, 1.656, back / 2, 0.118, 3.29, -back, grey)
  k.at(west(back / 2), 0, back / 2, -Math.atan(0.257), () => {
    k.box(0, 1.656, 0, 0.118, 3.29, 4.95, grey)
    k.box(0, 0.212, 0, 0.162, 0.19, 4.95, white)
  })
  k.box(right, 0.212, back / 2, 0.162, 0.19, -back, white)
  k.box((west(0) + right) / 2, 3.223, -0.145, right - west(0), 0.122, 0.29, white)
  for (const s of sides) {
    const window = s < 0 ? 1.58 : w - 1.58
    k.box(window, 0.508, -0.145, 1.352, 0.992, 0.296, white)
    k.box(window, 0.998, -0.163, 1.376, 0.049, 0.363, white)
    for (const side of sides) k.box(window + side * 0.583, 2.093, -0.126, 0.092, 2.21, 0.305, white)
    k.box(window, 3.076, -0.14, 1.258, 0.42, 0.298, '#b8ad9f')
    k.box(mid + s * 1.526, 1.671, -0.163, 1.936, 3.218, 0.294, grey)
    k.box(mid + s * 1.526, 0.218, -0.179, 1.936, 0.2, 0.302, white)
    k.box(mid + s * 0.551, 1.661, -0.532, 0.116, 3.284, 0.52, grey)
    k.at(mid + s * 1.121, 0, -0.31, Math.PI, () => station(k))
    k.at(s < 0 ? 1.416 : right - 0.064, 0, -2.341, s < 0 ? Math.PI / 2 - 0.252 : -Math.PI / 2, () => {
      for (const x of [-0.496, 0.496]) k.at(x, 0, 0, 0, () => station(k))
    })
  }
  // The white backwash chair and retail alcove sit beside a brick pier.
  wash(k, 3.31)
  wash(k, 7.38)
  stock(k, 2.508)
  stock(k, 6.45)
  k.box(3.93, 1.668, -4.57, 0.341, 3.233, 0.364, 'stock:#d0af83:#927961:0.8')
  k.box(5.052, 1.31, -4.674, 1.063, 2.404, 0.193, white)
  k.box(5.052, 1.28, -4.56, 0.893, 2.293, 0.05, grey)
  // Fluted reception counter, a glass top and pink lilies.
  k.box(4.958, 0.65, -3.267, 1.651, 1.062, 0.581, white)
  for (let i = -6; i <= 6; i++) k.box(4.958 + i * 0.124, 0.66, -2.973, 0.009, 1.032, 0.008, '#a49a89')
  k.box(4.958, 1.196, -3.267, 1.714, 0.041, 0.663, 'enamel:#a4b3af')
  k.cyl(4.381, 1.38, -3.143, 0.087, 0.087, 0.329, 'enamel:#778e89', 8)
  for (const i of [-1, 0, 1]) {
    const x = 4.381 + i * 0.159,
      y = 1.896 - 0.112 * Math.abs(i)
    k.rod(4.381, 1.496, -3.146, x, y, -3.146, 0.012, '#425e31', 5)
    for (const s of sides) k.box(x + s * 0.031, y, -3.146, 0.055, 0.139, 0.062, '#e18fa1', 0, 0, -s * 0.461)
  }
  for (const z of [-1.67, -3.71]) {
    k.box(5.16, 3.192, z, 6.814, 0.024, 0.031, steel)
    for (let i = 0; i < 6; i++) {
      const x = 2.26 + i * 1.181
      k.cyl(x, 3.153, z, 0.056, 0.056, 0.076, steel, 8)
      k.cyl(x, 3.112, z, 0.051, 0.051, 0.012, '!#ffe5b4', 8)
    }
  }
}
