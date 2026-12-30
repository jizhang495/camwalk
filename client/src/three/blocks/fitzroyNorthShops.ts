import type { Kit } from '../kit'
import { sides } from '../regional/fitzroyParts'
import { dressForm } from './displayForms'
import { bistro, counter, lining, shelves } from './displayJoinery'

// Keep each room just inside the existing piers. The case backs are
// 44 cm behind the mapped street edge, the door panes 48 cm. The floor
// meets the raised threshold and the ceiling slips under the head trim.
// Public-facing layouts, service partitions and stock are estimates.
export function behindFitzroy(
  k: Kit,
  l: number,
  r: number,
  ground: number,
  head: number,
  furnish: (k: Kit, w: number, h: number) => void
) {
  const floor = ground + 0.075
  k.at((l + r) / 2, floor, -0.424, 0, () => furnish(k, r - l, head - floor - 0.082))
}

const white = '#f9f3e8'
const ink = '#25262c'
const steel = 'metal:#b8bfc4'
const brass = 'metal:#c9a56d'
const oak = '#bc9464'
const red = '#b52830'
const blue = '#244f8e'
const green = '#097458'
const pink = '#d49094'
const glass = 'plateGlass:#c5d6dd'
const colours = [blue, red, '#e8b94b', green, '#5e527a', '#608a9f', '#ae6f52']

export function hanging(k: Kit, h: number, w: number, text: string, tint: string) {
  for (const s of sides) k.box(s * w * 0.38, h - 0.211, 0, 0.012, 0.422, 0.012, steel)
  k.box(0, h - 0.6, 0, w, 0.36, 0.059, tint)
  k.sign(0, h - 0.6, 0.032, w - 0.14, 0.272, text, 'transparent', white, 0, {
    border: false,
    font: 'Arial, sans-serif',
    weight: 600,
    height: 0.87,
  })
}

