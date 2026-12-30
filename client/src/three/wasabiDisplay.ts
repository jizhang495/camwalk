import { panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'

const brass = 'metal:#575449',
  milk = '!#dad5b2',
  lettuce = '!#659d32'

// The three small kana (わさび) above the lettering. Use pen strokes in
// local sign coordinates so this still reads on devices without Japanese fonts.
const kana = [
  [0.28, 0.94, 0.22, 0.08],
  [
    0.04, 0.61, 0.35, 0.68, 0.04, 0.23, 0.37, 0.56, 0.57, 0.7, 0.77, 0.71, 0.9, 0.57, 0.9, 0.35, 0.75, 0.19,
    0.51, 0.13,
  ],
  [1.28, 0.66, 1.73, 0.69, 2.1, 0.81],
  [1.63, 0.97, 1.94, 0.39, 1.63, 0.47, 1.39, 0.43, 1.31, 0.29, 1.4, 0.16, 1.59, 0.09, 1.87, 0.1],
  [
    2.42, 0.75, 2.73, 0.82, 2.54, 0.57, 2.52, 0.31, 2.63, 0.15, 2.82, 0.11, 3.01, 0.22, 3.06, 0.45, 3, 0.8,
    3.13, 0.56, 3.28, 0.45,
  ],
  [3.1, 0.92, 3.19, 0.79],
  [3.23, 0.99, 3.32, 0.86],
]

function lettering(k: Kit, x: number, y: number, z: number, width: number, door: boolean) {
  const h = (door ? 0.392 : 0.348) * width
  const colour = door ? '#bbd6c9' : '#ffedb8'
  const style = {
    font: '"Times New Roman",serif',
    weight: 600,
    border: false,
    raised: true,
    pixelsPerMetre: 420,
  }
  k.sign(x, y, z, width, h, 'wasabi', 'transparent', colour, 0, { ...style, height: 1.31 })
  k.sign(x, y - h * 0.705, z, width, h * 0.476, 'sushi & bento', 'transparent', '#f6d790', 0, {
    ...style,
    height: 1.07,
    tracking: 0.045,
  })
  const a = x - 0.46 * width,
    b = y + h * 0.502,
    s = h * 0.445
  for (const line of kana)
    for (let j = 2; j < line.length; j += 2)
      stroke(
        k,
        a + s * line[j - 2],
        b + s * line[j - 1],
        a + s * line[j],
        b + s * line[j + 1],
        z,
        s * 0.104,
        colour
      )
}

// The illuminated ring is open in the middle. The ceiling lights show
// through the space around the three rice rolls when one walks past.
function roundel(k: Kit, x: number, y: number) {
  const jade = '#253637'
  const ring = (i: number, r: number, z: number): Point => {
    const a = (i * Math.PI) / 16
    return [x + Math.cos(a) * r, y + Math.sin(a) * r, z]
  }
  for (let i = 0; i < 32; i++) {
    const a = i + 1
    sheet(k, ring(i, 0.738, 0.261), ring(i, 0.918, 0.261), ring(a, 0.918, 0.261), ring(a, 0.738, 0.261), jade)
    sheet(
      k,
      ring(i, 0.754, 0.274),
      ring(i, 0.851, 0.274),
      ring(a, 0.851, 0.274),
      ring(a, 0.754, 0.274),
      '!#93bcb7'
    )
    sheet(k, ring(i, 0.918, 0.26), ring(i, 0.918, 0.199), ring(a, 0.918, 0.199), ring(a, 0.918, 0.26), jade)
  }
  k.cyl(x, y + 0.242, 0.23, 0.31, 0.31, 0.025, '#15292a', 16, Math.PI / 2)
  for (const [dx, dy] of [
    [-0.271, 0.317],
    [0.094, 0.474],
    [0.043, -0.009],
  ]) {
    k.cyl(x + dx, y + dy, 0.259, 0.212, 0.212, 0.024, '#15292a', 12, Math.PI / 2)
    k.cyl(x + dx, y + dy, 0.278, 0.158, 0.158, 0.013, '!#c2d4c7', 12, Math.PI / 2)
    k.cyl(x + dx, y + dy, 0.292, 0.073, 0.073, 0.013, '#774238', 12, Math.PI / 2)
  }
  k.sign(x, y - 0.346, 0.285, 0.821, 0.26, 'wasabi', 'transparent', '#cfe1ce', 0, {
    font: '"Times New Roman",serif',
    height: 1.26,
    raised: true,
    pixelsPerMetre: 420,
  })
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.139, y - 0.532, 0.279, 0.081, 0.054, '#c4a25a')
}

function grille(k: Kit, x: number, y: number, z: number) {
  for (let j = -3; j <= 3; j++)
    for (let i = -6; i <= 6; i++)
      panel(k, x + i * 0.094, y + j * 0.096, z, 0.056, 0.055, lettuce, 0.866 - Math.abs(i) * 0.094)
}

