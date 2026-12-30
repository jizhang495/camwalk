import type { Kit } from '../kit'
import { bistro, counter, lining } from '../blocks/displayJoinery'
import { displayCase, glazedEntrance } from '../blocks/shopDisplays'
import { brassPendant, pubBar } from '../blocks/stAndrewBar'
import type { StreetElevation } from './groundFloor'
import { upperParade } from './parade'

const dark = '#302524'
const oak = '#b17442'
const ivory = '#f3e6cf'
const sides = [-1, 1]

// Two fronts photographed on 20 April 2022. Keep the secondary door
// at No. 35 distinct from the glazed opening into the dining room.
// https://commons.wikimedia.org/wiki/File:33-34_St_Andrew%27s_Street,_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:35_St_Andrew%27s_Street,_Cambridge.jpg
function restaurantFront(k: Kit, w: number, h: number, door: number, opening: number, pair: boolean) {
  const trim = pair ? '#262a32' : '#203938'
  const y = h + 0.332
  k.box(0, y, 0.135, w, 0.666, 0.294, trim)
  for (const s of sides) {
    k.box(0, y + 0.287 * s, 0.18, w, 0.063, 0.348, trim)
    k.box(s * (w / 2 - 0.119), h / 2 - 0.103, 0.141, 0.24, h + 0.206, 0.319, trim)
  }
  k.at(door, 0, 0, 0, () => glazedEntrance(k, opening, h, trim, pair, true))
  const jamb = (x: number) => k.box(x, h / 2, 0.153, 0.099, h, 0.337, trim)
  const windowBay = (left: number, right: number) => {
    const u = (left + right) / 2
    const span = right - left
    k.at(u, 0, 0, 0, () => displayCase(k, span, h, trim, 'clear', 0))
    k.box(u, -0.096, 0.128, span, 0.208, 0.272, trim)
    jamb(left)
    jamb(right)
    if (!pair) return
    // Broken white triangles in two bands across the glass.
    for (const v of [0.943, 1.731]) {
      for (let i = 0; i < Math.floor((span - 0.2) / 0.134); i++) {
        const x = left + 0.124 + i * 0.134
        const dy = i % 2 ? 0.069 : -0.069
        k.tri([x - dy, v - 0.48 * dy, 0.31], [x + dy, v - 0.48 * dy, 0.31], [x, v + dy, 0.31], '#c5baaa')
      }
    }
  }
  if (pair) {
    k.sign(door, y, 0.294, 1.914, 0.419, 'Nando’s', 'transparent', ivory, 0, { font: 'Georgia,serif' })
    for (const s of sides) k.box(0, y + 0.236 * s, 0.293, w - 0.205, 0.015, 0.017, '#abaeb1')
    windowBay(0.226 - w / 2, door - opening / 2)
    windowBay(door + opening / 2, w / 2 - 0.226)
  } else {
    k.sign(0, y, 0.296, 0.951, 0.317, 'YORI', 'transparent', ivory)
    k.sign(-1.572, y - 0.098, 0.296, 1.354, 0.115, 'KOREAN RESTAURANT', 'transparent', ivory)
    k.sign(1.576, y - 0.098, 0.296, 0.886, 0.115, 'CAMBRIDGE', 'transparent', ivory)
    const sideDoor = w / 2 - 0.853
    windowBay(door + opening / 2, sideDoor - 0.501)
    k.at(sideDoor, 0, 0, 0, () => glazedEntrance(k, 1.002, h, trim, false, true))
    k.box(w / 2 - 0.178, h / 2, 0.168, 0.36, h, 0.318, trim)
    // Brass-edged menu case and paired window cards, without dated offers.
    k.box(w / 2 - 0.18, 1.609, 0.367, 0.335, 0.781, 0.081, 'metal:#b48248')
    k.box(w / 2 - 0.18, 1.609, 0.412, 0.277, 0.703, 0.017, '#e1bc88')
    for (const s of sides) {
      const x = s * 0.344
      k.box(x, 1.688, 0.274, 0.552, 0.707, 0.029, trim)
      k.box(x, 1.881, 0.295, 0.433, 0.092, 0.014, s < 0 ? ivory : '#eeba57')
      for (let j = 0; j < 3; j++) k.box(x, 1.694 - j * 0.103, 0.295, 0.353 - 0.036 * j, 0.025, 0.014, ivory)
    }
  }
}