// No. 5. Keep a clear queue from the right-hand door to the hot case.
// https://www.greggs.com/shops/cambridge/5-fitzroy-street/6886
export function greggs(k: Kit, w: number, h: number) {
  lining(k, w, h, 9, '#e8d7b9', '#bdb5a5')
  for (const d of [1.06, 2.71, 4.36])
    k.at(-2.14, 0, -d, 0.06, () => {
      bistro(k, oak, blue)
      k.box(0, (h + 2.106) / 2, 0, 0.016, h - 2.106, 0.016, ink)
      k.cyl(0, 2.04, 0, 0.083, 0.194, 0.182, blue, 10)
      k.cyl(0, 1.945, 0, 0.182, 0.182, 0.013, 'light:#ffebbb', 10)
    })
  // A drinks fridge with rows of sandwich wedges in the left half.
  // Each shelf top sits 40 mm above the bearer on the open cabinet.
  k.at(w / 2 - 0.27, 0, -3.63, -Math.PI / 2, () => {
    shelves(k, 4.18, ink, [], 5)
    for (let row = 0; row < 5; row++) {
      const y = 0.144 + (row * 1.956) / 5
      for (let j = 0; j < 10; j++) {
        const x = (j + 0.5) * 0.205
        const colour = ['#9dbdc9', '#b93326', '#f3a031', '#698f65'][(row + Math.floor(j / 3)) % 4]
        k.cyl(x, y + 0.12, 0.023, 0.068, 0.068, 0.24, colour, 7)
        k.cyl(x, y + 0.249, 0.023, 0.032, 0.057, 0.049, steel, 7)
        k.box(x, y + 0.137, 0.087, 0.089, 0.067, 0.018, white)
        k.box(-x, y + 0.119, 0.032, 0.176, 0.238, 0.209, '#be985f')
        k.tri([-x - 0.082, y + 0.032, 0.14], [-x + 0.082, y + 0.032, 0.14], [-x, y + 0.217, 0.14], white)
        k.box(-x, y + 0.051, 0.144, 0.178, 0.057, 0.011, colour)
      }
    }
    k.box(0, 1.06, 0.182, 4.1, 1.934, 0.008, glass)
    for (let i = -2; i <= 2; i++) k.box(i * 1.03, 1.067, 0.191, 0.038, 1.944, 0.061, steel)
    k.box(0, 2.12, 0.161, 4.18, 0.074, 0.094, 'light:#fff4d6')
  })
  k.at(1.9, 0, -6.55, 0, () => counter(k, 1.78, blue, steel))
  k.at(-0.93, 0, -6.55, 0, () => {
    k.box(0, 0.396, 0, 3.86, 0.792, 0.754, oak)
    k.box(0, 1.087, 0.376, 3.86, 0.59, 0.011, glass)
    k.box(0, 1.391, 0, 3.86, 0.012, 0.766, glass)
    for (const x of [-1.92, 0, 1.92]) k.box(x, 1.082, 0, 0.027, 0.64, 0.776, steel)
    for (let i = 0; i < 2; i++) {
      const y = 0.823 + i * 0.274
      k.box(0, y - 0.017, 0, 3.85, 0.034, 0.706, ink)
      for (let j = 0; j < 12; j++) {
        const x = (j - 5.5) * 0.304
        if (j < 4 && i) {
          k.cyl(x, y + 0.045, 0.108, 0.097, 0.076, 0.09, '#b97b4a', 8)
          k.cyl(x, y + 0.092, 0.108, 0.094, 0.096, 0.019, j % 2 ? pink : white, 8)
        } else {
          k.box(x, y + 0.045, 0.072, 0.229, 0.09, 0.293, (j + i) % 3 ? '#dfa45b' : '#b77a38')
          for (const s of sides) k.box(x + s * 0.046, y + 0.09, 0.071, 0.02, 0.009, 0.224, '#ab642f', 0, 0.31)
        }
        if (j % 2) k.box(x - 0.146, y + 0.036, 0.294, 0.17, 0.095, 0.016, white, -0.23)
      }
    }
    k.box(0, 1.366, 0.351, 3.85, 0.06, 0.046, 'light:#ffe2ab')
  })
  // Steel oven doors with amber shelves and the menu above the counter.
  for (const x of [-2.18, -0.928, 0.324]) {
    k.box(x, 1.007, -8.53, 1.21, 2.014, 0.74, steel)
    for (const y of [0.581, 1.486]) {
      k.box(x, y, -8.139, 1.076, 0.688, 0.046, ink)
      for (const dy of [-0.154, 0, 0.154]) k.box(x, y + dy, -8.113, 0.972, 0.039, 0.014, '#ab6f36')
      k.box(x, y + 0.267, -8.075, 0.884, 0.034, 0.085, steel)
    }
  }
  k.at(1.91, 0, -8.41, 0, () => {
    k.box(0, 0.455, 0, 1.734, 0.91, 0.817, oak)
    k.box(0, 0.956, 0, 1.766, 0.092, 0.856, ink)
    k.box(0, 1.341, 0, 0.967, 0.678, 0.581, steel)
    k.box(0, 1.248, 0.293, 0.898, 0.394, 0.026, ink)
    for (const s of sides) {
      k.cyl(s * 0.236, 1.141, 0.362, 0.077, 0.059, 0.178, blue, 8)
      k.cyl(s * 0.236, 1.419, 0.351, 0.063, 0.063, 0.116, ink, 8)
      k.cyl(s * 0.236, 1.794, 0, 0.172, 0.132, 0.243, '#5f3928', 8)
      k.cyl(s * 0.236, 1.921, 0, 0.183, 0.183, 0.028, ink, 8)
    }
  })
  k.at(-0.31, 0, -6.68, 0, () => hanging(k, h, 3.87, 'Savouries    •    Bakes    •    Coffee', blue))
}

