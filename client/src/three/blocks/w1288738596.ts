import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { gault, iron, pipe, pots, sash, slate, white } from './corfieldCourt'
import { bistro, counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// 11 St John's Street, the narrow house against the Divinity School.
// https://commons.wikimedia.org/wiki/File:11,_St_John%27s_Street.jpg (6 January 2019)
// https://www.geograph.org.uk/photo/6989136 (12 October 2021, flank)
// https://historicengland.org.uk/listing/the-list/list-entry/1331917
const stucco = 'stone:#dec4a2',
  trim = 'portland:#e4cba7',
  shadow = 'stone:#b9a183'
const ebony = 'enamel:#262323',
  cream = 'enamel:#efe1bc',
  coffee = '#302423'
const sides = [-1, 1]

function casement(k: Kit, { x, sill, w, h }: Hole, lower = false, single = false) {
  const split = sill + h - 0.457
  panel(k, x, sill + h / 2, -0.141, w, h, 'glass:#53606e')
  // Light curtains sit clear of the upper transom.
  for (const s of sides) {
    panel(k, x + s * w * 0.336, sill + 0.477 * h - 0.216, -0.133, 0.15, h - 0.539, '#bcb8b2')
    k.box(x + s * (w / 2 - 0.044), sill + h / 2, -0.087, 0.091, h, 0.135, ebony)
    k.box(x, sill + (s > 0 ? h - 0.041 : 0.041), -0.081, w, 0.082, 0.116, ebony)
    k.box(x + s * w * 0.21, sill - 0.271, 0.016, w * 0.432, 0.269, 0.066, stucco)
  }
  if (!single) k.box(x, sill + h / 2, -0.069, 0.094, h, 0.112, ebony)
  k.box(x, split, -0.065, w, 0.093, 0.121, ebony)
  for (const u of single ? [x] : [x - w / 4, x + w / 4])
    k.box(u, split + 0.222, -0.064, 0.043, 0.445, 0.052, ebony)
  if (lower) {
    k.cyl(x, sill + h / 2, 0.025, 0.076, 0.089, h, trim, 9)
    for (const y of [sill + 0.051, sill + h - 0.059]) k.box(x, y, 0.027, 0.233, 0.116, 0.226, trim)
  }
  k.box(x, sill - 0.053, 0.072, w + 0.186, 0.102, 0.19, trim)
  k.box(x, sill - 0.39, 0.046, w + 0.113, 0.061, 0.115, shadow)
  for (let i = -2; i <= 2; i++)
    k.box(x + (i * w) / 5, sill + h + 0.135, 0.019, 0.016, 0.274, 0.034, shadow, 0, 0, -i * 0.113)
}

function joinery(k: Kit, w: number) {
  const main = { x: w / 2, sill: 3.859, w: 1.598, h: 1.942 }
  const top = [1.326, w - 1.326].map((x) => ({ x, sill: 6.713, w: 1.068, h: 1.881 }))
  const recessed = [0.842, w - 0.842].map((x) => ({ x, sill: 3.966, w: 0.84, h: 1.627 }))
  pierced(k, rect(0, 3.206, w, 9.211), [main, ...top, ...recessed], stucco, 0.166, shadow)
  casement(k, main, true)
  for (const o of top) casement(k, o)
  for (const { x, sill, h, w } of recessed) panel(k, x, sill + h / 2, -0.074, w, h, 'stone:#ceb18a')
  for (const x of [0.207, w - 0.207]) {
    for (const y of [4.811, 7.894]) {
      k.cyl(x, y, 0.054, 0.151, 0.173, 2.991, trim, 9)
      for (const end of [-1, 1]) {
        k.box(x, y + end * 1.321, 0.069, 0.411, 0.323, 0.31, stucco)
        k.box(x, y + end * 1.135, 0.082, 0.429, 0.065, 0.332, trim)
      }
    }
    k.cyl(x, 9.469, 0.046, 0.092, 0.164, 0.227, trim, 8)
    k.box(x, 9.331, 0.061, 0.399, 0.124, 0.316, trim)
  }
  for (const y of [3.247, 6.553, 9.154]) k.box(w / 2, y, 0.064, w, 0.112, 0.236, trim)
  for (let i = 0; i < 14; i++) k.box(0.484 + i * 0.287, 8.963, 0.116, 0.13, 0.236, 0.227, trim)
  // Small relief between the top mullions.
  k.box(w / 2, 8.123, 0.092, 0.666, 0.081, 0.171, trim)
  for (const s of sides) {
    k.box(w / 2 + s * 0.288, 7.969, 0.066, 0.074, 0.278, 0.144, trim)
    k.box(w / 2 + s * 0.091, 7.852, 0.086, 0.081, 0.216, 0.104, shadow, 0, 0, s * 0.768)
  }
  k.cyl(w / 2, 7.979, 0.11, 0.071, 0.071, 0.131, trim, 6, Math.PI / 2)
}

function balustrade(k: Kit, w: number) {
  for (const y of [9.294, 9.973]) {
    k.box(w / 2, y, -0.14, w, 0.124, 0.332, trim)
    k.box(w / 2, y + 0.084, -0.14, w + 0.02, 0.069, 0.401, stucco)
  }
  for (const x of [0.147, w - 0.147]) k.box(x, 9.612, -0.147, 0.292, 0.764, 0.367, stucco)
  const n = Math.round((w - 0.684) / 0.301)
  for (let i = 0; i <= n; i++) {
    const x = 0.383 + (i * (w - 0.766)) / n
    k.cyl(x, 9.514, -0.149, 0.116, 0.056, 0.221, trim, 6)
    k.cyl(x, 9.739, -0.149, 0.059, 0.116, 0.233, trim, 6)
    k.box(x, 9.872, -0.149, 0.187, 0.075, 0.182, trim)
  }
}

function teaRoom(k: Kit, w: number) {
  // The right door is inside the shop line. Keep the surrounding return
  // in the entrance and the display entirely behind one pane.
  // The side menu case stays opaque.
  k.box(w / 2, 0.049, -2.124, w, 0.04, 4.251, 'wood:#b5865f')
  k.box(w / 2, 2.589, -2.124, w, 0.06, 4.251, '#f6e6d0')
  k.tri([w, 0.069, 0], [w + 0.231, 0.069, -4.25], [w, 0.069, -4.25], 'wood:#b5865f')
  k.tri([w, 2.559, 0], [w, 2.559, -4.25], [w + 0.231, 2.559, -4.25], '#f6e6d0')
  k.box(w / 2 + 0.166, 1.314, -4.217, w + 0.13, 2.49, 0.065, '#dfc399')
  k.box(0.129, 1.314, -2.106, 0.066, 2.49, 4.219, '#efe0be')
  for (const x of [1.039, 2.749]) {
    k.at(x, 0.069, -1.857, -0.172, () => bistro(k, coffee, '#8a5144'))
    k.box(x, 2.52, -2.579, 0.086, 0.078, 2.174, '!#ffe3b6')
  }
  k.at(2.69, 0.069, -3.327, 0, () => counter(k, 3.38, '#824438', '#dec4a0'))
  k.box(2.067, 1.189, -3.362, 0.72, 0.36, 0.409, ebony)
  k.box(2.067, 1.322, -3.154, 0.751, 0.088, 0.049, 'metal:#ad8056')
  for (let i = 0; i < 4; i++) {
    const x = 1.83 + i * 0.156
    k.cyl(x, 1.444, -3.292, 0.051, 0.064, 0.15, white, 8)
    k.box(x, 1.439, -3.349, 0.041, 0.058, 0.056, white)
  }
  for (let i = 0; i < 3; i++) {
    const x = 1.067 + i * 1.206
    k.box(x, 1.824, -4.143, 1.004, 0.91, 0.061, coffee)
    for (let j = 0; j < 6; j++)
      panel(k, x, 2.112 - 0.113 * j, -4.108, j ? 0.765 - (j % 3) * 0.103 : 0.382, j ? 0.016 : 0.041, cream)
  }
  k.box(3.717, 0.543, -0.487, 1.415, 1.073, 0.064, white)
  k.box(3.717, 2.438, -0.487, 1.415, 0.26, 0.064, white)
  k.box(4.224, 1.694, -0.487, 0.286, 1.233, 0.064, white)
  k.box(3.108, 1.694, -0.487, 0.171, 1.233, 0.064, white)
  panel(k, 3.636, 1.694, -0.446, 0.891, 1.232, 'plateGlass:#afbcbf')
  for (const s of sides) {
    k.box(3.636 + s * 0.467, 1.376, -0.417, 0.092, 2.433, 0.073, white)
    k.box(3.636 + s * 0.219, 0.588, -0.424, 0.361, 0.791, 0.045, '#cfcac0')
    k.box(3.636 + s * 0.219, 0.588, -0.391, 0.293, 0.727, 0.042, white)
  }
  k.box(3.636, 1.692, -0.404, 0.041, 1.244, 0.053, white)
  k.box(3.636, 1.693, -0.407, 0.921, 0.052, 0.061, white)
  for (let i = 0; i < 14; i++) {
    const a = (2 * Math.PI * i) / 14
    k.box(
      3.636 + 0.162 * Math.cos(a),
      1.69 + 0.269 * Math.sin(a),
      -0.364,
      0.104,
      0.036,
      0.041,
      white,
      0,
      0,
      Math.atan2(0.269 * Math.cos(a), -0.162 * Math.sin(a))
    )
  }
  k.box(3.635, 1.013, -0.378, 0.321, 0.085, 0.058, iron)
  k.box(3.672, 0.016, -0.203, 1.339, 0.107, 0.671, 'flags:#cbc3ba')
  const o = { x: 1.651, w: 2.672, h: 1.919, sill: 0.615, arch: 0.157 }
  plate(k, [...outline(o).slice(2), [0.315, 2.612], [2.987, 2.612]], [], cream, 0.063)
  plate(k, outline(o), [], 'plateGlass:#acb9be', 0.038)
  k.box(1.651, 0.194, -0.396, 2.736, 0.875, 0.932, cream)
  k.box(1.651, 0.632, 0.03, 2.855, 0.059, 0.247, ebony)
  for (const s of sides) k.box(1.651 + s * 1.295, 0.861, -0.413, 0.042, 0.462, 0.312, coffee)
  k.box(1.651, 1.112, -0.418, 2.721, 0.071, 0.596, '#805638')
  // Individual stands keep the shorter tarts in sight from the pavement.
  const cakes = [
    ['#773e2a', '#f2dfbf', 0.167],
    ['#ad7143', '#f9e0a1', 0.074],
    ['#d3924c', '#faf0d2', 0.151],
    ['#613a2d', '#854434', 0.189],
  ] as const
  for (const [row, y] of [0.665, 1.148].entries()) {
    for (let i = 0; i < 4; i++) {
      const x = 0.694 + 0.62 * i
      const [sponge, icing, h] = cakes[(i + row * 2) % 4]
      const lift = h < 0.1 ? 0.105 : 0
      if (lift) k.cyl(x, y + lift / 2, -0.391, 0.066, 0.122, lift, cream, 8)
      const bottom = y + lift + 0.024
      k.cyl(x, bottom - 0.012, -0.391, 0.217, 0.19, 0.024, white, 10)
      k.cyl(x, bottom + h / 2, -0.391, 0.174, 0.17, h, sponge, 10)
      if (!lift) k.cyl(x, bottom + h / 2, -0.391, 0.176, 0.176, 0.021, '#ffe2af', 10)
      k.cyl(x, bottom + h + 0.012, -0.391, 0.178, 0.176, 0.024, icing, 10)
      if (i !== row * 2)
        for (let j = -1; j <= 1; j++)
          k.cyl(
            x + j * 0.057,
            bottom + h + 0.039,
            -0.292 - Math.abs(j) * 0.018,
            0.012,
            0.023,
            0.03,
            '#b83c39',
            6
          )
      panel(k, x, y + 0.041, -0.121, 0.113, 0.078, cream)
      panel(k, x, y + 0.048, -0.119, 0.08, 0.012, coffee)
    }
  }
  for (const x of [0.236, 3.019, w - 0.201]) {
    k.box(x, 1.287, -0.211, x > 2 && x < 4 ? 0.104 : 0.369, 2.719, 0.61, cream)
    k.box(x, 0.186, -0.173, x > 2 && x < 4 ? 0.145 : 0.401, 0.507, 0.581, cream)
  }
  for (const x of [0.243, w - 0.211]) {
    k.box(x, 1.818, 0.121, 0.317, 1.452, 0.096, ebony)
    for (let j = 0; j < 8; j++) {
      panel(k, x, 1.186 + j * 0.167, 0.174, 0.263, 0.012, '#96805d')
      panel(k, x, 1.265 + j * 0.167, 0.177, 0.162 + 0.045 * (j % 2), 0.02, '#e9d9b0')
    }
    k.box(x, 2.903, 0.126, 0.36, 0.589, 0.236, cream)
    k.cyl(x, 2.604, 0.113, 0.139, 0.139, 0.33, cream, 10, 0, 0, Math.PI / 2)
    k.box(x, 2.96, 0.252, 0.235, 0.307, 0.066, '#dac49b')
  }
  k.box(w / 2, 2.841, -0.065, w, 0.717, 0.33, cream)
  k.box(w / 2, 2.819, 0.124, w - 0.775, 0.427, 0.093, ebony)
  k.sign(w / 2, 2.815, 0.178, 2.659, 0.344, 'Le Patissier', 'transparent', '#e3c988', 0, {
    font: 'Georgia, serif',
    weight: 500,
    height: 0.97,
    tracking: 0.038,
    border: false,
  })
  for (const x of [0.981, 1.667, 2.362]) {
    k.box(x, 2.174, -0.556, 0.018, 0.781, 0.018, coffee)
    k.cyl(x, 1.814, -0.556, 0.065, 0.157, 0.151, 'metal:#a97742', 8)
    k.cyl(x, 1.73, -0.556, 0.092, 0.092, 0.036, '!#ffe2a1', 8)
  }
}

export default {
  id: 'w1288738596',
  name: 'Balustraded shop at 11 St John’s Street',
  view: [42.445, -455.233, 46.637, -451.541, 3.972],
  wall: stucco,
  roof: slate,
  eaves: 9.232,
  roofRise: 0.372,
  mass(k, { points: p }) {
    along(k, p[0], p[1], (w) => {
      teaRoom(k, w)
      joinery(k, w)
      balustrade(k, w)
    })
    along(k, p[1], p[2], (w) => {
      const openings = [3.859, 6.713].map((sill) => ({ x: 0.947, sill, w: 0.912, h: 1.929 }))
      const side = 0.947
      pierced(k, rect(0, -0.69, w, 9.223), openings, stucco, 0.157, shadow)
      for (const o of openings) casement(k, o, false, true)
      panel(k, side, 1.611, 0.022, 1.084, 2.029, ebony)
      panel(k, side, 1.618, 0.041, 0.973, 1.876, 'glass:#485059')
      k.box(side, 2.824, 0.083, 1.542, 0.426, 0.196, coffee)
      k.box(side, 0.566, 0.066, 1.243, 0.084, 0.147, trim)
      for (const direction of sides) {
        k.box(side + direction * 0.582, 1.604, 0.048, 0.093, 2.067, 0.085, trim)
      }
      panel(k, side, 2.825, 0.187, 1.313, 0.284, '#a76867')
      panel(k, side, 2.826, 0.193, 0.637, 0.043, '#e1d3b0')
      panel(k, side, 1.269, 0.049, 0.568, 0.774, '#ded0b5')
      for (let row = 0; row < 5; row++)
        panel(k, side, 1.034 + row * 0.111, 0.056, 0.408 - (row % 2) * 0.098, 0.027, coffee)
      for (const y of [2.97, 6.439, 9.154]) k.box(w / 2, y, 0.055, w, 0.115, 0.199, trim)
      const x = 2.821
      panel(k, x, 5.161, 0.014, 2.002, 7.763, shadow)
      panel(k, x, 5.162, 0.028, 1.848, 7.614, stucco)
      for (let i = 0; i < 6; i++) {
        for (const u of i % 2 ? [x] : [x - 0.389, x + 0.389]) {
          k.box(u, 2.243 + i * 1.142, 0.062, 0.422, 0.422, 0.065, shadow, 0, 0, Math.PI / 4)
          k.box(u, 2.243 + i * 1.142, 0.09, 0.337, 0.337, 0.079, trim, 0, 0, Math.PI / 4)
        }
      }
      pipe(k, w - 0.152, 9.179)
      balustrade(k, w)
    })

    // The narrow court end sits below the ornate street front.
    const turn: Vec2 = [51.337, -451.692]
    along(k, p[2], p[3], (w) => plate(k, rect(0, -0.66, w, 7.204), [], gault))
    along(k, p[3], p[4], (w) => {
      const lights = [1.198, 2.784].map((x) => ({ x, sill: 3.848, h: 1.547, w: 0.871 }))
      lights.push({ x: 2.785, sill: 1.006, h: 1.504, w: 0.868 })
      pierced(
        k,
        [
          [0, -0.69],
          [w, -0.69],
          [w, 7.204],
          [w / 2, 9.572],
          [0, 7.204],
        ],
        lights,
        gault
      )
      for (const o of lights) sash(k, o)
      pipe(k, 0.206, 7.2)
    })
    along(k, p[4], turn, (w) => plate(k, rect(0, -0.66, w, 7.204), [], gault))
    along(k, turn, p[0], (w) => plate(k, rect(0, -0.66, w, 9.231), [], gault))
    along(k, p[2], turn, (w) => plate(k, rect(0, 7.087, w, 9.475), [], gault))
    const at = ([x, z]: Vec2, h: number): Point => [x, h, z]
    pitch(
      k,
      [p[0], p[1], p[2], turn].map((p) => at(p, 9.235)),
      slate
    )
    const a: Point = [50.1985, 9.57, -449.461],
      b: Point = [62.175, 9.57, -443.58]
    pitch(k, [at(p[2], 7.204), a, b, at(p[3], 7.204)], slate)
    pitch(k, [a, at(turn, 7.204), at(p[4], 7.204), b], slate)
    k.at(56.903, 0, -447.046, -0.49, () => pots(k, 0, 0, 7.133, 9.966, gault, 2))
    return true
  },
} satisfies BuildingDetail
