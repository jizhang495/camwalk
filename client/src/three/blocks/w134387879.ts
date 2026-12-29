import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, quad, slates, strip } from '../regional/millPanels'
import type { Point } from '../regional/millParadeRoof'
import type { BuildingDetail } from './types'

// South side, looking from the church. The dark café entrance and white
// surround to the upstairs door both sit below the same three sash bays.
// https://commons.wikimedia.org/wiki/File:1_St_Mary%27s_Passage,_Cambridge.jpg
// https://historicengland.org.uk/listing/the-list/list-entry/1126085
// https://cambsedition.co.uk/food-drink/restaurant-review-the-senate/
// https://www.geograph.org.uk/photo/6094985
const paint = '#eeeae1'
const blue = '#1f2631'
const shade = '#11171e'
const brass = 'metal:#d2a963'
const tile = 'slate:#c78362'

function upper(k: Kit, w: number, h: number) {
  // Hood moulds on the large lower sashes, divided lights above.
  for (const column of [-1, 0, 1]) {
    const x = column * w * 0.311
    for (const [y, width, height] of [
      [4.15, 1.01, 1.59],
      [6.53, 0.944, 1.268],
    ]) {
      const sill = y - height / 2
      k.box(x, y, 0.034, width + 0.202, height + 0.177, 0.082, blue)
      k.box(x, y, 0.077, width, height, 0.038, paint)
      k.box(x, y, 0.094, width - 0.087, height - 0.102, 0.016, column ? 'glass:#5e6060' : 'glass:#454644')
      k.box(x, y, 0.118, width, 0.053, 0.043, paint)
      k.box(x, sill - 0.066, 0.104, width + 0.267, 0.09, 0.255, blue)
      for (const s of [-1, 1]) {
        if (y > 6) {
          panel(k, x + (s * width) / 6, y, 0.107, 0.023, height, paint)
          panel(k, x, y + (s * height) / 4, 0.108, width, 0.026, paint)
        } else {
          k.box(x + s * 0.648, 4.916, 0.13, 0.107, 0.222, 0.179, shade)
          k.box(x + s * 0.64, 5.019, 0.131, 0.161, 0.096, 0.248, blue)
        }
      }
    }
    k.box(x, 5.107, 0.11, 1.462, 0.129, 0.253, shade)
    k.box(x, 5.21, 0.136, 1.561, 0.075, 0.322, blue)
  }
  for (const s of [-1, 1]) {
    const side = s * (w / 2 - 0.093)
    k.cyl(side, 4.56, 0.068, 0.043, 0.043, 2.98, '#d2cabb', 8)
    k.box(side, 6.05, 0.093, 0.198, 0.151, 0.191, paint)
  }
  k.box(0, h - 0.169, 0.063, w, 0.188, 0.169, '#c8bdae')
  for (let i = -16; i <= 16; i++) k.box(i * 0.194, h - 0.177, 0.164, 0.083, 0.119, 0.087, paint)
  k.box(0, h - 0.049, 0.125, w, 0.117, 0.306, paint)
  k.box(0, h + 0.05, 0.139, w, 0.084, 0.333, 'metal:#64625e')
}

const walnut = 'weatheredOak:#865434'
const joinery = '#593621'
const ink = '#223743'

function pendant(k: Kit, x: number, z: number, y: number) {
  k.box(x, (2.62 + y) / 2, z, 0.013, 2.62 - y, 0.013, shade)
  k.cyl(x, y + 0.07, z, 0.038, 0.038, 0.1, brass, 8)
  k.cyl(x, y + 0.041, z, 0.034, 0.137, 0.045, shade, 12)
  k.ball(x, y - 0.041, z, 0.043, 0.074, 0.043, '!#ffda94')
}

