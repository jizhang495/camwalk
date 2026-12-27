import type { Kit } from '../kit'
import { print } from './lionShops'
import type { ShopFixture } from './retailLayout'
import type { Shop } from './retailTypes'
import { shopTill } from './shopTill'

const brass = 'metal:#d8ac70'
const chrome = 'metal:#c2c4c1'
const wood = '#77472e'
const ivory = '#fff8ec'
const ink = '#20212b'
const warm = '!#ffedc4'
const velvet = '#8f2838'
const navy = '#143b74'
const sides = [-1, 1]
const shades = ['#396e79', '#dba965', '#9c343a', '#3e4857', '#669378']

function disc(k: Kit, x: number, y: number, z: number, r: number, tint: string) {
  const point = (i: number): [number, number, number] => [
    x + r * Math.cos((i * Math.PI) / 6),
    y + r * Math.sin((i * Math.PI) / 6),
    z,
  ]
  for (let i = 1; i < 11; i++) k.tri(point(0), point(i), point(i + 1), tint)
}

// The travel prints and original film posters share a landscape backdrop.
function poster(k: Kit, theme: number, cinema: boolean) {
  const coast = theme === 2,
    night = theme === 0
  const sky = night ? '#323856' : coast ? (cinema ? '#ecac78' : '#85ded8') : cinema ? '#95ccd1' : '#e99883'
  const sea = night ? '#48527c' : coast ? (cinema ? '#2b7a8c' : '#228f99') : cinema ? '#6f867d' : '#486388'
  k.box(0, 0, 0, 0.946, 1.384, 0.066, cinema ? brass : wood)
  print(k, 0, 0, 0.036, 0.892, 1.33, cinema ? ink : ivory)
  print(k, 0, 0, 0.04, 0.82, 1.258, sky)
  disc(k, night ? 0 : 0.174, 0.307, 0.045, night ? 0.239 : 0.138, night ? '#da7350' : '#fff0b7')
  if (night) {
    for (const i of [-2, -1, 0, 1, 2]) {
      const y = 0.302 + i * 0.04
      print(k, 0, y, 0.048, 0.451 - Math.abs(i) * 0.019, 0.015, '#ed9b66')
    }
    k.tri([-0.38, 0.18, 0.054], [0.38, 0.447, 0.054], [0.14, 0.392, 0.054], ivory)
    for (const side of sides)
      for (let i = 0; i < 3; i++)
        print(k, side * (0.28 + i * 0.039), 0.527 - i * 0.185, 0.052, 0.017, 0.017, warm)
  }
  for (const side of sides) {
    const peak = side * (coast ? 0.296 : 0.179)
    const y = side < 0 ? 0.247 : 0.149
    const z = side < 0 ? 0.055 : 0.059
    const l = side < 0 ? -0.41 : -0.178,
      r = side < 0 ? 0.18 : 0.41
    k.tri([l, -0.116, z], [r, -0.116, z], [peak, y, z], side > 0 ? sea : ink)
    k.tri([peak, y, z + 0.002], [peak - 0.105, -0.116, z + 0.002], [r, -0.116, z + 0.002], side > 0 ? ink : sea)
  }
  print(k, 0, -0.37, 0.063, 0.82, 0.518, sea)
  for (let i = 0; i < 4; i++)
    print(k, 0.125 - i * 0.014, -0.139 - i * 0.046, 0.067, 0.198 - i * 0.028, 0.013, '#efc78f')
  if (!cinema) {
    if (coast) {
      // A sweep of sand and a palm leaning over the lagoon.
      k.tri([-0.41, -0.629, 0.071], [0.41, -0.629, 0.071], [-0.41, -0.315, 0.071], '#ffdf9b')
      k.tri([-0.36, -0.52, 0.074], [-0.27, -0.48, 0.074], [-0.129, 0.23, 0.074], ink)
      for (const side of sides)
        for (let i = 0; i < 3; i++)
          k.tri(
            [-0.13, 0.2, 0.075],
            [-0.13 + side * 0.11, 0.396 - i * 0.122, 0.075],
            [-0.13 + side * (0.19 + i * 0.024), 0.442 - i * 0.199, 0.075],
            '#18584e'
          )
    } else {
      // Conifers on the opposite bank of an alpine lake.
      for (const side of sides) {
        const peak = 0.179 * side,
          y = side < 0 ? 0.247 : 0.149
        k.tri([peak, y, 0.07], [peak - 0.07, y - 0.11, 0.07], [peak + 0.097, y - 0.098, 0.07], ivory)
      }
      print(k, 0, -0.573, 0.071, 0.82, 0.112, ink)
      for (let i = -5; i <= 5; i++) {
        const x = i * 0.072
        k.tri(
          [x - 0.049, -0.525, 0.071],
          [x + 0.049, -0.525, 0.071],
          [x, -0.395 + 0.041 * Math.abs(i) + (i % 2) * 0.044, 0.071],
          ink
        )
      }
    }
    return
  }
  if (coast) {
    k.tri([-0.294, -0.261, 0.072], [-0.137, -0.261, 0.072], [-0.137, 0.108, 0.072], ivory)
    k.tri([-0.117, -0.261, 0.072], [0.001, -0.261, 0.072], [-0.117, 0.059, 0.072], '#fcde90')
    k.tri([-0.317, -0.281, 0.072], [-0.178, -0.345, 0.072], [0.027, -0.281, 0.072], ink)
  } else if (!night) {
    // A striped balloon in front of the high passes.
    disc(k, -0.087, 0.182, 0.071, 0.136, '#c14934')
    k.tri([-0.123, -0.042, 0.071], [-0.052, -0.042, 0.071], [-0.211, 0.126, 0.071], '#c14934')
    k.tri([-0.211, 0.126, 0.071], [-0.052, -0.042, 0.071], [0.037, 0.126, 0.071], '#c14934')
    for (const s of sides)
      k.tri([-0.087, 0.313, 0.073], [-0.087, -0.039, 0.073], [-0.087 + s * 0.078, 0.152, 0.073], '#ffc05e')
    print(k, -0.087, -0.098, 0.072, 0.074, 0.066, wood)
  } else {
    for (let i = -6; i <= 6; i++) {
      const h = 0.066 + ((37 + i * 3) % 7) * 0.031
      print(k, i * 0.062, h / 2 - 0.35, 0.071, 0.057, h, ink)
      print(k, i * 0.062, h - 0.381, 0.073, 0.039, 0.014, '#ffa383')
    }
  }
  print(k, 0, -0.49, 0.076, 0.82, 0.278, ink)
  k.sign(
    0,
    -0.448,
    0.08,
    0.742,
    0.149,
    ['NOON ON IO', 'THE AERIE', 'TIDE LINE'][theme],
    'transparent',
    ivory,
    0,
    {
      font: 'Georgia,serif',
      weight: 600,
      tracking: 0.06,
      height: 0.86,
    }
  )
  for (let i = 0; i < 2; i++) print(k, 0, -0.548 - i * 0.028, 0.08, 0.493 - i * 0.195, 0.012, '#b09b83')
}

