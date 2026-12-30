import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet } from '../regional/homeFinish'
import { bag, clothesRail, dummy } from './burleighClothes'
import { bistro, counter, lining, shelves } from './displayJoinery'

// Positions along edge 8 of 31–39, facing the windows. The old front
// colours are retained. Fittings and the division behind the last mullion
// are estimates for the more recent occupants.
const wood = '#bd8d5a'
const milk = '#f3ebe0'
const iron = '#292e33'
const brass = 'metal:#be9856'
const sides = [-1, 1]

// Only the top of the rear cabinets shows above the window displays.
// Group the back stock by colour and keep the label detail near the glass.
function backStock(k: Kit, w: number, finish: string, stock: string[]) {
  k.box(0, 0.479, 0, w, 0.958, 0.336, finish)
  k.box(0, 1.522, -0.149, w, 1.128, 0.037, finish)
  for (const s of sides) k.box(s * (w / 2 - 0.017), 1.522, 0.019, 0.034, 1.128, 0.298, finish)
  const n = Math.round(w / 0.385)
  const pitch = (w - 0.068) / n
  for (let j = 0; j < 2; j++) {
    const y = 0.958 + j * 0.554
    k.box(0, y + 0.024, 0, w, 0.048, 0.359, finish)
    for (let i = 0; i < n; i++) {
      const h = 0.231 + ((i + j) % 4) * 0.057
      k.box(
        (i + 0.5 - n / 2) * pitch,
        y + 0.048 + h / 2,
        0.011,
        pitch - 0.028,
        h,
        0.238,
        stock[(i + j) % stock.length]
      )
    }
  }
}

function jiamart(k: Kit) {
  // https://www.jiamart.co.uk/stores
  // A narrow aisle beside the checkout, drinks fridge and noodle packets.
  k.at(1.95, 0, 0, 0, () => lining(k, 3.62, 2.53, 5.95, '#dfd3b7', '#bca279'))
  const packets = ['#b13b2e', '#ddba52', '#567b53', '#e6dbc0', '#e58b4e']
  k.at(1.95, 0, -5.7, 0, () => backStock(k, 3.24, wood, packets))
  k.at(0.39, 0, -3.31, Math.PI / 2, () => {
    shelves(k, 2.11, iron, ['#bc6a4e', '#7395a3', '#d6c893', '#91b69c'], 3)
    sheet(k, -1.02, 1.02, 0.14, 2.07, 0.18, 'plateGlass:#a7c2cd')
    k.box(0, 2.044, 0.18, 2.1, 0.075, 0.047, 'light:#e4f3f3')
    k.box(0, 1.06, 0.182, 0.05, 1.96, 0.033, iron)
    for (const s of sides) k.box(s * 0.059, 1.1, 0.216, 0.025, 0.48, 0.044, brass)
  })
  k.at(2.73, 0, -1.862, 0, () => counter(k, 1.57, '#77442f', milk))
  // Two runs of labelled produce crates rising behind the low green stall.
  k.box(2.49, 0.324, -0.711, 1.973, 0.648, 0.878, '#386747')
  for (let row = 0; row < 2; row++) {
    const h = 0.656 + 0.193 * row
    const z = -0.474 - 0.447 * row
    for (let i = 0; i < 3; i++) {
      const x = 1.84 + i * 0.649
      k.box(x, (h + 0.7) / 2, z, 0.624, h - 0.526, 0.423, wood)
      k.box(x, h + 0.064, z + 0.216, 0.158, 0.063, 0.014, milk)
      const tone = ['#ce4639', '#e69a36', '#a4b951', '#609344', '#e6c552', '#743947'][i + 3 * row]
      for (const t of [-1, 0, 1]) {
        const u = x + 0.188 * t
        const v = z + 0.037 * t * (row ? -1 : 1)
        k.cyl(u, h + 0.122, v, 0.096, 0.058, 0.071, tone, 6)
        k.cyl(u, h + 0.196, v, 0.051, 0.096, 0.077, tone, 6)
      }
    }
  }
  k.box(2.476, 1.456, -1.084, 1.902, 0.048, 0.297, wood)
  for (const s of sides) k.box(2.476 + s * 0.9, 1.041, -1.139, 0.037, 0.819, 0.06, wood)
  for (let i = 0; i < 8; i++) {
    const x = 1.736 + i * 0.211
    k.cyl(x, 1.57, -1.071, 0.089, 0.066, 0.18, packets[i % 5], 8)
    k.cyl(x, 1.665, -1.071, 0.096, 0.096, 0.013, milk, 8)
  }
}

