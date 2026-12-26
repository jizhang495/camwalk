import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { crown, hip, lights } from './christsThirdCourt'
import type { BuildingDetail } from './types'

// https://historicengland.org.uk/listing/the-list/list-entry/1125547
// https://www.christs.cam.ac.uk/sites/default/files/inline-images/Christ%27s%20Third%20Court%202.jpg
// https://www.christs.cam.ac.uk/sites/default/files/inline-images/Christ%27s%20New%20Court%2020.jpg

const ashlar = 'portland:#dec39b'
const pale = 'portland:#e8d0a8'
const ledge = 'stone:#ad926b'
const under = 'stone:#80674a'
const slate = 'slate:#777675'
const lead = 'metal:#717372'
const copper = 'metal:#709d8c'
const joinery = '#e8e5dc'
const well = '#4d4133'

// One transom and either two or three casements. Each of the first-floor
// openings above a staircase is half a level higher than those beside it.
function mullions(k: Kit, x: number, y: number, h: number, n = 2) {
  const w = n * 0.747
  panel(k, x, y + 0.042, 0.055, w + 0.175, h + 0.186, well)
  k.box(x, y - h / 2 - 0.059, 0.092, w + 0.366, 0.117, 0.239, ledge)
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * 0.747
    lights(k, u, y, 0.079, 0.68, h, 2, h < 1.58 ? 3 : 5, i ? 'glass:#495361' : 'glass:#3a4451')
    if (i) k.box(u - 0.374, y, 0.09, 0.08, h + 0.048, 0.099, pale)
  }
  if (h > 1.58) k.box(x, y + h * 0.102, 0.104, w + 0.034, 0.093, 0.112, pale)
}

function gibbs(k: Kit, x: number, n = 2) {
  const w = 0.747 * n
  mullions(k, x, 2.34, 1.83, n)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.149)
    k.box(u, 2.34, 0.068, 0.194, 2.009, 0.112, ledge)
    for (let j = 0; j < 4; j++) panel(k, u, 1.552 + j * 0.526, 0.14, 0.349, 0.24, pale)
  }
  for (let i = 0; i <= n; i++) {
    const a = (i - n / 2) * 0.592
    k.box(x + a, 3.449, 0.109, 0.235, 0.669, 0.184, pale, 0, 0, -a * 0.385)
  }
}

// A small shield under a crown, framed by curls. Individual arms are
// deliberately left indistinct in the three carved panels.
function crest(k: Kit, x: number, y: number) {
  panel(k, x, y, 0.051, 1.93, 1.326, ledge)
  k.box(x, y - 0.021, 0.101, 0.66, 0.692, 0.14, ashlar)
  k.tri([x - 0.33, y - 0.35, 0.18], [x, y - 0.543, 0.18], [x + 0.33, y - 0.35, 0.18], ashlar)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      k.box(
        x + s * (0.595 + 0.15 * Math.sin(j)),
        y - 0.441 + j * 0.302,
        0.13,
        0.28,
        0.138,
        0.173,
        pale,
        0,
        0,
        s * (j % 2 ? 0.71 : -0.6)
      )
    }
  }
  k.box(x, y + 0.355, 0.123, 0.83, 0.105, 0.236, under)
  k.cyl(x, y + 0.49, 0.136, 0.309, 0.228, 0.166, pale, 7)
  k.ball(x, y + 0.65, 0.135, 0.1, 0.152, 0.101, ledge)
}

