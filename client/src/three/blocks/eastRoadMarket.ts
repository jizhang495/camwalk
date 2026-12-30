import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter, shelves } from './displayJoinery'

const green = '#214438',
  oak = '#b78c5d',
  cream = '#f7ecd2',
  metal = 'metal:#b2b5b0',
  blue = '#194a89',
  black = '#24262b'
const pantry = ['#b79552', '#814938', '#8a9948', '#e1bf6b', '#a44c30']
const chilled = ['#5283a6', '#ebc382', '#d4caae', '#50826a', '#983536']

// Both plots skew at the pavement. Join the ends of the actual shopfront
// to the rear corners. At Gusto the left side is itself a glazed frontage.
function room(k: Kit, ring: Vec2[], height: number, floor: string, wall: string, corner = false) {
  k.convexGround(ring, 0, floor)
  k.convexGround(ring.slice().reverse(), height, '#e9e4db')
  for (let i = 1; i <= (corner ? 2 : 3); i++) {
    const [x, z] = ring[i],
      [u, v] = ring[(i + 1) % 4]
    k.tri([x, 0, z], [x, height, z], [u, height, v], wall)
    k.tri([x, 0, z], [u, height, v], [u, 0, v], wall)
  }
}

function produce(k: Kit, wood: string) {
  k.box(0, 0.316, 0, 1.656, 0.632, 0.842, wood)
  for (let i = -1; i <= 1; i++) {
    k.at(i * 0.544, 0.767, 0, 0, () => {
      k.box(0, -0.053, 0, 0.519, 0.177, 0.818, '#37392d')
      k.box(0, 0.116, 0.001, 0.498, 0.176, 0.812, '#414537', 0.253)
      k.box(0, 0.109, 0.379, 0.143, 0.079, 0.019, cream)
      const skin = ['#be4629', '#9dac49', '#d99125'][i + 1]
      for (let j = 0; j < 3; j++) {
        const z = (j - 1) * 0.238
        for (const s of [-1, 1]) k.ball(s * 0.113, 0.238 - 0.252 * z, z, 0.106, 0.095, 0.112, skin)
      }
    })
  }
}

function pastryCase(k: Kit, tint: string) {
  k.box(0, 0.362, 0, 2.633, 0.724, 0.792, green)
  for (const y of [0.752, 1.041]) {
    k.box(0, y, 0, 2.627, 0.052, 0.787, cream)
    for (let j = -3; j <= 3; j++) {
      const x = j * 0.348
      k.cyl(x, y + 0.039, 0.077, 0.164, 0.146, 0.026, metal, 10)
      k.cyl(x, y + 0.114, 0.077, 0.137, 0.137, 0.124, j % 2 ? '#8b4d31' : tint, 10)
      k.cyl(x, y + 0.182, 0.077, 0.136, 0.137, 0.018, j % 2 ? tint : cream, 10)
      k.box(x, y + 0.069, 0.312, 0.123, 0.085, 0.017, black, -0.192)
    }
  }
  for (const x of [-1.296, 1.296]) k.box(x, 1.02, 0, 0.044, 0.599, 0.792, metal)
  k.box(0, 1.027, 0.39, 2.545, 0.578, 0.012, 'plateGlass:#c0c9c6')
  k.box(0, 1.339, 0, 2.639, 0.056, 0.811, oak)
  k.box(0, 1.305, 0.339, 2.54, 0.014, 0.073, 'light:#ffdfaa')
}