// Each pair has a window or wall bench on +Z and a spindle chair opposite.
function tableForTwo(k: Kit) {
  k.box(0, 0.752, 0, 0.735, 0.052, 0.72, walnut)
  k.box(0, 0.715, 0, 0.697, 0.034, 0.685, joinery)
  k.cyl(0, 0.369, 0, 0.051, 0.051, 0.685, shade, 8)
  k.cyl(0, 0.025, 0, 0.211, 0.211, 0.05, shade, 10)
  for (const s of [-1, 1]) {
    for (const end of [-1, 1]) k.box(s * 0.154, 0.217, -0.54 + end * 0.156, 0.034, 0.434, 0.035, joinery)
    k.box(s * 0.103, 0.785, s * 0.233, 0.23, 0.014, 0.096, '#eee6d9')
    k.box(s * 0.103, 0.796, s * 0.236, 0.195, 0.009, 0.021, 'metal:#ced4d4')
  }
  k.cyl(0, 0.452, -0.54, 0.23, 0.23, 0.045, walnut, 12)
  for (let i = -2; i <= 2; i++)
    k.rod(i * 0.077, 0.452, -0.685, i * 0.105, 0.959, -0.782, i % 2 ? 0.012 : 0.016, joinery, 6)
  k.box(0, 0.955, -0.782, 0.463, 0.047, 0.042, joinery)
  // The small white flower vases show up just above the window bench.
  k.ball(0.221, 0.828, 0.037, 0.054, 0.051, 0.054, paint)
  k.cyl(0.221, 0.896, 0.037, 0.019, 0.019, 0.079, paint, 8)
  for (const s of [-1, 1]) {
    const x = 0.221 + s * 0.043,
      y = 1.06 + s * 0.03
    k.rod(0.221, 0.927, 0.037, x, y, 0.033, 0.005, '#688448', 5)
    k.ball(x, y, 0.033, 0.042, 0.03, 0.035, '#f6c440')
  }
}

function tiledDado(k: Kit) {
  k.box(0, 0.588, 0, 2.4, 0.969, 0.032, '#dddcd2')
  k.box(0, 0.065, 0, 2.4, 0.13, 0.085, walnut)
  for (let i = 0; i < 15; i++)
    for (let row = 0; row < 6; row++) {
      const x = (i - 7) * 0.16,
        y = 0.204 + row * 0.16
      panel(k, x, y, 0.018, 0.149, 0.149, (i + row) % 2 ? '#5e7d96' : '#456589')
      quad(k, [x - 0.075, y, 0.021], [x, y - 0.075, 0.021], [x + 0.075, y, 0.021], [x, y + 0.075, 0.021], paint)
      panel(k, x, y, 0.024, 0.053, 0.053, '#577396')
    }
}

function wineBar(k: Kit) {
  k.box(0, 0.493, 0, 3.85, 0.986, 0.64, ink)
  k.box(0, 1.022, 0, 3.967, 0.075, 0.789, walnut)
  for (const x of [-1.86, -0.93, 0, 0.93, 1.86]) k.box(x, 0.509, 0.34, 0.056, 0.931, 0.06, blue)
  k.box(0, 0.139, 0.416, 3.85, 0.031, 0.031, brass)
  for (const x of [-1.85, 0, 1.85]) k.box(x, 0.139, 0.364, 0.036, 0.034, 0.111, brass)
  const colours = ['#4d5626', '#65372e', '#405042', '#885132', '#293c30']
  for (const y of [1, 1.46, 1.92]) {
    k.box(0, y, -1.239, 3.85, 0.055, 0.295, walnut)
    for (let i = 0; i < 15; i++) {
      const x = (i - 7) * 0.244,
        h = 0.178 + (i % 3) * 0.023
      const colour = colours[(i + Math.floor(10 * y)) % 5]
      k.cyl(x, y + 0.026 + h / 2, -1.169, 0.049, 0.049, h, colour, 7)
      k.cyl(x, y + 0.07 + h, -1.169, 0.019, 0.019, 0.094, colour, 7)
      k.box(x, y + 0.122, -1.121, 0.074, 0.09, 0.012, i % 3 ? paint : '#c79b59')
    }
  }
  for (const x of [-1.2, 0, 1.2]) pendant(k, x, 0, 1.91)
  k.box(-1.437, 1.114, 0, 0.31, 0.11, 0.27, shade)
  k.box(-1.437, 1.238, 0, 0.329, 0.221, 0.05, blue, -0.29)
}

