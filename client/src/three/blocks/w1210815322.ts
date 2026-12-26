import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { charcoal, cream, rainpipe, sash, sides } from './millLaneJoinery'

// Fawcett's 1886 building and 1893 east bay. The 2008 survey shows the
// west stack, all four shaped gables and the addition plan. Compare the
// restored sashes in Howarth's view from beside Milstein House.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=44
// https://www.greatercambridgeplanning.org/media/1522/historic-core-appraisal-2016-mill-lane.pdf#page=2
// https://www.brick.org.uk/brick-bulletin/pembroke-college
// https://cocksedge.com/case-study/pembroke-college-cambridge-mill-lane-phase-1/
const red = 'brick:#d58e70'
const dress = 'brick:#c16d53'
const coping = 'slate:#7c746e'
const slate = 'slate:#8c8a89'

function dutchGable(k: Kit, x: number, width: number) {
  k.at(x, 0, 0, 0, () => {
    // Stepped shoulders give way to the two concave brick sweeps.
    const half = width / 2
    const profile = [
      [half, 8.661],
      [half, 9.014],
      [half - 0.289, 9.014],
      [half - 0.289, 9.314],
      [1.922, 9.456],
      [1.551, 9.729],
      [1.247, 10.193],
      [1.127, 10.708],
      [0.919, 10.836],
      [0.919, 11.494],
      [0, 12.327],
    ]
    for (const s of sides) {
      for (let i = 1; i < profile.length; i++) {
        const [a, y] = profile[i - 1],
          [b, h] = profile[i]
        const u = s === 1 ? a : -b,
          v = s === 1 ? b : -a
        const ya = s === 1 ? y : h,
          yb = s === 1 ? h : y
        k.tri([0, 8.628, 0.026], [u, ya, 0.026], [v, yb, 0.026], red)
        k.box(
          (u + v) / 2,
          (ya + yb) / 2,
          -0.064,
          Math.hypot(u - v, ya - yb) + 0.04,
          0.105,
          0.429,
          i === 10 ? coping : dress,
          0,
          0,
          Math.atan2(yb - ya, v - u)
        )
      }
      k.box(s * 0.753, 9.945, 0.077, 0.172, 2.684, 0.148, dress)
      k.box(s * 0.955, 10.861, 0.119, 0.341, 0.133, 0.221, dress)
      k.cyl(s * 0.949, 11.087, 0.105, 0.137, 0.137, 0.094, dress, 10, Math.PI / 2)
      k.box(s * 0.48, 11.823, 0.12, 1.429, 0.135, 0.269, dress, 0, 0, -s * 0.723)
    }
    k.box(0, 9.779, 0.069, 0.319, 1.157, 0.118, '#3e302a')
    for (let i = -3; i <= 3; i++) k.box(0, 9.777 + i * 0.141, 0.142, 0.32, 0.053, 0.085, charcoal, 0.21)
    k.box(0, 10.677, 0.094, 2.393, 0.149, 0.196, dress)
    k.box(0, 11.072, 0.039, 1.161, 0.381, 0.119, 'brick:#d88262')
    k.box(0, 11.418, 0.079, 2.201, 0.183, 0.218, dress)
  })
}

function bands(k: Kit, w: number, tall = true) {
  k.box(0, 0.482, 0.014, w, 1.895, 0.069, dress)
  k.box(0, 1.11, 0.043, w, 0.131, 0.137, 'brick:#d4a184')
  k.box(0, 3.976, 0.017, w, 0.339, 0.103, dress)
  k.box(0, 4.202, 0.096, w + 0.063, 0.168, 0.265, 'brick:#a96450')
  k.box(0, 4.371, 0.06, w + 0.024, 0.157, 0.226, dress)
  k.box(0, 4.749, 0.041, w, 0.091, 0.12, 'brick:#b9775a')
  const top = tall ? 8.026 : 7.64
  k.box(0, top, 0.068, w, 0.132, 0.221, dress)
  k.box(0, top + 0.132, 0.047, w + 0.063, 0.092, 0.169, 'brick:#d79c81')
  k.box(0, tall ? 8.64 : 7.903, 0.036, w, 0.147, 0.147, dress)
}

function light(k: Kit, x: number, upper: boolean, segmental = false) {
  const y = upper ? 6.363 : 2.398
  const h = upper ? 2.465 : 2.287
  sash(k, x, y, 1.139, h)
  if (segmental) {
    k.box(x, y + h / 2 + 0.025, 0.079, 1.126, 0.094, 0.114, cream)
    for (const s of sides)
      k.box(x + s * 0.284, y + h / 2 + 0.059, 0.083, 0.591, 0.069, 0.115, cream, 0, 0, -s * 0.105)
  }
}

function basement(k: Kit, x: number) {
  k.box(x, 0.366, 0.069, 1.109, 0.55, 0.114, '#463937')
  for (let i = -3; i <= 3; i++) k.box(x + i * 0.134, 0.372, 0.133, 0.036, 0.49, 0.049, 'metal:#9d9487')
  for (const s of sides) k.box(x + s * 0.289, 0.68, 0.077, 0.629, 0.126, 0.12, dress, 0, 0, -s * 0.12)
}