// No. 7. Red-ended stationery aisles, ring binders, pen trays and copiers.
// https://www.ryman.co.uk/storefinder/ryman-cambridge-fitzroy-street/
export function ryman(k: Kit, w: number, h: number) {
  lining(k, w, h, 12.4, '#ede5da', '#9a928d')
  for (const s of sides) {
    k.at(s * (w / 2 - 0.26), 0, -5.694, (-s * Math.PI) / 2, () => shelves(k, 7.2, white, colours))
    k.at(0, 0, -5.13 + s * 1.71, Math.PI / 2, () => {
      k.box(0, 0.759, 0, 3.328, 1.518, 0.08, red)
      for (const t of sides) k.box(t * 1.642, 0.767, 0, 0.05, 1.534, 0.792, red)
      for (let row = 0; row < 3; row++) {
        const y = 0.138 + row * 0.442
        k.box(0, y, 0, 3.26, 0.038, 0.77, white)
        for (let j = 0; j < 7; j++)
          k.box((j - 3) * 0.455, y + 0.171, 0, 0.437, 0.304, 0.63, colours[(j + row) % 7])
      }
    })
  }
  k.at(1.008, 0, -0.644, 0, () => {
    k.box(0, 0.233, 0, 3.93, 0.466, 0.754, red)
    for (let i = 0; i < 3; i++) {
      const y = 0.488 + i * 0.397
      k.box(0, y - 0.019, -i * 0.158, 3.91, 0.038, 0.446, white)
      for (let j = 0; j < 6; j++) {
        const x = (j - 2.5) * 0.628
        const tint = colours[(i * 3 + j) % colours.length]
        if (i === 0) {
          for (let n = -1; n <= 1; n++)
            k.box(x, y + 0.123 + n * 0.082, 0, 0.403, 0.081, 0.276, n ? white : tint)
        } else if (i === 1) {
          k.box(x, y + 0.078, -0.149, 0.45, 0.156, 0.243, red)
          for (let n = 0; n < 8; n++)
            k.box(x + (n - 3.5) * 0.051, y + 0.226, -0.14, 0.036, 0.168, 0.04, colours[(n + j) % 7], -0.11)
          k.box(x, y + 0.076, -0.021, 0.319, 0.055, 0.017, white)
        } else {
          for (let n = -2; n <= 2; n++) {
            const u = x + n * 0.109
            k.box(u, y + 0.155, -0.302, 0.1, 0.31, 0.256, tint)
            k.box(u, y + 0.205, -0.17, 0.059, 0.121, 0.009, white)
            k.cyl(u, y + 0.068, -0.167, 0.019, 0.019, 0.008, ink, 6, Math.PI / 2)
          }
        }
      }
    }
    for (const s of sides) k.box(s * 1.931, 0.878, -0.241, 0.05, 0.854, 0.58, red)
    // Spiral notebooks displayed at a slant along the right-hand return.
    k.at(1.875, 0, -0.937, -0.528, () => {
      k.box(0, 0.439, 0, 0.405, 0.878, 0.391, red)
      for (let i = 0; i < 3; i++) {
        const y = 0.889 + 0.36 * i
        k.box(0, y, 0, 0.432, 0.024, 0.308, white)
        k.box(0, y + 0.161, 0, 0.278, 0.302, 0.077, colours[2 * i], -0.179)
        k.box(0.021, y + 0.204, 0.036, 0.143, 0.052, 0.017, white, -0.179)
        for (let j = -2; j <= 2; j++)
          k.box(-0.131, y + 0.161 + j * 0.052, 0.015 - j * 0.009, 0.057, 0.014, 0.087, ink)
      }
      for (const t of sides) k.box(t * 0.193, 1.252, -0.064, 0.03, 0.75, 0.204, steel)
    })
  })
  // A wall of paper reams and consumables behind the print service.
  k.at(0, 0, -12.146, 0, () => shelves(k, 5.614, white, ['#d7e2db', blue, '#e8d7b8', red], 5))
  k.at(0.46, 0, -10.24, 0, () => {
    counter(k, 4.647, red, white)
    hanging(k, h, 2.51, 'Print & copy', red)
    for (const x of [-1.54, -0.52]) {
      k.box(x, 1.111, 0, 0.73, 0.342, 0.534, '#cecdca')
      k.box(x, 1.306, -0.027, 0.735, 0.065, 0.468, ink)
      k.box(x, 1.141, 0.267, 0.472, 0.074, 0.031, ink)
      k.box(x, 1.117, 0.325, 0.325, 0.013, 0.172, white)
    }
  })
}

// Paired seats for a manicure or optical fitting.
function desk(k: Kit, salon: boolean) {
  const seat = salon ? pink : green
  k.box(0, 0.739, 0, 0.816, 0.052, 0.705, white)
  for (const s of sides) {
    k.box(0, 0.361, s * 0.281, 0.663, 0.722, 0.091, salon ? brass : oak)
    k.box(s * 0.639, 0.206, 0, 0.278, 0.412, 0.283, steel)
    k.box(s * 0.639, 0.445, 0, 0.394, 0.079, 0.426, seat)
    k.box(s * 0.823, 0.641, 0, 0.063, 0.368, 0.419, seat, 0, 0, -s * 0.107)
  }
  if (salon) {
    k.box(0, 0.826, 0.124, 0.237, 0.122, 0.267, pink)
    k.box(0, 0.864, -0.184, 0.304, 0.198, 0.193, white)
    k.box(0, 0.822, -0.086, 0.225, 0.101, 0.012, 'light:#c8b4fe')
  } else {
    k.box(0, 0.787, 0.084, 0.445, 0.044, 0.238, seat)
    k.box(0, 0.794, -0.181, 0.351, 0.063, 0.195, ink)
    k.box(0, 0.938, -0.251, 0.351, 0.224, 0.028, '#67969e', -0.208)
  }
}

