import type { Kit } from '../kit'
import { counter } from './displayJoinery'
import { clothesRail, paradeRoom, plate } from './paradeDisplays'
import type { BuildingDetail } from './types'
import { paradeDormer } from './paradeRoofs'
import { dressForm } from './displayForms'

// https://historicengland.org.uk/listing/the-list/list-entry/1348510
// https://www.yell.com/biz/troon-cambridge-1383926/
// Sandy B, 26 October 2010. Small central nameplate, recessed door
// and paired displays. The choice of garments is a seasonal estimate.
// https://commons.wikimedia.org/wiki/File:Troon_-_Cambridge_-_geograph.org.uk_-_2145864.jpg
const cream = '#f6efdc'
const plaster = '#f9f6e9'
const ink = '#2d2b2b'
const brass = 'metal:#cda573'
const tile = 'slate:#78625a'
const sides = [-1, 1]

// No. 16, between the three-window café at 17 and the brick house at 15.
// https://capturingcambridge.org/centre/kings-parade/16-kingss-parade/
// Hugh Venables' oblique view, January 2023, shows the narrow glazed returns.
// https://www.geograph.org.uk/photo/7393546
function orielLight(k: Kit, y: number, w: number, h: number, rows: number, front: boolean) {
  k.box(0, y, 0.028, w, h, 0.075, '#51493e')
  k.box(0, y, 0.066, w - 0.096, h - 0.117, 0.044, 'glass:#514f4e')
  for (const s of sides) {
    k.box(s * (w / 2 - 0.046), y, 0.105, 0.092, h, 0.114, cream)
    k.box(0, y + s * (h / 2 - 0.037), 0.101, w, 0.074, 0.128, cream)
  }
  const columns = front ? 3 : 2
  for (let i = 1; i < columns; i++)
    k.box((i / columns - 0.5) * (w - 0.153), y, 0.112, 0.031, h - 0.133, 0.053, cream)
  for (let j = 1; j < rows; j++) {
    const meetingRail = j === Math.ceil(rows / 2)
    k.box(0, y + (j / rows - 0.5) * (h - 0.131), 0.121, w - 0.144, meetingRail ? 0.073 : 0.034, 0.061, cream)
  }
}

function upper(k: Kit, w: number, h: number) {
  const base = 3.67
  const top = h - 0.205
  const half = 1.371
  const depth = 0.741
  const height = top - base
  const mid = (top + base) / 2
  const timber = '#231f20'
  const lowerRail = base + height * 0.425
  const upperRail = base + height * 0.643
  // The four narrow infill panels below the upper pair continue around
  // each cheek. The neighbouring rails run behind the projecting sill.
  k.box(0, mid, depth / 2 - 0.015, 2 * half, height, depth + 0.03, plaster)
  k.box(0, 3.544, 0.139, w, 0.133, 0.309, timber)
  k.box(0, 3.563, depth / 2, 2 * half + 0.271, 0.101, depth + 0.413, '#42372d')
  for (const y of [base, lowerRail, upperRail, top]) {
    k.box(0, y, 0.073, w, 0.173, 0.182, timber)
    k.box(0, y, depth / 2 + 0.059, 2 * half + 0.167, 0.146, depth + 0.175, timber)
  }
  for (const s of sides) {
    for (const x of [half + 0.054, (w / 2 + half) / 2, w / 2 - 0.082])
      k.box(s * x, mid, 0.063, 0.159, height, 0.173, timber)
    k.box(s * half, mid, depth + 0.033, 0.124, height, 0.137, timber)
  }
  for (let j = -1; j <= 1; j++)
    k.box(
      (j * half) / 2,
      (lowerRail + upperRail) / 2,
      depth + 0.031,
      0.157,
      upperRail - lowerRail,
      0.144,
      timber
    )

  for (const [sill, lintel, rows] of [
    [base, lowerRail, 5],
    [upperRail, top, 4],
  ]) {
    const y = (sill + lintel) / 2
    const span = lintel - sill - 0.17
    for (const s of sides) {
      k.at(s * 0.656, 0, depth, 0, () => orielLight(k, y, 1.31, span, rows, true))
      k.at(s * half, 0, depth / 2 + 0.066, (s * Math.PI) / 2, () =>
        orielLight(k, y, depth - 0.187, span, rows, false)
      )
    }
    k.box(0, sill + 0.068, depth + 0.095, 2 * half + 0.229, 0.075, 0.262, cream)
  }
  k.box(0, h - 0.092, 0.11, w, 0.144, 0.297, '#cebc9a')
  k.box(0, h - 0.159, depth / 2, 2 * half + 0.355, 0.081, depth + 0.478, cream)
  k.box(0, h - 0.069, depth / 2, 2 * half + 0.412, 0.099, depth + 0.549, timber)
  paradeDormer(k, 0, h)
}