// Cambridge foyer, velvet banquettes, patterned cushions and a marble
// counter. Booth spacing and upholstery colours are estimates.
// https://www.everymancinema.com/venues-list/g02am-everyman-cambridge/
// https://www.everymancinema.com/venue-private-hire/g02am-everyman-cambridge/
function banquette(k: Kit, f: ShopFixture, index: number) {
  const w = f.width - 0.04,
    d = f.depth - 0.04
  const colour = index % 3 === 1 ? '#2b5954' : velvet
  k.box(0, 0.101, 0, w - 0.18, 0.202, d - 0.17, wood)
  k.box(0, 0.249, 0, w, 0.165, d, colour)
  k.box(0, 0.646, 0, w - 0.21, 0.621, 0.124, colour)
  // The hexagonal drinks ledge sits over the arm, inside the sofa footprint.
  const ledge = (index % 2 ? 1 : -1) * (w / 2 - 0.186)
  k.cyl(ledge, 0.687, 0.325, 0.182, 0.182, 0.044, wood, 6)
  k.cyl(ledge, 0.786, 0.325, 0.061, 0.047, 0.153, velvet, 8)
  k.cyl(ledge, 0.868, 0.325, 0.063, 0.063, 0.014, ivory, 8)
  k.box(ledge, 0.914, 0.325, 0.013, 0.096, 0.013, ivory, 0, 0, -0.16)
  for (const side of sides) {
    const end = side * (w / 2 - 0.088)
    k.box(end, 0.432, 0, 0.176, 0.397, d, colour)
    k.box(end, 0.648, 0, 0.169, 0.035, d - 0.04, wood)
    k.at(0, 0, 0, side > 0 ? 0 : Math.PI, () => {
      for (const half of sides) {
        const x = (half * (w - 0.37)) / 4
        k.box(x, 0.381, d / 4 + 0.038, (w - 0.389) / 2, 0.14, d / 2 - 0.086, colour)
        k.box(x, 0.702, 0.102, (w - 0.383) / 2, 0.515, 0.146, colour, -0.137)
      }
      print(k, 0, 0.267, d / 2 + 0.003, w - 0.367, 0.016, brass)
      const x = (index % 2 ? 1 : -1) * (w / 2 - 0.46)
      k.box(x, 0.642, 0.294, 0.427, 0.35, 0.153, index % 2 ? '#ce9353' : '#e2bda3', 0, 0, 0.08)
      for (let i = -1; i <= 1; i++) {
        const u = x + i * 0.123
        k.tri([u, 0.521, 0.375], [u + 0.056, 0.642, 0.375], [u, 0.758, 0.375], ink)
        k.tri([u, 0.521, 0.375], [u, 0.758, 0.375], [u - 0.056, 0.642, 0.375], colour)
      }
    })
  }
}

