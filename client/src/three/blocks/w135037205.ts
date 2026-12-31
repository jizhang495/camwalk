import type { Kit } from '../kit'
import { bistro } from '../regional/millCoventShops'
import { cafeRoof, guestGableRoof, guestShop } from '../regional/millGuestGables'
import { arc, band, face, field, hungLight, quad, repeatPanels, type Point } from '../regional/millGuestRelief'
import { bistro as seating, counter as till, lining } from './displayJoinery'
import { menu } from './millCoventRooms'
import type { BuildingDetail } from './types'

// June 2011, p.29. The return lights are *curved*, with four sashes in
// the oriel and two more in the raised brick gable, as at No.34.
// https://www.greatercambridgeplanning.org/media/wpuf0qxn/mill-road-conservation-area-appraisal.pdf#page=33
// April 2026 https://www.google.com/maps/@?api=1&map_action=pano&pano=KSRiDCDXsVSSsxljsgWJNQ&heading=191&pitch=19
// https://www.eddisons.com/property-search/mill-road-cambridge-cambridgeshire-cb1-2ad-3022892
const wall = 'stock:#bdae99',
  frame = '#29292d',
  green = '#90ab51',
  shade = '#657b37',
  orange = '#ca7933',
  cream = '#f5eada'

function oriel(k: Kit) {
  const half = 0.923,
    front = 0.571
  k.box(0, 4.859, front - 0.043, 2 * half, 2.169, 0.092, frame)
  for (const s of [-1, 1]) {
    hungLight(k, s * 0.463, 4.869, front + 0.011, 0.758, 1.947, '#f1eee7', 'glass:#8897a3')
    const strip = (r: number, lower: number, upper: number, paint: string, bottom?: string, top?: string) => {
      band(
        k,
        paint,
        (i) => {
          const [sin, cos] = arc[i],
            x = s * (half + r * sin),
            z = r * cos
          return [
            [x, lower, z],
            [x, upper, z],
          ]
        },
        bottom ? [[s * half, lower, 0], bottom] : undefined,
        top ? [[s * half, upper, 0], top] : undefined
      )
    }
    strip(front, 3.768, 5.953, frame)
    strip(front + 0.012, 3.896, 5.836, '#eeece4')
    strip(front + 0.019, 3.959, 5.771, 'glass:#919fa3')
    strip(front + 0.061, 4.838, 4.897, '#e1e0da')
    strip(front + 0.104, 3.683, 3.799, frame, '#786a55')
    strip(front + 0.121, 5.899, 6.027, frame)
    strip(front + 0.139, 6.018, 6.064, '#5d6063', undefined, frame)
    k.box(s * half, 4.852, 0.603, 0.118, 2.216, 0.143, frame)
    k.box(s * (half + 0.079), 4.866, 0.586, 0.052, 1.94, 0.051, '#ebe9df')
    k.box(s * 1.494, 4.852, 0.061, 0.153, 2.171, 0.127, frame)
    for (const x of [0.472, 1.066]) {
      k.box(s * x, 3.582, 0.316, 0.086, 0.178, 0.612, frame, -0.233)
    }
  }
  k.box(0, 3.741, 0.337, 2 * half, 0.116, 0.676, frame)
  face(k, 0, 3.701, 0.682, 1.845, 0.024, '#535250')
  k.box(0, 5.963, 0.344, 1.854, 0.128, 0.695, frame)
  k.box(0, 6.041, 0.353, 1.856, 0.046, 0.711, '#5d6063')
}

