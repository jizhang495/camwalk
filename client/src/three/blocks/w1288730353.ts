import { cellarStair } from './cellarStair'
import { apothecary, bathShop, jeweller, optical, restaurant } from './roseCrescentRooms'
import { bootRoom, cheaney, loake, shoeWindow } from './roseCrescentShoes'
import { spray } from './planting'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// The 1820s terrace turns from Trinity Street towards Market Hill. Its two
// storeys of paired sashes carry on above the separate ground-floor leases.
// https://historicengland.org.uk/listing/the-list/list-entry/1356165
// https://www.geograph.org.uk/photo/5293036
// https://capturingcambridge.org/centre/trinity-street/rose-crescent/
const cream = '#f3eee2'
const black = '#232126'
const gold = '#e4c082'
const blue = '#233f81'
const pine = '#123d31'
const brass = 'metal:#bd9658'
const sides = [-1, 1]
const roman = { border: false, height: 0.72, weight: 400, tracking: 0.08 }

function storeys(k: Kit, w: number, h: number, count: number, red = false) {
  const brick = red ? 'brick:#b48f79' : 'stock:#decda7'
  k.box(0, (h + 3.4) / 2, 0.022, w, h - 3.4, 0.075, brick)
  k.box(0, h - 0.44, 0.09, w + 0.03, 0.105, 0.22, '#b5a588')
  k.box(0, h - 0.36, 0.115, w + 0.035, 0.071, 0.29, cream)
  k.box(0, h, 0.027, w + 0.05, 0.111, 0.316, '#817665')
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) / count - 0.5) * w
    for (const [base, height] of [
      [4.04, 1.91],
      [h - 2.47, 1.51],
    ]) {
      const y = base + height / 2
      k.box(x, y, 0.076, 1.33, height, 0.049, '#55463d')
      k.box(x, y, 0.115, 1.18, height - 0.06, 0.042, base < 6 ? 'glass:#606467' : 'glass:#74818b')
      for (const s of sides) {
        k.box(x + s * 0.575, y, 0.15, 0.058, height, 0.046, cream)
        if (!red) k.box(x + s * 0.19, y, 0.147, 0.024, height, 0.034, cream)
        for (const r of red ? [3] : [1, 2, 3])
          k.box(x, y + (s * r * height) / 6, 0.151, 1.18, r === 3 ? 0.057 : 0.024, 0.038, cream)
      }
      k.box(x, y, 0.16, 1.2, 0.072, 0.055, cream)
      k.box(x, base - 0.06, 0.126, 1.53, 0.12, 0.242, '#dfd1b4')
      for (let j = -4; j <= 4; j++)
        k.box(
          x + j * 0.156,
          base + height + 0.124,
          0.085,
          0.15,
          0.235,
          0.064,
          j % 2 ? '#bca07c' : '#b49870',
          0,
          0,
          -j * 0.068
        )
    }
  }
}

function flowers(k: Kit, w: number) {
  const n = Math.ceil(w / 0.29)
  k.box(0, 3.605, 0.31, w, 0.246, 0.47, black)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w
    spray(k, x, 3.771 + 0.064 * Math.cos(i * 3.5), 0.49, 0.244, [cream, '#cf2440', '#ed8baf'][i % 3])
    spray(k, x + 0.101, 3.552 + 0.079 * Math.sin(i * 2.87), 0.559, 0.192)
    if (i % 3 === 0) spray(k, x - 0.036, 3.374, 0.598, 0.126)
  }
}

function lamp(k: Kit, x: number) {
  k.rod(x, 3.988, 0.064, x, 3.988, 1.19, 0.03, black)
  k.rod(x, 4.264, 0.064, x, 3.988, 0.918, 0.022, black)
  k.cyl(x, 4.178, 1.069, 0.267, 0.173, 0.38, '!#ffe3a4', 4, 0, Math.PI / 4)
  k.cyl(x, 4.448, 1.069, 0.045, 0.338, 0.178, black, 4, 0, Math.PI / 4)
  for (const s of sides)
    for (const t of sides)
      k.rod(x + s * 0.12, 3.98, 1.069 + t * 0.12, x + s * 0.192, 4.37, 1.069 + t * 0.192, 0.017, black)
  k.ball(x, 4.556, 1.069, 0.05, 0.081, 0.05, black)
}

