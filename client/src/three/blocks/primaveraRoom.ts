import type { Kit } from '../kit'
import { ellipse, panel, quad, strip } from '../regional/millPanels'

const oak = '#895c3a',
  walnut = '#49332a',
  brass = 'metal:#c69b62',
  plaster = 'render:#e7ddc7',
  linen = '#eee5cf'
const glaze = ['#416d78', '#cfa350', '#874447', '#8da398', '#343953', linen]

// Glazed bottles, flared bowls and upright plates on the pottery dressers.
function pottery(k: Kit, w: number, rows: number, offset: number) {
  k.box(0, 0.29, 0, w, 0.58, 0.37, oak)
  const count = Math.floor(w / 0.38)
  for (const side of [-1, 1]) {
    k.box(side * (w / 2 - 0.018), 0.31 + rows * 0.216, 0, 0.036, rows * 0.432 + 0.42, 0.358, walnut)
    k.box((side * w) / 4, 0.318, 0.193, w / 2 - 0.092, 0.404, 0.025, walnut)
    k.box((side * w) / 4, 0.318, 0.211, w / 2 - 0.148, 0.35, 0.016, oak)
  }
  for (let i = 0; i < rows; i++) {
    const y = 0.6 + i * 0.432
    k.box(0, y - 0.018, 0, w, 0.036, 0.396, oak)
    for (let j = 0; j < count; j++) {
      const x = (j - (count - 1) / 2) * ((w - 0.1) / count)
      const n = i * 3 + j + offset,
        clay = glaze[n % glaze.length]
      if (n % 4 === 0) {
        k.cyl(x, y + 0.154, 0, 0.155, 0.155, 0.034, clay, 16, Math.PI / 2)
        ellipse(k, x, y + 0.154, 0.02, 0.131, 0.131, linen, 16)
        ellipse(k, x, y + 0.154, 0.022, 0.089, 0.089, clay, 12)
      } else if (n % 4 === 1) {
        k.cyl(x, y + 0.064, 0, 0.145, 0.073, 0.128, clay, 12)
        k.cyl(x, y + 0.13, 0, 0.132, 0.132, 0.007, walnut, 12)
      } else {
        const h = n % 4 === 2 ? 0.355 : 0.263
        k.cyl(x, y + h * 0.272, 0, 0.113, 0.075, h * 0.544, clay, 12)
        k.cyl(x, y + h * 0.671, 0, 0.047, 0.113, h * 0.261, clay, 12)
        k.cyl(x, y + h * 0.9, 0, 0.047, 0.047, h * 0.2, clay, 12)
      }
    }
  }
}

// Primavera's 2017 tour describes the revolving jewellery displays.
// Show the trays at rest with pendants on small, dark velvet stands.
function jewellery(k: Kit) {
  k.box(0, 0.333, 0, 0.842, 0.666, 0.842, walnut)
  k.box(0, 1.985, 0, 0.86, 0.098, 0.86, oak)
  for (const side of [-1, 1])
    for (const edge of [-1, 1]) k.box(0.398 * side, 1.303, 0.398 * edge, 0.042, 1.286, 0.042, brass)
  k.box(0, 1.302, 0, 0.807, 1.282, 0.807, 'plateGlass:#b5bfb6')
  k.cyl(0, 1.303, 0, 0.029, 0.029, 1.288, brass, 8)
  for (let row = 0; row < 4; row++) {
    const y = 0.701 + row * 0.311
    k.cyl(0, y - 0.013, 0, 0.383, 0.383, 0.026, linen, 16)
    for (let i = 0; i < 5; i++)
      k.at(0, y, 0, (i * Math.PI * 2) / 5 + row * 0.44, () => {
        k.box(0, 0.104, 0.237, 0.176, 0.216, 0.055, '#28222b', -0.21)
        for (const s of [-1, 1]) k.rod(0.061 * s, 0.199, 0.248, 0, 0.081, 0.274, 0.005, brass, 5)
        k.ball(0, 0.081, 0.279, 0.019, 0.027, 0.014, glaze[(i + row) % glaze.length])
      })
  }
}

// Original abstract prints in deep frames with pale mounts.
function print(k: Kit, w: number, h: number, colour: string, sun: string) {
  k.box(0, 0, 0.033, w, h, 0.066, walnut)
  panel(k, 0, 0, 0.069, w - 0.064, h - 0.064, linen)
  panel(k, 0, 0, 0.071, w * 0.785, h * 0.736, colour)
  ellipse(k, -w * 0.191, h * 0.145, 0.074, 0.099, 0.099, sun, 12)
  strip(k, -w * 0.382, -h * 0.195, w * 0.382, h * 0.038, 0.076, h * 0.136, '#343343')
  strip(k, -w * 0.379, -h * 0.098, w * 0.379, -h * 0.19, 0.078, h * 0.06, '#87a297')
}

