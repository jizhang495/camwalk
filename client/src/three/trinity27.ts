import type { Kit } from './kit'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { sashWindow } from './blocks/sashWindow'
import { dressForm } from './blocks/displayForms'
import { balcony, clothingRail } from './trinityCases'
import { shopReveal } from './trinityReveal'

// Nos. 28 and 27, south to north. Manske's August 2016 view predates
// Jigsaw. Keep the two diamond fanlights and the numbered end bays.
// https://commons.wikimedia.org/wiki/File:27_And_28,_Trinity_Street.jpg
const stock = 'mixedStock:#cdb5ac:#bcac9d:0.89'
const iron = 'enamel:#24242a'
const lead = 'metal:#4a4748'
const cream = '#eee9e1'
const stone = 'honedStone:#56555a'
const brass = 'metal:#cfac72'
const glass = 'plateGlass:#8b999f'
const face = 0.125
const cornice = 4.48

function lintel(k: Kit, { x, head, w }: Opening, lower: boolean) {
  const h = lower ? 0.347 : 0.291
  const at = (i: number, top: number): Point => [x + (i / 15 - 0.5) * (w + top * 0.234), head + top * h, 0.007]
  const tints = ['#926153', '#93564a', '#955d4e', '#875149']
  for (let i = 0; i < 15; i++) sheet(k, at(i, 0), at(i + 1, 0), at(i + 1, 1), at(i, 1), tints[i % 4], 1, 0.72)
  k.box(x, head + h, 0.017, w + 0.267, 0.026, 0.055, '#573e39')
  if (lower) {
    // The elongated key carries the centre of the sill above.
    k.box(x, head + 0.641, 0.026, 0.153, 1.282, 0.076, '#885143')
    k.box(x, head + 1.267, 0.035, 0.208, 0.062, 0.108, '#77483f')
  }
}

function lights(k: Kit, hole: Opening, lower: boolean) {
  const { x, sill, head, w, depth } = hole
  sashWindow(k, x, (head + sill) / 2, -depth, w, head - sill, 3, cream)
  lintel(k, hole, lower)
  const span = w + 0.149
  const floor = sill - 0.047
  balcony(k, x, floor, -0.025, span)
  // Two crossed panels and a small central ring in the upper ironwork.
  for (const side of [-1, 1]) {
    const edge = x + side * span * 0.5
    for (const s of [-1, 1])
      stroke(k, edge, floor + 0.288 + s * 0.217, x, floor + 0.288 - s * 0.217, 0.292, 0.013, iron)
    k.box(edge, floor + 0.324, 0.106, 0.018, 0.511, 0.021, iron)
  }
  const p = (q: number): [number, number] => [x + 0.092 * Math.cos(q), floor + 0.303 + 0.092 * Math.sin(q)]
  for (let i = 0; i < 10; i++) {
    const a = i * (Math.PI / 5)
    const b = a + Math.PI / 5
    stroke(k, ...p(a), ...p(b), 0.295, 0.013, iron)
  }
}

function upper(k: Kit, w: number, top: number) {
  const holes = [0.222, 0.445, 0.678, 0.876].flatMap((u) => [
    opening(w * (u - 0.5), 1.053, 4.946, 7.247, 0.091),
    opening(w * (u - 0.5), 1.022, 8.611, 10.314, 0.091),
  ])
  k.at(w / 2, 0, face, 0, () => {
    masonry(k, w, cornice, top, stock, holes, '#7e5a50')
    holes.forEach((hole, i) => lights(k, hole, i % 2 === 0))
    for (const edge of [-w / 2, w / 2])
      sheet(k, [edge, cornice, 0], [edge, top, 0], [edge, top, -face], [edge, cornice, -face], stock)
  })
  // Deep timber cornice with a short run of brickwork above the brackets.
  k.box(w / 2, top - 0.647, 0.154, w, 0.051, 0.163, iron)
  for (let i = 0; i < 25; i++) k.box((w * (i + 0.5)) / 25, top - 0.554, 0.245, 0.127, 0.162, 0.266, '#463833')
  k.box(w / 2, top - 0.451, 0.176, w, 0.116, 0.448, '#382e2a')
  k.box(w / 2, top - 0.382, 0.197, w, 0.037, 0.483, lead)
  k.box(w / 2, top - 0.029, 0.059, w, 0.071, 0.246, lead)
}

