import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { display } from './displays'
import { outfit } from './uniqlo'

type Clothing = 'levis' | 'mango' | 'oliver' | 'tyrwhitt'
type Jeweller = 'fraser' | 'beaverbrooks' | 'tag'
type Shoes = 'martens' | 'jd' | 'skechers'
type Stock = Clothing | Jeweller | Shoes | 'office' | 'swarovski' | 'sunglass' | 'vodafone' | 'three'
export type MallStock = Exclude<Stock, 'fraser' | 'martens'>

const white = '#fff9ed'
const black = '#22202c'
const gold = 'metal:#dea961'
const oak = '#b68155'
const light = '!#fff9e1'
const sides = [-1, 1]

// Flat artwork takes two triangles on the backing board. All the products
// in front of it sit on physical tables, plinths and illuminated cabinets.
function print(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, angle = 0) {
  const s = Math.sin(angle),
    c = Math.cos(angle)
  const corner = (u: number, v: number): [number, number, number] => [
    x + (c * u * w - s * v * h) / 2,
    y + (s * u * w + c * v * h) / 2,
    z,
  ]
  const a = corner(-1, -1),
    b = corner(1, 1)
  k.tri(a, corner(1, -1), b, tint)
  k.tri(a, b, corner(-1, 1), tint)
}

function island(k: Kit, w: number, tint: string, edge: string) {
  k.box(0, 0.45, -0.514, w * 0.91, 0.9, 0.491, tint)
  k.box(0, 0.932, -0.514, w, 0.064, 0.55, edge)
}

// Twin watch campaigns at TAG, watches and diamonds at Fraser Hart.
// https://www.grandarcade.co.uk/stores/tag-heuer-boutique/
// https://www.grandarcade.co.uk/stores/fraser-hart/
function jewellery(k: Kit, kind: Jeweller, w: number, side: number) {
  const tag = kind === 'tag'
  const watch = tag || (kind === 'fraser' && side > 0)
  const metal = tag ? 'metal:#bbc8cf' : gold
  const tint = tag ? black : kind === 'fraser' ? '#483236' : '#427480'
  island(k, w, tag ? black : white, metal)
  const span = Math.min(w * 0.92, 1.48)
  k.box(0, 1.32, -0.926, span, 2.64, 0.116, tint)
  if (watch) {
    print(k, 0, 1.844, -0.865, 0.39, 1.58, '#858788')
    for (const x of [-0.153, 0.153]) print(k, x, 1.844, -0.86, 0.058, 1.58, white)
    k.cyl(0, 1.844, -0.832, 0.391, 0.391, 0.069, metal, 8, Math.PI / 2)
    k.cyl(0, 1.844, -0.799, 0.345, 0.345, 0.029, side > 0 ? '#192638' : '#4e2533', 8, Math.PI / 2)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      print(k, 0.276 * Math.cos(a), 1.844 + 0.276 * Math.sin(a), -0.78, 0.064, 0.018, light, a)
    }
    print(k, 0.09, 1.896, -0.777, 0.24, 0.028, light, 0.52)
    print(k, -0.066, 1.883, -0.774, 0.182, 0.039, light, -0.52)
  } else {
    k.tri([0, 1.54, -0.86], [0.427, 2.063, -0.86], [0, 2.063, -0.86], '#9fdce9')
    k.tri([0, 1.54, -0.86], [0, 2.063, -0.86], [-0.427, 2.063, -0.86], '#e4f5ff')
    k.tri([-0.427, 2.063, -0.86], [0.427, 2.063, -0.86], [-0.247, 2.275, -0.86], white)
    k.tri([0.427, 2.063, -0.86], [0.247, 2.275, -0.86], [-0.247, 2.275, -0.86], '#a1c5df')
  }
  for (let i = -1; i <= 1; i++) {
    const x = i * w * 0.288
    const h = 0.13 + (1 + i * side) * 0.061
    k.box(x, 0.964 + h / 2, -0.497, 0.247, h, 0.253, tag ? white : tint)
    k.box(x, 1.06 + h, -0.48, 0.086, 0.192, 0.095, metal)
    k.box(x, 1.068 + h, -0.423, 0.102, 0.102, 0.032, watch ? black : light, 0, 0, watch ? 0 : 0.785)
  }
}

