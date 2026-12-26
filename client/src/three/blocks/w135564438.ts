import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { crown, hip, lights } from './christsThirdCourt'
import type { BuildingDetail } from './types'

// https://historicengland.org.uk/listing/the-list/list-entry/1115720
// https://www.geograph.org.uk/photo/5945382

const gault = 'stock:#aa9b7e'
const pale = 'stock:#c2ae8f'
const slate = 'slate:#6a7283'
const paint = '#eeece3'
const iron = 'enamel:#242425'
const metal = 'metal:#777d7d'
const oak = '#3b302b'
const eave = 6.65
const parapet = 8.13

function span(k: Kit, [x, z]: Vec2, [u, v]: Vec2, f: (w: number) => void) {
  k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => f(Math.hypot(u - x, v - z)))
}

// The street changes direction halfway along the site. The two mansards
// follow their own footprints and meet along the angled party line.
function mansard(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, tall: boolean) {
  type Point = [number, number, number]
  const y = tall ? parapet : eave
  const slope = tall
    ? [
        [0, y],
        [0.134, 10.691],
        [0.454, 11.169],
        [0.843, 10.258],
        [1, y],
      ]
    : [
        [0, y],
        [0.114, 8.348],
        [0.486, 9.202],
        [0.87, 8.171],
        [1, y],
      ]
  const at = ([x, z]: Vec2, [u, v]: Vec2, [t, h]: number[]): Point => [x + (u - x) * t, h, z + (v - z) * t]
  for (let i = 1; i < slope.length; i++) {
    const p = at(a, d, slope[i - 1]),
      q = at(b, c, slope[i - 1]),
      r = at(b, c, slope[i]),
      s = at(a, d, slope[i])
    k.tri(p, q, r, slate, [
      [0, 0],
      [Math.hypot(q[0] - p[0], q[2] - p[2]), 0],
      [Math.hypot(r[0] - s[0], r[2] - s[2]), Math.hypot(r[0] - q[0], r[2] - q[2], r[1] - q[1])],
    ])
    k.tri(p, r, s, slate, [
      [0, 0],
      [Math.hypot(r[0] - s[0], r[2] - s[2]), Math.hypot(r[0] - q[0], r[2] - q[2], r[1] - q[1])],
      [0, Math.hypot(s[0] - p[0], s[2] - p[2], s[1] - p[1])],
    ])
  }
  for (const back of [false, true]) {
    span(k, back ? b : d, back ? c : a, (w) => {
      const tint = tall ? 'plaster:#b2a691' : 'plaster:#a39079'
      if (tall) k.box(0, (y + eave) / 2, -0.061, w, y - eave, 0.139, gault)
      const edge = back ? slope : slope.slice().reverse()
      const u = (t: number) => (back ? t - 0.5 : 0.5 - t) * w
      for (let i = 1; i < edge.length; i++) {
        const [t, h] = edge[i - 1],
          [v, j] = edge[i]
        const x1 = u(t),
          x2 = u(v)
        if (j > y) k.tri([x1, y, 0], [x2, y, 0], [x2, j, 0], tint)
        if (h > y) k.tri([x1, y, 0], [x2, j, 0], [x1, h, 0], tint)
        if (!back && !tall) {
          k.rod(x1, h, 0.066, x2, j, 0.066, 0.086, oak, 6)
          k.rod(x1, h, 0.066, x2, y, 0.066, 0.077, oak, 6)
        }
      }
      if (!back && !tall) {
        k.box(0, y + 0.079, 0.063, w, 0.151, 0.135, oak)
        k.box(0, y + 1.493, 0.063, w * 0.796, 0.112, 0.124, oak)
        for (let i = -3; i <= 3; i++) {
          const x = i * 0.874,
            ht = 2.496 - Math.abs(i) * 0.268
          k.box(x, y + ht / 2, 0.063, 0.118, ht, 0.129, oak)
        }
      }
    })
  }
  if (tall) {
    span(k, c, d, (w) => k.box(0, (parapet + eave) / 2, -0.083, w, parapet - eave, 0.169, gault))
    span(k, a, b, (w) => k.box(0, (parapet + eave) / 2, -0.083, w, parapet - eave, 0.166, gault))
  }
}