function bar(k: Kit, w: number) {
  const n = Math.round(w / 1.97)
  k.box(0, 1.38, -0.124, w, 1.39, 0.045, '#894524')
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.054), 1.456, -0.033, 0.052, 1.432, 0.244, brass)
  for (let j = 0; j < 3; j++) {
    const y = 0.939 + 0.377 * j
    k.box(0, y - 0.024, 0, w, 0.048, 0.236, wood)
    print(k, 0, y - 0.015, 0.123, w, 0.019, warm)
    for (let i = 0; i < n * 7; i++) {
      const x = w * ((i + 0.5) / (n * 7) - 0.5)
      const tone = shades[(i + 3 * j) % shades.length]
      const h = 0.154 + 0.027 * ((i + j) % 3)
      print(k, x, y + h / 2, 0.015, 0.112, h, tone)
      print(k, x, y + h + 0.039, 0.015, 0.046, 0.082, tone)
      print(k, x, y + h * 0.49, 0.02, 0.085, 0.073, ivory)
      print(k, x, y + h + 0.083, 0.02, 0.05, 0.024, brass)
    }
  }
  k.box(0, 2.108, 0, w, 0.139, 0.291, wood)
  print(k, 0, 2.038, 0.15, w, 0.034, warm)
}

function lobby(k: Kit, f: ShopFixture) {
  const w = f.width - 0.02
  k.box(0, 1.096, -0.178, w, 2.192, 0.066, '#321c29')
  const barWidth = f.face ? 0 : w * 0.39
  if (barWidth) bar(k, barWidth)
  for (const side of sides) {
    const run = (w - barWidth) / 2
    const pleats = Math.ceil(run / 0.25)
    for (let i = 0; i < pleats; i++) {
      const x = side * (barWidth / 2 + (run * (i + 0.5)) / pleats)
      const z = i % 2 ? -0.036 : -0.095,
        end = i % 2 ? -0.095 : -0.036
      const l = x - run / pleats / 2,
        r = x + run / pleats / 2
      k.tri([l, 0.666, z], [r, 0.666, end], [r, 2.179, end], velvet, undefined, [
        0.43,
        0.3,
        i % 2 ? 0.62 : 1.29,
      ])
      k.tri([l, 0.666, z], [r, 2.179, end], [l, 2.179, z], velvet, undefined, [
        0.43,
        i % 2 ? 0.62 : 1.29,
        i % 2 ? 1.29 : 0.62,
      ])
    }
    if (f.face && side > 0) continue
    for (let i = 0; i < 3; i++) {
      const x = f.face ? ((i - 1) * w) / 3 : side * (barWidth / 2 + (run * (i + 0.5)) / 3)
      k.at(x, 1.421, 0.014, 0, () => poster(k, (i + (side > 0 ? 1 : 0) + (f.face === 1 ? 1 : 0)) % 3, true))
    }
  }
  k.box(0, 0.326, 0, w, 0.652, 0.358, wood)
  k.box(0, 0.683, 0, w, 0.062, 0.41, '#ece0c9')
  print(k, 0, 0.119, 0.184, w, 0.034, brass)
  const panels = Math.round(w / 0.71)
  for (let i = 0; i < panels; i++)
    print(k, w * ((i + 0.5) / panels - 0.5), 0.373, 0.184, 0.014, 0.459, '#42261f')
}