function stockRail(k: Kit, x: number, lift: number, shades: string[]) {
  for (const s of [-1, 1]) {
    k.box(x + s * 0.369, 0.469 + lift / 2, 0.214, 0.023, lift + 0.01, 0.023, brass)
    k.box(x + s * 0.369, 0.481, 0.214, 0.06, 0.018, 0.265, brass)
  }
  k.at(0, lift, 0, 0, () => clothingRail(k, x, 0.214, shades))
}

function folded(k: Kit, x: number, floor: number, first: number, count: number) {
  const tones = ['#305069', '#a0b5c4', '#61464f', '#ebd3bd', '#ce8556', '#367371', '#b79263']
  for (let j = 0; j < count; j++) {
    const y = floor + 0.029 + 0.059 * j
    const u = x + 0.012 * (j % 2)
    k.box(u, y, 0.205, 0.353 - j * 0.009, 0.057, 0.244, tones[(first + j) % tones.length], 0, j * 0.033)
    if (j % 2 === 0) k.box(u + 0.072, y, 0.324, 0.034, 0.056, 0.021, '#e0c7a8')
  }
}

function denim(k: Kit, x: number) {
  for (const s of [-1, 1]) k.box(x + s * 0.266, 1.211, 0.118, 0.027, 1.478, 0.032, brass)
  for (let i = 0; i < 3; i++) {
    const y = 0.661 + i * 0.472
    k.box(x, y, 0.196, 0.572, 0.039, 0.31, '#c89c73')
    folded(k, x, y + 0.02, i, i === 1 ? 5 : 3)
  }
}

// The backing curtain at the north end and the white grid are visible
// in the earlier view. The actual clothing and shelf layout are estimates.
function highShelf(k: Kit, x: number, w: number, bay: number) {
  if (bay === 2) {
    const edge = x + w / 2 - 0.05
    const pleat = (i: number, y: number): Point => [edge - i * 0.063, y, i % 2 ? 0.086 : 0.018]
    for (let i = 0; i < 10; i++)
      sheet(k, pleat(i + 1, 0.474), pleat(i, 0.474), pleat(i, 3.51), pleat(i + 1, 3.51), '#e4d4bc', 0.52, 0.96)
    return
  }
  const y = bay === 0 ? 2.496 : 2.317
  for (const s of [-1, 1]) {
    const bracket = x + s * (w / 2 - 0.216)
    k.box(bracket, y - 0.089, 0.049, 0.027, 0.183, 0.049, brass)
    k.rod(bracket, y - 0.169, 0.062, bracket, y - 0.021, 0.288, 0.013, brass, 5)
  }
  k.box(x, y, 0.184, w - 0.164, 0.049, 0.322, '#c89c73')
  panel(k, x, y - 0.044, 0.292, w - 0.348, 0.022, '!#ffdeab')
  folded(k, x - 0.239, y + 0.025, bay ? 4 : 0, bay ? 3 : 4)
  folded(k, x + 0.222, y + 0.025, bay ? 0 : 5, bay ? 5 : 2)
  const bag = x + (bay ? -0.581 : 0.629)
  k.box(bag, y + 0.19, 0.206, 0.294, 0.33, 0.126, '#eee5d1')
  for (const s of [-1, 1]) stroke(k, bag + s * 0.075, y + 0.339, bag, y + 0.438, 0.238, 0.009, iron)
  k.sign(bag, y + 0.187, 0.273, 0.237, 0.068, 'JIGSAW', 'transparent', '#302429', 0, { font: 'Georgia' })
}