// No. 11. Manicure lamps, a window selection of polish, threading
// chairs at illuminated mirrors and a pendant above the reception desk.
// https://www.treatwell.co.uk/place/angel-beauty-parlour-cambridge/
export function angel(k: Kit, w: number, h: number) {
  lining(k, w, h, 11.9, '#e3c6c2', '#cec1b9')
  k.at(2.399, 0, -1.926, -0.31, () => {
    counter(k, 1.68, white, brass)
    k.box(0, h - 0.292, 0, 0.02, 0.584, 0.02, brass)
    k.cyl(0, h - 0.598, 0, 0.198, 0.233, 0.068, brass, 10)
    k.cyl(0, h - 0.708, 0, 0.211, 0.146, 0.16, 'light:#fff0d2', 10)
  })
  // Greenery behind the desk and a framed board on the nail bar side.
  k.at(w / 2 - 0.066, 0, -1.906, -Math.PI / 2, () => {
    k.box(0, 1.402, 0, 2.463, 2.326, 0.051, '#335036')
    for (let i = -4; i <= 4; i++) {
      for (let j = 0; j < 3; j++) {
        const tint = ['#4f6c48', '#637746', '#3e644e'][(i + 5 + j) % 3]
        k.box(i * 0.251, 0.774 + j * 0.684, 0.038, 0.169, 0.686, 0.053, tint, 0, 0, 0.337 * Math.sin(6 * i + j))
      }
    }
  })
  k.at(-w / 2 + 0.079, 0, -3.071, Math.PI / 2, () => {
    k.box(0, 1.782, 0, 2.735, 0.821, 0.061, brass)
    k.box(0, 1.782, 0.034, 2.684, 0.769, 0.029, '#834754')
    k.sign(0, 1.816, 0.054, 2.478, 0.277, 'Nails   •   Brows   •   Lashes', 'transparent', white, 0, {
      border: false,
    })
  })
  for (const z of [-1.75, -4.48, -7.21]) k.at(-1.644, 0, z, -0.19, () => desk(k, true))
  k.at(-2.288, 0, -0.332, 0, () => {
    k.box(0, 0.354, 0, 1.835, 0.708, 0.5, white)
    for (const s of sides) k.box(s * 0.893, 1.015, 0, 0.037, 0.635, 0.309, brass)
    for (let row = 0; row < 3; row++) {
      const y = 0.723 + row * 0.286
      k.box(0, y - 0.016, 0, 1.78, 0.032, 0.278, brass)
      for (let i = -5; i <= 5; i++) {
        const x = i * 0.149
        const colour = [pink, '#83334c', '#9a5e83', red, '#af7370'][(row + Math.floor((5 + i) / 3)) % 5]
        k.box(x, y + 0.042, 0.076, 0.087, 0.084, 0.084, colour)
        k.box(x, y + 0.117, 0.076, 0.037, 0.07, 0.034, ink)
      }
    }
  })
  for (const z of [-4.38, -7.31, -10.24]) {
    k.at(w / 2 - 0.135, 0, z, -Math.PI / 2, () => {
      k.box(0, 1.416, 0, 1.503, 1.55, 0.102, brass)
      k.box(0, 1.416, 0.056, 1.414, 1.461, 0.019, 'glass:#95acb2')
      for (const s of sides) k.box(s * 0.675, 1.416, 0.077, 0.025, 1.424, 0.024, 'light:#fff1dc')
      k.box(0, 0.776, 0.223, 1.547, 0.06, 0.384, white)
    })
    k.at(2.142, 0, z, 1.17, () => {
      k.box(0, 0.041, 0, 0.52, 0.082, 0.52, steel)
      k.box(0, 0.262, 0, 0.148, 0.36, 0.148, steel)
      k.box(0, 0.514, 0, 0.566, 0.144, 0.536, ink)
      k.box(0, 0.781, -0.293, 0.53, 0.534, 0.132, ink, -0.27)
      k.box(0, 1.09, -0.375, 0.334, 0.151, 0.123, ink)
      for (const s of sides) k.box(s * 0.291, 0.636, 0, 0.056, 0.231, 0.394, brass)
    })
  }
  k.box(-1.124, 1.161, -11.81, 1.259, 2.322, 0.085, '#a76a70')
  k.sign(-1.124, 1.561, -11.76, 1.017, 0.187, 'Treatments', 'transparent', white, 0, { border: false })
}

