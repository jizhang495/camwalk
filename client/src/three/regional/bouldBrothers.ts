import type { Kit } from '../kit'
import { plate, rect } from './magdaleneRiver'
import { pierced } from './quaysideParts'

// Bould Brothers, 16 Round Church Street. The 2026 access survey has
// the door on the left, stair behind, pastry case and coffee bar on the
// right and leather stools along two sides of the front seating area.
// https://desktop.sociability.app/venuedetails/bould-brothers-coffee-round-church-street-cambridge
const charcoal = 'enamel:#322d26',
  brass = 'metal:#b48c54',
  light = 'light:#ffe3a0',
  marble = 'stone:#b1b2b8',
  honey = '#e9bd73',
  trim = 'enamel:#f0e3c4',
  glass = 'plateGlass:#799294'

function pendant(k: Kit, x: number, z: number) {
  k.cyl(x, 2.394, z, 0.008, 0.008, 0.514, charcoal, 5)
  k.cyl(x, 2.152, z, 0.147, 0.196, 0.115, charcoal, 16)
  k.cyl(x, 2.092, z, 0.192, 0.188, 0.022, 'light:#ffac42', 16)
  k.cyl(x, 2.031, z, 0.029, 0.041, 0.113, light, 9)
  k.ball(x, 1.986, z, 0.041, 0.039, 0.041, light)
}

function stool(k: Kit, x: number, z: number) {
  k.cyl(x, 0.703, z, 0.151, 0.149, 0.074, '#a16740', 12)
  for (const i of [-1, 1]) {
    for (const j of [-1, 1])
      k.rod(x + i * 0.09, 0.68, z + j * 0.09, x + i * 0.126, 0, z + j * 0.126, 0.012, charcoal, 5)
    k.box(x, 0.184, z + i * 0.12, 0.246, 0.015, 0.015, brass)
    k.box(x + i * 0.12, 0.184, z, 0.015, 0.015, 0.246, brass)
  }
}

function service(k: Kit) {
  // Stone counter with a glazed tray and the pale body of the espresso machine.
  k.box(14.579, 0.47, -2.563, 2.568, 0.92, 0.717, marble)
  k.box(14.559, 0.95, -2.564, 2.626, 0.083, 0.742, marble)
  k.box(13.841, 1.016, -2.543, 1.044, 0.058, 0.569, 'metal:#b4aa89')
  for (const s of [-1, 1]) {
    k.box(13.841 + s * 0.515, 1.337, -2.543, 0.014, 0.568, 0.569, glass)
    k.box(13.841 + s * 0.515, 1.337, -2.263, 0.012, 0.568, 0.013, brass)
  }
  plate(k, rect(13.326, 1.041, 14.356, 1.62), [], glass, -2.259)
  k.box(13.841, 1.619, -2.543, 1.048, 0.013, 0.57, glass)
  k.box(13.841, 1.317, -2.554, 1.002, 0.021, 0.493, brass)
  for (let i = 0; i < 4; i++) {
    const x = 13.486 + 0.228 * i
    k.cyl(x, 1.095, -2.441, 0.077, 0.095, 0.095, i % 2 ? '#c9914e' : '#8f5b34', 8)
    k.cyl(x, 1.378, -2.459, 0.081, 0.086, 0.106, '#bf793c', 8)
    k.ball(x, 1.429, -2.459, 0.083, 0.038, 0.081, i % 2 ? '#d38e4b' : '#c8833e')
    k.box(x, 1.342, -2.301, 0.118, 0.058, 0.012, '#f3e1bf', -0.18)
  }
  k.box(15.009, 1.19, -2.587, 1.036, 0.395, 0.497, trim)
  k.box(15.009, 1.043, -2.321, 1.056, 0.073, 0.091, 'metal:#a0a3a2')
  for (let i = 0; i < 6; i++) k.cyl(14.614 + 0.151 * i, 1.445, -2.504, 0.049, 0.037, 0.119, '#ede1c1', 8)
  // Warm patterned paper between the menu slats and stair.
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 9; j++) {
      const x = 13.278 + 0.215 * i + (j % 2) * 0.073,
        y = 1.075 + 0.169 * j
      const slant = (i + j) % 3 === 0 ? -0.027 : 0.023
      plate(
        k,
        [
          [x - 0.039, y],
          [x + slant, y + 0.059],
          [x + 0.041, y - 0.003],
          [x - slant, y - 0.06],
        ],
        [],
        (i + j) % 2 ? '#f6d690' : '#f1cf83',
        -4.986
      )
    }
  for (const x of [13.372, 14.338, 15.329]) k.cyl(x, 2.575, -4.617, 0.043, 0.043, 0.016, light, 7)
  // Wall shelves, menu slats and the stair turning out of sight to the left.
  for (const [i, item] of [
    'ESPRESSO',
    'PICCOLO',
    'BLACK COFFEE',
    'FLAT WHITE',
    'THE MAGIC',
    'THE POTION',
  ].entries()) {
    const y = 2.174 - i * 0.136
    k.box(14.613, y - 0.055, -4.961, 1.437, 0.016, 0.062, '#8c5937')
    k.sign(14.624, y, -4.947, 1.318, 0.097, item, 'transparent', '#623f28', 0, {
      height: 0.74,
      pixelsPerMetre: 560,
    })
  }
  for (const y of [0.985, 1.471, 1.907]) {
    k.box(15.892, y, -4.035, 0.336, 0.051, 1.567, trim)
    for (let i = 0; i < 5; i++)
      k.box(15.902, y + 0.161, -4.596 + i * 0.284, 0.146, 0.266, 0.169, i % 2 ? trim : '#71614b')
  }
  k.box(13.171, 1.314, -3.898, 0.093, 2.636, 2.256, honey)
  for (let i = 0; i < 10; i++) {
    const h = 0.195 * (i + 1)
    k.box(12.652, h / 2, -2.754 - 0.221 * i, 0.933, h, 0.223, '#6b513c')
  }
  k.box(12.66, 2.322, -4.967, 0.914, 0.789, 0.071, '#644f3d')
  k.rod(12.229, 0.809, -2.612, 12.229, 2.514, -4.591, 0.025, charcoal, 7)
}