function display(k: Kit, x: number, w: number, bay: number) {
  // A four-by-four grid sits in front of the clothes and fittings, one
  // sheet of glass per case. Keep the narrow cast grilles below the sill.
  k.box(x, 0.142, 0.231, w, 0.524, 0.468, stone)
  for (const side of [-1, 1]) {
    const u = x + side * (w / 2 - 0.232)
    panel(k, u, 0.224, 0.47, 0.287, 0.142, 'grate:#252226')
    for (const s of [-1, 1]) panel(k, u, 0.224 + 0.076 * s, 0.477, 0.296, 0.018, lead)
    k.box(x + side * (w / 2 - 0.023), 2.007, 0.246, 0.046, 3.094, 0.446, cream)
  }
  k.box(x, 0.433, 0.243, w, 0.08, 0.491, '#dad4ca')
  k.box(x, 0.397, 0.459, w, 0.029, 0.094, cream)
  panel(k, x, 1.62, 0.015, w, 2.328, ['!#9e7151', '!#886a55', '!#775744'][bay], 0.24, 0.86)
  panel(k, x, 3.149, 0.015, w, 0.73, '#74604d', 0.81, 0.32)
  highShelf(k, x, w, bay)
  for (const side of [-1, 1]) {
    const spot = x + side * w * 0.259
    k.box(spot, 3.462, 0.205, 0.111, 0.131, 0.143, lead)
    k.box(spot, 3.393, 0.205, 0.094, 0.019, 0.119, '!#ffe2a8')
  }
  if (bay === 1) {
    stockRail(k, x - 0.351, 0.191, ['#523635', '#ca8754', '#c94c37', '#cba06d', '#f2d7b8'])
    denim(k, x + 0.382)
  } else {
    const s = bay === 0 ? -1 : 1
    stockRail(
      k,
      x - s * (bay ? 0.295 : 0.384),
      bay ? 0.068 : 0.357,
      bay ? ['#424964', '#697d91', '#f1dac9'] : ['#324460', '#477a89', '#d4a473', '#e0ded5']
    )
    k.at(x, 0, -0.013, 0, () =>
      dressForm(k, s * 0.348, 0.476, bay ? '#b73c35' : '#d8ad79', bay ? 'skirt' : 'jacket')
    )
    if (bay === 0) {
      k.cyl(x - 0.365, 1.935, 0.207, 0.12, 0.17, 0.103, '#923535', 10)
      k.box(x - 0.417, 1.699, 0.338, 0.097, 0.498, 0.049, '#a0433b', 0, 0, -0.165)
      panel(k, x - 0.453, 1.479, 0.364, 0.092, 0.017, '#edab6e')
    }
  }
  panel(k, x, 2.008, 0.444, w - 0.063, 3.082, glass)
  // Shallow shadow bead and the line of small dark fasteners over the lights.
  k.box(x, 3.509, 0.451, w, 0.061, 0.07, '#c3b9ad')
  for (let i = 0; i < 8; i++) panel(k, x + ((i - 3.5) * w) / 8, 3.509, 0.487, 0.017, 0.018, lead)
  for (let i = 1; i <= 3; i++) {
    const u = x + (i / 4 - 0.5) * w
    const y = 0.469 + i * 0.769
    k.box(u, 2.008, 0.458, 0.03, 3.082, 0.041, '#968c80')
    k.box(x, y, 0.461, w - 0.069, 0.037, 0.045, '#8d847b')
    panel(k, u, 2.008, 0.48, 0.022, 3.082, cream)
    panel(k, x, y + 0.005, 0.485, w - 0.069, 0.024, cream)
  }
}

// Volutes on the dark capitals above the projecting, grey pilasters.
function pilaster(k: Kit, x: number) {
  k.box(x, 1.798, 0.239, 0.297, 3.684, 0.485, '#aaa6a2')
  k.box(x, 0.142, 0.25, 0.325, 0.424, 0.524, stone)
  k.box(x, 0.374, 0.259, 0.336, 0.046, 0.533, '#9e9890')
  for (const side of [-1, 1]) {
    k.box(x + side * 0.129, 1.946, 0.486, 0.023, 3.081, 0.027, '#cac4bb')
    const at = (i: number): [number, number] => {
      const a = i * 0.738,
        r = 0.072 - i * 0.0044
      return [x + (0.123 - r * Math.cos(a)) * side, 3.569 + r * Math.sin(a)]
    }
    for (let i = 0; i < 14; i++) stroke(k, ...at(i), ...at(i + 1), 0.561, 0.012, '#95918e')
  }
  k.box(x, 3.548, 0.432, 0.323, 0.124, 0.143, iron)
  k.box(x, 3.637, 0.272, 0.409, 0.051, 0.558, lead)
  for (const s of [-1, 1]) k.cyl(x + s * 0.124, 3.563, 0.494, 0.078, 0.078, 0.119, lead, 12, Math.PI / 2)
}