// No. 13. Thin metal frames on bright shelves, with the green contact
// lens panel left of the doors in the August 2020 street photograph.
// https://www.geograph.org.uk/photo/8159979
export function specsavers(k: Kit, w: number, h: number) {
  lining(k, w, h, 11.48, '#deded6', '#949792')
  for (const s of sides) {
    k.at(s * 1.806, 0, -7.874, s * 0.16, () => desk(k, false))
    const x = s * (w / 2 - 0.192)
    k.box(x, 1.126, -5.499, 0.281, 2.252, 6.43, white)
    k.box(x, 2.149, -5.499, 0.389, 0.148, 6.429, green)
    for (let i = 0; i < 5; i++) {
      const y = 0.714 + i * 0.286
      k.box(x, y, -5.499, 0.497, 0.034, 6.405, oak)
      for (let j = 0; j < 8; j++) {
        const z = -2.671 - j * 0.78
        k.box(x - s * 0.194, y + 0.058, z, 0.065, 0.082, 0.327, (j + i) % 3 ? ink : '#754633')
        k.box(x - s * 0.23, y + 0.058, z, 0.013, 0.058, 0.291, '#a7bcb8')
      }
    }
  }
  k.at(-0.581, 0, -3.22, 0, () => counter(k, 2.049, green, white))
  k.box(-2.589, 1.253, -0.367, 0.871, 2.506, 0.125, green)
  k.sign(-2.589, 1.452, -0.298, 1.837, 0.293, 'Contact Lenses', 'transparent', white, 0, {
    border: false,
    font: 'Arial, sans-serif',
    vertical: true,
    height: 0.86,
    weight: 500,
  })
  for (const x of [-1.249, 2.497]) {
    k.box(x, 0.379, -0.416, 1.261, 0.758, 0.449, white)
    for (const s of sides) k.box(x + s * 0.596, 1.193, -0.416, 0.033, 0.87, 0.22, steel)
    for (let i = 0; i < 4; i++) {
      const y = 0.782 + i * 0.268
      k.box(x, y - 0.017, -0.416, 1.212, 0.034, 0.24, green)
      for (let j = -1; j <= 1; j++) {
        const centre = x + j * 0.341
        const rim = [ink, '#814d39', '#516270'][(i + j + 1) % 3]
        k.box(centre, y + 0.06, -0.343, 0.218, 0.016, 0.024, rim)
        for (const s of sides) {
          k.box(centre + s * 0.056, y + 0.04, -0.341, 0.09, 0.08, 0.024, rim)
          k.box(centre + s * 0.056, y + 0.04, -0.333, 0.072, 0.059, 0.019, '#aec8c9')
        }
      }
    }
  }
  for (const s of sides) k.box(s * 1.824, 1.104, -11.37, 1.202, 2.208, 0.095, '#697775')
  k.at(0, 0, -9.559, 0, () => hanging(k, h, 2.162, 'Eye tests', green))
}

// A two-sided rack with a visible bar and individual hangers.
export function rail(k: Kit, w: number, palette: string[], long: boolean) {
  const top = long ? 1.918 : 1.597
  k.box(0, 0.086, 0, w, 0.172, 0.619, ink)
  for (const s of sides) k.box(s * (w / 2 - 0.034), top / 2, 0, 0.041, top, 0.047, steel)
  k.box(0, top, 0, w, 0.041, 0.043, steel)
  const n = Math.floor(w / 0.204)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * (w - 0.139)
    const colour = palette[Math.floor(i / 2) % palette.length]
    const drop = (long ? 1.042 : 0.705) + 0.067 * (i % 3)
    k.box(x, top - 0.06, 0, 0.015, 0.12, 0.017, brass)
    k.box(x, top - 0.177, 0, 0.116, 0.138, 0.49, colour, 0, -0.129)
    k.box(x, top - 0.219 - drop / 2, 0, 0.127, drop, 0.424, colour, 0, -0.129)
  }
}