function phones(k: Kit, w: number, side: number, red: boolean) {
  const tint = red ? '#d5192a' : '#36405d'
  island(k, w, red ? white : oak, red ? tint : white)
  const colour = side > 0 ? '!#ffc062' : '!#aa9efa'
  k.box(0, 1.607, -1.285, w * 0.797, 1.991, 0.122, red ? tint : black)
  print(k, 0, 1.666, -1.219, 0.613, 1.21, white, side * 0.183)
  print(k, 0, 1.666, -1.21, 0.54, 1.069, colour, side * 0.183)
  print(k, -side * 0.078, 2.087, -1.2, 0.116, 0.041, black, side * 0.183)
  for (let i = -1; i <= 1; i++) {
    const x = i * w * 0.283
    const d = i === side ? 0.25 : 0.105
    k.box(x, 1.017, -0.503, 0.065, 0.106, 0.156, white)
    k.box(x, 1.128, -0.438, d, 0.205, 0.026, black, -0.343)
    k.box(x, 1.134, -0.421, d - 0.012, 0.179, 0.014, i ? colour : '!#51c9dd', -0.343)
  }
}

// Cut the lower corners off each lens. A fine bridge joins the pair.
function sunglasses(k: Kit, w: number, side: number) {
  function frames(x: number, y: number, z: number, r: number, tint: string) {
    print(k, x, y + r * 0.26, z, r * 3.68, r * 0.184, black)
    for (const s of sides) {
      const u = x + s * r
      print(k, u, y, z + 0.004, r * 1.597, r * 0.681, tint)
      print(k, u, y - r * 0.458, z + 0.004, r * 1.28, r * 0.236, tint)
      print(k, u + 0.394 * r, y + 0.039 * r, z + 0.009, r * 0.075, r * 0.523, '#9ccace', -0.619)
    }
  }
  island(k, w, white, black)
  const hue = side > 0 ? '#c38967' : '#65a7ac'
  k.box(0, 1.902, -1.287, w * 0.89, 1.328, 0.103, hue)
  frames(0, 1.91, -1.225, Math.min(0.44, w * 0.21), '#26394a')
  for (let i = -2; i <= 2; i++) {
    const x = i * w * 0.176
    const h = 0.303 - 0.071 * Math.abs(i)
    k.box(x, 0.964 + h / 2, -0.493, 0.082, h, 0.095, '#d4d9da')
    frames(x, 0.964 + h, -0.441, 0.057, i % 2 ? hue : black)
  }
}

function roundel(k: Kit, x: number, y: number, z: number, radius: number, tint: string) {
  const rim = (a: number): [number, number, number] => [x + radius * Math.cos(a), y + radius * Math.sin(a), z]
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    k.tri([x, y, z], rim(a), rim(a + Math.PI / 8), tint, undefined, [1.55, 0.78, 0.78])
  }
}

// The silhouettes along the back wall also form the blown-up product
// prints, with the laces, contrasting heel and midsole picked out.
function runner(k: Kit, x: number, y: number, z: number, size: number, tint: string) {
  const p = (u: number, v: number): [number, number, number] => [x + size * u, y + size * v, z]
  print(k, x - size * 0.038, y + size * 0.049, z, size * 0.91, size * 0.098, white)
  k.tri(p(0.417, 0), p(0.51, 0.121), p(0.417, 0.098), white)
  k.tri(p(-0.473, 0.098), p(-0.227, 0.237), p(-0.449, 0.327), tint)
  k.tri(p(-0.473, 0.098), p(0.417, 0.098), p(-0.227, 0.237), tint)
  k.tri(p(-0.227, 0.237), p(0.417, 0.098), p(-0.103, 0.359), tint)
  k.tri(p(0.417, 0.098), p(0.51, 0.121), p(0.399, 0.194), tint)
  k.tri(p(0.417, 0.098), p(0.399, 0.194), p(-0.103, 0.359), tint)
  if (size < 1) return
  print(k, x - 0.065, y + 0.123, z + 0.007, 1.059, 0.023, '#6bbcb5')
  print(k, x - 0.391, y + 0.271, z + 0.009, 0.118, 0.042, '#88a3ad', -0.26)
  for (let i = 0; i < 4; i++)
    print(k, x - 0.065 + i * 0.063, y + 0.398 - i * 0.021, z + 0.011, 0.022, 0.091, white, -0.51)
  for (let i = -3; i <= 3; i++) print(k, x + i * 0.113, y + 0.024, z + 0.011, 0.029, 0.047, '#6f8390', -0.157)
}

