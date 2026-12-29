import type { Kit } from '../kit'
import { strip } from './barnabasChurch'
import type { P3 } from './placeParts'

// The arms facing the west bank of Hobson's Conduit. N Chadwick,
// 28 July 2023, https://www.geograph.org.uk/photo/7856976.
// Keep the poses, split colours and thin horn legible against the sky.
// The smaller carvings, heraldic devices and unseen sides are estimates.
const lead = '#686562',
  dark = '#49443d',
  limestone = '#b5a88f'
const gold = '#b28d46',
  worn = '#876a35',
  pearl = '#c4bca9'

function crown(k: Kit, x: number, y: number, z: number, r: number) {
  k.cyl(x, y, z, r, r * 0.8, r * 0.58, worn, 10)
  k.cyl(x, y - 0.04 * r, z, r * 0.952, r * 0.898, r * 0.17, '#655744', 10)
  k.cyl(x, y - 0.25 * r, z, r * 0.91, r * 0.91, r * 0.13, gold, 10)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    k.ball(
      x + 0.92 * r * Math.cos(a),
      y + r * 0.38,
      z + 0.92 * r * Math.sin(a),
      r * 0.137,
      r * 0.24,
      r * 0.137,
      gold
    )
  }
}

/** Lion and unicorn, rearing to either side of the oval shield. */
function supporter(k: Kit, side: number) {
  const lion = side < 0,
    coat = lion ? gold : pearl,
    shade = lion ? worn : '#a9a396'
  const leg = (a: number, b: number, x: number, y: number, radius: number) =>
    k.rod(side * a, b, 0.048, side * x, y, 0.074, radius, coat, 6)
  const body = (x: number, y: number, w: number, h: number, tint = coat) =>
    k.ball(side * x, y, 0.04, w, h, w * 0.94, tint)
  body(0.27, 3.674, 0.08, 0.102, shade)
  body(0.235, 3.778, 0.076, 0.123)
  body(0.254, 3.874, 0.067, 0.084, shade)
  leg(0.28, 3.679, 0.337, 3.55, 0.033)
  leg(0.254, 3.65, 0.212, 3.56, 0.03)
  leg(0.225, 3.756, 0.139, 3.699, 0.02)
  leg(0.253, 3.817, 0.138, 3.863, 0.018)
  // The forefeet wrap round the front of the rim. The recessed hind
  // legs sit on the scroll below.
  for (const y of [3.7, 3.865]) {
    const x = y < 3.8 ? 0.133 : 0.104
    k.rod(side * 0.141, y, 0.074, side * x, y, 0.119, 0.018, shade, 6)
    k.ball(side * x, y, 0.122, 0.025, 0.022, 0.016, coat)
  }
  k.ball(side * 0.328, 3.558, 0.075, 0.035, 0.022, 0.032, shade)
  body(0.224, 3.922, 0.061, 0.066)
  body(0.18, 3.895, 0.044, 0.031)
  body(0.267, 3.972, 0.017, 0.034)
  k.ball(side * 0.201, 3.938, 0.094, 0.009, 0.009, 0.007, dark)
  k.ball(side * 0.149, 3.9, 0.064, 0.009, 0.007, 0.006, dark)
  k.rod(side * 0.16, 3.882, 0.066, side * 0.192, 3.885, 0.075, 0.004, shade, 5)
  if (lion) {
    crown(k, -0.241, 3.991, 0.05, 0.066)
    for (let i = 0; i < 6; i++) {
      const a = i * 0.52
      k.ball(
        -0.24 - 0.055 * Math.sin(a),
        3.87 + 0.078 * Math.cos(a),
        0.099,
        0.021,
        0.034,
        0.014,
        i % 2 ? worn : gold
      )
    }
  } else {
    k.rod(0.195, 3.968, 0.041, 0.134, 4.098, 0.045, 0.006, '#dbcead', 5)
    k.cyl(0.25, 3.84, 0.043, 0.076, 0.076, 0.022, gold, 8)
    for (let i = 0; i < 4; i++) {
      const x = 0.26 + i * 0.011,
        y = 3.96 - i * 0.038
      k.rod(x, y, 0.065, x + 0.045, y - 0.05, 0.091, 0.011, pearl, 5)
    }
  }
}

