import type { Kit } from '../kit'
import { brass, dark, white } from '../GreenNorth'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { pendant } from './greenStreetFittings'

const mahogany = 'weatheredOak:#80482d'
const scarlet = '#aa2921'

// Origin at the west end of the long street elevation. The shop extends
// around the clipped corner into the alley window, without a wall between.
// Mr Ignavy, https://www.geograph.org.uk/photo/8218664
export function sandwichCafe(k: Kit) {
  const wall = 'plaster:#eed2a3'
  const depth = 5.012
  const left = -1.174
  const right = 4.112
  const knee = -1.199
  const h = 2.791
  // The cut across the corner is just under 45 degrees in this frame.
  for (const y of [0, h]) {
    const finish = y === 0 ? '#ece2c9' : wall
    k.box(
      (right + left) / 2,
      y + (y ? 0.025 : -0.025),
      (knee - depth) / 2,
      right - left,
      0.05,
      depth + knee,
      finish
    )
    k.box(right / 2, y + (y ? 0.025 : -0.025), knee / 2, right, 0.05, -knee, finish)
    k.tri([left, y, knee], [0, y, y ? knee : 0], [0, y, y ? 0 : knee], finish)
  }
  // Chequered tiles visible from both windows and through the door.
  for (let row = 0; row < 12; row++)
    for (let i = -3 + (row % 2); i < 9; i += 2) {
      if (i < 0 && i + row < 0) continue
      k.box((i + 0.5) * 0.389, 0.003, -(row + 0.5) * 0.389, 0.387, 0.006, 0.387, '#353233')
    }
  k.box((right + left) / 2, h / 2, -depth, right - left, h, 0.072, wall)
  k.box(right, h / 2, -depth / 2, 0.082, h, depth, wall)
  k.box(right - 0.049, 0.596, -depth / 2, 0.053, 1.192, depth, mahogany)
  k.box(right - 0.081, 1.182, -depth / 2, 0.046, 0.06, depth, brass)
  k.at(2.624, 0, -3.548, 0, () => counter(k, 2.561, scarlet, '#d2a875'))
  k.at(3.298, 0, -4.774, 0, () => shelves(k, 1.276, mahogany, ['#d19a4c', scarlet, '#597856'], 4))
  k.box(1.529, 1.758, -4.922, 1.842, 1.022, 0.084, mahogany)
  k.sign(1.529, 2.056, -4.872, 1.726, 0.356, 'SANDWICHES', '#322d28', white, 0, { height: 0.534 })
  k.box(1.529, 1.571, -4.881, 1.729, 0.62, 0.026, '#322d28')
  for (let i = 0; i < 5; i++) {
    k.box(1.315, 1.784 - i * 0.106, -4.863, 0.931 + (i % 3) * 0.131, 0.025, 0.012, white)
    k.box(2.196, 1.784 - i * 0.106, -4.863, 0.146, 0.025, 0.012, '#dea95d')
  }
  k.box(2.007, 1.126, -3.523, 1.133, 0.367, 0.493, 'plateGlass:#b2c4c2')
  for (const x of [1.628, 1.994, 2.373]) {
    k.box(x, 0.964, -3.509, 0.321, 0.045, 0.378, white)
    k.ball(x, 1.035, -3.514, 0.143, 0.061, 0.135, '#cd873c')
    k.box(x, 1.077, -3.514, 0.279, 0.041, 0.274, '#65803b')
    k.box(x, 1.112, -3.514, 0.254, 0.037, 0.252, scarlet)
    k.ball(x, 1.157, -3.514, 0.145, 0.063, 0.135, '#dfa252')
  }

  for (const [x, z, angle] of [
    [1.103, -0.698, 0],
    [2.992, -0.698, 0],
    [-0.558, -2.496, Math.PI / 2],
    [0.014, -4.211, 0.121],
  ]) {
    k.at(x, 0, z, angle, () => bistro(k, dark, scarlet))
    pendant(k, x, z, h, 1.807, dark)
  }
  for (const x of [1.963, 3.231]) pendant(k, x, -3.464, h, 1.976, dark)
  for (const z of [-1.658, -2.597]) {
    k.box(4.011, 1.846, z, 0.043, 0.883, 0.659, dark)
    k.box(3.982, 1.846, z, 0.026, 0.794, 0.584, white)
    k.box(3.961, 1.913, z, 0.021, 0.493, 0.446, z < -2 ? '#68815e' : scarlet)
  }
}