// A narrow portrait campaign hangs in front of the dark stock wall.
// https://greenstreetnews.com/article/uss-signs-trio-of-retailers-for-cambridges-grand-arcade/
function shoeWall(k: Kit, w: number, jd: boolean, side: number) {
  const colours = ['#db6349', '#79bfd4', '#ebdfb6', '#212735']
  print(k, 0, 1.497, -1.348, w * 0.966, 2.488, jd ? '#ebecdb' : '#212433')
  for (let j = 0; j < 3; j++) {
    const y = 1.268 + j * 0.468
    k.box(0, y - 0.027, -1.189, w * 0.958, 0.054, 0.274, black)
    print(k, 0, y - 0.035, -1.046, w * 0.948, 0.021, light)
    for (let i = 0; i < (jd ? 6 : 4); i++) {
      const x = jd ? (i - 2.5) * w * 0.156 : (i < 2 ? i - 4.75 : i + 1.75) * w * 0.086
      runner(k, x, y, -1.118, jd ? 0.383 : 0.294, colours[(i + j) % 4])
    }
  }
  if (jd) return
  const blush = side > 0
  k.box(0, 1.935, -0.945, 1.461, 1.678, 0.064, blush ? '!#f6b198' : '!#b5dbef')
  roundel(k, 0, 1.983, -0.905, 0.605, blush ? '#ffc6a7' : '#b7d8f7')
  print(k, 0, 1.536, -0.894, 1.054, 0.037, blush ? '#aa5d4f' : '#507da0')
  runner(k, 0, 1.723, -0.883, 1.298, blush ? '#242333' : '#214686')
  for (const s of sides) print(k, s * 0.589, 2.765, -0.951, 0.019, 0.113, black)
}

