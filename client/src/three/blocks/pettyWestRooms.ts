import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { crates } from './brookfieldsGroceries'
import { bag } from './burleighClothes'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { menu, shade } from './millCoventRooms'

const steel = 'metal:#b9bbba'
const milk = '#f5f0e6'
const iron = '#232627'
const oak = '#bd8a51'
const light = 'light:#ffecd4'
const sides = [-1, 1]

// The white colonnade and the yellow drink outline are visible in
// https://www.love-cambridge.com/wp-content/uploads/2025/12/Petty-Cury-scaled.jpg
// The corner window turns along the angled survey edge from vertex 23 to 22.
// Both pairs of doors share the seating area. The kitchen position is estimated.
function shack(k: Kit, w: number, h: number) {
  const r = w / 2
  const plan: Vec2[] = [
    [-r + 0.05, 0],
    [r, 0],
    [r + 3.16, -6.97],
    [r + 2.56, -11],
    [-r + 0.05, -11],
  ]
  k.convexGround(plan, 0, '#958e80')
  k.convexGround([...plan].reverse(), h, '#3b3a35')
  k.box(-r + 0.068, h / 2, -5.5, 0.048, h, 11, '#69503b')
  k.box(1.318, h / 2, -10.977, w + 2.57, h, 0.046, '#c5b79c')
  k.box(r + 2.843, h / 2, -8.973, 0.069, h, 4.116, oak, 0, 0.148)
  const gold = 'light:#ffd357'
  for (const s of sides) {
    k.rod(1 + s * 0.161, 1.858, -0.029, 1 + s * 0.113, 1.504, -0.029, 0.014, gold, 6)
    k.box(1, 1.698 + s * 0.193, -0.029, 0.282 + s * 0.041, 0.025, 0.025, gold)
  }
  k.box(1, 1.861, -0.029, 0.411, 0.026, 0.025, gold)
  k.rod(1, 1.898, -0.029, 1.076, 2.044, -0.029, 0.013, gold, 6)

  // Shared bench on the long blind wall. Keep the corner approach clear.
  const green = '#6c974c'
  k.box(-r + 0.384, 0.225, -4.164, 0.527, 0.45, 5.25, green)
  k.box(-r + 0.184, 0.719, -4.164, 0.127, 0.631, 5.25, '#486240')
  for (const z of [-2.334, -4.151, -5.968]) {
    k.box(-r + 1.058, 0.733, z, 0.755, 0.059, 0.852, oak)
    k.box(-r + 1.058, 0.349, z, 0.088, 0.698, 0.081, iron)
  }
  for (const [x, z] of [
    [0.03, -1.09],
    [2.67, -1.09],
    [1.3, -3.97],
    [1.3, -6.32],
    [4.25, -5.98],
  ]) {
    k.at(x, 0, z, 0, () => bistro(k, oak, green))
    k.at(x, 0, z, 0, () => shade(k, h, h - 2.155, iron))
  }
  for (const x of [-0.84, 0.02]) {
    k.box(x, 0.051, -4.103, 0.522, 0.102, 0.447, iron)
    k.box(x, 0.608, -4.103, 0.248, 1.141, 0.132, steel)
    k.box(x, 1.337, -4.103, 0.457, 0.723, 0.089, iron, -0.117)
    k.box(x, 1.343, -4.052, 0.398, 0.638, 0.023, milk, -0.117)
    k.box(x, 1.437, -4.042, 0.302, 0.153, 0.024, green, -0.117)
  }
  k.at(0, 0, -8.38, 0, () => counter(k, 6.88, '#775132', oak))
  k.at(0, 2.112, -8.94, 0, () => menu(k, ['BURGERS', 'FRIES', 'SHAKES'], iron, '#4c722f'))
  k.box(0, 1.239, -10.883, 6.712, 1.011, 0.152, steel)
  k.box(0, 1.758, -10.69, 6.957, 0.084, 0.556, iron)
  for (const x of [-2.97, 2.97]) k.box(x, h - 0.03, -6.345, 0.068, 0.06, 8.04, light)
}