// The pair of clear leaves shares a glass plane with its two fixed
// side strips and fanlight. Through bolts join the inside and outside pulls.
export function wasabiEntry(k: Kit, w: number, z: number) {
  const steel = 'metal:#cdcac0'
  k.box(w / 2, 2.608, z, w, 0.032, 0.041, steel)
  k.box(w / 2, 1.39, z, 0.015, 2.425, 0.022, 'metal:#738480')
  for (const side of [-1, 1]) {
    const edge = w / 2 + side * 0.91
    const pull = w / 2 + side * 0.125
    k.box(edge, 1.39, z, 0.016, 2.425, 0.03, brass)
    for (const y of [0.247, 2.543]) k.box(edge - side * 0.079, y, z, 0.223, 0.108, 0.075, steel)
    for (const d of [-1, 1]) k.cyl(pull, 1.366, z + d * 0.07, 0.018, 0.018, 0.735, steel, 8)
    for (const y of [1.063, 1.669]) k.box(pull, y, z, 0.031, 0.032, 0.148, steel)
  }
  lettering(k, w / 2, 3.131, z - 0.018, 1.307, true)
  k.box(w / 2, 0.189, -0.68, 1.79, 0.009, 1.353, '#333928')
}

const ivory = '#ddd8b6'
const ledge = '#afb087'
const charcoal = '#303532'
const steel = 'metal:#717967'

// Window ledges return to the floor at the ends. The pendant cluster
// and roundel on Sidney follow Venables' 2015 view. The ledge and its
// fittings turn the corner along Petty Cury by estimate.
export function wasabiBar(k: Kit, w: number, sidney: boolean) {
  const left = sidney ? 1.68 : 1.89
  const right = w - (sidney ? 1.54 : 1.37)
  const centre = (left + right) / 2
  const length = right - left
  k.box(centre, 1.018, -0.173, length, 0.072, 0.537, ledge)
  k.box(centre, 0.968, -0.17, length, 0.032, 0.494, '#585935')
  k.rod(left, 0.267, -0.36, right, 0.267, -0.36, 0.026, steel, 8)
  for (const end of [left, right]) k.box(end, 0.514, -0.173, 0.074, 1.024, 0.537, ledge)
  k.cyl(w * 0.399, 1.79, -0.058, 0.092, 0.092, 3.58, '#a6ada2', 12)
  const places = sidney ? 8 : 6
  for (let i = 0; i < places; i++) {
    const x = left + ((i + 0.5) * length) / places
    const z = -0.695 - (i % 3) * 0.072
    k.cyl(x, 0.028, z, 0.173, 0.202, 0.056, steel, 10)
    k.cyl(x, 0.366, z, 0.035, 0.035, 0.696, steel, 8)
    k.cyl(x, 0.707, z, 0.179, 0.166, 0.062, charcoal, 12)
    k.cyl(x, 0.745, z, 0.161, 0.172, 0.027, '#617e3b', 12)
    if (i === 2 || i === places - 2) {
      k.box(x, 1.113, -0.227, 0.226, 0.116, 0.108, '#ac9572')
      k.box(x, 1.193, -0.227, 0.153, 0.046, 0.048, ivory)
      k.cyl(x + 0.195, 1.145, -0.184, 0.032, 0.046, 0.178, '#492e23', 8)
      k.cyl(x + 0.195, 1.25, -0.184, 0.031, 0.031, 0.033, '#94372a', 8)
    }
  }
  const lamps = sidney ? [0.216, 0.307, 0.393, 0.517, 0.595] : [0.259, 0.439, 0.621, 0.759]
  for (const u of lamps) {
    const x = w * u
    k.box(x, 2.798, -0.305, 0.012, 1.564, 0.012, brass)
    k.cyl(x, 1.977, -0.305, 0.047, 0.081, 0.165, ivory, 8)
    k.cyl(x, 1.881, -0.305, 0.085, 0.085, 0.029, milk, 8)
  }
  if (sidney) k.at(0, 0, -0.244, 0, () => roundel(k, w * 0.903, 2.626))
}

