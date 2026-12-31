import type { Vec2 } from '../../geo'
import { panel, sheet as quad, stroke, type Point } from '../blocks/botolphMasonry'
import { bistro, counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { sheet } from './placeParts'
import { bead, bistro as cafeTable, cup, disc, shelves as groceryShelves } from './shopProps'

const cream = '#fff5dc',
  oak = '#b98858',
  iron = '#29272b',
  steel = 'metal:#bbbcb6'
const brass = 'metal:#c29f5e',
  plate = 'plateGlass:#c9dddb'
const sides = [-1, 1]

function stool(k: Kit, x: number, z: number, seat: string) {
  k.cyl(x, 0.02, z, 0.173, 0.173, 0.04, iron, 8)
  k.cyl(x, 0.35, z, 0.042, 0.042, 0.62, steel, 8)
  k.cyl(x, 0.7, z, 0.19, 0.19, 0.08, seat, 10)
}

// A lit serving case with metal corner posts, clear ends and an open back.
function casework(k: Kit, w: number, h: number, colour: string) {
  k.box(0, 0.38, 0, w, 0.76, 0.63, colour)
  k.box(0, 0.78, 0, w, 0.04, 0.65, steel)
  for (const side of sides) {
    const x = side * (w / 2 - 0.015)
    for (const z of [-0.293, 0.293]) k.box(x, 0.8 + h / 2, z, 0.03, h, 0.03, steel)
    k.box(x, 0.8 + h / 2, 0, 0.009, h, 0.56, plate)
  }
  panel(k, 0, 0.8 + h / 2, 0.294, w - 0.03, h, plate)
  k.box(0, 0.818 + h, 0, w, 0.036, 0.63, colour)
  k.box(0, 0.793 + h, 0.231, w - 0.08, 0.014, 0.04, 'light:#ffebbf')
}

// Chickeez in the northern wing. Keep the projecting oriel entrance separate.
// https://pos.chickeez.co.uk/menu
export function chickeez(k: Kit, w: number) {
  const gold = '#edab36'
  k.sign(w / 2, 3.05, 0.153, w - 1.36, 0.4, 'CHICKEEZ', 'transparent', gold)
  k.at(w / 2, 0.08, -0.035, 0, () => {
    lining(k, w - 0.59, 3.06, 5.6, '#ded5c0', '#837b6b')
    k.at(-0.86, 0, -1.48, Math.PI / 2, () => bistro(k, oak, gold))
    k.at(0.65, 0, -3.42, 0, () => counter(k, 1.21, iron, steel))
    k.at(-0.665, 0, -3.42, 0, () => {
      casework(k, 1.37, 0.44, iron)
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 0.421
        k.box(x, 0.829, 0, 0.392, 0.058, 0.49, steel)
        for (let j = -1; j <= 1; j++)
          k.ball(x + j * 0.094, 0.9, j * 0.109, 0.086, 0.062, 0.106, i === 1 ? '#ab4b24' : '#dc8b33')
      }
    })
    k.box(0, 1.945, -5.46, 2.52, 1.1, 0.083, iron)
    k.sign(0, 2.22, -5.406, 2.17, 0.29, 'PERI PERI   /   WINGS', 'transparent', gold)
    k.sign(0, 1.8, -5.406, 2.15, 0.19, 'RICE BOWLS     LOADED FRIES', 'transparent', cream)
    for (const x of [-0.82, -0.42, 0, 0.42, 0.82]) {
      k.box(x, 0.55, -5.19, 0.414, 1.1, 0.56, steel)
      k.box(x, 1.2, -5.23, 0.29, 0.2, 0.31, x > 0 ? gold : '#ba4131')
    }
  })
}

