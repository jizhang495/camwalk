import { panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'

// Interior views in One Two Culinary Stew (March 2018) and The Ivy's
// Cambridge header photograph. The original artwork and the distribution
// of tables around the bar are interpretations of those views.
const walnut = 'weatheredOak:#573729'
const brass = 'metal:#d3a35c'
const gilt = '#e7ba65'
const blue = '#97aeb7'
const iron = 'metal:#372b27'
const linen = '#fff2db'
const leather = '#bb5d36'
const jade = '#09745a'
const glow = '!#ffdea0'
const marble = 'honedStone:#ffefd7'
const sides = [-1, 1]

function pendant(k: Kit, x: number, z: number) {
  k.cyl(x, 2.741, z, 0.01, 0.01, 0.47, brass, 6)
  k.cyl(x, 2.544, z, 0.039, 0.055, 0.086, brass, 8)
  k.ball(x, 2.357, z, 0.171, 0.171, 0.171, glow)
  k.cyl(x, 2.36, z, 0.176, 0.176, 0.026, iron, 16)
  // The thin cage passes down both sides of the opal globe.
  for (let i = 0; i < 14; i++) {
    const a = ((i + 0.5) * Math.PI) / 7
    k.box(x, 2.357 + Math.cos(a) * 0.171, z + Math.sin(a) * 0.171, 0.022, 0.012, 0.079, iron, a)
  }
}

// A pair of burnished metal palms, each inside its own curved light.
// Fold the fronds over their midrib for different tints on either side.
function palm(k: Kit, x: number) {
  const z = -0.493
  k.box(x, 0.211, z, 0.398, 0.419, 0.383, walnut)
  k.box(x, 0.421, z, 0.406, 0.021, 0.388, brass)
  for (const s of sides) {
    const h = s > 0 ? 1.803 : 1.303
    const u = x + s * 0.109
    k.rod(x, 0.425, z, u, h, z, 0.037, brass)
    for (let i = 0; i < 9; i++) {
      const a = i * 2.4,
        spread = 0.262 + 0.049 * (i % 3),
        rise = 0.12 + 0.086 * (i % 4)
      const p: Point = [u, h, z]
      const point = (r: number, dy: number, t: number): Point => [
        u + Math.sin(a) * r + Math.cos(a) * t,
        h + dy,
        z + Math.cos(a) * r - Math.sin(a) * t,
      ]
      const ridge = point(spread * 0.62, rise, 0)
      const tip = point(spread, rise - 0.138, 0)
      for (const side of sides) {
        const edge = point(spread * 0.59, rise - 0.05, side * 0.037)
        k.tri(p, edge, ridge, side < 0 ? gilt : brass)
        k.tri(ridge, edge, tip, side < 0 ? brass : '#b7803d')
      }
    }
  }
}

function frame(k: Kit, x: number, y: number, w: number, h: number, i: number) {
  const ink = ['#263755', '#ab353b', '#056353', '#37353a', '#ba642e']
  k.box(x, y, 0.034, w, h, 0.063, i % 3 ? brass : walnut)
  panel(k, x, y, 0.067, w - 0.036, h - 0.036, linen)
  panel(k, x, y, 0.07, w - 0.112, h - 0.112, ink[i % 5], 0.71, 1.19)
  if (i % 3 === 0) {
    // Crossed college oars.
    for (const s of sides) {
      stroke(k, x - s * w * 0.297, y - h * 0.361, x + s * w * 0.223, y + h * 0.256, 0.073, 0.018, gilt)
      stroke(
        k,
        x + s * w * 0.14,
        y + h * 0.158,
        x + s * w * 0.298,
        y + h * 0.343,
        0.077,
        0.102,
        s < 0 ? linen : '#de7350'
      )
    }
  } else if (i % 3 === 1) {
    // Geometric interlocking kites.
    for (let j = 0; j < 3; j++) {
      const u = x + (j - 1) * w * 0.233
      const v = y + (j === 1 ? 0.116 : -0.122) * h
      const l: Point = [u - w * 0.115, v, 0.073],
        r: Point = [u + w * 0.115, v, 0.073]
      k.tri(l, r, [u, v + h * 0.241, 0.073], j === 1 ? linen : gilt)
      k.tri(r, l, [u, v - h * 0.241, 0.073], ink[(i + j + 1) % 5])
    }
  } else {
    // A gold disc and a row of racing blades.
    k.cyl(x, y, 0.073, w * 0.293, w * 0.293, 0.005, '#dc9145', 12, Math.PI / 2)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * w * 0.124
      panel(k, u, y, 0.078, 0.018, h * 0.73, '#292739')
      panel(k, u, y + h * 0.144, 0.079, w * 0.087, h * 0.244, j % 2 ? linen : '#2c3045')
    }
  }
}

