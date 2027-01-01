import type { Kit } from '../kit'
import { toiletOutline } from '../regional/places/plans/lammasPool'
import type { BuildingDetail } from './types'

// The steel doors sit behind the rounded blue panels. See the 2022 repaint
// and the oblique view in the 2023 Cam Valley Forum application.
// https://democracy.cambridge.gov.uk/documents/s60236/Environmental%20Report%20-%20Feb%20to%20July%202022.pdf#page=13
// https://camvalleyforum.uk/wp-content/uploads/2023/11/21486-CAMBRIDGE-redacted-final-bathing_water_application.pdf#page=19
const blue = '#93c9e3',
  steel = 'metal:#c7c9c5',
  dark = 'metal:#5d6260',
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
  button(k, x)
}

function notice(k: Kit, x: number) {
  k.box(x, 1.555, 0.019, 0.392, 0.617, 0.043, 'enamel:#ece9da')
  k.box(x, 1.757, 0.043, 0.367, 0.076, 0.013, '#7c5c82')
  for (const y of [1.621, 1.54, 1.458]) k.box(x, y, 0.043, 0.248, 0.021, 0.017, '#8493a1')
}

function button(k: Kit, x: number) {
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

// The 2026 view shows the wheelchair and changing facilities on the
// broad centre board, with the two porthole doors on either side.
// https://panoramax.openstreetmap.fr/#focus=pic&pic=a00b6d45-a299-453a-b149-ef89675372a4
function accessible(k: Kit) {
  for (const side of [-1, 1]) {
    cubicle(k, 1.297 * side, 1.038, -side, 0.043 + side * 0.018)
    singlePanel(k, side * 2.024, -0.111, 0.388)
    panelEnd(k, side * 2.018)
  }
  singlePanel(k, 0, -0.109, 1.543)
  k.box(0, 2.323, 0.105, 4.45, 0.209, 0.224, blue)
  k.sign(0, 2.33, 0.223, 1.43, 0.174, 'toilets', 'transparent', '#f8f9e9', 0, {
    height: 0.938,
    weight: 500,
    raised: true,
  })
  figures(k)
  k.cyl(0, 1.024, 0.212, 0.154, 0.154, 0.039, steel, 14, Math.PI / 2)
  // Wheelchair
  k.cyl(-0.557, 1.75, 0.21, 0.124, 0.124, 0.022, paint, 12, Math.PI / 2)
  k.cyl(-0.557, 1.75, 0.226, 0.099, 0.099, 0.01, blue, 12, Math.PI / 2)
  k.cyl(-0.568, 2.022, 0.217, 0.047, 0.047, 0.026, paint, 9, Math.PI / 2)
  k.box(-0.544, 1.903, 0.238, 0.047, 0.165, 0.016, paint, 0, 0, 0.18)
  k.box(-0.471, 1.822, 0.241, 0.154, 0.037, 0.016, paint)
  k.box(-0.371, 1.758, 0.241, 0.038, 0.166, 0.016, paint, 0, 0, 0.417)
  // Infant on a changing table
  k.cyl(0.421, 1.925, 0.209, 0.054, 0.054, 0.026, paint, 9, Math.PI / 2)
  k.box(0.559, 1.859, 0.208, 0.143, 0.072, 0.023, paint)
  k.box(0.617, 1.93, 0.212, 0.05, 0.134, 0.023, paint, 0, 0, -0.338)
  k.box(0.528, 1.785, 0.21, 0.337, 0.044, 0.026, paint)
  k.box(0.534, 1.715, 0.21, 0.134, 0.117, 0.024, paint)
  notice(k, -2.993)
}

// Small framed pictures around the north-end drinking fountain.
// Original colour studies of the river stand in for the individual pictures.
function fountain(k: Kit, h: number) {
  for (const [i, x] of [-2.178, -1.089, 0, 1.089, 2.178].entries())
    for (const y of [1.544, 0.932]) {
      if (!i && y < 1) continue
      const u = y < 1 ? x - 0.544 : x
      const paper = 'enamel:#eceae1'
      k.box(u, y, 0.035, 0.635, 0.499, 0.065, 'metal:#697675')
      k.box(u, y, 0.069, 0.592, 0.456, 0.012, paper)
      k.box(u, y + 0.047, 0.082, 0.488, 0.274, 0.012, ['#b8d4dd', '#decca4', '#9bc0cd'][i % 3])
      k.box(u, y - 0.112, 0.082, 0.488, 0.131, 0.012, ['#679496', '#87b6c9', '#7196a6'][i % 3])
      k.tri(
        [u - 0.245, y - 0.069, 0.091],
        [u + 0.245, y - 0.069, 0.091],
        [u + (i % 2 ? -0.104 : 0.147), y + 0.051, 0.091],
        i % 2 ? '#7b9058' : '#506e57'
      )
    }
  k.box(0, 0.401, 0.078, 0.418, 0.948, 0.156, steel)
  k.box(0, 0.841, 0.163, 0.481, 0.173, 0.324, steel)
  k.box(0, 0.938, 0.18, 0.39, 0.024, 0.225, 'metal:#667572')
  k.cyl(0.161, 0.976, 0.096, 0.032, 0.041, 0.102, steel, 9)
  k.cyl(0.099, 0.829, 0.337, 0.028, 0.028, 0.024, dark, 8, Math.PI / 2)
  // Two housings above the metal skirt, also clear in the height survey.
  for (const v of [-1.622, -5.283]) {
    k.box(0, h + 0.266, v, 1.667, 0.536, 1.291, 'metal:#4c514f')
    k.box(0, h + 0.565, v, 1.766, 0.063, 1.348, 'metal:#5d6664')
  }
}

const eaves = 2.55
export default {
  id: 'w210068676',
  name: 'Lammas Land public toilets',
  view: [-197.195, 913.185, -178.424, 921.538, 1.58],
  eaves,
  roofRise: 0,
  shell: (site) => ({ ...site, points: toiletOutline }),
  wall: 'paintedStock:#595459',
  roof: 'metal:#74756e',
  facade(k, { w, h, x, z }) {
    // A perforated guard around the projecting flat roof. The steel
    // posts carry a thinner second rail above the panels.
    const panels = w > 6.95 ? 5 : 4
    k.box(0, h - 0.047, 0.059, w + 0.374, 0.232, 0.295, 'stone:#b5b09f')
    k.box(0, h + 0.219, 0.153, w + 0.289, 0.324, 0.046, 'perforated:#888b7f')
    k.box(0, h + 0.398, 0.187, w + 0.378, 0.051, 0.058, dark)
    k.box(0, h + 0.831, 0.351, w + 0.669, 0.032, 0.033, dark)
    for (let i = 0; i <= panels; i++) {
      const u = (i / panels - 0.5) * (w + 0.32)
      k.box(u, h + 0.329, 0.25, 0.054, 1.025, 0.042, dark, 0.212)
      if (i < panels)
        for (const fraction of [0.25, 0.5, 0.75])
          k.box(u + (fraction * (w + 0.32)) / panels, h + 0.614, 0.279, 0.016, 0.454, 0.018, dark, 0.29)
      k.cyl(u, h - 0.094, 0.232, 0.088, 0.088, 0.04, steel, 9, Math.PI / 2)
      k.cyl(u, h - 0.094, 0.26, 0.023, 0.023, 0.034, dark, 6, Math.PI / 2)
    }
    if (w > 6.95 && x > -175) {
      // Four doors in two pairs face the stream, with the pool beyond the north end.
      for (const side of [-1, 1]) {
        cubicle(k, side * 0.88, 0.823, 1, -0.043 - 0.012 * side, side < 0)
        cubicle(k, side * 1.949, 0.823, -side, -0.043 - 0.028 * side)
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
      notice(k, 3.295)
      button(k, -0.142)
      k.cyl(0.166, 0.983, 0.212, 0.137, 0.137, 0.036, steel, 12, Math.PI / 2)
    } else if (w > 6.95) {
      accessible(k)
    } else {
      if (z < 921) fountain(k, h)
      const count = 3
      for (let i = 0; i < count; i++) {
        const u = ((i + 0.5) / count - 0.5) * w
        k.cyl(u, 2.037, 0.026, 0.172, 0.172, 0.053, 'metal:#c4bfab', 12, Math.PI / 2)
        k.cyl(u, 2.037, 0.06, 0.145, 0.145, 0.024, 'glass:#8d9b8d', 12, Math.PI / 2)
        for (const d of [-0.052, 0.052]) k.box(u + d, 2.037, 0.077, 0.016, 0.302, 0.024, steel)
      }
    }
    return true
  },
} satisfies BuildingDetail
