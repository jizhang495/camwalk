import type { Kit } from '../kit'
import { streetThreshold } from '../coreFrontage'
import { arch, foliage, panel, saddle } from './queensEast'
import type { BuildingDetail, Elevation } from './types'

// Fawcett’s four stairs and the flanking pairs of sets, read against
// the October 1885 contract plans and the 2017 and 2018 photographs.
// https://history.queens.cam.ac.uk/college/buildings/friars-building-history
const id = 'w148215552'
const brick = 'brick:#ca9179',
  dark = 'brick:#a56b5f',
  stone = 'portland:#dabd93'
const tiles = 'slate:#ca8569',
  green = '#3c5846',
  iron = 'metal:#555556',
  wood = '#dfd9cc'
const eaves = 11.074,
  ridge = 15.014

function room(k: Kit, x: number, bottom: number, pointed: boolean) {
  const h = pointed ? 1.684 : 1.851
  const spring = bottom + h,
    y = bottom + h / 2
  const glass = 'leaded:#575758'
  if (pointed) {
    arch(k, x, spring, 0.741, 0.505, 0.056, 0.104, stone, glass, 0.051)
    arch(k, x, spring, 0.845, 0.609, 0.107, 0.241, 'brick:#be7c61', undefined, -0.09)
  } else {
    k.box(x, spring + 0.053, 0.034, 1.702, 0.106, 0.151, stone)
  }
  panel(k, x, y, 0.056, 1.484, h, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.79, y, 0.048, 0.124, h, 0.121, stone)
    for (const d of [0.363, 1.177]) panel(k, x + s * 0.879, bottom + d, 0.032, 0.065, 0.352, stone)
    arch(
      k,
      x + s * 0.36,
      spring - (pointed ? 0.088 : 0.297),
      0.316,
      0.236,
      0.079,
      0.046,
      '#ac946f',
      undefined,
      0,
      3
    )
  }
  const mullion = h + (pointed ? 0.507 : 0)
  k.box(x, bottom + mullion / 2, 0.073, 0.09, mullion, 0.111, stone)
  k.box(x, bottom - 0.065, 0.065, 1.819, 0.141, 0.184, stone)
  panel(k, x, bottom + 1.07, 0.069, 1.479, 0.061, iron)
}

// The ridge of each stair gable and dormer runs back into the long roof.
// Fit the cheeks at the measured pitch so they meet the roof at the valley.
function crossGable(k: Kit, w: number, y: number, rise: number, face: string, cap: string) {
  const run = (y + rise - eaves) * (4.557 / (ridge - eaves)) + 0.26
  k.tri([-w / 2, y, 0], [w / 2, y, 0], [0, y + rise, 0], face)
  k.at(w / 2, 0, -run / 2 + 0.032, Math.PI / 2, () => saddle(k, run, w, y, rise, tiles))
  for (const s of [-1, 1])
    k.box(
      (s * w) / 4,
      y + rise / 2,
      0.074,
      Math.hypot(w / 2, rise) + 0.118,
      0.118,
      0.154,
      cap,
      0,
      0,
      -s * Math.atan2(rise, w / 2)
    )
}

function dormer(k: Kit, x: number, pair: boolean, front: boolean) {
  const w = pair ? 1.613 : 1.026,
    y = 12.643
  const color = front ? green : '#54473c'
  k.at(x, 0, -0.245, 0, () => {
    k.box(0, y - 0.793, -1.019, w, 1.589, 2.038, front ? 'brick:#a56957' : dark)
    panel(k, 0, y - 0.641, 0.015, w, 1.276, color)
    crossGable(k, w, y, pair ? 1.014 : 0.748, stone, color)
    panel(k, 0, y + 0.334, 0.061, 0.084, 0.709, color)
    panel(k, 0, y - 0.672, 0.022, w - 0.26, 1.041, wood)
    const n = pair ? 2 : 1,
      pitch = (w - 0.268) / n
    for (let i = 0; i < n; i++)
      panel(k, (i - (n - 1) / 2) * pitch, y - 0.672, 0.029, pitch - 0.083, 0.944, 'glass:#657275')
    panel(k, 0, y - 0.679, 0.053, w - 0.232, 0.045, wood)
    k.box(0, y - 1.227, 0.055, w + 0.066, 0.076, 0.141, color)
  })
}