function dormer(k: Kit, x: number, tall: boolean) {
  const w = tall ? 1.29 : 1.134,
    y = tall ? 8.956 : 7.623,
    h = tall ? 1.253 : 1.13
  k.box(x, y, -0.855, w + 0.114, h + 0.09, 1.411, slate)
  k.box(x, y + h / 2 + 0.083, -0.726, w + 0.18, 0.087, 1.436, metal)
  lights(k, x, y, -0.125, w, h, tall ? 3 : 2, tall ? 3 : 1, tall ? 'glass:#5b6871' : 'glass:#727876')
  k.box(x, y - h / 2 - 0.031, -0.127, w + 0.09, 0.078, 0.157, paint)
}

function windowBay(k: Kit, x: number, y: number, w: number, h: number, formal = false, barred = false) {
  const top = y + h / 2
  panel(k, x, y, 0.019, w + 0.142, h + 0.124, '#463d36')
  if (formal) {
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 + 0.081), y, 0.042, 0.132, h + 0.265, 0.111, paint)
      k.box(x + s * (w / 2 + 0.148), y, 0.045, 0.034, h + 0.323, 0.156, '#dddcd3')
    }
    k.box(x, top + 0.072, 0.042, w + 0.34, 0.156, 0.154, paint)
    k.box(x, top + 0.148, 0.066, w + 0.371, 0.043, 0.157, '#deded6')
  } else {
    crown(k, x, top, 0.026, w / 2 + 0.122, 0.239, 'stock:#8e7c61')
    crown(k, x, top, 0.038, w / 2 + 0.023, 0.114, paint)
  }
  lights(
    k,
    x,
    y,
    0.043,
    w,
    h,
    w < 0.76 ? 2 : w > 1.4 ? 5 : 3,
    h < 1.16 ? 2 : 4,
    x > 0 ? 'glass:#414b52' : 'glass:#636669'
  )
  k.box(x, y - h / 2 - 0.043, 0.038, w + (formal ? 0.42 : 0.167), 0.108, 0.171, paint)
  if (barred) {
    for (let j = -3; j <= 3; j++) k.box(x + (j * w) / 7.4, y, 0.119, 0.027, h, 0.029, paint)
    k.box(x, top - 0.388, 0.12, w, 0.024, 0.038, paint)
    if (formal || x > 0)
      for (let j = -2; j <= 2; j++)
        k.box(
          x + (j * w) / 7.4,
          top - 0.325,
          0.121,
          0.094,
          0.032,
          0.038,
          paint,
          0,
          0,
          j % 2 === 0 ? 0.631 : -0.631
        )
  }
}

function blackDoor(k: Kit, x: number, tutor: boolean) {
  const y = tutor ? 0.513 : 0.044,
    w = tutor ? 1.117 : 0.896
  k.box(x, y / 2, 0.046, w + 0.398, y, 0.202, 'stone:#a39882')
  panel(k, x, y + 1.144, 0.022, w + 0.217, 2.299, paint)
  panel(k, x, y + 1.144, 0.046, w, 2.283, '#17171c')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.08), y + 1.148, 0.066, 0.096, 2.306, 0.148, paint)
    for (const v of [0.381, 1.046, 1.806]) {
      const h = v > 1.5 ? 0.784 : 0.528
      panel(k, x + (s * w) / 4, y + v, 0.06, w * 0.379, h, '#35343a')
      panel(k, x + (s * w) / 4, y + v, 0.076, w * 0.32, h - 0.064, '#19191e')
    }
  }
  if (!tutor) {
    crown(k, x, y + 2.302, 0.026, w / 2 + 0.176, 0.159, 'stock:#8e7c61')
    k.box(x, y + 2.315, 0.066, w + 0.253, 0.052, 0.143, paint)
  }
  k.ball(x - 0.265, y + 1.031, 0.099, 0.046, 0.048, 0.054, 'metal:#b29a6f')
  if (tutor) {
    lights(k, x, 3.031, 0.057, 1.187, 0.37, 2, 2, 'glass:#25292d', '#c5c0ad')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.763, 1.945, 0.064, 0.19, 2.961, 0.163, paint)
      k.box(x + s * 0.831, 3.413, 0.159, 0.153, 0.574, 0.314, paint, 0.19)
    }
    k.box(x, 3.423, 0.092, 1.766, 0.361, 0.245, paint)
    k.box(x, 3.682, 0.117, 1.963, 0.16, 0.463, paint)
    k.box(x, 3.791, 0.119, 2.067, 0.062, 0.537, metal)
  }
}

