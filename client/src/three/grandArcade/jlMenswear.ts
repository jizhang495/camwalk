import type { Kit } from '../kit'
import { fashionRail } from './jlFashion'

// Lower ground, John Lewis Cambridge. The low chrome rails, folded shirts
// and wall of children's bags follow branch photographs. Colours, seasonal
// stock and the arrangement of individual displays are illustrative.
// https://www.johnlewis.com/our-shops/cambridge
// https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
const cream = '#f8f4e8',
  oak = '#c39163',
  steel = 'metal:#c7cac7',
  ink = '#222833',
  lamp = '!#fff4d7'
const sides = [-1, 1]
const departments = ['Menswear', 'Luggage', 'Nursery', 'Childrenswear', 'Sport']
const panels = ['#4f555f', '#d9c5ab', '#e7ddce', '#b8d4d2', '#324759']
const colours = [
  ['#333f55', '#87a5bc', '#f7f5ef', '#596353', '#455386', '#8e4140'],
  ['#b19468', '#ac493b', '#2a494b', '#738695', '#343750', '#cca64d'],
  ['#75a5a0', '#d8ab86', '#bb875e', '#476069', '#c1cca1', '#d9af61'],
  ['#ad423a', '#3d91ac', '#e1a342', '#6daa77', '#d8818d', '#644b8b'],
  ['#333843', '#d36239', '#287f86', '#b8bc63', '#814284', '#4564b4'],
]
type Tint = (i: number) => string
function palette(kind: number): Tint {
  const row = colours[kind % departments.length]
  const shift = Math.floor(kind / departments.length)
  return (i) => row[(i + shift) % row.length]
}

// Extrude a convex outline centred on the shelf. Both faces remain visible
// around a freestanding display. Keep the chamfers in the silhouette.
type Point = [number, number, number]
function extrude(k: Kit, outline: [number, number][], depth: number, colour: string) {
  const front = outline.map(([x, y]): Point => [x, y, depth / 2])
  const back = outline.map(([x, y]): Point => [x, y, -depth / 2])
  for (let i = 0; i < front.length; i++) {
    const j = (i + 1) % front.length
    k.tri(front[i], back[i], back[j], colour)
    k.tri(front[i], back[j], front[j], colour)
    if (i < 2) continue
    k.tri(front[0], front[i - 1], front[i], colour)
    k.tri(back[0], back[i], back[i - 1], colour)
  }
}

function stripe(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string, shade = 1) {
  const l = x - w / 2,
    r = x + w / 2,
    a = y - h / 2,
    b = y + h / 2
  const tone: Point = [shade, shade, shade]
  k.tri([l, a, z], [r, a, z], [r, b, z], colour, undefined, tone)
  k.tri([l, a, z], [r, b, z], [l, b, z], colour, undefined, tone)
}

// Two sizes of moulded shell on dark castors. The handle folds down on
// the upper shelves. Vary the facets of the flutes in the same material.
function suitcase(k: Kit, h: number, colour: string, extended: boolean) {
  const w = h * 0.32
  extrude(
    k,
    [
      [-w + 0.04, 0.06],
      [w - 0.04, 0.06],
      [w, 0.1],
      [w, h - 0.05],
      [w - 0.05, h],
      [-w + 0.05, h],
      [-w, h - 0.05],
      [-w, 0.1],
    ],
    0.286,
    colour
  )
  const lift = extended ? 0.32 : 0.055
  for (const s of sides) {
    k.box(s * w * 0.72, 0.031, 0, 0.051, 0.062, 0.119, ink)
    stripe(k, s * 0.078, h + lift / 2, -0.094, 0.021, lift, steel)
  }
  k.box(0, h + lift, -0.094, 0.217, 0.036, 0.051, ink)
  for (let i = -2; i <= 2; i++) {
    const x = i * w * 0.31
    const a: Point = [x, 0.13, 0.152],
      b: Point = [x, h - 0.068, 0.152]
    for (const s of sides) {
      const c: Point = [x + 0.016 * s, 0.155, 0.143],
        d: Point = [c[0], h - 0.092, c[2]]
      k.tri(a, s > 0 ? c : d, s > 0 ? d : c, colour, undefined, [1, 0.69, 0.69])
      k.tri(s > 0 ? a : b, d, s > 0 ? b : a, colour, undefined, [1, 0.69, 1])
    }
  }
  stripe(k, 0, h - 0.134, 0.156, 0.081, 0.036, steel)
}