function scope(k: Kit) {
  // https://charityretail.org.uk/shops/CS-17860
  const fabric = ['#955061', '#455c73', '#d1a86b', '#63816e']
  k.at(7.15, 0, 0, 0, () => lining(k, 6.22, 2.53, 5.77, '#d9c9b8', '#af936b'))
  k.at(5.99, 0, -4.95, 0, () => clothesRail(k, 3.36, fabric, true))
  k.at(9.02, 0, -5.534, 0, () => backStock(k, 1.94, '#72455f', fabric))
  k.at(8.63, 0, -3.86, 0, () => counter(k, 1.87, '#78355f', milk))
  k.at(6.36, 0, -2.76, 0.2, () => clothesRail(k, 2.68, fabric))
  // Mr Ignavy, 29 October 2021. Three dressed figures, handbags to the
  // left, and dark clothing rails seen through the door to their right.
  // https://www.geograph.org.uk/photo/7036341
  dummy(k, 5.318, -0.582, '#823140', true)
  dummy(k, 6.386, -0.681, '#644652', true)
  dummy(k, 7.117, -0.564, '#233950', false)
  k.box(9.574, 0.01, -0.672, 1.061, 0.02, 1.273, iron)
  for (const s of sides) k.box(4.581 + s * 0.291, 1.02, -0.66, 0.027, 2.04, 0.312, wood)
  for (let i = 0; i < 4; i++) {
    const y = 0.545 + i * 0.482
    k.box(4.581, y - 0.019, -0.66, 0.581, 0.038, 0.311, wood)
    bag(k, 4.581, y, -0.626, fabric[i])
  }
  k.at(8.238, 0, -0.875, -0.413, () => clothesRail(k, 1.358, fabric, true))
  // Two campaign posters hang against the right edge of the display light.
  for (const x of [8.092, 8.564]) k.box(x, 1.493, -0.153, 0.009, 1.994, 0.01, iron)
  for (const [i, paper] of ['#ffd72a', '#146c9e'].entries()) {
    const y = 0.902 + i * 0.821
    const ink = i ? milk : '#175782'
    k.box(8.328, y, -0.137, 0.603, 0.776, 0.013, paper)
    k.box(8.328, y + 0.209, -0.127, 0.462, 0.114, 0.009, ink)
    for (let j = 0; j < 4; j++)
      k.box(8.328, y + 0.06 - j * 0.059, -0.127, 0.388 - (j % 2) * 0.092, 0.023, 0.009, ink)
  }
}

function phone(k: Kit) {
  const cases = ['#dd7665', '#53678d', '#3f8583', '#bb99bc', '#48525f']
  k.at(13.65, 0, 0, 0, () => lining(k, 6.22, 2.53, 5.91, '#a9afb5', '#807976'))
  k.at(12.48, 0, -5.66, 0, () => backStock(k, 2.64, iron, cases))
  k.at(14.67, 0, -3.34, 0, () => counter(k, 3.55, iron, '#ccd3d2'))
  k.box(14.32, 0.954, -3.32, 0.949, 0.028, 0.431, '#376d6e')
  for (const s of sides) k.box(14.32 + s * 0.143, 0.981, -3.34, 0.116, 0.026, 0.192, iron)
  // Packaged phone cases hanging from two dark slat panels.
  for (const [panel, angle] of [
    [12.991, 0.11],
    [15.648, -0.159],
  ]) {
    k.at(panel, 0, -0.792, angle, () => {
      k.box(0, 1.037, -0.093, 1.409, 2.074, 0.141, iron)
      for (let j = 0; j < 4; j++) {
        const y = 0.704 + j * 0.342
        k.box(0, y + 0.154, -0.019, 1.392, 0.024, 0.053, '#999ea4')
        for (let i = 0; i < 6; i++) {
          const x = (i - 2.5) * 0.224
          k.box(x, y, 0.012, 0.163, 0.287, 0.057, milk)
          k.box(x, y - 0.02, 0.052, 0.116, 0.212, 0.026, cases[(i + j) % cases.length])
          k.box(x - 0.026, y + 0.053, 0.068, 0.041, 0.046, 0.009, iron)
        }
      }
      k.box(0, 2.065, 0.035, 1.407, 0.053, 0.233, 'light:#ddf3ff')
    })
  }
  k.box(14.341, 0.381, -0.485, 1.01, 0.762, 0.446, '#385667')
  k.box(14.341, 0.795, -0.485, 1.088, 0.066, 0.473, milk)
  for (let i = 0; i < 4; i++) {
    const x = 13.984 + i * 0.235
    k.box(x, 0.851, -0.486, 0.161, 0.046, 0.132, iron)
    k.box(x, 0.971, -0.476, 0.117, 0.208, 0.03, iron, -0.261)
    k.box(x, 0.975, -0.46, 0.099, 0.176, 0.007, cases[i], -0.261)
  }
}

