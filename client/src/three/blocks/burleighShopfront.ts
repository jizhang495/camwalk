import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from '../kit'
import type { Plot } from '../regional/fitzroyParts'
import { pier, reveal, type Hole } from '../regional/fitzroySouthParts'
import { fronts, iron, letters } from '../regional/burleighParts'
import { oxfamRoom, satchel } from './burleighCharity'

// 17–20 Burleigh Street. Fittings and signs estimated from Mr Ignavy's photograph of
// 29 October 2021, https://www.geograph.org.uk/photo/7036343 (CC BY-SA 2.0).
// Both shop names have later support. The individual letters and fixtures may have changed.
const aluminium = 'metal:#b6b7b4',
  ivory = 'enamel:#e5e2dc',
  charcoal = 'enamel:#282b2e',
  shopPane = 'plateGlass:#abc1c3'

/** A pale double mullion with a narrow seal. Keep the long unbroken sill and deep head. */
export function ribbon(k: Kit, h: Hole) {
  reveal(k, h, 0.16, 'matte:#b1b0ba', aluminium)
  const pitch = (h.r - h.l - 0.08) / 11,
    y = (h.t + h.b) / 2,
    high = h.t - h.b - 0.06
  for (let i = 0; i <= 11; i++) {
    const x = h.l + 0.04 + i * pitch
    k.box(x, y, -0.105, 0.07, high, 0.105, aluminium)
    if (i > 0 && i < 11) k.box(x, y, -0.05, 0.018, high, 0.013, '#5f6162')
    if (i < 11)
      k.box(
        x + pitch / 2,
        y,
        -0.135,
        pitch - 0.065,
        high,
        0.02,
        i < 2 ? 'glass:#707f82' : i % 3 === 1 ? 'glass:#a4b1b1' : 'glass:#93a4a6'
      )
  }
  for (const s of [-1, 1])
    k.box((h.l + h.r) / 2, y + s * (high / 2 - 0.022), -0.102, h.r - h.l - 0.04, 0.045, 0.09, ivory)
  const vent = h.l + 3.77 * pitch
  k.box(vent, y + 0.08, -0.098, 0.37, 0.42, 0.06, iron)
  for (let j = 0; j < 6; j++) k.box(vent, y - 0.066 + j * 0.058, -0.064, 0.319, 0.025, 0.024, 'metal:#8a8982')
}

// One deferred print for the five small lines at the right end of the fascia.
function message(k: Kit) {
  const { map, onBeforeRender } = paintedSheet(512, 224, (c) => {
    c.textAlign = 'right'
    c.textBaseline = 'middle'
    c.font = '900 44px Arial,Helvetica,sans-serif'
    const lines = [
      ['GROWS VEGETABLES', '#ac2032'],
      ['FILLS CLASSROOMS', '#1379ac'],
      ['BUILDS WELLS', '#483260'],
      ['EMPOWERS WOMEN', '#ad4c1c'],
      ['FIGHTS POVERTY', '#23634a'],
    ]
    lines.forEach(([words, ink], i) => {
      c.fillStyle = ink
      c.fillText(words, 508, 25 + 44 * i, 504)
    })
  })
  const material = new MeshStandardMaterial({ map, alphaTest: 0.35, roughness: 0.55 })
  material.onBeforeRender = onBeforeRender
  const sheet = new Mesh(new PlaneGeometry(1.81, 0.79), material)
  sheet.position.set(14.35, 3.3, 0.128)
  k.mountSign(sheet)
}

// The raised roundel on the wall also appears in reverse colours on the blade.
function roundel(k: Kit, x: number, y: number, z: number, r: number, field: string, mark: string) {
  k.cyl(x, y, z, r, r, 0.034, field, 24, Math.PI / 2)
  k.cyl(x, y + 0.19 * r, z + 0.02, 0.35 * r, 0.35 * r, 0.01, mark, 16, Math.PI / 2)
  k.cyl(x, y + 0.19 * r, z + 0.027, 0.19 * r, 0.19 * r, 0.009, field, 16, Math.PI / 2)
  for (const s of [-1, 1])
    k.rod(x, y - 0.15 * r, z + 0.02, x + s * 0.32 * r, y - 0.49 * r, z + 0.02, 0.075 * r, mark)
}

