import { panel } from '../blocks/botolphMasonry'
import { bistro, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'

// Estimated public rooms fitted to the surviving shop joinery. Positions
// are local to the frontage, floor at zero and negative Z inside.
const oak = '#804931'
const walnut = '#543222'
const brass = 'metal:#c69b53'
const cream = '#f0e0b8'
const green = '#354e42'
const red = '#773533'

function pendant(k: Kit, x: number, z: number, ceiling: number, shade: string) {
  k.cyl(x, (ceiling + 2.16) / 2, z, 0.012, 0.012, ceiling - 2.16, '#38291d', 5)
  k.cyl(x, 2.12, z, 0.059, 0.218, 0.176, shade, 10)
  k.cyl(x, 2.024, z, 0.181, 0.083, 0.057, 'light:#ffda95', 10)
}

function aleBottle(k: Kit, x: number, y: number, z: number, h: number, tint: string, label: string) {
  k.cyl(x, y + h / 2, z, 0.049, 0.06, h, tint, 5)
  k.cyl(x, y + h + 0.046, z, 0.019, 0.029, 0.092, tint, 5)
  panel(k, x, y + h * 0.47, z + 0.056, 0.074, 0.08, label)
}

// A row of bottles and a row of hand pulls with enamel pump clips. Keep
// the bottle silhouettes distinct against the lighter inset backboard.
function bar(k: Kit, width: number, front: string, count: number) {
  k.box(0, 0.476, -1.236, width, 0.952, 0.315, walnut)
  k.box(0, 1.584, -1.37, width, 1.3, 0.064, walnut)
  k.box(0, 1.561, -1.329, width - 0.163, 1.188, 0.028, '#bfa482')
  k.box(0, 2.269, -1.23, width + 0.12, 0.132, 0.385, walnut)
  k.box(0, 2.186, -1.119, width - 0.15, 0.035, 0.08, 'light:#ffdc9b')
  const bottles = ['#445b48', '#93602d', '#794736', '#395b53', '#492722', '#c88b44']
  const n = Math.round(width / 0.25)
  for (let row = 0; row < 2; row++) {
    const y = 1.128 + row * 0.484
    k.box(0, y - 0.025, -1.183, width, 0.05, 0.285, walnut)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5 - n / 2) * (width - 0.179)) / n
      const tint = bottles[(i + row * 3) % bottles.length]
      const h = 0.179 + ((i * 3 + row) % 4) * 0.026
      aleBottle(k, x, y, -1.178, h, tint, i % 4 ? cream : '#cb7457')
    }
  }
  k.box(0, 0.5, 0, width - 0.1, 1, 0.68, front)
  k.box(0, 1.022, 0, width, 0.076, 0.76, oak)
  k.box(0, 0.839, 0.355, width - 0.1, 0.04, 0.046, brass)
  const panels = Math.round(width / 0.75)
  for (let i = 0; i <= panels; i++)
    k.box((i / panels - 0.5) * (width - 0.18), 0.447, 0.354, 0.068, 0.75, 0.063, walnut)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * 0.314
    k.box(x, 1.104, 0.02, 0.265, 0.088, 0.319, walnut)
    k.cyl(x, 1.235, 0.036, 0.032, 0.046, 0.18, brass, 7)
    k.cyl(x, 1.42, 0.036, 0.036, 0.025, 0.19, i % 2 ? cream : '#291f1e', 6)
    k.cyl(x, 1.286, 0.085, 0.084, 0.084, 0.036, brass, 10, Math.PI / 2)
    k.cyl(x, 1.286, 0.107, 0.068, 0.068, 0.016, [red, green, '#dfb45d', '#284561'][i % 4], 10, Math.PI / 2)
  }
}

function pint(k: Kit, x: number, z: number) {
  k.cyl(x, 0.826, z, 0.046, 0.034, 0.152, '#ca852c', 7)
  k.cyl(x, 0.908, z, 0.046, 0.046, 0.012, cream, 7)
}