// Nos. 33–34. Palms, wooden tables, green upholstery and a station for
// sauces. The grill position and arrangement of seating are estimates.
// https://nandos-cambridge-st-andrews-street.res-menu.net/
function palm(k: Kit, x: number, z: number) {
  k.cyl(x, 0.245, z, 0.242, 0.157, 0.49, '#ae593d', 9)
  k.cyl(x, 0.484, z, 0.253, 0.253, 0.073, '#c98252', 9)
  k.cyl(x, 0.901, z, 0.042, 0.068, 0.802, oak, 7)
  for (let i = 0; i < 7; i++) {
    const angle = (i * 2 * Math.PI) / 7
    k.at(x, 1.308, z, angle, () => {
      const rise = i % 2 ? 0.63 : 0.34
      const colour = i % 2 ? 'foliage:#718747' : 'foliage:#4a6b43'
      for (const s of sides) {
        const leaf: [number, number, number] = [0.31, rise - 0.081, s * 0.128]
        if (s < 0) {
          k.tri([0, 0, 0], [0.275, rise, 0], leaf, colour)
          k.tri([0.275, rise, 0], [0.567, rise - 0.277, 0], leaf, colour)
        } else {
          k.tri([0, 0, 0], leaf, [0.275, rise, 0], colour)
          k.tri([0.275, rise, 0], leaf, [0.567, rise - 0.277, 0], colour)
        }
      }
    })
  }
}

function periTable(k: Kit, ceiling: number) {
  bistro(k, '#ce9454', '#386652')
  brassPendant(k, ceiling, '#b75430')
  k.box(-0.124, 0.856, 0.047, 0.136, 0.213, 0.055, '#ac4025', -0.063)
}

export function periLeft(k: Kit, w: number, h: number, door: number, opening: number) {
  // One continuous room. The party wall on the left inclines towards it.
  k.at(w / 2, 0, 0, 0, () => restaurantFront(k, 2 * w, h, door - w / 2, opening, true))
  k.at(w / 2 + 0.147, 0, 0, 0, () => lining(k, 2 * w - 0.704, h, 4.651, '#efd4a7', '#ac8065'))
  k.box(-w / 2 + 0.316, h / 2, -0.06, 0.382, h, 0.131, '#915435')
  palm(k, -2.045, -0.643)
  palm(k, 0.381, -0.723)
  for (const x of [-1.613, 1.642]) k.at(x, 0, -1.892, 0, () => periTable(k, h))
  k.at(0.35, 0, -3.757, 0, () => counter(k, 4.173, '#a3402a', dark))
  k.box(-0.386, 1.315, -4.211, 1.746, 0.701, 0.408, '#3a3938')
  for (const x of [-0.843, 0.048]) {
    k.box(x, 1.293, -3.985, 0.725, 0.504, 0.063, '#272422')
    k.box(x, 1.144, -3.942, 0.634, 0.071, 0.037, 'light:#ff7840')
  }
  k.box(-0.386, 1.931, -4.144, 2.026, 0.265, 0.841, 'metal:#757069')
  k.sign(1.216, 1.972, -4.59, 1.017, 0.454, 'PERi-PERi', '#a3402a', ivory)
}