function pack(k: Kit, colour: string, trim: string) {
  extrude(
    k,
    [
      [-0.139, 0],
      [0.139, 0],
      [0.139, 0.279],
      [0.084, 0.35],
      [-0.084, 0.35],
      [-0.139, 0.279],
    ],
    0.132,
    colour
  )
  k.box(0, 0.106, 0.081, 0.246, 0.142, 0.049, trim)
  stripe(k, 0, 0.146, 0.108, 0.237, 0.009, ink)
  stripe(k, 0, 0.245, 0.068, 0.066, 0.048, cream)
  for (const side of sides) stripe(k, side * 0.045, 0.379, 0, 0.015, 0.062, ink)
  stripe(k, 0, 0.41, 0, 0.103, 0.016, ink)
}

function shirts(k: Kit, colour: string) {
  k.box(0, 0.061, 0, 0.372, 0.122, 0.356, colour)
  k.box(0, 0.1525, 0, 0.351, 0.061, 0.341, colour, 0, -0.053)
  for (const s of sides) {
    stripe(k, 0, 0.061, s * 0.179, 0.371, 0.009, colour, 0.46)
    k.tri([s * 0.099, 0.183, -0.091], [0, 0.219, -0.11], [s * 0.042, 0.183, 0.016], cream)
  }
}

function clothing(k: Kit, kind: number, kids: boolean, tint: Tint) {
  const height = kids ? 1.18 : 1.48
  for (const s of sides) {
    k.at(s * 1.77, 0.147, 0, (s * Math.PI) / 2, () =>
      fashionRail(k, 2.096, height, kind + s + 1, kids ? 0.48 : 0.64)
    )
    k.box(s * 1.19, 0.459, 0, 0.061, 0.624, 1.54, oak)
  }
  k.box(0, 0.799, 0, 2.58, 0.056, 1.77, cream)
  k.box(0, 0.347, 0, 2.322, 0.055, 1.54, oak)
  for (const s of sides)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      for (let i = 0; i < 4; i++) {
        k.at((i - 1.5) * 0.606, 0.827, 0.46, -0.09, () => {
          if (kids) pack(k, tint(i), tint(i + 2))
          else shirts(k, tint(i + s + 1))
        })
      }
      for (const x of [-0.59, 0.59]) k.at(x, 0.3745, 0.414, 0, () => shirts(k, x < 0 ? ink : tint(1)))
    })
}

function pram(k: Kit, colour: string) {
  for (const s of sides) {
    const z = s * 0.262
    for (const end of sides) {
      const x = end * 0.396
      const radius = end > 0 ? 0.105 : 0.149
      k.cyl(x, radius, z, radius, radius, 0.062, ink, 8, Math.PI / 2)
      k.box(x, radius, z, 0.067, 0.067, 0.067, steel, 0, 0, Math.PI / 4)
    }
    k.box(-0.138, 0.589, z, 0.034, 1.44, 0.036, steel, 0, 0, 0.834)
    k.box(0, 0.4, z, 0.034, 0.96, 0.036, ink, 0, 0, -0.995)
  }
  k.box(-0.67, 1.071, 0, 0.054, 0.043, 0.565, ink)
  k.box(0, 0.318, 0, 0.424, 0.116, 0.502, ink)
  k.box(0, 0.703, 0, 0.86, 0.238, 0.504, colour)
  k.box(0, 0.831, 0, 0.885, 0.023, 0.524, cream)
  extrude(
    k,
    [
      [-0.442, 0.84],
      [0.005, 0.84],
      [0.035, 1.082],
      [-0.138, 1.165],
      [-0.329, 1.13],
      [-0.442, 1],
    ],
    0.514,
    colour
  )
  const a: Point = [0.008, 0.843, -0.237],
    b: Point = [0.035, 1.06, 0.237]
  k.tri(a, [b[0], b[1], a[2]], b, ink)
  k.tri(a, b, [a[0], a[1], b[2]], ink)
}

function nursery(k: Kit, tint: Tint) {
  // A cot with paired slatted sides between two outward-facing buggies.
  for (const s of sides) {
    k.at(s * 1.51, 0.147, 0, s < 0 ? 0.86 : Math.PI + 0.86, () => pram(k, tint(s + 2)))
    k.box(s * 0.693, 0.652, 0, 0.051, 1.01, 0.833, cream)
    k.box(0, 1.103, s * 0.387, 1.38, 0.071, 0.06, oak)
    for (let j = -5; j <= 5; j++) k.box(j * 0.115, 0.821, s * 0.387, 0.027, 0.539, 0.035, cream)
  }
  k.box(0, 0.526, 0, 1.361, 0.085, 0.835, oak)
  k.box(0, 0.625, 0, 1.322, 0.113, 0.693, cream)
  k.box(0.329, 0.694, 0, 0.611, 0.029, 0.709, tint(4))
}