function door(k: Kit, x: number, main: boolean) {
  k.box(x, 0.088, 0.094, 2.02, 0.176, 0.265, 'stone:#af9f87')
  panel(k, x, 1.453, 0.054, 1.593, 2.66, well)
  panel(k, x, 1.416, 0.078, 1.287, 2.49, '#211d1b')
  for (const s of [-1, 1]) {
    panel(k, x + s * 0.306, 1.367, 0.086, 0.582, 2.376, '#342921')
    for (const y of [0.66, 1.884]) panel(k, x + s * 0.306, y, 0.095, 0.456, y < 1 ? 0.757 : 1.31, '#261e19')
    k.box(x + s * 0.769, 1.412, 0.117, 0.222, 2.648, 0.197, pale)
    k.box(x + s * 0.768, 2.706, 0.144, 0.344, 0.143, 0.202, ledge)
    if (main) k.cyl(x + s * 0.985, 1.422, 0.109, 0.114, 0.136, 2.522, pale, 9)
  }
  k.box(x, 2.826, 0.119, 2.035, 0.19, 0.295, ledge)
  k.box(x, 2.974, 0.14, 2.224, 0.122, 0.421, pale)
  if (main) {
    crown(k, x, 3.032, 0.095, 1.17, 0.732, under)
    crown(k, x, 3.032, 0.108, 1.05, 0.586, pale)
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * Math.PI) / 8
      k.box(
        x + 1.128 * Math.cos(a),
        3.025 + 0.696 * Math.sin(a),
        0.115,
        0.162,
        0.43,
        0.249,
        ledge,
        0,
        0,
        Math.atan2(1.128 * Math.sin(a), 0.696 * Math.cos(a))
      )
    }
    k.ball(x, 3.328, 0.212, 0.211, 0.316, 0.159, ashlar)
  } else {
    k.box(x, 3.235, 0.215, 0.166, 0.335, 0.152, lead)
    panel(k, x, 3.238, 0.294, 0.116, 0.195, '#e7d6ae')
  }
}

function attic(k: Kit, x: number, h: number, rounded: boolean) {
  // Each attic light sits directly above a gap in the stone parapet.
  panel(k, x, h - 0.45, 0.049, 1.456, 0.691, well)
  for (let j = -2; j <= 2; j++) {
    const u = x + j * 0.268
    panel(k, u, h - 0.461, 0.061, 0.079, 0.653, pale)
    panel(k, u, h - 0.473, 0.069, 0.164, 0.234, pale)
  }
  k.box(x, h + 0.61, -1.141, 1.681, 1.238, 2.104, slate)
  lights(k, x, h + 0.615, -0.068, 1.48, 1.178, 4, 3)
  k.box(x, h + 1.261, -0.828, 1.741, 0.112, 1.609, joinery)
  const y = h + 1.315
  if (rounded) {
    crown(k, x, y, -0.053, 0.9, 0.74, lead)
    crown(k, x, y, -0.034, 0.852, 0.678, joinery)
  } else {
    k.tri([x - 0.888, y, -0.035], [x + 0.888, y, -0.035], [x, y + 0.78, -0.035], joinery)
    for (const s of [-1, 1]) k.box(x + s * 0.45, y + 0.376, -0.032, 1.23, 0.078, 0.136, lead, 0, 0, -s * 0.704)
  }
}

function quoin(k: Kit, x: number, h: number) {
  k.box(x, h / 2, 0.086, 1.245, h, 0.175, ashlar)
  for (const y of [3.82, 4.03, h - 1.544, h - 1.226])
    k.box(x, y, 0.128, 1.464, 0.187, 0.224, y > 5 ? ledge : pale)
  for (let j = 0; j < 3; j++) panel(k, x + (j - 1) * 0.354, h - 1.436, 0.251, 0.208, 0.162, pale)
}

function south(k: Kit, w: number, h: number) {
  k.box(0, h / 2, 0.009, w, h, 0.062, ashlar)
  k.box(0, 0.226, 0.048, w, 0.465, 0.099, ledge)
  k.box(0, 3.896, 0.062, w, 0.207, 0.148, pale)
  panel(k, 0, 3.771, 0.059, w, 0.066, under)
  k.box(0, h - 1.187, 0.135, w + 0.218, 0.125, 0.399, under)
  k.box(0, h - 0.986, 0.105, w + 0.268, 0.262, 0.41, ledge)
  k.box(0, h - 0.029, 0.056, w + 0.169, 0.134, 0.248, lead)
  for (const s of [-1, 1]) quoin(k, s * (w / 2 - 0.607), h - 0.063)
  for (let j = -4; j <= 4; j++) {
    const x = (j * w) / 10
    if (j % 3 === 0) {
      door(k, x, j === 0)
      mullions(k, x, 4.794, 1.136)
      mullions(k, x, 7.484, 2.084)
      crest(k, x, 9.446)
      k.box(x, 6.232, 0.102, 1.67, 0.285, 0.247, ledge)
    } else {
      gibbs(k, x)
      mullions(k, x, 5.836, 2.128)
      k.box(x, 7.053, 0.12, 1.893, 0.235, 0.284, ledge)
      k.box(x, 7.205, 0.14, 2.025, 0.102, 0.363, pale)
      mullions(k, x, 9.027, 1.54)
    }
    attic(k, x, h, j % 2 !== 0)
  }
  k.at(0, h, 0, 0, () => hip(k, w, 10.18, 4.42, 3.619, slate))
  for (const x of [-14.758, -4.69, 5.276, 13.543]) {
    const across = x > 10
    k.box(x, h + 3.592, -5.422, across ? 2.416 : 1.046, 4.084, across ? 1.002 : 3.128, ashlar)
    k.box(x, h + 5.642, -5.422, across ? 2.618 : 1.245, 0.194, across ? 1.194 : 3.316, ledge)
  }
}