function fascia(k: Kit, end: number) {
  const label = (x: number, y: number, w: number, h: number, word: string, ink: string) =>
    k.sign(x, y, 0.149, w, h, word, 'transparent', ink, 0, {
      font: 'Arial,Helvetica,sans-serif',
      height: 0.91,
      weight: 800,
      tracking: 0.022,
      raised: true,
      border: false,
      pixelsPerMetre: 300,
    })
  label(4.04, 3.355, 2.93, 0.41, 'SIGNORELLI’S', '#efefed')
  label(5.78, 3.288, 0.5, 0.226, 'DELI', '#efefed')
  for (const x of [1.38, 2.94, 4.5, 6.06, 7.62]) {
    k.box(x, 3.932, 0.237, 0.038, 0.032, 0.4, iron)
    k.box(x, 3.906, 0.437, 0.15, 0.059, 0.08, iron, -0.5)
  }
  // The front rail stays above 2.43 m even in the flat building preview.
  k.box(3.2, 2.605, 0.688, 5.6, 0.046, 1.208, 'matte:#dad8d2', 0.23)
  k.box(3.2, 2.474, 1.267, 5.62, 0.074, 0.055, aluminium)
  for (const x of [0.52, 5.88]) k.rod(x, 2.736, 0.065, x, 2.465, 1.27, 0.02, iron)
  k.box(8.46, 4.293, 0.069, 0.183, 0.287, 0.138, 'enamel:#913a30')
  k.box(8.46, 4.3, 0.146, 0.14, 0.225, 0.029, ivory)
  const green = '#75b41d'
  k.box((8 + end) / 2, 3.32, 0.03, end - 8, 1.2, 0.18, 'enamel:#e0e0dc')
  k.box((8 + end) / 2, 2.706, 0.058, end - 8, 0.029, 0.15, iron)
  for (const x of [10.13, 12.58]) k.box(x, 3.32, 0.121, 0.009, 1.19, 0.004, '#bdbbb4')
  const blade = 'enamel:#618f24'
  k.box(8.235, 3.38, 0.165, 0.068, 0.63, 0.088, blade)
  k.box(8.235, 3.67, 0.561, 0.042, 0.04, 0.837, blade)
  k.box(8.235, 3.38, 0.592, 0.068, 0.556, 0.736, blade)
  for (const s of [-1, 1])
    k.at(8.235 + s * 0.034, 3.38, 0.592, (s * Math.PI) / 2, () => {
      roundel(k, 0, 0.085, 0.016, 0.108, ivory, blade)
      letters(k, 0, -0.124, 0.007, 0.56, 0.164, 'OXFAM', '#f2f2ef')
    })
  roundel(k, 9.115, 3.319, 0.136, 0.387, green, ivory)
  label(10.783, 3.329, 2.095, 0.604, 'OXFAM', green)
  message(k)
}

// The October 2021 view shows a mix of books, bags and small homewares.
// Keep the top of the cabinet open towards the sales floor.
function homeware(k: Kit, spines: string[]) {
  for (const s of [-1, 1]) k.box(14.59 + s * 0.727, 0.971, -0.473, 0.032, 1.766, 0.32, ivory)
  for (const y of [0.162, 0.579, 1.002, 1.416, 1.833]) k.box(14.59, y, -0.473, 1.465, 0.036, 0.34, ivory)
  for (let i = 0; i < 8; i++) {
    const h = 0.166 + 0.052 * (i % 4)
    k.box(13.977 + i * 0.083, 0.597 + h / 2, -0.473, 0.078, h, 0.222, spines[i % 6])
  }
  // Low stacks with a paper edge and coloured covers.
  for (let i = 0; i < 5; i++) {
    const y = 1.463 + i * 0.056
    k.box(14.372, y, -0.473, 0.34, 0.056, 0.246, spines[(i + 3) % 6], 0, i * 0.034)
    k.box(14.372, y, -0.351, 0.326, 0.038, 0.021, '#e2d8bd', 0, i * 0.034)
  }
  satchel(k, 14.893, 1.434, -0.486, '#563346')
  satchel(k, 14.117, 0.18, -0.465, '#c15332')
  for (const x of [14.461, 14.837, 15.098]) {
    const r = x < 14.5 ? 0.124 : 0.098
    k.cyl(x, 0.244, -0.461, r, r * 0.615, 0.128, '#617d72', 9)
    k.cyl(x, 0.313, -0.461, r + 0.005, r + 0.005, 0.018, '#eed098', 9)
  }
  for (const x of [13.99, 14.239, 15.097]) {
    k.cyl(x, 1.121, -0.47, 0.051, 0.093, 0.202, '#ad723b', 10)
    k.cyl(x, 1.266, -0.47, 0.051, 0.051, 0.091, '#dbaf63', 10)
  }
  k.cyl(14.893, 0.679, -0.451, 0.15, 0.095, 0.164, '#545051', 9)
  for (const x of [14.674, 15.091]) {
    const y = 1.368
    k.box(x, y, -0.301, 0.224, 0.146, 0.006, '#f5f0dc')
    k.box(x, y + 0.029, -0.294, 0.126, 0.023, 0.008, '#47732e')
  }
}