// Tea urns and sealed cups. The pair of ground-floor tea bars have different
// uses, a stand-alone shop at 63 and an estimated collection bay at 67.
function tea(k: Kit, w: number, y: number, front: string) {
  counter(k, w, front, cream)
  for (const s of sides) {
    const x = -0.43 + s * 0.21
    k.cyl(x, 1.18, -0.115, 0.15, 0.15, 0.48, s < 0 ? steel : iron, 10)
    k.cyl(x, 1.44, -0.115, 0.16, 0.16, 0.04, iron, 10)
    k.box(x, 1.13, 0.064, 0.048, 0.058, 0.11, brass)
  }
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.193
    k.cyl(x, 1.044, 0.212, 0.062, 0.047, 0.208, ['#b49076', '#ba8ab2', '#e38d99', '#9ca564', '#eab144'][i], 8)
    k.cyl(x, 1.151, 0.212, 0.067, 0.067, 0.013, cream, 8)
    k.rod(x, 1.151, 0.212, x + 0.02, 1.27, 0.212, 0.009, iron)
    for (const delta of [-0.023, 0, 0.023]) k.ball(x + delta, 0.96, 0.257, 0.012, 0.012, 0.012, iron)
  }
  for (const x of [-0.82, 0.82]) {
    k.box(x, (y + 2.08) / 2, 0, 0.012, y - 2.08, 0.012, iron)
    k.ball(x, 2.08, 0, 0.126, 0.126, 0.126, 'light:#ffe4c2')
  }
}

// No. 61, Ravenscroft House. A café is recorded in 2020. The fitted
// window counter, tea equipment and positions behind it are estimates.
export function southTeaRoom(k: Kit, w: number) {
  const sage = '#516a57'
  k.at(0, 0.07, 0, 0, () => {
    lining(k, w, 2.94, 7.14, '#e8ddc5', '#ae8762')
    k.box(-0.59, 0.962, -0.28, 1.77, 0.076, 0.51, oak)
    for (const x of [-1.35, 0.17]) k.box(x, 0.462, -0.28, 0.08, 0.924, 0.42, sage)
    for (const x of [-1.04, -0.17]) stool(k, x, -0.89, sage)
    k.at(-0.92, 0, -2.52, Math.PI / 2, () => bistro(k, oak, sage))
    k.at(-0.39, 0, -4.55, 0, () => tea(k, 2.19, 2.94, sage))
    k.at(0, 0, -6.88, 0, () => shelves(k, 2.58, oak, [sage, '#b07343', cream, '#856651']))
  })
}

export function heartea(k: Kit) {
  k.sign(2.05, 3.57, 0.044, 3.52, 0.51, 'Heartea Cherry', '#ad4b52', cream)
  k.at(2.02, 0.08, -0.035, 0, () => {
    lining(k, 3.83, 3.22, 5.47, '#ebcac5', '#c9a789')
    k.at(-0.12, 0, -3.93, 0, () => tea(k, 2.72, 3.22, '#b55b65'))
    k.sign(0, 2.03, -5.411, 2.59, 0.34, 'Milk tea     •     Fruit tea', '#974551', cream)
    k.box(0.86, 1.034, -0.45, 1.72, 0.066, 0.44, oak)
    for (const s of sides) {
      k.box(0.86 + s * 0.76, 0.5, -0.45, 0.067, 1, 0.409, oak)
      stool(k, 0.86 + s * 0.425, -1.001, '#b55b65')
    }
    for (const [x, y] of [
      [-0.23, 2.05],
      [0, 2.39],
      [0.23, 2.05],
    ]) {
      k.ball(x, y, -2.41, 0.121, 0.121, 0.121, '#a62e46')
      k.rod(x, y + 0.1, -2.41, 0, 2.76, -2.41, 0.018, '#49775c')
    }
    k.rod(0, 2.76, -2.41, 0, 3.22, -2.41, 0.01, brass)
  })
}