function coffeeRoom(k: Kit) {
  for (let i = 0; i < 21; i++)
    k.box(
      14.086,
      -0.057,
      -0.145 - i * 0.244,
      4.133,
      0.114,
      0.243,
      'oak:' + ['#936a4d', '#8a654d', '#8f664d', '#90694d'][i % 4]
    )
  k.box(14.086, 2.633, -2.587, 4.122, 0.103, 5.128, '#f7e5c3')
  k.box(14.086, 1.312, -5.06, 4.142, 2.696, 0.139, honey)
  for (const x of [12.094, 16.085]) {
    k.box(x, 1.294, -2.591, 0.133, 2.711, 5.054, honey)
    k.box(x, 0.597, -2.58, 0.16, 1.159, 5.066, '#e1d5ba')
    k.box(x, 1.181, -2.58, 0.19, 0.04, 4.981, trim)
  }
  // Narrow side ledge and water dispenser.
  k.box(12.33, 0.823, -1.553, 0.325, 0.072, 1.84, marble)
  k.cyl(12.33, 0.974, -1.86, 0.122, 0.122, 0.236, trim, 10)
  k.cyl(12.33, 1.252, -1.86, 0.11, 0.11, 0.334, glass, 12)
  k.cyl(12.33, 1.426, -1.86, 0.121, 0.121, 0.019, brass, 12)
  for (const dx of [-0.05, 0.052]) {
    k.ball(12.33 + dx, 1.271 + dx, -1.86, 0.044, 0.093, 0.059, '#628435')
    for (let i = 0; i < 3; i++) k.cyl(12.33 + dx, 0.921, -1.385 + 0.107 * i, 0.049, 0.042, 0.127, glass, 7)
  }
  k.cyl(12.33, 1.107, -1.731, 0.018, 0.019, 0.089, brass, 7, Math.PI / 2)
  service(k)
  k.box(14.741, 0.938, -0.271, 2.552, 0.077, 0.366, marble)
  k.box(15.837, 0.938, -1.334, 0.348, 0.077, 1.809, marble)
  for (let i = 0; i < 6; i++) stool(k, 13.691 + i * 0.387, -0.64)
  for (const x of [15.132, 15.598]) stool(k, x, -1.988)
  for (const x of [13.803, 14.733, 15.66]) {
    pendant(k, x, -0.42)
    pendant(k, x, -2.386)
  }
}

const blue = 'enamel:#566163',
  iron = 'enamel:#1e2227'