function canopy(k: Kit, w: number, colour: string, text: string, stripe = false) {
  const n = stripe ? 2 * Math.round(w / 0.46) + 1 : 1
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w
    const fabric = i % 2 ? cream : colour
    k.box(x, 3.013, 0.689, w / n, 0.053, 1.006, fabric, 0.545)
    k.box(x, 2.64, 1.119, w / n, 0.229, 0.043, fabric)
  }
  if (text) k.sign(0, 2.64, 1.147, w - 0.064, 0.226, text, colour, cream, 0, roman)
}

function doorway(k: Kit, x: number, paint: string, width = 1.185) {
  for (const y of [0.902, 1.423]) k.box(x + width * 0.36, y, 0.145, 0.034, 0.034, 0.078, brass)
  for (const s of sides) k.box(x + (s * width) / 2, 1.412, 0.212, 0.096, 2.824, 0.272, paint)
  for (const y of [0.204, 2.293]) k.box(x, y, 0.163, width, 0.153, 0.107, paint)
  k.box(x, 0.066, 0.192, width, 0.132, 0.412, '#aca294')
  k.rod(x + width * 0.36, 0.875, 0.182, x + width * 0.36, 1.45, 0.182, 0.028, brass)
  for (const s of sides) k.rod(x, 2.368, 0.169, x + s * width * 0.45, 2.825, 0.169, 0.018, cream)
}

// Keep the old backing at the vacant and non-retail bays. Elsewhere
// the door and adjoining lights share one pane behind the joinery.
function front(k: Kit, w: number, paint: string, door = 0, opening = 1.185, panel = paint, backed = false) {
  if (backed) {
    k.box(0, 1.416, 0.029, w, 2.832, 0.079, 'cafeWindow:#ab856b')
    k.box(door, 1.415, 0.105, opening, 2.83, 0.044, 'glass:#403734')
  } else k.box(0, 1.467, 0.105, w - 0.351, 2.694, 0.009, 'plateGlass:#9eafb9')
  k.box(0, 3.127, 0.146, w, 0.626, 0.324, panel)
  for (const y of [2.836, 3.44]) k.box(0, y, 0.185, w, 0.078, 0.428, paint)
  for (const s of sides) {
    const span = (w - opening) / 2 - s * door
    const sill = (s * (w - span)) / 2
    k.box(sill, 0.244, 0.144, span, 0.488, 0.29, paint)
    k.box(sill, 0.492, 0.159, span, 0.056, 0.374, paint)
    if (span > 1.5) {
      k.box(sill, 0.241, 0.294, 0.998, 0.306, 0.034, black)
      for (let i = -4; i <= 4; i++) k.box(sill + 0.105 * i, 0.241, 0.319, 0.018, 0.301, 0.025, paint)
    }
    const x = s * (w / 2 - 0.109)
    k.box(x, 1.724, 0.157, 0.219, 3.448, 0.336, paint)
    k.box(x, 1.618, 0.336, 0.137, 2.225, 0.038, paint)
    for (const y of [0.249, 3.127]) k.box(x, y, 0.203, 0.241, 0.485, 0.409, paint)
  }
}

// https://www.nealsyardremedies.com/a/stores/locations/cambridge-store
// https://www.varsity.co.uk/news/30382
// https://www.cheaney.co.uk/cambridge-i119
function trinityEnd(k: Kit, w: number) {
  const a = 6.13
  k.at((a - w) / 2, 0, 0, 0, () => {
    front(k, a, blue)
    doorway(k, 0, blue)
    k.sign(0, 3.134, 0.318, 4.919, 0.431, 'NEAL’S YARD REMEDIES', blue, cream, 0, roman)
    k.at(0, 0.132, 0.081, 0, () => apothecary(k, a))
  })
  // The Gardenia closed in 2025. Retain its green frontage and leaded lights.
  const green = '#245337'
  k.at(a / 2, 0, 0, 0, () => {
    front(k, w - a, green, 1.923, 1.185, green, true)
    doorway(k, 1.923, green)
    k.box(-0.779, 1.222, 0.111, 4.012, 1.384, 0.062, '#635f52')
    for (let i = -4; i <= 4; i++)
      for (const s of sides)
        k.rod(-0.779 + i * 0.428, 1.905, 0.17, -0.779 + i * 0.428 + s * 0.384, 2.815, 0.17, 0.017, green)
    canopy(k, w - a - 0.439, green, '')
  })
}

