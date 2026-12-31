import { espresso } from '../blocks/botolphCoffee'
import { panel, sheet } from '../blocks/botolphMasonry'
import { bistro, counter, lining } from '../blocks/displayJoinery'
import { spray } from '../blocks/planting'
import { bookcase } from '../blocks/pressDisplay'
import { wineRack } from './millBarnabasFittings'
import { framedPrint } from '../blocks/shopDisplays'
import { brassPendant } from '../blocks/stAndrewBar'
import { bar } from './regentGableFittings'
import { bead, bistro as cafeTable, cup } from './shopProps'
import { oval } from './millPanels'
import type { Kit } from '../kit'
import { lightBicycle } from './stEdmundsCycles'

// Nos 94–110. Local origin midway along each shop, at the glass.
// The entrance paving extends 45 cm behind the windows. Start the floor
// behind it and return the walls to the glass on either side. The south
// wall at 110 turns in sharply towards the back of the takeaway.
const paper = '#fff1d7',
  ink = '#272526',
  brass = 'metal:#c8a351',
  steel = 'metal:#b2b6b4',
  walnut = '#603927',
  oak = '#b17e50',
  glow = 'light:#ffda94',
  sides = [-1, 1]

function room(k: Kit, w: number, h: number, d: number, wall: string, floor: string, inset = 0) {
  k.at(inset / 2, 0, -0.45, 0, () => lining(k, w - inset, h, d - 0.45, wall, floor))
  const l = -w / 2,
    r = w / 2
  sheet(k, [l, 0, 0], [l + inset, 0, -0.45], [l + inset, h, -0.45], [l, h, 0], wall)
  sheet(k, [r, 0, -0.45], [r, 0, 0], [r, h, 0], [r, h, -0.45], wall)
  sheet(k, [l, h, 0], [l + inset, h, -0.45], [r, h, -0.45], [r, h, 0], '#e8e3da')
}

// Lettering on the existing painted fascias, including the lower one at 100.
function fascia(k: Kit, text: string, width: number, ink: string, y = 3.15, height = 0.43) {
  k.sign(0, y, 0.352, width, height, text, 'transparent', ink, 0, {
    tracking: 0.055,
    weight: 600,
    border: false,
  })
}

// Mr Wang. The Cambridge branch lets customers choose refrigerated ingredients
// before weighing their bowl. The layout beyond the narrow frontage is inferred.
// https://cambridgefoodies.me.uk/2026/08/19/mr-wangs-hot-pot-regent-street-have-a-hotpot-your-way/
export function wangHotPot(k: Kit, w: number) {
  const yellow = '#ffc22e'
  room(k, w, 3.08, 5.55, '#eddec6', '#776b5e')
  fascia(k, 'Mr Wang Hot Pot', 3.26, yellow)
  k.at(-0.41, 0, -4.34, 0, () => counter(k, 2.87, '#a83123', steel))
  k.sign(-0.32, 2.13, -5.492, 2.04, 0.38, 'Weigh & Pay', yellow, ink)
  k.box(-1, 1.017, -4.31, 0.47, 0.154, 0.38, '#f3e6c6')
  k.box(-1, 1.021, -4.113, 0.22, 0.06, 0.02, ink)
  k.cyl(-1, 1.163, -4.31, 0.189, 0.102, 0.14, yellow, 10)

  // Cold well and two stepped rows of pans, seen along the aisle.
  k.at(-1.56, 0, -2.5, Math.PI / 2, () => {
    k.box(0, 0.38, 0, 2.66, 0.76, 0.706, ink)
    k.box(0, 1.33, -0.319, 2.66, 1.16, 0.071, steel)
    k.box(0, 1.91, 0, 2.66, 0.166, 0.705, yellow)
    k.box(0, 1.814, 0.265, 2.58, 0.027, 0.063, 'light:#fffbeb')
    const food = ['#83a058', '#e7c182', '#d6715f', '#f9e6b9', '#5e7a36', '#cd8946']
    for (let j = 0; j < 3; j++) {
      const y = 0.79 + j * 0.342,
        z = 0.127 - 0.077 * j
      k.box(0, y, z, 2.66, 0.056, 0.465, steel)
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.437
        k.box(x, y + 0.071, z, 0.411, 0.085, 0.392, '#626a6b')
        k.ball(x, y + 0.111, z, 0.184, 0.085, 0.177, food[(i + 2 * j) % food.length])
        panel(k, x, y, z + 0.235, 0.128, 0.04, paper)
      }
    }
  })
  k.box(-1.15, 0.402, -0.747, 1.37, 0.804, 0.578, walnut)
  for (const x of [-1.57, -1.12, -0.67])
    for (let j = 0; j < (x < -1.2 ? 6 : 4); j++)
      k.cyl(x, 0.88 + 0.057 * j, -0.74, 0.185, 0.105, 0.152, yellow, 10)
  for (const z of [-2, -3.48]) {
    k.at(1.015, 0, z, 0, () => bistro(k, walnut, '#b83a2e'))
    k.cyl(0.94, 0.819, z, 0.132, 0.116, 0.138, steel, 10)
    k.cyl(0.94, 0.891, z, 0.121, 0.121, 0.01, '#ab4221', 10)
    k.at(1.015, 0, z, 0, () => brassPendant(k, 3.08, yellow))
  }
}