// A separate, canted west range contains the broader reading-room lights.
// Its square lantern stands on a balustraded platform above the arched attic.
function lantern(k: Kit) {
  k.box(0, 0, 0, 4.466, 0.262, 4.466, 'stone:#b5ac9b')
  k.box(0, 1.689, 0, 1.423, 3.36, 1.423, copper)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (Math.PI * i) / 2, () => {
      k.box(0, 1.021, 2.105, 4.327, 0.124, 0.165, 'metal:#8d9b98')
      for (let j = -5; j <= 5; j++) k.box(j * 0.388, 0.541, 2.106, 0.094, 0.87, 0.108, 'metal:#afb8ad')
      lights(k, 0, 2.273, 0.73, 1.118, 1.87, 4, 7, 'glass:#5b6a71', '#3c5c58')
      k.box(0.72, 2.272, 0.718, 0.199, 2.208, 0.211, copper)
    })
  for (const y of [1.133, 3.365]) k.box(0, y, 0, 1.918, 0.19, 1.918, copper)
  k.cyl(0, 3.596, 0, 0.368, 1.425, 0.384, copper, 4, 0, Math.PI / 4)
  k.box(0, 3.878, 0, 0.455, 0.379, 0.455, copper)
  k.cyl(0, 4.143, 0, 0.264, 0.38, 0.18, copper, 4, 0, Math.PI / 4)
  k.rod(0, 4.113, 0, 0, 6.299, 0, 0.035, '#444039')
  k.ball(0, 4.586, 0, 0.159, 0.224, 0.159, 'metal:#937442')
  k.rod(-0.514, 5.269, 0, 0.514, 5.269, 0, 0.027, lead)
  k.tri([0.393, 5.094, 0], [0.701, 5.257, 0], [0.393, 5.405, 0], 'metal:#ad8b46')
}

function westWing(k: Kit, w: number, h: number) {
  const tx = -2.311,
    top = h + 1.82
  // Lap the west corner so the edge clears the underlying brick return.
  k.box(-0.011, h / 2, 0.011, w + 0.022, h, 0.065, ashlar)
  k.box(tx, (h + top) / 2, -4.955, 8.177, top - h, 10.064, ashlar)
  for (const y of [0.48, 3.949, 10.446, 12.544, top - 0.078]) k.box(tx, y, 0.098, 8.318, 0.237, 0.309, ledge)
  for (const s of [-1, 1]) {
    const x = tx + s * 1.598
    gibbs(k, x, 3)
    mullions(k, x, 6.178, 2.38, 3)
    mullions(k, x, 9.189, 1.49, 3)
    k.box(x, 7.582, 0.126, 2.736, 0.191, 0.269, ledge)
    const pier = tx + s * 3.417
    quoin(k, pier, top - 0.227)
    for (let j = 0; j < 5; j++) k.box(pier, 0.91 + j * 0.587, 0.159, 1.383, 0.245, 0.158, pale)
  }
  // Recessed link at the bend with a bull's-eye above its door.
  const link = 3.934
  door(k, link, false)
  for (const y of [6.044, 9.338]) mullions(k, link, y, y > 8 ? 1.569 : 2.033)
  k.cyl(link, 4.094, 0.073, 0.616, 0.616, 0.116, ledge, 16, Math.PI / 2)
  k.cyl(link, 4.094, 0.153, 0.454, 0.454, 0.103, 'glass:#272629', 16, Math.PI / 2)
  k.at(link, h, 0, 0, () => hip(k, 5.591, 10.034, 2.89, 0.448, slate))
  k.box(link, h + 0.611, -1.214, 1.7, 1.254, 2.244, slate)
  k.box(link, h + 1.254, -1.195, 1.793, 0.092, 2.391, lead)
  lights(k, link, h + 0.62, -0.073, 1.528, 1.118, 4, 3)
  k.at(tx, top, 0, 0, () => hip(k, 8.158, 10.013, 3.462, 3.903, slate))
  const y = top + 0.633
  k.box(tx, top + 2.14, -5.007, 4.192, 2.401, 4.192, slate)
  k.box(tx, top + 0.311, -0.606, 5.968, 0.674, 1.286, slate)
  for (let i = 0; i < 5; i++)
    k.box(tx, y + 0.127 + i * 0.241, -1.543, 5.727 * Math.sqrt(1 - ((i + 1) / 5.71) ** 2), 0.249, 3.083, slate)
  crown(k, tx, y, 0.064, 3.026, 1.408, joinery)
  crown(k, tx, y, 0.085, 2.827, 1.25, 'glass:#445363')
  lights(k, tx, top + 0.295, 0.065, 5.715, 0.669, 9, 2)
  for (let j = -4; j <= 4; j++) {
    const dy = Math.sqrt(1 - (j / 4.55) ** 2) * 1.246
    panel(k, tx + j * 0.622, y + dy / 2, 0.098, 0.064, dy, joinery)
  }
  panel(k, tx, y + 0.471, 0.116, 5.29, 0.057, joinery)
  k.at(tx, top + 3.355, -5.007, 0, () => lantern(k))
}