function palm(k: Kit, x: number) {
  k.cyl(x, 0.232, 0, 0.192, 0.148, 0.464, '#cc8759', 8)
  k.cyl(x, 0.451, 0, 0.198, 0.198, 0.04, brass, 8)
  for (let i = -3; i <= 3; i++) {
    const u = x + i * 0.095,
      y = 1.64 - 0.168 * Math.abs(i),
      z = i * 0.024
    const mid = x + 0.82 * (u - x)
    k.tri([x, 0.465, 0], [mid - 0.076, y - 0.36, z], [u, y, z], '#376150')
    k.tri([x, 0.465, 0], [mid + 0.076, y - 0.36, z], [u, y, z], '#668865')
  }
}

// Kuoni's pink feature wall, carved turquoise joinery and gold lattice.
// The mounted travel prints and brochure racks are illustrative.
// https://www.kuoni.co.uk/stores/cambridge/
function travel(k: Kit, f: ShopFixture, exchange: boolean) {
  const w = f.width - 0.022
  const colour = exchange ? navy : '#b64470'
  k.box(0, 1.093, -0.162, w, 2.186, 0.087, exchange || !f.face ? colour : '#e1caba')
  if (!f.face && !exchange) {
    k.sign(0, 1.859, -0.107, 1.85, 0.427, 'KUONI', 'transparent', '#193e4c', 0, {
      font: 'Arial',
      weight: 800,
      height: 0.9,
      tracking: 0.084,
    })
    k.box(0, 0.719, 0, 2.37, 1.438, 0.315, '#628b86')
    for (const side of sides) {
      palm(k, side * 1.596)
      const x = side * 0.542
      print(k, x, 0.687, 0.164, 0.98, 1.079, wood)
      print(k, x, 0.687, 0.169, 0.915, 1.034, brass)
      for (let i = -3; i <= 3; i++)
        for (let j = 0; j < 5; j++) {
          const u = x + i * 0.125,
            y = 0.287 + j * 0.201
          k.tri([u, y - 0.099, 0.174], [u + 0.054, y, 0.174], [u, y + 0.099, 0.174], wood)
          k.tri([u, y - 0.099, 0.174], [u, y + 0.099, 0.174], [u - 0.054, y, 0.174], ink)
        }
      disc(k, side * 0.143, 0.801, 0.18, 0.063, brass)
      k.box(side * 1.128, 0.681, 0.164, 0.079, 1.273, 0.07, brass)
    }
    k.box(0, 1.482, 0, 2.454, 0.088, 0.397, wood)
    print(k, 0, 1.476, 0.201, 2.406, 0.022, brass)
    return
  }
  if (!f.face) {
    // Two glazed bureau positions with transfer trays and brass slots.
    // https://www.thelionyard.co.uk/stores/eurochange/
    k.box(0, 0.474, 0, w, 0.948, 0.343, ivory)
    k.box(0, 0.972, 0, w, 0.048, 0.412, chrome)
    for (const side of sides) {
      const x = (side * w) / 4
      k.box(x, 1.493, -0.052, w / 2 - 0.074, 0.994, 0.026, 'plateGlass:#aec2d3')
      k.box(x, 1.171, -0.086, 0.409, 0.328, 0.046, ink)
      k.box(x, 1.013, 0.051, 0.439, 0.034, 0.291, ink)
      print(k, x, 1.421, 0.003, 0.305, 0.033, '#ffb624')
      print(k, x, 0.542, 0.18, w / 2 - 0.134, 0.612, navy)
      print(k, x, 0.352, 0.184, w / 2 - 0.134, 0.066, '#ef9b21')
      // The pair of opposed arrows repeats on the blue till fronts.
      for (const arrow of sides) {
        const u = x + arrow * 0.232,
          y = 0.614 + arrow * 0.064
        print(k, x, y, 0.184, 0.473, 0.027, ivory)
        k.tri([u, y - 0.063, 0.185], [u + arrow * 0.094, y, 0.185], [u, y + 0.063, 0.185], ivory)
      }
    }
    for (const side of [-1, 0, 1]) k.box(side * (w / 2 - 0.038), 1.504, -0.033, 0.072, 1.018, 0.117, chrome)
    k.sign(0, 2.083, -0.052, 1.19, 0.183, 'eurochange', 'transparent', ivory, 0, {
      font: 'Arial',
      height: 0.95,
    })
    return
  }
  // In Kuoni, the longer bay has a striped bench and embroidered cushions.
  const seating = !exchange && f.face === 1
  const count = Math.max(1, Math.round(w / 1.5))
  if (seating) {
    k.box(0, 0.155, 0, w, 0.31, 0.367, wood)
    k.box(0, 0.346, 0, w, 0.111, 0.411, '#783753')
    k.box(0, 0.554, -0.076, w, 0.31, 0.084, '#774459')
    for (let i = 0; i < 61; i++)
      print(k, ((i + 0.5) / 61 - 0.5) * w, 0.554, -0.029, 0.043, 0.301, shades[i % 5])
  } else k.box(0, 0.305, 0, w, 0.61, 0.34, exchange ? ivory : wood)
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    k.at(x, 1.45, -0.068, 0, () => {
      if (exchange && i === 1) currencyBoard(k)
      else poster(k, i === 2 || f.face === -1 ? 2 : 1 + (i % 2), false)
    })
    if (seating) {
      for (const side of sides) {
        const u = x + 0.364 * side
        k.box(u, 0.573, 0.062, 0.389, 0.328, 0.125, side === 1 ? '#eb8150' : '#b23958', 0, 0, side * 0.07)
        disc(k, u, 0.578, 0.13, 0.117, brass)
        for (let j = 0; j < 7; j++) {
          const a = (j * Math.PI * 2) / 7
          disc(
            k,
            u + 0.063 * Math.sin(a),
            0.578 + 0.063 * Math.cos(a),
            0.134,
            0.027,
            side === 1 ? '#215851' : ivory
          )
        }
        disc(k, u, 0.578, 0.134, 0.024, velvet)
      }
      continue
    }
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.173,
        shade = shades[(i + j + 2) % shades.length]
      k.box(u, 0.608, 0.118, 0.158, 0.225, 0.103, shade, -0.13)
      print(k, u, 0.658, 0.172, 0.131, 0.031, ivory)
    }
    k.box(x, 0.559, 0.196, 0.94, 0.083, 0.019, exchange ? '#ffb624' : brass)
  }
}

