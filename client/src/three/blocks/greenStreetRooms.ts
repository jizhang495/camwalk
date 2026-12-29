import type { Kit } from '../kit'
import { brass, white } from '../GreenNorth'
import { panel } from './botolphMasonry'

const walnut = 'weatheredOak:#985f38'
const felt = ['#272630', '#865a38', '#bb985c', '#445046', '#a42f39', '#45332a']

// Three separate leases. Keep the linings just inside the two side walls and
// the 5.65 m deep rear return, including its masonry backing.
function room(k: Kit, wall: string, floor: string) {
  k.box(0, 0.21, -2.66, 4.38, 0.22, 5.32, floor)
  k.box(0, 2.986, -2.66, 4.38, 0.12, 5.32, white)
  k.box(0, 1.61, -5.31, 4.38, 2.69, 0.09, wall)
  for (const side of [-1, 1]) {
    k.box(side * 2.16, 1.61, -2.59, 0.09, 2.69, 5.41, wall)
    k.box(side * 2.1, 0.388, -2.61, 0.042, 0.14, 5.29, floor)
    k.box(side * 1.22, 2.898, -2.47, 0.05, 0.058, 4.74, white)
    for (const z of [-0.32, -1.98, -4.37]) {
      k.cyl(side * 1.22, 2.81, z, 0.049, 0.049, 0.15, white, 8)
      k.cyl(side * 1.22, 2.732, z, 0.041, 0.041, 0.008, '#ffedbb', 8)
    }
  }
}

function hat(k: Kit, x: number, y: number, z: number, colour: string, tall = false) {
  const radius = tall ? 0.145 : 0.189
  const h = tall ? 0.16 : 0.119
  k.cyl(x, y + 0.012, z, radius, radius, 0.024, colour)
  k.cyl(x, y + 0.023 + h / 2, z, 0.106, 0.106, h, colour)
  k.cyl(x, y + 0.049, z, 0.109, 0.109, 0.038, '#38302d')
}

// The two-level brass rails, shirt pigeonholes and boxed silk hats follow
// the Cambridge branch photograph. The extent of each run is estimated.
function wardrobe(k: Kit, start: number) {
  k.box(0, 1.48, 0, 2.82, 2.28, 0.065, walnut)
  for (const x of [-1.38, -0.215, 0.215, 1.38]) k.box(x, 1.48, 0.283, 0.056, 2.28, 0.58, walnut)
  for (const y of [0.411, 2.589]) k.box(0, y, 0.297, 2.84, 0.082, 0.634, walnut)
  for (const side of [-1, 1]) {
    const x = side * 0.8
    for (const y of [1.41, 2.48]) {
      k.rod(x - 0.568, y, 0.297, x + 0.568, y, 0.297, 0.018, brass)
      for (let i = 0; i < 8; i++) {
        const u = x + (i - 3.5) * 0.135
        const cloth = ['#28303b', '#353237', '#443738', '#e8dbc3', '#293341', '#5b6450', '#72383e'][
          (Math.floor(i / 2) + start + (y > 2 ? 3 : 0) + side + 1) % 7
        ]
        k.box(u, y - 0.061, 0.297, 0.022, 0.123, 0.022, brass)
        k.box(u, y - 0.122, 0.297, 0.043, 0.041, 0.428, '#c89863', 0.083)
        k.box(u, y - 0.527, 0.296, 0.11, 0.797, 0.413, cloth)
        k.box(u, y - 0.476, 0.501, 0.103, 0.649, 0.117, cloth, -0.085)
      }
    }
    hat(k, x, 2.632, 0.343, '#222023', true)
    k.box(x + 0.349, 2.749, 0.308, 0.33, 0.235, 0.368, '#28473e')
  }
  for (let i = 0; i < 10; i++) {
    const y = 0.63 + 0.183 * i
    k.box(0, y, 0.306, 0.389, 0.028, 0.513, walnut)
    k.box(0, y + 0.064, 0.336, 0.311, 0.094, 0.413, i % 3 ? white : '#bdc8cb')
    k.box(0, y + 0.124, 0.497, 0.139, 0.055, 0.072, white, -0.175)
  }
}

