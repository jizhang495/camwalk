import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { glazedEntrance } from '../blocks/shopDisplays'
import { panel } from '../wallPanel'
import { bottleRack } from './hillsDisplay'
import { hairCare, planter, stylingChair } from './millTenisonDisplays'
import type { ShopRoom } from './parade'

// High Street, Chesterton, the low parade at Nos. 97, 99 and 101.
// The photographs at https://wanderlog.com/place/details/1478696/small-fry
// show the return window at No. 97 and the sightline to the clock and
// drinks fridge. Small print and temporary notices change. Leave them out.
const ink = '#20232a'
const steel = 'metal:#abb0af'
const cream = '#f4ead3'
const glass = 'plateGlass:#a1b7be'

function cooler(k: Kit) {
  k.box(0, 1.106, 0, 0.914, 2.212, 0.695, ink)
  panel(k, 0, 2.064, 0.35, 0.864, 0.25, '#9d302b')
  for (const side of [-1, 1]) k.box(side * 0.389, 1.044, 0.444, 0.019, 1.632, 0.024, 'light:#e9f9ff')
  const cans = ['#792b2c', '#385040', '#d6ad64', '#526888', '#812d25']
  for (let i = 0; i < 5; i++) {
    const y = 0.235 + 0.319 * i
    k.box(0, y, 0.398, 0.81, 0.028, 0.165, steel)
    for (let j = 0; j < 5; j++) {
      const x = (j - 2) * 0.147
      const h = i > 2 ? 0.261 : 0.178
      const tint = cans[(j + i * 3) % cans.length]
      k.cyl(x, y + 0.014 + h / 2, 0.412, 0.054, 0.059, h, tint, 6)
      k.cyl(x, y + h + 0.021, 0.412, 0.044, 0.051, 0.014, steel, 6)
      panel(k, x, y + h * 0.64, 0.47, 0.072, 0.033, cream)
    }
  }
  k.box(0, 1.04, 0.497, 0.847, 1.725, 0.008, glass)
  for (const x of [-0.418, 0.418]) k.box(x, 1.04, 0.497, 0.027, 1.735, 0.038, ink)
}

// One shallow corner case, with the tiling and moulded rails wrapping
// back into the doorway. The plane of the glass is z=0 in each elevation.
function fryWindow(k: Kit, w: number, h: number) {
  k.box(0, 0.413, -0.036, w, 0.984, 0.063, '#cdb2a6')
  const n = Math.round(w / 0.146)
  const reds = ['#ab3a32', '#ae362b', '#ac312a', '#aa362f']
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w
    for (let j = 0; j < 6; j++)
      panel(k, x, 0.076 + j * 0.15, 0, w / n - 0.003, 0.147, reds[(i + 3 * j) % reds.length])
  }
  k.box(0, 0.725, 0.01, w, 0.068, 0.026, ink)
  panel(k, 0, 0.725, 0.026, w, 0.032, cream)
  k.box(0, 0.916, -0.013, w, 0.046, 0.12, ink)
  k.box(0, 0.947, -0.015, w, 0.019, 0.104, 'weatheredOak:#757a79')
  k.box(0, (h + 0.95) / 2, 0, w, h - 0.95, 0.008, glass)
  for (const side of [-1, 1]) k.box(side * (w / 2 - 0.021), (h + 0.95) / 2, 0, 0.043, h - 0.95, 0.058, ink)
  k.box(0, h - 0.038, -0.02, w, 0.084, 0.101, ink)
  k.cyl(w * 0.369, h - 0.143, 0.009, 0.057, 0.057, 0.018, ink, 12, Math.PI / 2)
}

