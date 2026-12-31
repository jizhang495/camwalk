import type { Kit } from '../kit'
import { bakes, espresso } from '../blocks/botolphCoffee'
import { bistro, counter, lining, shelves } from '../blocks/displayJoinery'
import { hairStation } from '../blocks/luisBarbershop'
import { marketRoom, pendant } from '../blocks/marketHillRooms'
import { spray } from '../blocks/planting'
import { backBar } from '../blocks/regentShopRooms'
import { framedPrint } from '../blocks/shopDisplays'
import { jamb, panel } from './millPanels'
import { hairCare, menuPanel, planter, stylingChair } from './millTenisonDisplays'
import type { ShopRoom } from './parade'
import { bead, cup } from './shopProps'
import { turned } from './turnedStone'

const chalk = '#f6eddc'
const oak = '#ac7348'
const dark = '#302925'
const steel = 'metal:#b7b8b2'
const brass = 'metal:#c59851'
const quarter = Math.PI / 2

// The original shopfronts have 38 cm of clear space between the two
// stripes. Lettering is estimated. The striped awnings at 12 and 15
// obscure that board, so use a sewn panel on the valance instead.
function fascia(k: Kit, h: number, w: number, name: string, ink: string, tracking: number, serif = false) {
  k.sign(0, h + 0.322, 0.309, w, 0.353, name, 'transparent', ink, 0, {
    font: serif ? 'Georgia, serif' : 'Arial, sans-serif',
    height: 0.878,
    weight: 700,
    tracking,
    raised: true,
  })
}

function valance(k: Kit, h: number, text: string, paint: string) {
  k.sign(0, h + 0.001, 1.586, 2.202, 0.187, text, paint, chalk, 0, {
    font: 'Arial, sans-serif',
    height: 0.821,
    tracking: 0.066,
    weight: 800,
    pixelsPerMetre: 390,
  })
}

// The side walls drift up to 17 cm over the sales floor. Start inside
// the brickwork and return the lining to the existing shopfront piers.
function room(k: Kit, w: number, h: number, depth: number, wall: string, floor: string) {
  lining(k, w - 0.76, h, depth, wall, floor)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.273), h / 2, -0.041, 0.288, h, 0.084, wall)
  k.box(0, -0.048, 0.031, w - 0.26, 0.096, 0.062, floor)
}

function bench(k: Kit, w: number, fabric: string) {
  k.box(0, 0.194, 0, w - 0.06, 0.388, 0.514, dark)
  k.box(0, 0.641, -0.217, w, 0.641, 0.124, fabric, -0.075)
  for (const s of [-1, 1]) k.box((s * w) / 4, 0.431, 0.064, w / 2 - 0.018, 0.119, 0.449, fabric)
}

function pastryCase(k: Kit, paint: string) {
  k.box(0, 0.375, 0, 1.53, 0.75, 0.57, paint)
  k.box(0, 0.774, 0, 1.58, 0.048, 0.62, oak)
  k.at(0, 0.798, 0, 0, () => bakes(k))
}

// https://www.movingfoodie.com/2014/03/cambrunchreview-black-cat-cafe-mill-road.html
// Keep the small tables and half booths in the wide part of the café.
const blackCat: ShopRoom = (k, w, h) => {
  fascia(k, h, 3.906, 'Black Cat Café', '#fffdf4', 0.081, true)
  room(k, w, h, 8.11, '#e7d4b3', '#957559')
  for (const x of [0.01, 1.82]) {
    k.at(x, 0, -0.94, -0.05, () => bistro(k, oak, dark))
    pendant(k, x, -0.94, h, dark)
  }
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.72)
    k.at(x, 0, -3.83, -s * quarter, () => {
      bench(k, 3.21, '#744730')
      for (const u of [-0.81, 0.81]) {
        framedPrint(k, u, 1.64, -0.285, 0.743, 0.803, s + 2)
        k.box(u, 0.738, 0.658, 0.817, 0.052, 0.649, oak)
        k.box(u, 0.356, 0.658, 0.085, 0.712, 0.085, dark)
        k.cyl(u, 0.777, 0.658, 0.126, 0.108, 0.026, chalk, 8)
      }
    })
  }
  k.at(-1.522, 0, -6.43, 0, () => pastryCase(k, dark))
  k.at(0.62, 0, -6.43, 0, () => {
    counter(k, 2.69, dark, oak)
    k.at(-0.482, 0.94, 0, 0, () => espresso(k, '#833734'))
  })
  for (const s of [-1, 1]) menuPanel(k, s * 0.993, 1.694, -8.032, 1.906, '#8c6741')
  k.sign(0, 2.261, -8.057, 2.47, 0.319, 'BRUNCH   •   COFFEE', 'transparent', dark, 0, { border: false })
}