function charityWindow(k: Kit, end: number) {
  // The shallow window on the left retains its own illuminated backing.
  // The two larger displays look into a continuous sales room behind the doors.
  k.at(0, 0.092, 0, 0, () => oxfamRoom(k, end))
  k.box((end + 8.13) / 2, 2.649, -0.073, end - 8.13, 0.11, 0.146, ivory)
  k.box(8.805, 0.006, -0.409, 1.334, 0.06, 0.73, ivory)
  k.box(8.154, 1.305, -0.402, 0.038, 2.61, 0.726, ivory)
  // At the left end there is a small illuminated case below an opaque head.
  k.box(8.805, 2.315, -0.075, 1.334, 0.58, 0.046, ivory)
  for (const x of [8.347, 9.247]) k.box(x, 0.473, -0.519, 0.036, 0.909, 0.042, 'matte:#856442')
  k.box(8.805, 1.29, -0.76, 1.334, 2.592, 0.075, 'matte:#b99c6c')
  k.box(8.805, 1.48, -0.69, 0.777, 0.513, 0.07, 'matte:#765436')
  k.box(8.805, 1.48, -0.649, 0.707, 0.451, 0.02, '#c4c8ac')
  k.box(8.805, 1.39, -0.633, 0.697, 0.156, 0.02, '#788a7c')
  k.box(8.754, 1.458, -0.619, 0.229, 0.023, 0.012, '#765339')
  k.tri([8.684, 1.473, -0.623], [8.784, 1.473, -0.623], [8.77, 1.635, -0.623], '#faf1cc')
  k.tri([8.795, 1.466, -0.623], [8.878, 1.466, -0.623], [8.79, 1.584, -0.623], '#d39763')
  for (let j = 0; j < 3; j++) k.box(8.81, 0.24 + 0.285 * j, -0.41, 0.927, 0.044, 0.365, 'matte:#dbba82')
  satchel(k, 8.647, 0.832, -0.423, '#8a3b27')
  satchel(k, 9.039, 0.832, -0.443, '#343641')
  k.box(9.571, 1.305, -0.365, 0.209, 2.61, 0.73, ivory)
  k.box(8.791, 2.014, -0.433, 1.274, 0.04, 0.667, ivory)
  k.box(8.791, 1.988, -0.315, 0.472, 0.016, 0.1, 'light:#fff1cd')
  // Hanging coats above the low plywood stand opposite the books.
  k.box(10.619, 0.258, -0.456, 1.825, 0.512, 0.69, 'matte:#c6a070')
  satchel(k, 10.441, 0.514, -0.265, '#ba7644')
  k.box(10.643, 2.15, -0.6, 1.73, 0.03, 0.03, aluminium)
  for (const s of [-1, 1]) k.box(10.643 + s * 0.83, 2.38, -0.6, 0.02, 0.455, 0.02, iron)
  for (let i = 0; i < 4; i++) {
    const x = 10.024 + i * 0.418,
      y = i % 2 ? 0.78 : 0.965,
      cloth = ['#2f3337', '#922b35', '#263944', '#6f6c56'][i]
    k.rod(x, 2.155, -0.6, x, 1.915, -0.6, 0.012, aluminium)
    k.box(x, (y + 1.92) / 2, -0.6, 0.318, 1.92 - y, 0.169, cloth, 0, 0.08 * i)
    for (const s of [-1, 1]) k.box(x + s * 0.161, 1.64, -0.581, 0.083, 0.557, 0.159, cloth, 0, 0, s * 0.083)
  }
  const spines = ['#995950', '#59695e', '#697599', '#e4cf8b', '#ddd3c0', '#634651']
  homeware(k, spines)
  // Lower stock behind the window display.
  for (const y of [0.61, 1.11]) {
    k.box(14.528, y, -1.216, 1.666, 0.048, 0.326, 'matte:#815936')
    for (let i = 0; i < 7; i++) {
      const h = 0.226 + 0.048 * ((i + Math.round(y * 2)) % 4)
      k.box(13.818 + i * 0.235, y + 0.025 + h / 2, -1.236, 0.225, h, 0.205, spines[(i + Math.floor(y * 2)) % 6])
    }
  }
  for (const x of [13.675, 15.38]) k.box(x, 0.786, -1.216, 0.04, 1.39, 0.334, ivory)
  // An upright rack is visible farther inside the doors. Keep both pulls clear.
  for (const x of [11.64, 12.035]) k.box(x, 0.792, -1.17, 0.027, 1.582, 0.2, charcoal)
  for (let j = 0; j < 6; j++) k.box(11.837, 0.248 + 0.214 * j, -1.132, 0.389, 0.151, 0.147, spines[j])
  for (const [l, r, t] of [
    [8.13, 9.47, 2.026],
    [9.68, 11.65, 2.596],
    [11.65, 13.55, 2.596],
    [13.55, end, 2.596],
  ]) {
    k.box((l + r) / 2, (t + 0.035) / 2, -0.059, r - l - 0.024, t - 0.035, 0.008, shopPane)
    k.box((l + r) / 2, 0.046, -0.044, r - l, 0.092, 0.1, ivory)
    k.box((l + r) / 2, t - 0.016, -0.044, r - l, 0.044, 0.094, aluminium)
  }
  for (const x of [8.15, 9.7, 11.65, 13.55, end - 0.02]) k.box(x, 1.303, -0.049, 0.053, 2.606, 0.113, ivory)
  k.box(12.6, 0.103, -0.607, 1.797, 0.026, 1.09, '#363431')
  // Cluster of notices on the right leaf, above the handle rail.
  for (const [x, y, w, h, colour] of [
    [12.881, 1.604, 0.241, 0.316, '#558e2c'],
    [13.222, 1.694, 0.369, 0.426, '#3d87ac'],
    [13.092, 1.272, 0.262, 0.326, '#f4f0da'],
    [13.078, 0.592, 0.403, 0.363, '#308991'],
  ] as const) {
    k.box(x, y, -0.049, w, h, 0.007, colour)
    for (const s of [-1, 1])
      k.box(
        x,
        y + s * h * 0.272,
        -0.042,
        w * (s === 1 ? 0.832 : 0.584),
        h * 0.098,
        0.006,
        colour === '#f4f0da' ? '#55713c' : ivory
      )
  }
  k.box(12.6, 2.041, -0.029, 1.88, 0.084, 0.082, ivory)
  k.box(12.6, 1.013, -0.03, 0.088, 2.026, 0.088, ivory)
  for (const s of [-1, 1]) {
    k.box(12.6 + s * 0.474, 0.982, -0.03, 0.856, 0.125, 0.082, ivory)
    k.box(12.6 + s * 0.081, 1.043, 0.078, 0.028, 0.343, 0.039, aluminium)
    for (const y of [0.881, 1.207]) k.box(12.6 + s * 0.081, y, 0.036, 0.028, 0.024, 0.117, aluminium)
  }
}

