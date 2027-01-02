import type { Kit } from '../kit'
import { sheet as pane } from '../regional/homeFinish'
import { onPlot } from '../regional/millRoadWork'
import { pitched, sheet, type P3 } from '../regional/placeParts'
import { takeaway } from './andrewDisplays'
import { bistro, counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// Hugh Venables, 5 June 2016, https://www.geograph.org.uk/photo/4995085.
// The EA 1 m survey shows a low roof with a raised perimeter and a much
// smaller high section above the dining room, behind the roadside tree.
const brick = 'stock:#d7a27d'
const frame = 'enamel:#393a34'
const steel = 'metal:#b8b7ae'
const tiles = 'slate:#464745'
const quarterTurn = Math.PI / 2

function roof(k: Kit) {
  // Wide boxed soffit, steep hip up to the edging round the flat deck.
  const low: P3[] = [
    [-2.13, 2.91, 0.43],
    [15.56, 2.91, 0.43],
    [15.56, 2.91, -25.86],
    [-2.13, 2.91, -25.86],
  ]
  const high: P3[] = [
    [-0.35, 4.42, -1.35],
    [13.78, 4.42, -1.35],
    [13.78, 4.42, -24.08],
    [-0.35, 4.42, -24.08],
  ]
  k.box(6.715, 2.83, -12.715, 17.69, 0.16, 26.29, frame)
  k.box(6.715, 3.88, -12.715, 14.13, 1.08, 22.73, 'asphalt:#535451')
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    sheet(k, [low[i], low[j], high[j], high[i]], tiles)
    k.rod(...low[i], ...high[i], 0.04, frame, 6)
    k.rod(...high[i], ...high[j], 0.048, frame, 6)
    k.rod(...low[i], ...low[j], 0.071, frame, 6)
  }
  k.at(7.45, 0, -6.65, 0, () => {
    k.box(0, 5.08, 0, 5.24, 1.34, 5.04, 'ribbedMetal:#64635d')
    pitched(k, {
      w: 2.62,
      d: 2.52,
      eaves: 5.75,
      ridge: 7.72,
      finish: tiles,
      wall: frame,
      hips: [2.52, 2.52],
      over: 0.12,
      trim: frame,
    })
  })
  for (const z of [-13.1, -17.9, -21.58]) {
    k.box(6.54, 4.63, z, 2.19, 0.44, 1.63, 'ribbedMetal:#8a8881')
    k.cyl(6.49, 4.91, z, 0.53, 0.53, 0.14, 'perforated:#595c59', 12)
  }
}

function lettering(k: Kit) {
  // Recess the dark back panel into the slope.
  k.box(0, 3.68, -0.55, 4.98, 0.81, 1.1, frame)
  k.sign(0, 3.68, 0.009, 4.84, 0.84, 'McDonald’s', 'transparent', '#f7f4e9', 0, {
    font: 'Arial, sans-serif',
    weight: 900,
    height: 0.96,
    border: false,
  })
}

function glazing(k: Kit, width: number, lights: number, entrance = false) {
  const step = width / lights
  const door = 2 * step
  pane(k, 0, width, 0.11, 2.67, -0.017, 'plateGlass:#99abb3')
  k.box(width / 2, 0.11, 0, width, 0.136, 0.18, frame)
  k.box(width / 2, 2.69, 0, width, 0.156, 0.174, frame)
  for (let j = 0; j <= lights; j++) k.box(j * step, 1.4, 0, 0.104, 2.68, 0.155, frame)
  if (entrance) {
    k.box(door, 2.24, 0, step * 2, 0.073, 0.177, frame)
    for (const s of [-1, 1]) k.box(door + s * 0.141, 1.16, 0.097, 0.038, 0.636, 0.091, steel)
  }
  // Timber-coloured slats in front of alternating panels of the west bay.
  if (lights === 6)
    for (const j of [0, 4]) {
      const x = (j + 0.5) * step
      for (let i = 0; i < 18; i++)
        k.box(x, 0.51 + 0.12 * i, 0.091, step - 0.23, 0.065, 0.076, '#b5aa87', 0, -0.25)
      for (const s of [-1, 1]) k.box(x + s * (step / 2 - 0.135), 1.52, 0.103, 0.052, 2.22, 0.07, '#c4ba9c')
    }
}