// Three top-hatted morning suits on stands, each holding a folded paper.
export function tailor(k: Kit) {
  room(k, 'plaster:#efe5cf', 'weatheredOak:#916c51')
  k.at(0.153, 0, -5.22, 0, () => wardrobe(k, 0))
  k.at(-2.062, 0, -2.993, Math.PI / 2, () => wardrobe(k, 2))
  k.box(-0.65, 0.468, -0.308, 2.88, 0.292, 1.062, '#b79a74')
  k.box(2.058, 1.609, -3.574, 0.078, 1.968, 1.09, walnut)
  k.box(2.013, 1.609, -3.574, 0.023, 1.851, 0.969, 'glass:#868e8c')
  k.box(1.806, 0.539, -2.244, 0.499, 0.39, 0.984, walnut)
  k.box(1.8, 0.745, -2.244, 0.556, 0.13, 1.06, '#743e34')
  for (const i of [-1, 0, 1]) {
    const suit = ['#272831', '#4a3930', '#303239'][i + 1]
    const x = -0.65 + i * 0.867
    k.at(x, 0.615, -0.34 + Math.abs(i) * 0.094, -i * 0.142, () => {
      k.cyl(0, 0.043, 0, 0.161, 0.161, 0.054, '#342f2b')
      k.cyl(0, 0.184, 0, 0.022, 0.022, 0.32, brass)
      k.box(0, 0.61, 0, 0.328, 0.652, 0.153, '#66615d')
      k.box(0, 1.048, 0, 0.344, 0.698, 0.203, suit)
      k.ball(0, 1.299, 0, 0.242, 0.143, 0.124, suit)
      k.cyl(0, 1.448, 0, 0.053, 0.056, 0.139, '#dfcab0')
      k.ball(0, 1.591, 0, 0.097, 0.136, 0.105, '#e9dbc3')
      hat(k, 0, 1.683, 0, '#242329', true)
      k.tri([-0.111, 1.404, 0.128], [0, 1.046, 0.136], [0.111, 1.404, 0.128], white)
      k.tri(
        [-0.035, 1.396, 0.131],
        [0, 1.089, 0.143],
        [0.035, 1.396, 0.131],
        ['#cf7383', '#a6adb9', '#443054'][i + 1]
      )
      for (const s of [-1, 1]) {
        k.rod(s * 0.191, 1.331, 0, s * 0.242, 1.031, 0.038, 0.068, suit)
        k.rod(s * 0.242, 1.041, 0.038, s * 0.218, 1.019, 0.257, 0.051, suit)
        k.ball(s * 0.218, 1.019, 0.273, 0.042, 0.05, 0.049, '#534131')
        k.at(s * 0.127, 0.954, 0.334, s * 0.414, () => {
          k.box(0, 0, 0, 0.279, 0.33, 0.009, '#efdfc4')
          for (const y of [0.124, 0.096, 0.068]) panel(k, 0, y, 0.006, 0.207, 0.012, '#524c41')
          panel(k, s * 0.023, -0.03, 0.006, 0.149, 0.12, '#94816b')
        })
      }
    })
  }
}

export function hatter(k: Kit) {
  room(k, 'plaster:#e2ccaa', 'weatheredOak:#815736')
  for (const side of [-1, 1]) {
    const x = 1.357 * side
    k.box(x, 0.537, -0.126, 1.47, 0.401, 0.674, '#755239')
    for (const s of [-1, 1]) k.cyl(x + s * 0.516, 1.625, -0.047, 0.015, 0.015, 1.818, brass, 8)
    for (let i = 0; i < 3; i++) {
      const y = 0.909 + i * 0.486 + side * 0.077
      k.box(x, y, -0.047, 1.115, 0.033, 0.489, walnut)
      k.box(x, y, 0.194, 1.123, 0.042, 0.019, brass)
      for (const j of [-1, 1]) hat(k, x + j * 0.252, y + 0.017, -0.051, felt[(3 + side + j + i) % 6])
    }
    k.at(side * 2.096, 0, -2.855, (-side * Math.PI) / 2, () => {
      for (let i = 0; i < 4; i++) {
        const y = 0.836 + i * 0.457
        k.box(0, y, 0.215, 3.397, 0.044, 0.44, walnut)
        for (let j = 0; j < 7; j++)
          hat(k, (j - 3) * 0.462, y + 0.022, 0.222, felt[(j + 2 * i + 1 + side) % 6], i === 3)
      }
    })
    k.box(side * 1.342, 1.578, -5.18, 1.046, 1.772, 0.121, walnut)
    k.box(side * 1.342, 1.578, -5.107, 0.927, 1.651, 0.034, 'glass:#8d938e')
  }
  k.box(0, 0.797, -3.905, 1.933, 0.951, 0.735, walnut)
  k.box(0, 1.295, -3.905, 2.02, 0.072, 0.812, '#b18758')
  hat(k, 0.571, 1.332, -3.704, '#923434')
  for (const x of [-0.57, -0.184]) {
    k.cyl(x, 1.479, -3.914, 0.17, 0.17, 0.293, '#48342e')
    k.cyl(x, 1.626, -3.914, 0.179, 0.179, 0.041, '#b6915f')
  }
}

