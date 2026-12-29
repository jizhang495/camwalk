import type { Kit } from '../kit'
import { panel, stroke } from './botolphMasonry'

const oak = '#925533'
const walnut = '#573325'
const paper = '#f6e8c6'
const ink = '#212e3d'
const cloth = [
  '#703827',
  '#b36d49',
  '#cab377',
  '#355f58',
  '#e3d4b7',
  '#863b48',
  ink,
  '#bd873b',
  '#627e92',
  '#382922',
]

// The October 2020 shop photographs show close-packed timber cases,
// a blue carpet and low double-sided islands under opal globes.
function shelves(k: Kit, width: number, bays: number, seed: number, rows = 7) {
  const pitch = width / bays
  const top = 0.12 + rows * 0.31
  k.box(0, top / 2, -0.134, width, top, 0.035, '#40251a')
  for (let j = 0; j <= bays; j++) k.box(j * pitch - width / 2, top / 2, 0, 0.04, top, 0.31, oak)
  k.box(0, 0.05, 0, width, 0.1, 0.298, walnut)
  for (let j = 0; j <= rows; j++) {
    const y = 0.12 + j * 0.31
    k.box(0, y - 0.015, 0, width, 0.03, 0.323, oak)
    if (j === rows) break
    // Each tightly packed run shares a page block. Give the bindings
    // different heights, occasional gilt bands and pairs of matching volumes.
    for (let bay = 0; bay < bays; bay++) {
      const count = Math.floor(pitch / 0.064)
      const centre = (bay + 0.5) * pitch - width / 2
      const step = (pitch - 0.06) / count
      k.box(centre, y + 0.096, 0.008, pitch - 0.06, 0.192, 0.228, '#6e5037')
      for (let i = 0; i < count; i++) {
        const n = seed + j * 17 + bay * 7 + i * 3
        const x = centre + (i - (count - 1) / 2) * step
        const h = 0.227 + 0.034 * Math.sin(n * 3.73)
        panel(
          k,
          x,
          y + h / 2,
          0.126,
          step - 0.002,
          h,
          cloth[(n + (n % 7 === 0 ? 3 : 0)) % cloth.length],
          0.79,
          1
        )
        if (n % 3 === 0 || i % 4 === 3) panel(k, x, y + h - 0.048, 0.13, step * 0.87, 0.011, '#dfbe77')
      }
    }
  }
  if (rows === 7) k.box(0, top + 0.044, 0, width + 0.044, 0.088, 0.352, paper)
}

// Stiff jackets and small tickets in the left sash, with similar stock
// facing into the room at the opposite window.
function covers(k: Kit, y: number, count: number, seed: number) {
  for (let i = 0; i < count; i++) {
    const n = i + seed
    const x = (i - (count - 1) / 2) * 0.201
    const h = 0.19 + (n % 5) * 0.024
    k.at(x, y, -0.038 * (n % 3), 0.152 * Math.sin(5 * n), () => {
      if (n % 7 === 0) {
        for (let j = 0; j < 4; j++)
          k.box(0, 0.019 + j * 0.038, 0, 0.181, 0.037, 0.134, cloth[(n + j) % cloth.length], 0, j * 0.047)
        return
      }
      k.box(0, h / 2, 0, 0.142 + 0.016 * (n % 4), h, 0.046, cloth[(3 * n) % cloth.length])
      const title = n % 3 === 0 ? ink : paper
      panel(k, 0, h - 0.038, 0.025, 0.137, 0.016, title)
      panel(k, 0, h - 0.057, 0.025, 0.084, 0.006, title)
      const image = cloth[(n + 4) % cloth.length]
      if (n % 3 === 0) {
        panel(k, 0, 0.076, 0.025, 0.116, 0.089, image)
        k.tri([-0.053, 0.035, 0.027], [0.053, 0.035, 0.027], [0.026, 0.112, 0.027], title)
      } else if (n % 3 === 1) {
        k.cyl(0, 0.079, 0.026, 0.044, 0.044, 0.006, image, 10, Math.PI / 2)
      } else panel(k, 0, 0.052, 0.025, 0.098, 0.009, title)
      if (n % 3 === 2) k.box(0.046, h, 0.03, 0.069, 0.039, 0.006, paper)
    })
  }
}

function windows(k: Kit) {
  for (const z of [-0.265, 0.064])
    for (const x of [-2.776, -1.158]) k.box(x, 1.071, z, 0.027, 1.082, 0.027, walnut)
  for (let i = 0; i < 4; i++) {
    const y = 0.558 + i * 0.302
    k.box(-1.967, y, -0.1, 1.684, 0.029, 0.394, '#254237')
    k.at(-1.967, 0, 0.007, 0, () => covers(k, y + 0.015, 8, i * 7))
  }
  // A sill shelf over a convector, and a suspended architectural print.
  k.box(2.253, 0.536, -0.22, 1.216, 0.462, 0.152, '#c2bca8')
  k.box(2.253, 0.717, -0.303, 1.159, 0.05, 0.018, '#64584b')
  k.box(2.481, 0.79, -0.173, 1.83, 0.045, 0.592, oak)
  // A second rank faces into the room above the bindings on the sill.
  k.box(2.481, 0.929, -0.012, 1.685, 0.235, 0.149, walnut)
  k.at(2.466, 0, -0.019, Math.PI, () => covers(k, 1.047, 8, 9))
  for (let i = 0; i < 28; i++) {
    const x = 1.701 + i * 0.058
    const h = 0.192 + 0.024 * (i % 5)
    k.box(x, 0.813 + h / 2, -0.276, 0.056, h, 0.179, cloth[(i * 7) % cloth.length])
    if (i % 3 !== 0) k.box(x, 0.769 + h, -0.367, 0.051, 0.012, 0.004, '#dfbe77')
  }
  for (const x of [1.701, 3.273]) k.rod(x, 2.289, -0.081, x, 1.853, -0.081, 0.005, walnut, 5)
  k.box(2.49, 1.852, -0.081, 1.581, 0.014, 0.016, walnut)
  k.box(1.933, 1.723, -0.081, 0.409, 0.359, 0.013, '#dbc39b', 0, 0, 0.135)
  k.box(3.088, 1.735, -0.081, 0.384, 0.365, 0.013, paper, 0, 0, -0.184)
  k.box(2.514, 1.711, -0.081, 0.662, 0.285, 0.012, paper)
  k.at(2.514, 1.711, -0.09, Math.PI, () => {
    panel(k, 0, 0, 0, 0.595, 0.224, '#dbbd89')
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.049
      const h = i % 4 === 0 ? 0.155 : 0.087
      panel(k, x, h / 2 - 0.071, 0.002, 0.047, h, '#92704f')
      stroke(k, x, -0.049, x, h - 0.089, 0.004, 0.012, walnut)
    }
  })
}