// The diagonal back wall faces the corner. The entire sign and six
// chiller bays are visible between the lamp drops and over the bar.
export function wasabiShelves(k: Kit) {
  k.box(4.31, 2.387, 0.354, 6.99, 1.432, 0.707, '#686e3e')
  k.box(4.31, 3.085, 0.718, 7.024, 0.044, 0.038, lettuce)
  for (const x of [0.827, 7.792]) k.box(x, 2.389, 0.718, 0.044, 1.43, 0.038, lettuce)
  for (const x of [1.98, 6.57]) grille(k, x, 2.393, 0.724)
  lettering(k, 4.29, 2.413, 0.739, 1.674, false)
  k.box(4.31, 0.847, 0.143, 6.99, 1.699, 0.271, '#353b31')
  k.box(4.31, 0.142, 0.434, 6.99, 0.284, 0.817, brass)
  const fillings = ['#cf744b', '#92a451', '#d29943', '#922e28', '#dbb975']
  for (let bay = 0; bay < 6; bay++) {
    const mid = 1.41 + bay * 1.16
    k.box(mid, 1.635, 0.487, 1.16, 0.085, 0.624, brass)
    k.box(mid, 1.588, 0.771, 1.035, 0.021, 0.042, '!#fae7ae')
    for (let row = 0; row < 4; row++) {
      const y = 0.297 + row * 0.321
      k.box(mid, y, 0.535, 1.16, 0.036, 0.545, steel)
      panel(k, mid, y, 0.811, 1.129, 0.029, '#4b4837')
      for (let i = 0; i < 4; i++) {
        const x = mid + (i - 1.5) * 0.267
        const tint = fillings[(bay * 3 + row + i) % fillings.length]
        if (bay === 5) {
          k.cyl(x, y + 0.118, 0.65, 0.051, 0.053, 0.2, tint, 6)
          k.cyl(x, y + 0.236, 0.65, 0.034, 0.034, 0.037, ivory, 6)
          panel(k, x, y + 0.127, 0.704, 0.078, 0.067, ivory)
        } else {
          // Black bento trays, raised rice and coloured toppings behind a paper band.
          k.box(x, y + 0.071, 0.642, 0.244, 0.105, 0.181, charcoal)
          k.box(x, y + 0.142, 0.642, 0.209, 0.041, 0.149, ivory)
          k.box(x, y + 0.181, 0.642, 0.197, 0.043, 0.115, tint)
          k.box(x + 0.037, y + 0.112, 0.647, 0.05, 0.195, 0.194, (bay + row) % 2 ? '#89905e' : '#b7ae80')
        }
      }
    }
  }
  for (let i = 0; i <= 6; i++) k.box(0.83 + i * 1.16, 0.854, 0.524, 0.027, 1.665, 0.537, brass)
}

// Staff counter and overhead menu on the return beside the stone doorway.
export function wasabiCounter(k: Kit) {
  k.box(0, 0.456, 0.256, 3.51, 0.912, 0.51, steel)
  k.box(0, 0.937, 0.279, 3.54, 0.056, 0.559, charcoal)
  k.box(0, 0.477, 1.979, 3.59, 0.953, 0.795, '#687542')
  k.box(0, 0.973, 1.979, 3.715, 0.086, 0.87, ledge)
  k.box(0, 0.087, 2.39, 3.59, 0.174, 0.042, charcoal)
  k.box(0, 0.901, 2.399, 3.59, 0.04, 0.051, lettuce)
  k.box(0, 1.474, 0.037, 3.51, 1.025, 0.068, '#404a35')
  k.box(0, 1.891, 0.168, 3.51, 0.093, 0.304, brass)
  k.box(0, 1.84, 0.291, 3.49, 0.018, 0.038, milk)
  for (let i = -4; i <= 4; i++) k.box(i * 0.38, 0.526, 2.377, 0.009, 0.707, 0.015, brass)
  for (let i = -2; i <= 1; i++) {
    const x = i * 0.468 - 0.172
    k.box(x, 1.047, 1.974, 0.439, 0.067, 0.497, steel)
    k.box(x, 1.081, 1.974, 0.398, 0.044, 0.465, i % 2 ? '#ac6336' : '#d3ae56')
  }
  for (const x of [-1.39, 0.622]) k.box(x, 1.285, 2.156, 0.024, 0.537, 0.026, steel)
  k.box(-0.386, 1.552, 2.144, 2.056, 0.04, 0.313, steel)
  panel(k, -0.386, 1.279, 2.157, 2.014, 0.51, 'plateGlass:#acbcc0')
  k.box(1.18, 1.185, 2.102, 0.071, 0.374, 0.099, charcoal)
  k.box(1.18, 1.343, 2.102, 0.462, 0.237, 0.067, charcoal, -0.19)
  for (let i = 0; i < 5; i++) k.cyl(-1.18 + i * 0.293, 1.146, 0.283, 0.106, 0.078, 0.363, ivory, 8)
  for (const x of [-1.258, 1.258]) k.box(x, 3.161, 0.489, 0.029, 0.83, 0.029, brass)
  k.box(0, 2.499, 0.489, 3.28, 0.878, 0.115, charcoal)
  for (const [i, title] of ['SUSHI', 'BENTO', 'NOODLES'].entries()) {
    const x = (i - 1) * 1.06
    k.sign(x, 2.739, 0.552, 0.872, 0.16, title, 'transparent', '#b6ce75')
    for (let j = 0; j < 4; j++) {
      panel(k, x - 0.09, 2.553 - 0.107 * j, 0.551, 0.623 - (j % 2) * 0.119, 0.027, ivory)
      panel(k, x + 0.337, 2.553 - 0.107 * j, 0.551, 0.089, 0.027, ivory)
    }
  }
}

export function wasabiLighting(k: Kit) {
  // Slim continuous luminaires recede across the ceiling towards the chillers.
  for (let i = 0; i < 4; i++) {
    const z = -1.05 - i * 1.733
    const x = 4.93 + i * 0.244
    const width = 9.415 - i * 0.383
    k.box(x, 3.706, z, width, 0.068, 0.089, '#7b7f61')
    k.box(x, 3.666, z, width - 0.02, 0.013, 0.054, '!#eddfb1')
  }
}