// Coffee and check-in downstairs. A demonstration headset hints at the VR rooms.
// https://vrxtra.com/cambridge/location/
export function vrXtra(k: Kit, w: number) {
  k.sign(w / 2, 3.05, 0.153, 3.16, 0.43, 'VRXtra', 'transparent', '#d5f3ff')
  k.at(w / 2, 0.08, -0.04, 0, () => {
    lining(k, w - 0.45, 3.08, 6.3, '#2e3553', '#5e5962')
    for (const [x, z] of [
      [1.11, -1.06],
      [-2.19, -3.37],
      [-0.71, -4.64],
    ])
      k.at(x, 0, z, 0, () => bistro(k, '#bf9c72', '#446a88'))
    k.at(1.68, 0, -4.77, 0, () => {
      counter(k, 2.56, '#455c74', '#e3dfd7')
      k.box(-0.55, 0.99, 0, 0.766, 0.1, 0.439, steel)
      k.box(-0.55, 1.26, -0.143, 0.75, 0.453, 0.14, iron)
      k.box(-0.55, 1.43, 0, 0.78, 0.17, 0.447, cream)
      for (const x of [-0.735, -0.365]) {
        k.cyl(x, 1.285, 0.108, 0.055, 0.055, 0.12, steel, 8)
        k.cyl(x, 1.098, 0.108, 0.058, 0.041, 0.116, cream, 8)
      }
    })
    k.at(-0.92, 0, -1.26, 0, () => {
      k.box(0, 0.482, 0, 1.24, 0.964, 0.59, iron)
      k.box(0, 0.94, 0.297, 1.24, 0.035, 0.016, 'light:#52d4ea')
      k.box(0, 1.149, 0, 0.043, 0.37, 0.053, steel)
      k.box(0, 1.335, 0.036, 0.31, 0.15, 0.172, '#ededfa')
      k.box(0, 1.335, 0.124, 0.213, 0.048, 0.016, iron)
      k.box(0, 1.402, -0.064, 0.044, 0.044, 0.195, '#ededfa')
      for (const s of sides) {
        k.cyl(s * 0.274, 1.042, 0.021, 0.041, 0.032, 0.156, cream, 8)
        k.cyl(s * 0.274, 1.121, 0.021, 0.048, 0.048, 0.018, iron, 8)
        for (const i of sides)
          k.rod(
            s * 1.64,
            1.79 + i * 0.72,
            -4.97,
            s * 0.9,
            1.79,
            -4.97,
            0.038,
            i < 0 ? 'light:#8c85ee' : 'light:#52d4ea'
          )
      }
    })
  })
}

export function inCha(k: Kit) {
  k.at(2.18, 0.09, -0.04, 0, () => {
    lining(k, 4.12, 3.08, 5.72, '#d3b78c', '#7e695a')
    k.at(-0.16, 0, -2.93, 0, () => tea(k, 3.13, 3.08, oak))
    k.at(0, 0, -5.49, 0, () => shelves(k, 3.49, '#614634', ['#6a7654', '#cab987', '#9a6236'], 3))
    k.sign(0, 2.42, -5.653, 2.34, 0.36, 'In Chá', '#5b342d', cream)
    stool(k, -1.43, -1.12, '#677551')
    stool(k, -0.64, -1.12, '#677551')
    k.box(-1.04, 0.993, -0.528, 1.91, 0.058, 0.48, '#6b4b37')
    for (const x of [-1.92, -0.16]) k.box(x, 0.482, -0.528, 0.076, 0.964, 0.422, oak)
  })
}