export function davidRoom(k: Kit) {
  // The right side of the Market Hostel court comes within 6.22 m of
  // the facade. Set the antiquarian alcove farther back on the left only.
  k.box(0, 0.15, -2.98, 6.86, 0.3, 6.04, '#364f65')
  k.box(0, 2.865, -2.98, 6.86, 0.13, 6.04, paper)
  k.box(-1.815, 0.15, -7.28, 3.23, 0.3, 2.56, '#364f65')
  k.box(-1.815, 2.865, -7.28, 3.23, 0.13, 2.56, paper)
  const wall = 'plaster:#efdfbc'
  k.box(-3.43, 1.55, -4.28, 0.1, 2.51, 8.56, wall)
  k.box(3.43, 1.55, -3, 0.1, 2.51, 6, wall)
  k.box(-0.2, 1.55, -7.28, 0.1, 2.51, 2.56, wall)
  k.box(-1.815, 1.55, -8.56, 3.23, 2.51, 0.11, wall)
  k.box(1.238, 1.55, -5.95, 4.39, 2.51, 0.105, wall)
  k.box(-3.013, 1.55, -5.95, 0.866, 2.51, 0.105, wall)
  k.box(-1.766, 2.62, -5.95, 1.665, 0.36, 0.105, wall)
  k.sign(-1.766, 2.61, -5.886, 1.259, 0.168, 'ANTIQUARIAN', ink, paper)
  windows(k)
  k.at(1.205, 0.3, -0.377, Math.PI, () => shelves(k, 0.714, 1, 8))
  k.at(-1.813, 0.3, -8.313, 0, () => shelves(k, 3.046, 3, 3))
  k.at(1.271, 0.3, -5.714, 0, () => shelves(k, 3.871, 4, 1))
  k.at(-3.204, 0.3, -3.018, Math.PI / 2, () => shelves(k, 5.521, 5, 11))
  // Set the return case back behind the wider paired sash.
  k.at(3.204, 0.3, -3.086, -Math.PI / 2, () => shelves(k, 4.365, 5, 6))
  for (const [x, text] of [
    [0.301, 'HISTORY'],
    [2.234, 'MILITARY'],
  ] as const)
    k.sign(x, 2.635, -5.529, 0.612, 0.082, text, ink, paper)

  // A waist-high island perpendicular to the display, with small piles
  // on top and a clear aisle leading from the door past the counter.
  for (const side of [-1, 1])
    k.at(-1.326 + side * 0.157, 0.3, -2.652, (side * Math.PI) / 2, () => shelves(k, 1.896, 2, 4, 3))
  k.box(-1.326, 1.382, -2.652, 0.708, 0.064, 1.991, oak)
  k.box(1.962, 0.764, -3.718, 1.834, 0.928, 0.689, walnut)
  k.box(1.962, 1.26, -3.718, 1.928, 0.064, 0.765, oak)
  k.box(2.478, 1.336, -3.71, 0.358, 0.089, 0.29, ink)
  k.box(2.478, 1.473, -3.75, 0.308, 0.203, 0.032, ink, 0.19)
  // Cloth bindings facing the window on the near end of the central case.
  for (let i = 0; i < 10; i++) {
    const x = -1.59 + i * 0.058,
      h = 0.19 + 0.026 * (i % 5)
    k.box(x, 1.414 + h / 2, -1.763, 0.056, h, 0.185, cloth[(i * 3) % cloth.length])
    panel(k, x, 1.371 + h, -1.668, 0.05, 0.012, '#e5c182')
  }
  for (let i = 0; i < 7; i++) {
    const onDesk = i >= 5
    const x = onDesk ? 1.38 + (i - 5) * 0.354 : -1.332 + 0.114 * Math.sin(i * 5)
    const z = onDesk ? -3.669 : -1.971 - i * 0.342
    for (let j = 0; j < 3 + (i % 4); j++)
      k.box(
        x,
        (onDesk ? 1.312 : 1.434) + 0.04 * j,
        z,
        0.227,
        0.04,
        0.274,
        cloth[(i + j) % cloth.length],
        0,
        0.126 * Math.sin(i + j)
      )
  }
  for (const x of [-1.852, 1.641]) {
    for (const z of [-1.551, -4.228]) {
      k.cyl(x, 2.672, z, 0.009, 0.009, 0.259, walnut, 5)
      k.ball(x, 2.459, z, 0.136, 0.138, 0.136, '!#fff5d9')
    }
  }
}