// Five flower heads among the folded leaves, with four petals around each centre.
function bouquet(k: Kit, x: number, y: number, z: number, tint: string) {
  spray(k, x, y, z, 0.246)
  for (let j = 0; j < 5; j++) {
    const angle = x * 3 + j * 2.51
    const u = x + 0.068 * Math.cos(angle)
    const v = y + 0.064 * Math.sin(angle)
    for (let p = 0; p < 4; p++) {
      const a = angle + p * quarter
      bead(k, u + 0.021 * Math.cos(a), v + 0.018 * Math.sin(a), z + 0.164, 0.025, 0.022, 0.024, tint)
    }
    bead(k, u, v, z + 0.18, 0.018, 0.015, 0.018, '#f6c688')
  }
}

// No. 3. Keep the striped awning unsigned. The 365 sq ft retail space
// ends before the rear store. The florist fittings are inferred.
// https://www.cheffins.co.uk/commercial-property/property/3-the-broadway-cambridge-cb1-3ah-385349
// https://www.cambridgeonline.co.uk/listings/14114/
const florist: ShopRoom = (k, w, h) => {
  room(k, w, h, 7.49, '#dbdfd2', '#998471')
  const green = '#346450'
  // The window stand steps up towards the back, leaving the door at right clear.
  for (let row = 0; row < 2; row++) {
    const z = -0.282 - row * 0.493
    const level = 0.57 + row * 0.43
    k.box(-0.71, (level - 0.044) / 2, z, 2.51, level - 0.044, 0.478, green)
    k.box(-0.71, level - 0.022, z, 2.56, 0.044, 0.491, oak)
    for (let i = 0; i < 5; i++) {
      const x = -1.729 + i * 0.503
      if (row) {
        k.cyl(x, level + 0.156, z, 0.143, 0.109, 0.312, steel, 8)
        bouquet(k, x, level + 0.406, z, ['#f1ac4b', '#ce644f', chalk, '#c592c2', '#e29196'][i])
      } else planter(k, x, level, z, 0.128 + (i % 2) * 0.022, i)
    }
  }
  // Bare buckets, long foliage and a paper roll on the wrapping bench.
  for (const x of [-1.86, 1.86]) {
    k.box(x, 0.342, -3.673, 0.513, 0.684, 2.48, '#928166')
    for (let i = 0; i < 4; i++) {
      const z = -2.821 - i * 0.572
      if (i % 2) planter(k, x, 0.684, z, 0.145, i, i === 1 ? 0.675 : 0.913)
      else k.cyl(x, 0.876, z, 0.164, 0.133, 0.384, steel, 8)
    }
  }
  k.box(0.722, 0.878, -5.67, 1.954, 0.062, 0.788, oak)
  for (const x of [-0.152, 1.594]) k.box(x, 0.424, -5.67, 0.085, 0.848, 0.684, green)
  k.cyl(0.49, 1.006, -5.921, 0.096, 0.096, 1.105, '#dabb88', 9, 0, 0, quarter)
  pendant(k, 0.722, -5.67, h, green)
  k.box(-1.176, 1.043, -7.426, 0.974, 2.086, 0.063, '#7b8e79')
  k.box(-0.816, 1.031, -7.337, 0.132, 0.037, 0.091, brass)
}