function gallery(k: Kit, count: number, offset: number) {
  for (let j = 0; j < count; j++) {
    const x = (j - (count - 1) / 2) * 1.436,
      i = offset + j
    const s = j % 2 ? 1 : -1
    frame(k, x + s * 0.263, 1.821, 0.828, 1.562, i)
    for (const side of sides) frame(k, x - s * 0.453, 1.821 + side * 0.399, 0.486, 0.765, i + side + 3)
    k.box(x, 2.698, 0.125, 0.066, 0.034, 0.25, brass)
    k.box(x, 2.682, 0.246, 0.519, 0.044, 0.067, brass)
    k.box(x, 2.655, 0.246, 0.481, 0.014, 0.058, glow)
  }
}

// Coordinates within each stretch of blue panelling face into the room.
function wall(k: Kit, w: number) {
  k.box(0, 1.48, -0.056, w, 3.012, 0.112, blue)
  k.box(0, 0.445, 0.016, w, 0.891, 0.043, '#748f9d')
  k.box(0, 0.073, 0.041, w, 0.146, 0.086, '#414c4b')
  k.box(0, 0.93, 0.042, w, 0.072, 0.116, '#acc0c4')
  k.box(0, 2.849, 0.072, w, 0.192, 0.15, linen)
  k.box(0, 2.781, 0.101, w, 0.043, 0.195, '#d4c2ab')
  k.box(0, 2.935, 0.149, w, 0.057, 0.297, linen)
}

function banquette(k: Kit, w: number) {
  k.box(0, 0.186, 0.357, w, 0.37, 0.621, walnut)
  k.box(0, 0.422, 0.385, w, 0.123, 0.633, leather)
  k.box(0, 0.736, 0.138, w, 0.544, 0.14, leather)
  const count = Math.round(w / 0.229)
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    k.box(x, 0.732, 0.213, w / count - 0.006, 0.532, 0.091, i % 2 ? '#c6673e' : leather, -0.119)
  }
  for (let i = 0; i < Math.floor(w / 0.91); i++) {
    const x = 0.49 - w / 2 + i * 0.923
    k.box(x, 0.658, 0.364, 0.412, 0.368, 0.145, ['#d7a338', '#074d4b', '#e49178'][i % 3], -0.26, 0.115, 0.09)
  }
  for (const s of sides) k.box(s * (w / 2 - 0.059), 0.426, 0.344, 0.118, 0.842, 0.69, walnut)
}

function setting(k: Kit) {
  k.cyl(0, 0.777, 0.297, 0.123, 0.113, 0.022, linen, 12)
  k.box(0, 0.799, 0.297, 0.181, 0.022, 0.088, '#e8d9c1', 0, 0.32)
  for (const s of sides) k.box(s * 0.158, 0.772, 0.287, 0.017, 0.013, 0.205, 'metal:#c4bcb1')
  k.cyl(-0.133, 0.821, 0.114, 0.006, 0.006, 0.112, '#d4cbb6', 6)
  k.cyl(-0.133, 0.905, 0.114, 0.035, 0.029, 0.084, 'glass:#cbb9a3', 8)
}

function table(k: Kit, round: boolean) {
  k.cyl(0, 0.364, 0, 0.043, 0.043, 0.728, iron, 8)
  k.cyl(0, 0.031, 0, 0.265, 0.265, 0.062, iron, 12)
  if (round) k.cyl(0, 0.736, 0, 0.5, 0.5, 0.061, walnut, 16)
  else {
    k.box(0, 0.745, 0, 0.898, 0.043, 0.882, linen)
    for (const s of sides) k.box(0.444 * s, 0.631, 0, 0.016, 0.218, 0.889, '#ece1cd')
  }
  for (const s of sides) k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => setting(k))
  k.cyl(0, 0.807, 0, 0.041, 0.041, 0.085, glow, 8)
  // A curved green tub chair or a straight-backed dining chair.
  k.box(0, 0.452, 0.704, 0.487, 0.11, 0.463, round ? jade : '#c99658')
  for (const x of [-0.19, 0.19]) for (const z of [0.54, 0.884]) k.box(x, 0.21, z, 0.038, 0.42, 0.038, walnut)
  for (const s of sides)
    k.box(
      s * 0.198,
      0.669,
      round ? 0.85 : 0.894,
      round ? 0.169 : 0.042,
      0.435,
      0.064,
      round ? jade : walnut,
      0,
      s * 0.526
    )
  k.box(0, 0.782, 0.912, 0.424, round ? 0.382 : 0.214, 0.078, round ? jade : walnut)
}