function snug(k: Kit, seat: string) {
  k.box(0, 0.221, -0.33, 2.14, 0.442, 0.62, walnut)
  k.box(0, 0.485, -0.33, 2.14, 0.111, 0.62, seat)
  for (let i = 0; i < 4; i++) k.box((i - 1.5) * 0.536, 0.817, -0.62, 0.53, 0.685, 0.138, seat, -0.09)
  k.box(0, 1.168, -0.654, 2.16, 0.072, 0.162, walnut)
  k.box(0, 0.72, 0.38, 1.35, 0.06, 0.68, oak)
  for (const s of [-1, 1]) k.box(s * 0.455, 0.345, 0.38, 0.081, 0.69, 0.467, walnut)
  pint(k, 0.255, 0.341)
  pint(k, -0.197, 0.488)
}

export { bar as pubBar, snug as pubSnug }

// CAMRA describes two bar rooms. Leave an opening in the screen opposite
// the lantern. https://camra.org.uk/pubs/clarendon-arms-cambridge-131455
export function clarendonBar(k: Kit, w: number) {
  k.at(w / 2, 0, -0.028, 0, () => lining(k, w - 0.266, 2.85, 5.84, '#d8c8a8', '#9d876c'))
  k.at(1.84, 0, -1.18, Math.PI, () => snug(k, red))
  k.at(2.83, 0, -4.405, 0, () => bar(k, 4.41, walnut, 5))
  k.at(7.57, 0, -4.405, 0, () => bar(k, 3.02, green, 3))
  k.at(w - 1.62, 0, -4.882, 0, () => snug(k, green))
  // A timber dado and a gilt mirror over the far bench.
  k.box(w - 0.197, 0.57, -2.91, 0.057, 1.14, 5.68, walnut)
  k.box(w - 0.225, 1.16, -2.91, 0.092, 0.072, 5.68, oak)
  k.box(w - 1.62, 1.856, -5.785, 1.48, 0.905, 0.081, walnut)
  panel(k, w - 1.62, 1.856, -5.74, 1.37, 0.8, brass)
  panel(k, w - 1.62, 1.856, -5.734, 1.32, 0.75, 'glass:#a1a29b')
  for (const x of [7.4, w - 1.56]) {
    k.at(x, 0, -1.19, 0, () => bistro(k, walnut, green))
    pint(k, x - 0.123, -1.27)
  }
  for (const [d, depth] of [
    [0.763, 1.48],
    [4.64, 2.35],
  ]) {
    k.box(5.7, 1.425, -d, 0.15, 2.85, depth, walnut)
    // CAMRA records wooden slats in the 2026 refit. Their run along the screen is estimated.
    const count = Math.round(depth / 0.105)
    for (let i = 0; i < count; i++) {
      const z = (depth * (i + 0.5)) / count - depth / 2 - d
      k.box(5.7, 1.7, z, 0.184, 2.06, 0.073, i % 3 ? '#896044' : '#75513c')
    }
  }
  k.box(5.7, 2.57, -2.49, 0.15, 0.56, 2, walnut)
  for (const x of [1.86, 4.22, 7.42, 10.85]) pendant(k, x, -1.695, 2.85, green)
}