function manicure(k: Kit) {
  // Paired stools, a curing lamp and a light bar spanning the worktop.
  const pink = '#812848'
  for (const s of sides) {
    k.cyl(s * 0.649, 0.038, 0, 0.184, 0.216, 0.076, brass, 8)
    k.cyl(s * 0.649, 0.243, 0, 0.039, 0.039, 0.338, brass, 6)
    k.cyl(s * 0.649, 0.453, 0, 0.236, 0.23, 0.091, pink, 8)
    k.box(s * 0.845, 0.721, 0, 0.097, 0.495, 0.417, pink, 0, 0, -s * 0.071)
    k.box(0, 0.354, s * 0.438, 0.524, 0.708, 0.083, brass)
    k.box(0, 0.931, s * 0.354, 0.03, 0.348, 0.03, brass)
  }
  k.box(0, 0.732, 0, 0.622, 0.05, 1.061, milk)
  k.box(0, 1.119, 0, 0.056, 0.052, 0.773, 'light:#fff3ce')
  k.box(0.117, 0.808, 0, 0.171, 0.104, 0.279, milk)
  k.box(0.205, 0.791, 0, 0.007, 0.068, 0.217, '#706782')
  k.box(-0.135, 0.791, 0, 0.092, 0.067, 0.302, pink)
  k.box(0, 0.788, -0.449, 0.398, 0.062, 0.138, '#757e86')
  for (const [i, tint] of ['#b74c59', '#e68c79', '#834888'].entries()) {
    const x = (i - 1) * 0.099
    k.box(x, 0.856, -0.448, 0.066, 0.074, 0.063, tint)
    k.box(x, 0.924, -0.448, 0.033, 0.062, 0.033, iron)
  }
}

function nails(k: Kit) {
  // https://www.treatwell.co.uk/place/cb1-cambridge-nails/
  k.at(20.15, 0, 0, 0, () => lining(k, 6.22, 2.53, 5.92, '#e3e6e2', '#8d8c89'))
  // The 2021 photograph shows the clear central aisle, burgundy backs
  // to the left and a pale row of counters beneath tube lights.
  // https://www.geograph.org.uk/photo/7036320
  k.at(21.913, 0, -4.761, 0, () => counter(k, 1.942, '#e0dfd7', milk))
  for (let i = 0; i < 11; i++) k.box(20.15, 0.002, -0.305 - 0.448 * i, 6.058, 0.004, 0.032, '#b1b0ab')
  for (const x of [17.453, 22.8]) k.box(x, 2.499, -2.448, 0.087, 0.063, 4.327, 'light:#fffdee')
  for (const x of [18.452, 21.945]) {
    for (const z of [-1.098, -2.879]) k.at(x, 0, z, x < 20 ? 0.18 : -0.18, () => manicure(k))
    k.box(x, 2.284, -1.098, 0.017, 0.492, 0.017, brass)
    k.ball(x, 1.941, -1.098, 0.138, 0.138, 0.138, 'light:#ffedce')
  }
  const polish = ['#893757', '#a3313c', '#db6459', '#f6a19d', '#d8a6bc', '#735174']
  k.box(20.15, 1.078, -5.706, 3.27, 2.156, 0.235, milk)
  for (let j = 0; j < 3; j++) {
    const y = 1.095 + j * 0.372
    k.box(20.15, y - 0.018, -5.503, 3.21, 0.036, 0.208, brass)
    for (let i = 0; i < 12; i++) {
      const x = 18.885 + i * 0.23
      k.box(x, y + 0.061, -5.479, 0.13, 0.122, 0.111, polish[(i + j) % polish.length])
      k.box(x, y + 0.164, -5.479, 0.066, 0.084, 0.072, iron)
    }
  }
}