function orderScreen(k: Kit) {
  k.box(0, 0.1, 0, 0.72, 0.067, 0.56, steel)
  k.box(0, 1, 0, 0.636, 1.8, 0.16, '#e1ded8')
  k.box(0, 1.347, 0.081, 0.553, 0.93, 0.044, frame)
  k.box(0, 1.347, 0.106, 0.493, 0.87, 0.009, '!#ede2cc')
  k.box(0, 1.66, 0.114, 0.47, 0.217, 0.012, '#cf8825')
  for (const x of [-0.112, 0.112])
    for (const y of [1.09, 1.37]) {
      k.box(x, y, 0.116, 0.165, 0.118, 0.014, x > 0 ? '#bc4929' : '#e6b16a')
      k.box(x, y - 0.087, 0.115, 0.112, 0.021, 0.015, '#5f4931')
    }
  k.box(0.192, 0.763, 0.123, 0.155, 0.16, 0.097, frame)
}

function diningRoom(k: Kit) {
  // Indicative fit-out behind closed glazing. Only the public-facing
  // room needs depth. The kitchen behind the counter remains solid.
  k.box(5.54, 1.4, -10.31, 12.61, 2.79, 0.16, '#755e4c')
  k.box(11.73, 1.4, -5.1, 0.18, 2.79, 10.24, '#b79063')
  k.at(4.65, 0.068, -9.08, 0, () => takeaway(k, false))
  k.at(7.78, 0.068, -9.08, 0, () => counter(k, 2.64, '#a6764d', '#e7dcc5'))
  for (const z of [-4.21, -5.19]) k.at(4.37, 0, z, -1.25, () => orderScreen(k))
  // Banquette along the far wall and light oak panelling behind the seats.
  k.box(11.561, 1.22, -5.76, 0.154, 2.25, 5.16, 'matte:#987a5c')
  k.box(11.354, 0.315, -5.76, 0.59, 0.48, 5.16, '#6b5042')
  for (const z of [-7.47, -5.76, -4.05]) {
    k.box(11.34, 0.578, z, 0.598, 0.084, 1.696, '#9f562c')
    k.box(11.524, 0.993, z, 0.225, 0.694, 1.696, '#ab683a')
    k.box(10.467, 0.463, z, 0.085, 0.793, 0.085, steel)
    k.box(10.467, 0.859, z, 0.724, 0.055, 1.152, '#e9ce9a')
    for (const s of [-1, 1])
      k.box(11.469, 1.764, z + 0.35 * s, 0.057, 0.916, 0.57, s > 0 ? '#9e9151' : '#cab780')
  }
  k.box(1.22, 1.19, -10.184, 1.06, 2.24, 0.086, frame)
  k.box(1.22, 1.19, -10.128, 0.955, 2.104, 0.05, '#55453a')
  k.box(1.22, 1.734, -10.09, 0.278, 0.485, 0.045, 'glass:#45525a')
  k.box(1.582, 1.106, -10.075, 0.055, 0.355, 0.063, steel)
  for (const z of [-8.33, -5.93, -3.46])
    k.at(-0.53, 0.068, z, -quarterTurn, () => bistro(k, '#d5b282', '#925043'))
  for (const x of [5.28, 7.49, 9.79]) k.at(x, 0.068, -1.31, 0, () => bistro(k, '#d5b282', '#887c39'))
  for (const [x, z] of [
    [-0.53, -7.85],
    [-0.53, -3.46],
    [5.28, -1.31],
    [9.79, -1.31],
  ]) {
    k.cyl(x, 2.55, z, 0.012, 0.012, 0.43, frame, 5)
    k.cyl(x, 2.24, z, 0.065, 0.208, 0.23, '#b76934', 10)
    k.cyl(x, 2.122, z, 0.19, 0.19, 0.013, '!#ffe5ae', 10)
  }
}