// Adjacent grocery bay, stocked timber aisles and drinks chiller.
// https://jiamart.co.uk/stores
export function jiamart(k: Kit) {
  const stock = ['#e7bf4e', '#b84129', '#699263', '#f1d7a6', '#496995', '#ef842f']
  panel(k, 1.24, 3.25, 0.151, 1.76, 0.756, '#c35f2d')
  sheet(
    k,
    [
      [0.901, 3.553, 0.155],
      [1.461, 2.871, 0.155],
      [5.827, 2.871, 0.155],
      [6.383, 3.627, 0.155],
    ],
    '#f4eddf'
  )
  k.sign(3.649, 3.25, 0.164, 4.197, 0.519, 'Jiamart   我家超市', 'transparent', '#467153')
  k.at(3.95, 0.09, -0.04, 0, () => {
    lining(k, 7.41, 3.02, 6.1, '#e0d8c4', '#c3b7a0')
    k.at(0.1, 0, -5.84, 0, () => groceryShelves(k, 7.01, oak, stock, 5))
    for (const x of [-1.45, 1.38]) {
      k.box(x, 0.664, -3.09, 0.67, 1.328, 2.58, oak)
      for (const s of sides) k.box(x + s * 0.325, 1.332, -3.09, 0.055, 0.054, 2.57, '#6a3e27')
      for (let i = 0; i < 4; i++) {
        const y = 0.235 + i * 0.336
        k.box(x, y, -1.641, 0.77, 0.041, 0.318, oak)
        k.box(x, y + 0.151, -1.642, 0.686, 0.26, 0.211, '#674930')
        for (let j = -1; j <= 1; j++) {
          panel(k, x + j * 0.238, y + 0.151, -1.532, 0.208, 0.26, stock[(i * 2 + j + 1) % 6])
          panel(k, x + j * 0.238, y + 0.14, -1.526, 0.136, 0.064, cream)
        }
      }
    }
    k.at(2.48, 0, -0.88, 0, () => counter(k, 2.05, '#98704c', cream))
    k.at(-2.57, 0, -0.89, 0, () => {
      k.box(0, 0.935, -0.21, 1.69, 1.87, 0.083, '#596059')
      for (let i = 0; i < 4; i++) {
        const y = 0.238 + i * 0.386
        k.box(0, y, 0, 1.69, 0.035, 0.434, steel)
        for (let j = 0; j < 8; j++) {
          const x = (j - 3.5) * 0.186,
            tint = stock[(i + Math.floor(j / 3)) % stock.length]
          cup(k, x, y + 0.139, 0.086, 0.064, 0.064, 0.242, tint)
          panel(k, x, y + 0.296, 0.086, 0.054, 0.072, tint)
        }
      }
      for (const x of [-0.83, 0, 0.83]) k.box(x, 0.935, 0.219, 0.041, 1.87, 0.048, steel)
      k.box(0, 1.84, 0, 1.69, 0.06, 0.47, 'light:#e2f6ed')
      panel(k, 0, 0.935, 0.213, 1.68, 1.87, plate)
    })
  })
}