export function periRight(k: Kit, w: number, h: number) {
  // Peach checked seat back fills the long right display.
  const span = w - 1.382
  k.box(0.272, 0.231, -0.431, span, 0.462, 0.579, oak)
  k.box(0.272, 0.485, -0.431, span, 0.087, 0.593, '#386652')
  k.box(0.272, 0.702, -0.104, span, 0.583, 0.113, '#c88a62')
  for (let i = 0; i < 25; i++)
    k.box(0.272 + (span * (i - 12)) / 25, 0.703, -0.043, 0.048, 0.568, 0.019, i % 2 ? ivory : '#9c573e')
  for (const y of [0.551, 0.705, 0.863]) k.box(0.272, y, -0.029, span, 0.026, 0.015, '#f0d1ad')
  palm(k, 2.377, -3.658)
  for (const x of [-1.938, 0.041, 2.088]) k.at(x, 0, -2.05, 0, () => periTable(k, h))
  k.box(0.035, 0.47, -3.775, 2.745, 0.94, 0.616, '#8c4b2f')
  k.box(0.035, 0.974, -3.775, 2.85, 0.068, 0.734, ivory)
  for (let i = 0; i < 10; i++) {
    const x = -1.091 + i * 0.245
    const sauce = ['#eeb343', '#b54326', '#8c3125', '#507a43'][Math.floor(i * 0.4)]
    k.cyl(x, 1.114, -3.675, 0.049, 0.063, 0.212, sauce, 7)
    k.cyl(x, 1.251, -3.675, 0.028, 0.033, 0.073, dark, 7)
    k.box(x, 1.116, -3.617, 0.067, 0.104, 0.013, ivory)
  }
  k.sign(0.035, 1.838, -4.596, 2.193, 0.601, 'Nando’s', '#a3402a', ivory, 0, { font: 'Georgia,serif' })
  for (const s of sides) {
    k.box(2.127 * s, 1.412, -4.556, 1.033, 1.809, 0.064, '#ae5333')
    for (const dir of sides)
      k.box(
        2.127 * s,
        1.422 + 0.376 * dir,
        -4.49,
        0.551,
        0.551,
        0.068,
        dir < 0 ? '#386652' : '#e8af43',
        0,
        0,
        0.785
      )
  }
}

// No. 35. Caramel banquettes, pale marble tops, slatted timber and
// shared barbecue dishes. Keep the existing left entrance unobstructed.
// https://cambridgefoodies.me.uk/2023/03/09/yori-st-andrews-street/
export function yori(k: Kit, w: number, h: number, door: number, opening: number) {
  restaurantFront(k, w, h, door, opening, false)
  k.at(-0.112, 0, 0, 0, () => lining(k, w - 0.568, h, 4.981, '#e9ddc9', '#a78e72'))
  k.box(w / 2 - 0.269, h / 2, -0.055, 0.313, h, 0.115, '#203938')
  for (let i = 0; i < 16; i++) k.box(-2.174 + i * 0.271, h / 2, -4.906, 0.147, h, 0.063, '#ae7b47')
  k.sign(0, 1.954, -4.848, 1.693, 0.493, 'YORI', dark, ivory)
  for (const s of sides) {
    const front = s === -1 ? -2.248 : -1.418
    const length = front + 4.322
    const z = front - length / 2
    k.box(s * 1.924 - 0.105, 0.251, z, 0.589, 0.502, length, '#bc7044')
    k.box(s * 2.139 - 0.105, 0.721, z, 0.118, 0.703, length, '#a8613e')
    for (const d of s < 0 ? [-3.265] : [-2.027, -3.531]) {
      const x = 1.157 * s - 0.105
      k.box(x, 0.365, d, 0.096, 0.73, 0.514, dark)
      k.box(x, 0.747, d, 0.943, 0.066, 1.019, ivory)
      k.cyl(x, 0.798, d, 0.197, 0.21, 0.038, dark, 10)
      for (let i = -2; i <= 2; i++)
        k.box(x + i * 0.062, 0.823, d, 0.017, 0.012, i % 2 ? 0.301 : 0.221, 'metal:#92867c')
      for (const side of sides) {
        k.cyl(x + side * 0.236, 0.821, d + 0.312, 0.098, 0.055, 0.082, dark, 8)
        k.cyl(x + side * 0.236, 0.859, d + 0.312, 0.084, 0.082, 0.019, side < 0 ? '#b54a2b' : '#79933d', 8)
      }
      k.box(0.466 * s - 0.105, 0.222, d, 0.357, 0.444, 0.394, oak)
      k.box(0.466 * s - 0.105, 0.462, d, 0.402, 0.058, 0.417, '#99543a')
      k.box(x, (2.034 + h) / 2, d, 0.019, h - 2.034, 0.019, dark)
      k.ball(x, 2.033, d, 0.129, 0.129, 0.129, 'light:#ffda9c')
    }
  }
}