// Tiny flag rows and indicator bars, without quoting live prices.
function currencyBoard(k: Kit) {
  k.box(0, 0, 0, 0.946, 1.384, 0.066, chrome)
  print(k, 0, 0, 0.036, 0.902, 1.331, ink)
  k.sign(0, 0.503, 0.04, 0.78, 0.175, '£   €   $   ¥', 'transparent', '#ffbf44', 0, {
    font: 'Arial',
    height: 0.87,
  })
  for (let i = 0; i < 6; i++) {
    const y = 0.297 - i * 0.156
    print(k, 0, y - 0.074, 0.043, 0.876, 0.007, '#766958')
    print(k, -0.301, y, 0.043, 0.176, 0.106, ivory)
    if (i === 0) disc(k, -0.301, y, 0.047, 0.033, '#c53737')
    else if (i === 3) {
      print(k, -0.301, y, 0.047, 0.176, 0.106, '#29598d')
      print(k, -0.329, y, 0.051, 0.022, 0.106, '#ffd15a')
      print(k, -0.301, y, 0.051, 0.176, 0.022, '#ffd15a')
    } else
      for (const side of sides)
        print(
          k,
          -0.301 + (i % 2 ? side * 0.058 : 0),
          y + (i % 2 ? 0 : side * 0.035),
          0.047,
          i % 2 ? 0.059 : 0.176,
          i % 2 ? 0.106 : 0.035,
          side === 1 ? '#c53737' : shades[i % 5]
        )
    for (const side of sides)
      for (let j = 0; j < 4; j++)
        print(
          k,
          0.134 + side * 0.138 + 0.044 * (j - 1.5),
          y,
          0.043,
          0.032,
          0.052 + ((j + i) % 3) * 0.005,
          side === 1 ? '#f8ad48' : ivory
        )
  }
}

