import type { Kit } from '../kit'
import { glazed, sheet, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// D11 B012. The public Lane faces the zinc-clad north wall with
// a glazed lantern, opposite the three pairs of garden doors.
// Finish and dimensions from the residents' gallery and EA TL4560.
const brick = 'stock:#a9bbd5:#5e544a:1',
  zinc = 'metal:#91979d',
  joint = 'metal:#525759',
  oak = 'weatheredOak:#cba875',
  steel = 'metal:#c5c6c1',
  sash = 'enamel:#25272b'
const pitch = Math.atan2(3, 17.7)
const height = 6.635,
  floor = 3.23,
  balcony = 1.43,
  end = 17.952

function railing(k: Kit, x: number, z: number, w: number) {
  for (const y of [3.46, 4.407]) k.box(x, y, z, w, 0.054, 0.064, y === 3.46 ? steel : oak)
  const count = Math.round(w / 0.136)
  for (let i = 0; i <= count; i++) k.box(x + w * (i / count - 0.5), 3.909, z, 0.022, 1.014, 0.022, steel)
}

// The ceiling and lights are visible through the garden doors.
// The double-height space is a residents' room and remains closed.
function hall(k: Kit) {
  k.box(5.189, -0.014, -4.875, 10.31, 0.102, 9.786, 'flags:#e2ded5')
  k.box(5.54, 6.47, -4.919, 9.43, 0.111, 9.81, oak)
  for (const x of [0.88, 10.22]) {
    const s = x < 1 ? 1 : -1
    k.box(x, 1.56, -4.911, 0.119, 3.33, 9.625, oak)
    k.box(x, 4.744, -4.911, 0.146, 3.326, 9.626, '#86cfd3')
    k.box(x + s * 0.625, 3.414, -4.889, 1.222, 0.182, 9.548, oak)
    k.box(x + s * 1.211, 4.047, -4.833, 0.112, 1.142, 9.528, '#54727b')
    for (let i = 0; i < 3; i++) k.box(x + s * 1.169, 3.313, -1.8 - i * 3, 0.082, 0.057, 1.662, 'light:#fff4db')
  }
  k.box(5.219, 1.502, -9.702, 10.18, 3.282, 0.115, oak)
  k.box(5.54, 4.83, -9.702, 9.43, 3.41, 0.115, '#86cfd3')
  for (const z of [-2.61, -5.9]) {
    k.cyl(5.262, 5.767, z, 0.013, 0.013, 1.312, sash, 6)
    k.cyl(5.262, 5.128, z, 0.457, 0.477, 0.124, 'light:#fffdeb', 18)
  }
  for (const z of [-2.66, -5.531]) {
    k.box(5.013, 0.801, z, 2.63, 0.079, 1.117, 'weatheredOak:#a97948')
    for (const s of [-1, 1]) {
      for (const side of [-1, 1]) {
        k.box(5.013 + side * 1.132, 0.417, z + s * 0.444, 0.081, 0.754, 0.081, oak)
        k.box(5.013 + side * 1.132, 0.264, z + s * 0.833, 0.089, 0.467, 0.238, oak)
      }
      k.box(5.013, 0.507, z + s * 0.833, 2.615, 0.066, 0.381, oak)
    }
  }
  // Exposed brick hearth and the stove by the seating.
  k.box(9.519, 1.616, -5.73, 1.27, 3.225, 1.823, brick)
  k.box(8.71, 0.521, -5.73, 0.436, 0.956, 0.739, sash)
  k.cyl(8.731, 2.151, -5.73, 0.094, 0.094, 2.334, sash, 8)
  k.box(1.849, 0.29, -3.34, 1.043, 0.561, 2.243, '#926440')
  k.box(1.481, 0.702, -3.34, 0.322, 0.51, 2.243, '#906340')
}

function doors(k: Kit) {
  let edge = 0
  for (const x of [2.716, 5.119, 7.502]) {
    const l = x - 0.877,
      r = x + 0.877
    k.box((edge + l) / 2, 1.038, -0.069, l - edge, 2.651, 0.138, brick)
    k.box(x, -0.109, -0.064, 1.762, 0.296, 0.15, brick)
    for (const dx of [-0.837, 0, 0.837]) k.box(x + dx, 1.233, -0.113, 0.072, 2.375, 0.124, sash)
    for (const y of [0.078, 2.331]) k.box(x, y, -0.113, 1.722, 0.072, 0.124, sash)
    panel(k, x, 1.212, -0.114, 1.671, 2.264, 'plateGlass:#bac5c1')
    k.box(x + 0.104, 1.089, -0.01, 0.026, 0.264, 0.093, steel)
    edge = r
  }
  k.box((edge + end) / 2, 1.038, -0.069, end - edge, 2.651, 0.138, brick)
  k.box(end / 2, 2.787, -0.08, end, 0.887, 0.16, brick)
  for (const x of [10.126, 15.205])
    glazed(k, x, 0.867, 1.564, 1.447, { frame: sash, glass: 'glass:#434b50', sill: '' })
  // The capping and slender posts belong to the balcony above.
  for (const x of [1.472, 3.87, 6.292, 8.634]) k.box(x, 1.551, balcony - 0.121, 0.062, 3.408, 0.061, steel)
  k.box(5.083, 3.218, balcony / 2, 7.634, 0.199, balcony, steel)
  railing(k, 5.083, balcony, 7.568)
  for (const x of [1.299, 8.867]) k.at(x, 0, balcony / 2, Math.PI / 2, () => railing(k, 0, 0, balcony))
  k.box(15.519, 3.201, -0.974, 4.878, 0.147, 1.96, steel)
  railing(k, 15.477, -0.049, 4.847)
}

function standingSeams(k: Kit, left: number, right: number) {
  const w = right - left
  k.box((left + right) / 2, (floor + height) / 2, -0.076, w, height - floor, 0.152, zinc)
  for (let x = left + 0.106; x < right; x += 0.414) {
    const h = height - floor
    k.box(x, floor + h / 2, 0.021, 0.025, h, 0.057, joint)
  }
}

function lantern(k: Kit) {
  const a = 14.224 - 4.328,
    b = 14.224 - 2.014,
    h = 7.519
  // The upper volume steps back from the edge of the ground floor.
  standingSeams(k, 0.053, a)
  standingSeams(k, b, 13.569)
  k.box((a + b) / 2, 3.709, -0.081, b - a, 0.961, 0.161, zinc)
  k.box((a + b) / 2, 5.904, -1.395, b - a, 3.139, 0.103, '#4a8989')
  k.box((a + b) / 2, 4.369, -0.706, b - a, 0.109, 1.411, '#68c7c5')
  for (const x of [a, b]) {
    k.box(x, h - 0.033, -0.611, 0.044, 0.067, 1.247, sash)
    k.box(x, 7.06, -0.613, 0.014, 0.912, 1.237, 'plateGlass:#9ccacc')
    k.box(x, (h + 4.168) / 2, 0.017, 0.053, h - 4.168, 0.074, sash)
  }
  k.box((a + b) / 2, h - 0.033, 0, b - a, 0.066, 0.055, sash)
  k.box((a + b) / 2, 4.166, 0, b - a, 0.068, 0.081, steel)
  k.box((a + b) / 2, h, -0.613, b - a, 0.021, 1.232, 'plateGlass:#a1d6db')
  panel(k, (a + b) / 2, (h + 4.197) / 2, -0.021, b - a, h - 4.197, 'plateGlass:#77babd')
}

function north(k: Kit) {
  k.box(7.106, 1.469, 11.514, 14.198, 3.531, 0.196, brick)
  k.at(0, 0, 11.61, 0, () => lantern(k))
  for (const [x, y, w, h] of [
    [5.31, 0.685, 0.744, 1.796],
    [8.872, 3.358, 1.583, 2.279],
    [13.16, 3.874, 0.738, 1.476],
  ])
    k.at(14.224 - x, 0, 11.693, 0, () =>
      glazed(k, 0, y, w, h, { frame: sash, lights: w > 1 ? 2 : 1, sill: '', glass: 'glass:#304349' })
    )
}

export default {
  id: 'w647065055',
  name: 'Common House, Marmalade Lane',
  view: [675.671, -3487.66, 679.42, -3478.49, 3.36],
  mass(k) {
    k.at(673.7, 0, -3465.8, pitch, () => {
      hall(k)
      doors(k)
      k.at(14.224, 0, 0, Math.PI, () => north(k))
      k.at(0.022, 0, -5.821, -Math.PI / 2, () => {
        k.box(0, 1.468, -0.08, 11.644, 3.527, 0.16, brick)
        for (const x of [-3.732, 0.358, 3.132])
          glazed(k, x, 0.707, 0.888, 1.665, { frame: sash, lights: 1, sill: '' })
        k.at(0, 0, -0.643, 0, () => standingSeams(k, -5.821, 5.821))
      })
      k.box(0.359, floor, -5.802, 0.793, 0.157, 11.635, steel)
      k.box(0.743, 1.522, -11.684, 0.077, 3.418, 0.081, steel)
      k.box(0.743, 5.011, -11.72, 0.079, 3.416, 0.081, steel)
      standingSeams(k, 0.654, 13.117)
      for (const [x, y, w, h] of [
        [4.034, 3.902, 3.313, 1.977],
        [7.27, 3.412, 1.799, 2.428],
        [10.514, 4.567, 1.553, 1.377],
      ])
        k.at(x, 0, 0.055, 0, () =>
          glazed(k, 0, y, w, h, { frame: sash, lights: x < 5 ? 3 : 2, glass: 'glass:#506470', sill: steel })
        )
      k.box(15.174, 4.897, -1.951, 4.26, 3.34, 0.106, 'ribbedMetal:#723e43')
      k.box(13.056, 4.884, -0.965, 0.133, 3.387, 1.944, zinc)
      // The east end follows the splay of the apartment block.
      const lower: P3[] = [
        [17.952, -0.31, 0],
        [14.201, -0.31, -11.61],
        [14.201, floor, -11.61],
        [17.952, floor, 0],
      ]
      sheet(k, lower, brick)
      sheet(
        k,
        [
          [17.316, floor, -1.932],
          [14.201, floor, -11.61],
          [14.201, height, -11.61],
          [17.316, height, -1.932],
        ],
        '#764347'
      )
      sheet(
        k,
        [
          [0.644, height, 0],
          [13.126, height, 0],
          [13.126, height, -1.927],
          [0.644, height, -1.927],
        ],
        'metal:#808589'
      )
      sheet(
        k,
        [
          [0.644, height, -1.927],
          [17.321, height, -1.927],
          [14.212, height, -11.616],
          [0.644, height, -11.616],
        ],
        'metal:#808589'
      )
    })
    return true
  },
} satisfies BuildingDetail