// Near the alley, a dark iron firebox under the mantel. Tables extend
// into the adjoining cottage and its small snug. https://www.freepresscambridge.com/
export function pressBar(k: Kit) {
  k.at(2.99, 0, -5.46, 0, () => bar(k, 4.74, walnut, 6))
  k.box(2.99, 1.34, -6.925, 5.07, 2.68, 0.1, '#bca37b')
  k.at(4.9, 0, -1.01, 0, () => snug(k, red))
  k.at(2.26, 0, -1.62, -0.21, () => bistro(k, oak, red))
  k.at(0.081, 0, -3.84, Math.PI / 2, () => {
    k.box(0, 1.335, 0.235, 1.44, 2.67, 0.47, 'brick:#9a674e')
    k.box(0, 0.473, 0.486, 0.92, 0.946, 0.08, '#231f20')
    k.box(0, 1.111, 0.464, 1.62, 0.116, 0.32, walnut)
    k.box(0, 1.797, 0.486, 0.87, 0.75, 0.062, brass)
    k.box(0, 1.797, 0.525, 0.779, 0.652, 0.032, 'glass:#9d9f92')
    for (const s of [-1, 1]) k.box(s * 0.142, 0.126, 0.562, 0.426, 0.127, 0.114, '#643723', 0, 0, 0.24 * s)
  })
  for (const z of [-2.54, -4.83]) k.at(8.38, 0, z, Math.PI / 2, () => bistro(k, oak, red))
  k.at(7.08, 0, -7.21, 0, () => snug(k, red))
  k.box(5.72, 1.338, -5.96, 0.12, 2.676, 4.65, '#b19a72')
  // Mounted broadsheets on both sides of the partition. Keep the left
  // face beyond the fireplace clear for the two lights on the alley.
  for (const side of [-1, 1]) {
    k.at(5.72 + side * 0.06, 0, -5.26, (side * Math.PI) / 2, () => {
      k.box(0, 0.55, 0.023, 3.24, 1.1, 0.052, walnut)
      k.box(0, 1.13, 0.036, 3.24, 0.067, 0.077, oak)
      for (const x of [-0.935, 0, 0.935]) {
        k.box(x, 1.76, 0.031, 0.799, 0.971, 0.059, walnut)
        panel(k, x, 1.76, 0.063, 0.716, 0.895, cream)
        panel(k, x, 2.088, 0.066, 0.597, 0.085, '#48382d')
        for (const u of [-0.207, 0, 0.207]) {
          if (u === 0) panel(k, x, 1.851, 0.066, 0.184, 0.261, '#9c8f78')
          for (let j = u === 0 ? 5 : 0; j < 9; j++)
            panel(k, x + u, 1.956 - j * 0.068, 0.066, j % 4 ? 0.165 : 0.116, 0.023, '#847664')
        }
      }
    })
  }
  for (const x of [1.94, 4.08, 7.97]) {
    k.box(x, 2.565, -4.58, 0.14, 0.21, 7.24, walnut)
    pendant(k, x, -2.77, 2.46, red)
  }
}

// The quieter bar by the corner entrance opens onto the long Thai
// dining room on Melbourne Place. https://www.cricketerslukthai.co.uk/
export function cricketBar(k: Kit) {
  k.at(1.73, 0, -2.76, 0, () => bar(k, 2.61, green, 3))
  k.at(4.1, 0, -1.12, 0, () => bistro(k, oak, green))
  k.box(1.59, 1.35, -4.257, 3.18, 2.7, 0.147, '#d3bda2')
  k.box(0.391, 1.35, -8.98, 0.62, 2.7, 9.17, '#a5483e')
  function gildedPanel(x: number, z: number) {
    k.box(x, 1.648, z, 0.08, 1.32, 1.44, walnut)
    k.box(x + 0.05, 1.648, z, 0.035, 1.2, 1.32, '#692f31')
    for (let j = -2; j <= 2; j++) {
      const h = 0.93 - Math.abs(j) * 0.2
      k.cyl(x + 0.09, 1.176 + h / 2, z + j * 0.225, 0.01, 0.118, h, brass, 5)
    }
  }
  k.box(0.076, 0.534, -2.095, 0.14, 1.068, 4.14, green)
  k.box(0.096, 1.082, -2.095, 0.184, 0.069, 4.14, walnut)
  gildedPanel(0.132, -1.812)
  for (const z of [-5.18, -7.61, -10.33, -12.27]) {
    gildedPanel(0.726, z)
    for (const x of [1.708, 4.89])
      k.at(x, 0, z, 0, () => {
        bistro(k, walnut, red)
        for (const s of [-1, 1]) k.cyl(0.194 * s, 0.777, -0.073, 0.106, 0.067, 0.054, cream, 8)
        k.cyl(-0.051, 0.86, 0.027, 0.045, 0.068, 0.22, '#386558', 6)
      })
    pendant(k, 4.89, z, 2.7, '#c58a49')
  }
  pendant(k, 3.45, -1.51, 2.7, green)
}