function streetBay(k: Kit, x: number, w: number, entrance = false) {
  dutchGable(k, x, w - 0.184)
  const pitch = w * 0.286
  for (const s of [-1, 0, 1]) {
    const u = x + s * pitch
    light(k, u, true)
    if (entrance && s === 1) {
      k.box(u, 1.698, 0.059, 1.634, 3.801, 0.123, '#3a302d')
      k.box(u, 1.414, 0.118, 1.178, 3.056, 0.085, '#703f32')
      for (const side of sides) k.box(u + side * 0.274, 1.437, 0.164, 0.453, 2.517, 0.042, '#593428')
      k.box(u, 3.263, 0.122, 1.16, 0.44, 0.057, 'glass:#555e64')
    } else {
      light(k, u, false)
      basement(k, u)
    }
  }
  rainpipe(k, x - w / 2 + 0.118, 8.102)
}

function westStack(k: Kit) {
  k.box(0, 10.045, -0.25, 1.292, 4.086, 0.656, red)
  for (const x of [-0.47, 0, 0.47]) {
    k.box(x, 10.179, 0.089, 0.306, 3.483, 0.23, dress)
    k.cyl(x, 12.238, -0.185, 0.141, 0.162, 0.474, '#bd7857', 8)
  }
  for (const y of [11.611, 11.868]) k.box(0, y, -0.088, 1.524, 0.171, 0.766, dress)
}

export default {
  id: 'w1210815322',
  name: '4 Mill Lane Dutch gables',
  view: [-8.044, 263.861, 5.61, 257.996, 5.534],
  eaves: 7.966,
  roofRise: 0,
  roof: slate,
  wall: red,
  facade(k, { x, z, w }) {
    if (z < 251 && x < 20) {
      bands(k, w)
      if (w < 8) streetBay(k, 0, w - 0.343)
      else {
        streetBay(k, -3.067, 6.081)
        streetBay(k, 3.04, 6.045, true)
      }
    } else if (x < 7) {
      bands(k, w)
      k.at(-3.129, 0, 0, 0, () => westStack(k))
      for (const x of [-0.628, 0.981, 2.902, 4.585, 6.27]) {
        light(k, x, true, true)
        light(k, x, false, true)
      }
      dutchGable(k, 4.58, 5.915)
      basement(k, 2.902)
      for (const x of [-6.202, -1.934, 7.145]) rainpipe(k, x, 8.118)
    } else if (w > 18) {
      // A plainer Chiu Court elevation ends at the mapped entrance.
      k.at(-3.185, 0, 0, 0, () => bands(k, 12.89))
      k.at(6.431, 0, 0, 0, () => bands(k, 6.36, false))
      for (const x of [-4.857, -2.914, -0.923, 1.086]) {
        light(k, x, true)
        light(k, x, false, true)
      }
      for (const x of [4.479, 6.318, 8.194]) sash(k, x, 6.094, 1.139, 2.146)
      for (const x of [4.479, 8.194]) light(k, x, false)
      k.box(6.288, 1.768, 0.064, 1.77, 3.451, 0.122, '#4f362c')
      k.box(6.288, 1.85, 0.126, 1.532, 3.057, 0.077, 'glass:#526061')
      k.box(6.288, 1.844, 0.164, 0.08, 3.14, 0.055, '#805b43')
      k.box(6.288, 2.813, 0.178, 1.581, 0.088, 0.072, '#805b43')
      for (const x of [2.994, 9.32]) rainpipe(k, x, 7.91)
    } else if (x > 25 && w > 4) {
      bands(k, w, false)
      for (const y of [2.172, 5.763]) sash(k, -0.237, y, 1.281, 2.271)
    }
    return true
  },
  extra(k) {
    k.at(17.395, 0, 261.185, 0.404, () => {
      // Three roofs running back from the street meet the transverse
      // west gable. The shallow extension retains its lower parapet.
      k.box(0, 8.284, -10.58, 19.197, 0.854, 9.037, red)
      k.box(-3.212, 8.289, -3.017, 12.831, 0.833, 6.075, red)
      k.box(6.407, 8.293, -3.126, 6.398, 0.709, 5.814, red)
      for (const x of [-6.134, 0.404, 6.506]) {
        const run = x < 0 ? 3.469 : 3.071
        const r = Math.atan2(2.845, run)
        const d = x > 3 ? 14.785 : 9.402
        for (const s of sides)
          k.box(
            x + (s * run) / 2,
            10.038,
            -15.041 + d / 2,
            Math.hypot(run, 2.845),
            0.138,
            d,
            slate,
            0,
            0,
            -s * r
          )
        k.box(x, 11.482, -15.041 + d / 2, 0.169, 0.14, d, '#ad7059')
        // Close the end behind each shaped gable, including the ridges
        // visible beyond the transverse roof from Chiu Court.
        const end = -15.102 + d
        k.tri([x - run, 8.596, end], [x + run, 8.596, end], [x, 11.469, end], red)
        k.tri([x + run, 8.596, -14.98], [x - run, 8.596, -14.98], [x, 11.469, -14.98], red)
      }
      for (const s of sides) k.box(-3.204, 10.037, -3.035 + s * 1.463, 12.83, 0.137, 4.146, slate, s * 0.773)
      k.box(-3.199, 11.484, -3.035, 12.837, 0.141, 0.17, '#ae7258')
      for (const s of sides) {
        const x = -3.204 + s * 6.355
        k.tri([x, 8.596, -3.035 - s * 2.927], [x, 11.469, -3.035], [x, 8.596, -3.035 + s * 2.927], red, [
          [0, 0],
          [2.927, 2.873],
          [5.854, 0],
        ])
      }
    })
  },
} satisfies BuildingDetail
