import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { espresso } from './botolphCoffee'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { bookcase } from './pressDisplay'
import { framedPrint } from './shopDisplays'

const sides = [-1, 1]
const cream = '#fff2d6'
const black = '#211e22'
const brass = 'metal:#d2a25c'
const steel = 'metal:#d4cfca'
const walnut = 'weatheredOak:#71422f'
const oak = 'weatheredOak:#d5a76b'
const sage = '#9ac6b6'
const burgundy = '#75253a'
const spruce = '#234852'
const enamel = ['#ec5819', '#ba2427', '#e6ad2f', '#4d8e83', '#42649b', '#eee4d2']
const scents = ['#dca854', '#8f9cbd', '#c48170', '#839870', '#d3c5a1']

function mug(k: Kit, x: number, y: number, z: number, colour: string) {
  k.cyl(x, y + 0.069, z, 0.066, 0.054, 0.138, colour, 10)
  k.cyl(x, y + 0.139, z, 0.055, 0.055, 0.002, '#624435', 10)
  for (const s of sides) k.box(x + 0.077, y + 0.072 + s * 0.038, z, 0.052, 0.016, 0.017, colour)
  k.box(x + 0.099, y + 0.072, z, 0.017, 0.078, 0.017, colour)
}

function casserole(k: Kit, x: number, y: number, z: number, colour: string) {
  k.cyl(x, y + 0.074, z, 0.146, 0.126, 0.148, colour)
  k.cyl(x, y + 0.154, z, 0.153, 0.153, 0.014, colour)
  k.cyl(x, y + 0.18, z, 0.097, 0.148, 0.038, colour)
  k.cyl(x, y + 0.213, z, 0.034, 0.022, 0.028, steel, 8)
  for (const s of sides) k.box(x + s * 0.161, y + 0.128, z, 0.071, 0.021, 0.096, colour)
}

function cologne(k: Kit, x: number, y: number, z: number, dark: boolean) {
  k.box(x, y + 0.095, z, 0.127, 0.19, 0.084, dark ? black : 'glass:#cdac71')
  panel(k, x, y + 0.1, z + 0.043, 0.101, 0.124, cream)
  panel(k, x, y + 0.123, z + 0.044, 0.068, 0.009, black)
  k.cyl(x, y + 0.2, z, 0.031, 0.031, 0.02, steel, 8)
  k.ball(x, y + 0.236, z, 0.046, 0.037, 0.046, steel)
}

function parcel(k: Kit, x: number, y: number, z: number, colour: string, ribbon: string) {
  k.box(x, y + 0.102, z, 0.298, 0.204, 0.238, colour)
  k.box(x, y + 0.223, z, 0.309, 0.038, 0.246, colour)
  k.box(x, y + 0.121, z, 0.036, 0.242, 0.249, ribbon)
  k.box(x, y + 0.244, z, 0.308, 0.007, 0.032, ribbon)
  for (const s of sides) k.box(x + s * 0.035, y + 0.266, z, 0.077, 0.026, 0.038, ribbon, 0, 0, s * 0.32)
}

function bouquet(k: Kit, x: number, y: number, z: number, tint: string) {
  k.cyl(x, y + 0.142, z, 0.073, 0.11, 0.284, cream, 10)
  for (let i = -4; i <= 4; i++) {
    const a = x + i * 0.044,
      b = z + (i % 3) * 0.04
    const h = y + 0.65 + Math.sin(i * 4) * 0.087 - 0.009 * i * i
    k.rod(x, y + 0.221, z, a, h, b, 0.008, '#627448', 5)
    k.rod(a, h, b, a + 0.016 * i, h + 0.127, b, 0.029, tint, 6)
  }
}

function diffuser(k: Kit, x: number, y: number, z: number, reeds: boolean) {
  k.cyl(x, y + 0.08, z, 0.085, 0.085, 0.16, 'glass:#804422', 10)
  panel(k, x, y + 0.078, z + 0.086, 0.103, 0.076, cream)
  panel(k, x, y + 0.087, z + 0.087, 0.066, 0.008, black)
  if (reeds) {
    k.cyl(x, y + 0.177, z, 0.043, 0.046, 0.034, black, 8)
    for (let j = -2; j <= 2; j++)
      k.rod(
        x,
        y + 0.193,
        z,
        x + j * 0.059,
        y + 0.574 - Math.abs(j) * 0.021,
        z + (j % 2) * 0.074,
        0.005,
        black,
        5
      )
  } else k.cyl(x, y + 0.17, z, 0.089, 0.089, 0.02, brass, 10)
}