function boutique(k: Kit, w: number) {
  paradeRoom(k, w, 2.665, 6.443, 0.052, '#c3aa90', 'weatheredOak:#9e6b45')
  const fabrics = ['#52363e', '#a87750', '#614f3d', '#798880', '#30354d']
  for (const s of sides) {
    k.at(s * 2.663 - 0.137, 0, -2.62, 0.052 - s * (Math.PI / 2), () => {
      k.box(0, 1.984, 0, 3.872, 0.079, 0.4, '#5c4231')
      k.box(0, 1.928, 0.172, 3.723, 0.035, 0.055, 'light:#ffe2b3')
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.608
        const h = 0.194 + (i % 3) * 0.059
        k.box(x, 2.023 + h / 2, 0, 0.417, h, 0.281, fabrics[(i + 1 + s) % 5])
        k.box(x, 2.023 + h, 0, 0.436, 0.034, 0.297, cream)
      }
    })
  }
  k.at(-2.62, 0, -2.7, 1.623, () => clothesRail(k, 3.857, fabrics, 0.425))
  k.at(2.323, 0, -2.103, -1.519, () => clothesRail(k, 2.642, fabrics.slice(2), 0.774))
  k.at(-1.281, 0, -5.045, 0, () => counter(k, 2.226, '#92806a', cream))
  // Full-height brass mirror and a pair of gathered fitting-room curtains.
  k.box(-1.48, 1.3, -6.403, 1.462, 2.274, 0.059, brass)
  k.box(-1.48, 1.3, -6.365, 1.383, 2.192, 0.024, 'metal:#758986')
  for (let i = 0; i < 12; i++)
    k.box(0.161 + i * 0.176, 1.174, -6.163 + (i % 2) * 0.04, 0.187, 2.242, 0.153, i % 2 ? '#997968' : '#bf9883')
  k.box(1.13, 2.33, -6.081, 2.281, 0.068, 0.079, brass)
  // Handbags on the low central table.
  k.box(0.689, 0.313, -2.65, 1.472, 0.626, 0.753, '#a27656')
  k.box(0.689, 0.658, -2.65, 1.561, 0.064, 0.81, cream)
  for (const [i, colour] of ['#9e5032', ink, '#a16949'].entries()) {
    const x = 0.202 + i * 0.484
    k.box(x, 0.846, -2.64, 0.392, 0.312, 0.181, colour)
    k.box(x, 0.905, -2.545, 0.046, 0.055, 0.022, brass)
    for (const s of sides) k.rod(x + s * 0.132, 1, -2.64, x, 1.146, -2.64, 0.015, colour, 6)
  }
}

// Alternate a set-back form and a forward one, both clear of the plate.
function autumnDisplay(k: Kit, centre: number, side: number) {
  for (const d of sides) {
    const skirt = d < 0
    const x = centre + d * 0.451
    const z = side === d ? -0.167 : 0.066
    const style = skirt ? 'skirt' : side < 0 ? 'jacket' : 'breton'
    const fabric = skirt ? (side < 0 ? '#854350' : '#426056') : side < 0 ? '#a88363' : '#273253'
    k.at(x, 0.413, z, -d * 0.225, () => {
      k.cyl(0, -0.022, 0, 0.283, 0.283, 0.044, '#79634f', 12)
      k.at(0, 0, -0.22, 0, () => dressForm(k, 0, 0, fabric, style))
      if (skirt) {
        for (const s of sides) {
          const u = s > 0 ? 0.146 : -0.074
          k.cyl(u, 0.229, s > 0 ? 0.015 : 0, 0.084, 0.07, 0.289, '#523728', 8)
        }
      }
      if (d === side) {
        const trim = side < 0 ? '#c29c5b' : '#ae4854'
        k.cyl(0, 1.456, 0.027, 0.125, 0.148, 0.123, trim, 12)
        for (const s of sides) {
          const h = s < 0 ? 0.435 : 0.336
          k.box(s * 0.08, 1.445 - h / 2, 0.144, 0.097, h, 0.039, trim, 0, 0, s * 0.131)
          k.box(s * 0.099, 1.484 - h, 0.168, 0.093, 0.034, 0.011, cream, 0, 0, s * 0.131)
        }
      } else {
        k.cyl(0.019, 1.721, 0, 0.138, 0.134, 0.104, '#4b3e34', 12)
        k.cyl(0.019, 1.685, 0, 0.189, 0.192, 0.027, '#574734', 14)
      }
    })
  }
  // Low leather bag tucked between the two stands.
  k.box(centre, 0.48, 0.221, 0.296, 0.216, 0.115, side < 0 ? '#854930' : ink)
  k.box(centre, 0.513, 0.286, 0.066, 0.044, 0.019, brass)
  for (const s of sides) k.box(centre + s * 0.074, 0.632, 0.221, 0.019, 0.114, 0.026, ink, 0, 0, s * 0.15)
  k.box(centre, 0.683, 0.221, 0.145, 0.024, 0.026, ink)
}