// https://cambsedition.co.uk/food-drink/urban-larder-mill-road-cambridge-cafe/
// Turn the cake case out from the blue counter along the queue.
const urbanLarder: ShopRoom = (k, w, h) => {
  fascia(k, h, 3.877, 'URBAN LARDER', chalk, 0.213)
  const blue = '#32536c'
  room(k, w, h, 7.37, '#e5dec8', '#847c6a')
  for (const [i, seat] of ['#ba6e33', '#53746a', '#856044'].entries()) {
    const z = -0.87 - 1.84 * i
    k.at(-1.068, 0, z, i % 2 ? 0.23 : -0.084, () => bistro(k, '#c48b55', seat))
    pendant(k, -1.068, z, h, brass)
    k.at(-w / 2 + 0.431, 0, z, quarter, () => framedPrint(k, 0, 1.525, 0, 0.785, 0.928, i))
  }
  planter(k, -1.832, 0.424, 0.142, 0.103, 3)
  planter(k, -0.632, 0.424, 0.142, 0.099, 2)
  k.at(1.457, 0, -4.48, -quarter, () => pastryCase(k, blue))
  k.at(0.432, 0, -5.61, 0, () => {
    counter(k, 2.852, blue, oak)
    k.at(-0.45, 0.94, 0, 0, () => espresso(k, steel))
  })
  k.at(0, 0, -7.136, 0, () => shelves(k, 3.86, oak, ['#93603b', '#48725b', '#d7983f', '#b75c42', chalk]))
  k.box(0, 2.245, -7.126, 2.028, 0.293, 0.339, blue)
  k.sign(0, 2.244, -6.95, 2.001, 0.274, 'Urban Larder', blue, chalk)
}

// Timber tops, paired chairs, folded napkins and a stemmed glass.
const glass = [
  [0.012, 0.769],
  [0.009, 0.873],
  [0.044, 0.953],
] as const

function diningTable(k: Kit, wood: string, seat: string, pizza = false) {
  // Floor and joinery close both ends of the square legs.
  const leg = (x: number, z: number, w: number, h: number) => {
    jamb(k, x, h / 2, z, w, h, w, wood)
    panel(k, x, h / 2, z - w / 2, w, h, wood)
  }
  k.box(0, 0.742, 0, 0.96, 0.054, 0.807, wood)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      leg(s * 0.401, t * 0.32, 0.055, 0.716)
      leg(s * 0.864, t * 0.181, 0.04, 0.838)
      leg(s * 0.519, t * 0.181, 0.04, 0.426)
    }
    k.box(s * 0.686, 0.453, 0, 0.412, 0.066, 0.437, seat)
    k.box(s * 0.867, 0.785, 0, 0.053, 0.245, 0.435, seat)
    if (!pizza) cup(k, s * 0.286, 0.782, -0.034, 0.154, 0.125, 0.026, chalk, 10)
    k.box(s * 0.289, pizza ? 0.779 : 0.804, -0.03, 0.096, 0.019, 0.182, '#c6b287', 0, 0.16 * s)
    const x = s * 0.186
    turned(k, [glass[0], glass[1]], x, 0, 0.226, 1, steel, 6)
    turned(k, [glass[1], glass[2]], x, 0, 0.226, 1, 'glass:#a4b4b3', 6)
  }
  if (pizza) {
    k.cyl(0, 0.782, 0, 0.182, 0.175, 0.026, oak, 12)
    k.cyl(0, 0.816, 0, 0.169, 0.162, 0.043, '#e3a85e', 12)
    k.cyl(0, 0.84, 0, 0.143, 0.143, 0.01, '#c4572d', 12)
    for (const a of [0.1, 2.17, 4.2])
      k.cyl(0.081 * Math.sin(a), 0.85, 0.081 * Math.cos(a), 0.037, 0.031, 0.013, chalk, 7)
  }
}

function grill(k: Kit, width: number) {
  k.box(0, 0.448, 0, width, 0.896, 0.703, steel)
  k.box(0, 0.928, 0, width, 0.064, 0.689, dark)
  k.box(0, 2.103, 0.026, width + 0.167, 0.28, 0.862, steel)
  k.box(0, 1.947, 0.375, width, 0.041, 0.032, 'light:#ffe2bb')
  for (const s of [-1, 1]) {
    k.box((s * width) / 4, 0.436, 0.354, width * 0.44, 0.537, 0.039, dark)
    k.box((s * width) / 4, 0.621, 0.385, width * 0.31, 0.046, 0.047, steel)
    k.box((s * width) / 4, 1.294, 0.267, width * 0.47, 0.044, 0.233, steel)
    for (const dx of [-0.1, 0.1]) cup(k, (s * width) / 4 + dx, 1.362, 0.255, 0.078, 0.074, 0.091, chalk, 6)
    k.box(s * (width / 2 - 0.067), 1.464, 0.241, 0.045, 1.019, 0.047, steel)
  }
}

