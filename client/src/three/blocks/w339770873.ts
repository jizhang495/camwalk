import type { Kit } from '../kit'
import { sheet, walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Gravel Hill Farm F254. The photographs look along the court in opposite
// directions, then back to the farmhouse from behind the north gable.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=108
// https://democracy.cambridge.gov.uk/documents/s17413/Gravel%20Hill%20Report.pdf
const brick = 'stock:#e8d3a6'
const tar = 'matte:#272831'
const boarding = 'matte:#393c45'
const steel = 'metal:#474950'
const eaves = 3.3
const rise = 1.7
const depth = 6.5
const pitch = Math.atan2(rise, depth / 2)

// Glazing and lapped boards are set back from the old black timber posts.
function studio(k: Kit, x: number, w: number, i: number) {
  const door = i === 3
  const sill = door ? 0.04 : 0.97
  const top = 2.83
  k.box(x, 1.3, -0.21, w, 3.4, 0.14, tar)
  if (i === 0) {
    // Boarded pair at the end nearest the farmhouse.
    k.box(x, 0.1, -0.014, w, 0.21, 0.29, 'stone:#a7a197')
    for (const side of [-1, 1]) {
      k.box(x + (side * w) / 4, 1.48, -0.092, w / 2 - 0.04, 2.55, 0.12, boarding)
      k.box(x + side * 0.047, 1.48, -0.005, 0.072, 2.54, 0.055, tar)
      for (const y of [0.47, 2.46]) k.box(x + side * (w / 2 - 0.34), y, -0.001, 0.49, 0.06, 0.026, steel)
    }
    k.box(x + 0.06, 1.31, 0.041, 0.28, 0.055, 0.053, 'metal:#aaa7a0')
    return
  }
  if (!door) {
    k.box(x, -0.085, -0.07, w, 0.61, 0.2, 'brick:#b86044')
    for (let j = 0; j < 5; j++)
      k.box(x, 0.29 + j * 0.139, -0.026, w, 0.148, 0.076, j % 2 ? boarding : 'matte:#31353d', -0.19)
    k.box(x, 0.945, -0.015, w, 0.067, 0.213, steel)
  } else k.box(x, -0.132, -0.02, w, 0.344, 0.32, 'stone:#bbb4a7')
  const span = (w - 0.2) / 4
  const low = sill + (door ? 0.23 : 0.06)
  for (let j = 0; j < 4; j++) {
    const pane = door ? 'glass:#8a9da2' : (i + j) % 3 ? 'glass:#485b66' : 'glass:#71808b'
    k.box(x + (j - 1.5) * span, (top + low) / 2, -0.112, span - 0.04, top - low, 0.04, pane)
  }
  for (let j = -2; j <= 2; j++)
    k.box(x + j * span, (top + sill) / 2, -0.065, door && !j ? 0.155 : 0.088, top - sill, 0.142, tar)
  if (door) {
    k.box(x, sill + 0.12, -0.06, w, 0.24, 0.14, boarding)
    k.box(x + 0.033, 1.14, 0.024, 0.049, 0.23, 0.042, 'metal:#aaa9a1')
    k.box(x + 0.097, 1.16, 0.068, 0.15, 0.026, 0.055, 'metal:#c0bfb6')
  }
}

function shelter(k: Kit, w: number, bay: number) {
  // Only this end remains open. Keep the trusses, soffits and back wall
  // visible behind an approximation of the bird netting on the solid line.
  k.box(0, 1.46, -depth / 2, 0.15, 3.18, depth - 0.24, tar)
  sheet(
    k,
    [
      [0, 3.03, 0],
      [0, 3.03, -depth],
      [0, 3.2, -depth],
      [0, eaves + rise - 0.07, -depth / 2],
      [0, 3.2, 0],
    ],
    boarding
  )
  // Stop inside the slightly skewed rear masonry.
  const slab = depth - 0.12
  k.box(w / 2, -0.22, -slab / 2, w, 0.55, slab, 'stone:#aaa89e')
  for (let j = 0; j <= 12; j++)
    k.box(w / 2, 0.12 + j * 0.23, 0, w - 0.18, j === 4 ? 0.036 : 0.011, 0.012, steel)
  for (let j = 1; j < 70; j++) k.box((j * w) / 70, 1.48, -0.011, 0.011, 2.83, 0.01, 'matte:#444445')
  for (let i = 0; i < 5; i++) {
    const x = i * bay
    k.box(x, 3.07, -depth / 2, 0.14, 0.17, depth - 0.21, tar)
    k.box(x, 3.95, -depth / 2, 0.108, 1.71, 0.115, boarding)
    for (const s of [-1, 1]) {
      k.box(x, 3.957, -depth / 2 + s * 1.57, 0.12, 0.15, 3.59, boarding, s * pitch)
      k.box(x, 3.63, -depth / 2 + s * 0.79, 0.085, 0.1, 1.89, tar, s * 0.56)
      k.box(x + bay / 2, 3.69, -depth / 2 + s * 2.05, 1.66, 0.063, 0.11, 'matte:#d6d1bc')
    }
    // Surface conduits descending the yellow brick wall.
    for (const s of [-1, 1]) {
      k.box(x + bay / 2 + s * 0.18, 2.18, -6.215, 0.029, 1.93, 0.04, steel)
      k.box(x + bay / 2 + s * 0.18, 1.17, -6.18, 0.18, 0.25, 0.12, 'enamel:#526176')
    }
  }
  for (const s of [-1, 1]) k.box(w / 2, 3.785, -depth / 2 + s * 2.05, w, 0.13, 0.107, boarding, s * pitch)
}

function court(k: Kit, width: number) {
  const bay = (width - 0.3) / 10
  for (let i = 0; i < 5; i++) studio(k, (i - 4.5) * bay, bay, i)
  shelter(k, 5 * bay, bay)
  for (let i = -5; i <= 5; i++) {
    const x = i * bay
    k.box(x, 1.38, 0.018, 0.21, 3.44, 0.235, i % 2 ? tar : 'matte:#303139')
    if (i % 2 === 0) {
      k.cyl(x, 3.023, 0.229, 0.17, 0.17, 0.086, tar, 12, Math.PI / 2)
      k.cyl(x, 3.023, 0.275, 0.143, 0.143, 0.022, '#e0ddc5', 12, Math.PI / 2)
      k.box(x, 3.03, 0.298, 0.3, 0.019, 0.024, tar)
      k.box(x, 2.955, 0.299, 0.017, 0.15, 0.022, tar)
    }
  }
  // Two metal pitches centred on the surveyed ridge. The slight splay
  // in the rear wall (5 cm) stays beneath the overhang.
  const run = depth / 2 + 0.2
  const fall = run * Math.tan(pitch)
  const slope = Math.hypot(run, fall)
  for (const s of [-1, 1]) {
    const z = -depth / 2 + (s * run) / 2
    const y = eaves + rise - fall / 2 - 0.055
    k.box(0, y, z, width + 0.44, 0.11, slope, 'metal:#858992', s * pitch)
    for (let j = -14; j <= 14; j++) k.box(j * 1.13, y + 0.073, z, 0.031, 0.036, slope, steel, s * pitch)
    k.box(0, 3.04, -depth / 2 + s * (run - 0.05), width + 0.34, 0.31, 0.117, tar)
    k.box(0, 3.193, -depth / 2 + s * (run + 0.045), width + 0.39, 0.103, 0.135, steel)
  }
  k.box(0, 2.946, 0, width - 0.09, 0.263, 0.29, boarding)
  k.box(0, 2.99, 0.215, width + 0.23, 0.024, 0.028, boarding)
  k.rod(-width / 2 - 0.22, 5, -depth / 2, width / 2 + 0.22, 5, -depth / 2, 0.086, steel, 8)
}

export default {
  id: 'w339770873',
  name: 'Gravel Hill Farm Cattle Shed',
  tenantUnverified: true,
  view: [-1658.992, -1340.099, -1679.951, -1353.282, 2.2],
  eaves,
  roofRise: rise,
  mass(k, site) {
    walls(k, site, eaves, ({ w, h }, base, i) => {
      if (i === 0) return court(k, w)
      k.box(0, (h + base) / 2, -0.12, w, h - base, 0.24, brick)
      if (i === 2) {
        k.box(-5.85, 1.53, 0.01, 3.21, 1.94, 0.024, 'stock:#efe4c9')
        for (const s of [-1, 1]) k.cyl(s * (w / 2 - 0.22), 1.384, 0.094, 0.06, 0.06, 3.48, steel, 8)
      } else {
        sheet(
          k,
          [
            [-w / 2, h, 0],
            [w / 2, h, 0],
            [0, h + rise, 0],
          ],
          brick
        )
        k.box(0, h - 0.046, 0.012, w, 0.085, 0.043, 'stock:#97866f')
        for (const s of [-1, 1]) k.box(s * 1.71, 3.945, 0.096, 3.87, 0.182, 0.097, tar, 0, 0, -s * pitch)
      }
    })
    return true
  },
} satisfies BuildingDetail