// No 96. Two low outward-facing stands keep the study area visible.
// https://register-of-charities.charitycommission.gov.uk/charity-search/-/charity-details/239590
export function readingRoom(k: Kit, w: number) {
  const teal = '#236567'
  room(k, w - 0.08, 3.14, 5.08, '#efe8d6', '#7c817b')
  fascia(k, 'Christian Science Reading Room', 4.89, '#fffdf4', 3.15, 0.368)
  const bindings = ['#225669', '#915f36', '#862e3b', '#45643c', '#d6bd82']
  for (const s of sides) {
    k.at(s * 1.6, 0, -0.356, 0, () => {
      k.box(0, 0.245, 0, 1.64, 0.49, 0.426, teal)
      for (const x of [-0.79, 0.79]) k.box(x, 0.819, -0.12, 0.047, 0.679, 0.135, oak)
      for (const row of [0, 1]) {
        const y = 0.51 + 0.49 * row
        k.box(0, y - 0.021, 0, 1.694, 0.042, 0.41, oak)
        for (let i = 0; i < 5; i++) {
          const x = (i - 2) * 0.302
          const h = i % 2 ? 0.256 : 0.296
          k.box(x, y + h / 2, 0.08, 0.203, h, 0.031, bindings[(i + row + s + 2) % 5], -0.19)
          k.box(x, y + h * 0.72, 0.088, 0.151, 0.043, 0.008, paper, -0.19)
          k.box(x, y + h * 0.32, 0.113, 0.097, 0.009, 0.006, paper, -0.19)
        }
      }
    })
    k.at(s * 2.628, 0, -2.32, (-s * Math.PI) / 2, () => {
      bookcase(k, { x: 0, w: 2.88, sill: 0, head: 2.24, depth: -0.22 }, 3 + s, 5)
      for (const x of [-1.44, 0, 1.44]) k.box(x, 1.12, 0.139, 0.039, 2.24, 0.278, oak)
      for (const y of [0.339, 2.21]) k.box(0, y, 0.14, 2.88, 0.06, 0.28, oak)
    })
  }
  bookcase(k, { x: -1.24, w: 2.45, sill: 0.02, head: 2.21, depth: 4.95 }, 5, 5)
  k.box(-1.24, 0.186, -4.882, 2.45, 0.372, 0.252, oak)
  for (const x of [-2.468, -0.012]) k.box(x, 1.108, -4.882, 0.041, 2.216, 0.252, oak)
  k.at(-1.24, 0, -3.83, 0, () => counter(k, 1.97, teal, oak))
  k.sign(0, 2.539, -5.015, 2.87, 0.331, 'Books & Periodicals', teal, paper)
  // Visitor computer, reading lamp and a wood-backed chair.
  k.box(1.26, 0.756, -4.16, 1.88, 0.064, 0.74, oak)
  for (const x of [0.45, 2.07]) k.box(x, 0.362, -4.16, 0.069, 0.724, 0.68, oak)
  k.box(1.35, 0.911, -4.35, 0.068, 0.247, 0.059, ink)
  k.box(1.35, 1.157, -4.35, 0.543, 0.348, 0.06, ink)
  panel(k, 1.35, 1.157, -4.316, 0.501, 0.305, '#8eb1bb')
  k.box(1.35, 0.804, -4.012, 0.435, 0.032, 0.151, ink)
  k.cyl(0.628, 0.991, -4.12, 0.017, 0.017, 0.406, brass, 6)
  k.cyl(0.628, 1.22, -4.12, 0.111, 0.178, 0.158, teal, 10)
  k.box(1.35, 0.223, -3.435, 0.437, 0.446, 0.42, teal)
  k.box(1.35, 0.664, -3.245, 0.437, 0.437, 0.066, oak)
}

