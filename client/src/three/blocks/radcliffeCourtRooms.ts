import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter } from './displayJoinery'
import { marketRoom, pendant } from './marketHillRooms'

const paper = '#fff1d8',
  steel = 'metal:#a89e92',
  wood = 'weatheredOak:#af7647',
  red = '#ce2e25',
  maroon = '#771532',
  ink = '#242529'

function menu(k: Kit, items: string[], bg: string, fg: string) {
  const width = 4.575 / items.length
  for (const [i, label] of items.entries()) {
    const x = (i + 0.5 - items.length / 2) * width
    k.box(x, 1.953, -6.721, width - 0.014, 0.873, 0.095, ink)
    panel(k, x, 1.953, -6.668, width - 0.052, 0.812, bg)
    k.sign(x, 2.209, -6.658, width - 0.147, 0.138, label, 'transparent', fg, 0, { border: false })
    for (let j = 0; j < 4; j++) {
      panel(k, x - width * 0.089, 2.023 - j * 0.116, -6.661, width * (j % 2 ? 0.557 : 0.423), 0.027, fg)
      panel(k, x + width * 0.314, 2.023 - j * 0.116, -6.661, width * 0.087, 0.023, fg)
    }
  }
}

function costa(k: Kit) {
  // A fitted timber unit screens the angled masonry shared with No. 15.
  // Coffee bags stand on shallow shelves above a run of base cabinets.
  k.box(-2.889, 1.369, -0.116, 0.327, 2.738, 0.08, '#dcc7ae')
  k.at(-2.574, 0, -3.405, Math.PI / 2 - 0.062, () => {
    k.box(0, 1.368, -0.028, 6.59, 2.736, 0.076, '#dcc7ae')
    k.box(-0.964, 0.442, 0.143, 3.492, 0.884, 0.272, wood)
    k.box(-0.964, 1.548, 0.025, 3.492, 1.34, 0.029, '#684434')
    for (const y of [0.893, 1.336, 1.779, 2.222]) {
      k.box(-0.964, y, 0.157, 3.542, 0.036, 0.312, wood)
      if (y > 2) continue
      for (let i = 0; i < 10; i++) {
        const x = -2.453 + i * 0.33
        k.box(x, y + 0.155, 0.168, 0.228, 0.274, 0.16, i % 3 === 0 ? '#b37542' : maroon)
        k.box(x, y + 0.293, 0.168, 0.243, 0.042, 0.062, '#c59b58')
        panel(k, x, y + 0.16, 0.251, 0.131, 0.081, paper)
      }
    }
  })
  k.at(2.959, 0, -2.788, -Math.PI / 2, () => {
    k.box(0, 0.486, 0, 5.207, 0.972, 0.067, maroon)
    k.box(0, 0.973, 0.019, 5.237, 0.063, 0.076, wood)
    // Coffee cup and bean silhouettes in a pair of framed prints.
    for (const x of [-0.741, 0.741]) {
      k.box(x, 1.726, 0, 1.196, 1.18, 0.085, ink)
      panel(k, x, 1.726, 0.048, 1.123, 1.112, paper)
      panel(k, x, 1.726, 0.054, 0.963, 0.956, x < 0 ? '#c98955' : maroon)
      if (x < 0) {
        for (const s of [-1, 1]) {
          k.cyl(x + s * 0.191, 1.73 + s * 0.105, 0.067, 0.155, 0.155, 0.011, '#5c3222', 8, Math.PI / 2)
          panel(k, x + s * 0.191, 1.73 + s * 0.105, 0.078, 0.027, 0.272, '#c98955')
        }
      } else {
        k.tri([x - 0.165, 1.548, 0.064], [x + 0.165, 1.548, 0.064], [x + 0.274, 1.886, 0.064], paper)
        k.tri([x - 0.165, 1.548, 0.064], [x + 0.274, 1.886, 0.064], [x - 0.274, 1.886, 0.064], paper)
        panel(k, x, 1.517, 0.066, 0.617, 0.042, paper)
      }
    }
  })
  menu(k, ['COFFEE', 'ICED DRINKS', 'FOOD'], '#432932', paper)
  k.at(0.113, 0, -5.056, 0, () => counter(k, 4.627, maroon, wood))
  // Espressos, cup stacks on the warming tray and a separate grinder.
  k.box(-1.391, 1.174, -5.048, 1.13, 0.462, 0.438, steel)
  k.box(-1.391, 1.209, -4.815, 1.039, 0.309, 0.038, ink)
  k.sign(-1.391, 1.2, -4.791, 0.707, 0.161, 'COSTA', 'transparent', paper)
  for (let j = 0; j < 5; j++) {
    const x = -1.775 + j * 0.191
    k.cyl(x, 1.521, -5.073, 0.063, 0.048, 0.233, j % 2 ? paper : maroon, 8)
    k.cyl(x, 1.625, -5.073, 0.067, 0.067, 0.026, paper, 8)
  }
  k.cyl(-0.542, 1.131, -5.036, 0.149, 0.17, 0.382, ink, 8)
  k.cyl(-0.542, 1.458, -5.036, 0.16, 0.098, 0.282, '#472721', 8)
  k.cyl(-0.542, 1.613, -5.036, 0.171, 0.171, 0.039, steel, 8)
  // Tiered pastries sit behind glass at the collection end.
  for (const x of [1.394, 2.306]) k.box(x, 1.236, -5.024, 0.034, 0.592, 0.54, steel)
  for (const y of [0.97, 1.239, 1.509]) {
    k.box(1.85, y, -5.024, 0.92, 0.038, 0.546, steel)
    if (y < 1.5)
      for (let i = -1; i <= 1; i++)
        k.ball(1.85 + i * 0.28, y + 0.092, -4.971, 0.125, 0.074, 0.132, y > 1 ? '#c37b39' : '#763f25')
  }
  panel(k, 1.85, 1.239, -4.754, 0.914, 0.524, 'plateGlass:#b4baba')
}