function tripod(k: Kit, x: number, h: number, z: number) {
  const silver = 'metal:#888788'
  for (let i = 0; i < 3; i++) {
    const angle = i * 2.094 + 0.325
    const u = Math.sin(angle) * 0.369
    const v = Math.cos(angle) * 0.369
    k.rod(x, h, z, x + u * 0.522, h * 0.478, z + v * 0.522, 0.022, dark, 6)
    k.rod(x + u * 0.522, h * 0.478, z + v * 0.522, x + u, 0, z + v, 0.016, silver, 6)
  }
  k.cyl(x, h + 0.037, z, 0.052, 0.046, 0.097, dark, 8)
  k.box(x, h + 0.153, z, 0.194, 0.14, 0.114, dark)
  k.box(x, h + 0.231, z, 0.077, 0.041, 0.097, dark)
  k.cyl(x, h + 0.155, z + 0.133, 0.064, 0.058, 0.174, dark, 10, Math.PI / 2)
  k.cyl(x, h + 0.155, z + 0.217, 0.053, 0.055, 0.021, 'glass:#536589', 10, Math.PI / 2)
}

export function cameras(k: Kit) {
  lining(k, 6.231, 2.745, 4.741, 'plaster:#cac7c1', '#797774')
  k.at(-1.317, 0, -3.426, 0, () => counter(k, 3.038, '#303032', '#bdbbb2'))
  k.sign(-1.502, 1.817, -4.671, 1.734, 0.564, 'wex', '#f7f7ed', '#201f20', 0, { height: 0.804 })
  const boxes = ['#23242a', '#da783a', '#414142', white, '#b34138']
  k.at(1.572, 0, -4.513, 0, () => shelves(k, 2.842, '#444346', boxes, 5))
  k.at(-2.874, 0, -1.822, Math.PI / 2, () => shelves(k, 1.677, dark, boxes, 4))
  for (const s of [-1, 1]) {
    k.box(s * 1.624, 2.274, -4.646, 2.533, 0.122, 0.09, s < 0 ? '#cf6823' : '#b42728')
    k.at(s * 1.519, 0, -1.08, -s * 0.311, () => tripod(k, 0, 1.351, 0))
  }
  tripod(k, 2.511, 1.05, -2.144)
  tripod(k, 1.592, 1.533, -2.681)
}

function cabinet(k: Kit, width: number) {
  k.box(0, 0.39, 0, width, 0.78, 0.528, mahogany)
  k.box(0, 0.953, 0, width, 0.349, 0.524, 'plateGlass:#aabbc0')
  k.box(0, 0.789, 0, width, 0.02, 0.525, '#d7c2a7')
  for (const s of [-1, 1]) {
    k.box(0, 1.131, s * 0.251, width, 0.026, 0.028, brass)
    k.box(0, 1.108, s * 0.238, width - 0.051, 0.013, 0.013, 'light:#ffdfab')
    for (const j of [-1, 1]) k.box(s * (width / 2 - 0.012), 0.958, j * 0.246, 0.026, 0.35, 0.026, brass)
  }
  for (let i = -2; i <= 2; i++) {
    const x = (i * width) / 5
    k.box(x, 0.832, 0, width * 0.144, 0.07, 0.331, '#3f3734')
    k.cyl(x, 0.903, 0, 0.062, 0.089, 0.091, '#ece0c9', 8)
    k.ball(x, 0.986, 0, 0.031, 0.042, 0.036, i % 2 ? brass : 'metal:#e2e2df')
  }
}

export function jeweller(k: Kit) {
  lining(k, 4.332, 2.674, 6.124, 'plaster:#d7c3a9', 'weatheredOak:#98735a')
  k.at(-1.779, 0, -2.094, Math.PI / 2, () => cabinet(k, 2.433))
  k.at(0.542, 0, -2.332, -0.207, () => cabinet(k, 1.543))
  k.at(-0.91, 0, -4.237, 0.192, () => bistro(k, mahogany, '#765247'))
  k.at(1.083, 0, -5.079, 0, () => counter(k, 1.432, mahogany, '#e1d1bf'))
  k.sign(-0.173, 1.82, -6.069, 3.17, 0.492, 'HARRIET KELSALL', '#423633', white, 0, {
    height: 0.586,
    tracking: 0.047,
  })
  for (const x of [-1.456, 0.726]) pendant(k, x, -1.447, 2.674, 1.894, brass)
}
