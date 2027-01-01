import type { Kit } from '../kit'
import { sheet } from '../regional/homeFinish'
import { onPlot } from '../regional/millRoadWork'
import { cycleStand } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The 33 m outline includes the queue and a small kiosk. The roof of
// the main unit spans the rear of the plot in the EA 1 m survey.
// Anthony Parkes, 7 October 2022, from Newmarket Road.
// https://www.geograph.org.uk/photo/7345160
// https://shop.cambridgeunited.com/page/storeopeninghours
const black = 'enamel:#292a2c'
const amber = 'enamel:#d49c24'
const steel = 'metal:#969995'
const pane = 'plateGlass:#91adb6'
const font = 'Arial, sans-serif'

// Generic shirts and movable metal rails, without logos. The colours,
// mesh and light boxes follow the 2025 refurbishment by Layrd Design.
// https://www.layrddesign.co.uk/projects/cambridge-united-fc-store
function rails(k: Kit, x: number, z: number, paint: string) {
  for (const side of [-1, 1]) {
    k.box(x + side * 0.84, 0.99, z, 0.043, 1.94, 0.044, black)
    k.box(x + side * 0.84, 0.095, z, 0.055, 0.126, 0.67, black)
  }
  k.box(x, 1.903, z, 1.749, 0.036, 0.043, steel)
  for (const offset of [-0.493, 0.257]) {
    const u = x + offset
    k.rod(u, 1.908, z, u, 1.764, z, 0.012, steel, 5)
    k.box(u, 1.426, z, 0.447, 0.653, 0.093, paint)
    k.box(u, 1.749, z, 0.152, 0.055, 0.102, '#292623')
    for (const s of [-1, 1]) {
      k.box(u + s * 0.268, 1.617, z, 0.173, 0.235, 0.085, paint, 0, 0, s * 0.459)
      k.box(u + s * 0.312, 1.524, z, 0.174, 0.044, 0.087, '#363329', 0, 0, s * 0.459)
    }
  }
}

function shop(k: Kit, w: number) {
  // Local +Z faces west over the car park. Customers see the shop
  // through the shaded windows and the closed central double doors.
  k.box(w / 2, 1.42, -3.86, w, 2.84, 0.103, '#373636')
  k.box(w / 2, 0.024, -1.94, w, 0.072, 3.9, '#6b655a')
  k.box(w / 2, 2.671, -1.94, w, 0.105, 3.9, '#56534c')
  for (const [i, x] of [1.38, 3.65, 8.15, 10.55].entries()) {
    k.box(x, 1.469, -3.725, 1.95, 1.92, 0.08, 'perforated:#656664')
    k.box(x, 2.436, -3.601, 2.05, 0.164, 0.13, '!#ffe2a2')
    k.box(x, 2.583, -1.09, 1.881, 0.038, 0.209, '!#fff6dc')
    rails(k, x, -3.33, i === 1 ? '#617c68' : i === 2 ? '#e6e2cf' : '#e49b27')
  }
  rails(k, 3.42, -1.12, '#daa22e')
  rails(k, 9.73, -1.465, '#dfac36')
  k.box(7.81, 0.51, -1.526, 1.62, 0.967, 0.625, '#584333')
  k.box(7.81, 0.987, -1.526, 1.682, 0.085, 0.691, black)
  k.box(7.81, 0.929, -1.202, 1.571, 0.027, 0.027, '!#ffcb62')
  k.box(7.81, 0.529, -1.202, 1.571, 0.712, 0.035, 'ribbedMetal:#3e3b32')
  for (let j = 0; j < 3; j++)
    k.box(7.811, 1.031 + j * 0.066, -1.435, 0.478, 0.065, 0.327, j === 1 ? '#453937' : '#dc9b16')
  // The two outer piers carry the cladding back to the closed side walls.
  const l = 2.18,
    r = w - 0.83
  for (const [a, b] of [
    [0, l],
    [r, w],
  ])
    k.box((a + b) / 2, 1.26, -0.091, b - a, 2.65, 0.176, 'ribbedMetal:#474848')
  k.box((l + r) / 2, 2.558, -0.038, r - l, 0.31, 0.18, black)
  sheet(k, l, r, 0.067, 2.433, -0.033, pane)
  for (const u of [l, 3.86, 5.19, 6.02, 6.85, 8.12, 9.42, 10.8, r])
    k.box(u, 1.227, 0.021, 0.086, 2.456, 0.147, black)
  for (const h of [0.099, 2.06, 2.414]) k.box((l + r) / 2, h, 0.023, r - l, 0.08, 0.151, black)
  for (const u of [5.901, 6.139]) k.box(u, 1.167, 0.131, 0.041, 0.581, 0.083, steel)
  for (const [a, b] of [
    [l, 5.19],
    [6.85, r],
  ])
    k.box((a + b) / 2, 0.31, 0.034, b - a, 0.566, 0.128, amber)
  k.box(w / 2, 2.844, -0.05, w, 0.63, 0.209, black)
  k.sign(6.027, 2.823, 0.071, 3.963, 0.512, 'CLUB STORE', 'transparent', '#efb541', 0, {
    font,
    height: 0.83,
    weight: 800,
  })
}