function frames(k: Kit, x: number, y: number, z: number, style: number) {
  const tint = [ink, '#833744', '#714b36', '#343f5f'][style % 4]
  print(k, x, y + 0.018, z, 0.215, 0.013, tint)
  for (const s of sides) {
    const u = x + s * 0.059
    print(k, u, y, z + 0.002, 0.091, 0.066, tint)
    print(k, u, y, z + 0.004, 0.076, 0.049, style % 3 ? '#c1d3d5' : '#4a5763')
    k.tri(
      [u - 0.03, y + 0.022, z + 0.006],
      [u + 0.029, y - 0.018, z + 0.006],
      [u + 0.01, y + 0.022, z + 0.006],
      ivory
    )
  }
}

function opticalInset(k: Kit, x: number, w: number, mirror: boolean, colour: string) {
  if (mirror) {
    print(k, x, 1.268, -0.101, w, 1.286, chrome)
    print(k, x, 1.268, -0.098, w - 0.11, 1.21, '#a7bfc5')
    const r = w / 2 - 0.073
    k.tri([x - r, 1.076, -0.095], [x + r, 1.354, -0.095], [x + r, 1.59, -0.095], '#cadedd')
    for (const side of sides) print(k, x + side * (r + 0.047), 1.268, -0.093, 0.032, 1.184, warm)
    return
  }
  // Oversized, tinted sunglasses on the campaign lightbox.
  print(k, x, 1.268, -0.101, w, 1.286, colour)
  print(k, x, 1.348, -0.087, 0.912, 0.058, ink)
  for (const side of sides) {
    const u = x + side * 0.213
    disc(k, u, 1.264, -0.083, 0.197, ink)
    disc(k, u, 1.264, -0.079, 0.166, '#3a5563')
    k.tri([u - 0.132, 1.301, -0.073], [u + 0.095, 1.163, -0.073], [u + 0.076, 1.309, -0.073], '#829ea8')
  }
  for (const y of [0.843, 1.701]) print(k, x, y, -0.078, w * 0.49, 0.023, ivory)
}

// Cambridge stock, approximate cabinet counts and finishes.
// https://www.visionexpress.com/opticians/cambridge/cambridge
// https://www.thelionyard.co.uk/stores/specsavers/
// https://www.thelionyard.co.uk/stores/boots-opticians/
function optical(k: Kit, f: ShopFixture, accent: string, index: number, name: string) {
  const w = f.width - 0.024
  if (f.kind === 'island') {
    k.box(0, 0.42, 0, w - 0.104, 0.84, f.depth - 0.154, ivory)
    k.box(0, 0.865, 0, w, 0.05, f.depth - 0.015, accent)
    k.box(0, 1.078, 0, 0.411, 0.376, 0.072, chrome)
    for (const side of sides)
      k.at(0, 0, 0, side < 0 ? Math.PI : 0, () => {
        print(k, 0, 1.087, 0.04, 0.365, 0.313, '#a7bfc5')
        k.tri([-0.152, 1.19, 0.045], [0.174, 0.972, 0.045], [0.174, 1.042, 0.045], ivory)
        for (const i of [-1, 0, 1]) {
          k.box(i * 0.374, 0.926, 0.239, 0.269, 0.072, 0.153, ivory)
          frames(k, i * 0.374, 0.997, 0.292, index + i + 1)
        }
      })
    return
  }
  k.box(0, 1.097, -0.161, w, 2.194, 0.079, ivory)
  k.box(0, 0.302, 0, w, 0.604, 0.396, ivory)
  k.box(0, 2.059, 0, w, 0.251, 0.371, accent)
  print(k, 0, 1.963, 0.19, w - 0.113, 0.018, warm)
  if (!f.face)
    k.sign(0, 2.08, 0.194, 1.834, 0.185, name, 'transparent', ivory, 0, { font: 'Arial', height: 0.93 })
  const vision = name === 'Vision Express',
    boots = name === 'Boots Opticians'
  const joinery = vision ? '#b47e5e' : boots ? '#ccdce7' : '#e3d7c4'
  const edge = vision ? brass : chrome
  const n = Math.round(w / (vision ? 1.62 : 1.38)),
    bay = w / n
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    print(k, x, 0.328, 0.201, bay - 0.04, 0.498, joinery)
    print(k, x, 0.519, 0.205, bay * 0.37, 0.027, edge)
    k.box(x - bay / 2 + 0.022, 1.268, 0, 0.043, 1.324, 0.327, edge)
    if (f.face && i === Math.floor(n / 2)) {
      opticalInset(k, x, bay - 0.1, f.face === 1, vision ? '#db4b76' : boots ? '#5077bb' : '#68b392')
      continue
    }
    if (!f.face && i === Math.floor(n / 2)) {
      // A chart of angular E optotypes behind the consultation desk.
      print(k, x, 1.282, -0.112, 0.989, 1.224, ink)
      print(k, x, 1.282, -0.104, 0.943, 1.18, ivory)
      for (let row = 1; row <= 5; row++) {
        const size = 0.337 / row
        for (let j = 0; j < row; j++) {
          const u = x + (j - (row - 1) / 2) * size * 1.66
          const y = [0, 1.651, 1.335, 1.111, 0.941, 0.79][row]
          const direction = (j + row - 1) % 4,
            anchor = (direction < 2 ? -1 : 1) * size * 0.37
          const arm = size * 0.19
          if (direction % 2) {
            print(k, u, y + anchor, -0.092, size, arm, ink)
            for (const r of [-1, 0, 1]) print(k, u + size * 0.401 * r, y, -0.09, arm, size * 0.903, ink)
          } else {
            print(k, u + anchor, y, -0.092, arm, size, ink)
            for (const r of [-1, 0, 1]) print(k, u, y + size * 0.401 * r, -0.09, size * 0.903, arm, ink)
          }
        }
      }
      continue
    }
    print(k, x, 1.266, -0.106, bay - 0.077, 1.289, '!#ecf1ee')
    for (let j = 0; j < 4; j++) {
      const y = 0.798 + j * 0.291
      k.box(x, y - 0.022, -0.002, bay - 0.048, 0.044, 0.227, edge)
      for (let col = 0; col < 4; col++) frames(k, x + (col - 1.5) * bay * 0.232, y + 0.035, 0.052, i + j + col)
    }
  }
}