function pipe(k: Kit, x: number, top: number, bottom = 0) {
  k.cyl(x, (top + bottom) / 2, 0.122, 0.049, 0.049, top - bottom, iron, 8)
  for (let j = bottom + 0.29; j < top; j += 1.347) k.cyl(x, j, 0.122, 0.068, 0.068, 0.066, iron, 8)
}

// The northern house abuts the wall beside the cycle court. The small
// lights immediately left and right of the stop-ended downpipe are distinct.
function north(k: Kit, w: number) {
  k.box(0, 0.21, 0.018, w, 0.411, 0.061, 'stock:#726953')
  windowBay(k, -3.251, 1.913, 1.479, 2.018, false, true)
  windowBay(k, 3.817, 1.746, 1.366, 1.911, false, true)
  windowBay(k, 0.676, 2.029, 0.563, 1.116, false, true)
  windowBay(k, -0.696, 2.616, 0.56, 0.426)
  windowBay(k, 0.734, 4.907, 0.445, 0.424)
  blackDoor(k, 1.832, false)
  panel(k, -3.25, 0.366, 0.077, 1.491, 0.57, '#362d26')
  for (const x of [-3.497, -1.298, 2.064, 3.968]) {
    windowBay(k, x, 4.993, 1.03, 1.594)
    dormer(k, x, false)
  }
  for (const x of [-4.382, -0.126]) {
    for (let j = 0; j < 6; j++) {
      const u = (i: number) => x + 0.067 * Math.sin(((i - 3) * Math.PI) / 3)
      k.rod(u(j), 6.109 + j * 0.062, 0.049, u(j + 1), 6.109 + (j + 1) * 0.062, 0.049, 0.017, iron)
    }
  }
  for (let j = 0; j < 36; j++) k.box(w * ((j + 0.5) / 36 - 0.5), 6.465, 0.02, 0.151, 0.118, 0.117, pale)
  k.box(0, 6.546, 0.036, w, 0.092, 0.132, pale)
  k.box(0, eave, 0.067, w + 0.117, 0.132, 0.196, iron)
  pipe(k, 0.094, 6.659, 3.115)
  k.rod(0.094, 3.665, 0.122, 1.032, 3.665, 0.122, 0.05, iron)
  k.rod(0.094, 6.659, 0.122, 0.094, 8.63, -0.873, 0.055, metal)
}

function tutors(k: Kit, w: number) {
  const door = 0.281
  blackDoor(k, door, true)
  k.box(0, 4.531, 0.044, w, 0.148, 0.139, paint)
  k.box(0, 7.766, 0.041, w, 0.134, 0.113, 'stock:#908265')
  k.box(0, parapet, 0.053, w + 0.093, 0.101, 0.153, 'stone:#bbb398')
  for (const x of [-4.489, -2.186, 3.172]) windowBay(k, x, 2.449, x < -4 ? 0.945 : 1.19, 2.143, true, true)
  for (const x of [-2.186, 0.246, 1.914, 3.315])
    windowBay(k, x, 5.646, x === 1.914 ? 0.825 : 1.147, 1.967, true)
  for (const x of [-2.196, 0.289, 3.104]) dormer(k, x, true)
  pipe(k, -3.566, 8.131)
  pipe(k, 1.294, 8.131, 4.246)
  k.rod(1.294, 4.246, 0.122, 1.604, 4.058, 0.122, 0.051, iron)
  pipe(k, 1.604, 4.058)
  for (const x of [-3.566, 1.294]) k.rod(x, 8.122, 0.118, x, 10.491, -1.154, 0.059, metal)
  // Keep the area rail within the mapped outline's tolerance. The gate
  // breaks both the plinth and the ironwork in front of the raised doorway.
  for (const [a, b] of [
    [-w / 2, door - 0.761],
    [door + 0.761, w / 2],
  ]) {
    const l = b - a,
      x = (a + b) / 2,
      n = Math.floor(l / 0.164)
    k.box(x, 0.163, 0.147, l, 0.326, 0.157, 'stock:#80705c')
    k.box(x, 0.358, 0.151, l, 0.082, 0.185, 'stone:#b3a489')
    for (const y of [0.472, 1.426]) k.box(x, y, 0.203, l, 0.038, 0.033, iron)
    for (let j = 0; j <= n; j++) {
      const u = a + (j * l) / n
      k.box(u, 0.996, 0.204, 0.022, 1.25, 0.021, iron)
      if (j % 6 === 0 || j === n) k.cyl(u, 1.628, 0.202, 0.004, 0.054, 0.151, iron, 5)
    }
  }
}