// https://www.cbtravelguide.co.uk/new-mill-road-restaurant-buren/
// The two central doors lead to one room. The left bay owns the
// continuous lining and bar, the right bay supplies the far tables.
const buren: ShopRoom = (k, w, h, door) => {
  const west = door > 0
  if (west) fascia(k, h, 2.841, 'BUREN', chalk, 0.302)
  else fascia(k, h, 3.846, 'RESTAURANT & BAR', chalk, 0.119)
  if (west)
    k.at(w / 2, 0, 0, 0, () => {
      room(k, 2 * w, h, 8.04, '#b86345', '#996d4b')
      k.at(0.783, 0, -5.82, 0, () => {
        counter(k, 4.354, '#6b4230', '#dbbd8a')
        for (const x of [-1.78, -1.43, 1.821]) {
          cup(k, x, 1.057, 0, 0.057, 0.064, 0.234, '#53603f', 6)
          cup(k, x, 1.221, 0, 0.022, 0.028, 0.097, '#53603f', 6)
        }
      })
      k.at(-0.898, 0, -7.83, 0, () => backBar(k, 3.871, '#573827'))
      k.at(2.97, 0, -7.562, 0, () => grill(k, 3.127))
      k.at(0, 0, -3.52, 0.06, () => diningTable(k, '#773f2b', '#3d4842'))
      k.box(0, 1.988, -5.818, 1.352, 0.385, 0.06, '#753921')
      k.sign(0, 1.988, -5.781, 1.333, 0.367, 'BUREN', '#753921', chalk)
      for (const x of [-0.499, 0.499]) k.box(x, (h + 2.17) / 2, -5.818, 0.017, h - 2.17, 0.017, brass)
    })
  const s = west ? -1 : 1
  for (const z of [-1.024, -3.515, ...(west ? [-6.093] : [])]) {
    const x = s * 1.047
    k.at(x, 0, z, 0, () => diningTable(k, '#773f2b', '#3d4842'))
    pendant(k, x, z, h, brass)
    k.at(s * (w / 2 - 0.431), 0, z, -s * quarter, () => framedPrint(k, 0, 1.55, 0, 1.094, 0.915, west ? 1 : 0))
  }
}

function burgerTray(k: Kit) {
  k.box(0, 0.012, 0, 0.431, 0.024, 0.284, '#8b362e')
  k.box(0, 0.026, 0, 0.409, 0.005, 0.263, chalk)
  const bun = '#d9984e'
  k.cyl(-0.085, 0.049, 0, 0.093, 0.089, 0.041, bun, 9)
  k.cyl(-0.085, 0.091, 0, 0.097, 0.098, 0.044, '#603627', 9)
  k.box(-0.085, 0.118, 0, 0.165, 0.011, 0.162, '#efa832', 0, 0.52)
  k.ball(-0.085, 0.141, 0, 0.097, 0.051, 0.096, bun)
  k.box(0.112, 0.079, 0, 0.11, 0.101, 0.068, '#b72f29')
  for (let i = -2; i <= 2; i++)
    k.box(0.112 + i * 0.02, 0.146, 0, 0.016, 0.103, 0.019, '#ffd488', 0, 0, -0.17 * i)
}

// https://steakandhonour.co.uk/where-to-find-us
const steakHonour: ShopRoom = (k, w, h) => {
  valance(k, h, 'STEAK & HONOUR', '#b82b29')
  const red = '#b82b29'
  room(k, w, h, 7.59, '#efdfcd', '#aaa49c')
  for (const z of [-0.912, -2.684, -4.427]) {
    k.at(-1.316, 0, z, 0, () => {
      bistro(k, oak, red)
      k.at(-0.028, 0.75, -0.099, 0, () => burgerTray(k))
    })
    pendant(k, -1.318, z, h, red)
  }
  k.at(-0.25, 0, -5.748, 0, () => {
    counter(k, 3.958, red, steel)
    k.at(-1.418, 0.94, 0, -0.135, () => burgerTray(k))
    for (const x of [-0.624, -0.44, -0.256]) {
      k.cyl(x, 1.064, 0.064, 0.08, 0.052, 0.248, chalk, 8)
      k.cyl(x, 1.192, 0.064, 0.084, 0.084, 0.018, red, 8)
    }
    k.sign(-0.18, 0.467, 0.324, 2.191, 0.356, 'STEAK & HONOUR', 'transparent', chalk)
  })
  k.at(-0.917, 0, -7.161, 0, () => grill(k, 2.575))
  for (const y of [1.284, 2.012]) menuPanel(k, 1.42, y, -7.489, 1.363, red)
}

