import type { Kit } from '../kit'
import { oval, panel } from '../regional/millPanels'
import { lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// D10 B291, 150A Scotland Road. The café doors take up most of the
// short wall before the corner. The pet shop windows turn through 20°.
// https://www.geograph.org.uk/photo/7815959
// https://www.grumpypets.co.uk/our-story
const green = 'enamel:#174b38'
const dark = 'enamel:#292a2b'
const yellow = '#f5d646'
const pale = '#ebdfc1'
const head = 2.529
const products = ['#e4d479', '#9a5046', '#618554', '#6593a8', '#966285', '#e2d1b3']

function cafeDoor(k: Kit, w: number) {
  const oak = 'weatheredOak:#a18d7d'
  const orange = 'enamel:#c27038'
  k.at(0.885, 0, -0.024, 0, () => lining(k, 1.706, 2.554, 1.842, '#6a5748', 'slate:#60544b'))
  k.box(0.905, 1.034, -1.693, 1.526, 2.341, 0.055, '#413a32')
  for (const x of [0.478, 1.266]) {
    panel(k, x, 1.483, 0.012, 0.761, 1.236, 'plateGlass:#838b8b')
    k.box(x, 0.484, 0.025, 0.766, 0.968, 0.122, orange)
    k.box(x, 0.503, 0.091, 0.638, 0.684, 0.036, '#b26536')
    k.box(x, 0.946, 0.038, 0.777, 0.112, 0.151, orange)
    k.box(x, 2.155, 0.038, 0.777, 0.128, 0.151, orange)
  }
  for (const x of [0.089, 0.871, 1.661]) k.box(x, 1.087, 0.054, 0.083, 2.175, 0.136, orange)
  k.box(0.854, 2.365, 0.024, 1.751, 0.316, 0.162, oak)
  k.box(1.056, 1.31, 0.168, 0.053, 0.424, 0.056, '#bfae7a')
  k.box(0.517, 0.878, 0.109, 0.318, 0.064, 0.065, 'metal:#958978')
  panel(k, 0.451, 1.471, 0.024, 0.257, 0.231, pale)
  k.box(0.885, 0.009, 0.054, 1.751, 0.076, 0.359, 'stone:#7c6c5b')
  const returnWidth = w - 1.724
  k.box(1.724 + returnWidth / 2, 1.202, 0.042, returnWidth, 2.657, 0.154, dark)
  for (let i = 0; i < 4; i++)
    k.box(1.811 + i * 0.129, 1.541, 0.197, 0.078, 1.341 - i * 0.184, 0.178, products[i])
  k.box(w / 2, 3.11, 0.074, w, 1.042, 0.198, oak)
  for (let x = 0.081; x < w; x += 0.196) k.box(x, 3.157, 0.196, 0.178, 1.054, 0.069, oak)
  oval(k, 1.225, 3.07, 0.243, 1.671, 0.776, dark)
  oval(k, 1.225, 3.07, 0.255, 1.592, 0.729, '#ede5d5')
  k.sign(1.191, 3.271, 0.269, 0.443, 0.139, 'CB4', 'transparent', '#963b38', 0, { border: false })
  k.sign(1.227, 2.999, 0.269, 0.956, 0.327, 'Café', 'transparent', '#a13939', 0, {
    font: 'Georgia',
    weight: 600,
  })
}

function display(k: Kit, w: number) {
  const wood = 'matte:#8a7451'
  // One lining for both the splayed window and the doorway around the corner.
  for (const y of [-0.041, 2.593]) k.box(2.727, y, -1.62, 5.308, 0.086, 3.17, '#978568')
  k.box(2.784, 1.277, -3.053, 5.496, 2.563, 0.104, '#6f6358')
  k.box(0.071, 1.274, -1.535, 0.095, 2.572, 3.081, wood)
  k.box(5.35, 1.274, -2.612, 0.128, 2.572, 0.927, wood)
  for (const x of [1.316, 3.939]) {
    k.at(x + 0.058, 0, -2.755, 0, () => shelves(k, 2.552, wood, products, 5))
    k.box(x, 2.412, -1.584, 1.764, 0.071, 0.151, 'light:#ffedc4')
  }
  // Sacks of food behind the lower rail and a second row on a stand.
  for (let row = 0; row < 2; row++) {
    const z = -0.239 - row * 0.553
    const count = row === 0 ? 12 : 9
    const pitch = 4.916 / count
    const bottom = 0.709 + row * 0.444
    k.box(2.655, bottom - 0.055, z, 5.023, 0.109, 0.371, wood)
    for (let i = 0; i < count; i++) {
      const x = 0.19 + (i + 0.5) * pitch
      const colour = products[(row * 3 + i * 5) % products.length]
      const h = 0.412 + (i % 4) * 0.059
      k.box(x, bottom + h / 2, z, pitch - 0.037, h, 0.235, colour)
      k.box(x, bottom + h + 0.022, z, pitch - 0.079, 0.057, 0.074, colour)
      panel(k, x, bottom + h * 0.594, z + 0.121, pitch * 0.694, h * 0.494, pale)
      panel(k, x, bottom + h * 0.631, z + 0.125, pitch * 0.438, h * 0.139, '#514336')
    }
  }
  // A shallower shelf carries smaller stock beside the reflection of the trees.
  for (const x of [0.917, 4.134]) k.at(x, 0.32, -1.357, 0, () => shelves(k, 1.511, wood, products))
  panel(k, w / 2, 1.581, -0.008, w - 0.081, 1.891, 'plateGlass:#a1b1b2')
  for (const x of [0.056, 1.704, 3.347, w - 0.082]) k.box(x, 1.547, 0.039, 0.082, 2.01, 0.119, dark)
  k.box(w / 2, 0.233, 0.035, w, 0.862, 0.214, dark)
  k.box(w / 2, 0.653, 0.092, w, 0.077, 0.248, pale)
  k.box(w / 2, 0.256, 0.149, w, 0.057, 0.052, '#43433f')
  k.box(w / 2, 2.505, 0.063, w, 0.121, 0.164, dark)
  k.box(w / 2, 3.017, 0.083, w, 1.019, 0.181, yellow)
  k.box(w / 2, 3.011, 0.181, w - 0.104, 0.903, 0.047, green)
  k.sign(w / 2, 3.016, 0.211, w - 0.322, 0.576, 'Grumpy’s Pet Shop', 'transparent', yellow, 0, {
    font: 'Arial',
    weight: 700,
  })
}

function sideDoor(k: Kit, w: number) {
  panel(k, w / 2, 1.266, -0.034, w - 0.044, 2.558, 'plateGlass:#899995')
  for (const x of [0.071, 0.541, 1.72, 2.139]) k.box(x, 1.254, 0.021, 0.084, 2.557, 0.169, dark)
  for (const y of [0.244, 2.179, 2.493]) k.box(w / 2, y, 0.054, w, 0.109, 0.136, dark)
  k.box(w / 2, 0.066, 0.013, w, 0.257, 0.186, green)
  k.box(1.584, 1.161, 0.141, 0.045, 0.458, 0.055, 'metal:#ab926d')
  k.box(w / 2, 3.013, 0.074, w, 0.993, 0.162, green)
}

export default {
  id: 'w135919639',
  name: 'Grumpy’s Pet Shop',
  aliases: ["Grumpy's"],
  view: [1940.591, -1823.869, 1939.85, -1816.893, 1.677],
  wall: 'stock:#b8a890',
  roof: 'metal:#77746d',
  eaves: 3.279,
  roofRise: 0,
  shopOpenings: [
    { from: [1944.6, -1815.7], to: [1942.5, -1816.7], head },
    { from: [1942.5, -1816.7], to: [1937, -1817.1], head },
    { from: [1937, -1817.1], to: [1937, -1814.9], head },
  ],
  facade(k, { a, w }) {
    if (a[0] === 1944.6) k.at(-w / 2, 0, 0, 0, () => cafeDoor(k, w))
    else if (a[0] === 1942.5) k.at(-w / 2, 0, 0, 0, () => display(k, w))
    else if (a[1] === -1817.1) k.at(-w / 2, 0, 0, 0, () => sideDoor(k, w))
    else {
      k.box(0, 3.236, 0.043, w + 0.051, 0.098, 0.159, dark)
      k.box(0, 0.116, 0.027, w, 0.426, 0.081, 'brick:#825442')
      if (w > 8) {
        for (const x of [-w * 0.254, w * 0.254]) {
          k.box(x, 1.964, 0.022, 1.177, 0.648, 0.071, 'glass:#737f75')
          for (const y of [1.641, 2.296]) k.box(x, y, 0.061, 1.236, 0.056, 0.084, pale)
        }
      }
    }
    return true
  },
} satisfies BuildingDetail