// The checkout bank and chillers sit within the three bays of w1539977584.
// The layout behind the automatic doors is estimated. The opening photograph
// shows blue notices, a black surround and two projecting signs.
// https://www.geograph.org.uk/photo/7481423
function tesco(k: Kit, w: number, h: number) {
  const blue = '#164c88'
  const packets = ['#dba654', '#af392e', '#407c5a', '#468498', '#c2a678', '#725439']
  lining(k, w - 0.1, h, 16.62, '#dfdbd3', '#ada8a3')
  for (const x of [2.76, 3.98, 5.2]) {
    k.box(x, 0.411, -0.857, 1.151, 0.822, 0.746, '#454748')
    k.box(x, 0.839, -0.857, 1.205, 0.047, 0.791, steel)
    k.box(x, 1.03, -0.611, 0.096, 0.417, 0.073, iron)
    k.box(x, 1.256, -0.666, 0.418, 0.325, 0.112, iron, 0.25)
    k.box(x + 0.452, 1.312, -0.556, 0.039, 0.946, 0.047, steel)
    k.box(x + 0.452, 1.862, -0.556, 0.063, 0.19, 0.066, 'light:#86ddab')
  }
  for (let i = 0; i < 7; i++)
    k.box(-2.66, 0.115 + i * 0.081, -0.718, 0.541, 0.168, 0.403, i % 2 ? blue : '#235fa5')
  const edge = w / 2 - 0.327
  for (const s of sides) {
    k.at(s * edge, 0, -3.759, (-s * Math.PI) / 2, () => {
      shelves(k, 4.327, iron, packets)
      k.sign(0, 2.219, 0.138, 4.34, 0.262, s < 0 ? 'MEAL DEAL' : 'BAKERY', blue, milk)
      k.box(0, 2.068, 0.224, 4.221, 0.029, 0.061, light)
    })
    k.at(2.66 * s, 0, -3.642, 0, () => crates(k, 1.657, 0.684))
  }
  for (const x of [-5.965, -3.006, 0.228, 3.271, 5.965]) {
    k.at(x, 0, -8.601, 0, () => shelves(k, 1.169, '#dfdad4', packets, 5))
    k.box(x, 1.01, -11.073, 1.091, 2.02, 4.62, '#d5c5a9')
    for (let i = 0; i < 5; i++) k.box(x, 0.144 + i * 0.412, -11.067, 1.142, 0.064, 4.603, steel)
  }
  for (const x of [-5.844, -1.948, 1.948, 5.844])
    k.at(x, 0, -16.388, 0, () => shelves(k, 3.88, iron, packets, 3))
  k.sign(0, 2.281, -16.288, 3.197, 0.312, 'Chilled', blue, milk)
  k.sign(3.995, 2.204, -2.273, 2.3, 0.344, 'Self checkout', blue, milk)
  k.box(-1.644, 1.146, -0.051, 0.912, 1.561, 0.024, blue)
  k.sign(-1.644, 1.71, -0.034, 0.721, 0.201, 'Hello', blue, milk)
  for (let i = 0; i < 4; i++) panel(k, -1.644, 1.381 - i * 0.102, -0.033, 0.612 - i * 0.047, 0.023, '#adc4ef')
  panel(k, -1.644, 0.654, -0.033, 0.649, 0.198, '#c14041')
}