// The local JD and Dr. Martens windows have black surrounds and bright
// stages. The boot is taller and has contrasting stitching above the sole.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
function trainers(k: Kit, kind: Shoes, w: number, side: number) {
  const boot = kind === 'martens'
  const jd = kind === 'jd'
  const colours = boot ? ['#a83167', '#3e69b1', '#689642'] : ['#54cad4', '#e37855', '#ebeddf']
  if (jd && side > 0) {
    for (let i = 0; i < 5; i++)
      for (const j of [-1, 0, 1])
        print(k, j * w * 0.282, 0.962 + 0.344 * i, -1.329, w * 0.291, 0.047, light, j ? 0.238 : -0.238)
    k.box(0, 0.157, -0.568, w * 0.8, 0.314, 0.645, '#f8d625')
    print(k, 0, 0.179, -0.241, w * 0.79, 0.148, black)
    k.at(-w * 0.087, 0.314, -0.568, -0.264, () => {
      outfit(k, '#a5bac3', '#192537', 'zip', '#c93424')
      for (const s of sides) {
        print(k, s * 0.086, 1.323, 0.126, 0.153, 0.068, black, s * 0.256)
        print(k, s * 0.086, 1.244, 0.132, 0.153, 0.044, '#a3cb31', s * 0.256)
      }
    })
    for (let i = 0; i < 4; i++)
      k.at(0.874, 0.388 + i * 0.148, -0.597, 0.112 * i, () => {
        k.box(0, 0, 0, 0.391, 0.148, 0.235, i % 2 ? '#677080' : black)
        print(k, 0.088, -0.012, 0.122, 0.121, 0.058, white)
      })
    return
  } else if (boot) {
    const z = -0.971
    const leather = side < 0 ? black : '#643238'
    print(k, 0, 1.881, z, w * 0.835, 1.49, '#e6c19e')
    print(k, 0, 1.557, z + 0.01, 1.203, 0.166, black)
    print(k, -0.302, 1.998, z + 0.02, 0.498, 0.749, leather)
    k.tri([-0.056, 1.623, z + 0.02], [0.575, 1.623, z + 0.02], [-0.056, 2.021, z + 0.02], leather)
    k.tri([0.575, 1.623, z + 0.02], [0.472, 1.813, z + 0.02], [-0.056, 2.021, z + 0.02], leather)
    print(k, 0, 1.642, z + 0.03, 1.163, 0.039, '#ecd447')
    for (let i = 0; i < 3; i++) print(k, i * 0.076, 1.943 - i * 0.034, z + 0.041, 0.026, 0.129, white, -0.405)
  } else shoeWall(k, w, jd, side)
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * w * 0.304
    const h = 0.568 + ((i + (side < 0 ? 1 : 0)) % 3) * 0.218
    const tint = boot ? (i ? black : '#783337') : colours[i]
    const stand = boot ? colours[i] : jd ? black : i === 1 ? '#47516b' : '#282c3c'
    k.box(x, h / 2, -0.536, w * 0.251, h, 0.508, stand)
    if (!boot) {
      print(k, x, h - 0.03, -0.278, w * 0.248, 0.031, jd ? '!#ffe872' : light)
      print(k, x, h - 0.155, -0.278, 0.185, 0.087, '#e3d8c6')
    }
    k.at(x, h, -0.522, (i - 1) * 0.31 - side * 0.298, () => {
      k.box(0, 0.029, 0, 0.339, 0.058, 0.135, boot ? black : white)
      k.box(0, 0.087, 0, 0.313, 0.077, 0.129, tint)
      k.box(-0.083, boot ? 0.19 : 0.134, 0, 0.145, boot ? 0.218 : 0.072, 0.124, tint, 0, 0, boot ? 0 : -0.21)
      if (boot) k.box(0, 0.06, 0, 0.321, 0.01, 0.139, '#ffcd35')
      else print(k, 0, 0.094, 0.069, 0.039, 0.084, black, -0.56)
    })
  }
}

// Black rails against the warm timber screen, hanging denim, a round
// campaign board and the 501 numerals from the shop window photographs.
// https://www.grandarcade.co.uk/stores/levis/
function denimRail(k: Kit, w: number, side: number) {
  const fabrics = ['#263750', '#5b80a5', '#d8c3b1', '#394e65', '#98473f', '#a8c2d9']
  print(k, 0, 1.386, -1.348, w, 2.772, '#e6af71')
  for (const s of sides) k.box(s * w * 0.438, 1.297, -1.146, 0.035, 2.594, 0.047, black)
  for (const y of [0.402, 1.74, 2.53]) {
    k.box(0, y, -1.146, w * 0.937, 0.037, 0.239, black)
    print(k, 0, y - 0.017, -1.02, w * 0.921, 0.016, light)
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * w * 0.14
    const y = 0.483 + (i % 3) * 0.131
    const cloth = fabrics[side < 0 ? i : 5 - i]
    k.tri([x, 1.737, -1.107], [x - 0.02, 1.607, -1.015], [x + 0.02, 1.607, -1.015], black)
    k.tri([x, 1.641, -1.038], [x - 0.092, 1.58, -1.025], [x + 0.083, 1.58, -1.006], cloth)
    k.tri([x - 0.092, 1.58, -1.025], [x - 0.107, y, -1.042], [x + 0.083, 1.58, -1.006], cloth)
    k.tri([x + 0.083, 1.58, -1.006], [x - 0.107, y, -1.042], [x + 0.101, y, -1.015], cloth)
    k.tri(
      [x + 0.083, 1.58, -1.006],
      [x + 0.057, 1.056, -0.974],
      [x + 0.127, 1.068, -0.967],
      cloth,
      undefined,
      [1, 0.66, 0.96]
    )
  }
  const x = side * w * 0.207
  roundel(k, x, 2.16, -0.937, 0.424, side > 0 ? '#322a2e' : '#96272d')
  for (const j of [-1, 0, 1]) print(k, x - 0.205, 2.16 + 0.128 * j, -0.929, 0.15, 0.039, white)
  for (const s of sides) {
    print(k, x - 0.205 - s * 0.058, 2.16 + s * 0.064, -0.929, 0.037, 0.114, white)
    print(k, x + s * 0.059, 2.16, -0.929, 0.039, 0.289, white)
    print(k, x, 2.16 + s * 0.127, -0.929, 0.143, 0.039, white)
  }
  print(k, x + 0.185, 2.16, -0.929, 0.044, 0.289, white)
  print(k, x + 0.158, 2.258, -0.929, 0.071, 0.032, white, 0.66)
}