function stairs(k: Kit, x: number, ground: number) {
  k.at(x, 0, 0.091, 0, () => {
    const cap = 12.767
    k.box(0, (cap + ground) / 2, -1.133, 2.943, cap - ground, 2.266, brick)
    crossGable(k, 2.956, cap, 1.872, brick, 'stone:#a69074')
    for (const y of [3.25, 6.659, 10.172]) k.box(0, y, 0.031, 3.011, 0.097, 0.132, 'stone:#ad9679')
    for (const y of [3.449, 6.846]) room(k, 0, y, false)
    for (const s of [-1, 1]) k.box(s * 0.429, 11.141, 0.036, 0.116, 1.754, 0.116, stone)
    panel(k, 0, 11.141, 0.058, 0.758, 1.754, 'leaded:#55555a')
    arch(k, 0, 12.018, 0.378, 0.428, 0.058, 0.109, stone, 'leaded:#55555a', 0.041)
    k.box(0, 10.249, 0.046, 1.104, 0.139, 0.195, stone)
    for (const s of [-1, 1]) panel(k, s * 1.129, 12.798, 0.012, 0.458, 0.246, stone)
    // Stone orders frame the recessed, cream-painted glazed doors.
    const spring = 2.062
    const h = spring - ground
    panel(k, 0, ground + h / 2, 0.029, 1.221, h, 'glass:#22272a')
    arch(k, 0, spring, 0.609, 0.451, 0.029, 0.137, 'stone:#907252', 'glass:#23282b', 0.056, 5)
    arch(k, 0, spring, 0.746, 0.588, 0.085, 0.112, stone, undefined, 0.037, 5)
    for (const s of [-1, 1]) {
      k.box(s * 0.737, ground + h / 2, 0.043, 0.254, h, 0.146, stone)
      k.box(s * 0.684, ground + h / 2, 0.064, 0.137, h, 0.086, 'stone:#967955')
      k.box(s * 0.74, ground + 0.293, 0.061, 0.306, 0.558, 0.164, stone)
    }
    k.box(0, ground + (h + 0.451) / 2, 0.064, 0.112, h + 0.451, 0.053, wood)
    for (const y of [0.315, 1.194]) k.box(0, ground + y, 0.061, 1.218, 0.207, 0.056, wood)
    k.box(0.412, ground + 1.107, 0.092, 0.048, 0.184, 0.051, iron)
    k.box(0, ground + 0.035, 0.068, 1.893, 0.096, 0.175, 'stone:#b4a490')
    k.box(0, 2.914, 0.145, 0.202, 0.173, 0.312, iron)
    k.cyl(0, 2.811, 0.289, 0.133, 0.083, 0.227, '#e8d5aa', 4)
    k.cyl(0, 2.991, 0.289, 0.042, 0.174, 0.13, iron, 4)
  })
}

function stacks(k: Kit, w: number) {
  for (let i = 0; i <= 4; i++) {
    const end = i === 0 || i === 4
    const x = ((i - 2) * (w - 0.551)) / 4
    const top = end ? 15.565 : 16.244
    for (const z of end ? [-2.497, -6.622] : [-4.556]) {
      const d = end ? 1.356 : 3.117,
        bottom = end ? 11.058 : 13.228
      k.box(x, (bottom + top) / 2, z, 0.806, top - bottom, d, dark)
      for (const y of [top - 0.318, top - 0.074]) k.box(x, y, z, 0.979, 0.111, d + 0.147, brick)
      const n = end ? 2 : 6
      for (let j = 0; j < n; j++) {
        const v = z + ((j - (n - 1) / 2) * d) / n
        k.cyl(x, top + 0.139, v, 0.143, 0.171, 0.272, '#925237', 7)
        k.cyl(x, top + 0.295, v, 0.176, 0.176, 0.074, '#753e2a', 7)
      }
    }
  }
}

// The wisteria is trained between, then above, the low windows.
function vine(k: Kit, x: number, spread: number, h: number) {
  k.box(x - 0.061, h * 0.25, 0.138, 0.077, h * 0.56, 0.059, '#645341', 0, 0, -0.09)
  k.box(x - 0.055, h * 0.73, 0.147, 0.061, h * 0.487, 0.057, '#725f45', 0, 0, 0.076)
  k.box(x, h, 0.151, spread * 1.92, 0.064, 0.058, '#71523b', 0, 0, 0.06)
  for (let i = 0; i < 76; i++) {
    const stem = i < 23,
      t = stem ? i / 23 : (i - 23) / 52,
      turn = 2.399 * i + x
    const u = x + (stem ? (0.281 + 0.332 * t) * Math.sin(turn) : spread * (t * 2 - 1))
    const y =
      (stem ? h * t : h - 0.58 * Math.abs(2 * t - 1) ** 3 + 0.123 * Math.sin(t * 17)) + 0.29 * Math.cos(turn)
    const z = 0.148 + (i % 4) * 0.021
    const r = 0.366 + (i % 6) * 0.031
    const c = Math.cos(turn) * r,
      s = Math.sin(turn) * r
    k.tri(
      [u - c, y - s, z],
      [u + s, y - c, z + 0.012],
      [u + c, y + s, z + 0.025],
      i % 2 ? 'xuLeaves:#69833d' : 'xuLeaves:#465f35',
      [
        [0, 0],
        [1, 0],
        [0.5, 1],
      ]
    )
  }
}