const smallFry: ShopRoom = (k, w, h, door, opening) => {
  const left = 0.143 - w / 2
  const corner = door - opening / 2 - 0.221
  const right = corner + opening
  const depth = 5.818
  lining(k, w - 0.117, h, depth, 'paintedStock:#e2c88e', '#8e8170')
  // The left wall is the exposed end of the building. Bring the
  // painted lining in beyond the return of the outside brick.
  k.box(left + 0.118, h / 2, -depth / 2, 0.121, h, depth, 'paintedStock:#e3c994')
  k.sign(0, h + 0.316, 0.319, 2.962, 0.44, 'SMALL FRY', 'transparent', cream, 0, { border: false })
  k.at((left + corner) / 2, 0, 0.291, 0, () => fryWindow(k, corner - left, h))
  k.at(corner, 0, -0.307, Math.PI / 2, () => {
    fryWindow(k, 1.196, h)
    k.sign(0, 1.941, 0.009, 0.681, 0.105, 'SMALL FRY', 'transparent', '#af392d', 0, { border: false })
    panel(k, 0, 1.881, 0.012, 0.672, 0.005, '#af392d')
  })
  k.box(corner, 0.916, 0.291, 0.092, 0.053, 0.092, ink)
  k.box(corner, 0.947, 0.291, 0.081, 0.018, 0.081, 'weatheredOak:#757a79')
  k.box(corner, 0.725, 0.291, 0.045, 0.068, 0.046, ink)
  k.box(corner, (h + 0.942) / 2, 0.291, 0.061, h - 0.942, 0.059, ink)
  k.at(corner + opening / 2, 0, -0.991, 0, () => glazedEntrance(k, opening, h, ink, false, true))
  k.box((left - w / 2) / 2, h / 2, 0.121, 0.143, h, 0.384, ink)
  k.box((right + w / 2) / 2, h / 2, -0.339, w / 2 - right, h, 1.282, ink)
  k.box(0, -0.044, 0.139, w, 0.071, 0.307, 'stone:#ac9d83')
  k.box(0, h - 0.023, 0.131, w, 0.047, 0.323, ink)
  k.box(0, h - 0.077, -depth / 2, 0.219, 0.154, depth, '#a5907f')
  k.box(1.118, h - 0.125, -4.961, 1.875, 0.034, 0.061, 'light:#fff2bf')
  // Extraction, red menu panels and a sloping heated case beside the range.
  k.at(left + 0.095, 0, -3.259, Math.PI / 2, () => {
    k.box(0, 0.481, 0.339, 2.853, 0.962, 0.673, steel)
    k.box(0, 1.017, 0.41, 2.616, 0.088, 0.675, '#855429')
    for (const x of [-0.95, -0.318, 0.318, 0.95]) {
      k.box(x, 1.081, 0.477, 0.598, 0.049, 0.401, steel)
      for (let j = -1; j <= 1; j++) {
        const height = j ? 0.075 : 0.114
        k.box(
          x + 0.132 * j,
          1.1 + height / 2,
          0.529,
          0.151,
          height,
          0.218,
          j ? '#cc8639' : '#e9ab49',
          0,
          j * 0.17
        )
      }
    }
    for (const x of [-1.305, 0, 1.305]) k.box(x, 1.296, 0.719, 0.024, 0.521, 0.024, steel, -0.309)
    k.box(0, 1.296, 0.719, 2.639, 0.52, 0.009, glass, -0.309)
    k.box(0, 1.565, 0.336, 2.768, 0.076, 0.662, steel)
    k.box(0, 1.517, 0.556, 2.702, 0.012, 0.071, 'light:#ffce7a')
    k.box(0, 2.072, 0.131, 2.939, 0.804, 0.279, '#6d5547')
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.709
      panel(k, x, 2.072, 0.274, 0.688, 0.717, '#a93126')
      panel(k, x, 2.337, 0.278, 0.482, 0.064, cream)
      for (let j = 0; j < 7; j++) {
        const y = 2.231 - j * 0.066
        panel(k, x - 0.094, y, 0.278, 0.325 + ((i + j) % 3) * 0.042, 0.016, cream)
        panel(k, x + 0.229, y, 0.278, 0.063, 0.015, cream)
      }
    }
  })
  k.at(1.783, 0, -5.366, 0, () => cooler(k))
  k.box(-1.161, 1.068, -5.736, 1.279, 2.136, 0.063, '#463931')
  panel(k, -1.161, 1.578, -5.699, 1.124, 0.952, 'glass:#414748')
  k.box(-1.161, 1.067, -5.641, 1.265, 0.043, 0.162, steel)
  k.box(-0.881, 0.594, -5.679, 0.216, 0.04, 0.068, steel)
  k.at(0.274, h - 0.4, -5.741, 0, () => {
    k.cyl(0, 0, 0, 0.205, 0.205, 0.06, steel, 20, Math.PI / 2)
    k.cyl(0, 0, 0.034, 0.187, 0.187, 0.015, cream, 20, Math.PI / 2)
    for (let i = 0; i < 12; i++) {
      const t = (i * Math.PI) / 6
      k.box(0.159 * Math.cos(t), 0.159 * Math.sin(t), 0.044, 0.023, 0.008, 0.004, ink, 0, 0, t)
    }
    k.box(0.052, -0.036, 0.047, 0.151, 0.013, 0.009, ink, 0, 0, -0.601)
    k.box(0.026, 0.036, 0.047, 0.011, 0.099, 0.009, ink, 0, 0, -0.62)
  })
  k.at(-1.01, 0, -1.667, 0, () => counter(k, 2.789, '#b7ab91', steel))
  k.box(0.127, 0.48, -3.352, 0.488, 0.956, 2.717, '#a39884')
  k.box(0.127, 0.987, -3.352, 0.531, 0.058, 2.77, steel)
  k.box(-0.764, 0.838, -0.069, 3.132, 0.048, 0.574, cream)
  k.box(-1.311, 1.014, -0.013, 1.452, 0.297, 0.419, steel)
  for (let i = 0; i < 6; i++) {
    const x = 0.043 + i * 0.115
    k.cyl(x, 0.954, -0.031, 0.04, 0.051, 0.184, i < 2 ? '#742634' : '#314867', 6)
    k.cyl(x, 1.073, -0.031, 0.024, 0.031, 0.054, ink, 6)
    panel(k, x, 0.974, 0.017, 0.054, 0.047, i < 2 ? cream : '#7eacce')
  }
}
smallFry.ownFront = true