// https://cellini.co.uk/contact-us
function cellini(k: Kit, w: number) {
  front(k, w, cream)
  doorway(k, 0, blue)
  k.at(0, 0.132, 0.081, 0, () => jeweller(k, w))
  const span = (w - 1.747) / 2
  for (const s of sides)
    k.at(s * (0.655 + span / 2), 0, 0, 0, () => {
      k.box(0, 0.481, -0.247, span, 0.698, 0.507, blue)
      k.box(0, 1.184, -0.465, span, 0.705, 0.062, blue)
      k.box(0, 1.538, -0.229, span, 0.031, 0.498, brass)
      k.box(0, 1.514, -0.105, span - 0.067, 0.017, 0.068, '!#ffe6b6')
      k.box(0, 0.862, -0.222, span, 0.063, 0.508, brass)
      for (let i = -1; i <= 1; i++) {
        const x = i * 0.548
        k.cyl(x, 1.093, -0.237, 0.189, 0.084, 0.398, cream, 8)
        for (const d of sides) k.rod(x + d * 0.132, 1.265, -0.099, x, 1.062, -0.085, 0.012, brass)
        k.ball(x, 1.041, -0.089, 0.033, 0.05, 0.026, '#254581')
      }
      canopy(k, span, blue, 'CELLINI')
    })
  canopy(k, 1.265, blue, 'Est. 1981')
  flowers(k, w)
}

// https://www.jimmyfairly.com/en-gb/pages/stores/cambridge
function optician(k: Kit, w: number) {
  const mint = '#46765b'
  front(k, w, mint, -w / 2 + 0.896)
  doorway(k, -w / 2 + 0.896, mint)
  k.at(0, 0.132, 0.081, 0, () => optical(k, w))
  k.sign(0, 3.151, 0.318, w - 0.844, 0.454, 'JIMMY FAIRLY', mint, cream, 0, {
    ...roman,
    font: 'Arial',
    weight: 700,
  })
  k.at(0, -0.419, 0, 0, () => canopy(k, w - 0.415, mint, '', true))
  flowers(k, w)
}

// https://www.rmwilliams.com/uk/cambridge.html
function williams(k: Kit, w: number) {
  k.at(0, 0.132, 0.081, 0, () => bootRoom(k, w))
  for (const s of sides)
    k.at((s * w) / 4, 0, 0, 0, () => {
      front(k, w / 2, pine)
      doorway(k, 0, pine)
      for (const d of sides) k.at(d * (w / 8 + 0.204), 0, 0, 0, () => shoeWindow(k, w / 4 - 0.9, true))
      k.sign(0, 3.123, 0.319, 3.917, 0.481, 'R.M.Williams', pine, gold, 0, {
        ...roman,
        height: 0.97,
        weight: 700,
      })
      k.sign(0, 1.767, 0.145, 1.033, 0.228, 'BOOT ROOM', pine, gold, 0, roman)
    })
}

// Two elliptical arches, on both sides of the square projecting sign.
function arches(k: Kit, x: number) {
  k.rod(x, 3.667, 0.07, x, 3.667, 1.249, 0.029, black)
  k.box(x, 3.252, 0.869, 0.087, 0.787, 0.787, '#17362d')
  for (const s of sides)
    k.at(x + s * 0.052, 3.252, 0.869, (s * Math.PI) / 2, () => {
      for (const d of sides)
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 12
          const b = ((i + 1) * Math.PI) / 12
          k.rod(
            d * 0.135 + 0.135 * Math.cos(a),
            -0.195 + 0.45 * Math.sin(a),
            0,
            d * 0.135 + 0.135 * Math.cos(b),
            -0.195 + 0.45 * Math.sin(b),
            0,
            0.029,
            '!#ffbf13'
          )
        }
    })
}