function backBar(k: Kit) {
  // Shelves with a darker mirror behind the bottles.
  k.box(0, 1.35, 0.083, 3.672, 2.697, 0.136, walnut)
  panel(k, 0, 1.662, 0.154, 3.528, 1.785, 'glass:#75634d')
  for (const x of [-1.778, -0.614, 0.614, 1.778]) k.box(x, 1.722, 0.258, 0.055, 1.89, 0.309, brass)
  const bottle = ['#503c35', '#92472a', '#40482d', '#b17535', '#586243', '#8f4e2f', '#517075']
  for (let i = 0; i < 3; i++) {
    const y = 1.065 + 0.481 * i
    k.box(0, y - 0.019, 0.306, 3.62, 0.038, 0.376, i ? brass : marble)
    k.box(0, y + 0.017, 0.185, 3.563, 0.034, 0.04, glow)
    for (let j = 0; j < 24; j++) {
      const x = (j - 11.5) * 0.147
      const h = 0.142 + ((i * 7 + j * 3) % 5) * 0.021
      const shade = bottle[(i * 5 + Math.floor(j / 2)) % bottle.length]
      k.cyl(x, y + h / 2, 0.354, 0.043, 0.043, h, shade, 8)
      k.cyl(x, y + h + 0.044, 0.354, 0.018, 0.018, 0.088, shade, 6)
      panel(k, x, y + h * 0.47, 0.398, 0.072, 0.083, j % 3 ? '#edcca0' : '#c39a6e')
    }
  }
}

function stool(k: Kit) {
  k.cyl(0, 0.027, 0, 0.217, 0.217, 0.054, iron, 12)
  k.cyl(0, 0.39, 0, 0.047, 0.047, 0.716, iron, 8)
  k.cyl(0, 0.76, 0, 0.238, 0.238, 0.109, '#c18746', 12)
  for (const x of [-0.171, 0.171]) k.box(x, 0.842, 0.181, 0.024, 0.302, 0.023, iron)
  k.box(0, 1.016, 0.213, 0.413, 0.216, 0.068, '#cda064')
}

function barLamp(k: Kit) {
  k.cyl(0, 1.121, 0, 0.081, 0.081, 0.043, brass, 8)
  k.cyl(0, 1.224, 0, 0.019, 0.019, 0.184, brass, 8)
  k.cyl(0, 1.31, 0, 0.109, 0.109, 0.024, glow, 12)
  k.ball(0, 1.331, 0, 0.111, 0.076, 0.111, brass)
}

function flowers(k: Kit) {
  k.ball(0, 1.214, 0, 0.152, 0.123, 0.152, brass)
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4,
      r = 0.121 + 0.043 * (i % 4)
    const x = r * Math.cos(a),
      z = r * Math.sin(a)
    const y = 1.536 + 0.054 * ((i * 5) % 7)
    k.rod(0, 1.301, 0, x, y, z, 0.008, '#5c6731', 5)
    k.ball(x * 0.8, y - 0.11, z * 0.8, 0.09, 0.102, 0.08, '#46612c')
    k.ball(x, y, z, 0.055, 0.07, 0.05, ['#e27358', '#c73b61', '#f3b341', '#985177'][i % 4])
  }
}