function mind(k: Kit) {
  // https://charityretail.org.uk/shops/CS-15691
  const stock = ['#365285', '#597768', '#ae5539', '#e4c195']
  k.at(25.79, 0, 0, 0, () => lining(k, 4.356, 2.53, 5.811, '#d7c9aa', '#b19471'))
  k.at(25.18, 0, -5.552, 0, () => backStock(k, 2.749, '#63442d', stock))
  k.at(26.081, 0, -2.594, -0.084, () => clothesRail(k, 1.947, ['#c32729', '#32303d', '#507660'], true))
  k.at(24.63, 0, -3.457, 0, () => counter(k, 1.676, '#385875', wood))
  // Red dress and rail to the right, household goods to the left.
  dummy(k, 26.254, -0.616, '#bd2534', true, 0.162)
  // Ceramic pieces, a shaded lamp and books on the two-tier window bench.
  for (const s of sides) k.box(24.762 + s * 0.824, 0.572, -0.52, 0.083, 1.144, 0.49, wood)
  for (const y of [0.535, 1.174]) k.box(24.762, y, -0.52, 1.566, 0.06, 0.49, wood)
  for (let i = 0; i < 13; i++) {
    const h = 0.252 + (i % 4) * 0.048
    k.box(24.053 + i * 0.112, 0.565 + h / 2, -0.46, 0.108, h, 0.217, stock[i % stock.length])
  }
  k.cyl(24.201, 1.306, -0.481, 0.145, 0.071, 0.204, '#436776', 8)
  k.cyl(24.201, 1.458, -0.481, 0.055, 0.145, 0.1, '#84a8ab', 8)
  k.cyl(24.201, 1.566, -0.481, 0.061, 0.053, 0.116, '#436776', 8)
  bag(k, 24.686, 1.204, -0.532, '#ad5d39')
  k.cyl(25.216, 1.236, -0.505, 0.141, 0.155, 0.064, brass, 8)
  k.cyl(25.216, 1.447, -0.505, 0.022, 0.022, 0.382, brass, 6)
  k.cyl(25.216, 1.72, -0.505, 0.134, 0.236, 0.312, 'light:#ffda9c', 10)
}

function hanami(k: Kit) {
  // The corner glazing wraps a single seating area. Follow the splay
  // with the floor and ceiling so neither projects onto Burleigh Place.
  // https://www.loopnet.com/Listing/39-Burleigh-St-Cambridge/23747193/
  const plan: Vec2[] = [
    [27.968, 0],
    [29.838, 0],
    [33.701, -4.322],
    [33.701, -7.225],
    [27.968, -7.225],
  ]
  k.convexGround(plan, 0, '#bfa481')
  k.convexGround(plan.slice().reverse(), 2.53, '#f1e3ca')
  const sage = '#687f6c'
  k.box(27.996, 1.265, -3.612, 0.056, 2.53, 7.224, '#ead4b6')
  k.box(30.834, 1.265, -7.192, 5.736, 2.53, 0.066, sage)
  k.box(33.673, 1.265, -5.768, 0.056, 2.53, 2.838, '#e5c69a')
  // A pair of small botanical prints on the long wall facing the corner.
  for (const z of [-2.084, -3.712])
    k.at(28.042, 1.617, z, Math.PI / 2, () => {
      k.box(0, 0, 0, 0.869, 1.142, 0.036, wood)
      k.box(0, 0, 0.023, 0.759, 1.032, 0.01, milk)
      k.box(0, -0.047, 0.033, 0.018, 0.762, 0.01, sage)
      for (let i = 0; i < 5; i++) {
        const side = i % 2 ? -1 : 1
        k.box(
          side * 0.116,
          -0.191 + i * 0.137,
          0.036,
          0.301,
          0.09,
          0.01,
          i % 2 ? sage : '#b68658',
          0,
          0,
          side * 0.597
        )
      }
    })
  k.at(31.626, 0, -5.524, 0, () => counter(k, 3.19, '#a86c4b', milk))
  k.at(31.71, 0, -6.978, 0, () => backStock(k, 3.32, wood, [milk, '#a38b66', '#ccd1b8', '#825144']))
  for (const [x, z] of [
    [29.128, -0.914],
    [30.641, -2.197],
    [31.991, -3.914],
    [28.827, -4.866],
  ]) {
    k.at(x, 0, z, 0.843, () => {
      bistro(k, wood, sage)
      k.cyl(-0.104, 0.802, 0.026, 0.121, 0.074, 0.104, milk, 8)
      k.cyl(-0.104, 0.855, 0.026, 0.103, 0.103, 0.009, '#cc7355', 8)
    })
    k.box(x, 2.323, z, 0.017, 0.414, 0.017, iron)
    k.cyl(x, 2.021, z, 0.084, 0.209, 0.218, '#bf654d', 10)
    k.cyl(x, 1.914, z, 0.169, 0.169, 0.027, 'light:#ffe4ac', 10)
  }
}

export function cornerDisplays(k: Kit) {
  k.at(0, 0.04, -0.06, 0, () => {
    jiamart(k)
    scope(k)
    phone(k)
    nails(k)
    mind(k)
    hanami(k)
  })
}