// Gusto. Burleigh Street is at the near edge and East Road to the left.
// Two food counters, grocery island and fridges follow the broad arrangement
// in Spaces Studio's Dec 2025 proposal. The fixtures and seating are estimates.
// https://democracy.cambridge.gov.uk/documents/s71755/Appendix%201b%20-%20Plans.pdf
export function gustoCafe(k: Kit) {
  room(
    k,
    [
      [0.146, -0.158],
      [10.12, -0.158],
      [10.12, -11.54],
      [-0.743, -11.54],
    ],
    2.966,
    '#ab8d6c',
    '#dcc89a',
    true
  )
  for (const x of [2.06, 5.06, 8.06]) k.box(x, 2.94, -6.949, 0.121, 0.052, 7.834, 'light:#ffedcb')
  // Two tables behind the frosted strip and long drop pendants above.
  for (const x of [2.916, 4.769]) {
    k.at(x, 0, -1.225, 0, () => bistro(k, oak, green))
    k.rod(x, 2.141, -1.225, x, 2.966, -1.225, 0.012, black, 6)
    k.cyl(x, 2.013, -1.225, 0.065, 0.221, 0.257, green, 10)
    k.cyl(x, 1.886, -1.225, 0.192, 0.192, 0.024, 'light:#ffdfac', 10)
  }
  // Staggered baskets and paper packets rise just above the café's
  // opaque lower band. Leave the windows over the tables clear.
  k.at(7.75, 0.264, -1.343, -Math.PI / 2, () => produce(k, oak))
  k.box(7.75, 0.132, -1.343, 0.788, 0.264, 1.586, green)
  k.at(0.43, 0, -5.226, -1.494, () => {
    k.box(0, 0.496, 0, 1.667, 0.992, 0.426, green)
    k.box(0, 1.017, 0, 1.716, 0.05, 0.452, oak)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.197
      const h = i % 3 ? 0.246 : 0.294
      k.box(x, 1.042 + h / 2, 0, 0.153, h, 0.114, '#ad8054')
      k.box(x, 1.042 + h, 0, 0.168, 0.032, 0.064, '#876241')
      k.box(x, 1.181, 0.061, 0.104, 0.097, 0.01, i % 2 ? cream : green)
    }
  })
  k.at(5.515, 0, -5.286, 0, () => produce(k, oak))
  k.at(7.197, 0, -5.645, -Math.PI / 2, () => shelves(k, 1.917, oak, pantry, 3))
  for (const z of [-3.02, -6.078, -9.136])
    k.at(9.888, 0, z, -Math.PI / 2, () => shelves(k, 3.015, metal, chilled, 3))
  // Face one of the two displays towards the East Road return.
  k.at(1.328, 0, -9.615, -Math.PI / 2, () => pastryCase(k, '#c38442'))
  k.at(3.963, 0, -9.386, 0, () => pastryCase(k, '#d19b52'))
  k.at(6.196, 0, -9.386, 0, () => counter(k, 1.624, green, oak))
  k.at(6.342, 0, -11.307, 0, () => shelves(k, 2.846, oak, pantry))
  k.box(3.58, 0.516, -11.199, 2.563, 1.032, 0.602, green)
  k.box(3.58, 1.258, -11.184, 1.523, 0.45, 0.552, metal)
  k.box(3.58, 1.261, -10.899, 1.332, 0.27, 0.043, black)
  for (let j = -3; j <= 3; j++) k.cyl(3.58 + j * 0.168, 1.535, -11.046, 0.042, 0.064, 0.104, cream, 8)
  k.sign(3.58, 2.082, -11.525, 2.246, 0.669, 'gusto', green, '#dec285', 0, { border: false })
}

function selfCheckout(k: Kit) {
  k.box(0, 0.398, 0, 1.046, 0.796, 0.521, '#858b90')
  k.box(0, 0.814, 0, 1.103, 0.044, 0.592, metal)
  k.box(-0.238, 1.023, -0.081, 0.397, 0.38, 0.346, black)
  k.box(-0.238, 1.403, -0.092, 0.487, 0.374, 0.093, black, -0.178)
  k.box(-0.238, 1.411, -0.044, 0.421, 0.308, 0.011, 'light:#8ab5d7', -0.178)
  k.box(-0.238, 1.515, -0.017, 0.401, 0.054, 0.013, blue, -0.178)
  k.box(-0.238, 1.332, -0.049, 0.22, 0.063, 0.012, '#589552', -0.178)
  k.box(-0.238, 1.026, 0.094, 0.243, 0.024, 0.012, 'light:#bb3336')
  k.box(0.316, 0.897, 0.033, 0.409, 0.115, 0.49, '#6e7476')
  k.rod(0.454, 0.824, -0.207, 0.454, 1.651, -0.207, 0.018, metal, 6)
  k.cyl(0.454, 1.697, -0.207, 0.049, 0.049, 0.111, 'light:#76c686', 8)
}

// The left bay faces the checkout queue. Set a bean-to-cup machine
// beside a stepped newspaper rack with the titles facing the glass.
function coffeeAndPapers(k: Kit) {
  k.box(1.324, 0.858, -0.96, 0.894, 1.716, 0.661, '#6d2133')
  k.box(1.324, 1.311, -0.623, 0.61, 0.492, 0.036, black)
  k.box(1.324, 1.075, -0.548, 0.666, 0.035, 0.21, metal)
  k.cyl(1.324, 1.18, -0.542, 0.068, 0.05, 0.175, cream, 8)
  k.box(1.324, 1.492, -0.563, 0.191, 0.138, 0.129, metal)
  k.sign(1.324, 1.635, -0.618, 0.703, 0.128, 'COFFEE', 'transparent', cream, 0, { border: false })
  for (const x of [1.136, 1.511]) {
    k.cyl(x, 1.858, -0.968, 0.155, 0.106, 0.284, '#472f22', 8)
    k.cyl(x, 2.011, -0.968, 0.161, 0.161, 0.029, black, 8)
  }
  k.box(2.964, 0.684, -1.114, 1.579, 1.368, 0.221, blue)
  for (let j = 0; j < 3; j++) {
    const y = 0.466 + j * 0.326,
      z = -0.61 - j * 0.151
    k.box(2.964, y, (z - 0.939) / 2, 1.578, 0.064, 1.075 + z, '#485359')
    for (let i = 0; i < 5; i++) {
      const x = 2.358 + i * 0.303
      k.box(x, y + 0.211, z, 0.276, 0.384, 0.063, '#eee8da', -0.17)
      k.box(x, y + 0.345, z + 0.018, 0.257, 0.061, 0.007, [black, '#a62b2c', blue][(i + j) % 3], -0.17)
      k.box(x + 0.025, y + 0.221, z + 0.036, 0.171, 0.132, 0.01, pantry[(i + j) % 5], -0.17)
    }
  }
}