function ticketOffice(k: Kit, w: number) {
  const casing = 'enamel:#c1c0b7'
  // A short counter behind two ticket windows, separate from the store.
  k.box(w / 2, 1.528, -1.54, w, 3.101, 0.123, '#373432')
  k.box(w / 2, 0.483, -0.07, w, 1.021, 0.162, 'ribbedMetal:#4b4a47')
  k.box(w / 2, 2.599, -0.08, w, 1.062, 0.181, black)
  for (const [l, r] of [
    [0, 0.58],
    [2.15, 2.96],
    [4.56, w],
  ])
    k.box((l + r) / 2, 1.522, -0.067, r - l, 1.111, 0.157, black)
  for (const x of [1.365, 3.76]) {
    sheet(k, x - 0.808, x + 0.808, 0.967, 2.081, -0.043, pane)
    k.box(x, 1.007, -0.361, 1.82, 0.089, 1.047, steel)
    for (const dx of [-0.786, 0.786]) k.box(x + dx, 1.54, 0.037, 0.083, 1.117, 0.157, casing)
    k.box(x, 1.269, -0.781, 0.411, 0.387, 0.124, '#222526')
    k.box(x, 1.089, -0.245, 0.243, 0.062, 0.173, '#d8c7a3')
  }
  k.box(6.248, 1.134, 0.045, 1.295, 2.33, 0.094, casing)
  k.box(6.248, 1.134, 0.103, 1.126, 2.18, 0.042, black)
  k.box(6.248, 1.506, 0.135, 0.845, 1.107, 0.031, 'glass:#536267')
  k.box(6.646, 1.042, 0.177, 0.036, 0.36, 0.078, steel)
  k.box(w / 2, 2.339, 0.041, w, 0.068, 0.067, amber)
  k.sign(2.557, 2.741, 0.049, 4.237, 0.54, 'TICKET OFFICE', 'transparent', '#e5ac35', 0, {
    font,
    height: 0.781,
    weight: 800,
  })
}

const model: BuildingDetail = {
  id: 'w226419710',
  name: 'Cambridge United Club Shop and Ticket Office',
  view: [2514.3, -1005.5, 2519.3, -1006, 1.83],
  wall: 'ribbedMetal:#494947',
  roof: 'metal:#777b77',
  eaves: 3.15,
  roofRise: 0,
  mass(k, site) {
    onPlot(k, site, site.points[1], site.points[2], ({ foot }) => {
      const start = 19.85,
        depth = 12.83,
        width = 7.82
      const low = foot([0, 0], [9.15, 32.68])
      k.box(4.69, (low + 0.023) / 2, -16.413, 9.065, 0.023 - low, 32.78, 'aggregate:#99897c')
      k.at(1.34, 0, -start, 0, () => {
        k.box(width / 2, 3.124, -depth / 2, width + 0.194, 0.163, depth + 0.22, 'metal:#777b77')
        k.box(width / 2, 1.548, -depth + 0.06, width, 3.12, 0.128, 'ribbedMetal:#65635d')
        k.box(0.061, 1.548, -depth / 2, 0.124, 3.12, depth, 'ribbedMetal:#636360')
        ticketOffice(k, width)
        k.at(width, 0, 0, Math.PI / 2, () => shop(k, depth))
      })
      // The old advertising and car-wash banners aren't fixed features.
      // Retain the queue fence, kiosk and cycle hoops within the surveyed plot.
      for (const x of [0.193, 9.124]) {
        k.box(x, 0.617, -9.916, 0.104, 0.849, 19.8, x < 1 ? 'ribbedMetal:#575955' : amber)
        for (let i = 0; i < 9; i++) k.box(x, 0.551, -0.18 - i * 2.436, 0.14, 1.141, 0.124, black)
      }
      for (const h of [0.177, 0.673]) k.box(4.65, h, -0.097, 9.027, 0.061, 0.072, black)
      for (const x of [2.414, 4.65, 6.881]) k.box(x, 0.335, -0.097, 0.081, 0.749, 0.073, black)
      k.at(9.184, 0.613, -2.139, Math.PI / 2, () => {
        k.box(0, 0, 0.018, 3.671, 0.861, 0.068, amber)
        k.sign(0, 0.163, 0.061, 3.553, 0.446, 'CLUB SHOP', 'transparent', '#261e17', 0, {
          font,
          weight: 800,
          height: 0.88,
        })
        k.sign(0, -0.192, 0.061, 3.553, 0.317, 'TICKET OFFICE', 'transparent', '#261e17', 0, {
          font,
          weight: 800,
          height: 0.87,
        })
      })
      for (let i = 0; i < 6; i++) cycleStand(k, 1.481 + i * 1.24, -2.444)
      k.box(1.776, 1.22, -11.35, 2.47, 2.43, 2.55, 'ribbedMetal:#c6c8c5')
      k.box(1.776, 2.493, -11.35, 2.611, 0.126, 2.73, 'metal:#dfdeda')
      k.box(1.776, 1.48, -10.034, 1.337, 0.853, 0.086, 'glass:#68716d')
      k.box(1.776, 1.48, -9.956, 0.057, 0.884, 0.062, '#e9ebdd')
      for (const x of [3.26, 5.3]) {
        for (const v of [12.2, 15.84, 19.56]) k.box(x, 0.532, -v, 0.047, 1.059, 0.052, steel)
        for (const h of [0.482, 1.025]) k.box(x, h, -15.881, 0.049, 0.051, 7.42, steel)
      }
    })
    return true
  },
}
export default model