function entrance(k: Kit, x: number, span: number, north: boolean) {
  const h = 2.652,
    half = span / 2
  shopReveal(k, x, [half - 0.016, 0.189], [half, 0.463], h, cream, 0.37)
  // The side entrance has a higher painted panel than the shop door.
  const width = span - 0.032
  const paint = north ? '#b9b4a6' : cream
  const foot = north ? 0.345 : 0.753
  panel(k, x, 1.362, 0.023, width, 2.593, north ? '!#956c49' : '!#866a52', 0.21, 0.94)
  // A narrow side of the illuminated shelving is visible beyond the glass.
  const u = x + (north ? 0.289 : -0.289)
  k.box(u, 1.391, 0.051, 0.246, 1.538, 0.027, '#574233')
  for (let i = 0; i < 3; i++) {
    const y = 0.875 + 0.458 * i
    k.box(u, y, 0.107, 0.252, 0.026, 0.097, '#cea272')
    k.box(u + i * 0.018 - 0.01, y + 0.094, 0.105, 0.147, 0.161, 0.084, ['#a66043', '#d2b480', '#8b989e'][i])
  }
  panel(k, x, 2.463, 0.065, width - 0.21, 0.031, '!#ffd8a8')
  for (const side of [-1, 1]) {
    const post = x + side * (width / 2 - 0.037)
    k.box(post, 1.36, 0.163, 0.075, 2.61, 0.082, paint)
    k.box(post - side * 0.032, 1.36, 0.206, 0.017, 2.61, 0.014, cream)
    k.box(x + side * (half - 0.022), 1.373, 0.443, 0.045, 2.546, 0.054, cream)
    k.box(x + side * 0.137, 2.355, 0.196, 0.024, 0.38, 0.029, cream)
  }
  panel(k, x, (2.532 + foot) / 2, 0.174, width - 0.136, 2.532 - foot, glass)
  k.box(x, (foot + 0.107) / 2, 0.162, width - 0.135, foot - 0.107, 0.089, paint)
  if (!north) {
    panel(k, x, 0.474, 0.208, width - 0.237, 0.354, '#8f8a82', 1, 0.61)
    k.box(x, 0.47, 0.22, width - 0.295, 0.299, 0.023, cream)
  }
  k.box(x, 0.194, 0.212, width - 0.14, 0.109, 0.012, brass)
  k.box(x, 2.134, 0.187, width, 0.084, 0.071, paint)
  k.box(x, 2.579, 0.171, width, 0.096, 0.082, paint)
  const handle = x - half + 0.134
  k.cyl(handle, 1.228, 0.281, 0.02, 0.02, 0.663, brass, 8)
  for (const y of [0.964, 1.491]) k.box(handle, y, 0.222, 0.022, 0.024, 0.113, brass)

  // A diamond inside a narrow border light on each fanlight.
  k.box(x, h + 0.023, 0.243, span, 0.094, 0.493, cream)
  const y = 3.116
  panel(k, x, y, 0.401, span, 0.845, 'glass:#4a403c', 0.94, 0.58)
  for (const s of [-1, 1]) {
    k.box(x + s * (half - 0.02), y, 0.423, 0.04, 0.844, 0.061, cream)
    k.box(x + s * (half - 0.133), y, 0.428, 0.021, 0.811, 0.03, cream)
    k.box(x, y + s * 0.289, 0.43, span - 0.063, 0.019, 0.031, cream)
    k.box(x, y + s * 0.397, 0.435, span, 0.049, 0.067, cream)
    k.box(x, y + s * 0.345, 0.427, 0.022, 0.108, 0.025, cream)
    k.box(x + s * (half / 2 + 0.063), y, 0.433, half - 0.187, 0.024, 0.03, cream)
    for (const t of [-1, 1]) stroke(k, x, y + t * 0.291, x + s * 0.166, y, 0.45, 0.027, cream)
  }
}

