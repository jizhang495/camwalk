import type { Vec2 } from '../../geo'
import { rainPipe } from '../AndrewWest'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import { brickHead, loadingDoors, louvres } from './postOfficeTerrace'
import type { BuildingDetail } from './types'

// Two adjoining ranges in one footprint. The 2012 Camcycle photograph
// looks into the angle between the old Post Office and the exchange.
// https://www.camcycle.org.uk/magazine/newsletter101/article3/
// https://britishpostofficearchitects.weebly.com/1934---st-andrews-street.html
// Steve Mole's view from the archway, posted December 2024, shows the
// contrasting two-storey screen at the other end of the exchange.
// https://telephone-exchanges.org.uk/wp-content/uploads/2024/12/Cambridge-Central_ATE.jpg
const whites = 'stock:#eff3f2',
  flash = 'metal:#686968',
  light = 'enamel:#d7d2c9',
  zinc = 'metal:#a4aaa9',
  lead = 'metal:#424242',
  serviceBlue = 'enamel:#526979',
  deck = 'metal:#717577',
  postOfficeRoof = 19

function lights(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  bars: number,
  rails: number,
  glass: string
) {
  panel(k, x, y, 0.032, w + 0.094, h + 0.113, '#4b423a')
  panel(k, x, y, 0.044, w, h, glass)
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, 0.064, 0.049, h + 0.05, 0.093, zinc)
    k.box(x, y + (s * h) / 2, 0.068, w, 0.058, 0.091, light)
  }
  for (let i = 1; i <= bars; i++) panel(k, x + w * (i / (bars + 1) - 0.5), y, 0.079, 0.04, h, light)
  for (let i = 1; i <= rails; i++) panel(k, x, y + h * (i / (rails + 1) - 0.5), 0.084, w, 0.046, light)
  k.box(x, y - h / 2 - 0.103, 0.084, w + 0.237, 0.097, 0.228, 'stone:#b5a594')
}

function guard(k: Kit, x: number, w: number, finish: string) {
  k.box(x, 0.162, 0.107, w + 0.22, 0.258, 0.244, 'stone:#918a81')
  for (const s of [-1, 0, 1]) k.box(x + (s * w) / 2, 0.786, 0.194, 0.052, 1.083, 0.051, finish)
  for (const y of [0.742, 1.307]) k.box(x, y, 0.194, w + 0.106, 0.045, 0.061, finish)
}

function postOffice(k: Kit, w: number, h: number) {
  // Three bays lie on this side of the join with 9–11 St Andrew's Street.
  // The fourth and the public entrance belong to the adjoining footprint.
  k.box(0, h / 2, -0.078, w, h, 0.205, whites)
  const radius = 0.791,
    spring = 13.243
  for (const i of [-1, 0, 1]) {
    const x = i * 3.137
    lights(k, x, 16.54, 1.532, 2.014, 3, 3, 'glass:#536675')
    lights(k, x, 11.56, 2 * radius, 2 * (spring - 11.56), 3, 5, 'glass:#536375')
    brickHead(k, x, spring, radius, 0.156, 0.106, 'stone:#cdbca7', 'glass:#536375')
    for (const s of [-1, 0, 1]) {
      const dx = (s * radius) / 2,
        rise = Math.sqrt(radius * radius - dx * dx)
      panel(k, x + dx, spring + rise / 2, 0.079, 0.04, rise, light)
    }
    panel(k, x, spring + 0.371, 0.084, 1.392, 0.046, light)
    if (i === 1) {
      lights(k, x, 6.781, 1.536, 3.217, 3, 5, 'glass:#454e56')
    } else {
      // The two left openings have dark slats above and below the infill.
      k.box(x, 6.754, 0.058, 1.601, 3.276, 0.087, 'metal:#897f70')
      for (const y of [5.791, 7.702]) louvres(k, x, y, 0.107, 1.548, 1.236, 14, 'metal:#747879')
    }
  }
  k.box(0, 4.518, 0.066, w, 0.144, 0.145, 'stock:#baa993')
  for (const x of [-1.569, 1.569]) {
    k.box(x, 9.391, 0.064, 0.387, 18.762, 0.175, whites)
    k.box(x, 9.358, 0.129, 0.513, 0.149, 0.111, 'stone:#bba993')
  }
  for (const x of [-4.62, 2.089]) rainPipe(k, x, 18.714)
  k.box(0, 4.198, 0.159, w, 0.057, 0.067, lead)
  loadingDoors(k, -3.11, 0.11, 2.034, 2.797, serviceBlue)
  loadingDoors(k, 0, 0.296, 1.993, 2.84, 'enamel:#cccaca')
  panel(k, 0, 2.567, 0.096, 1.76, 0.473, 'glass:#404c5b')
  k.box(0, 3.514, 0.076, 2.054, 0.719, 0.151, 'enamel:#d1d0c7')
  for (const x of [-1.264, 1.264]) guard(k, x, 0.49, serviceBlue)
  k.box(3.362, 2.115, 0.05, 1.437, 2.404, 0.11, 'stock:#b1a38e')
  k.box(3.752, 2.169, 0.119, 0.766, 2.104, 0.134, serviceBlue)
  for (const x of [2.908, 3.758]) louvres(k, x, 2.952, 0.145, 0.702, 0.428, 6, zinc)
}