// https://cambridgefoodies.me.uk/2023/08/09/tradizioni-the-only-authentic-italian-on-mill-road/
// A matching dining room in each of the two footprints. Keep the
// masonry between 18 and 19, with the oven on the wider side.
const tradizioni: ShopRoom = (k, w, h, door) => {
  const oven = door < 0
  fascia(k, h, oven ? 3.874 : 3.638, oven ? 'TRADIZIONI' : 'PIZZA E PASTA', '#ffe4ab', 0.161, true)
  room(k, w, h, 7.928, '#dfc59c', '#ad755c')
  for (const z of [-1.092, -3.478, -5.179]) {
    const x = oven ? (z > -2 ? 1.171 : -1.182) : -0.612
    k.at(x, 0, z, -0.032, () => diningTable(k, oak, '#65372e', z > -2))
    pendant(k, x, z, h, '#7d4631')
  }
  if (oven) {
    k.at(0.862, 0, -5.943, 0, () => counter(k, 2.366, '#844b31', oak))
    k.box(0.748, 0.574, -7.311, 2.611, 1.148, 0.955, '#83533e')
    k.box(0.748, 1.159, -7.304, 2.736, 0.075, 1.132, 'stone:#ccb590')
    // Domed brick oven with a dark opening and the glow of the hearth.
    k.cyl(0.748, 1.206, -7.334, 0.962, 0.962, 0.814, '#a9573d', 16, quarter)
    k.cyl(0.748, 1.217, -6.92, 0.532, 0.532, 0.035, '#48251c', 12, quarter)
    k.box(0.748, 1.284, -6.876, 0.853, 0.142, 0.058, 'light:#ff9741')
    k.at(-1.52, 0, -7.697, 0, () => shelves(k, 1.656, oak, ['#c8a354', '#89512c', '#b93927', '#e6c97e']))
  } else {
    k.at(0, 0, -7.692, 0, () => backBar(k, 3.358, '#734932'))
    k.at(0.276, 0, -6.746, 0, () => counter(k, 2.719, '#635040', oak))
    k.at(w / 2 - 0.598, 0, -4.081, -quarter, () =>
      shelves(k, 2.827, oak, ['#e7bf50', '#7d5236', '#a54231', '#d98e44'])
    )
    k.box(0, 2.318, -7.692, 2.368, 0.245, 0.27, '#5e4433')
    k.sign(0, 2.318, -7.55, 2.347, 0.23, 'TRADIZIONI', '#5e4433', chalk)
  }
}

// https://www.hallsofcambridge.co.uk/cambridge-locksmith-shop-cambridge-24-hour-emergency-callout-locksmith-halls-of-cambridge/
// Key blanks on the left wall and padlocks on coloured slatwall cards.
function locks(k: Kit, keys: boolean) {
  k.box(0, 0.441, 0, 1.721, 0.882, 0.383, '#674c40')
  k.box(0, 1.465, -0.163, 1.721, 1.221, 0.058, '#dac4a1')
  k.box(0, 0.913, 0, 1.761, 0.064, 0.428, oak)
  for (let row = 0; row < 3; row++) {
    const y = 1.139 + row * 0.341
    k.box(0, y + 0.136, -0.115, 1.716, 0.029, 0.059, steel)
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.278
      const tint = (i + row) % 3 === 0 ? steel : brass
      if (keys) {
        k.cyl(x, y + 0.071, -0.071, 0.05, 0.05, 0.045, tint, 8, quarter)
        k.box(x, y - 0.032, -0.071, 0.03, 0.128, 0.031, tint)
        k.box(x + 0.013, y - 0.076, -0.071, 0.057, 0.034, 0.031, tint)
      } else {
        const card = ['#245b7a', '#853635', '#3c494b'][Math.floor(i / 2)]
        k.box(x, y, -0.088, 0.202, 0.285, 0.029, card)
        k.box(x, y + 0.039, -0.062, 0.106, 0.113, 0.021, steel)
        k.box(x, y + 0.031, -0.051, 0.064, 0.085, 0.005, card)
        k.box(x, y - 0.038, -0.042, 0.141, 0.111, 0.064, tint)
        k.box(x, y - 0.041, -0.007, 0.058, 0.024, 0.008, dark)
      }
    }
  }
}