// https://cambsedition.co.uk/community/loake-cambridge-opening/
function marketEnd(k: Kit, w: number) {
  const start = -w / 2
  const dark = '#15392e'
  k.at(start + 3.84, 0, 0, 0, () => {
    front(k, 7.68, dark, 0, 2.365)
    doorway(k, -0.59, dark)
    doorway(k, 0.59, dark)
    k.at(0, 0.132, 0.081, 0, () => restaurant(k))
    k.sign(0, 3.124, 0.321, 3.873, 0.512, 'McDonald’s', dark, cream, 0, {
      border: false,
      font: 'Arial',
      height: 0.99,
      weight: 900,
    })
    arches(k, -3.61)
    for (const s of sides) {
      for (const d of sides) k.box(s * 2.476 + d * 0.254, 2.672, -0.168, 0.012, 0.336, 0.013, black)
      k.box(s * 2.476, 1.987, -0.168, 0.824, 1.052, 0.041, '#902c21')
      for (let i = 0; i < 5; i++)
        k.ball(
          s * 2.476,
          1.775 + i * 0.099,
          -0.119,
          0.312,
          i === 4 ? 0.136 : 0.065,
          0.063,
          ['#e8ac52', '#663b22', '#e6be49', '#9da54f', '#db9445'][i]
        )
    }
  })
  // Panelled carriage doors between Nos 9 and 10.
  k.at(start + 9.125, 0, 0, 0, () => {
    k.box(0, 1.718, 0.045, 2.89, 3.436, 0.114, '#302821')
    for (const s of sides)
      for (const y of [0.813, 2.369]) {
        k.box(s * 0.677, y, 0.118, 1.243, 1.462, 0.101, '#6b5543')
        k.box(s * 0.677, y, 0.169, 1.082, 1.307, 0.041, '#4b382e')
      }
  })
  const bay = (w - 10.57) / 2
  k.at(start + 10.57 + bay / 2, 0, 0, 0, () => {
    front(k, bay, '#c1b5a7', 0, 1.185, '#c1b5a7', true)
    doorway(k, 0, cream)
    k.sign(0, 3.112, 0.319, 0.598, 0.384, '10', '#c1b5a7', black, 0, roman)
    for (const s of sides)
      for (const d of sides) {
        const x = s * 2.135 + d * 0.571
        const fabric = d === s ? '#7c6052' : cream
        k.rod(x, 0.478, 0.21, x, 1.897, 0.21, 0.023, brass)
        k.cyl(x, 1.177, 0.214, 0.15, 0.272, 0.587, fabric)
        k.cyl(x, 1.705, 0.214, 0.238, 0.155, 0.477, fabric)
        k.ball(x, 2.097, 0.21, 0.103, 0.145, 0.114, '#c69b76')
      }
  })
  k.at((w - bay) / 2, 0, 0, 0, () => {
    front(k, bay, black, 0, 1.458)
    doorway(k, 0, black, 1.458)
    k.at(0, 0.132, 0.081, 0, () => loake(k, bay))
    k.sign(0, 3.115, 0.318, 2.537, 0.521, 'Loake', black, gold, 0, { ...roman, weight: 700, height: 1.03 })
    for (const s of sides) {
      k.at(s * (bay / 4 + 0.277), 0, 0, 0, () => shoeWindow(k, bay / 2 - 1.21))
      k.sign(s * 2.486, 3.12, 0.318, 2.277, 0.269, s < 0 ? 'SHOEMAKERS' : 'EST. 1880', black, gold, 0, roman)
    }
    lamp(k, bay / 2 - 0.246)
  })
}