// The pink and blue groups at Mango stand next to bent light tubes.
// https://www.grandarcade.co.uk/stores/mango-cambridge/
function clothing(k: Kit, kind: Clothing, w: number, side: number) {
  const mango = kind === 'mango'
  const denim = kind === 'levis'
  const dress = kind === 'oliver' || mango
  const tint = mango ? (side < 0 ? '#64b5c3' : '#df185d') : dress ? '#3b866d' : '#344567'
  if (mango) {
    const x = -w * 0.326
    const y = side < 0 ? 1.337 : 1.775
    print(k, x + 0.594, y / 2, -1.31, 0.16, y, light)
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * Math.PI) / 16
      print(k, x + 0.594 * Math.cos(a), y + 0.594 * Math.sin(a), -1.31, 0.16, 0.136, light, a)
    }
    for (let i = 0; i < 3; i++) {
      const r = i === 1 ? 0.192 : 0.228
      k.cyl(-x, 0.353 + i * 0.706, -1.105, r, r, 0.706, i === 1 ? '#a39c90' : '#c8c1ab', 6)
    }
  } else if (denim) {
    denimRail(k, w, side)
  } else if (kind === 'tyrwhitt') {
    // Narrow tie displays behind the suit and folded shirts.
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.228
      const silk = i % 2 ? '#932d4c' : '#253c5a'
      print(k, x, 1.967, -1.314, 0.126, 0.845, silk)
      k.tri([x - 0.063, 1.545, -1.314], [x, 1.478, -1.314], [x + 0.063, 1.545, -1.314], silk)
      print(k, x, 2.274, -1.305, 0.109, 0.109, '#d8ac78', 0.785)
    }
  } else {
    print(k, 0, 1.73, -1.326, w * 0.853, 1.828, '#f1b397')
    for (let i = -1; i <= 1; i++)
      print(k, i * w * 0.22, 1.73, -1.319, w * 0.172, 1.279, i ? '#c16754' : white, -side * 0.195)
  }
  if (side < 0 || mango || denim) {
    const y = side < 0 ? 0.131 : 0.254
    k.box(0, y / 2, -0.573, w * 0.867, y, 0.651, dress ? white : oak)
    if (denim) print(k, 0, y - 0.056, -0.241, w * 0.857, 0.095, black)
    k.at(denim ? -side * 0.169 : 0, y, -0.573, -side * 0.25, () => {
      if (denim) {
        outfit(k, side < 0 ? '#567baa' : '#e8dcc9', side < 0 ? '#314c70' : '#708fac', 'open')
        for (const s of sides) {
          print(k, s * 0.105, 1.284, 0.118, 0.084, 0.094, side > 0 ? '#b23027' : '#42688a')
          print(k, s * 0.105, 1.326, 0.124, 0.087, 0.01, '#d1a875')
        }
        print(k, 0.14, 1.295, 0.125, 0.018, 0.033, '!#ff422c')
      } else k.at(0, 0, -0.215, 0, () => mannequin(k, 0, tint, dress, 0))
    })
  } else {
    island(k, w, dress ? '#688775' : oak, white)
    for (const s of sides)
      for (let i = 0; i < 5; i++) {
        const cloth = i % 2 ? tint : '#efb38d'
        k.box(w * 0.238 * s, 1 + 0.072 * i, -0.521, 0.415, 0.072, 0.341, cloth, 0, s * i * 0.043)
      }
  }
}