// Use gable-top cartons behind one glazed cooler door instead of
// repeating the undifferentiated packet fronts down the whole bay.
function dairy(k: Kit) {
  shelves(k, 2.706, '#484b4f', [], 4)
  for (let j = 0; j < 4; j++) {
    const y = 0.144 + j * 0.489
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.213
      const colour = [blue, '#4b8154', '#bd3835', '#7e99b3'][(Math.floor(i / 4) + j) % 4]
      const h = i < 4 ? 0.31 : 0.264
      k.box(x, y + h / 2, 0, 0.191, h, 0.219, '#f8f6eb')
      panel(k, x, y + h * 0.62, 0.112, 0.192, 0.088, colour)
      const t = y + h
      k.tri([x - 0.095, t, 0.109], [x + 0.095, t, 0.109], [x, t + 0.055, 0.109], cream)
      for (const s of [-1, 1]) {
        const e = x + s * 0.095,
          a = s * 0.109
        k.tri([e, t, a], [e, t, -a], [x, t + 0.055, -a], colour)
        k.tri([e, t, a], [x, t + 0.055, -a], [x, t + 0.055, a], colour)
      }
    }
  }
}

// East Road Express. The AccessAble survey puts both types of checkout
// on the left. Step the far ends of the displays with the party walls.
// https://www.accessable.co.uk/tesco/access-guides/tesco-east-road-express
export function tesco(k: Kit, w: number) {
  room(
    k,
    [
      [0.44, 0],
      [w - 0.44, 0],
      [w - 2.18, -9.032],
      [-1.089, -9.032],
    ],
    3.1,
    '#b1aa98',
    '#d9d5c8'
  )
  for (let i = 0; i < 7; i++) k.box(1.505 + i * 2.467, 3.077, -4.46, 0.192, 0.046, 7.766, 'light:#fff8de')
  for (const x of [2.158, 6.326, 10.494, 14.662])
    k.at(x, 0, -8.793, 0, () => shelves(k, 4.134, '#e6e2d8', x < 8 ? pantry : chilled, 3))
  coffeeAndPapers(k)
  for (const x of [2.35, 3.718]) k.at(x, 0, -3.339, Math.PI / 2, () => counter(k, 2.588, blue, black))
  for (const x of [5.031, 6.281, 7.531]) k.at(x, 0, -1.092, 0, () => selfCheckout(k))
  // Thin security gates either side of the double door.
  for (const x of [8.382, 10.518]) {
    for (const z of [-0.476, -1.167]) k.box(x, 0.756, z, 0.094, 1.512, 0.082, metal)
    for (const y of [0.132, 0.977, 1.491]) k.box(x, y, -0.822, 0.095, 0.047, 0.689, '#6c7377')
  }
  for (const x of [11.777, 14.712]) {
    k.at(x, 0, -3.245, -Math.PI / 2, () => produce(k, '#5d6a49'))
    k.at(x, 0, -5.862, 0, () => shelves(k, 1.913, metal, pantry, 3))
  }
  for (const x of [4.658, 7.823]) k.at(x, 0, -6.16, 0, () => shelves(k, 1.525, metal, chilled, 3))
  // Coolers near the right window, each with a luminous shelf header.
  for (const x of [14.123, 16.846]) {
    k.at(x, 0, -1.076, 0, () => (x > 16 ? dairy(k) : shelves(k, 2.706, '#484b4f', chilled)))
    k.box(x, 2.106, -0.931, 2.641, 0.097, 0.059, 'light:#fff7dd')
    for (const s of [-1, 0, 1]) k.box(x + s * 1.327, 1.097, -0.843, 0.033, 1.947, 0.057, metal)
    k.box(x, 1.097, -0.832, 2.601, 1.892, 0.011, 'plateGlass:#b4bcca')
  }
  k.box(11.382, 0.28, -0.85, 0.651, 0.56, 0.423, '#a0232a')
  for (let i = 0; i < 7; i++) k.box(11.382, 0.194 + i * 0.061, -0.85, 0.673, 0.035, 0.461, blue)
  k.box(11.382, 0.576, -0.85, 0.599, 0.01, 0.38, black)
  for (const [x, label] of [
    [6.168, 'Self checkout'],
    [13.33, 'Fresh produce'],
  ] as const) {
    for (const s of [-1, 1]) k.rod(x + s * 0.767, 2.39, -2.233, x + s * 0.767, 3.1, -2.233, 0.013, metal)
    k.box(x, 2.254, -2.233, 2.538, 0.407, 0.058, blue)
    k.sign(x, 2.254, -2.201, 2.442, 0.362, label, blue, '#f8f7f3', 0, {
      border: false,
      font: 'Arial,sans-serif',
    })
  }
}