// Counter and pastry trays between the parallax room and the outer pane.
// https://www.millmediterraneancoffeespot.co.uk/
// https://cambridgefoodies.me.uk/2025/02/18/mill-mediterranean-coffee-spot-mill-road/
function counter(k: Kit, width: number) {
  k.box(-0.24, 0.528, -0.179, width - 0.537, 1.012, 0.708, '#a68256')
  repeatPanels(k, -0.236, 0.743, 0.181, 25, 0.147, 0.017, 0.428, '#684b31')
  k.box(-0.24, 1.058, -0.171, width - 0.476, 0.082, 0.779, '#73472c')
  for (const i of [-1, 0, 1]) {
    const x = 0.087 + i * 0.592
    k.box(x, 1.129, 0.127, 0.516, 0.058, 0.158, '#ebddcc')
    const crust = ['#d79b50', '#cc823e', '#b8753b'][i + 1]
    for (const j of [-1, 0, 1]) {
      const u = x + j * 0.147
      const a: Point = [u - 0.067, 1.157, 0.183],
        b: Point = [u + 0.067, 1.157, 0.183]
      const top = 1.222 + (i + j) * 0.009
      const c: Point = [u + 0.043, top, 0.144],
        d: Point = [u - 0.041, top, 0.144]
      const peak: Point = [u + 0.008, top - 0.013, 0.175]
      k.tri(a, b, peak, crust)
      k.tri(a, d, peak, '#e5a350')
      k.tri(b, c, peak, '#c78a4a')
      k.tri(c, d, peak, '#ecc07a')
      const left: Point = [u - 0.063, 1.201, 0.086],
        right: Point = [u + 0.062, 1.201, 0.086]
      quad(k, c, d, left, right, '#e1b462')
      k.tri(a, d, left, crust)
      k.tri(b, c, right, crust)
    }
  }
  // Espresso machine and cups at the end of the bar.
  k.box(-1.398, 1.314, -0.045, 0.747, 0.434, 0.452, 'metal:#aea39a')
  k.box(-1.398, 1.334, 0.183, 0.681, 0.172, 0.051, '#4c3e34')
  for (const x of [-1.632, -1.409, -1.19]) {
    k.box(x, 1.405, 0.204, 0.114, 0.065, 0.048, 'metal:#c9c3b9')
    k.box(x + 0.049, 1.372, 0.219, 0.147, 0.024, 0.037, '#282426')
    face(k, x, 1.349, 0.226, 0.038, 0.034, '#bcaf97')
    for (const i of [-1, 0, 1])
      face(k, x + i * 0.035, 1.47, 0.184, 0.022, 0.024, i === -1 ? '#ae4633' : '#43372e')
  }
  k.box(-1.398, 1.201, 0.192, 0.672, 0.038, 0.071, 'metal:#beb7ad')
  for (const x of [-1.601, -1.473, -1.345, -1.217]) k.cyl(x, 1.579, 0.134, 0.054, 0.044, 0.098, cream, 8)
  k.box(0, 1.321, 0.113, 1.975, 0.031, 0.104, 'metal:#bdaf90')
  for (const s of [-1, 1]) k.box(s * 0.956, 1.212, 0.109, 0.032, 0.234, 0.054, 'metal:#908570')
  // A second tier of syrup cakes and alternating Greek pies inside the case.
  k.box(0, 1.207, 0.223, 1.865, 0.216, 0.008, 'plateGlass:#d2dfd9')
  k.box(0, 1.317, -0.044, 1.892, 0.013, 0.536, 'plateGlass:#c3d6d6')
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.327
    k.cyl(x, 1.351, -0.076, 0.118, 0.091, 0.054, '#f1ddd1', 10)
    k.cyl(x, 1.416, -0.076, 0.099, 0.104, 0.087, i % 2 ? '#945936' : '#ddac65', 10)
    k.cyl(x, 1.468, -0.076, 0.098, 0.099, 0.019, i % 2 ? '#c69562' : '#edd9a3', 10)
    for (const dx of [-0.043, 0.043]) k.ball(x + dx, 1.484, -0.051, 0.02, 0.011, 0.028, '#705039')
  }
  // Three shallow pendant shades inside the window reveal.
  for (const i of [-1, 0, 1]) {
    const x = (i * width) / 3
    face(k, x, 2.458, 0.132, 0.016, 0.687, '#342d29')
    band(
      k,
      '#ac7650',
      (i) => {
        const [sin, cos] = arc[2 * i]
        return [
          [x - cos * 0.125, 1.991, 0.133 + sin * 0.075],
          [x - cos * 0.047, 2.117, 0.133 + sin * 0.032],
        ]
      },
      [[x, 1.966, 0.132], '#ffdc93'],
      [[x, 2.117, 0.132], '#805638']
    )
  }
}