function fascia(k: Kit, w: number) {
  const x = w / 2
  k.box(x, 3.823, 0.222, w - 0.176, 0.621, 0.458, cream)
  k.box(x, 3.668, 0.264, w - 0.128, 0.061, 0.509, '#d7cfc3')
  k.box(x, 3.721, 0.247, w - 0.133, 0.056, 0.491, cream)
  k.box(x, 4.144, 0.225, w - 0.15, 0.067, 0.494, '#e0dbd3')
  k.box(x, 4.253, 0.188, w - 0.198, 0.165, 0.411, '#b9b3ae')
  for (let i = 0; i < 43; i++)
    k.box(0.118 + ((i + 0.5) * (w - 0.236)) / 43, 4.258, 0.457, 0.096, 0.157, 0.148, cream)
  k.box(x, 4.385, 0.279, w - 0.121, 0.119, 0.608, cream)
  k.box(x, 4.459, 0.279, w - 0.117, 0.047, 0.639, 'metal:#857e74')
  // Preserve the projecting fixing beside the drainpipe. The old bank
  // badge itself predates the shop.
  k.box(0.683, 5.056, 0.153, 0.105, 0.379, 0.069, lead)
  k.box(0.683, 5.193, 0.451, 0.043, 0.044, 0.615, iron)
  k.rod(0.683, 4.913, 0.179, 0.683, 5.184, 0.58, 0.017, iron)
  for (const z of [0.298, 0.685]) k.box(0.683, 5.137, z, 0.017, 0.075, 0.019, lead)
  k.sign(x, 3.936, 0.462, 2.377, 0.351, 'JIGSAW', 'transparent', '#232024', 0, {
    font: 'Georgia',
    tracking: 0.176,
    weight: 600,
    height: 0.733,
    raised: true,
  })
  for (const s of [-1, 1])
    k.sign(x + s * (x - 0.728), 3.918, 0.46, 0.406, 0.233, s < 0 ? '28' : '27', 'transparent', '#232024', 0, {
      weight: 600,
      height: 0.86,
    })
}

function pipes(k: Kit, w: number, top: number) {
  // The offset pipe belongs to this side of the joint with No. 29.
  const pipe = (x: number, low: number, high: number) => {
    k.cyl(x, (low + high) / 2, 0.192, 0.042, 0.044, high - low, iron, 8)
    for (let y = low + 0.139; y < high; y += 2.194) {
      k.cyl(x, y, 0.192, 0.052, 0.052, 0.068, lead, 8)
      k.box(x, y, 0.116, 0.096, 0.048, 0.146, iron)
    }
  }
  pipe(0.054, -0.093, 5.593)
  k.rod(0.054, 5.558, 0.192, 0.508, 6.053, 0.192, 0.047, iron, 8)
  pipe(0.508, 6.024, top - 0.535)
  const x = w - 0.104
  pipe(x, cornice, top - 0.56)
  k.box(x, top - 0.72, 0.214, 0.193, 0.255, 0.181, iron)
  // A pale cylindrical fitting above the numbered north bay.
  for (const y of [4.973, 6.414]) {
    k.box(x, y, 0.294, 0.049, 0.066, 0.367, iron)
    k.cyl(x, y, 0.433, 0.1, 0.1, 0.102, lead, 10)
  }
  k.cyl(x, 5.694, 0.433, 0.09, 0.09, 1.394, '#e9dfcb', 10)
}

export function trinity27(k: Kit, w: number, top: number) {
  upper(k, w, top)
  // Narrow returns close the frame against the neighbouring walls behind
  // the pipe and the two projecting capitals.
  for (const x of [0.061, w - 0.061]) k.box(x, 2.2, 0.051, 0.122, 4.564, 0.117, '#767069')
  const posts = [0.027, 0.284, 0.422, 0.648, 0.786, 0.976].map((u) => u * w)
  for (const [i, post] of posts.entries()) {
    pilaster(k, post)
    if (!i) continue
    const x = (post + posts[i - 1]) / 2
    const span = post - posts[i - 1] - 0.297
    if (i % 2) display(k, x, span, (i - 1) / 2)
    else entrance(k, x, span, i === 4)
  }
  fascia(k, w)
  pipes(k, w, top)
}