const halls: ShopRoom = (k, w, h) => {
  fascia(k, h, 4.589, 'HALLS of CAMBRIDGE', '#ffe7bc', 0.062, true)
  const plum = '#652f41'
  room(k, w, h, 6.815, '#dedcd2', '#777777')
  k.at(1.069, 0, -0.523, -0.153, () => {
    locks(k, false)
    k.box(0, 2.177, -0.127, 1.715, 0.212, 0.123, plum)
    k.sign(0, 2.177, -0.061, 1.556, 0.157, 'PADLOCKS', 'transparent', chalk)
  })
  k.at(-w / 2 + 0.62, 0, -3.386, quarter, () => locks(k, true))
  k.at(w / 2 - 0.635, 0, -2.956, -quarter, () =>
    shelves(k, 2.85, dark, ['#cb9b45', '#994245', steel, '#42575f'])
  )
  k.at(-0.02, 0, -4.93, 0, () => {
    counter(k, 3.619, plum, '#af8557')
    // A bench cutter with a motor housing, brass wheel, vise and lever.
    k.box(-0.742, 0.995, 0, 0.739, 0.11, 0.41, steel)
    k.box(-0.742, 1.218, -0.103, 0.714, 0.332, 0.191, '#286970')
    k.cyl(-0.921, 1.251, 0.045, 0.116, 0.116, 0.145, brass, 10, quarter)
    k.box(-0.585, 1.13, 0.125, 0.177, 0.166, 0.133, dark)
    k.rod(-0.52, 1.142, 0.086, -0.407, 1.382, 0.206, 0.018, steel, 6)
    k.ball(-0.407, 1.382, 0.206, 0.052, 0.052, 0.052, dark)
  })
  for (const x of [-1.106, 0, 1.106]) {
    k.box(x, 0.884, -6.375, 0.99, 1.768, 0.676, '#3e4e56')
    k.box(x, 0.902, -6.014, 0.88, 1.623, 0.054, '#606e73')
    k.cyl(x, 1.361, -5.958, 0.132, 0.132, 0.119, steel, 9, quarter)
    k.box(x - 0.341, 1.152, -5.94, 0.057, 0.052, 0.132, steel)
    k.box(x - 0.236, 1.152, -5.881, 0.261, 0.058, 0.048, steel)
  }
  k.sign(0, 2.054, -6.762, 2.185, 0.311, 'KEY CUTTING', plum, chalk)
}

// https://millroadtraders.wordpress.com/2014/09/26/the-barber-shop/
const barber: ShopRoom = (k, w, h) => {
  fascia(k, h, 3.843, 'THE BARBER SHOP', '#fffcf1', 0.056, true)
  const blue = '#284870'
  room(k, w, h, 6.726, '#bbb8a9', '#795642')
  k.at(-0.871, 0, -0.436, Math.PI, () => bench(k, 1.523, blue))
  for (const [i, z] of [-2.177, -4.178].entries()) {
    k.at(-w / 2 + 0.425, 0, z, quarter, () => hairStation(k, i ? -0.066 : 0.287))
    k.at(w / 2 - 0.425, 0, z, -quarter, () => framedPrint(k, 0, 1.52, 0, 0.848, 1.037, i))
  }
  k.at(-1.121, 0, -6.483, 0, () => hairCare(k, false))
  k.at(0.692, 0, -5.819, 0, () => counter(k, 1.598, blue, oak))
  k.sign(0, 2.059, -6.669, 2.115, 0.336, 'The Barber Shop', blue, chalk)
  // Diagonal bands behind the glass, between the bench and doorway.
  k.at(0.266, 0, 0.124, 0, () => {
    k.cyl(0, 1.591, 0, 0.094, 0.094, 0.691, chalk, 12)
    for (const s of [-1, 1]) {
      k.cyl(0, 1.591 + s * 0.377, 0, 0.108, 0.108, 0.063, steel, 10)
      k.box(0.218, 1.591 + s * 0.377, 0, 0.452, 0.042, 0.042, steel)
    }
    for (let i = -2; i <= 2; i++)
      k.cyl(0, 1.591 + i * 0.121, 0, 0.101, 0.101, 0.055, i % 2 ? '#b03c35' : blue, 12, 0, 0, 0.44)
  })
}