function court(k: Kit, f: Elevation) {
  const w = f.w
  saddle(k, w, 9.094, eaves, ridge - eaves, tiles)
  stacks(k, w)
  for (const y of [0.614, 1.359, 4.783, 8.186]) k.box(0, y, 0.011, w, 0.087, 0.119, stone)
  k.box(0, eaves - 0.329, 0.037, w, 0.246, 0.182, dark)
  k.box(0, eaves - 0.072, 0.092, w, 0.149, 0.207, iron)
  for (let i = 0; i < 4; i++) {
    const x = ((i - 1.5) * w) / 4
    stairs(k, x, streetThreshold(k, id, f, x))
    for (const s of [-1, 1]) {
      const u = x + s * 3.568
      room(k, u, 1.446, true)
      room(k, u, 4.892, true)
      room(k, u, 8.263, false)
      dormer(k, u, true, true)
      if (s === 1 && i !== 3) k.box(u + 0.36, 6.293, 0.197, 0.578, 0.715, 0.058, 'leaded:#aab4b8', -0.357)
      if (i === 0 || i === 3) foliage(k, x + s * 1.873, 0, 1.032, 3.154)
    }
    if (i !== 3) {
      const p = x + w / 8
      k.box(p, 5.42, 0.118, 0.104, 11.188, 0.132, 'metal:#707579')
      for (const y of [1.024, 4.514, 8.553, 10.781]) k.box(p, y, 0.12, 0.176, 0.101, 0.176, iron)
      vine(k, p - 0.498, i === 1 ? 1.611 : 3.289, i === 0 ? 3.782 : 4.195)
    }
  }
  vine(k, w / 2 - 1.166, 1.088, 3.945)
}

function rear(k: Kit, w: number) {
  k.box(0, eaves - 0.112, 0.049, w, 0.156, 0.233, iron)
  for (let i = 0; i < 4; i++) {
    const x = ((i - 1.5) * w) / 4
    for (const d of [-3.682, -1.078, 1.078, 3.682]) {
      const pair = Math.abs(d) > 2,
        u = x + d,
        width = pair ? 1.421 : 0.752
      for (const bottom of [1.399, 4.836, 8.235]) {
        panel(k, u, bottom + 0.905, 0.027, width + 0.189, 1.983, stone)
        panel(k, u, bottom + 0.905, 0.048, width, 1.761, pair ? 'leaded:#676569' : 'leaded:#565b62')
        if (pair) panel(k, u, bottom + 0.905, 0.069, 0.077, 1.778, stone)
        k.box(u, bottom - 0.043, 0.076, width + 0.324, 0.119, 0.19, stone)
      }
      dormer(k, u, pair, false)
    }
    k.box(x, 5.42, 0.092, 0.118, 11.197, 0.131, iron)
  }
}

export default {
  id,
  name: 'Friars’ Court staircases M–P',
  view: [-123.13, 117.987, -130.246, 92.897, 6.84],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: 0,
  facade(k, f) {
    if (f.w > 40) {
      if (f.z > 90) court(k, f)
      else rear(k, f.w)
    } else {
      k.tri([-f.w / 2, eaves, 0], [f.w / 2, eaves, 0], [0, ridge, 0], brick)
      for (const s of [-1, 1]) {
        k.box((s * f.w) / 4, (eaves + ridge) / 2, 0.026, 6.091, 0.161, 0.312, 'stone:#ba9f7f', 0, 0, -s * 0.714)
        if (f.x > -120) {
          k.box(s * 2.068, 6.725, 0.049, 1.361, 13.489, 0.194, dark)
          for (const y of [1.359, 4.783, 8.186, 10.728]) k.box(s * 2.068, y, 0.071, 1.477, 0.142, 0.227, brick)
        }
      }
      // The opposite end abuts Erasmus up to its parapet.
      if (f.x > -120) room(k, 0, 4.892, true)
    }
    return true
  },
} satisfies BuildingDetail
