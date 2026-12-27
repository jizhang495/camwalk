import type { Kit } from '../kit'
import type { LibraryFit } from './libraryFit'
import { collectionPlan } from './libraryRooms'

export { libraryCollection } from './libraryRooms'

const { screen, readers, index, maps, river } = collectionPlan

type Point = [number, number, number]
const steel = 'metal:#a6acb0'
const maple = '#e6c995'
const oak = '#aa7247'
const teal = '#197d88'
const paper = '#fff6db'
const ink = '#232632'
const sides = [-1, 1]

function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string) {
  const p: Point = [x - w / 2, y - h / 2, z]
  const q: Point = [x + w / 2, y + h / 2, z]
  k.tri(p, [q[0], p[1], z], q, colour)
  k.tri(p, q, [p[0], q[1], z], colour)
}

// Aluminium screens with a glazed fanlight and a band of blue below it.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
function entrance(k: Kit) {
  const w = screen.width - 0.06
  k.box(0, 0.82, 0, w, 1.54, 0.045, '#55a9bd')
  k.box(0, 1.66, 0, w, 0.43, 0.062, teal)
  k.box(0, 2.04, 0, w, 0.33, 0.012, 'plateGlass:#c5dbe1')
  k.box(0, 2.218, 0, w, 0.04, 0.068, steel)
  k.box(0, 0.073, 0, w, 0.133, 0.068, steel)
  for (const s of sides) {
    k.box((s * w) / 2, 1.12, 0, 0.052, 2.24, 0.07, steel)
    k.box((s * w) / 2, 0.017, 0, 0.06, 0.034, 0.268, steel)
  }
  k.sign(0, 1.66, 0.038, w - 0.116, 0.274, screen.label, 'transparent', '#ffffff', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    border: false,
    height: 0.79,
  })
}

// Both machines stand behind the open books on the shared maple desk.
function microfilm(k: Kit, digital: boolean) {
  const casing = digital ? ink : '#cbc9be'
  k.box(0, 0.047, 0, 0.52, 0.094, 0.442, casing)
  k.box(0, 0.105, 0.158, 0.419, 0.026, 0.302, ink)
  k.box(0, 0.223, -0.075, 0.219, 0.301, 0.23, casing)
  for (const s of sides) {
    const x = s * 0.163
    k.cyl(x, 0.14, 0.227, 0.078, 0.078, 0.044, steel, 8)
    k.cyl(x, 0.163, 0.227, 0.057, 0.057, 0.009, ink, 8)
    k.cyl(x, 0.172, 0.227, 0.02, 0.02, 0.012, steel, 8)
  }
  k.box(0, 0.144, 0.164, 0.284, 0.032, 0.011, '#594536')
  k.box(0, 0.143, 0.225, 0.124, 0.05, 0.092, '#53575b')
  if (!digital) {
    k.box(0, 0.438, -0.084, 0.51, 0.487, 0.238, casing)
    k.box(0, 0.704, 0.085, 0.55, 0.026, 0.158, casing)
    for (const s of sides) k.box(s * 0.267, 0.484, 0.085, 0.016, 0.445, 0.158, casing)
  }
  const w = digital ? 0.56 : 0.535,
    h = digital ? 0.342 : 0.455,
    y = 0.487
  k.box(0, y, 0.05, w, h, 0.052, casing)
  panel(k, 0, y, 0.078, w - 0.035, h - 0.035, ink)
  const height = h - 0.066
  const width = digital ? 0.391 : 0.417
  panel(k, 0, y, 0.082, width, height, digital ? '!#ebeadb' : '!#f9e9bc')
  // Two columns per page and a masthead, without copying an article.
  for (const s of sides) {
    const x = s * width * 0.25
    panel(k, x, y + height * 0.383, 0.086, width * 0.37, 0.021, ink)
    for (let j = 0; j < 7; j++)
      for (const t of sides) {
        const length = j % 3 === 0 ? 0.14 : 0.18
        panel(
          k,
          x + t * width * 0.109,
          y + height * (0.238 - j * 0.101),
          0.086,
          width * length,
          0.009,
          '#626057'
        )
      }
  }
  panel(k, w / 2 - 0.039, y - h / 2 + 0.009, 0.08, 0.019, 0.006, '!#78ea85')
}