// Daisy Dickinson’s reverse view in Cambridge Edition, August 2016.
// The service end beyond the window tables is an estimate.
function diningRoom(k: Kit) {
  k.box(-0.61, 0.018, -4.274, 4.971, 0.167, 8.747, walnut)
  k.box(-0.61, 2.635, -4.207, 4.976, 0.16, 8.89, '#e2dacd')
  k.box(-0.61, 1.322, -8.604, 4.979, 2.644, 0.093, ink)
  for (const s of [-1, 1]) {
    const edge = -0.61 + s * 2.477
    k.box(edge, 1.321, -4.241, 0.088, 2.642, 8.66, ink)
    k.at(edge - s * 0.046, 0.102, -1.211, (-s * Math.PI) / 2, () => tiledDado(k))
  }
  k.box(-0.61, 0.484, -8.544, 4.868, 0.826, 0.051, joinery)
  k.box(-0.484, 1.177, -8.469, 1.027, 2.148, 0.131, blue)
  k.box(-0.484, 1.609, -8.399, 0.466, 0.742, 0.023, 'glass:#70675a')
  k.box(-0.853, 1.141, -8.357, 0.028, 0.326, 0.092, brass)
  for (const z of [-2.14, -4.654, -7.118]) k.box(-0.61, 2.498, z, 4.943, 0.154, 0.153, joinery)
  k.at(0, 0.102, 0, 0, () => {
    k.box(-1.24, 0.439, -0.159, 3.476, 0.06, 0.407, walnut)
    k.box(-1.24, 0.752, 0.126, 3.476, 0.188, 0.055, walnut)
    for (const x of [-2.86, -1.26, 0.379]) {
      k.box(x, 0.426, 0.066, 0.06, 0.852, 0.06, joinery)
      k.box(x, 0.207, -0.296, 0.06, 0.414, 0.06, joinery)
    }
    k.box(-1.24, 0.211, 0.09, 3.29, 0.052, 0.05, walnut)
    for (const x of [-2.428, -1.244, -0.06]) {
      k.at(x, 0, -0.765, 0, () => tableForTwo(k))
      pendant(k, x, -0.581, 1.879)
    }
    k.at(-2.143, 0, -5.328, -Math.PI / 2, () => {
      k.box(0, 0.454, 0.644, 5.504, 0.088, 0.474, walnut)
      k.box(0, 0.217, 0.694, 5.42, 0.434, 0.35, blue)
      k.box(0, 0.789, 0.826, 5.5, 0.608, 0.117, '#664039')
      for (const x of [-2.069, -0.717, 0.654, 2.061]) {
        k.at(x, 0, 0, 0, () => tableForTwo(k))
        pendant(k, x, 0, 1.823)
      }
    })
    k.at(0.446, 0, -5.073, -Math.PI / 2, () => wineBar(k))
  })
}

function bistro(k: Kit) {
  diningRoom(k)
  k.box(-0.652, -0.115, 0.028, 5.096, 0.243, 0.166, blue)
  k.box(-1.255, 0.251, 0.137, 3.72, 0.488, 0.278, blue)
  k.box(-1.255, 0.495, 0.16, 3.78, 0.063, 0.336, '#343a43')
  for (const x of [-2.01, -0.394]) {
    panel(k, x, 0.238, 0.281, 0.814, 0.276, shade)
    for (let i = -3; i <= 3; i++) panel(k, x + i * 0.105, 0.238, 0.286, 0.021, 0.269, '#343a43')
  }
  k.box(-1.255, 1.528, 0.282, 3.71, 2.023, 0.012, 'plateGlass:#adc0c5')
  k.box(-1.238, 1.528, 0.292, 0.029, 2.029, 0.045, blue)

  // The glazed leaf sits behind the window plane between solid stiles.
  for (const x of [0.793, 1.751]) k.box(x, 1.302, 0.03, 0.117, 2.423, 0.077, shade)
  k.box(1.271, 0.383, 0.03, 1.006, 0.575, 0.075, shade)
  k.box(1.271, 2.45, 0.03, 1.005, 0.155, 0.075, shade)
  k.box(1.271, 1.521, 0.03, 0.853, 1.709, 0.012, 'plateGlass:#a8bac1')
  k.box(1.262, 0.054, 0.137, 1.257, 0.097, 0.321, 'stone:#b5ada2')
  for (const s of [-1, 1]) {
    k.box(1.63, 1.138, 0.03 + s * 0.105, 0.028, 0.318, 0.035, brass)
    for (const y of [0.999, 1.277]) k.box(1.63, y, 0.03 + s * 0.056, 0.026, 0.034, 0.112, brass)
  }
  k.box(1.878, 2.071, 0.345, 0.094, 0.184, 0.07, brass)
  panel(k, 1.878, 2.071, 0.385, 0.066, 0.127, '#ffe5a1')
  for (const x of [-3.172, 0.671, 1.881]) k.box(x, 1.285, 0.151, 0.152, 2.55, 0.324, blue)
  k.box(-0.655, 2.804, 0.145, 5.194, 0.541, 0.327, blue)
  for (const y of [2.54, 2.983, 3.085]) k.box(-0.655, y, 0.183, 5.194, 0.062, 0.398, shade)
  k.sign(-2.1, 2.769, 0.318, 1.714, 0.24, 'THE SENATE', 'transparent', '#d6b472', 0, {
    font: 'Arial',
    weight: 400,
    tracking: 0.076,
    border: false,
  })
}