function counter(k: Kit, f: ShopFixture, colour: string, cinema: boolean) {
  const y = f.height - 0.29,
    w = f.width - 0.02,
    d = f.depth - 0.02
  k.box(0, 0.059, 0, w - 0.106, 0.118, d - 0.109, ink)
  k.box(0, y / 2 + 0.024, 0, w - 0.052, y - 0.184, d - 0.055, colour)
  k.box(0, y - 0.034, 0, w, 0.068, d, ivory)
  for (const h of [0.182, y - 0.109]) print(k, 0, h, d / 2 - 0.018, w - 0.055, 0.024, cinema ? brass : chrome)
  shopTill(k, f)
  if (cinema) {
    k.sign(0, 0.546, d / 2 - 0.017, 1.741, 0.249, 'EVERYMAN', 'transparent', ivory, 0, {
      font: 'Arial',
      tracking: 0.156,
      height: 0.89,
    })
    for (const side of sides)
      for (let i = 0; i < 3; i++) {
        const x = side * (0.504 + i * 0.255)
        k.box(x, y + 0.098, 0.043, 0.171, 0.196, 0.167, ivory)
        for (const j of [-1, 0, 1]) print(k, x + j * 0.056, y + 0.098, 0.131, 0.026, 0.196, velvet)
        k.box(x, y + 0.207, 0.043, 0.169, 0.04, 0.157, '#e7b570')
        for (const j of [-1, 0, 1])
          k.box(x + j * 0.048, y + 0.224, 0.048, 0.048, 0.041, 0.121, '#f4d889', 0, 0, j * 0.452)
      }
  }
}

export function shopServices(k: Kit, shop: Shop, f: ShopFixture, index: number) {
  const cinema = shop.kind === 'cinema'
  const kuoni = shop.id === 'hall-kuoni'
  const exchange = shop.id === 'church-eurochange'
  const accent = shop.id === 'church-specsavers' ? '#007947' : shop.id === 'yard-vision' ? '#57172c' : navy
  if (f.kind === 'counter') counter(k, f, cinema ? wood : kuoni ? '#628b86' : accent, cinema)
  else if (cinema) {
    if (f.kind === 'wall') lobby(k, f)
    else banquette(k, f, index)
  } else if (kuoni || exchange) travel(k, f, exchange)
  else optical(k, f, accent, index, shop.name)
}