function frontage(k: Kit, w: number) {
  const span = w - 1.04,
    opening = span - 1.586,
    home = 0.52 - w / 2
  const glass = 'plateGlass:#cbdbd4'
  // The dark panel door is separate from the green business entrance.
  k.box(home, 1.424, 0.041, 1.031, 2.886, 0.096, '#201f25')
  k.box(home, 1.104, 0.105, 0.84, 2.218, 0.069, '#1d2730')
  k.box(home, 2.486, 0.111, 0.852, 0.466, 0.048, 'glass:#3e464b')
  for (const s of [-1, 1]) {
    for (const y of [0.554, 1.523])
      field(k, home + s * 0.19, y, 0.141, 0.306, 0.711, 0.044, '#222d39', '#101421')
    k.box(home + s * 0.458, 1.375, 0.116, 0.063, 2.811, 0.178, frame)
  }
  k.sign(home, 1.998, 0.159, 0.298, 0.126, '32A', 'transparent', '#bda879', 0, { height: 0.968 })
  k.box(home, 1.012, 0.169, 0.308, 0.068, 0.04, 'metal:#b7a06f')

  k.at(0.52, 0, 0, 0, () => {
    const door = span / 2 - 0.794
    k.at(0, 0.047, 0, 0, () => {
      lining(k, span - 0.408, 2.761, 6.96, '#dfd7b5', '#aa8971')
      for (const z of [-2.316, -4.273]) {
        k.at(1.633, 0, z, -0.077, () => seating(k, '#b77a47', '#748d52'))
      }
      k.at(-1.757, 0, -3.358, Math.PI / 2, () => till(k, 3.151, '#617545', '#d6b884'))
      k.at(-0.464, 2.005, -6.831, 0, () => menu(k, ['PASTRIES', 'COFFEE', 'TEA'], '#394633', '#795038'))
      // Coffee tins and takeaway cups above a low pine dresser.
      k.box(-0.482, 0.488, -6.477, 3.483, 0.976, 0.684, '#876342')
      k.box(-0.482, 0.998, -6.477, 3.558, 0.044, 0.727, cream)
      for (let i = 0; i < 9; i++) {
        const x = -1.93 + i * 0.35,
          h = 0.243 + (i % 3) * 0.065
        k.cyl(x, 1.02 + h / 2, -6.374, 0.123, 0.113, h, [shade, '#bd763b', '#9a4f29'][i % 3], 8)
        k.cyl(x, 1.04 + h, -6.374, 0.126, 0.126, 0.04, cream, 8)
        face(k, x, 1.169, -6.25, 0.111, 0.067, cream)
      }
    })
    // Stiles, bottom rail and overlight frame leave the private entrance separate.
    for (const s of [-1, 1]) k.box(door + s * 0.526, 1.406, 0.076, 0.09, 2.813, 0.113, shade)
    k.box(door, 0.284, 0.076, 1.006, 0.57, 0.113, shade)
    k.box(door, 2.212, 0.076, 1.018, 0.18, 0.113, shade)
    k.box(door, 1.344, 0.137, 0.971, 1.564, 0.039, glass)
    k.box(door, 2.588, 0.124, 0.979, 0.559, 0.017, glass)
    k.box(door, 0.313, 0.156, 0.981, 0.402, 0.087, green)
    k.box(door + 0.493, 1.18, 0.197, 0.038, 0.456, 0.145, 'metal:#b7a48a')
    k.box(door, 0.019, 0.141, 1.157, 0.064, 0.284, 'stone:#a69d8a')
    const x = -0.566
    k.at(x, 0, -0.411, 0, () => counter(k, opening))
    k.box(x, 1.643, 0.246, opening, 2.337, 0.017, 'plateGlass:#acbbc3')
    k.box(x, 0.213, 0.133, opening, 0.516, 0.257, green)
    for (const s of [-1, 1]) {
      const u = x + s * (opening / 2 - 0.046)
      k.box(u, 1.673, 0.168, 0.105, 2.454, 0.263, green)
      k.box(x + (s * opening) / 6, 1.651, 0.268, 0.046, 2.304, 0.037, green)
      k.box(s * (span / 2 - 0.129), 1.394, 0.135, 0.236, 2.898, 0.305, green)
      repeatPanels(k, s * (span / 2 - 0.129), 1.711, 0.296, 5, 0.038, 0.012, 2.003, shade)
    }
    k.box(x, 0.499, 0.141, opening, 0.079, 0.355, green)
    k.box(x, 2.428, 0.266, opening, 0.053, 0.061, green)
    k.box(x, 1.063, 0.277, opening, 0.063, 0.091, '#b27b4b')
    bistro(k, x)
  })

  // The amber roller and green dentil cornice continue over the flat door.
  const width = w - 0.455
  k.box(0, 3.138, 0.08, w - 0.016, 0.693, 0.197, shade)
  k.box(0, 3.454, 0.146, w, 0.098, 0.344, green)
  k.box(0, 3.26, 0.167, w, 0.086, 0.268, green)
  k.box(0, 3.189, 0.207, width, 0.083, 0.241, cream)
  repeatPanels(k, 0, 3.346, 0.199, 61, width / 61, 0.065, 0.103, green)
  k.box(0, 3.033, 0.542, width, 0.046, 0.666, '#e8a149', 0.356)
  k.box(0, 2.812, 0.848, width - 0.012, 0.224, 0.041, orange)
  face(k, 0, 2.726, 0.875, width - 0.012, 0.018, cream)
  k.sign(0.399 - width / 2, 2.817, 0.881, 0.621, 0.194, 'mill', 'transparent', cream, 0, { height: 1.063 })
  k.sign(width / 2 - 1.523, 2.817, 0.881, 2.901, 0.147, 'MEDITERRANEAN COFFEE SPOT', 'transparent', cream, 0, {
    height: 0.972,
    tracking: 0.037,
    font: 'Arial,sans-serif',
  })
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.155)
    k.box(x, 3.193, 0.189, 0.306, 0.892, 0.377, green)
    k.box(x, 3.184, 0.39, 0.197, 0.73, 0.061, shade)
    k.tri([x - 0.151, 3.635, 0.379], [x + 0.151, 3.635, 0.379], [x, 3.802, 0.379], green)
    // On the right the awning heel is completely inside the green casing.
    if (s < 0) k.box(x, 2.723, 0.143, 0.151, 0.17, 0.275, shade)
    k.rod(x, 2.696, 0.213, s * (width / 2 - 0.03), 2.917, 0.849, 0.018, 'metal:#777966', 6)
  }
}

const model: BuildingDetail = {
  id: 'w135037205',
  name: 'Mill Mediterranean Coffee Spot',
  aliases: ['32 Mill Road', '32A Mill Road'],
  shopOpenings: [{ from: [1147.1, 320.4], to: [1141.2, 316.6], head: 2.8, span: [0.177, 0.968] }],
  view: [1150.54, 307.58, 1144.15, 318.5, 3.98],
  ...guestShop({ front: [1147.1, 320.4], wall }, (k, w) => {
    for (const s of [-1, 1]) {
      const width = w / 2 - 1.251
      const x = s * (w / 2 - width / 2),
        y = cafeRoof.eaves - 0.19
      k.box(x, y, 0.08, width - 0.016, 0.229, 0.135, 'brick:#bb7357')
      repeatPanels(k, x, y + 0.002, 0.156, 12, width / 12, 0.12, 0.097, '#804937')
    }
    guestGableRoof(k, 0, wall)
    oriel(k)
    frontage(k, w)
  }),
}
export default model
