import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { entrance, fanlight, lane, oriel } from '../angelCourt'
import { knitTable, wardrobe } from '../trinityTailoring'
import { dressForm } from './displayForms'
import { sashWindow } from './sashWindow'

// Trinity College's Angel Court, at the turn into Trinity Lane. A three-light
// oriel sits on the corner column. The other arches have raised shop sills.
// Paired photographs in public/trinity, credits for reiss.jpg and angel.jpg.
const stone = 'portland:#d7c1a1',
  lit = 'portland:#e7d3b5',
  shade = 'stone:#b5a08a',
  iron = 'metal:#2d2926'
// Slate dormers above the arcade, between two projecting stone bays.
function upper(k: Kit, w: number) {
  const roof = 'slate:#bbaea8'
  const mid = -0.025 * w
  k.box(mid, 8.631, 0.066, w * 0.607, 3.754, 0.157, roof)
  k.box(mid, 6.802, 0.084, w * 0.62, 0.141, 0.393, stone)
  for (const t of [-0.207, -0.052, 0.184]) {
    const u = t * w
    for (const y of [5.319, 8.214]) {
      const depth = y > 7 ? 0.228 : 0.116
      const casing = y > 7 ? roof : lit
      for (const s of [-1, 1])
        sashWindow(k, u + s * 0.278, y, depth + 0.038, 0.493, 1.505, 2, y > 7 ? '#343535' : '#bfae8f')
      for (const s of [-1, 0, 1]) k.box(u + s * 0.562, y, depth + 0.053, 0.093, 1.642, 0.195, casing)
      for (const s of [-1, 1]) k.box(u, y + s * 0.828, depth + 0.058, 1.332, 0.121, 0.267, casing)
      if (y > 7)
        for (const side of [-1, 1])
          k.box(u + side * 0.335, 9.22, 0.223, 0.856, 0.085, 0.545, roof, 0, 0, -side * 0.46)
    }
  }
  oriel(k, -0.418 * w, 0.162 * w)
  oriel(k, 0.392 * w, 0.216 * w)
  // Carved cartouche below the flue. Keep the relief without a photographic shield.
  const heraldry = 0.061 * w
  k.ball(heraldry, 5.27, 0.18, 0.284, 0.38, 0.121, shade)
  k.box(heraldry, 5.663, 0.166, 0.581, 0.114, 0.229, lit)
  k.box(heraldry, 5.26, 0.291, 0.069, 0.456, 0.079, lit)
  for (const s of [-1, 1]) k.ball(heraldry + 0.28 * s, 5.52, 0.202, 0.104, 0.122, 0.122, stone)
  k.box(0.061 * w, 8.644, 0.202, 1.287, 4.028, 0.319, stone)
  k.box(0.061 * w, 10.629, 0.199, 1.458, 0.266, 0.408, lit)
  for (const s of [-1, 1]) {
    k.rod(0.061 * w + s * 0.905, 4.114, 0.166, 0.061 * w + s * 0.353, 6.444, 0.182, 0.073, lit, 9)
    const stack = 0.061 * w + s * 0.325
    k.cyl(stack, 11.601, -0.14, 0.303, 0.336, 1.932, 'brick:#bc7357', 12)
    k.cyl(stack, 12.568, -0.14, 0.342, 0.352, 0.165, shade, 12)
    for (const side of [-1, 1])
      k.rod(stack + side * 0.134, 12.61, -0.14, stack + side * 0.09, 13.04, -0.14, 0.042, lit, 6)
    k.cyl(stack, 13.052, -0.14, 0.071, 0.155, 0.104, shade, 8)
  }
}
function arcade(k: Kit, marks: number[], turn = false) {
  for (const [index, x] of marks.entries()) {
    // The first arch on the lane springs from the street's last column.
    if (turn && index === 0) continue
    const radius = index === 0 || index === marks.length - 1 ? 0.214 : 0.157
    k.cyl(x, 1.308, 0.147, radius, radius + 0.028, 2.616, stone, 12)
    for (const [y, m, g] of [
      [0.109, 1.36, 0.206],
      [0.272, 1.16, 0.106],
      [2.354, 1.13, 0.051],
      [2.443, 1.29, 0.124],
      [2.56, 1.49, 0.118],
    ])
      k.cyl(x, y, 0.146, radius * m, radius * m, g, y > 2.3 ? lit : shade, 12)
    if (!turn && index === marks.length - 1) {
      k.cyl(x, 3.165, 0.147, 0.353, 0.197, 1.119, stone, 8)
      k.cyl(x, 3.716, 0.147, 0.384, 0.357, 0.084, lit, 8)
      for (let i = 0; i <= 6; i++) {
        const a = (Math.PI * i) / 6
        const u = Math.sin(a),
          v = Math.cos(a)
        k.rod(x + 0.212 * u, 2.748, 0.147 + 0.212 * v, x + 0.327 * u, 3.525, 0.147 + 0.327 * v, 0.036, lit)
      }
    }
    if (index === 0) continue
    const start = marks[index - 1],
      origin = (start + x) / 2,
      span = x - start
    fanlight(k, origin, span)
    for (const [d, z, thick, tone] of [
      [0.072, 0.242, 0.098, stone],
      [0.025, 0.296, 0.033, lit],
      [0.198, 0.183, 0.025, shade],
    ] as const) {
      const r = span / 2 - d,
        ry = 1.033 - d * 0.74
      for (let i = 0; i < 16; i++) {
        const a = (Math.PI * i) / 16,
          b = a + Math.PI / 16
        k.rod(
          origin + r * Math.cos(a),
          2.537 + ry * Math.sin(a),
          z,
          origin + r * Math.cos(b),
          2.537 + ry * Math.sin(b),
          z,
          thick,
          tone,
          7
        )
      }
    }
    k.box(origin, 3.582, 0.239, 0.207, 0.295, 0.234, lit)
    for (const dx of [-0.061, 0, 0.061]) k.box(origin + dx, 3.578, 0.368, 0.026, 0.211, 0.034, stone)
    k.box(origin, 2.489, 0.154, span - 0.341, 0.055, 0.102, 'metal:#afa692')
  }
}
// Local origin is the corner column. Trinity Lane slopes away from
// the window line, leaving a small triangular return at the threshold.
function showroom(k: Kit) {
  const oak = 'weatheredOak:#805e44'
  const paleOak = 'weatheredOak:#b68f62'
  const plaster = 'plaster:#e9d8ba'
  const wool = [
    '#373744',
    '#49434b',
    '#5a585a',
    '#b69d80',
    '#d8c0a2',
    '#e7d1bb',
    '#e5dac0',
    '#d8cdb8',
    '#514847',
    '#27252c',
  ]
  const floor = 0.13
  k.box(-6.445, 0.015, -3.67, 12.89, 0.23, 7.34, oak)
  k.box(-6.445, 3.194, -3.67, 12.89, 0.102, 7.34, '#dcd1bd')
  k.tri([0, floor, 0], [0.445, floor, -2.245], [0, floor, -2.245], oak)
  k.tri([0, 3.143, 0], [0, 3.143, -2.245], [0.445, 3.143, -2.245], '#dcd1bd')
  k.box(-6.445, 1.6, -7.287, 12.89, 3.2, 0.098, plaster)
  k.box(-12.845, 1.6, -3.67, 0.116, 3.2, 7.34, plaster)
  k.box(-0.058, 1.6, -4.784, 0.116, 3.2, 5.112, plaster)
  k.box(0.21, 1.6, -2.245, 0.47, 3.2, 0.099, plaster)
  k.box(-6.445, 0.226, -7.219, 12.672, 0.195, 0.062, oak)

  // The Trinity Lane photograph shows bags above golden rails of
  // neutral tailoring with a lower island of knitwear in the foreground.
  k.at(-4.825, floor, -2.271, Math.PI / 2, () => wardrobe(k, paleOak, wool))
  k.box(-5.153, 1.388, -2.271, 0.067, 2.516, 1.681, oak)
  k.at(-3.28, floor, -2.405, Math.PI / 2, () => knitTable(k, oak, wool))
  for (const x of [-2.103, -3.902, -9.22, -11.013]) {
    k.at(x, floor, -6.923, 0, () => wardrobe(k, paleOak, x < -4 ? wool.slice().reverse() : wool))
  }
  for (const z of [-3.655, -5.48]) {
    k.at(-0.437, floor, z, -Math.PI / 2, () => wardrobe(k, oak, wool))
    k.at(-12.458, floor, z, Math.PI / 2, () => wardrobe(k, oak, wool))
  }
  k.at(-8.974, floor, -3.217, -0.125, () => knitTable(k, paleOak, wool))
  // An inset brass frame runs round the name panel above the till.
  k.box(-6.541, 1.631, -7.202, 2.901, 2.838, 0.083, 'metal:#b08c58')
  k.box(-6.541, 1.631, -7.146, 2.809, 2.745, 0.053, '#514139')
  k.sign(-6.541, 2.143, -7.112, 1.884, 0.359, 'REISS', 'transparent', '#f5e3c4', 0, {
    font: 'Arial',
    tracking: 0.153,
    weight: 500,
  })
  k.box(-6.541, 0.604, -5.872, 2.754, 0.948, 0.726, oak)
  k.box(-6.541, 1.114, -5.872, 2.862, 0.072, 0.782, 'honedStone:#ccba9c')
  k.box(-6.541, 1.058, -5.506, 2.729, 0.022, 0.026, '!#ffde9e')
  k.box(-7.106, 1.303, -5.84, 0.426, 0.313, 0.064, iron, -0.25)
  for (const x of [-5.991, -5.674]) {
    k.box(x, 1.354, -5.871, 0.292, 0.408, 0.151, '#ecdab5')
    for (const s of [-1, 1]) k.rod(x + s * 0.082, 1.556, -5.871, x, 1.68, -5.871, 0.009, iron, 4)
  }
  for (const z of [-1.26, -3.679, -6.12]) {
    k.box(-6.56, 3.115, z, 11.829, 0.06, 0.062, iron)
    for (let i = 0; i < 7; i++) {
      const x = -1.16 - i * 1.801
      k.cyl(x, 3.016, z, 0.074, 0.074, 0.142, iron, 8)
      k.cyl(x, 2.938, z, 0.059, 0.059, 0.015, '!#fff0cd', 8)
    }
  }
}