// The left Dulcis window has rows of filled cannoli and the right has
// petits fours on porcelain stands. Keep the gap above the stands open.
function pastries(k: Kit, side: number) {
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.566
    const h = i ? 0.223 + side * i * 0.088 : 0.54
    k.cyl(x, 0.018, 0, 0.109, 0.141, 0.036, cream)
    k.cyl(x, h / 2, 0, 0.026, 0.026, h, brass, 8)
    k.cyl(x, h, 0, 0.197, 0.177, 0.026, cream)
    for (let j = -1; j <= 1; j++) {
      const u = x + j * 0.109
      const z = j ? 0 : 0.052
      if (side < 0) {
        k.cyl(u, h + 0.061, z, 0.049, 0.049, 0.186, '#c6762f', 9, Math.PI / 2)
        k.ball(u, h + 0.061, z + 0.097, 0.041, 0.042, 0.035, i ? cream : '#a9ac55')
        k.ball(u, h + 0.065, z + 0.126, 0.015, 0.016, 0.012, i ? '#784122' : '#5c692d')
      } else {
        k.cyl(u, h + 0.055, z, 0.056, 0.044, 0.084, i ? '#a24d26' : '#582d24', 8)
        k.ball(u, h + 0.104, z, 0.054, 0.036, 0.053, cream)
        k.ball(u, h + 0.147, z, 0.027, 0.027, 0.027, '#b32038')
      }
    }
  }
  k.box(0, 0.107, 0.128, 0.016, 0.214, 0.016, brass)
  k.box(0, 0.238, 0.135, 0.475, 0.126, 0.024, '#265147')
  k.sign(0, 0.238, 0.152, 0.452, 0.112, side < 0 ? 'CANNOLI' : 'PASTICCINI', '#265147', cream, 0, {
    border: false,
  })
}

function spellBooks(k: Kit, x: number, count: number) {
  for (let i = 0; i < count; i++)
    k.at(x, i * 0.084, 0, Math.sin(i * 3.7) * 0.15, () => {
      k.box(0, 0.042, 0, 0.456, 0.084, 0.303, [burgundy, spruce, '#5d3f33'][i % 3])
      for (const s of sides) k.box(s * 0.169, 0.042, 0.152, 0.018, 0.084, 0.006, brass)
      panel(k, 0, 0.042, 0.153, 0.149, 0.03, '#d9b36c')
    })
}

function magic(k: Kit, side: number) {
  for (const s of sides) {
    spellBooks(k, s * 1.094, s * side > 0 ? 7 : 3)
    spellBooks(k, s * 0.563, s * side > 0 ? 2 : 5)
  }
  if (side < 0) {
    spellBooks(k, 0, 5)
    // A crooked pointed hat sits on the centre stack.
    k.ball(0, 0.45, 0, 0.349, 0.046, 0.197, '#352736')
    k.cyl(0, 0.68, 0, 0.081, 0.196, 0.452, '#352736', 9)
    k.cyl(0, 0.536, 0, 0.187, 0.206, 0.086, burgundy, 9)
    k.box(0, 0.536, 0.195, 0.121, 0.069, 0.015, brass)
    k.cyl(-0.076, 0.99, 0, 0.008, 0.086, 0.29, '#352736', 9, 0, 0, 0.65)
  } else {
    for (let i = -2; i <= 2; i++) {
      const x = i === 0 ? 0 : Math.sign(i) * (Math.abs(i) === 1 ? 0.563 : 1.094)
      const y = 0.084 * [3, 5, 0, 2, 7][i + 2]
      k.ball(
        x,
        y + 0.128,
        0,
        0.135,
        0.133,
        0.133,
        'glass:' + ['#b38433', '#784961', '#25917c', '#513681', '#bc4c31'][i + 2]
      )
      k.cyl(x, y + 0.29, 0, 0.044, 0.048, 0.112, brass, 8)
      k.cyl(x, y + 0.366, 0, 0.046, 0.038, 0.042, '#b68f61', 8)
      k.box(x, y + 0.133, 0.127, 0.094, 0.094, 0.01, cream, 0, 0, Math.PI / 4)
    }
  }
}

