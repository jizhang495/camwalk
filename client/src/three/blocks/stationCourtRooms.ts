import type { Kit } from '../kit'
import { face } from '../regional/stationSquareFacades'
import { bistro, counter, shelves } from './displayJoinery'
import { cornerRoom } from './petersfieldBars'
import { stationCoffee } from './stationSquareShops'

// 3 and 4 Station Square. Bidwells' October 2026 retail plans on p.7
// show two wraparound units, each with a separate private core. The
// local origin is at the street door. The plan returns meet the piers
// between the shop's last glass panel and the adjoining opaque panel.
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/08c4c61a4b0723fda58cf24de8120fb8-bidwells-3-4-station-square-investment-final-brochure.pdf#page=7
const blue = '#215797',
  white = '#f7f2e5',
  coal = '#2a3036',
  steel = 'metal:#a5a59c',
  light = 'light:#fff5d6',
  timber = '#b37645'
const sides = [-1, 1]

function checkout(k: Kit, x: number, z: number) {
  k.box(x, 0.439, z, 1.118, 0.878, 0.69, '#4d5559')
  k.box(x, 0.901, z, 1.148, 0.046, 0.719, steel)
  k.box(x, 1.1, z + 0.136, 0.113, 0.37, 0.116, coal)
  k.box(x, 1.323, z + 0.154, 0.56, 0.407, 0.084, coal, 0.21)
  k.box(x, 1.331, z + 0.105, 0.522, 0.361, 0.021, '#b7d7d7', 0.21)
  k.box(x, 0.938, z - 0.056, 0.365, 0.028, 0.291, coal)
  k.box(x + 0.485, 1.573, z + 0.245, 0.032, 1.304, 0.032, steel)
  k.box(x + 0.485, 2.251, z + 0.245, 0.102, 0.112, 0.102, 'light:#82d267')
}

// One refrigerated wall runs the length of the opposite aisle. Group
// distant stock in trays, with the lamps just below the top rail.
function chiller(k: Kit, w: number, stock: string[]) {
  k.box(0, 1.09, -0.165, w, 2.18, 0.061, coal)
  for (const s of sides) k.box(s * (w / 2 - 0.025), 1.11, 0, 0.05, 2.22, 0.342, steel)
  k.box(0, 2.231, 0, w, 0.269, 0.348, '#d5d4ca')
  k.box(0, 2.084, 0.172, w, 0.035, 0.043, light)
  for (let j = 0; j < 4; j++) {
    const y = 0.118 + j * 0.497
    k.box(0, y, 0, w - 0.07, 0.048, 0.302, steel)
    for (let i = 0; i < 4; i++) {
      const x = ((i - 1.5) * (w - 0.084)) / 4
      k.box(x, y + 0.199, 0, w / 4 - 0.06, 0.35, 0.207, stock[(i + j) % stock.length])
      face(k, x, y + 0.19, 0.109, w * 0.165, 0.086, '#e4d9bd')
    }
  }
}

