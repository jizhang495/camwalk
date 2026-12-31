import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { lightBicycle } from '../regional/stEdmundsCycles'
import { panel } from '../wallPanel'
import { counter } from './displayJoinery'
import { spray } from './planting'
import { backBar } from './regentShopRooms'

// https://www.nicolalovell.co.uk/the-gonville-hotel
// The former Cotto dining room is in the projecting glazed wing. The designer
// also shows the antique mirrors, upholstered banquette, glass bar and palms.
// The position of the Long Bar and the internal partitions are estimates.
// https://gonvillehotel.co.uk/dining/the-long-bar
const brass = 'metal:#c49e63',
  wood = '#573c31',
  oak = '#84563c',
  teal = '#305d64',
  ivory = '#efe6d8',
  light = 'light:#ffe4ae',
  pane = 'plateGlass:#a7bdc3',
  paint = 'enamel:#e6e2d8'

function velvetChair(k: Kit, fabric: string) {
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) k.box(0.187 * s, 0.207, 0.175 * t, 0.043, 0.414, 0.043, wood)
    k.box(s * 0.206, 0.626, -0.097, 0.074, 0.32, 0.273, fabric, 0, -s * 0.25)
  }
  k.box(0, 0.442, 0, 0.48, 0.116, 0.456, fabric)
  k.box(0, 0.672, -0.212, 0.444, 0.444, 0.091, fabric, -0.09)
}

function pendant(k: Kit, x: number, z: number) {
  k.box(x, 2.38, z, 0.018, 0.502, 0.018, brass)
  k.cyl(x, 2.099, z, 0.103, 0.206, 0.162, brass, 10)
  k.cyl(x, 1.978, z, 0.153, 0.113, 0.088, light, 10)
}

// The tables nearest the glass lie between the masonry piers. Place the
// banquette tables closer together across the full width of the rear wall.
function diningRoom(k: Kit, pitch: number) {
  k.box(6.6, 1.481, -5.613, 12.48, 1.537, 0.06, brass)
  k.box(6.6, 0.233, -5.332, 12.48, 0.466, 0.616, teal)
  k.box(6.6, 0.714, -5.483, 12.48, 0.592, 0.154, teal, -0.09)
  for (let i = 0; i < 6; i++) {
    const x = 1.4 + i * 2.08
    panel(k, x, 1.607, -5.574, 2.04, 1.203, 'glass:#92998f')
    k.box(x, 1.641, -5.526, 0.042, 0.274, 0.123, brass)
    k.cyl(x, 1.78, -5.463, 0.094, 0.085, 0.243, light, 8)
    k.box(x, 0.379, -4.621, 0.107, 0.758, 0.107, brass)
    k.box(x, 0.735, -4.621, 1.36, 0.066, 0.832, oak)
    k.at(x, 0, -3.979, Math.PI, () => velvetChair(k, '#89765f'))
  }
  for (let i = 0; i < 3; i++) {
    const x = (i + 0.5) * pitch
    k.box(x, 0.37, -0.343, 0.117, 0.74, 0.117, brass)
    k.box(x, 0.732, -0.343, 0.921, 0.063, 1.297, oak)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) {
        k.at(x + s * 0.68, 0, -0.34 + t * 0.326, (-s * Math.PI) / 2, () =>
          velvetChair(k, s < 0 ? teal : '#537884')
        )
        k.cyl(x + s * 0.262, 0.775, -0.34 + t * 0.326, 0.139, 0.109, 0.02, ivory, 10)
        k.box(x + s * 0.254, 0.793, -0.34 + t * 0.326, 0.083, 0.019, 0.18, '#d8cab7')
      }
    }
    k.cyl(x, 0.856, -0.34, 0.047, 0.069, 0.192, brass, 8)
    spray(k, x, 1.021, -0.387, 0.148)
    pendant(k, x, -0.343)
  }
}

function hotelPalm(k: Kit, x: number, z: number) {
  k.cyl(x, 0.254, z, 0.244, 0.18, 0.508, '#385b56', 10)
  k.cyl(x, 0.486, z, 0.253, 0.253, 0.022, brass, 10)
  for (const s of [-1, 0, 1]) {
    const y = s === 0 ? 1.56 : 1.187
    k.rod(x, 0.504, z, x + s * 0.245, y, z, 0.017, '#635b36', 5)
    spray(k, x + s * 0.245, y, z, 0.388)
  }
}

function longBar(k: Kit) {
  k.at(0, 0, -5.464, 0, () => backBar(k, 4.61, wood))
  k.box(0, 0.53, -3.654, 6.44, 1.06, 0.865, '#173644')
  k.box(0, 1.095, -3.654, 6.58, 0.07, 1.025, 'honedStone:#eee8dc')
  k.box(0, 1.032, -3.189, 6.427, 0.027, 0.039, light)
  k.rod(-3.11, 0.234, -3.061, 3.11, 0.234, -3.061, 0.024, brass)
  for (const x of [-3.108, 0, 3.108]) k.box(x, 0.233, -3.142, 0.03, 0.03, 0.165, brass)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.8
    panel(k, x, 0.54, -3.21, 0.738, 0.821, 'glass:#326c70')
    k.cyl(x, 0.025, -2.625, 0.208, 0.222, 0.05, wood, 8)
    k.box(x, 0.351, -2.625, 0.086, 0.702, 0.086, brass)
    k.box(x, 0.713, -2.625, 0.421, 0.112, 0.403, '#aa9478')
    k.box(x, 0.844, -2.439, 0.421, 0.311, 0.069, '#aa9478', 0.084)
    if (i % 2 === 0) pendant(k, x + 0.4, -3.62)
  }
  for (const x of [-4.154, 4.154]) {
    k.cyl(x, 0.456, -1.283, 0.348, 0.348, 0.045, oak, 10)
    k.box(x, 0.219, -1.283, 0.12, 0.438, 0.12, brass)
    for (const s of [-1, 1])
      k.at(x + s * 0.684, 0, -1.32, (-s * Math.PI) / 2, () => velvetChair(k, s < 0 ? '#8b4650' : '#bd8e42'))
  }
}