function ventStack(k: Kit, h: number) {
  const x = -1.046,
    w = 9.897
  k.box(x, h / 2, 0.038, w, h, 0.184, 'stock:#e2bea7')
  k.box(x, 0.21, 0.076, w, 0.421, 0.139, 'stock:#a17156')
  k.box(x, h - 0.031, 0.101, w + 0.127, 0.106, 0.198, flash)
  for (const y of [1.739, 6.917, 11.673]) {
    // The lower ventilation bank stays inside the walking clearance.
    const depth = y < 3 ? 0.151 : 0.379
    if (y > 3) k.box(x, y, 0.232, w - 0.127, 2.392, 0.286, 'metal:#8a7460')
    louvres(k, x, y, depth, w - 0.101, 2.285, 23, '#cdb087', 'bank')
    k.box(x, y + 1.164, depth + 0.013, w + 0.014, 0.06, 0.164, 'metal:#dbc49b')
  }
  k.box(x, 4.198, 0.157, w, 0.045, 0.047, lead)
  for (const s of [-1, 1]) k.box(x + s * 4.373, 4.184, 0.176, 0.176, 0.153, 0.061, lead)
  for (const y of [2.691, 7.051, 11.667]) {
    lights(k, -7.134, y, 1.232, 2.707, 0, 1, 'glass:#3f494e')
    lights(k, 5.448, y, 1.99, 2.889, 0, 1, y < 4 ? 'glass:#6a706a' : 'glass:#596d7a')
    panel(k, 5.448, y - 1.061, 0.073, 1.923, 0.701, 'glass:#42494a')
    panel(k, 5.448, y - 0.703, 0.088, 1.979, 0.065, light)
  }
  rainPipe(k, 4.107, h - 0.114)
  rainPipe(k, 7.892, h - 0.13)
  guard(k, -7.139, 1.676, 'enamel:#d1ac5e')
}

function lane(k: Kit, w: number, h: number) {
  // The survey places the glass screen further out into the lane. Keep
  // all seven bays on the present walkable footprint, including the doors.
  const width = 9.424,
    left = -w / 2 + 0.099,
    x = left + width / 2,
    bay = width / 7
  k.box(x, 3.574, -0.034, width, 7.148, 0.104, 'metal:#77665a')
  for (let i = 0; i < 7; i++) {
    const mid = left + (i + 0.5) * bay
    panel(k, mid, 5.733, 0.092, bay, 2.405, i % 3 === 0 ? 'glass:#677272' : 'glass:#505852')
    if (i === 3) loadingDoors(k, mid, 0.088, bay - 0.071, 2.156, serviceBlue)
    else panel(k, mid, 1.59, 0.096, bay, 1.442, i % 2 ? 'glass:#5f6764' : 'glass:#545755')
    panel(k, mid, 2.871, 0.092, bay, 1.036, 'glass:#5a6363')
  }
  for (const y of [2.328, 3.399, 4.497, 5.724, 6.947]) k.box(x, y, 0.121, width, 0.077, 0.083, light)
  for (const side of [-1, 1]) k.box(x + side * bay * 2, 0.832, 0.122, 3 * bay, 0.071, 0.083, light)
  for (let i = 0; i <= 7; i++) k.box(left + i * bay, 3.5, 0.126, 0.07, 7.02, 0.133, 'metal:#dbdbd0')
  k.box(x, 7.113, 0.073, width + 0.157, 0.114, 0.222, lead)
  k.box(x + 2.667, 0.326, 0.191, 2.381, 0.214, 0.106, 'enamel:#d4ad66')
  rainPipe(k, left + 0.42, h - 0.136, 7.188)
  louvres(k, -3.467, 11.524, 0.036, 1.562, 1.421, 17, flash)
  lights(k, 0.419, 11.524, 1.745, 1.476, 0, 0, 'glass:#45555e')
  const start = left + width + 0.165,
    end = w / 2 + 0.014
  const center = (start + end) / 2,
    span = end - start
  k.box(center, h / 2, 0.034, span, h, 0.197, 'metal:#81929d')
  panel(k, center, h / 2, 0.145, 0.021, h, '#4d5a62')
  for (let i = 1; i < 17; i++) panel(k, center, (i * h) / 17, 0.143, span, 0.022, '#4d5a62')
  k.box(center, h, 0.072, span + 0.146, 0.11, 0.226, zinc)
}

