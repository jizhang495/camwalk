import type { Kit } from '../kit'
import { escalators } from './courtFurniture'
import { lionStairs } from './lionFixtures'
import { rise } from './plan'

const steel = 'metal:#cbd2d6'
const graphite = '#424c58'

// The 2024 Lion Yard letting particulars show a 4 × 4.3 m drinks kiosk
// tucked under the landing. Keep its oak frame and light boxes unbranded.
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf
function kiosk(k: Kit, night: boolean, rain: boolean) {
  const oak = '#bd8963'
  const led = night ? '!#ffe8bd' : rain ? '!#fff5e8' : '!#fffbe9'
  const flavours = ['#3d95b3', '#9772b4', '#80ad5b', '#ef9b3b']
  // Timber cheeks, fascia and the white stone counter face the library.
  k.box(0, 0.08, -0.48, 3.98, 0.16, 0.88, steel)
  k.box(0, 0.56, -0.33, 3.98, 0.8, 0.61, '#f6eede')
  k.box(0, 0.968, -0.32, 4, 0.064, 0.64, '#fffaf1')
  // Two overlapping bands in the lower counter wrap.
  for (const [y, colour] of [
    [0.39, '#deaf68'],
    [0.53, '#829d44'],
  ] as const) {
    const p = (i: number, top: number): [number, number, number] => [
      -1.03 + i * 0.141,
      y + Math.cos(i * 0.589) * 0.113 + top,
      -0.025 + y * 0.01,
    ]
    for (let i = 0; i < 16; i++) {
      k.tri(p(i, 0), p(i, 0.171), p(i + 1, 0.171), colour)
      k.tri(p(i, 0), p(i + 1, 0.171), p(i + 1, 0), colour)
    }
  }
  k.box(0, 2.72, -0.55, 4, 0.56, 1.08, oak)
  k.box(-1.92, 1.72, -0.55, 0.16, 1.44, 1.08, oak)
  k.box(1.61, 1.72, -0.55, 0.78, 1.44, 1.08, oak)
  k.box(1.94, 0.5, -0.8, 0.12, 1, 0.6, oak)
  for (let i = 0; i < 11; i++) {
    const x = 1.25 + i * 0.07
    k.box(x, 1.56, -0.012, 0.055, 2.88, 0.012, i % 2 ? '#bd8a60' : '#d39e72')
  }
  k.box(-0.32, 2.43, -0.26, 2.93, 0.025, 0.08, led)
  for (const [i, colour] of flavours.entries()) {
    const x = -1.605 + i * 0.665
    k.box(x, 2.72, 0, 0.645, 0.46, 0.032, led)
    k.box(x - 0.058, 2.86, 0.02, 0.45, 0.06, 0.012, colour)
    for (let j = 0; j < 3; j++)
      k.box(x - 0.09, 2.76 - 0.087 * j, 0.02, 0.39 - j * 0.03, 0.019, 0.012, '#727078')
    k.box(x + 0.19, 2.669, 0.02, 0.112, 0.205, 0.012, colour, 0, 0, -0.14)
  }
  // Citrus roundels on the end panel. A small illuminated return makes
  // the kiosk recognisable even on the approach from Grand Arcade.
  k.box(1.61, 1.83, 0.004, 0.69, 1.54, 0.02, '#789b4b')
  function citrus(x: number, y: number, r: number) {
    k.cyl(x, y, 0.047, r, r, 0.066, '#fff5d7', 14, Math.PI / 2)
    k.cyl(x, y, 0.086, r - 0.04, r - 0.04, 0.016, '#ffad36', 14, Math.PI / 2)
    for (let i = 0; i < 4; i++) k.box(x, y, 0.097, 0.014, r * 1.77, 0.009, '#fff4c9', 0, 0, (i * Math.PI) / 4)
  }
  citrus(1.15, 2.81, 0.264)
  citrus(1.61, 1.74, 0.29)
  k.box(1.477, 3.006, 0.04, 0.39, 0.12, 0.071, '#89aa45', 0, 0, 0.38)
  k.box(2.002, 1.88, -0.55, 0.027, 1.27, 0.84, led)
  k.box(2.023, 1.88, -0.55, 0.016, 1.19, 0.76, '#739551')
  for (let i = 0; i < 3; i++) k.box(2.04, 1.57 + i * 0.3, -0.55, 0.018, 0.23, 0.23, flavours[i], 0.785)

  // The rear equipment stays inside the service opening below the incline.
  k.box(-0.28, 0.62, -2.6, 3.3, 1.24, 0.67, steel)
  k.box(-1.25, 1.77, -2.61, 1.01, 1.06, 0.5, graphite)
  k.box(-1.25, 1.77, -2.35, 0.91, 0.98, 0.04, '#8bbc4d')
  k.box(-1.25, 2.093, -2.32, 0.62, 0.075, 0.025, led)
  for (const [i, colour] of flavours.entries()) {
    k.box(-1.25, 1.901 - i * 0.121, -2.32, 0.44 + (i % 2) * 0.08, 0.028, 0.025, '#dbe6bf')
    const x = 0.035 + i * 0.27
    k.box(x, 1.325, -2.54, 0.23, 0.17, 0.31, graphite)
    k.cyl(x, 1.595, -2.54, 0.099, 0.075, 0.37, colour, 8)
    k.box(x, 1.8, -2.54, 0.22, 0.04, 0.22, graphite)
  }
  k.box(-0.395, 1.15, -0.355, 0.35, 0.31, 0.03, '#233341', -0.18)
  for (let i = 0; i < 4; i++)
    k.box(-0.397, 1.253 - i * 0.064, -0.351 + i * 0.012, 0.233, 0.012, 0.016, '#f0daaa', -0.18)
  k.box(0.52, 1.14, -0.37, 0.06, 0.28, 0.09, steel)
  k.box(0.52, 1.35, -0.35, 0.4, 0.26, 0.049, graphite, -0.23)
  for (const [i, colour] of flavours.entries()) {
    const x = i * 0.18 - 1.42
    k.cyl(x, 1.094, -0.15, 0.058, 0.043, 0.188, colour, 7)
    k.cyl(x, 1.2, -0.15, 0.061, 0.061, 0.024, '#fff4dc', 7)
  }
}

export function lionCourt(k: Kit, night = false, rain = false) {
  const { foot, wall, width, s, lift } = lionStairs
  k.at(0, rise(foot, s), 0, 0, () => {
    k.at((foot + wall) / 2, 0, -s, Math.PI / 2, () => escalators(k, width, wall - foot, lift))
    k.box(wall + 1.5, lift - 0.25, -s, 3, 0.5, width + 0.1, '#e5dfd4')
    // Clad the solid foot of the machinery and screen the prep area
    // on the Church Walk side. The higher end opens onto the counter.
    k.tri([103.78, 0, -100.34], [107.55, 2.35, -100.34], [107.55, 0, -100.34], graphite)
    k.tri([103.78, 0, -97.26], [110.18, 0, -97.26], [110.18, 3.99, -97.26], graphite)
    k.box(110.84, 1.96, -97.3, 1.32, 3.92, 0.08, graphite)
    k.box(107.57, 1.16, -98.8, 0.11, 2.32, 3.04, graphite)
    k.at(wall - 2, 0, -101.5, Math.PI, () => kiosk(k, night, rain))
  })
}
