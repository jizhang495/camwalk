import type { Kit } from '../kit'
import { hipped, on } from '../regional/groveParts'
import { planter, trailingVine } from '../regional/millTenisonDisplays'
import { shopGlass } from './andrewArcadeRow'
import { counter, lining, shelves } from './displayJoinery'
import { band, parade } from './miltonParade'
import { fascia, leaf, white } from './miltonShopfronts'
import type { BuildingDetail } from './types'

// Dark fine transoms, a deep central door and long displays of stock.
// https://www.cambridgecyrenians.org.uk/articles/free-compost
// https://camhomeandgarden.co.uk/wp-content/uploads/2021/04/CamHome-LO-RES-9582.jpg
const brick = 'stock:#d28d6e:#834f3e:0.634',
  tile = 'slate:#716761',
  oak = '#372f2b'
const board = { name: 'Cam Home & Garden', paint: '#303752', ink: white }
const colours = ['#c5aa63', '#49795e', '#dfddd4', '#af6658', '#547796']
const deep = 1.257,
  head = 2.963,
  eaves = 6.328,
  ridge = 7.507

function display(k: Kit, w: number) {
  shopGlass(k, w / 2, w, head, oak, 0.213)
  k.box(w / 2, 2.515, 0.061, w, 0.039, 0.064, oak)
  const n = Math.ceil(w / 0.164)
  for (let i = 1; i < n; i++) k.box((w * i) / n, 2.742, 0.04, 0.015, 0.433, 0.022, oak)
  for (const y of [2.677, 2.814]) k.box(w / 2, y, 0.037, w, 0.014, 0.025, oak)
}

function greenhouse(k: Kit, x: number) {
  const wood = '#9d6f41'
  for (const s of [-1, 1]) k.box(x + s * 0.906, 1.015, -0.622, 0.056, 2.132, 0.079, wood)
  for (let i = 0; i < 4; i++) {
    const y = 0.428 + i * 0.473
    k.box(x, y, -0.614, 1.947, 0.049, 0.466, wood)
    if (i > 2) continue
    for (let j = 0; j < 4; j++) {
      const u = x - 0.672 + 0.447 * j
      if (j === i || (j === 3 && i === 1)) planter(k, u, y + 0.021, -0.62, 0.143, i + j)
      else {
        k.box(u, y + 0.167, -0.64, 0.371, 0.289, 0.333, colours[(i + j) % 5])
        k.box(u, y + 0.209, -0.463, 0.267, 0.086, 0.021, white)
      }
    }
  }
  trailingVine(k, x + 0.924, 2.019, -0.506, 1)
}

function shop(k: Kit, w: number) {
  const x = w * 0.645,
    left = x - 0.996,
    right = x + 0.996
  k.box(1.683, 3.256, 0.081, 3.4, 0.659, 0.156, board.paint)
  k.at(3.361, 0, 0, 0, () => fascia(k, w - 3.361, band, band - head, board))
  k.box(w / 2, head + 0.092, 0.176, w, 0.084, 0.022, white)
  display(k, left)
  k.at(right, 0, 0, 0, () => display(k, w - right))
  k.at(left, 0, 0, Math.PI / 2, () => display(k, deep))
  k.at(right, 0, -deep, -Math.PI / 2, () => display(k, deep))
  k.at(x, 0, -deep, 0, () => {
    leaf(k, 0, head, oak)
    for (const s of [-1, 1]) shopGlass(k, s * 0.761, 0.489, head, oak, 0.224)
  })
  k.box(w / 2, -0.046, -deep / 2, w, 0.087, deep, '#997654')
  k.box(w / 2, head + 0.024, -deep / 2, w, 0.078, deep, '#e5d6c2')
  for (const u of [0.032, w - 0.032]) k.box(u, head / 2, -deep / 2, 0.068, head, deep, oak)
  k.at(w / 2, 0, -deep, 0, () => lining(k, w, head + 0.085, 3.122, '#bdb19b', '#988169'))
  for (let i = 0; i < 4; i++) {
    const u = ((i + 0.5) * w) / 4
    k.at(u, 0, -4.044, 0, () => shelves(k, w / 4 - 0.168, '#887252', colours, 4))
  }
  k.at(x, 0, -2.672, 0, () => counter(k, 2.627, '#467352', white))
  for (const u of [1.553, left - 1.232, right + 1.098]) greenhouse(k, u)
  // Garden tools hang from the end display above the packets of seed.
  k.box(w - 0.547, 1.877, -0.647, 0.996, 0.086, 0.123, oak)
  for (let i = 0; i < 5; i++) {
    const u = w - 0.899 + i * 0.181
    k.box(u, 1.252, -0.564, 0.039, 1.376, 0.041, i % 2 ? '#8b5a32' : '#b18755')
    k.box(u, 0.528, -0.558, 0.164, 0.274, 0.063, i % 2 ? 'metal:#7b7d76' : 'metal:#285649')
  }
}

const model: BuildingDetail = {
  id: 'w629906247',
  name: 'Cam Home & Garden',
  view: [1098.687, -1806.983, 1089.503, -1813.656, 3.319],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 11) return false
    parade(k, points, 3, 5, 9, brick, eaves, (w) => shop(k, w), { sideBay: 3.361 })
    on(k, points[3], points[5], (w) =>
      hipped(k, [0, -9.439, w, 0], [eaves, ridge], tile, { over: 0.104, trim: '#56463f', ends: [3.514, 3.408] })
    )
    return true
  },
}
export default model