function highRoof(k: Kit, p: Vec2[], h: number) {
  // The 1 m roof grid steps up at the old sorting office. The return
  // behind the exchange follows the short recess in the southern wall.
  const high = postOfficeRoof
  const corner: Vec2 = [297.116, -41.638]
  const ring = [p[10], p[9], corner, p[2], p[1], p[0]]
  const atHeight = ([x, z]: Vec2): [number, number, number] => [x, high, z]
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i],
      b = ring[(i + 1) % ring.length],
      w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, (high + h) / 2, i === 5 ? -0.104 : -0.078, w + 0.027, high - h, 0.205, whites)
      k.box(0, high - 0.158, 0.008, w + 0.084, 0.137, 0.183, 'stone:#bdb4a7')
      k.box(0, high, -0.046, w + 0.155, 0.103, 0.313, flash)
    })
    if (i < ring.length - 2) k.tri(atHeight(p[0]), atHeight(a), atHeight(b), deck)
  }
  const [a, b] = ring
  k.at((a[0] + b[0]) / 2, high, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(4.366, 0.901, -2.234, 1.413, 1.823, 2.564, whites)
    k.box(4.366, 1.832, -2.234, 1.572, 0.137, 2.732, flash)
    k.box(-0.092, 0.473, -6.569, 4.086, 0.993, 3.034, zinc)
    k.box(-0.092, 1.01, -6.569, 4.181, 0.113, 3.161, flash)
  })
}

export default {
  id: 'w375384962',
  name: 'Post Office Terrace service court',
  view: [305.871, -62.299, 291.12, -55.65, 7.242],
  wall: 'stock:#e7c8b4',
  eaves: 14.5,
  roofRise: 0,
  roof: deck,
  facade(k, { w, h, x, z }) {
    if (x > 305) return true // party wall with the bank
    if (z > -40 && x > 290) {
      // A narrow gap separates the pale return from the Grand Arcade.
      k.box(0, h / 2, -0.078, w, h, 0.205, whites)
      k.box(0, 0.304, 0.011, w, 0.644, 0.115, 'stock:#b3a18d')
      rainPipe(k, w / 2 - 0.421, postOfficeRoof - 0.253)
      if (w > 18) louvres(k, -4.779, 3.614, 0.054, 1.46, 0.819, 11, flash)
    } else if (x > 298) postOffice(k, w, h)
    else {
      k.box(0, h - 0.04, -0.056, w + 0.102, 0.101, 0.248, flash)
      if (x > 289) ventStack(k, h)
      else if (w < 6) {
        if (w > 5) louvres(k, 0.651, 11.621, 0.052, 1.441, 1.209, 13, zinc)
      } else if (z < -65) lane(k, w, h)
      else if (w > 30) {
        // Narrow service passage along the Grand Arcade wall.
        k.box(0, 0.272, 0.031, w, 0.561, 0.089, 'stock:#ae896d')
        for (const u of [-13.95, -1.09, 14.416]) rainPipe(k, u, h - 0.189)
        for (const u of [-9.55, 7.147]) louvres(k, u, 3.481, 0.036, 1.687, 1.274, 16, flash)
      } else rainPipe(k, 0.371, h - 0.189)
    }
    return true
  },
  extra(k, building, h) {
    highRoof(k, building.points, h)
  },
} satisfies BuildingDetail