// A lit counter case. Rocca uses it for focaccia and Ji for the hot trays.
function cabinet(k: Kit, width: number) {
  for (const x of sides) k.box(x * (width / 2 - 0.015), 0.295, 0.259, 0.03, 0.59, 0.029, steel)
  for (const y of [0.012, 0.291, 0.576]) k.box(0, y, 0, width, 0.024, 0.51, steel)
  panel(k, 0, 0.29, 0.256, width, 0.57, 'plateGlass:#b2c8d1')
  k.box(0, 0.551, 0.21, width, 0.026, 0.052, glow)
}

export function rocca(k: Kit, w: number) {
  const red = '#833329'
  room(k, w - 0.22, 3.14, 4.97, '#e4ceac', '#ac8564')
  fascia(k, 'R O C C A', 2.44, paper)
  // Reserve the strip behind the left end of the storefront for deliveries.
  // https://propertylinkassets.estatesgazette.com/images/20240326/1-119357884.pdf#page=2
  k.box(-2.389, 1.57, -3.611, 0.096, 3.14, 2.637, '#c9aa86')
  k.box(-2.943, 1.57, -2.339, 1.014, 3.14, 0.092, '#d6bb93')
  framedPrint(k, -2.92, 1.685, -2.29, 0.747, 0.942, 1)
  k.at(-0.271, 0, -3.531, 0, () => counter(k, 4.028, red, 'honedStone:#ece1cb'))
  k.at(0.132, 0.94, -3.531, 0, () => espresso(k, red))
  k.at(-1.383, 0.94, -3.531, 0, () => {
    cabinet(k, 1.73)
    for (let i = 0; i < 5; i++)
      for (const row of [0, 1]) {
        const x = (i - 2) * 0.326,
          y = 0.024 + 0.279 * row
        k.box(x, y + 0.025, 0.042, 0.272, 0.05, 0.296, '#d99449')
        k.box(x, y + 0.073, 0.042, 0.292, 0.046, 0.315, (i + row) % 2 ? '#72843c' : '#b84535')
        k.box(x, y + 0.124, 0.042, 0.274, 0.056, 0.296, '#ebba69')
      }
  })
  k.sign(-0.218, 2.128, -4.89, 2.69, 0.419, 'Focaccia   ·   Caffè', '#42604b', paper)
  for (const x of [-2.474, -0.527, 1.241]) {
    k.at(x, 0, -1.143, 0.15 * x, () => bistro(k, oak, red))
    k.at(x, 0, -1.143, 0, () => brassPendant(k, 3.14, '#497861'))
  }
}