// The six-board menu, service counter and potato sacks follow the earlier
// Market Street plan, compressed into the part seen through the windows.
function fiveGuys(k: Kit) {
  menu(k, ['BURGERS', 'DOGS', 'SANDWICHES', 'FRIES', 'SHAKES', 'DRINKS'], '#f5ede0', red)
  k.at(-0.405, 0, -5.015, 0, () => counter(k, 4.459, '#ede8de', steel))
  for (const side of [-1, 1]) {
    k.at(side * 2.986, 0, -3.689, (-side * Math.PI) / 2, () => {
      k.box(0, 0.501, 0, 6.211, 0.974, 0.044, '#bb2827')
      k.box(0, 0.994, 0.021, 6.229, 0.066, 0.058, steel)
      k.box(0, 1.53, 0, 6.21, 0.331, 0.047, '#f8f7f1')
      for (let i = 0; i < 36; i++)
        panel(k, (i - 17.5) * 0.172, 1.448 + (i % 2) * 0.165, 0.027, 0.172, 0.165, red)
    })
  }
  k.box(-1.429, 1.202, -5.053, 1.886, 0.073, 0.382, steel)
  for (const side of [-1, 1]) k.box(-1.429 + side * 0.853, 1.058, -5.053, 0.049, 0.239, 0.339, steel)
  for (let i = 0; i < 4; i++) {
    const x = -2.08 + 0.421 * i
    k.box(x, 1.435, -5.068, 0.311, 0.392, 0.219, '#c69a6d')
    k.box(x, 1.626, -5.068, 0.32, 0.063, 0.149, '#b78255', 0.28)
    panel(k, x, 1.442, -4.951, 0.218, 0.061, red)
  }
  // Flatten the sacks where they rest against one another. A stitched
  // seam at each end and a band round the middle break up the outline.
  k.box(2.374, 0.077, -4.518, 1.002, 0.154, 0.808, wood)
  for (let i = 0; i < 5; i++) {
    k.at(2.367 + (i % 2 ? 0.032 : -0.037), 0.264 + 0.219 * i, -4.506, ((i % 3) - 1) * 0.095, () => {
      const kraft = i % 2 ? '#c5a477' : '#b79463'
      k.box(0, 0, 0, 0.757, 0.221, 0.601, kraft)
      for (const side of [-1, 1]) {
        k.cyl(side * 0.366, 0, 0, 0.111, 0.108, 0.591, kraft, 8, Math.PI / 2)
        k.box(side * 0.461, 0, 0, 0.077, 0.024, 0.578, '#94704b')
      }
      k.box(0, 0, 0.302, 0.282, 0.141, 0.005, '#e0ba85')
      panel(k, 0, 0, 0.307, 0.214, 0.039, '#8a3c28')
    })
  }
  // Steel warming hood and red ticket rail over the collection point.
  k.box(-1.414, 2.413, -5.042, 2.115, 0.35, 0.672, steel)
  k.box(-1.414, 2.245, -4.703, 2.143, 0.071, 0.057, red)
  k.box(-1.414, 2.212, -4.91, 1.891, 0.052, 0.175, '!#ffedbd')
}