// The shelf ends, queue rail and blue/yellow price boards follow photo 1
// on p.8. The exact aisle and checkout positions are estimates.
export function tesco(k: Kit) {
  // prettier-ignore
  cornerRoom(k, [
    [-17.37,-7.92], [-16.87,-0.83], [-10.27,-0.34], [17.24,-0.34],
    [23.41,-0.12], [19.39,-11.39], [-5.2,-11.39], [-5.2,-14.1], [-17.37,-13.2],
  ], 5, 3.245, '#ded6c4', 'flags:#c6b8a0')
  for (const z of [-2.72, -5.44, -8.23, -10.65]) {
    k.box(0.77, 3.125, z, 35, 0.085, 0.172, steel)
    k.box(0.77, 3.073, z, 34.9, 0.024, 0.098, light)
    for (const x of [-14, -7, 0, 7, 14]) k.box(x, 3.197, z, 0.037, 0.096, 0.032, steel)
  }
  k.box(0, 0.015, -0.98, 2.37, 0.03, 1.268, coal)
  for (let i = 0; i < 5; i++) checkout(k, -10.5 + i * 1.38, -1.78)
  for (const x of [-12.42, -2.84]) {
    k.box(x, 0.555, -3.56, 0.055, 1.11, 2.77, '#435367')
    for (const z of [-2.13, -3.57, -5]) {
      k.cyl(x, 0.034, z, 0.118, 0.164, 0.068, coal, 8)
      k.cyl(x, 0.584, z, 0.03, 0.03, 1.092, steel, 6)
    }
    k.box(x, 1.41, -2.24, 0.106, 0.645, 0.104, coal)
    k.sign(x, 1.71, -2.18, 0.97, 0.41, 'Pay here', blue, white, 0, { border: false })
  }

  const labels = ['Meal deal', 'Snacks', 'Drinks', 'Household', 'Bakery']
  const stock = ['#b74b38', '#5e853f', '#e3b44d', '#425687', '#d07831', '#ebe5c4', '#4b3c49']
  for (const [i, x] of [-15.03, -9.66, -5.65, 5.61, 12.61].entries()) {
    // A dark end panel carrying the sign and two distinct merchandise runs.
    const width = i === 0 ? 1.68 : 2.84
    const row = x < -3 && x > -12 ? -6.02 : -4.02
    k.at(x, 0, row, 0, () => {
      shelves(k, width, coal, stock.slice(i % 3), 5)
      k.box(0, 2.284, 0, width, 0.38, 0.053, blue)
      k.sign(0.092, 2.284, 0.041, width - 0.29, 0.307, labels[i], blue, white, 0, { border: false })
      k.box(0.091 - width / 2, 2.284, 0.042, 0.175, 0.38, 0.036, '#f0c343')
      k.box(0, 0.859, -0.63, width - 0.72, 1.718, 0.92, '#57575b')
      for (const s of sides) {
        k.at(s * (width / 2 - 0.169), 0, -0.623, (s * Math.PI) / 2, () =>
          shelves(k, 0.877, coal, stock.slice(2), 4)
        )
      }
    })
  }
  // Sloping crates stand well inside the windows beside the door.
  for (const [i, tint] of ['#a9ad39', '#cb432e', '#e18128'].entries()) {
    const x = 1.774 + i * 0.716
    k.box(x, 0.36, -1.83, 0.71, 0.72, 0.88, coal)
    for (const j of [0, 1]) {
      const y = 0.783 + j * 0.217,
        z = -1.608 - j * 0.422
      k.box(x, y, z, 0.69, 0.136, 0.412, timber)
      k.box(x, y + 0.071, z, 0.63, 0.028, 0.347, tint)
      for (let t = -2; t <= 2; t++) k.cyl(x + t * 0.12, y + 0.109, z, 0.045, 0.063, 0.104, tint, 6)
      face(k, x, y, z + 0.211, 0.21, 0.086, white)
    }
  }
  for (const [i, x] of [-14.45, -10.32, -6.29, -2.17, 1.95, 6.07, 10.19, 14.31, 17.41].entries()) {
    const z = i < 2 ? -12.79 : -11.044
    k.at(x, 0, z, 0, () => {
      const w = i === 8 ? 2.05 : 3.95
      chiller(k, w, stock.slice(i % 4))
    })
  }
  for (const x of [11.23, 14.24, 17.25, 20.26]) k.at(x, 0, -1.56, 0, () => shelves(k, 2.97, coal, stock, 4))
}

// GAIL'S long, low service island has a single glass guard, timber trays,
// baked goods and small price labels, in front of the separate bread wall.
function breadTray(k: Kit, x: number, y: number, z: number, i: number) {
  const nut = '#a95828',
    roll = '#db9143'
  k.box(x, y + 0.021, z, 0.737, 0.042, 0.387, '#d9a770')
  for (let j = -1; j < 2; j++) {
    const u = x + j * 0.229
    if (i % 3 === 0) {
      k.cyl(u, y + 0.085, z + 0.013, 0.091, 0.097, 0.085, nut, 8)
      k.cyl(u, y + 0.139, z + 0.013, 0.058, 0.075, 0.027, '#ebbc77', 8)
    } else {
      k.cyl(u, y + 0.119, z, 0.087, 0.101, 0.31, i % 2 ? roll : nut, 8, Math.PI / 2)
      for (const s of sides) k.box(u, y + 0.21, z + s * 0.053, 0.086, 0.012, 0.019, '#ebc384', 0, 0.41)
    }
  }
  face(k, x, y + 0.057, z + 0.209, 0.125, 0.09, white)
}