// The Olive Grove. The mapped room ends only five metres from Regent Street.
// https://www.the-olivegrove.co.uk/
export function oliveGrove(k: Kit, w: number) {
  const blue = '#537c85',
    leaf = '#536336'
  room(k, w, 2.9, 4.63, 'paintedStock:#f4e9d3', '#a77855')
  fascia(k, 'The Olive Grove', 3.4, paper, 2.75, 0.306)
  k.box(0, 0.561, -4.534, w - 0.095, 1.122, 0.106, blue)
  k.box(0, 1.132, -4.51, w - 0.095, 0.061, 0.158, oak)
  for (const i of [-1, 0, 1]) framedPrint(k, i * 1.618, 1.868, -4.582, 1.14, 0.98, i + 1)
  k.at(-1.728, 0, -3.829, 0, () => counter(k, 1.678, blue, paper))
  for (const s of sides) {
    // Paired terracotta tubs with branching silver-green crowns.
    const x = 2.29 * s
    k.cyl(x, 0.236, -0.749, 0.232, 0.163, 0.472, '#a55330', 10)
    k.cyl(x, 0.446, -0.749, 0.253, 0.253, 0.079, '#c67547', 10)
    k.rod(x, 0.48, -0.749, x, 1.492, -0.749, 0.035, walnut, 6)
    for (const j of [-1, 0, 1]) {
      const u = x + j * 0.176,
        y = 1.524 - Math.abs(j) * 0.254
      k.rod(x, 0.96, -0.749, u, y, -0.749, 0.018, walnut, 5)
      k.ball(u, y, -0.739, 0.216, 0.235, 0.18, j === 1 ? '#879263' : leaf)
      spray(k, u, y, -0.688, 0.244)
    }
    const table = 0.123 + 1.571 * s
    k.at(table, 0, -1.57, 0, () => brassPendant(k, 2.9, blue))
    for (const z of [-1.574, -2.902])
      k.at(table, 0, z, s * 0.096, () => {
        bistro(k, paper, blue)
        k.cyl(-0.123, 0.762, 0.041, 0.119, 0.1, 0.024, '#5e8d99', 10)
        k.cyl(-0.123, 0.778, 0.041, 0.099, 0.099, 0.008, paper, 10)
        k.cyl(0.028, 0.853, -0.17, 0.043, 0.048, 0.206, leaf, 8)
        k.cyl(0.028, 1.007, -0.17, 0.019, 0.019, 0.103, leaf, 6)
        k.cyl(0.028, 1.065, -0.17, 0.022, 0.022, 0.023, brass, 6)
      })
  }
}

// Side bar and six stools under the same roof as both doorways. Keep
// the rear dining room beyond this shallow street section out of view.
// https://search.savills.com/gg/en/property-detail/gb0456s355180
export function oldBicycleShop(k: Kit, w: number) {
  const green = '#274c43'
  room(k, w - 0.25, 3.24, 5.78, 'brick:#ad7256', '#724b39')
  fascia(k, 'THE OLD BICYCLE SHOP', 5.699, '#f6e3b9', 3.2, 0.476)
  k.at(-2.704, 0, -3.199, Math.PI / 2, () => bar(k, 3.446, green))
  for (let i = 0; i < 6; i++) {
    const z = -1.743 - 0.577 * i
    cup(k, -1.918, 0.029, z, 0.16, 0.192, 0.058, ink, 8)
    cup(k, -1.918, 0.373, z, 0.032, 0.038, 0.63, ink)
    cup(k, -1.918, 0.713, z, 0.179, 0.182, 0.066, '#a05a32', 8)
    if (i % 2) k.at(-2.704, 0, z, 0, () => brassPendant(k, 3.24, brass))
  }
  // A bicycle hangs against a lit timber panel, clear of the bar.
  k.box(0.82, 1.679, -5.663, 2.697, 1.778, 0.134, walnut)
  k.box(0.82, 1.679, -5.576, 2.524, 1.606, 0.041, '#bd976b')
  for (const s of sides) k.box(0.82 + s * 0.31, 1.981, -5.367, 0.038, 0.051, 0.386, ink)
  k.at(0.82, 1.204, -5.217, 0, () => lightBicycle(k, 4))
  k.box(0.82, 2.544, -5.48, 2.524, 0.054, 0.276, walnut)
  k.box(0.82, 2.501, -5.394, 2.385, 0.032, 0.056, glow)
  for (const x of [0.21, 2.65]) {
    k.at(x, 0, -1.563, 0, () => brassPendant(k, 3.24, green))
    for (const z of [-1.563, -3.842])
      k.at(x, 0, z, 0.11 * x, () => {
        cafeTable(k, oak, green)
        cup(k, -0.096, 0.853, -0.043, 0.051, 0.038, 0.206, '#b16626')
        cup(k, -0.096, 0.966, -0.043, 0.051, 0.051, 0.02, paper)
      })
  }
  k.at(4.185, 0, -2.508, -Math.PI / 2, () => {
    for (let i = 0; i < 3; i++) framedPrint(k, (i - 1) * 1.29, 1.718, 0, 0.912, 1.166, i)
  })
}