// Label holders and pulls are flat faces on the fronts of the drawers.
// The broad plan drawers use two pulls instead of the single card index tab.
function chest(k: Kit, width: number, rows: number, columns: number, cards: boolean) {
  const h = cards ? 1.16 : 0.83
  const pitch = (h - 0.128) / rows
  const w = (width - 0.094) / columns
  k.box(0, h / 2, -0.013, width - 0.03, h, 0.688, oak)
  k.box(0, h - 0.016, 0, width - 0.008, 0.032, 0.741, maple)
  k.box(0, 0.048, -0.003, width - 0.119, 0.094, 0.697, ink)
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++) {
      const x = (i + 0.5 - columns / 2) * w,
        y = 0.09 + (j + 0.5) * pitch
      panel(k, x, y, 0.334, w - 0.012, pitch - 0.012, (i + j) % 2 ? '#d1a36e' : '#dab37a')
      panel(k, x, y + 0.013, 0.337, 0.099, 0.054, '#89633c')
      panel(k, x, y + 0.013, 0.34, 0.084, 0.037, paper)
      if (cards) panel(k, x, y - 0.035, 0.343, 0.072, 0.013, ink)
      else for (const s of sides) k.box(x + s * w * 0.312, y, 0.35, 0.112, 0.018, 0.032, steel)
    }
}

function mapCase(k: Kit) {
  chest(k, maps.width, 5, 2, false)
  k.box(0, 1.5, -0.215, 3.1, 1.349, 0.058, oak)
  panel(k, 0, 1.5, -0.182, 3.042, 1.292, paper)
  // Water meadows, college courts, then denser streets to the east.
  // Skew the street corners together so the paper between them reads as roads.
  const streets = [-1.44, -1.12, -0.71, -0.33, 0.03, 0.26, 0.51, 0.88, 1.16, 1.44]
  const lanes = [0.936, 1.105, 1.345, 1.49, 1.726, 1.891, 2.065]
  for (let i = 0; i < streets.length - 1; i++) {
    for (let j = 0; j < lanes.length - 1; j++) {
      const green = i < 2 || i < j - 1 || (i === 7 && j === 1)
      function block(u: number, v: number, depth: number, colour: string) {
        const corner = (a: number, b: number): Point => {
          const x = streets[i + a] + 0.068 * Math.sin((i + a) * 0.8 + (j + b) * 0.7)
          const y = lanes[j + b] + 0.044 * Math.sin(i + a - (j + b) * 0.7)
          return [x + (a ? -u : u), y + (b ? -v : v), depth]
        }
        const sw = corner(0, 0),
          se = corner(1, 0),
          ne = corner(1, 1),
          nw = corner(0, 1)
        k.tri(sw, se, ne, colour)
        k.tri(sw, ne, nw, colour)
      }
      block(0.011, 0.01, -0.177, green ? '#b6bd89' : '#bd9463')
      if (!green) {
        block(0.021, 0.018, -0.174, (i + j) % 2 ? '#9e7051' : '#975c43')
        block(0.057, 0.043, -0.171, i < 4 ? '#c5c896' : '#e1cba2')
      }
    }
  }
  // A winding blue river, three bridges and a compass rose.
  const bend = [-0.96, -0.89, -0.97, -0.87, -0.64, -0.59, -0.61, -0.43, -0.11, 0.19, 0.63]
  for (let i = 1; i < bend.length; i++) {
    const p = (j: number, dx: number): Point => [bend[j] + dx, 0.87 + j * 0.126, -0.166]
    k.tri(p(i - 1, -0.042), p(i - 1, 0.042), p(i, 0.042), teal)
    k.tri(p(i - 1, -0.042), p(i, 0.042), p(i, -0.042), teal)
    if (i === 2 || i === 5 || i === 8) panel(k, bend[i], 0.87 + i * 0.126, -0.159, 0.21, 0.027, ink)
  }
  panel(k, 1.214, 1.875, -0.158, 0.342, 0.378, paper)
  for (const s of sides) {
    k.tri(
      [1.214, 1.875 + s * 0.156, -0.151],
      [1.182, 1.875, -0.151],
      [1.246, 1.875, -0.151],
      s > 0 ? ink : teal
    )
    k.tri(
      [1.214 + s * 0.129, 1.875, -0.148],
      [1.214, 1.852, -0.148],
      [1.214, 1.898, -0.148],
      s > 0 ? teal : ink
    )
  }
  for (const s of sides) {
    k.box(s * 0.998, 0.844, 0.115, 0.641, 0.028, 0.347, '#55433c')
    k.box(s * 0.998, 0.863, 0.115, 0.612, 0.012, 0.341, paper)
    k.cyl(s * 0.7, 0.885, 0.115, 0.027, 0.027, 0.345, '#ead69c', 8, Math.PI / 2)
  }
}