// No. 17. One trading room across both granite piers and the central
// entrance, keeping a clear route between football and training.
// https://fmx.co.uk/news/game-on-sports-direct-opens-new-store-in-the-heart-of-cambridge/
export function sportsDirect(k: Kit, w: number, h: number) {
  lining(k, w, h, 15.7, '#949699', '#847d74')
  // Two bands of glass safety marks cross the recessed leaves in the
  // 2023 street photograph. These are on the glass, clear of the pulls.
  for (const s of sides)
    for (let i = 0; i < 9; i++) {
      for (const y of [0.826, 1.412])
        k.cyl(s * (0.24 + i * 0.12), y, -0.045, 0.022, 0.022, 0.005, white, 8, Math.PI / 2)
    }
  const kit = ['#385585', '#e4e2db', '#42464e', red, '#2f7197']
  for (const s of sides) {
    // Side windows each have three panes. Stagger forms and shoe blocks.
    k.at(s * 6.15, 0, -0.776, 0, () => {
      k.box(0, 0.235, 0, 3.894, 0.47, 0.954, '#323945')
      k.box(0, 0.466, 0, 3.91, 0.077, 0.966, s < 0 ? blue : red)
      dressForm(k, s * 1.403, 0.505, s < 0 ? red : ink, 'jacket')
      dressForm(k, 0, 0.505, s > 0 ? pink : blue, 'breton')
      k.box(-s * 1.391, 0.743, 0, 0.881, 0.478, 0.638, white)
      k.box(-s * 1.391, 1.163, 0, 0.585, 0.362, 0.49, blue)
      for (const x of [-0.127, 0.127]) {
        k.ball(-s * 1.391 + x, 1.459, 0.058, 0.115, 0.115, 0.115, white)
        k.cyl(-s * 1.391 + x, 1.459, 0.168, 0.037, 0.037, 0.012, ink, 5, Math.PI / 2)
        for (const t of sides)
          k.box(-s * 1.391 + x + t * 0.061, 1.459, 0.146, 0.019, 0.112, 0.02, blue, 0, t * 0.49, 0.48)
      }
    })
    k.at(s * 5.17, 0, -2.177, 0, () =>
      hanging(k, h, 2.564, s < 0 ? 'Football' : 'Training', s < 0 ? blue : red)
    )
    // Trainers and boots on the window flanks.
    k.at(s * 2.24, 0, -0.638, 0, () => {
      k.box(0, 0.299, 0, 1.525, 0.598, 0.63, ink)
      for (const x of [-0.71, 0.71]) k.box(x, 1.183, 0, 0.039, 1.217, 0.427, steel)
      for (let row = 0; row < 4; row++) {
        const y = 0.624 + row * 0.373
        k.box(0, y - 0.019, 0, 1.459, 0.038, 0.436, white)
        for (const x of [-0.462, 0, 0.462]) {
          const tint = kit[(row + (x > 0 ? 1 : 0)) % kit.length]
          k.box(x, y + 0.019, 0, 0.315, 0.038, 0.136, row === 1 ? ink : white)
          k.box(x + 0.048, y + 0.093, 0, 0.186, 0.117, 0.13, tint)
          k.box(x - 0.073, y + 0.068, 0, 0.141, 0.06, 0.128, tint, 0, 0, 0.173)
          k.box(x - 0.014, y + 0.076, 0.066, 0.079, 0.019, 0.008, row === 1 ? blue : white, 0, 0, 0.473)
        }
      }
    })
    for (const x of [2.573, 5.643])
      for (const d of [4.892, 9.406]) k.at(s * x, 0, -d, (s * Math.PI) / 2, () => rail(k, 3.07, kit, false))
    for (const d of [5.28, 11.01])
      k.at(s * (w / 2 - 0.255), 0, -d, (-s * Math.PI) / 2, () => shelves(k, 5.526, ink, kit))
    k.at(s * 5.448, 0, -15.44, 0, () => shelves(k, 4.934, ink, kit))
  }
  // Footwear wall behind the checkout, visible down the central aisle.
  k.at(0, 0, -15.417, 0, () => {
    k.box(0, 1.446, 0, 5.494, 2.892, 0.136, ink)
    for (let i = 0; i < 4; i++) {
      const y = 1.342 + i * 0.346
      k.box(0, y, 0.144, 5.207, 0.036, 0.294, steel)
      for (let j = -5; j <= 5; j++) {
        const x = j * 0.455
        k.box(x, y + 0.043, 0.164, 0.326, 0.054, 0.163, white)
        k.box(x + 0.046, y + 0.109, 0.164, 0.211, 0.118, 0.161, kit[(i + j + 5) % kit.length], 0, 0, 0.226)
      }
    }
    k.box(0, 2.706, 0.102, 5.207, 0.102, 0.126, red)
  })
  k.at(0, 0, -13.292, 0, () => counter(k, 4.71, blue, white))
}