// Blue door, brass fittings and striped canopy from the January 2026 survey.
// https://desktop.sociability.app/venuedetails/bould-brothers-coffee-round-church-street-cambridge
function door(k: Kit) {
  const x = 12.86
  k.box(x, 0.358, -0.027, 0.831, 0.709, 0.092, blue)
  k.box(x, 0.009, 0.07, 0.88, 0.034, 0.39, 'brick:#865f4a')
  for (const side of [-1, 1]) {
    k.box(x + side * 0.051, 1.605, -0.057, 0.033, 0.111, 0.005, brass)
    k.box(x + side * 0.039, 1.624, -0.055, 0.021, 0.031, 0.006, brass)
  }
  k.ball(x + 0.349, 1.767, 0.042, 0.017, 0.017, 0.023, 'metal:#d9cbaf')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.346, 1.347, -0.028, 0.121, 1.368, 0.101, blue)
    k.box(x + s * 0.168, 0.298, 0.023, 0.264, 0.401, 0.027, 'enamel:#3b464a')
    k.box(x + s * 0.168, 0.298, 0.047, 0.234, 0.368, 0.029, blue)
  }
  k.box(x, 1.99, -0.027, 0.821, 0.149, 0.107, blue)
  k.box(x, 0.609, 0.027, 0.282, 0.079, 0.016, brass)
  k.box(x, 0.608, 0.039, 0.229, 0.039, 0.011, '#694827')
  k.box(x + 0.346, 1.087, 0.046, 0.064, 0.36, 0.023, brass)
  k.cyl(x + 0.337, 1.088, 0.096, 0.011, 0.012, 0.314, brass, 9)
  for (const y of [0.957, 1.221]) {
    k.box(x + 0.343, y, 0.069, 0.027, 0.031, 0.072, brass)
    for (const dy of [-0.018, 0.018]) k.cyl(x + 0.337, y + dy, 0.096, 0.019, 0.019, 0.009, brass, 9)
    k.cyl(x + 0.337, y, 0.096, 0.015, 0.019, 0.026, brass, 9)
  }
}

function board(k: Kit) {
  k.box(16.018, 3.483, 0.046, 0.11, 0.604, 0.084, iron)
  for (const y of [3.218, 3.801]) k.box(16.018, y, 0.516, 0.057, 0.046, 0.937, iron)
  k.at(16.018, 3.5, 0.598, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.837, 0.818, 0.067, iron)
    for (const t of [0, Math.PI])
      k.at(0, 0, 0, t, () => {
        k.sign(0, 0.106, 0.039, 0.379, 0.348, 'BB', 'transparent', '#f7f3ee', 0, {
          weight: 700,
          font: 'Georgia, serif',
          height: 0.84,
          pixelsPerMetre: 550,
        })
        k.sign(0, -0.144, 0.039, 0.702, 0.097, 'BOULD BROTHERS', 'transparent', '#f7f3ee', 0, {
          height: 0.795,
          weight: 700,
          pixelsPerMetre: 650,
        })
        k.sign(0, -0.239, 0.039, 0.362, 0.066, 'C O F F E E', 'transparent', '#f7f3ee', 0, {
          height: 0.67,
          weight: 700,
          pixelsPerMetre: 650,
        })
      })
  })
}

function awning(k: Kit, x: number, y: number) {
  const n = 31,
    w = 3.679 / n,
    rise = 0.329,
    depth = 1.209
  for (let i = 0; i < n; i++) {
    const l = x + (i - n / 2) * w,
      r = l + w,
      tint = i % 2 ? '#e6e2d3' : '#696767'
    k.box(
      (l + r) / 2,
      y - rise / 2,
      (depth + 0.136) / 2,
      w,
      0.022,
      Math.hypot(rise, depth - 0.136),
      tint,
      Math.atan2(rise, depth - 0.136)
    )
  }
  k.box(x, y - rise, depth, 3.72, 0.046, 0.041, 'metal:#ece5d2')
  for (const s of [-1, 1])
    k.rod(x + s * 1.773, y - 0.713, 0.122, x + s * 1.773, y - rise, depth, 0.014, iron, 6)
}

export function coffeeFront(k: Kit, w: number, base: number, foot: number, top: number, tint: string) {
  const left = 12.35,
    right = 16,
    m = (left + right) / 2
  pierced(
    k,
    rect(12, base, w, top),
    [{ x: m, sill: foot + 0.015, w: right - left, h: 2.194 - foot }],
    tint,
    0.118
  )
  plate(k, rect(left, foot + 0.013, right, 2.219), [], glass, -0.072)
  k.box(m, 2.35, 0.08, right - left + 0.1, 0.36, 0.18, blue)
  k.box(m, 2.561, 0.16, right - left + 0.304, 0.08, 0.36, blue)
  k.box(m, 2.14, 0.16, right - left - 0.1, 0.103, 0.2, '#e6e2d6')
  for (const x of [left + 0.087, left + 1.019, right - 0.084])
    k.box(x, (base + 2.246) / 2, 0.056, 0.16, 2.246 - base, 0.216, blue)
  k.box(14.693, foot + 0.322, 0.041, 2.593, 0.643, 0.156, 'stone:#b7afa2')
  k.box(14.693, foot + 0.662, 0.072, 2.649, 0.086, 0.185, blue)
  for (const x of [14.209, 15.064])
    k.box(x, (foot + 0.673 + 2.242) / 2, -0.007, 0.052, 2.242 - (foot + 0.673), 0.125, blue)
  for (const x of [12.858, 15.494]) k.box(x, foot + 2.055, 0.028, 0.868, 0.061, 0.12, blue)
  k.at(0, foot, 0, 0, () => {
    door(k)
    coffeeRoom(k)
  })
  awning(k, m, 2.351)
  board(k)
}
