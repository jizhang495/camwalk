import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// The steel doors sit behind the rounded blue panels. See the 2022 repaint
// and the oblique view in the 2023 Cam Valley Forum application.
// https://democracy.cambridge.gov.uk/documents/s60236/Environmental%20Report%20-%20Feb%20to%20July%202022.pdf#page=13
// https://camvalleyforum.uk/wp-content/uploads/2023/11/21486-CAMBRIDGE-redacted-final-bathing_water_application.pdf#page=19
const blue = '#83c4da',
  steel = 'metal:#b5b8b3',
  dark = 'metal:#4c5150',
  paint = '#296866'

function cubicle(k: Kit, x: number, width: number, latch: number, threshold: number, port = true) {
  const h = 2.23 - threshold,
    y = threshold + h / 2
  k.box(x, y, 0.018, width + 0.08, h, 0.044, '#2c393a')
  k.box(x, y, 0.052, width, h - 0.072, 0.046, steel)
  if (port) {
    k.cyl(x, 1.772, 0.081, 0.151, 0.151, 0.041, 'metal:#d9d8d2', 12, Math.PI / 2)
    k.cyl(x, 1.772, 0.104, 0.118, 0.118, 0.014, 'glass:#405252', 12, Math.PI / 2)
  }
  const handle = x + (width / 2 - 0.118) * latch
  for (const v of [1.013, 1.253]) k.rod(handle, v, 0.074, handle, v, 0.15, 0.022, steel)
  k.rod(handle, 0.991, 0.15, handle, 1.275, 0.15, 0.024, steel)
  k.box(x, 0.182, 0.084, width - 0.036, 0.138, 0.021, 'metal:#949a97')
  k.box(x, threshold + 0.006, 0.08, width + 0.07, 0.062, 0.268, 'stone:#c7c1b6')
}

function singlePanel(k: Kit, x: number, foot: number, w: number) {
  const top = 2.235
  k.box(x, (foot + top) / 2, 0.096, w, top - foot, 0.194, blue)
}

function panelEnd(k: Kit, x: number) {
  // The round ends are painted on the brick beside the reveals.
  const edge = x + Math.sign(x) * 0.146
  const start = x > 0 ? -Math.PI / 2 : Math.PI / 2
  const point = (n: number): [number, number, number] => [
    edge + 0.46 * Math.cos(start + (n * Math.PI) / 12),
    1.15 + 0.785 * Math.sin(start + (n * Math.PI) / 12),
    0.009,
  ]
  for (let i = 0; i < 12; i++) k.tri([edge, 1.15, 0.009], point(i), point(i + 1), blue)
  k.box(x, 1.027, 0.208, 0.17, 0.246, 0.047, 'enamel:#725b89')
  k.cyl(x, 1.156, 0.21, 0.085, 0.085, 0.048, 'enamel:#725b89', 10, Math.PI / 2)
  k.box(x, 1.038, 0.239, 0.114, 0.054, 0.02, 'metal:#c6c6c7')
}

function figures(k: Kit) {
  for (const s of [-1, 1]) {
    k.cyl(0.146 * s, 1.981, 0.208, 0.046, 0.046, 0.026, paint, 9, Math.PI / 2)
    k.box(0.146 * s, 1.815, 0.21, 0.129, 0.209, 0.034, paint)
    for (const t of [-1, 1]) k.box(0.146 * s + 0.033 * t, 1.659, 0.212, 0.042, 0.159, 0.031, paint)
  }
  k.tri([0.044, 1.68, 0.232], [0.249, 1.68, 0.232], [0.146, 1.896, 0.232], paint)
}

const eaves = 2.55
export default {
  id: 'w210068676',
  name: 'Lammas Land public toilets',
  view: [-177.324, 909.203, -175.79, 918.659, 1.62],
  eaves,
  roofRise: 0,
  wall: 'paintedStock:#494242',
  roof: 'metal:#74756e',
  facade(k, { w, h, x, z }) {
    // A perforated guard around the projecting flat roof. The steel
    // posts carry a thinner second rail above the panels.
    const panels = w > 6 ? 5 : 3
    k.box(0, h - 0.047, 0.059, w + 0.374, 0.232, 0.295, 'stone:#b5b09f')
    k.box(0, h + 0.219, 0.153, w + 0.289, 0.324, 0.046, 'perforated:#888b7f')
    k.box(0, h + 0.398, 0.187, w + 0.378, 0.051, 0.058, dark)
    k.box(0, h + 0.57, 0.22, w + 0.43, 0.027, 0.033, dark)
    for (let i = 0; i <= panels; i++) {
      const u = (i / panels - 0.5) * (w + 0.32)
      k.box(u, h + 0.181, 0.205, 0.071, 0.784, 0.046, dark, 0.099)
      k.cyl(u, h - 0.094, 0.232, 0.088, 0.088, 0.04, steel, 9, Math.PI / 2)
      k.cyl(u, h - 0.094, 0.26, 0.023, 0.023, 0.034, dark, 6, Math.PI / 2)
    }
    if (w > 6 && z < 921) {
      // Four doors in two pairs face the pool path.
      for (const side of [-1, 1]) {
        const foot = -0.008 + 0.029 * side
        cubicle(k, side * 0.88, 0.823, 1, foot, side < 0)
        cubicle(k, side * 1.949, 0.823, -side, foot)
        singlePanel(k, side * 1.414, -0.118, 0.158)
        singlePanel(k, side * 2.606, -0.113, 0.374)
        panelEnd(k, side * 2.646)
      }
      singlePanel(k, 0, -0.116, 0.834)
      figures(k)
      k.box(0, 2.326, 0.104, 5.585, 0.207, 0.211, blue)
      k.sign(0, 2.33, 0.218, 1.289, 0.177, 'toilets', 'transparent', '#f9f8ec', 0, {
        height: 0.93,
        weight: 600,
        raised: true,
      })
      k.cyl(0.166, 0.983, 0.212, 0.137, 0.137, 0.036, steel, 12, Math.PI / 2)
    } else if (w < 6 && x < -175) {
      for (const s of [-1, 1]) {
        cubicle(k, 0.846 * s, 1.036, -s, 0.074)
        singlePanel(k, s * 1.607, -0.111, 0.364)
        panelEnd(k, s * 1.602)
      }
      singlePanel(k, 0, -0.109, 0.563)
      k.box(0, 2.323, 0.105, 3.579, 0.209, 0.224, blue)
    } else {
      const count = w > 6 ? 4 : 3
      for (let i = 0; i < count; i++) {
        const u = ((i + 0.5) / count - 0.5) * w
        k.cyl(u, 2.037, 0.026, 0.19, 0.19, 0.053, 'metal:#c4bfab', 12, Math.PI / 2)
        k.cyl(u, 2.037, 0.06, 0.158, 0.158, 0.024, 'glass:#8d9b8d', 12, Math.PI / 2)
        for (const d of [-0.052, 0.052]) k.box(u + d, 2.037, 0.077, 0.016, 0.302, 0.024, steel)
      }
    }
    return true
  },
} satisfies BuildingDetail