// The south party wall recedes towards the neighbouring street door.
// Follow the surveyed angle with both walls and keep all stock in the bay.
export function primaveraRoom(k: Kit, w: number) {
  const depth = 11.65,
    slope = 0.074,
    yaw = Math.atan(slope),
    right = w - 0.159,
    height = 2.99
  const shift = depth * slope
  for (const y of [0.1, height]) {
    const tint = y === height ? plaster : 'weatheredOak:#9b7957'
    const a = y === height ? right : 0,
      b = y === height ? 0 : right
    quad(k, [a, y, 0], [b, y, 0], [b - shift, y, -depth], [a - shift, y, -depth], tint)
  }
  k.box(right / 2 - shift, height / 2, -depth, right, height, 0.122, plaster)
  for (const x of [0.065, right]) {
    k.at(x, 0, 0, yaw, () => {
      const length = Math.hypot(depth, shift)
      k.box(0, height / 2, -length / 2, 0.123, height, length, plaster)
      k.box(0, 0.166, -length / 2, 0.147, 0.138, length, walnut)
      k.box(0, 2.77, -length / 2, 0.188, 0.103, length, linen)
    })
  }
  // Successive openings, one on either side of the long shop.
  for (const [d, x] of [
    [5.13, right - 0.59],
    [8.85, 0.69],
  ]) {
    k.box(right / 2 - d * slope, 2.71, -d, right, 0.565, 0.32, plaster)
    k.at(x - d * slope, 0, -d, 0, () => {
      k.box(0, 1.265, 0, 1.27, 2.49, 0.317, plaster)
      k.box(0, 0.171, 0, 1.295, 0.145, 0.354, walnut)
      k.at(0, 1.613, 0.158, 0, () => print(k, 0.923, 1.155, '#984e45', '#ffc76e'))
    })
  }
  // Track and spotlight housings, with no light sources.
  for (const x of [1.011, 3.138]) {
    k.at(x, height, 0, yaw, () => {
      k.box(0, -0.028, -5.75, 0.055, 0.056, 11.42, '#aea691')
      for (const d of [0.617, 2.01, 3.96, 6.18, 7.85, 10.59]) {
        k.cyl(0, -0.115, -d, 0.066, 0.066, 0.17, '#645c53', 8, 0, 0, x < 2 ? -0.54 : 0.54)
      }
    })
  }
  k.at(0.369, 0.1, -2.135, yaw + Math.PI / 2, () => pottery(k, 2.34, 5, 2))
  k.at(1.324, 0.1, -2.107, -0.182, () => jewellery(k))
  k.at(2.821, 0.1, -4.408, 0, () => jewellery(k))
  k.at(right, 0, 0, yaw, () => {
    k.at(-0.062, 1.652, -1.05, -Math.PI / 2, () => print(k, 0.989, 1.25, '#38656a', '#deb05d'))
    k.at(-0.062, 1.783, -2.51, -Math.PI / 2, () => print(k, 1.412, 0.89, '#b0884a', '#9c4042'))
    k.at(-0.252, 0.1, -7.159, -Math.PI / 2, () => pottery(k, 2.711, 4, 1))
  })
  k.at(0.89, 0.1, -4.414, 0, () => {
    k.box(0, 0.445, 0, 1.731, 0.89, 0.695, walnut)
    k.box(0, 0.915, 0, 1.784, 0.059, 0.734, oak)
    k.box(-0.579, 1.011, 0, 0.384, 0.135, 0.354, '#302827')
    k.box(-0.579, 1.183, 0.06, 0.337, 0.223, 0.039, '#302827', 0.16)
    for (let i = 0; i < 5; i++)
      k.box(0.321, 0.974 + i * 0.061, 0.066, 0.52, 0.061, 0.376, glaze[i], 0, 0.055 * i)
  })
  k.at(0.065, 0, 0, yaw, () => {
    k.at(0.062, 1.608, -6.654, Math.PI / 2, () => print(k, 1.972, 1.293, '#456176', '#e8af6a'))
    k.at(0.272, 0.1, -7.052, Math.PI / 2, () => pottery(k, 2.814, 1, 3))
  })
  k.at(right / 2 - shift, 0.1, -depth + 0.262, 0, () => pottery(k, 3.467, 5, 3))
}