// https://www.riosalonandbarber.co.uk/locations
const rio: ShopRoom = (k, w, h) => {
  valance(k, h, 'RIO SALON & BARBER', '#772e2b')
  const berry = '#843e37'
  room(k, w, h, 7.735, '#eed9c6', '#aa8775')
  k.at(1.016, 0, -0.966, Math.PI, () => counter(k, 1.754, berry, chalk))
  planter(k, 0.878, 0.941, -0.962, 0.122, 1)
  k.at(-w / 2 + 0.745, 0, -3.486, quarter, () => bench(k, 2.235, '#665257'))
  for (const [i, z] of [-2.618, -4.495, -6.42].entries())
    k.at(w / 2 - 0.426, 0, z, -quarter, () => stylingChair(k, false, [0.302, -0.147, 0.019][i]))
  for (const s of [-1, 1]) k.at(-w / 2 + 0.615, 0, -6.106 + s * 0.482, quarter, () => hairCare(k, true))
  k.sign(0, 1.806, -7.677, 2.914, 0.441, 'RIO SALON & BARBER', berry, chalk)
  planter(k, -1.553, 0, -7.187, 0.204, 2, 1.011)
}

// https://www.yell.com/biz/tanning-world-cambridge-2573260/
// The end shop turns through the splay to Sedgwick Street. Line the
// rear and party wall only. The treatment booths stay closed.
const tanning: ShopRoom = (k, w, h) => {
  fascia(k, h, 2.989, 'Tanning World', '#ffdf9e', 0.04)
  const pine = '#36574f'
  const left = 0.307 - w / 2
  marketRoom(
    k,
    [
      [left, 0],
      [w / 2, 0],
      [5.241, -3.662],
      [5.28, -8.608],
      [left, -8.608],
    ],
    3,
    h,
    '#e5d2b9',
    '#ccb9a3'
  )
  k.box(left - 0.075, h / 2, -0.022, 0.166, h, 0.066, '#e5d2b9')
  for (const x of [0, 2.32, 4.181]) {
    const z = x > 3 ? -5.451 : -4.427
    const run = x > 3 ? 3.043 : 4.961
    k.box(x, h - 0.042, z, 0.121, 0.081, run, 'light:#fff3dd')
  }
  k.at(1.563, 0, -1.372, 0.8 - Math.PI, () => bench(k, 1.711, pine))
  planter(k, 3.724, 0, -3.528, 0.241, 0, 1.067)
  for (const z of [-2.246, -3.179]) k.at(left + 0.219, 0, z, quarter, () => hairCare(k, false))
  k.at(0.822, 0, -4.891, -0.151, () => {
    counter(k, 2.68, pine, '#d7ba8a')
    planter(k, -0.934, 0.941, 0, 0.132, 2)
    k.sign(-0.163, 0.486, 0.319, 1.895, 0.321, 'Tanning World', 'transparent', chalk)
  })
  // Rolled towels face out towards the corner.
  k.at(4.006, 0, -5.464, 0.636, () => {
    k.box(0, 0.44, 0, 1.338, 0.88, 0.518, '#a77b5b')
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++)
        k.cyl(
          s * 0.318 + ((i % 3) - 1) * 0.152,
          0.956 + Math.floor(i / 3) * 0.147,
          0,
          0.074,
          0.074,
          0.426,
          s > 0 ? chalk : '#85acc0',
          9,
          quarter
        )
  })
  for (const x of [-0.265, 1.898, 4.061]) {
    k.box(x, 1.147, -8.5, 2.144, 2.294, 0.086, '#81634a')
    k.box(x, 1.084, -8.437, 1.248, 2.137, 0.067, pine)
    k.box(x - 0.491, 1.014, -8.381, 0.042, 0.348, 0.055, brass)
    k.box(x, 1.787, -8.385, 0.329, 0.163, 0.038, '#f5cf82')
  }
}

// Indices are painted bays, not street numbers. Nos 13–14 are one
// surveyed building. Nos 18–19 retain two distinct front elevations.
export const broadwayRooms: Partial<Record<number, ShopRoom>> = {
  2: blackCat,
  3: florist,
  4: halls,
  5: barber,
  7: urbanLarder,
  8: rio,
  9: buren,
  10: buren,
  11: steakHonour,
  12: tradizioni,
  13: tradizioni,
  14: tanning,
}