// Rear shelving reads through the door, with folded stacks on three levels
// at the clothing stores and smaller illuminated counters at the jewellers.
function rear(k: Kit, kind: Stock, w: number) {
  if (kind === 'tyrwhitt' || kind === 'levis' || kind === 'oliver' || kind === 'mango') {
    const denim = kind === 'levis'
    const fabrics = denim ? ['#4e6886', '#283949', '#96b3d7'] : ['#9eb2cd', '#e89d76', '#fdf2e3']
    k.box(0, 1.252, -1.277, w, 2.504, 0.132, denim ? black : '#81523d')
    for (let row = 0; row < 3; row++) {
      const y = 0.657 + 0.658 * row
      k.box(0, y - 0.027, -1.119, w, 0.054, 0.373, oak)
      if (denim) print(k, 0, y - 0.038, -0.928, w * 0.982, 0.019, light)
      for (let i = -1; i <= 1; i++)
        for (let j = 0; j < 4 - ((i + row + 1) % 2); j++)
          print(k, i * w * 0.32, y + 0.058 + j * 0.116, -1.09, w * 0.271, 0.103, fabrics[(i + j + row + 1) % 3])
    }
  } else {
    const deep = kind !== 'martens' && kind !== 'fraser'
    const sports = kind === 'jd' || kind === 'skechers'
    const tint = kind === 'vodafone' ? '#c91928' : sports || kind === 'tag' ? black : oak
    const z = deep ? -1.1 : -0.909
    const d = deep ? 0.416 : 0.146
    k.box(0, 0.484, z, w, 0.968, d, tint)
    k.box(0, 1.002, z, w + 0.068, 0.068, d + 0.024, light)
    if (kind === 'fraser' || kind === 'tag' || kind === 'beaverbrooks') {
      for (const y of [1.48, 2.05]) {
        k.box(0, y, z, w * 0.89, 0.031, d, gold)
        for (const s of sides) print(k, s * w * 0.203, y + 0.156, z + 0.061, 0.216, 0.283, tint)
      }
    } else {
      if (sports) {
        const colour = kind === 'jd' ? '#f6c635' : '#3b7090'
        print(k, 0, 1.887, -1.337, w * 0.964, 1.614, black)
        for (let row = 0; row < 3; row++) {
          const y = 1.35 + 0.481 * row
          print(k, 0, y, -1.178, w * 0.895, 0.022, light)
          for (let i = -2; i <= 2; i++) {
            const h = (i + row) % 2 ? 0.312 : 0.223
            print(k, i * w * 0.176, y + h / 2, -1.204, w * 0.145, h, (i + row) % 3 ? '#697785' : colour)
          }
        }
      }
      k.box(-w * 0.197, 1.14, z, 0.087, 0.208, 0.121, black)
      k.box(-w * 0.197, 1.264, z + 0.041, 0.42, 0.277, 0.036, black, -0.16)
    }
  }
}

// The shoe walls and the dressed denim mannequins can each take a step
// per window. Queue the glazing after them in the same shop frame.
export const splitDisplay = (kind: Stock) => kind === 'jd' || kind === 'skechers' || kind === 'levis'

// Width excludes the stone piers. Keep an aisle behind the centre doors.
export function mallDisplay(k: Kit, kind: Stock, w: number, door: number) {
  if (kind === 'office' || kind === 'swarovski')
    return display(k, kind === 'office' ? 'schuh' : 'pandora', w, door)
  rear(k, kind, 1.655 * door)
  for (const side of sides) {
    // The second JD window starts beyond a full-height stone pier.
    const start = kind === 'jd' && side > 0 ? 2.1 : door
    const span = w / 2 - start - 0.148
    const paint = () => {
      if (kind === 'tag' || kind === 'fraser' || kind === 'beaverbrooks') jewellery(k, kind, span, side)
      else if (kind === 'three' || kind === 'vodafone') phones(k, span, side, kind === 'vodafone')
      else if (kind === 'sunglass') sunglasses(k, span, side)
      else if (kind === 'martens' || kind === 'skechers' || kind === 'jd') trainers(k, kind, span, side)
      else clothing(k, kind, span, side)
    }
    k.at(side * (start + span / 2), 0, 0, 0, () => (splitDisplay(kind) ? k.later(paint) : paint()))
  }
}