// HEYTEA, 6 Petty Cury. Leave a queue between the order counter on the
// right and seats against the opposite wall. The rear holds the tea bar.
// https://www.thelionyard.co.uk/food-and-drink/hey-tea/
function heytea(k: Kit, w: number, h: number) {
  const stone = 'stone:#dfd9d1'
  const plum = '#6e3635'
  const edge = 2.58
  // The letting particulars give 5.16 m clear inside, 18.49 m deep.
  // Allow for the back of house behind the tea bar.
  // https://www.thelionyard.co.uk/wp-content/uploads/2018/05/Lion_Yard_Interactive.pdf#page=9
  lining(k, 5.24, h, 10.4, '#e9e3d9', '#b3afa8')
  for (const s of sides) k.box(s * (w / 2 - 0.113), h / 2, -0.049, 0.167, h, 0.1, stone)
  k.at(edge - 1.577, 0, -4.491, 0, () => counter(k, 3.104, stone, milk))
  k.box(-0.176, 0.468, -6.924, 0.652, 0.936, 4.212, stone)
  k.box(-0.176, 0.964, -6.924, 0.715, 0.056, 4.232, milk)
  k.box(edge - 0.292, 0.472, -7.391, 0.59, 0.944, 4.495, steel)
  // Tea urns, taps and stacked paper cups.
  for (let i = 0; i < 4; i++) {
    const z = -5.56 - i * 0.767
    k.cyl(edge - 0.327, 1.252, z, 0.223, 0.206, 0.626, steel, 10)
    k.cyl(edge - 0.327, 1.577, z, 0.231, 0.219, 0.041, iron, 10)
    k.box(edge - 0.579, 1.123, z, 0.128, 0.055, 0.058, iron)
    k.cyl(0.353 + 0.176 * i, 1.144, -4.565, 0.072, 0.05, 0.408, milk, 8)
    k.cyl(-0.364, 1.095, z, 0.065, 0.052, 0.205, [plum, '#7a934c', '#d2733f', '#dda9ac'][i], 8)
    k.cyl(-0.364, 1.21, z, 0.071, 0.071, 0.025, milk, 8)
  }
  k.sign(1.046, 0.526, -4.159, 1.247, 0.243, 'HEYTEA', 'transparent', iron, 0, { border: false })
  k.sign(-1.36, 1.721, -10.342, 1.967, 0.351, 'HEYTEA', 'transparent', iron, 0, { border: false })
  k.box(1.078, 2.152, -4.736, 2.743, 0.63, 0.059, steel)
  for (let i = 0; i < 3; i++) {
    const x = 0.19 + i * 0.891
    k.sign(x, 2.351, -4.698, 0.795, 0.13, ['Tea', 'Fresh fruit', 'Matcha'][i], milk, iron)
    for (let j = 0; j < 4; j++)
      panel(k, x, 2.206 - j * 0.078, -4.695, 0.603 - ((j + i) % 3) * 0.08, 0.022, iron)
  }
  for (const z of [-2.42, -6.79]) {
    k.box(-edge + 0.264, 0.192, z, 0.526, 0.384, 3.292, stone)
    k.box(-edge + 0.266, 0.409, z, 0.549, 0.049, 3.3, oak)
    k.box(-edge + 0.028, 0.716, z, 0.061, 0.559, 3.3, oak)
  }
  // The fit-out is inferred. Three staggered tasting samples on a low
  // oak-topped plinth keep the queue and both halves of the doorway clear.
  k.box(-1.626, 0.349, -0.446, 1.042, 0.698, 0.532, stone)
  k.box(-1.626, 0.711, -0.446, 1.098, 0.032, 0.568, oak)
  const teas = ['#d88462', '#697e45', '#924b68']
  for (let i = 0; i < 3; i++) {
    const x = -1.626 + (i - 1) * 0.318
    const rise = [0.087, 0.328, 0.183][i]
    const y = 0.727 + rise
    const z = i === 1 ? -0.493 : -0.352
    k.cyl(x, y - rise / 2, z, 0.137, 0.137, rise, milk, 12)
    k.cyl(x, y + 0.124, z, 0.091, 0.065, 0.248, teas[i], 12)
    k.cyl(x, y + 0.262, z, 0.093, 0.091, 0.03, '#f1dfc4', 12)
    k.cyl(x, y + 0.285, z, 0.101, 0.101, 0.016, milk, 12)
    k.rod(x, y + 0.291, z, x + 0.024, y + 0.383, z, 0.01, iron, 6)
    panel(k, x, y + 0.141, z + 0.086, 0.061, 0.071, milk)
    for (const t of [-1, 0, 1])
      k.cyl(x + t * 0.036, y + 0.031, z + (t ? 0.055 : 0.068), 0.014, 0.014, 0.01, plum, 7, Math.PI / 2)
  }
  // A raised tea landscape and a concealed light over the waiting bench.
  k.at(-edge, 0, -2.506, Math.PI / 2, () => {
    k.box(0, 2.24, 0.057, 3.122, 0.036, 0.112, oak)
    k.box(0, 2.218, 0.075, 3.047, 0.014, 0.044, light)
    k.cyl(0.637, 1.807, 0.024, 0.223, 0.223, 0.035, '#da994f', 24, Math.PI / 2)
    for (const layer of [0, 1]) {
      const tint = layer ? '#6a805c' : '#a9b59a'
      const depth = 0.047 + layer * 0.029
      const ridge = (i: number) => 1.558 - layer * 0.224 + Math.sin(i * 0.381 + layer * 2.2) * 0.141
      for (let i = 0; i < 24; i++) {
        const x = (i - 12) * 0.128
        k.tri([x, 1.111, depth], [x + 0.128, 1.111, depth], [x, ridge(i), depth], tint)
        k.tri([x, ridge(i), depth], [x + 0.128, 1.111, depth], [x + 0.128, ridge(i + 1), depth], tint)
      }
    }
  })
  // Lit drinks poster mounted just inside the right-hand glass.
  k.box(1.859, 1.436, -0.115, 0.876, 1.192, 0.056, '#b4acab')
  panel(k, 1.859, 1.436, -0.081, 0.819, 1.135, '#f3e9cf')
  k.sign(1.859, 1.818, -0.048, 0.674, 0.141, 'HEYTEA', 'transparent', iron, 0, { border: false })
  for (const s of sides) {
    const x = 1.859 + s * 0.133
    k.box(x, (h + 2.026) / 2, -0.115, 0.012, h - 2.026, 0.012, steel)
    const y = 1.331 + s * 0.072
    const ink = s < 0 ? '#cc715a' : '#758d50'
    k.tri([x - 0.111, y + 0.166, -0.073], [x - 0.076, y - 0.166, -0.073], [x + 0.076, y - 0.166, -0.073], ink)
    k.tri([x - 0.111, y + 0.166, -0.073], [x + 0.076, y - 0.166, -0.073], [x + 0.111, y + 0.166, -0.073], ink)
    panel(k, x, y + 0.172, -0.056, 0.247, 0.026, milk)
    panel(k, x, y + 0.228, -0.061, 0.019, 0.093, iron)
    panel(k, x, y, -0.058, 0.081, 0.093, milk)
    for (const t of [-1, 0, 1])
      k.cyl(x + t * 0.045, y - 0.125, -0.058, 0.017, 0.017, 0.007, plum, 7, Math.PI / 2)
  }
}