function bear(k: Kit, x: number, fur: string) {
  k.ball(x, 0.2, 0, 0.157, 0.202, 0.136, fur)
  k.ball(x, 0.444, 0, 0.179, 0.157, 0.139, fur)
  k.ball(x, 0.403, 0.12, 0.094, 0.065, 0.051, cream)
  k.ball(x, 0.425, 0.168, 0.025, 0.018, 0.012, black)
  k.cyl(x, 0.317, 0, 0.135, 0.14, 0.06, burgundy, 10)
  for (const s of sides) {
    k.ball(x + s * 0.135, 0.556, 0, 0.068, 0.068, 0.053, fur)
    k.ball(x + s * 0.062, 0.47, 0.129, 0.016, 0.016, 0.014, black)
    k.ball(x + s * 0.134, 0.08, 0.067, 0.085, 0.083, 0.119, fur)
    k.rod(x + s * 0.11, 0.263, 0, x + s * 0.193, 0.166, 0.102, 0.056, fur, 7)
  }
}

// Local zero is the centre of the projecting sill. The nearest stock
// remains behind the front glass, 240 mm from this line.
export function roseDisplay(k: Kit, w: number, unit: number, side: number) {
  const trim = [sage, '#edae33', black, cream, oak, walnut, spruce][unit]
  k.box(0, 0.045, 0, w, 0.09, 0.419, trim)
  k.box(0, 0.091, 0, w, 0.012, 0.421, brass)
  k.at(0, 0.097, 0, 0, () => {
    if (unit === 0) return pastries(k, side)
    if (unit === 1) {
      bouquet(k, -0.593, 0, 0, '#8471a5')
      for (let i = 0; i < 5; i++) {
        const x = i * 0.233 - 0.241
        const y = (4 - i) * 0.102
        k.box(x, y / 2 + 0.045, 0, 0.23, y + 0.09, 0.367, '#f7bc36')
        k.cyl(x, y + 0.115, 0, 0.049, 0.049, 0.05, black, 8)
        k.cyl(x, y + 0.269, 0, 0.085, 0.049, 0.258, scents[i], 9)
        k.box(x, y + 0.408, 0, 0.172, 0.02, 0.042, scents[i])
        k.box(x, y + 0.297, 0.071, 0.101, 0.091, 0.012, cream, 0.132)
      }
    } else if (unit === 2) {
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.533
        const h = i === 0 ? 0.536 : 0.23 + i * side * 0.111
        k.box(x, h / 2, 0, 0.482, h, 0.358, i ? cream : black)
        k.box(x, h - 0.043, 0.182, 0.482, 0.016, 0.008, i ? black : cream)
        if (side * i === 1) parcel(k, x, h, 0, cream, black)
        else for (let j = -1; j <= 1; j++) cologne(k, x + j * 0.155, h, j ? -0.053 : 0.074, side < 0 && j === 0)
      }
    } else if (unit === 3) {
      for (const s of sides) {
        k.box(s * (w / 2 - 0.027), 0.434, -0.139, 0.042, 0.868, 0.043, steel)
        k.box(s * (w / 2 - 0.027), 0.434, 0.148, 0.042, 0.868, 0.043, steel)
      }
      for (let row = 0; row < 3; row++) {
        const y = row * 0.421
        if (row) k.box(0, y - 0.021, 0, w, 0.042, 0.357, cream)
        for (let i = 0; i < 4; i++) {
          const x = (i - 1.5) * 0.424
          const hue = enamel[(i + row + (side > 0 ? 3 : 0)) % 6]
          if (row === 2 && side > 0) {
            for (const s of sides) mug(k, x + s * 0.096 - 0.021, y, 0, hue)
          } else casserole(k, x, y, 0, hue)
        }
      }
    } else if (unit === 4) {
      for (let i = -3; i <= 3; i++) {
        const x = i * 0.329
        const h = 0.139 + 0.111 * (3 - Math.abs(i))
        k.cyl(x, h / 2, 0, 0.15, 0.15, h, i % 2 ? oak : cream)
        if (!i) bouquet(k, x, h, 0, '#d2ae7a')
        else diffuser(k, x, h, 0, (i * side + 3) % 3 !== 1)
      }
    } else if (unit === 5) magic(k, side)
    else {
      for (const s of sides) {
        bear(k, s * 0.494, s < 0 ? '#bc8044' : '#895a42')
        parcel(k, s * 1.31, 0, 0, s < 0 ? spruce : burgundy, brass)
        framedPrint(k, s * 0.907, 0.228, -0.117, 0.367, 0.456, s < 0 ? 1 : 2)
      }
      for (let i = -1; i <= 1; i++) mug(k, i * 0.178 - 0.019, 0, 0.032, [spruce, cream, burgundy][i + 1])
    }
  })
}