function tortilla(k: Kit) {
  const blue = '#288587'
  menu(k, ['BURRITOS', 'TACOS', 'BOWLS', 'EXTRAS'], '#eecb78', '#80221c')
  k.at(0, 0, -4.831, 0, () => counter(k, 5.134, blue, steel))
  // Glazed burrito line with pans of beans, salsa, greens and rice.
  for (const x of [-2.411, 0.733]) k.box(x, 1.184, -4.734, 0.037, 0.492, 0.063, steel)
  k.box(-0.839, 1.438, -4.734, 3.193, 0.058, 0.349, steel)
  panel(k, -0.839, 1.187, -4.57, 3.118, 0.454, 'plateGlass:#bacac6')
  for (const [i, tint] of ['#81382c', '#db4933', '#87a140', '#f9da8f', '#499352', '#d17a39'].entries()) {
    const x = -2.127 + 0.514 * i
    k.box(x, 0.983, -4.828, 0.476, 0.086, 0.386, steel)
    k.box(x, 1.033, -4.828, 0.419, 0.053, 0.325, tint)
    k.rod(x, 1.038, -4.872, x + 0.099, 1.204, -4.963, 0.012, steel, 5)
  }
  // Hot sauces and napkin dispensers at the end of the line.
  for (let i = 0; i < 4; i++) {
    const x = 1.533 + i * 0.174
    k.cyl(x, 1.046, -4.732, 0.062, 0.058, 0.212, i % 2 ? '#b53b20' : '#7e9738', 7)
    k.cyl(x, 1.191, -4.732, 0.024, 0.041, 0.083, red, 7)
    panel(k, x, 1.064, -4.669, 0.074, 0.058, paper)
  }
  for (const sign of [-1, 1]) {
    k.at(sign * 3.216, 0, -3.051, (-sign * Math.PI) / 2, () => {
      k.box(0, 0.617, 0, 4.714, 0.923, 0.09, wood)
      for (const [i, tint] of ['#b93936', '#e19e39', blue, '#275260'].entries())
        k.box(0, 1.136 + i * 0.144, 0, 4.672, 0.146, 0.071, tint)
    })
  }
}

export function radcliffeRoom(k: Kit, shop: 'costa' | 'five' | 'tortilla', w: number) {
  const coffee = shop === 'costa',
    burger = shop === 'five',
    half = w / 2 - 0.042
  // Costa's party wall with the pizzeria angles in by 41 cm. Tortilla
  // starts on the separate face behind the short setback to the east.
  marketRoom(
    k,
    [
      [-half, 0],
      [half, 0],
      [half, -6.848],
      [-half + (coffee ? 0.428 : 0), -6.848],
    ],
    1,
    2.739,
    coffee ? '#b99779' : burger ? '#eee8de' : 'brick:#ab6d4c',
    coffee ? wood : 'stone:#ada699'
  )
  if (coffee) costa(k)
  else if (burger) fiveGuys(k)
  else tortilla(k)

  k.box(0, 0.009, -0.509, 1.747, 0.018, 0.969, '#3e3936')
  for (const s of [-1, 1]) {
    const x = s * (coffee ? 1.709 : 1.967)
    pendant(k, x, -2.648, 2.739, coffee ? maroon : burger ? red : '#d8a343')
    k.at(x, 0, -2.648, Math.PI / 2, () => {
      bistro(k, wood, coffee ? maroon : burger ? red : '#cc8535')
      if (!coffee) {
        k.box(-0.051, 0.841, -0.174, 0.178, 0.182, 0.108, steel)
        k.box(-0.051, 0.942, -0.174, 0.123, 0.041, 0.043, paper)
      }
    })
    k.box(s * 1.421, 2.711, -5.137, 1.758, 0.055, 0.176, 'light:#ffe9b8')
  }
}