function arms(k: Kit) {
  k.box(0, 3.493, 0, 0.69, 0.096, 0.156, lead)
  for (const side of [-1, 1]) {
    supporter(k, side)
    // The ribbon turns up beneath the hind feet and curls down at each end.
    strip(
      k,
      [
        [0, 3.495],
        [side * 0.1, 3.515],
        [side * 0.25, 3.58],
        [side * 0.346, 3.535],
      ],
      0.029,
      0.078,
      0.04,
      pearl
    )
    strip(
      k,
      [
        [side * 0.046, 3.505],
        [side * 0.174, 3.549],
        [side * 0.256, 3.585],
        [side * 0.306, 3.562],
      ],
      0.005,
      0.116,
      0.007,
      '#968770'
    )
    k.cyl(side * 0.345, 3.528, 0.107, 0.042, 0.042, 0.026, limestone, 9, Math.PI / 2)
    k.cyl(side * 0.345, 3.528, 0.127, 0.017, 0.017, 0.018, dark, 8, Math.PI / 2)
  }
  k.ball(0, 3.517, 0.102, 0.049, 0.058, 0.036, limestone)
  k.cyl(0, 3.508, 0.136, 0.017, 0.017, 0.01, pearl, 8, Math.PI / 2)
  // The faded quartering is enclosed by a deep rounded metal rim.
  // Keep the fine charges indistinct, as they are in the source.
  const oval = (i: number, r: number, z: number): P3 => {
    const a = (i * Math.PI) / 8
    return [Math.cos(a) * r * 0.153, 3.742 + Math.sin(a) * r * 0.184, z]
  }
  for (let i = 0; i < 16; i++) {
    let a = oval(i, 0.91, 0.02),
      b = oval(i + 1, 0.91, 0.02)
    k.tri([0, 3.742, 0.015], b, a, lead)
    const lip = (radius: number, depth: number, tint: string) => {
      const p = oval(i, radius, depth),
        q = oval(i + 1, radius, depth)
      k.tri(a, b, q, tint)
      k.tri(a, q, p, tint)
      a = p
      b = q
    }
    lip(1, 0.12, lead)
    lip(0.955, 0.136, gold)
    lip(0.843, 0.13, i % 3 ? worn : '#a5824c')
    lip(0.802, 0.143, gold)
    k.tri([0, 3.742, 0.154], a, b, i % 8 < 4 ? limestone : pearl)
  }
  k.box(0, 3.742, 0.153, 0.011, 0.286, 0.022, gold)
  k.box(0, 3.748, 0.156, 0.23, 0.011, 0.027, gold)
  k.cyl(0, 3.921, 0.077, 0.079, 0.052, 0.045, dark, 10)
  crown(k, 0, 3.967, 0.077, 0.103)
  k.box(0, 4.047, 0.081, 0.025, 0.098, 0.032, gold)
  k.box(0, 4.053, 0.081, 0.065, 0.026, 0.035, gold)
}