function pendant(k: Kit, x: number, z: number, shade: string) {
  k.cyl(x, 2.681, z, 0.01, 0.01, 0.498, black, 6)
  k.cyl(x, 2.362, z, 0.054, 0.186, 0.14, shade, 10)
  k.ball(x, 2.283, z, 0.082, 0.074, 0.082, 'light:#ffdb91')
}

function dulcis(k: Kit) {
  // A bank of gelato pans with a raked top and a short glass guard.
  k.at(-1.535, 0, -2.677, 0.347, () => {
    k.box(0, 0.399, 0, 2.081, 0.798, 0.718, sage)
    k.box(0, 0.881, 0, 2.123, 0.252, 0.733, steel, 0.197)
    for (const [i, flavour] of ['#71392b', '#d59366', '#f4eec6', '#b0c46c', '#df9e94', '#812635'].entries()) {
      const x = (i - 2.5) * 0.337
      k.box(x, 1.017, 0, 0.304, 0.079, 0.571, flavour, 0.197)
      k.box(x, 1.053, 0.248, 0.152, 0.08, 0.01, cream, -0.213)
    }
    for (const s of sides) k.box(s * 1.042, 1.087, 0.336, 0.034, 0.597, 0.035, steel)
    panel(k, 0, 1.158, 0.344, 2.078, 0.433, 'plateGlass:#a7c2c5')
    k.box(0, 1.393, 0.322, 2.127, 0.038, 0.092, steel)
    k.box(0, 1.367, 0.311, 2.016, 0.011, 0.057, 'light:#fff1c2')
    k.sign(0, 0.411, 0.367, 1.142, 0.217, 'GELATO', sage, '#254835', 0, { border: false })
  })
  k.at(0.31, 0, -4.051, 0, () => counter(k, 2.034, sage, cream))
  k.box(-0.568, 0.443, -5.711, 3.611, 0.886, 0.622, walnut)
  k.box(-0.568, 0.913, -5.704, 3.694, 0.054, 0.703, cream)
  k.at(-0.957, 0.94, -5.613, 0, () => espresso(k, '#315d50'))
  k.box(-0.568, 2.056, -6.055, 3.134, 0.772, 0.081, '#213c34')
  for (const [i, label] of ['CAFFÈ', 'GELATO', 'DOLCI'].entries()) {
    const x = -1.562 + i
    k.sign(x, 2.279, -6.005, 0.81, 0.159, label, 'transparent', cream, 0, { border: false })
    for (let j = 0; j < 4; j++)
      panel(k, x, 2.108 - j * 0.099, -6.01, 0.657 + 0.079 * Math.sin(i + j), 0.014, cream)
    pendant(k, x, -3.472, brass)
  }
  for (const z of [-1.58, -3.711]) k.at(2.087, 0, z, Math.PI / 2, () => bistro(k, oak, sage))
}