export default {
  id: 'w1288730353',
  name: '1–11 Rose Crescent',
  view: [87.38, -243.72, 89.7, -249.21, 3.15],
  wall: 'stock:#decda7',
  roof: 'slate:#827d7a',
  // Cut only behind the glazed bays, within the 219 mm painted end posts.
  // Gardenia, carriage doors and no. 10 retain their walls.
  shopOpenings: [
    { from: [66.66, -254.84], to: [78.96, -254.98], span: [0.014, 0.4844], head: 2.814 },
    { from: [78.96, -254.98], to: [82.72, -254.22], span: [0.045, 0.955], head: 2.814 },
    { from: [82.72, -254.22], to: [87.44, -251.31], span: [0.031, 0.969], head: 2.814 },
    { from: [87.44, -251.31], to: [89.7, -249.21], span: [0.056, 0.944], head: 2.814 },
    { from: [89.7, -249.21], to: [92.61, -243.72], span: [0.041, 0.271], head: 2.814 },
    { from: [89.7, -249.21], to: [92.61, -243.72], span: [0.3396, 0.9723], head: 2.814 },
    { from: [92.61, -243.72], to: [97.35, -231.36], span: [0.013, 0.987], head: 2.814 },
    { from: [97.35, -231.36], to: [104.18, -205.96], span: [0.0065, 0.2855], head: 2.814 },
    { from: [97.35, -231.36], to: [104.18, -205.96], span: [0.7075, 0.9935], head: 2.814 },
  ],
  facade(k, { a, w, h }) {
    switch (a[0]) {
      case 63.76:
        storeys(k, w, h, 1)
        front(k, w, cream, 0, 1.185, cream, true)
        doorway(k, 0, black)
        break
      case 66.66:
        storeys(k, w, h, 4)
        trinityEnd(k, w)
        break
      case 78.96:
        storeys(k, w, h, 2)
        front(k, w, black, -0.989)
        doorway(k, -0.989, black)
        k.at(0, 0.132, 0.081, 0, () => cheaney(k, w))
        k.at(0.758, 0, 0, 0, () => shoeWindow(k, 1.791))
        k.sign(0, 3.128, 0.319, w - 0.586, 0.395, 'JOSEPH CHEANEY & SONS', black, cream, 0, roman)
        break
      case 82.72:
        storeys(k, w, h, 2)
        cellini(k, w)
        break
      case 87.44:
        storeys(k, w, h, 1)
        front(k, w, cream, 0.708, 0.925, black)
        doorway(k, 0.708, cream, 0.925)
        k.at(0, 0.132, 0.081, 0, () => bathShop(k, w))
        k.at(-0.577, 0, 0, 0, () => canopy(k, 1.54, black, 'MOLTON BROWN'))
        k.at(0.708, 0, 0, 0, () => canopy(k, 0.982, black, 'MOLTON BROWN'))
        flowers(k, w)
        break
      case 89.7:
        storeys(k, w, h, 2)
        k.at((1.938 - w) / 2, 0, 0, 0, () => {
          front(k, 1.938, cream, 0, 1.372, black)
          cellarStair(k, 1.475, 2.815, 0, '#5b2730', brass)
          k.box(0, 0.079, 0.046, 1.422, 0.102, 0.132, black)
          k.box(0, 1.331, -2.376, 0.947, 1.234, 0.087, brass)
          k.box(0, 1.331, -2.321, 0.883, 1.168, 0.029, black)
          k.sign(0, 1.721, -2.302, 0.78, 0.22, 'LIVE MUSIC', black, gold, 0, roman)
          k.cyl(0, 1.259, -2.292, 0.298, 0.298, 0.023, '#dd944e', 20, Math.PI / 2)
          k.cyl(0, 1.259, -2.27, 0.15, 0.15, 0.026, '#7f2c26', 14, Math.PI / 2)
          k.sign(0, 0.865, -2.302, 0.697, 0.133, 'La Raza', black, cream, 0, roman)
          for (const s of sides) {
            k.box(s * 0.66, 1.523, -0.814, 0.124, 0.31, 0.183, brass)
            k.box(s * 0.607, 1.523, -0.808, 0.033, 0.257, 0.153, 'light:#ffbf73')
          }
          doorway(k, 0, black, 1.372)
          flowers(k, 1.938)
          lamp(k, -0.791)
          k.sign(0, 3.062, 0.319, 1.382, 0.375, 'La Raza', black, cream, 0, { ...roman, font: 'Arial' })
          k.box(-0.788, 3.593, 1.061, 0.071, 0.519, 0.767, black)
          k.rod(-0.788, 3.834, 1.05, -0.788, 3.994, 1.05, 0.022, black)
          for (const s of sides)
            k.sign(-0.788 + s * 0.043, 3.593, 1.061, 0.746, 0.468, 'La Raza', black, cream, (s * Math.PI) / 2, {
              border: false,
              font: 'Arial',
              tracking: -0.063,
            })
        })
        k.at(0.969, 0, 0, 0, () => optician(k, w - 1.938))
        break
      case 92.61:
        storeys(k, w, h, 4, true)
        williams(k, w)
        break
      case 97.35:
        storeys(k, w, h, 8)
        marketEnd(k, w)
        break
      default:
        return false
    }
    return true
  },
} satisfies BuildingDetail