export default {
  id: 'w134387879',
  shopOpenings: [{ from: [41.25, -117.4], to: [34.73, -117.14], head: 2.54, span: [0.017, 0.787] }],
  name: 'The Senate',
  aliases: ['1 St Mary’s Passage', 'Senate Bistro'],
  view: [37.77, -121.79, 37.99, -117.27, 2.3177],
  wall: 'plaster:#faf7f2',
  roof: 'slate:#a39b94',
  roofRise: 0,
  extra(k, { points: [a, b, c, d, , f] }, h) {
    // Run the tiled ridge parallel to the parapet, below both party walls.
    // Project the western plot joins C and D onto the straight eastern side.
    const depth = ([x, z]: Vec2) => (z - a[1]) * (a[0] - b[0]) - (x - a[0]) * (a[1] - b[1])
    const across = (p: Vec2, y: number): Point => {
      const t = depth(p) / depth(f)
      return [a[0] + (f[0] - a[0]) * t, y, a[1] + (f[1] - a[1]) * t]
    }
    const west: Point = [c[0], h + 2.98, c[1]]
    const east = across(c, west[1])
    slates(k, [b[0], h, b[1]], [a[0], h, a[1]], east, tile, west)
    // Sink the rear edge into the flat roof of the lower service rooms.
    const back = h - 0.012
    slates(k, [d[0], back, d[1]], across(d, back), east, tile, west)
    k.rod(...west, ...east, 0.055, '#874c37')
  },
  facade(k, { a, b, w, h }) {
    if (a[0] !== 41.25 || b[0] !== 34.73) return false
    upper(k, w, h)
    bistro(k)
    k.box(2.597, 1.244, 0.067, 1.053, 2.395, 0.119, shade)
    k.box(2.597, 0.043, 0.143, 1.051, 0.074, 0.302, 'stone:#afa799')
    for (const s of [-1, 1]) {
      const x = 2.597 + s * 0.584
      k.box(x, 1.516, 0.138, 0.139, 3.025, 0.286, paint)
      k.box(x, 2.671, 0.237, 0.151, 0.361, 0.318, paint)
      for (const y of [0.49, 1.62])
        panel(k, 2.597 + s * 0.219, y, 0.143, 0.368, y < 1 ? 0.667 : 1.276, '#2a2729')
    }
    k.box(2.597, 0.926, 0.163, 0.298, 0.068, 0.072, brass)
    k.box(2.597, 2.719, 0.128, 1.157, 0.345, 0.214, paint)
    // Paint the small numeral 1 with the joinery, without a separate texture.
    panel(k, 2.597, 1.94, 0.154, 0.014, 0.104, paint)
    strip(k, 2.597, 1.986, 2.574, 1.97, 0.154, 0.013, paint)
    panel(k, 2.597, 1.889, 0.154, 0.043, 0.011, paint)
    k.box(2.597, 2.482, 0.148, 1.264, 0.127, 0.32, paint)
    k.box(2.597, 3.021, 0.162, 1.284, 0.138, 0.355, paint)
    return true
  },
} satisfies BuildingDetail