// The corner and the low wing share a long room and its collection of
// Belgian beer badges. https://www.elmtreecambridge.co.uk/
export function elmBar(k: Kit) {
  k.at(8.36, 0, -3.486, -Math.PI / 2, () => bar(k, 3.547, '#583c28', 5))
  k.at(2.31, 0, -3.34, Math.PI / 2, () => bistro(k, oak, green))
  for (const x of [4.16, 6.66, 10.95]) {
    k.at(x, 0, -4.85, 0, () => bistro(k, oak, green))
    pint(k, x - 0.12, -4.928)
  }
  for (const x of [13.72, 16.218]) k.at(x, 0, -1.336, Math.PI, () => snug(k, green))
  k.at(15.18, 0, -4.42, 0, () => bistro(k, walnut, red))
  k.box(11.42, 1.493, -2.644, 0.14, 2.986, 2.93, walnut)
  k.box(9.84, 1.51, -3.483, 0.13, 3.02, 3.649, green)
  k.box(3.22, 1.51, -1.445, 0.09, 3.02, 1.062, walnut)
  k.box(17.667, 1.51, -3.72, 0.186, 3.02, 4.56, walnut)
  // The badges opposite the arches sit above the etched lower panes.
  for (const [x, yOffset, z, yaw] of [
    [3.28, 0, -1.445, Math.PI / 2],
    [11.52, 0, -2.77, Math.PI / 2],
    [2.506, 0.41, -6.017, 0],
  ]) {
    k.at(x, yOffset, z, yaw, () => {
      k.box(0, 1.654, 0, 1.054, 1.06, 0.091, walnut)
      for (let i = 0; i < 9; i++) {
        const u = ((i % 3) - 1) * 0.319
        const y = 1.34 + Math.floor(i / 3) * 0.311
        k.cyl(u, y, 0.056, 0.129, 0.129, 0.033, [red, '#35556b', brass, green][i % 4], 10, Math.PI / 2)
        k.box(u, y, 0.076, 0.17, 0.051, 0.015, cream, 0, 0, 0.31)
      }
    })
  }
  // A second bank of bottled ales along the solid stretch of the
  // college wall between the door and the first sash.
  k.box(4.146, 1.634, -5.932, 1.94, 0.081, 0.276, walnut)
  k.box(4.146, 2.332, -5.932, 1.94, 0.12, 0.276, walnut)
  k.box(4.146, 2.268, -5.843, 1.8, 0.021, 0.054, 'light:#ffdc9b')
  for (let i = 0; i < 10; i++) {
    const x = 3.339 + 0.18 * i
    const tint = ['#654126', '#533322', '#395b53'][i % 3]
    const h = 0.244 + (i % 3) * 0.041
    aleBottle(k, x, 1.674, -5.915, h, tint, [cream, red, brass][i % 3])
  }
  for (const x of [1.59, 4.18, 7.75, 10.29, 13.72, 16.2]) pendant(k, x, -3.573, 3.02, green)
}

// Former stables. A long bar opposite the porch, high transverse beams,
// groups of booths and an upright piano towards the Dover Street end.
// https://www.visitcambridge.org/place/the-tram-depot/
export function tramBar(k: Kit, height: number) {
  k.box(16.7, 1.32, -7.416, 10.18, 2.64, 0.14, walnut)
  for (const x of [13.34, 16.7, 20.05]) k.at(x, 0, x === 16.7 ? -5.738 : -5.934, 0, () => bar(k, 3.28, red, 4))
  for (const x of [2, 7.7, 10.3, 21.58, 27.09, 30.58, 33.64]) k.at(x, 0, -1.156, Math.PI, () => snug(k, red))
  for (const x of [3.08, 6.491, 9.41, 24.9, 28.18, 31.43, 34.19])
    k.at(x, 0, -4.368, 0, () => bistro(k, oak, red))
  for (const x of [6.21, 9.33, 24.77, 27.85, 31.31]) k.at(x, 0, -7.771, 0, () => snug(k, green))
  for (const x of [2.05, 5.156, 8.263, 11.37, 14.49, 17.59, 20.7, 23.8, 26.93, 30.02, 33.14]) {
    k.box(x, height - 0.125, -4.408, 0.195, 0.25, 8.796, walnut)
    pendant(k, x, -3.206, height - 0.25, '#914936')
  }
  // The high lamp is visible through the light over the Dover Street door.
  k.at(2.05, 1, -5.015, 0, () => pendant(k, 0, 0, height - 1.25, '#405048'))
  k.at(1.711, 0, -7.573, 0, () => {
    k.box(0, 0.607, 0, 1.532, 1.214, 0.459, walnut)
    k.box(0, 0.664, 0.298, 1.55, 0.177, 0.293, walnut)
    k.box(0, 0.762, 0.333, 1.364, 0.03, 0.182, cream)
    for (let j = -16; j <= 16; j++)
      if (j % 7 !== 2 && j % 7 !== -2) k.box(j * 0.0397, 0.789, 0.293, 0.022, 0.026, 0.116, '#252325')
    k.box(0, 0.271, 0.942, 0.651, 0.542, 0.367, red)
  })
}