// No. 37 occupies the short angled edge, separate from both doors at
// No. 36. The flower boxes, green paint and sizes of fittings are estimates.
// https://www.thecastlebarcambridge.com/en-US/homepage
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/the-castle
export function paintCastle(k: Kit, face: StreetElevation, floors: number) {
  const { w, h, ground } = face
  const step = ground?.threshold(0) ?? 0
  const paint = '#29443e'
  const frame = '#393d40'
  const top = 2.755 - step
  k.box(0, 3.08, 0.134, w, 0.655, 0.29, paint)
  for (const y of [2.78, 3.378]) k.box(0, y, 0.172, w, 0.086, 0.356, frame)
  k.sign(0, 3.08, 0.293, 4.318, 0.462, 'THE CASTLE BAR', 'transparent', ivory, 0, { font: 'Georgia,serif' })
  k.at(0, step, 0, 0, () => {
    glazedEntrance(k, 1.28, top, paint, false, true)
    for (const s of sides) {
      const width = w / 2 - 0.891
      k.at(s * (0.721 + width / 2), 0, 0, 0, () => displayCase(k, width, top, frame, 'clear', 0))
      k.box(s * (w / 2 - 0.086), top / 2 - 0.111, 0.141, 0.177, top + 0.222, 0.314, frame)
      k.box(s * 0.679, top / 2, 0.163, 0.085, top, 0.309, frame)
      k.box(s * (0.721 + width / 2), -0.096, 0.123, width, 0.213, 0.287, frame)
      k.at(s * 2.123, 0, -1.141, 0, () => {
        bistro(k, '#6a4231', '#445553')
        brassPendant(k, top, 'metal:#916f49')
      })
    }
    k.at(0.143, 0, 0, 0, () => lining(k, w - 0.578, top, 5.149, '#eadbc4', '#796053'))
    k.box(0.319 - w / 2, top / 2, -0.063, 0.316, top, 0.129, paint)
    k.at(1.145, 0, -3.65, 0, () => pubBar(k, 3.921, paint))
    k.at(-1.973, 0, -3.037, 0, () => bistro(k, '#704839', '#8e5533'))
    // Dado and wall lamps return along the two splayed reveals.
    for (const s of sides) {
      const x = 0.143 + s * (w / 2 - 0.364)
      k.box(x, 0.554, -2.543, 0.078, 1.108, 5.083, '#5f4234')
      k.box(x, 1.11, -2.543, 0.111, 0.061, 5.083, '#855637')
      for (const z of [-1.517, -3.811]) {
        k.box(x, 1.757, z, 0.096, 0.317, 0.168, 'metal:#a9865b')
        k.cyl(x - 0.091 * s, 1.916, z, 0.092, 0.173, 0.202, 'light:#ffdea3', 8)
      }
    }
    k.box(-1.973, 1.763, -5.064, 1.611, 0.937, 0.089, '#694734')
    k.box(-1.973, 1.763, -5.014, 1.505, 0.841, 0.027, '#2e3632')
    k.sign(-1.973, 2.019, -4.983, 1.172, 0.171, 'REAL ALES', 'transparent', ivory)
    for (let i = 0; i < 3; i++) {
      k.box(-2.12, 1.806 - i * 0.146, -4.99, 0.844 - 0.089 * i, 0.026, 0.024, ivory)
      k.box(-1.452, 1.806 - i * 0.146, -4.99, 0.148, 0.026, 0.024, '#d9b388')
    }
  })
  upperParade(k, w, h, floors, false)
  const rise = (h - 3.45) / (floors - 1)
  const sill = 3.31 + 0.48 * rise - Math.min(1.718, rise * 0.585) / 2
  for (const u of [-w / 3, 0, w / 3]) {
    k.box(u, sill, 0.235, 1.31, 0.188, 0.31, frame)
    for (let i = -2; i <= 2; i++) {
      const x = u + 0.234 * i
      k.ball(x, sill + 0.115, 0.265, 0.155, 0.119, 0.142, '#486139')
      k.ball(x, sill + (i % 2 ? 0.183 : 0.093), 0.381, 0.067, 0.068, 0.066, i % 2 ? '#efc448' : '#b64c32')
      if (i !== 0) k.cyl(x + 0.084, sill + 0.116, 0.384, 0.043, 0.055, 0.069, '#f5dec1', 6, Math.PI / 2)
    }
  }
}