function trainer(k: Kit, colour: string) {
  k.box(0, 0.017, 0, 0.347, 0.034, 0.132, cream)
  extrude(
    k,
    [
      [-0.172, 0.034],
      [0.17, 0.034],
      [0.151, 0.151],
      [0.014, 0.144],
      [-0.149, 0.081],
    ],
    0.122,
    colour
  )
  k.tri([-0.073, 0.035, 0.062], [0.036, 0.131, 0.062], [0.098, 0.137, 0.062], cream)
  for (const x of [-0.071, -0.042, -0.013]) stripe(k, x, 0.115 + x * 0.38, 0.063, 0.012, 0.029, ink)
}

function sport(k: Kit, tint: Tint) {
  k.box(0, 0.731, 0, 4.15, 1.168, 0.073, ink)
  for (const s of sides)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      for (let j = 0; j < 2; j++) {
        const y = 0.539 + j * 0.513
        k.box(0, y, 0.394, 4.16, 0.046, 0.746, oak)
        k.box(0, y - 0.031, 0.71, 4.052, 0.017, 0.035, lamp)
        for (let i = 0; i < 5; i++) k.at((i - 2) * 0.832, y + 0.023, 0.435, 0.33, () => trainer(k, tint(i + j)))
      }
      for (let i = -2; i <= 2; i++) {
        const x = i * 0.832
        k.box(x, 0.271, 0.467, 0.397, 0.248, 0.528, tint(i + 2))
        stripe(k, x, 0.355, 0.733, 0.397, 0.011, ink)
        stripe(k, x - 0.091, 0.254, 0.733, 0.132, 0.088, cream)
      }
    })
}

export function menswear(k: Kit, kind: number) {
  const section = kind % departments.length
  const tint = palette(kind)
  k.box(0, 0.051, 0, 4.461, 0.102, 2.24, ink)
  k.box(0, 0.1245, 0, 4.554, 0.045, 2.358, section === 2 ? oak : cream)
  if (section === 1) {
    k.box(0, 0.271, 0, 2.06, 0.248, 1.918, oak)
    for (const side of sides) {
      k.at(0, 0, 0, side < 0 ? Math.PI : 0, () => {
        for (let i = 0; i < 4; i++) {
          const centre = i === 1 || i === 2
          k.at((i - 1.5) * 1.11, centre ? 0.395 : 0.147, 0.603, 0.38 - 0.177 * i, () =>
            suitcase(k, centre ? 0.821 : 0.679, tint(i + side + 1), i !== 2)
          )
        }
      })
    }
  } else if (section === 2) nursery(k, tint)
  else if (section === 4) sport(k, tint)
  else clothing(k, kind, section === 3, tint)
}

export function menswearWall(k: Kit, kind: number) {
  const section = kind % departments.length
  const tint = palette(kind)
  k.box(0, 1.476, -0.334, 5.564, 2.952, 0.068, panels[section])
  k.box(0, 0.145, 0, 5.58, 0.29, 0.719, cream)
  k.box(0, 2.743, 0, 5.58, 0.434, 0.725, cream)
  k.box(0, 2.495, 0.263, 5.396, 0.062, 0.051, lamp)
  k.sign(0, 2.743, 0.369, 2.82, 0.312, departments[section], 'transparent', ink, 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    tracking: 0.063,
    border: false,
  })
  for (const side of sides) k.box(side * 2.75, 1.403, 0, 0.067, 2.25, 0.697, oak)
  if (section === 0 || section === 3) {
    const kids = section === 3
    for (const s of sides) {
      k.at(s * 1.882, 0.29, 0, 0, () => {
        fashionRail(k, 1.469, 1.588, kind + 1 + s, kids ? 0.48 : 0.64)
        shirts(k, tint(s + 2))
      })
      stripe(k, s * 1.012, 1.422, -0.296, 0.037, 2.144, steel)
    }
    const count = kids ? 3 : 4
    for (let j = 0; j < 4; j++) {
      const y = 0.409 + j * 0.517
      k.box(0, y, 0.02, 2.215, 0.046, 0.648, oak)
      for (let i = 0; i < count; i++)
        k.at(((i + 0.5) / count - 0.5) * 2.156, y + 0.023, 0.019, 0, () => {
          if (kids) pack(k, tint(i + j), tint(i + j + 3))
          else shirts(k, tint(i + j))
        })
    }
  } else {
    const rows = section === 1 ? 2 : 3
    const count = section === 1 ? 5 : section === 2 ? 6 : 7
    for (let j = 0; j < rows; j++) {
      const y = 0.368 + j * (2.12 / rows)
      k.box(0, y, 0.021, 5.415, 0.051, 0.65, oak)
      for (let i = 0; i < count; i++)
        k.at((i - (count - 1) / 2) * (5.37 / count), y + 0.0255, 0.025, 0.29, () => {
          if (section === 1) suitcase(k, j ? 0.66 : 0.782, tint(i + j), false)
          else if (section === 2) pack(k, tint(i + j), tint(i + j + 2))
          else trainer(k, tint(i + j))
        })
    }
  }
}
