import type { Kit } from '../kit'
import { downpipe, strip } from './freeSchoolCourts'
import type { BuildingDetail } from './types'

// The small jettied house facing St Bene't's churchyard, between the
// taller corner range and the stone Rayleigh Wing.
const lime = 'plaster:#fffcf4'
const batten = '#ebe5d6'
const black = 'enamel:#252428'
const putty = '#f2eee1'
const brass = 'metal:#c7a46c'
const tiles = 'slate:#c38f76'
const ridge = 11.282

function windowFrame(k: Kit, y: number, w: number, h: number, attic = false) {
  k.box(0, y, 0.037, w + 0.174, h + 0.157, 0.132, black)
  k.box(0, y, 0.104, w, h, 0.036, putty)
  k.box(0, y, 0.122, w - 0.084, h - 0.091, 0.027, 'glass:#656d75')
  for (const x of [-w / 4, 0, w / 4]) strip(k, x, y, 0.144, attic && x === 0 ? 0.057 : 0.023, h - 0.056, putty)
  const rows = attic ? 3 : 4
  for (let j = 1; j < rows; j++) strip(k, 0, y + h * (j / rows - 0.5), 0.148, w - 0.067, 0.027, putty)
  if (!attic) k.box(0, y, 0.151, w, 0.058, 0.034, putty)
  k.box(0, y - h / 2 - 0.077, 0.086, w + 0.226, 0.082, 0.206, black)
}

function streetDoor(k: Kit) {
  k.box(0, 1.114, 0.036, 1.064, 2.26, 0.126, black)
  k.box(0, 1.068, 0.112, 0.863, 2.111, 0.059, 'enamel:#353336')
  for (const s of [-1, 1]) {
    const x = 0.201 * s
    for (const [y, h] of [
      [1.904, 0.245],
      [1.311, 0.747],
      [0.431, 0.578],
    ]) {
      k.box(x, y, 0.148, 0.329, h, 0.04, '#131313')
      k.box(x, y, 0.168, 0.274, h - 0.049, 0.02, y < 1 ? 'enamel:#464345' : 'glass:#918f82')
    }
    k.box(0.472 * s, 1.087, 0.136, 0.043, 2.177, 0.044, black)
  }
  k.sign(0, 1.734, 0.149, 0.052, 0.077, '3', '#353336', '#dec689', 0, { border: false })
  k.box(0, 0.829, 0.154, 0.218, 0.077, 0.046, 'metal:#b7b19f')
  k.box(0, 0.832, 0.179, 0.172, 0.022, 0.014, '#474543')
  k.box(-0.392, 0.822, 0.172, 0.049, 0.158, 0.056, brass)
  k.box(-0.34, 0.827, 0.214, 0.132, 0.032, 0.049, brass)
  k.box(0, 2.279, 0.088, 0.453, 0.155, 0.183, black)
  k.box(0, 2.267, 0.166, 0.375, 0.124, 0.094, '#e7d9bb')
  for (let i = -2; i <= 2; i++) k.box(i * 0.071, 2.263, 0.218, 0.012, 0.125, 0.012, black)
  k.box(0, 0.018, 0.064, 1.067, 0.046, 0.301, 'stone:#a8a08f')
}

// The cross gable faces over the small return towards Bene't Street.
// The main ridge runs the entire depth of the plot, including the jetties.
function pitch(k: Kit, w: number, base: number, peak: number, d: number) {
  const angle = Math.atan2(peak - base, w / 2)
  const span = Math.hypot(peak - base, w / 2)
  for (const s of [-1, 1])
    k.box((s * w) / 4, (base + peak) / 2, -d / 2, span + 0.163, 0.119, d + 0.186, tiles, 0, 0, -s * angle)
  k.box(0, peak + 0.048, -d / 2, 0.126, 0.124, d + 0.182, 'slate:#b0846a')
}

function roof(k: Kit, w: number, h: number) {
  k.at(0, 0, 0.531, 0, () => pitch(k, w, h, ridge, 12.111))
  k.at(-w / 2 + 0.126, 0, -2.029, -Math.PI / 2, () => {
    k.box(0, h + 0.907, -1.013, 2.235, 1.864, 2.064, lime)
    k.tri([-1.118, h + 1.83, 0], [1.118, h + 1.83, 0], [0, 11.041, 0], lime)
    pitch(k, 2.236, h + 1.83, 11.041, 2.061)
    k.box(0, h + 1.038, 0.035, 0.081, 1.421, 0.069, batten)
    k.box(0, h + 1.671, 0.041, 2.113, 0.086, 0.055, batten)
  })
}

function jetty(k: Kit, w: number, base: number, top: number, projection: number) {
  k.box(0, (base + top) / 2, projection / 2, w, top - base, projection, lime)
  k.box(0, base, projection / 2, w + 0.052, 0.102, projection + 0.063, black)
  k.at(0, 0, projection, 0, () => {
    for (const x of [-w / 2 + 0.072, -0.737, 0.737, w / 2 - 0.072])
      k.box(x, (base + top) / 2, 0.011, 0.083, top - base - 0.066, 0.044, batten)
    for (const y of [base + 0.115, base + 0.449, top - 0.052]) k.box(0, y, 0.012, w, 0.085, 0.037, batten)
    if (base < 4) for (const s of [-1, 1]) k.box(s * 1.541, base + 0.284, 0.016, 0.083, 0.344, 0.048, batten)
    windowFrame(k, (base + top) / 2 + 0.141, 1.155, 1.877)
  })
}

export default {
  id: 'w134521109',
  name: '3 Free School Lane',
  view: [64.033, 19.885, 68.666, 18.369, 4.434],
  wall: lime,
  eaves: 7.981,
  roofRise: 0,
  roof: tiles,
  facade(k, { w, h, x }) {
    if (w > 5) return true
    const front = x < 71
    if (front) {
      roof(k, w, h)
      jetty(k, w, 2.455, 5.192, 0.273)
      jetty(k, w, 5.192, h, 0.533)
      k.box(0, 0.09, 0.039, w, 0.222, 0.111, black)
      downpipe(k, -2.245, 2.423, black)
      windowFrame(k, 1.54, 1.199, 1.254)
      k.at(1.626, 0, 0, 0, () => streetDoor(k))
    } else {
      for (const y of [1.495, 3.816, 6.572]) windowFrame(k, y, 1.052, 1.453)
      downpipe(k, 2.144, h)
    }
    k.at(0, 0, front ? 0.533 : 0, 0, () => {
      k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, ridge, 0], lime)
      if (front) {
        for (const s of [-1, 1]) {
          k.box(0.699 * s, 9.069, 0.014, 0.081, 2.129, 0.039, batten)
          k.box(1.181 * s, 9.589, 0.033, 3.903, 0.103, 0.054, batten, 0, 0, -s * 0.948)
        }
        k.box(0, 8.429, 0.016, 1.352, 0.074, 0.045, batten)
      }
      windowFrame(k, 9.193, 0.932, 0.882, true)
    })
    return true
  },
} satisfies BuildingDetail