export function gails(k: Kit) {
  // The daylight walls follow both curved ends of the former silo.
  // prettier-ignore
  cornerRoom(k, [
    [-14.19,-13.17], [-19.3,-13.49], [-21.24,-12.32], [-21.71,-10.53], [-20.91,-8.49],
    [-6.81,-0.18], [6.82,-0.18], [8.46,-1.11], [9.23,-3.16], [8.35,-5.37], [4.29,-7.71],
    [2.97,-5.37], [-3.37,-8.62], [-9.31,-10.14], [-14.19,-10.14],
  ], 10, 3.324, '#f0e2cc', '#b66b4c')
  for (const [x, z] of [
    [4.36, -1.89],
    [-4.31, -1.93],
    [-8.88, -3.96],
    [-12.8, -6.08],
    [-17.31, -9.27],
  ]) {
    k.at(x, 0, z, x < -6 ? 0.53 : 0, () => bistro(k, timber, '#b26a32'))
    k.cyl(x, 2.867, z, 0.012, 0.012, 0.895, coal, 5)
    k.ball(x, 2.38, z, 0.221, 0.219, 0.221, 'light:#fff4d7')
  }
  k.at(5.81, 0, -3.85, 0, () => bistro(k, timber, '#ad6939'))
  k.at(-2.52, 0, -4.87, 0.17, () => {
    k.box(0, 0.434, 0, 4.82, 0.868, 0.912, timber)
    k.box(0, 0.891, 0, 4.9, 0.046, 0.972, '#874730')
    k.box(0, 1.158, 0.464, 4.899, 0.488, 0.014, 'plateGlass:#cedddd')
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.81
      breadTray(k, x, 0.919, 0.175, j)
      breadTray(k, x, 0.919, -0.23, j + 2)
    }
    for (const s of sides) k.box(s * 2.411, 1.16, 0.46, 0.027, 0.49, 0.037, steel)
    k.box(0, 3.259, 0, 5.23, 0.074, 0.098, white)
    for (const x of [-1.8, -0.6, 0.6, 1.8]) k.cyl(x, 3.136, 0, 0.056, 0.056, 0.18, light, 8)
  })
  k.at(-7.05, 0, -7.22, -0.25, () => {
    counter(k, 3.19, '#b47a51', '#eee4ca')
    k.at(-0.64, 0.94, 0, 0, () => stationCoffee(k, '#e7e3d6'))
  })
  k.at(-6.17, 0, -9.036, -0.25, () => {
    for (const y of [0.944, 1.374, 1.804, 2.234]) {
      k.box(0, y, 0, 4.12, 0.055, 0.472, timber)
      for (let j = -2; j <= 2; j++) breadTray(k, j * 0.79, y + 0.03, 0, j + 3)
    }
    for (const s of sides) k.box(s * 2.07, 1.18, 0, 0.053, 2.36, 0.471, timber)
  })
  k.box(-16.82, 0.755, -11.9, 3.55, 0.069, 0.771, timber)
  for (const s of sides) k.box(-16.82 + s * 1.62, 0.36, -11.9, 0.08, 0.72, 0.66, timber)
  for (let i = -1; i <= 1; i++) {
    const x = -16.82 + i * 1.05
    k.box(x, 0.456, -11.18, 0.417, 0.056, 0.441, timber)
    k.box(x, 0.723, -10.97, 0.426, 0.129, 0.052, timber)
    for (const s of sides) {
      k.box(x + s * 0.17, 0.373, -10.98, 0.044, 0.74, 0.04, timber)
      k.box(x + s * 0.17, 0.217, -11.36, 0.044, 0.434, 0.04, timber)
    }
  }
}