function serviceWall(k: Kit) {
  // Outside terminal with a deep hood, with no assumption about its operator.
  k.at(0.27, 0, -21.1, -quarterTurn, () => {
    k.box(0, 1.16, 0.17, 1.06, 2.36, 0.39, frame)
    for (const s of [-1, 1]) k.box(s * 0.548, 1.17, 0.34, 0.088, 2.37, 0.64, steel)
    k.box(0, 2.34, 0.33, 1.23, 0.12, 0.74, steel)
    k.box(0, 1.34, 0.383, 0.62, 0.42, 0.06, 'glass:#35535d')
    k.box(0, 0.969, 0.481, 0.83, 0.104, 0.26, steel)
    k.box(0, 0.781, 0.386, 0.48, 0.052, 0.062, '#252422')
  })
  // Collection windows on the far return.
  for (const [i, z] of [-19.14, -12.62].entries())
    k.at(15.11, 0, z, quarterTurn, () => {
      k.box(0, 1.69, 0.021, 1.97, 1.44, 0.066, frame)
      for (const x of [-0.438, 0.438]) k.box(x, 1.69, 0.06, 0.824, 1.24, 0.024, 'glass:#364649')
      k.box(0, 1.01, 0.128, 2.08, 0.079, 0.297, steel)
      k.box(0, 2.53, 0.226, 2.32, 0.16, 0.516, frame)
      k.box(0, 2.441, 0.29, 1.5, 0.022, 0.099, '!#fff2d9')
      k.box(-1.32, 1.885, 0.041, 0.449, 0.533, 0.082, frame)
      k.sign(-1.32, 1.885, 0.084, 0.32, 0.42, String(i + 1), 'transparent', '#f4c843', 0, {
        font: 'Arial, sans-serif',
        weight: 800,
        height: 0.98,
      })
    })
  for (const z of [-24.87, -9.06, -0.52]) k.cyl(15.185, 1.32, z, 0.054, 0.054, 2.97, frame, 7)
  for (const z of [-5.12, -3.98]) k.box(15.131, 1.69, z, 0.071, 0.92, 1.03, 'perforated:#95958d')
}

export default {
  id: 'w122821758',
  name: 'McDonald’s at 639 Newmarket Road',
  aliases: ['McDonald’s Newmarket Road', '639 Newmarket Road'],
  view: [3115.1, -969.75, 3135.02, -973.46, 1.93],
  wall: brick,
  roof: tiles,
  eaves: 2.91,
  roofRise: 1.51,
  mass(k, site) {
    onPlot(k, site, site.points[2], site.points[3], ({ foot }) => {
      // Local +Z looks out along the short front towards Newmarket Road.
      const base = Math.min(
        foot([-1.74, 1.47], [-1.74, 10.35]),
        foot([0, 0], [15.11, 0]),
        foot([0.27, 10.35], [0.27, 25.4]),
        foot([15.11, 0], [15.11, 31.11])
      )
      const solid = (x: number, z: number, w: number, d: number, top: number, finish: string) =>
        k.box(x, (top + base) / 2, z, w, top - base, d, finish)
      solid(7.69, -17.9, 14.84, 15, 2.79, brick)
      solid(12.45, -28.26, 5.32, 5.72, 2.71, brick)
      k.box(12.45, 2.75, -28.26, 5.46, 0.12, 5.82, frame)
      solid(13.41, -5.2, 3.4, 10.4, 2.79, brick)
      solid(5.855, -5.2, 11.71, 10.4, 0.068, '#796955')
      solid(-0.87, -5.9, 1.74, 8.9, 0.068, '#796955')
      solid(-0.735, -10.34, 2.01, 0.165, 2.79, brick)
      glazing(k, 11.71, 10, true)
      k.at(-1.74, 0, -10.35, -quarterTurn, () => glazing(k, 8.9, 6))
      k.at(-1.74, 0, -1.45, 0, () => glazing(k, 1.74, 1))
      k.at(0, 0, -1.45, -quarterTurn, () => glazing(k, 1.45, 1))
      diningRoom(k)
      serviceWall(k)
      roof(k)
      k.at(-1.86, 0, -14.86, -quarterTurn, () => lettering(k))
      k.at(6.4, 0, 0.21, 0, () => lettering(k))
    })
    return true
  },
} satisfies BuildingDetail