export function gonvilleRooms(k: Kit, width: number, left: number, right: number, out: number) {
  const pitch = width / 10
  // The wing returns are glazed above a low masonry plinth. Only the two
  // short returns, front upstand and outer pane project beyond the hotel.
  const middle = (left + right) / 2
  const base = coat('gault:#a99b77').tint
  k.box(middle, 0.1, out - 0.04, right - left + 0.1, 0.8, 0.18, base)
  panel(k, middle, 1.795, out, right - left, 2.59, pane)
  for (const x of [left, right]) {
    k.box(x, 0.1, (out - 0.13) / 2, 0.1, 0.8, out - 0.13, base)
    k.box(x, 1.79, 0.033, 0.084, 2.604, 0.081, paint)
    k.box(x, 2.45, out / 2, 0.068, 0.07, out, paint)
    k.at(x, 0, out / 2, x === left ? -Math.PI / 2 : Math.PI / 2, () => panel(k, 0, 1.795, 0, out, 2.59, pane))
  }

  // Keep the original two-light windows either side of the canopy and at
  // the Long Bar. The shared painter supplies the glazed hotel door.
  for (const i of [3, 4, 6, 7, 8, 9]) {
    const x = (i + 0.5) * pitch
    const tall = i === 4 || i === 6
    const low = tall ? 0.1 : 0.6
    const w = tall ? 1.3 : 1.15
    casement(k, x, low, w, 2.2 - low, -0.1, 2, 'bars', '#f1efe8', 0, undefined, pane)
    for (const s of [-1, 1]) k.box(x + (s * w) / 2, 1.1 + low / 2, -0.05, 0.042, 2.2 - low, 0.111, ivory)
    k.box(x, low - 0.031, -0.014, w + 0.09, 0.062, 0.19, '#ddd7c8')
    k.box(x, 2.236, -0.057, w, 0.079, 0.123, ivory)
  }
  const floor = 0.176
  k.box(middle, floor - 0.055, out / 2, right - left, 0.11, out, '#886449')
  k.at(0, floor, 0, 0, () => {
    k.box(width / 2, -0.055, -2.858, width - 0.5, 0.11, 5.716, '#886449')
    k.box(width / 2, 2.665, -2.858, width - 0.5, 0.07, 5.716, ivory)
    k.box(width / 2, 1.315, -5.674, width - 0.5, 2.63, 0.084, '#bda68d')
    for (const x of [0.286, width - 0.286]) k.box(x, 1.315, -2.818, 0.072, 2.63, 5.636, ivory)
    for (const x of [pitch * 4, pitch * 7]) {
      k.box(x, 1.315, -3.679, 0.15, 2.63, 4.004, ivory)
      k.box(x, 1.315, -0.175, 0.15, 2.63, 0.35, ivory)
      k.box(x, 2.45, -1.016, 0.15, 0.36, 1.324, ivory)
    }
    for (let i = 1; i <= 3; i++) k.box(i * pitch, 1.315, -0.114, 0.605, 2.63, 0.224, '#bba891')
    diningRoom(k, pitch)
    hotelPalm(k, 14.65, -1.516)
    // The drinks console at reception rests on a bicycle frame.
    // https://www.radissonhotels.com/en-us/hotels/radisson-individuals-gonville-cambridge/contact
    k.at(pitch * 4.5, 0, -0.876, 0, () => {
      lightBicycle(k, 4)
      k.box(0, 1.02, 0, 1.95, 0.068, 0.57, oak)
      for (const s of [-1, 1]) k.box(s * 0.53, 0.493, -0.146, 0.04, 0.986, 0.04, wood)
      k.cyl(-0.273, 1.207, 0, 0.117, 0.126, 0.306, 'glass:#a9babb', 10)
      k.cyl(-0.273, 1.369, 0, 0.123, 0.123, 0.019, brass, 10)
      for (const x of [0.066, 0.201, 0.336]) k.cyl(x, 1.118, 0.09, 0.04, 0.033, 0.128, ivory, 8)
    })
    const entrance = pitch * 5.5
    k.at(entrance - 3.24, 0, -3.741, 0, () => counter(k, 3.12, wood, 'honedStone:#e8dfcd'))
    k.sign(entrance - 3.24, 1.715, -5.618, 2.66, 0.322, 'THE GONVILLE', 'transparent', wood, 0, {
      font: 'Georgia, serif',
      border: false,
    })
    pendant(k, entrance - 3.24, -3.741)
    k.box(entrance, 0.01, -2.22, 2.6, 0.02, 4.321, '#81453e')
    hotelPalm(k, entrance + 2.667, -1.291)
    k.at(entrance + 4.14, 0, -1.841, -0.31, () => velvetChair(k, teal))
    k.at(pitch * 8.5, 0, 0, 0, () => longBar(k))
  })
}