// Essex House, evening of 30 November 2019 and daylight of 1 September 2020.
// https://www.geograph.org.uk/photo/6744063 and https://www.geograph.org.uk/photo/6690302
export function hiSweety(k: Kit) {
  const red = '#b44b24'
  k.sign(3.66, 3.24, 0.154, 2.13, 0.54, 'Hi Sweety', 'transparent', cream)
  // Shallow striped hood above the name. Keep the sight line to the cakes.
  for (let i = 0; i < 22; i++) {
    const x = 2.061 + i * 0.136
    const tint = i % 2 ? '#d48b71' : '#f1ceaa'
    const cloth: Point[] = [
      [x, 3.664, 0.613],
      [x + 0.136, 3.664, 0.613],
      [x + 0.136, 3.79, 0.077],
      [x, 3.79, 0.077],
    ]
    sheet(k, cloth, tint)
    sheet(k, cloth.reverse(), tint)
  }
  k.box(3.56, 3.617, 0.607, 3.003, 0.098, 0.051, red)
  panel(k, 2.96, 0.756, -0.084, 1.413, 0.385, '#842b21')
  for (let i = 0; i < 5; i++) {
    const x = 2.45 + 0.256 * i
    disc(k, x, 0.755, -0.075, 0.086, i % 2 ? 'light:#ffdb83' : 'light:#ffd2c8', 6)
  }
  // Fine white round cake outline on the window, with a bow above it.
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8,
      b = ((i + 1) * Math.PI) / 8
    stroke(
      k,
      2.95 + Math.cos(a) * 0.319,
      2.01 + Math.sin(a) * 0.28,
      2.95 + Math.cos(b) * 0.319,
      2.01 + Math.sin(b) * 0.28,
      -0.081,
      0.016,
      cream
    )
  }
  for (const s of sides) {
    stroke(k, 2.95, 2.29, 2.95 + s * 0.154, 2.403, -0.08, 0.018, cream)
    stroke(k, 2.95 + s * 0.154, 2.403, 2.95 + s * 0.168, 2.31, -0.08, 0.018, cream)
    stroke(k, 2.95, 2.29, 2.95 + s * 0.168, 2.31, -0.08, 0.018, cream)
  }
  stroke(k, 2.634, 2.015, 3.266, 2.015, -0.08, 0.017, cream)
  for (const s of sides) {
    disc(k, 2.95 + s * 0.106, 1.931, -0.08, 0.019, cream)
    stroke(k, 2.95, 1.845, 2.95 + s * 0.047, 1.875, -0.08, 0.016, cream)
  }
  k.at(3.56, 0.074, -0.035, 0, () => {
    lining(k, 2.849, 3, 5.59, '#f5d5bc', '#b9987b')
    k.at(-0.564, 0, -0.91, 0, () => {
      casework(k, 1.55, 0.72, '#b16451')
      k.box(0, 1.148, 0, 1.5, 0.024, 0.52, cream)
      for (let level = 0; level < 2; level++)
        for (let i = 0; i < 4; i++) {
          const x = (i - 1.5) * 0.363,
            y = 0.8 + level * 0.36
          const tint = ['#cb8380', '#9ba962', '#d99452', '#91604d'][(i + level) % 4]
          cup(k, x, y + 0.015, 0, 0.162, 0.162, 0.03, cream, 6)
          cup(k, x, y + 0.113, 0, 0.135, 0.135, 0.166, tint, 8)
          // Thin crêpe layers follow the two leading facets of the cake.
          for (let j = 0; j < 4; j++) {
            const h = y + 0.068 + j * 0.042
            for (const s of sides) {
              const a = x + s * 0.096
              const y0 = h - s * 0.006,
                y1 = h + s * 0.006
              quad(k, [x, y0, 0.137], [a, y0, 0.097], [a, y1, 0.097], [x, y1, 0.137], cream)
            }
          }
          for (const s of sides)
            bead(k, x + s * 0.045, y + 0.216, 0.022, 0.025, 0.025, 0.024, level ? '#793446' : '#c63427')
          panel(k, x, y + 0.038, 0.214, 0.122, 0.073, cream)
        }
    })
    k.at(0.14, 0, -3.46, 0, () => counter(k, 2.12, '#c88c74', cream))
    k.sign(0.11, 2.461, -5.534, 1.85, 0.303, 'Crêpe Cakes', '#9b4939', cream)
    for (let row = 0; row < 3; row++) {
      const y = 0.81 + row * 0.45
      k.box(0, y, -5.307, 2.32, 0.041, 0.432, oak)
      k.box(0, y + 0.168, -5.313, 2.14, 0.295, 0.347, '#c06652')
      for (let i = 0; i < 5; i++) {
        const x = 0.438 * (i - 2)
        panel(k, x, y + 0.136, -5.135, 0.38, 0.231, (row + i) % 2 ? '#e49688' : cream)
        panel(k, x, y + 0.154, -5.129, 0.12, 0.075, '#a95d4b')
      }
    }
    for (const x of [-0.92, -0.104, 0.697]) {
      k.box(x, 2.62, -1.44, 0.016, 0.76, 0.016, brass)
      k.cyl(x, 2.266, -1.44, 0.071, 0.14, 0.129, brass, 10)
      bead(k, x, 2.17, -1.44, 0.094, 0.094, 0.094, 'light:#ffe1b2')
    }
  })
}