export default {
  id: 'w166155959',
  shopOpenings: [
    { from: [43.34, -323.6], to: [39.29, -336.13], head: 2.488, span: [0.029, 0.993] },
    { from: [39.29, -336.13], to: [35.48, -335.68], head: 2.455, span: [0.026, 0.571] },
  ],
  name: 'Reiss · 26 Trinity Street',
  aliases: ['Reiss Cambridge', 'Angel Court'],
  view: [48.21, -334.62, 41.16, -330.34, 3.51],
  wall: 'portland:#d6c7ab',
  facade(k, { x, z, w, h, yaw }) {
    if (Math.sin(yaw) > 0.76 && x > 39) {
      if (z > -323) {
        // The short return continues the next shop's white multi-pane glazing.
        k.box(0, 1.994, 0.051, w, 3.974, 0.171, '#e8e3d7')
        for (const s of [-1, 1]) {
          const u = s * w * 0.244
          sashWindow(k, u, 1.913, 0.139, w * 0.441, 2.858, 4)
          for (const y of [0.412, 3.376, 3.814]) k.box(u, y, 0.192, w * 0.49, 0.109, 0.186, lit)
          for (const y of [5.579, 8.594]) {
            sashWindow(k, u, y, 0.015, 1.151, 1.884, 3)
            k.box(u, y - 0.992, 0.116, 1.281, 0.092, 0.218, shade)
          }
        }
        return true
      }
      const marks = [0.015, 0.175, 0.392, 0.609, 0.826].map((t) => (t - 0.5) * w)
      marks.push(w / 2 + 0.118)
      arcade(k, marks)
      k.at(w / 2, 0, 0, 0, () => showroom(k))
      for (const i of [0, 4]) entrance(k, (marks[i] + marks[i + 1]) / 2, marks[i + 1] - marks[i], true)
      upper(k, w)
      const mx = (marks[1] + marks[4]) * 0.5,
        width = marks[4] - marks[1]
      k.box(mx, 0.393, -0.391, width, 0.526, 0.722, '#ada083')
      k.box(mx, 0.67, -0.328, width, 0.041, 0.872, '#dfd0b2')
      k.box(mx, 0.328, 0.084, width, 0.656, 0.245, stone)
      for (const y of [0.077, 0.56, 0.656]) k.box(mx, y, 0.176, width, 0.067, 0.258, lit)
      for (let i = 1; i < 4; i++) {
        const centre = (marks[i] + marks[i + 1]) * 0.5
        // Set the displays back from the arcade. Keep a dark reveal between
        // the shop floor and stone, with the name on the glazing line.
        const size = marks[i + 1] - marks[i] - 0.257
        for (const s of [-1, 1]) {
          k.box(centre + s * 1.028, 2.302, -0.126, 0.064, 0.412, 0.073, iron)
          k.cyl(centre + s * 1.028, 2.128, -0.128, 0.039, 0.108, 0.114, 'metal:#b0906b', 9)
          k.cyl(centre + s * 1.028, 2.068, -0.128, 0.086, 0.086, 0.009, '!#ffe7b2', 9)
        }
        k.box(centre, 1.566, 0.206, size, 1.802, 0.008, 'plateGlass:#93abbb')
        k.box(centre, 2.479, 0.282, size, 0.029, 0.238, 'metal:#bab6ab')
        k.box(centre, 0.671, 0.224, size, 0.039, 0.304, '#b8a992')
        for (const s of [-1, 1])
          k.box(centre + s * (size / 2 - 0.012), 1.564, 0.144, 0.046, 1.819, 0.143, shade)
        if (i !== 2)
          k.sign(centre, 2.343, 0.214, 1.019, 0.166, 'REISS', 'transparent', '#fffdf2', 0, {
            font: 'Arial',
            weight: 500,
            height: 0.839,
            tracking: 0.159,
          })
        const tone = ['', '#2f3032', '#dcc196', '#d4c5a7'][i]
        k.at(0, 0, -0.576, 0, () => {
          dressForm(k, centre + (i === 1 ? 0.61 : -0.51), 0.691, tone, i === 2 ? 'skirt' : 'jacket')
          if (i === 1) dressForm(k, centre - 0.487, 0.69, '#af957a', 'skirt')
        })
        k.box(centre, 0.298, 0.212, 0.44, 0.148, 0.028, shade)
        for (let j = -2; j < 3; j++) k.box(centre + j * 0.072, 0.299, 0.23, 0.052, 0.077, 0.012, iron)
      }
      k.box(0, 3.812, 0.073, w, 0.118, 0.504, stone)
      k.box(0, 3.916, 0.083, w, 0.078, 0.539, 'slate:#574b40')
      // Hanging sign reads in both directions under the projecting corner.
      const u = 0.343 * w
      k.box(u, 4.932, 0.812, 0.054, 0.063, 1.381, iron)
      k.box(u, 4.274, 1.024, 0.077, 1.191, 0.871, iron)
      for (const s of [-1, 1])
        k.sign(u + s * 0.041, 4.044, 1.024, 0.78, 0.202, 'REISS', 'transparent', '#f1eee8', (s * Math.PI) / 2, {
          font: 'Arial',
          weight: 500,
          tracking: 0.079,
        })
      return true
    }
    if (Math.cos(yaw) < -0.76 && z < -334) {
      if (x > 35.47) {
        const left = -w / 2 - 0.118,
          right = -w / 2 + 2.269
        arcade(k, [left, right], true)
        entrance(k, (left + right) / 2, right - left)
        k.box((left + right) / 2, 3.805, 0.164, 2.586, 0.143, 0.478, stone)
      }
      lane(k, x, w, h)
      return true
    }
    return false
  },
} satisfies BuildingDetail