function riceBowl(k: Kit, x: number, y: number, z: number, colour: string) {
  cup(k, x, y + 0.051, z, 0.118, 0.062, 0.102, colour)
  bead(k, x, y + 0.103, z, 0.106, 0.04, 0.103, paper)
  for (const s of sides) k.box(x, y + 0.008, z + 0.156 + s * 0.011, 0.235, 0.016, 0.009, walnut)
}

// The House, the north bay of the shared building. Lanterns and wooden
// panels follow restaurant pictures. Their arrangement is approximate.
// https://restaurantguru.com/The-House-Authentic-Thai-Cuisine-Cambridge-England
export function houseThai(k: Kit, w: number) {
  const lacquer = '#952d24'
  room(k, w, 3.08, 5.44, '#d5ab78', '#774638')
  fascia(k, 'THE HOUSE    ·    AUTHENTIC THAI', 4.901, '#f9dd99', 3.15, 0.366)
  k.at(-1.173, 0, -5.296, 0, () => wineRack(k, 2.709, walnut))
  k.at(1.332, 0, -4.692, 0, () => counter(k, 2.18, lacquer, walnut))
  for (const s of sides) {
    k.at(s * 2.826, 0, -2.248, (-s * Math.PI) / 2, () => {
      k.box(0, 0.494, 0, 4.46, 0.988, 0.046, walnut)
      k.box(0, 0.997, 0, 4.46, 0.048, 0.071, brass)
      for (const x of [-1.055, 1.055]) {
        k.box(x, 1.874, 0, 1.359, 1.393, 0.058, walnut)
        panel(k, x, 1.874, 0.055, 1.214, 1.246, lacquer)
        for (const angle of [-0.65, 0, 0.65])
          k.box(x + 0.324 * angle, 1.849, 0.065, 0.183, 0.668, 0.018, brass, 0, 0, -angle)
        panel(k, x, 1.526, 0.082, 0.481, 0.049, brass)
      }
    })
    for (const z of s < 0 ? [-1.122, -3.081] : [-3.081])
      k.at(1.602 * s, 0, z, 0, () => {
        cafeTable(k, walnut, lacquer)
        riceBowl(k, -0.116, 0.75, 0.038, '#4f7580')
        cup(k, 0.071, 0.853, -0.212, 0.043, 0.052, 0.206, brass)
        spray(k, 0.071, 1.032, -0.211, 0.148)
        for (const dx of [-0.052, 0, 0.052])
          bead(k, 0.071 + dx, 1.058 - Math.abs(dx), -0.116, 0.046, 0.038, 0.041, '#c05874')
        k.box(0, 2.767, 0, 0.012, 0.626, 0.012, ink)
        cup(k, 0, 2.191, 0, 0.182, 0.182, 0.53, '#d26939', 8)
        for (const y of [1.935, 2.449]) cup(k, 0, y, 0, 0.192, 0.192, 0.047, brass, 8)
        for (const y of [2.08, 2.303]) cup(k, 0, y, 0, 0.183, 0.183, 0.026, glow, 8)
        cup(k, 0, 1.833, 0, 0.026, 0.056, 0.159, lacquer)
      })
  }
}