// Follow the same rounded corner with the red counter, its brass ribs,
// the white marble top and the suspended rack of inverted glasses.
function bar(k: Kit) {
  k.at(0.253, 0, -6.798, Math.PI / 2, () => backBar(k))
  k.at(0.527, 0, -4.26, 0, () => flowers(k))
  const centres: [number, number, number][] = [[0.27, -4.62, 0]]
  for (let j = 0; j <= 8; j++) centres.push([2.209, -4.62, (j * Math.PI) / 16])
  centres.push([2.209, -9.068, Math.PI / 2])
  for (let i = 1; i < centres.length; i++) {
    const edge = (j: number, y: number, r: number): Point => {
      const [x, z, a] = centres[j]
      return [x + r * Math.sin(a), y, z + r * Math.cos(a)]
    }
    const strip = (r: number, y: number, R: number, Y: number, tint: string) =>
      sheet(k, edge(i - 1, y, r), edge(i, y, r), edge(i, Y, R), edge(i - 1, Y, R), tint)
    strip(0.627, 0, 0.627, 0.172, brass)
    strip(0.627, 0.172, 0.627, 1.01, '#972d3b')
    strip(0.693, 1.01, 0.693, 1.1, marble)
    strip(0.693, 1.1, 0.042, 1.1, marble)
    strip(0.042, 1.1, 0.042, 0, walnut)
    strip(0.718, 2.549, 0.718, 2.97, '#75513a')
    strip(0.721, 2.549, 0.721, 2.603, gilt)
    strip(0.721, 2.786, 0.721, 2.848, brass)
    strip(0.042, 2.55, 0.718, 2.55, glow)
    const a = edge(i - 1, 0, 0.642),
      b = edge(i, 0, 0.642)
    const n = Math.ceil(Math.hypot(a[0] - b[0], a[2] - b[2]) / 0.098)
    for (let j = 0; j < n; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / n,
        z = a[2] + ((b[2] - a[2]) * j) / n
      k.box(x, 0.579, z, 0.018, 0.868, 0.018, brass)
      if (j % 2) continue
      const yaw = (centres[i - 1][2] + centres[i][2]) / 2
      k.at(x, 0, z, yaw, () => {
        k.cyl(0, 2.49, -0.076, 0.007, 0.007, 0.117, gilt, 6)
        k.cyl(0, 2.384, -0.076, 0.046, 0.046, 0.114, 'glass:#e0cdb5', 8)
        k.box(0, 2.701, 0.083, 0.025, 0.181, 0.019, brass)
      })
    }
  }
  for (const x of [0.845, 1.649, 2.445]) {
    k.at(x, 0, -3.526, 0, () => stool(k))
    k.at(x, 0, -4.17, 0, () => barLamp(k))
  }
  for (let i = 0; i < 5; i++) {
    const z = -4.845 - i * 0.873
    k.at(3.278, 0, z, Math.PI / 2, () => stool(k))
    k.at(2.618, 0, z, 0, () => barLamp(k))
  }
}

function floor(k: Kit) {
  k.box(4.09, -0.085, -4.783, 7.8, 0.17, 8.65, marble)
  k.box(1.655, -0.097, -0.166, 2.93, 0.193, 0.589, marble)
  k.box(7.15, -0.097, -0.166, 1.68, 0.193, 0.589, marble)
  // Dark grid with honey-coloured inset squares along the aisle.
  for (let i = 0; i < 7; i++) {
    const x = 2.516 + i * 0.6
    k.box(x, 0.002, -4.765, 0.053, 0.004, 8.374, '#5c5045')
    if (i < 6)
      for (let j = 0; j < 14; j++) {
        const z = -0.861 - j * 0.6
        sheet(
          k,
          [x + 0.194, 0.005, z + 0.106],
          [x + 0.406, 0.005, z + 0.106],
          [x + 0.406, 0.005, z - 0.106],
          [x + 0.194, 0.005, z - 0.106],
          j % 2 ? '#bc894f' : '#cba064'
        )
      }
  }
  for (let j = 0; j < 15; j++) k.box(4.316, 0.003, -0.561 - j * 0.6, 3.653, 0.004, 0.053, '#5c5045')
}

export function brasserie(k: Kit) {
  k.at(0, 0.258, 0, 0, () => {
    floor(k)
    k.box(4.09, 3.041, -4.48, 7.8, 0.16, 9.215, linen)
    k.box(3.094, 2.944, -6.54, 5.609, 0.045, 4.999, '#b4814c')
    k.at(4.09, 0, -9.065, 0, () => {
      wall(k, 7.8)
      gallery(k, 5, 2)
    })
    for (const s of sides) {
      k.at(4.09 + s * 3.837, 0, -4.483, (-s * Math.PI) / 2, () => {
        wall(k, 9.19)
        if (s < 0) {
          k.at(-2.956, 0, 0, 0, () => {
            gallery(k, 2, 0)
            banquette(k, 2.659)
            for (const x of [-0.616, 0.616]) k.at(x, 0, 1.088, 0, () => table(k, true))
          })
        } else {
          gallery(k, 6, 1)
          k.at(-1.176, 0, 0, 0, () => {
            banquette(k, 5.853)
            for (let j = 0; j < 4; j++) k.at((j - 1.5) * 1.354, 0, 1.122, 0, () => table(k, false))
          })
        }
      })
    }
    for (const x of [3.061, 6.376]) palm(k, x)
    for (const x of [2.699, 6.716]) pendant(k, x, -0.794)
    for (const z of [-3.13, -5.36, -7.68]) pendant(k, 4.69, z)
    bar(k)
  })
}