// The sunburst and black-ribbon shops share a fragrance trade but have
// very different joinery. At no. 16 the table carries trays of wax melts.
function fragrances(k: Kit, unit: number, width: number) {
  const jo = unit === 2
  const wax = unit === 4
  const trim = jo ? black : wax ? oak : '#e3a03a'
  const stock = jo ? [cream, '#dad1b5', cream, black] : wax ? ['#996543', cream, '#734c31'] : scents
  for (const s of sides) {
    const bay = jo ? 3.28 : wax ? 2.19 : 2.537
    k.at(s * (width / 2 - 0.229), 0, -3.091, (-s * Math.PI) / 2, () => {
      shelves(k, bay, trim, stock, wax ? 4 : 5)
      k.box(0, 2.128, 0.012, bay + 0.099, 0.056, 0.418, trim)
      k.box(0, 2.094, 0.196, bay, 0.012, 0.043, 'light:#ffefbd')
      if (jo) {
        for (const x of [-0.781, 0, 0.781]) k.box(x, 1.044, 0.174, 0.032, 2.088, 0.061, black)
        k.box(0, 2.17, 0.012, bay + 0.156, 0.029, 0.438, brass)
      }
    })
    k.at(s * (width / 2 - 0.945), 0, -5.913, 0, () => shelves(k, 1.497, trim, stock))
    pendant(k, (wax ? 0.625 : -0.265) + s * 0.659, wax ? -2.053 : -2.434, jo ? brass : trim)
  }
  if (wax) {
    // Dried stems and reed testers at the end of the pick-and-mix table.
    k.box(-1.873, 0.45, -1.479, 1.174, 0.9, 0.487, oak)
    k.box(-1.873, 0.923, -1.479, 1.217, 0.046, 0.552, cream)
    bouquet(k, -2.212, 0.946, -1.543, '#b88864')
    diffuser(k, -1.82, 0.946, -1.357, false)
    diffuser(k, -1.537, 0.946, -1.47, true)
  }
  k.at(0, 0, -4.584, 0, () => counter(k, 2.086, trim, cream))
  k.box(0, 1.868, -6.067, 2.047, 0.791, 0.053, trim)
  k.sign(
    0,
    1.868,
    -6.03,
    1.825,
    0.28,
    jo ? 'JO MALONE' : wax ? 'Freckleface' : 'L’OCCITANE',
    'transparent',
    jo ? cream : black,
    0,
    { border: false }
  )
  k.at(wax ? 0.625 : -0.265, 0, wax ? -2.053 : -2.434, jo ? 0 : -0.154, () => {
    for (const s of sides) k.box(s * 0.898, 0.414, 0, 0.094, 0.828, 0.696, trim)
    k.box(0, 0.77, 0, 1.842, 0.119, 0.621, trim)
    k.box(0, 0.864, 0, 2.049, 0.072, 0.836, jo ? cream : oak)
    if (wax) {
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 0.381
        k.box(x, 0.948, 0.126, 0.364, 0.096, 0.462, walnut)
        for (let j = 0; j < 6; j++)
          k.cyl(
            x + ((j % 2) - 0.5) * 0.152,
            1.021,
            Math.floor(j / 2) * 0.133,
            0.062,
            0.062,
            0.056,
            scents[i],
            6
          )
        diffuser(k, x, 0.9, -0.221, i % 2 === 0)
      }
    } else {
      bouquet(k, -0.716, 0.9, -0.157, jo ? '#eae1c4' : '#8474ab')
      k.box(0.212, 0.935, 0.062, 1.293, 0.07, 0.485, jo ? black : '#f6bf31')
      for (let i = 0; i < 6; i++) {
        const x = i * 0.209 - 0.309
        if (jo) cologne(k, x, 0.97, i % 2 ? 0.147 : -0.034, i % 3 === 0)
        else {
          k.cyl(x, 1.08, 0.071, 0.073, 0.073, 0.22, scents[i % 5], 8)
          k.cyl(x, 1.222, 0.071, 0.032, 0.032, 0.064, black, 8)
          k.box(x + 0.028, 1.262, 0.071, 0.114, 0.016, 0.023, black)
          panel(k, x, 1.084, 0.146, 0.087, 0.09, cream)
        }
      }
    }
  })
}

function cookware(k: Kit) {
  k.at(-1.52, 0, -4.611, 0, () => counter(k, 1.945, '#e75e21', cream))
  k.at(2.51, 0, -3.213, -Math.PI / 2, () => shelves(k, 2.944, cream, enamel, 4))
  // Colour runs by column across the enamel wall, behind the hanging pans.
  k.box(0, 1.228, -6.042, 4.94, 2.456, 0.091, cream)
  for (let i = 0; i < 3; i++) {
    const y = 0.723 + i * 0.502
    k.box(0, y - 0.026, -5.771, 4.94, 0.052, 0.45, oak)
    for (let n = 0; n < 10; n++) {
      const x = (n - 4.5) * 0.477
      const colour = enamel[Math.floor(n / 2)]
      if (i === 1 && n % 2 === 1) mug(k, x, y, -5.704, colour)
      else casserole(k, x, y, -5.766, colour)
    }
  }
  for (const s of sides) k.box(s * 2.442, 1.219, -5.767, 0.056, 2.438, 0.455, '#f1652d')
  k.box(0.428, 0.396, -2.612, 2.119, 0.792, 0.875, '#d95523')
  k.box(0.428, 0.837, -2.612, 2.223, 0.09, 0.931, oak)
  for (let i = -1; i <= 1; i++) {
    const x = 0.428 + 0.62 * i
    casserole(k, x, 0.882, -2.516, enamel[1 + i])
    k.cyl(x, 1.882, -2.612, 0.169, 0.169, 0.081, black, 10, Math.PI / 2)
    k.box(x, 2.154, -2.612, 0.056, 0.284, 0.043, black)
    k.cyl(x, 1.882, -2.562, 0.137, 0.137, 0.021, enamel[4 - i], 10, Math.PI / 2)
  }
  k.box(0.428, 2.304, -2.612, 1.93, 0.038, 0.056, steel)
  for (const s of sides) k.box(0.428 + s * 0.879, 2.617, -2.612, 0.022, 0.626, 0.022, steel)
}