/** Small weathered figures on the parapet corners, each with a raised ball. */
function figure(k: Kit, side: number) {
  const stone = '#897c69'
  k.box(0, 3.515, 0, 0.142, 0.144, 0.16, '#937d6d')
  k.ball(0, 3.73, 0, 0.069, 0.121, 0.066, stone)
  for (const s of [-1, 1]) {
    k.rod(s * 0.034, 3.714, 0.027, s * 0.042, 3.676, 0.081, 0.029, stone, 6)
    k.rod(s * 0.042, 3.676, 0.081, s * 0.041, 3.587, 0.059, 0.023, stone, 6)
    k.ball(s * 0.04, 3.592, 0.064, 0.027, 0.018, 0.041, '#827667')
    k.cyl(s * 0.021, 3.876, 0.078, 0.008, 0.008, 0.009, dark, 5, Math.PI / 2)
  }
  k.ball(0, 3.881, 0, 0.063, 0.072, 0.066, lead)
  k.ball(0, 3.869, 0.03, 0.055, 0.059, 0.052, stone)
  k.rod(0, 3.883, 0.079, 0, 3.859, 0.084, 0.009, stone, 5)
  k.rod(side * 0.049, 3.752, 0, side * 0.09, 3.872, 0.032, 0.022, stone, 6)
  k.rod(-side * 0.054, 3.799, 0.022, 0, 3.757, 0.07, 0.022, stone, 6)
  k.rod(0, 3.757, 0.07, side * 0.073, 3.796, 0.043, 0.02, stone, 6)
  k.ball(side * 0.098, 3.9, 0.041, 0.05, 0.052, 0.05, '#726951')
}

/** Fold lines on the lead cap converge on the foot of the pineapple. */
function spire(k: Kit) {
  k.cyl(0, 4.115, 0, 0.083, 0.754, 1.338, '#777776', 8)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    k.rod(
      0.754 * Math.sin(a),
      3.455,
      0.754 * Math.cos(a),
      0.084 * Math.sin(a),
      4.78,
      0.084 * Math.cos(a),
      0.013,
      lead,
      5
    )
  }
  k.cyl(0, 4.81, 0, 0.16, 0.09, 0.093, dark, 10)
  k.cyl(0, 4.933, 0, 0.061, 0.16, 0.158, lead, 10)
  k.cyl(0, 5.037, 0, 0.064, 0.064, 0.062, worn, 9)
  // A scalloped underside and upper leaves in alternating bronze tones.
  const leaf = (i: number): P3 => {
    const a = (i * Math.PI) / 12,
      r = i % 2 ? 0.164 : 0.105
    return [Math.cos(a) * r, i % 2 ? 5.071 : 5.122, Math.sin(a) * r]
  }
  for (let i = 0; i < 24; i++) {
    k.tri([0, 5.017, 0], leaf(i), leaf(i + 1), dark)
    k.tri([0, 5.217, 0], leaf(i + 1), leaf(i), i % 2 ? worn : lead)
  }
  k.ball(0, 5.324, 0, 0.088, 0.142, 0.088, '#5d5542')
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5 * j) * Math.PI) / 4
      const r = j === 1 ? 0.088 : 0.074
      k.box(
        r * Math.sin(a),
        5.265 + j * 0.059,
        r * Math.cos(a),
        0.032,
        0.038,
        0.014,
        i % 3 ? gold : worn,
        0,
        a,
        Math.PI / 4
      )
    }
}

export function hobsonCrest(k: Kit) {
  spire(k)
  k.at(0, 0, 0.87, 0, () => arms(k))
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      for (const side of [-1, 1]) k.at(side * 0.439, 0, 0.878, side * 0.31, () => figure(k, side))
    })
    // A pierced return between adjacent plinths. Leave the unknown
    // heraldry on the other three faces undecorated.
    k.at(0, 0, 0, ((i + 0.5) * Math.PI) / 2, () => {
      k.box(0, 3.535, 0.941, 0.576, 0.186, 0.063, '#897768')
      for (const side of [-1, 1]) {
        const x = side * 0.133
        strip(
          k,
          [
            [x - 0.141, 3.59],
            [x - 0.082, 3.733],
            [x, 3.774],
            [x + 0.082, 3.733],
            [x + 0.141, 3.59],
          ],
          0.036,
          0.91,
          0.066,
          lead
        )
        k.cyl(x, 3.771, 0.96, 0.055, 0.055, 0.084, dark, 8, Math.PI / 2)
      }
    })
  }
}