function rearLight(k: Kit, x: number, y: number, slim = false) {
  const w = slim ? 0.648 : 1.167,
    h = slim ? 1.707 : 2.03
  crown(k, x, y + h / 2, 0.026, w / 2, 0.437, joinery)
  lights(k, x, y, 0.025, w, h, slim ? 1 : 3, 4)
  k.box(x, y - h / 2 - 0.044, 0.039, w + 0.162, 0.097, 0.139, 'stone:#b6b2a3')
}

export default {
  id: 'w147487979',
  name: 'Stevenson Building and the Third Court lantern',
  view: [340.015, -253.606, 345.006, -281.219, 7.47],
  wall: 'brick:#a96851',
  roof: slate,
  eaves: 12.04,
  roofRise: 0,
  facade(k, { w, h, x, z, yaw }) {
    if (w > 34) south(k, w, h)
    else if (z > -286 && w > 12 && w < 13) westWing(k, w, h)
    else if (x < 315) {
      // The 2016 Hobson Street view through the college gates shows a
      // mostly blind end wall with a red-brick return at the north corner.
      k.box(0.257, h / 2, 0.016, w - 0.514, h, 0.056, 'stock:#e3d2af')
      k.box(0, h + 1.756, 0.074, w + 0.212, 0.147, 0.228, ledge)
      k.box(w / 2 - 0.512, h / 2, 0.111, 0.091, h, 0.095, lead)
    } else {
      if (w < 3) return true
      const north = Math.cos(yaw) < -0.95
      const long = w > 24
      if (x > 363 && z > -288) {
        k.box(-w / 2 + 1.02, h / 2, 0.018, 2.06, h, 0.067, ashlar)
        k.box(-w / 2 + 1.02, h - 1.113, 0.061, 2.144, 0.287, 0.251, ledge)
      }
      const count = long ? 9 : w > 12 ? 5 : w > 7 ? 3 : 2
      for (let i = 0; i < count; i++) {
        const u = w * ((i + 0.5) / count - 0.5)
        if (x > 363 && z > -288 && i === 0) continue
        for (let j = 0; j < 3; j++) {
          const slim = long && ((i > 0 && i < 4) || (i > 4 && i < 8)) && (j === 2 || (i + j) % 3 !== 1)
          if (long && slim && j === 0 && i % 2 === 0) continue
          rearLight(k, u, 2.03 + j * 3.487, slim)
        }
      }
      k.box(0, h - 0.06, 0.047, w + 0.11, 0.157, 0.201, lead)
      if (north && w > 12) {
        const n = long ? 5 : 3
        for (let i = 0; i < n; i++) {
          const u = (w - 1.397) * ((i + 0.5) / n - 0.5)
          k.box(u, h + 0.709, -1.44, 1.734, 1.457, 2.589, slate)
          k.box(u, h + 1.455, -1.146, 1.829, 0.121, 2.228, lead)
          lights(k, u, h + 0.691, -0.118, 1.473, 1.238, 4, 3)
        }
      }
      if (north && x > 357) k.at(0, h, 0, 0, () => hip(k, w, 6.292, 1.59, 2.183, slate))
    }
    return true
  },
} satisfies BuildingDetail