// n9175592037, hairdresser, and n7313008157, convenience shop. Their
// current fascias and exact floor layouts are less certain. Keep the
// documented trades legible through the windows without naming tenants.
const salon: ShopRoom = (k, w, h) => {
  lining(k, w - 0.181, h, 5.688, 'render:#e5dbd0', '#ad8966')
  k.sign(0, h + 0.32, 0.32, 1.915, 0.425, 'Hair', 'transparent', '#efe3d6', 0, {
    font: 'Georgia',
    border: false,
  })
  for (const z of [-1.413, -3.318]) k.at(2.374, 0, z, -Math.PI / 2, () => stylingChair(k, false, 0.081))
  k.at(-0.753, 0, -5.551, 0, () => stylingChair(k, false, -0.182))
  k.at(1.358, 0, -5.31, 0, () => hairCare(k, false))
  k.at(0.571, 0, -0.421, 0, () => hairCare(k, false))
  k.at(-1.817, 0, -3.176, 0, () => counter(k, 1.144, '#d2bfac', ink))
  planter(k, 1.816, 0, -0.328, 0.203, 3, 0.769)
}

// Licence records for 101 differ from the mapped name.
// https://onlicence.uk/premises/shan-s-store-cb4-d3140afd18
const groceries: ShopRoom = (k, w, h) => {
  const stock = ['#ad5933', '#425772', '#714037', '#a9a779', '#d2aa62', '#68867b']
  lining(k, w - 0.165, h, 5.937, '#ded7c5', '#a09688')
  k.sign(0, h + 0.32, 0.32, 3.836, 0.403, 'Groceries & Wines', 'transparent', '#ede2c3', 0, {
    border: false,
  })
  k.at(1.087, 0, -5.669, 0, () => shelves(k, 2.471, '#74776a', stock, 5))
  k.at(-0.967, 0, -5.491, 0, () => cooler(k))
  k.at(-2.227, 0, -4.274, Math.PI / 2, () => shelves(k, 2.169, '#8b7459', stock))
  k.at(-2.227, 0, -1.483, Math.PI / 2, () => bottleRack(k, 2.146, 4, '#7b5038'))
  k.at(0.79, 0, -3.156, 0, () => counter(k, 1.982, '#765639', '#444037'))
  k.at(-0.521, 0, -0.384, 0, () => bottleRack(k, 2.357, 2, '#885b3c'))
}

export const chestertonHighShops: ShopRoom[] = [smallFry, salon, groceries]