export function burleighShopfront(k: Kit, p: Plot, panel: string, head: number) {
  const end = p.w - 0.35
  // The dark board continues over the recessed lobby at its right end.
  const board = { low: 2.77, high: 3.92, tint: '#303338' }
  pier(k, 0, 0.35, p.base, head, 0, -0.73, panel)
  fronts(
    k,
    p,
    [
      { l: 0.35, r: 6.14, goods: 'shelves', trim: charcoal, door: [4.1, 1.7], board, over: [0.35, 7.98] },
      {
        l: 6.3,
        r: 7.84,
        goods: 'shelves',
        trim: charcoal,
        door: [7.07, 1.54],
        board,
        over: [0, 0],
        deep: 0.63,
      },
    ],
    head,
    charcoal,
    0.35,
    8.13
  )
  pier(k, end, p.w, p.base, head, 0, -1.43, panel)
  const foot = p.grade(12.6)
  k.at(0, foot, 0, 0, () => charityWindow(k, end))
  k.box(
    (8.13 + end) / 2,
    (p.base + foot) / 2 - 0.02,
    -0.507,
    end - 8.13,
    Math.max(0.04, foot - p.base + 0.04),
    1.012,
    ivory
  )
  const lip = foot + 2.696
  k.box((8.13 + end) / 2, (lip + head) / 2, -0.091, end - 8.13, head - lip, 0.227, ivory)
  fascia(k, end)
}