// An original print of the Backs and a moored punt opposite the stairs.
function exhibition(k: Kit) {
  const blue = '#183e58'
  for (const s of sides) {
    k.box(s * 1.256, 0.526, 0, 0.057, 1.052, 0.067, steel)
    k.box(s * 1.256, 0.036, 0, 0.116, 0.072, 0.677, steel)
  }
  k.box(0, 1.231, 0, 3.564, 1.662, 0.087, blue)
  panel(k, 0, 1.231, 0.046, 3.438, 1.544, paper)
  panel(k, 0, 1.231, 0.049, 3.314, 1.414, '#b5d0cf')
  panel(k, 0, 0.724, 0.053, 3.314, 0.4, teal)
  panel(k, 0, 0.937, 0.057, 3.314, 0.062, blue)
  for (let i = 0; i < 14; i++) {
    const x = (i - 6.5) * 0.235,
      h = 0.189 + 0.027 * ((i * 7) % 5)
    panel(k, x, 0.945 + h / 2, 0.061, 0.232, h, blue)
    k.tri([x - 0.116, 0.945 + h, 0.061], [x + 0.116, 0.945 + h, 0.061], [x, 1.059 + h, 0.061], blue)
    for (const s of sides) panel(k, x + s * 0.047, 1.066, 0.064, 0.022, 0.066, paper)
  }
  panel(k, -0.464, 1.318, 0.07, 1.018, 0.684, blue)
  for (const s of sides) {
    const x = -0.464 + s * 0.475
    panel(k, x, 1.402, 0.074, 0.106, 0.842, blue)
    k.tri([x - 0.049, 1.823, 0.074], [x + 0.049, 1.823, 0.074], [x, 1.931, 0.074], blue)
  }
  for (let i = -3; i <= 3; i++) {
    const x = -0.464 + i * 0.118
    panel(k, x, 1.324, 0.081, 0.057, 0.338, '#ebb465')
    k.tri([x - 0.029, 1.493, 0.081], [x + 0.029, 1.493, 0.081], [x, 1.554, 0.081], paper)
    panel(k, x, 1.324, 0.084, 0.009, 0.338, blue)
  }
  for (let i = 0; i < 8; i++)
    panel(k, -0.5 + 0.046 * (i % 3), 0.87 - i * 0.039, 0.089, 1.071 - i * 0.087, 0.015, '#81bfb7')
  panel(k, 0.916, 0.716, 0.094, 0.8, 0.078, blue)
  k.tri([0.516, 0.677, 0.094], [0.516, 0.755, 0.094], [0.36, 0.755, 0.094], blue)
  panel(k, 0.838, 0.76, 0.097, 0.96, 0.016, '#ebb465')
  for (const s of sides) panel(k, 0.76 + s * 0.156, 0.794, 0.101, 0.053, 0.061, blue)
  panel(k, 1.339, 0.808, 0.101, 0.034, 0.31, blue)
  panel(k, 0.897, 0.633, 0.101, 0.72, 0.013, '#81bfb7')
}

export function collectionRoom(k: Kit) {
  function place(f: LibraryFit, paint: () => void) {
    k.at(f.x, 0, -f.s, f.yaw, paint)
  }
  place(screen, () => entrance(k))
  place(readers, () => {
    for (const s of sides) k.at(0.625 * s + 0.104, 0.755, -0.489, 0, () => microfilm(k, s > 0))
  })
  place(index, () => chest(k, index.width, 6, 9, true))
  place(maps, () => mapCase(k))
  place(river, () => exhibition(k))
}