export default {
  id: 'w135564438',
  name: 'Tutor’s House and the north range on Hobson Street',
  view: [274.68, -260.585, 287.621, -261.763, 4.392],
  wall: gault,
  roof: slate,
  eaves: eave,
  roofRise: 0,
  shell(b) {
    // The short south end is the continuation of the enclosure wall.
    return { ...b, points: [...b.points.slice(0, 7), ...b.points.slice(10)] }
  },
  extra(k, { points: p }) {
    const cut: Vec2 = [294.437, -262.556]
    const back: Vec2 = [297.663, -262.895]
    mansard(k, p[3], p[4], cut, p[1], false)
    mansard(k, p[5], p[6], p[10], back, true)
    // The rear roof and wing are lower than the attic of No. 18.
    span(k, p[0], p[1], (w) => k.at(0, eave, 0, 0, () => hip(k, w, 9.047, 2.384, 2.528, slate)))
    span(k, p[12], p[14], (w) => k.at(0, eave, 0, 0, () => hip(k, w, 4.524, 2.427, 1.642, slate)))
    span(k, p[5], p[6], (w) => {
      k.box(w / 2 - 0.692, 10.54, -3.88, 0.657, 1.932, 1.246, 'stock:#b29e75')
      for (const z of [-3.56, -4.19]) k.cyl(w / 2 - 0.692, 11.823, z, 0.128, 0.151, 0.672, '#a57e4b', 9)
    })
    for (let i = 6; i < 10; i++)
      span(k, p[i], p[i + 1], (w) => {
        // Recess the eastern return where it laps the higher wall at P.
        k.box(0, 1.541, i === 9 ? -0.135 : -0.121, w + 0.034, 3.594, 0.243, 'stock:#928365')
        k.box(0, 3.365, -0.105, w + 0.082, 0.112, 0.318, 'stone:#ac9c81')
        k.box(0, 2.839, 0.01, w + 0.028, 0.153, 0.104, gault)
      })
    for (let i = 7; i < 10; i++)
      k.tri(
        [p[6][0], 3.296, p[6][1]],
        [p[i][0], 3.296, p[i][1]],
        [p[i + 1][0], 3.296, p[i + 1][1]],
        'metal:#737979'
      )
  },
  facade(k, { w, x, z }) {
    if (x < 287) north(k, w)
    else if (x < 289 && z > -262) tutors(k, w)
    else if (x < 289 && z < -272) k.box(0, eave / 2, 0.007, w, eave, 0.057, 'brick:#995b45')
    else {
      const count = w > 6 ? 3 : w > 4 ? 2 : 1
      // P is beside the portico, Q to the north by the car park.
      const p = x > 297 && x < 298 && z > -255
      const q = x > 297 && x < 298 && z < -266
      for (let j = 0; j < count; j++) {
        const u = w * ((j + 0.5) / count - 0.5)
        if ((p && j === 0) || (q && j === 1)) blackDoor(k, u, false)
        else if (z < -252 || x > 296) windowBay(k, u, 1.857, 1.039, 1.727)
        windowBay(k, u, 4.854, 0.991, 1.507)
      }
      k.box(0, eave - 0.027, 0.044, w + 0.068, 0.141, 0.133, iron)
    }
    return true
  },
} satisfies BuildingDetail