// Follow the tangent and five actual faces of the corner. No rectangular
// display box across the curved glass. Positions of the two grills inferred.
export function cityKebab(k: Kit, start: Vec2, bend: Vec2[]) {
  const angle = yawOf(start, bend[0]),
    c = Math.cos(angle),
    s = Math.sin(angle)
  const curve = bend.map(
    ([x, z]): Vec2 => [(x - start[0]) * c - (z - start[1]) * s, (x - start[0]) * s + (z - start[1]) * c]
  )
  k.at(start[0], 0.08, start[1], angle, () => {
    const ring: Vec2[] = [[5.18, -0.021], ...curve, [10.24, -6.73], [5.18, -6.73]]
    sheet(
      k,
      ring.map(([x, z]) => [x, 0, z]),
      '#947d68'
    )
    sheet(
      k,
      [...ring].reverse().map(([x, z]) => [x, 3.09, z]),
      '#eeeade'
    )
    k.box(5.205, 1.55, -3.375, 0.05, 3.1, 6.71, '#ddd6c3')
    k.box(7.71, 1.55, -6.7, 5.06, 3.1, 0.06, '#d8c9ad')
    const [u, v] = curve[curve.length - 1]
    k.at(u, 0, v, yawOf([u, v], [10.24, -6.73]), () => {
      const l = Math.hypot(u - 10.24, v + 6.73)
      k.box(l / 2, 1.545, -0.029, l, 3.09, 0.058, '#ceb79c')
    })
    k.sign(6.667, 3.17, 0.153, 2.54, 0.442, 'CITY KEBAB', 'transparent', '#fc684e')
    for (const x of [6.32, 7.96]) k.box(x, 3.06, -3.28, 0.156, 0.048, 5.1, 'light:#fff1cf')
    k.at(9.21, 0, -3.05, Math.PI / 2, () => cafeTable(k, oak, '#8d2424'))
    k.at(9.21, 0, -5.23, Math.PI / 2, () => cafeTable(k, oak, '#8d2424'))
    k.at(6.91, 0, -3.53, 0, () => {
      casework(k, 2.66, 0.504, steel)
      const salads = ['#a68ab5', '#66844b', '#e7c882', '#bf4632', '#9bad5a', '#e2c79e']
      salads.forEach((tint, i) => {
        const x = 0.42 * (i - 2.5)
        k.box(x, 0.85, 0, 0.395, 0.1, 0.501, steel)
        k.box(x, 0.91, 0, 0.347, 0.043, 0.429, tint)
        bead(k, x, 0.934, 0, 0.105, 0.052, 0.161, tint)
      })
    })
    k.at(6.77, 0, -6.03, 0, () => {
      k.box(0, 0.45, 0, 2.65, 0.9, 0.79, steel)
      k.box(0, 1.98, 0, 2.65, 0.182, 0.809, steel)
      k.sign(0, 2.404, -0.46, 2.62, 0.32, 'DONER    •    SHISH', iron, '#ffcf71')
      for (const side of sides) {
        const x = side * 0.58
        k.box(x, 1.4, -0.369, 0.804, 0.992, 0.076, iron)
        for (let j = 0; j < 5; j++) panel(k, x, 1.04 + 0.177 * j, -0.322, 0.725, 0.116, 'light:#f56335')
        k.box(x, 1.398, 0, 0.038, 1, 0.038, steel)
        k.cyl(x, 1.39, 0, 0.217, 0.122, 0.721, side < 0 ? '#95572e' : '#c08445', 12)
        for (let j = 0; j < 5; j++) {
          const r = 0.136 + 0.019 * j
          const y = 1.106 + 0.145 * j
          for (let i = -2; i < 2; i++) {
            const point = (step: number, h: number): Point => [
              x + r * Math.sin((step * Math.PI) / 6),
              h,
              r * Math.cos((step * Math.PI) / 6),
            ]
            quad(k, point(i, y), point(i + 1, y), point(i + 1, y + 0.021), point(i, y + 0.021), '#7c3e26')
          }
        }
      }
    })
  })
}