function shoe(k: Kit, x: number, y: number, z: number, i: number) {
  const leather = ['#a12f30', '#b88642', '#493237', '#217377', '#d3c1a7', '#5a5363'][i % 6]
  k.at(x, y, z, i % 2 ? 0.27 : -0.297, () => {
    k.ball(0, 0.021, 0, 0.151, 0.021, 0.066, '#342928')
    k.ball(-0.007, 0.059, 0, 0.145, 0.044, 0.064, leather)
    k.ball(0.077, 0.082, 0, 0.061, 0.066, 0.063, leather)
    if (i % 3 === 0) k.cyl(0.077, 0.149, 0, 0.064, 0.064, 0.139, leather, 8)
  })
}

export function shoeShop(k: Kit) {
  room(k, 'plaster:#faf4e7', 'weatheredOak:#b7936a')
  k.box(-0.76, 0.487, -0.168, 2.678, 0.323, 0.747, '#a19e5f')
  for (let i = 0; i < 7; i++) {
    const x = -1.84 + i * 0.36
    const h = 0.08 + (i % 3) * 0.085
    k.box(x, 0.648 + h / 2, -0.026, 0.326, h, 0.286, 'weatheredOak:#c9a46e')
    shoe(k, x, 0.648 + h, -0.026, i)
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const x = -0.761 + s * (0.94 - 0.27 * i)
      const y = 1.156 + 0.271 * i
      k.box(x, (y + 2.602) / 2, -0.051, 0.006, 2.602 - y, 0.006, '#afa697')
      shoe(k, x, y, -0.051, i + 3 + s)
    }
    k.at(s * 2.11, 0, -2.925, (-s * Math.PI) / 2, () => {
      k.box(0, 0.49, 0.212, 3.931, 0.336, 0.431, '#aa825d')
      for (let j = 0; j < 4; j++) {
        const y = j === 0 ? 0.676 : 0.923 + j * 0.308
        k.box(0, y, 0.185, 3.942, 0.039, 0.373, white)
        for (let i = 0; i < 9; i++) shoe(k, (i - 4) * 0.419, y + 0.021, 0.19, i + 2 * j + 1 + s)
      }
    })
  }
  k.box(-0.443, 0.507, -2.329, 0.643, 0.37, 1.483, '#89664e')
  k.box(-0.443, 0.74, -2.329, 0.688, 0.134, 1.557, '#bb4943')
  // Timber stockroom door and shallow shoebox shelves behind the till.
  k.box(0.937, 1.396, -5.224, 0.96, 2.16, 0.092, '#764938')
  k.box(0.937, 1.37, -5.169, 0.824, 2.061, 0.044, '#483433')
  k.ball(0.606, 1.308, -5.116, 0.037, 0.037, 0.037, brass)
  for (let j = 0; j < 3; j++) {
    const y = 1.51 + j * 0.324
    k.box(-0.605, y, -5.096, 1.739, 0.041, 0.337, white)
    for (let i = 0; i < 4; i++) {
      const x = -1.217 + i * 0.4
      k.box(x, y + 0.096, -5.095, 0.34, 0.15, 0.244, ['#ad7358', '#ceaa70', '#7d6350', '#808987'][(i + j) % 4])
      k.box(x, y + 0.173, -5.095, 0.354, 0.042, 0.257, white)
    }
  }
  k.box(0, 0.82, -4.152, 1.881, 0.993, 0.641, white)
  k.box(0, 1.344, -4.152, 1.975, 0.058, 0.713, '#cc9f79')
  for (let i = 0; i < 3; i++) {
    k.box(-0.53, 1.43 + 0.116 * i, -4.09, 0.34, 0.109, 0.232, ['#953447', '#489792', '#c69449'][i])
    k.box(-0.53, 1.463 + 0.116 * i, -4.09, 0.355, 0.039, 0.249, white)
  }
}