function emporium(k: Kit) {
  k.box(0, 0.009, -2.243, 1.648, 0.018, 4.233, burgundy)
  for (const s of sides) {
    k.box(0.716 * s, 0.021, -2.243, 0.034, 0.006, 4.143, '#d1924a')
    k.at(s * 4.063, 0, -2.918, (-s * Math.PI) / 2, () =>
      shelves(k, 3.486, walnut, [burgundy, spruce, '#b68a4a', '#593655'])
    )
    pendant(k, s * 2.447, -1.619, brass)
    k.cyl(s * 2.429, 0.384, -2.304, 0.437, 0.505, 0.768, walnut, 10)
    k.cyl(s * 2.429, 0.803, -2.304, 0.674, 0.674, 0.07, brass, 12)
    k.at(s * 2.429, 0.838, -2.304, 0.167 * s, () => {
      for (const t of sides) spellBooks(k, t * 0.252, t * s > 0 ? 5 : 3)
    })
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.529
    bookcase(k, { x, w: 1.529, sill: 0, head: 2.363, depth: 6.075 }, 3 + i, 5)
    for (let j = 0; j < 6; j++) k.box(x, 0.355 + 0.362 * j, -5.939, 1.527, 0.042, 0.246, walnut)
    k.box(x - 0.764, 1.187, -5.931, 0.05, 2.374, 0.274, walnut)
  }
  k.box(3.823, 1.187, -5.931, 0.05, 2.374, 0.274, walnut)
  k.box(0, 2.397, -5.904, 7.755, 0.103, 0.326, walnut)
  k.at(0, 0, -4.544, 0, () => counter(k, 3.259, burgundy, walnut))
  pendant(k, 0, -4.544, brass)
}

function cornerGifts(k: Kit) {
  const stock = [spruce, '#d58951', '#904a3d', cream, '#91a2a3']
  k.at(2.23, 0, -4.291, 0, () => counter(k, 2.358, spruce, oak))
  k.at(-2.142, 0, -5.919, 0, () => shelves(k, 2.994, spruce, stock))
  k.at(-3.52, 0, -2.276, Math.PI / 2, () => shelves(k, 2.843, oak, stock))
  for (let i = 0; i < 3; i++) framedPrint(k, 0.381 + i * 1.203, 1.74, -6.09, 0.949, 1.083, i)
  // Two ranks of cards in a stepped oak stand, visible past the leaded light.
  k.at(-0.712, 0, -2.204, -0.225, () => {
    k.box(0, 0.415, 0, 2.39, 0.83, 0.81, spruce)
    for (let j = 0; j < 2; j++) {
      const z = 0.136 - j * 0.362
      const y = 0.884 + j * 0.315
      k.box(0, (0.83 + y) / 2, z, 2.458, y - 0.83, 0.36, oak)
      for (let i = 0; i < 7; i++) framedPrint(k, (i - 3) * 0.341, y + 0.168, z, 0.267, 0.336, i + j)
    }
  })
  for (const x of [-1.33, 0.152, 2.573]) pendant(k, x, -2.311, spruce)
}

// Room depths and stock positions are estimates. Keep the corner room
// behind its pier and set the two party walls back at the bend by no. 15.
export function roseRoom(k: Kit, w: number, unit: number) {
  const left = unit === 4 ? 0.36 : 0.146
  const right = unit === 3 ? 0.36 : unit === 6 ? 1.15 : 0.146
  const width = w - left - right
  const wall = ['#e9dfcc', '#ffdf9c', '#f4e9d1', '#f9ebde', '#ebddc8', '#583433', '#f0d8a9'][unit]
  const floor = unit === 0 ? 'flags:#ded2b9' : unit === 5 ? walnut : oak
  k.at((left - right) / 2, 0, 0, 0, () => {
    lining(k, width, 2.93, 6.15, wall, floor)
    if (unit === 0) dulcis(k)
    else if (unit === 3) cookware(k)
    else if (unit === 5) emporium(k)
    else if (unit === 6) cornerGifts(k)
    else fragrances(k, unit, width)
  })
  if (unit === 3 || unit === 4)
    k.box((unit === 3 ? 1 : -1) * (w / 2 - 0.305), 1.49, -0.076, 0.201, 2.84, 0.048, wall)
}