export default {
  id: 'w1222243456',
  shopOpenings: [{ from: [20.71, -86.49], to: [20.25, -80.12], head: 2.79 }],
  name: 'Troon',
  view: [13.5, -84.68, 20.48, -83.31, 3.45],
  wall: plaster,
  roof: tile,
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) > -0.95) return false
    upper(k, w, h)
    k.at(0, 0.101, 0, 0, () => boutique(k, w))
    const recess = -0.334
    k.box(0, 3.13, 0.178, w, 0.68, 0.399, ink)
    k.box(0, 3.298, 0.392, w, 0.088, 0.198, '#463b33')
    for (let i = -15; i <= 15; i++) k.box(i * 0.193, 3.211, 0.413, 0.087, 0.091, 0.121, '#4e4238')
    k.box(0, 2.63, 0.026, 1.456, 0.387, 0.813, ink)
    k.sign(0, 2.632, 0.443, 1.023, 0.264, 'TROON', 'transparent', cream, 0, {
      weight: 400,
      height: 0.916,
      tracking: 0.078,
      border: false,
    })
    for (const y of [2.799, 3.46]) k.box(0, y, 0.249, w, 0.101, 0.5, ink)
    k.box(0, 0.049, 0.044, w, 0.1, 0.892, '#bcb1a6')
    k.box(0, 0.109, 0.038, 1.452, 0.027, 0.762, '#785e47')
    for (const s of sides) {
      const x = s * (w / 2 - 0.14)
      k.box(x, 1.72, 0.232, 0.28, 3.44, 0.468, ink)
      k.box(x, 1.58, 0.472, 0.034, 2.253, 0.019, brass)
      k.box(s * 0.721, 1.436, 0.371, 0.079, 2.695, 0.125, ink)
      k.box(s * 0.619, 1.321, recess, 0.122, 2.444, 0.149, ink)
      const turn = Math.atan2(0.102, 0.705) * s
      k.at(s * 0.67, 0, 0.019, turn, () => {
        k.box(0, 1.468, 0, 0.009, 2.211, 0.711, plate)
        k.box(0, 0.247, 0, 0.076, 0.283, 0.712, ink)
      })
      const centre = s * (w / 4 + 0.239)
      const span = w / 2 - 1.019
      k.box(centre, 0.226, 0.014, span, 0.265, 0.788, ink)
      k.box(centre, 0.349, -0.019, span, 0.05, 0.917, '#bfae99')
      k.box(centre, 1.554, 0.378, span, 2.385, 0.009, plate)
      autumnDisplay(k, centre, s)
      k.box(centre, 2.662, 0.219, span - 0.2, 0.045, 0.059, '!#ffe1b7')
    }
    k.at(0, 0, recess, 0, () => {
      k.box(0, 1.371, 0, 1.142, 2.198, 0.009, plate)
      k.box(0, 2.332, 0, 1.18, 0.098, 0.115, ink)
      k.box(0, 0.231, 0, 1.18, 0.268, 0.131, ink)
      k.box(0.468, 1.143, 0.131, 0.053, 0.615, 0.055, brass)
      for (const y of [0.866, 1.421]) k.box(0.468, y, 0.055, 0.036, 0.036, 0.164, brass)
    })
    return true
  },
} satisfies BuildingDetail