// Accessorize faces the last window before the F.Hinds return.
// https://www.thelionyard.co.uk/stores/accessorize/
function accessories(k: Kit, w: number, h: number) {
  const gold = 'metal:#b9924c'
  const colours = ['#915040', '#dbac71', '#212535', '#45615c', '#c8837a', '#975570']
  lining(k, w - 0.093, h, 7.593, '#f7e5d8', '#b5947b')
  for (const s of sides) {
    const x = s * 1.851
    k.box(x, 0.188, -0.506, 1.565, 0.376, 0.78, milk)
    k.box(x, 0.381, -0.506, 1.575, 0.021, 0.792, gold)
    for (let i = 0; i < 3; i++) {
      const u = x + (i - 1) * 0.483
      const y = i === 1 ? 0.851 : 0.44
      k.box(u, (0.389 + y) / 2, -0.561, 0.435, y - 0.389, 0.378, '#e8c6b7')
      bag(k, u, y, -0.561, colours[i + (s > 0 ? 3 : 0)])
    }
    k.at((w / 2 - 0.301) * s, 0, -3.426, (-s * Math.PI) / 2, () => {
      for (let i = 0; i < 3; i++) {
        const y = 0.512 + 0.578 * i
        k.box(0, y, 0, 3.982, 0.042, 0.31, milk)
        for (let j = 0; j < 6; j++) bag(k, (j - 2.5) * 0.605, y + 0.021, 0, colours[(j + i) % colours.length])
      }
    })
  }
  for (const x of [-0.823, 0.823]) {
    k.box(x, 0.382, -3.157, 0.836, 0.764, 0.846, '#deae9c')
    k.box(x, 0.791, -3.157, 0.902, 0.054, 0.915, milk)
    for (const s of sides) {
      const u = x + s * 0.206
      k.box(u, 1.021, -3.157, 0.331, 0.416, 0.16, '#473438', -0.147)
      for (const d of sides) k.rod(u, 0.966, -3.035, u + d * 0.121, 1.223, -3.116, 0.011, gold, 6)
    }
  }
  k.sign(0, 1.801, -7.542, 2.724, 0.473, 'Accessorize', 'transparent', '#714127', 0, { font: 'Georgia, serif' })
  k.at(0, 0, -5.936, 0, () => counter(k, 2.331, '#a2655c', milk))
}

export const pettyWestRooms = {
  'SHAKE SHACK': shack,
  TESCO: tesco,
  HEYTEA: heytea,
  Accessorize: accessories,
}