// Little Seoul is downstairs. Only model the landing visible from the
// street. The opaque left door has its own partition. No terrain cut.
// https://wanderlog.com/place/details/3691090/little-seoul-restaurant
export function littleSeoul(k: Kit, w: number) {
  const red = '#9b2f27'
  room(k, w, 3.04, 3.882, '#d8bea2', '#59403a')
  fascia(k, 'Little Seoul', 2.556, paper)
  k.box(-0.918, 1.52, -1.922, 0.092, 3.04, 3.844, walnut)
  k.box(1.481, 1.056, -3.794, 1.409, 2.112, 0.074, '#2a2625')
  k.sign(1.481, 2.304, -3.775, 1.376, 0.359, 'Dining   ↓', red, paper)
  // Show the descending rails past the landing, the lower run hidden.
  for (const x of [0.832, 2.095]) {
    k.rod(x, 1.019, -1.392, x, 0.091, -3.379, 0.041, walnut, 8)
    for (let i = 0; i < 4; i++) {
      const h = 1.019 - 0.232 * i
      k.box(x, h / 2, -1.392 - 0.497 * i, 0.037, h, 0.037, brass)
    }
  }
  k.box(1.472, 0.051, -1.035, 1.33, 0.102, 1.16, walnut)
  k.box(1.472, 0.162, -1.032, 1.33, 0.12, 0.633, '#854b31')
  k.box(1.472, 0.016, -2.702, 1.328, 0.032, 2.154, '#302729')
  k.box(-0.086, 2.986, -2.286, 0.719, 0.108, 0.114, walnut)
  for (const x of [-0.716, -0.401, -0.086, 0.229, 0.544]) k.box(x, 1.467, -2.286, 0.088, 2.934, 0.114, walnut)
  k.at(-0.02, 0, -0.682, 0, () => {
    k.box(0, 0.387, 0, 1.392, 0.774, 0.586, red)
    k.box(0, 0.801, 0, 1.459, 0.054, 0.605, walnut)
    for (const x of [-0.471, 0, 0.471]) {
      riceBowl(k, x, 0.828, -0.03, ink)
      bead(k, x, 0.967, -0.034, 0.056, 0.023, 0.056, x === 0 ? '#de9130' : '#a43c2a')
      k.box(x, 0.874, 0.235, 0.16, 0.095, 0.017, paper, -0.172)
    }
    k.box(0, 2.672, 0, 0.027, 0.736, 0.027, ink)
    cup(k, 0, 2.074, 0, 0.183, 0.183, 0.468, glow, 8)
    for (const y of [1.852, 2.294]) cup(k, 0, y, 0, 0.187, 0.187, 0.044, red, 8)
  })
}

// Ji. This is the blue, southmost takeaway bay under the flats.
// https://propertyauctions.io/listings/1be0a1e1968b2390a0e41e5d94ed3452
export function jiChicken(k: Kit, w: number) {
  const navy = '#294677',
    yellow = '#ffcb35'
  room(k, w, 3.03, 4.939, '#f2e4c6', '#887f74', 0.766)
  fascia(k, 'Ji The Chicken Shop', 3.915, yellow)
  k.box(-1.436, 0.231, -1.515, 0.413, 0.462, 1.918, navy)
  k.box(-1.436, 0.469, -1.515, 0.497, 0.062, 1.967, yellow)
  k.box(-1.631, 0.723, -1.515, 0.068, 0.462, 1.936, navy)
  k.at(-0.184, 0, -3.267, 0, () => counter(k, 2.82, navy, steel))
  k.at(-0.895, 0.94, -3.267, 0, () => {
    cabinet(k, 1.203)
    for (let j = 0; j < 2; j++)
      for (let i = -2; i <= 2; i++) {
        const x = 0.222 * i,
          y = 0.024 + j * 0.279
        k.box(x, y + 0.049, 0, 0.195, 0.098, 0.281, j ? paper : yellow)
        for (const s of sides)
          bead(k, x + s * 0.045, y + 0.121, -s * 0.032, 0.049, 0.068, 0.09, s > 0 ? '#cb6923' : '#d9973f')
      }
  })
  for (const x of [-0.045, 0.125]) {
    cup(k, x, 1.071, -3.17, 0.08, 0.058, 0.262, '#dba676')
    cup(k, x, 1.209, -3.17, 0.085, 0.085, 0.022, navy)
    cup(k, x, 1.284, -3.17, 0.011, 0.011, 0.14, yellow)
  }
  for (const x of [0.795, 1.074]) {
    k.box(x, 1.111, -3.251, 0.231, 0.342, 0.225, '#d3aa76')
    k.box(x, 1.283, -3.244, 0.246, 0.055, 0.229, '#bf925e')
    oval(k, x, 1.115, -3.12, 0.124, 0.124, navy, 8)
  }
  k.box(-0.218, 0.457, -4.582, 2.72, 0.914, 0.564, steel)
  k.box(-0.213, 1.955, -4.517, 2.802, 0.192, 0.694, steel)
  k.box(-0.213, 2.539, -4.624, 1.178, 0.982, 0.448, steel)
  for (const x of [-1.491, 1.115]) k.box(x, 2.613, -3.275, 0.023, 0.834, 0.023, steel)
  k.box(-0.188, 2.011, -3.275, 2.888, 0.469, 0.076, navy)
  k.sign(-0.188, 2.011, -3.231, 2.752, 0.413, 'Chicken   ·   Fries   ·   Tea', navy, paper)
}
