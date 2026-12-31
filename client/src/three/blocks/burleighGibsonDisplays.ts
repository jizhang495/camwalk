import type { Kit } from '../kit'
import { bag, clothesRail, dummy, foldingTable } from './burleighClothes'
import { counter, lining, shelves } from './displayJoinery'
import { computers, phones } from './fitzSouthRooms'
import { handsetBench } from './pettyCuryFittings'
import { displayCase, glazedEntrance } from './shopDisplays'

const brass = 'metal:#bc9966'
const walnut = '#694633'
const ivory = '#f1e9d6'
const oak = '#c29b6c'
const sides = [-1, 1]

// The green shop beside Sharps is mapped for mobiles and computers.
// Retain the left door and keep the sign unbranded. The workbench and
// two groups of window stock are inferred, as is the repair counter.
export function mobileShop(k: Kit, w: number, h: number) {
  const pine = '#305049'
  lining(k, w - 0.26, h - 0.043, 5.87, '#dbd8cf', '#a29a8b')
  k.at(-0.063, 0, -0.477, 0, () => handsetBench(k, pine))
  k.at(1.583, 0, -0.487, -0.107, () => computers(k))
  k.at(0.53, 0, -4.194, 0, () => counter(k, 3.13, pine, ivory))
  k.at(0.621, 0, -5.708, 0, () => phones(k, 2.793))
  k.at(-w / 2 + 0.253, 0, -2.683, Math.PI / 2, () => phones(k, 1.792))
  k.at(w / 2 - 0.653, 0, -2.328, -Math.PI / 2, () => handsetBench(k, pine, true))
  k.box(-1.735, 1.082, -5.719, 1.032, 2.164, 0.098, '#525959')
  k.box(-1.355, 1.092, -5.623, 0.173, 0.035, 0.096, brass)
}

function drawers(k: Kit, w: number, finish: string) {
  k.box(0, 0.415, 0, w - 0.044, 0.83, 0.511, finish)
  k.box(0, 0.857, 0, w, 0.054, 0.609, oak)
  for (let i = 0; i < 3; i++) {
    const y = 0.213 + i * 0.244
    k.box(0, y, 0.27, w - 0.081, 0.232, 0.041, finish)
    k.box(0, y + 0.026, 0.313, 0.263, 0.027, 0.047, brass)
  }
}

// Fitted wardrobes with a central hanging section and matching drawers.
// https://www.sharps.co.uk/bedrooms/coordinating-bedroom-furniture
function sharps(k: Kit, w: number, h: number) {
  const sage = '#798271'
  lining(k, w - 0.302, h, 5.43, '#e7dbcc', '#ba9f83')
  // Paired shaker doors, with separate plinth and cornice.
  for (const [x, finish] of [
    [-1.475, sage],
    [1.475, ivory],
  ] as const) {
    k.box(x, 1.235, -4.982, 1.624, 2.47, 0.636, finish)
    k.box(x, 2.496, -4.966, 1.648, 0.078, 0.711, oak)
    k.box(x, 0.064, -4.634, 1.631, 0.128, 0.068, walnut)
    for (const s of sides) {
      const centre = x + s * 0.403
      for (const t of sides) k.box(centre + t * 0.359, 1.278, -4.631, 0.072, 2.296, 0.066, finish)
      for (const y of [0.169, 0.833, 2.39]) k.box(centre, y, -4.631, 0.646, 0.072, 0.066, finish)
      k.box(x + s * 0.116, 1.171, -4.581, 0.031, 0.443, 0.051, brass)
    }
  }
  k.box(0, 1.253, -5.299, 1.326, 2.506, 0.04, walnut)
  for (const y of [0.068, 2.156, 2.5]) k.box(0, y, -4.97, 1.324, 0.05, 0.642, oak)
  k.at(0, 0.092, -4.94, 0, () => clothesRail(k, 1.291, ['#385161', '#ded1bb'], true))
  // Bedroom vignette in the window. Round brass mirror, dresser, matching
  // bedside lamp and upholstered stool leave a view to the fitted run.
  k.at(-0.858, 0, -0.778, 0, () => {
    for (const s of sides) k.at(s * 0.578, 0, 0, 0, () => drawers(k, 1.152, sage))
    k.box(0, 0.904, 0, 2.358, 0.048, 0.65, ivory)
    for (const s of sides) k.box(s * 0.283, 1.254, -0.265, 0.027, 0.651, 0.031, brass)
    k.cyl(0, 1.718, -0.271, 0.523, 0.523, 0.067, brass, 16, Math.PI / 2)
    k.cyl(0, 1.718, -0.228, 0.477, 0.477, 0.022, 'metal:#afbec0', 16, Math.PI / 2)
    k.cyl(-0.819, 0.968, 0, 0.115, 0.138, 0.08, brass, 8)
    k.cyl(-0.819, 1.16, 0, 0.034, 0.034, 0.31, brass, 8)
    k.cyl(-0.819, 1.393, 0, 0.134, 0.222, 0.267, 'light:#ffe1ad', 10)
    k.cyl(0.822, 1.061, 0, 0.078, 0.137, 0.266, '#73554c', 10)
  })
  k.at(0.24, 0, -2.889, 0.187, () => drawers(k, 1.323, ivory))
  k.cyl(0.633, 0.237, -0.619, 0.244, 0.256, 0.474, walnut, 10)
  k.cyl(0.633, 0.527, -0.619, 0.267, 0.267, 0.106, '#c09076', 10)
}

function shoeRack(k: Kit, cloth: string[], rows: number) {
  for (const s of sides) k.box(s * 0.707, 0.899, 0, 0.039, 1.798, 0.283, walnut)
  for (let i = 0; i < rows; i++) {
    const y = 0.526 + i * 0.359
    k.box(0, y - 0.02, 0, 1.377, 0.04, 0.324, oak)
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.334
      const tone = cloth[(i + j) % cloth.length]
      k.box(x, y + 0.018, 0, 0.287, 0.036, 0.127, ivory)
      k.box(x - 0.04, y + 0.096, 0, 0.207, 0.12, 0.121, tone)
      k.box(x + 0.101, y + 0.067, 0, 0.088, 0.062, 0.118, tone)
      k.box(x - 0.078, y + 0.157, 0, 0.102, 0.009, 0.082, '#322e2b')
      k.box(x, y + 0.087, 0.062, 0.084, 0.018, 0.007, ivory, 0, 0, 0.31)
    }
  }
}

// A long view from the left entrance past colourful bags and hanging
// dresses. Product families from https://charityretail.org.uk/shops/CS-18042
function sense(k: Kit, w: number, h: number) {
  const fabric = ['#b14262', '#d8a948', '#486b5d', '#886494']
  lining(k, w - 0.302, h, 5.94, '#eee1ca', '#a78869')
  k.at(-0.707, 0, -5.633, 0, () => clothesRail(k, 3.17, fabric, true))
  k.at(1.901, 0, -3.849, -Math.PI / 2, () => shoeRack(k, fabric, 4))
  k.at(-1.397, 0, -3.843, 0.22, () => counter(k, 1.683, '#99526a', ivory))
  k.at(0.45, 0, -2.62, 0, () => foldingTable(k, 2.472, fabric, oak))
  dummy(k, 1.168, -0.665, '#302c34', true, 0.379)
  dummy(k, 1.96, -0.458, '#bd2433', true, 0.328)
  for (const s of sides) k.box(-0.171 + s * 0.704, 0.682, -0.482, 0.04, 1.364, 0.392, oak)
  for (const [j, y] of [0.749, 1.384].entries()) {
    k.box(-0.171, y - 0.022, -0.482, 1.452, 0.044, 0.409, ivory)
    for (let i = 0; i < 3; i++) bag(k, -0.619 + i * 0.449, y, -0.428, fabric[(i + 2 * j) % 4])
  }
}

// Donated footwear, jackets, books and a toy dog on the folding table.
// This branch at 61 is distinct from the Mill Road bookshop.
function rspca(k: Kit, w: number, h: number) {
  const stock = ['#34567f', '#6e7952', '#a05947', '#664f48']
  lining(k, w - 0.302, h, 5.634, '#ced2cf', '#ad8969')
  k.at(-1.248, 0, -5.394, 0, () => shelves(k, 2.108, walnut, stock, 4))
  k.at(1.036, 0, -5.132, 0, () => clothesRail(k, 2.212, stock, true))
  k.at(-1.785, 0, -2.899, Math.PI / 2, () => counter(k, 1.795, '#405881', oak))
  k.at(-1.441, 0, -0.363, 0, () => shoeRack(k, stock, 4))
  k.at(0.428, 0, -1.979, -0.316, () => clothesRail(k, 1.719, stock))
  // A slim bookcase and the line of pale square ceiling panels.
  k.at(2.104, 0, -2.742, -Math.PI / 2, () => shelves(k, 1.619, oak, stock, 4))
  for (const x of [-1.897, 0, 1.897])
    for (const z of [-1.292, -3.339]) k.box(x, h - 0.013, z, 0.424, 0.026, 0.469, 'light:#fff8e0')
  k.at(0.217, 0, -0.493, 0, () => foldingTable(k, 1.42, stock, oak))
  k.at(-0.235, 1.014, -0.414, 0.25, () => {
    k.ball(0, 0.124, 0, 0.129, 0.137, 0.12, '#c39063')
    k.ball(0, 0.29, 0.034, 0.139, 0.121, 0.118, '#d6a272')
    for (const s of sides) {
      k.ball(s * 0.125, 0.305, 0.056, 0.045, 0.093, 0.044, walnut)
      k.box(s * 0.047, 0.312, 0.145, 0.023, 0.027, 0.023, '#312f2b')
    }
    k.ball(0, 0.259, 0.162, 0.066, 0.046, 0.049, ivory)
    k.ball(0, 0.284, 0.202, 0.028, 0.021, 0.019, '#302e27')
  })
}

// Mr Ignavy, 29 October 2021. The glazing follows the existing street
// clearance at the edges of the bays. The charity shops' doors in the
// photograph are nearer the centre, where the surveyed window solids sit.
// https://www.geograph.org.uk/photo/7036344
// https://www.geograph.org.uk/photo/7036346
export function gibsonFront(k: Kit, w: number, i: number, grade: (x: number) => number) {
  const white = '#eeede6'
  const ink = '#272334'
  const navy = '#183864'
  const paint = i === 1 ? '#24232a' : white
  const side = i === 2 ? -1 : 1
  const opening = 1.228
  const axis = side * (w / 2 - opening / 2 - 0.243)
  const step = grade(axis)
  const h = 2.755 - step
  const width = w - 0.452 - opening
  const edge = axis - (side * opening) / 2
  const windowX = edge - (side * width) / 2
  k.box(0, 3.067, 0.132, w - 0.016, 0.654, 0.308, paint)
  k.box(0, 2.772, 0.158, w, 0.042, 0.361, 'metal:#928f83')
  for (const s of sides) k.box(s * (w / 2 - 0.104), 1.593, 0.121, 0.208, 3.572, 0.37, 'stock:#c99974')
  const type = { font: 'Arial', height: 0.861, weight: 400 }
  if (i === 1) k.sign(0, 3.068, 0.296, 1.724, 0.461, 'sharps', 'transparent', white, 0, type)
  else if (i === 2) {
    k.sign(0, 3.055, 0.296, 1.186, 0.404, 'sense', 'transparent', ink, 0, type)
    k.cyl(-0.814, 3.083, 0.307, 0.167, 0.167, 0.025, '#e15c2d', 16, Math.PI / 2)
    for (let j = 0; j < 3; j++)
      k.box(-0.814, 3.123 + j * 0.037, 0.326, 0.259 - j * 0.034, 0.021, 0.017, ink, 0, 0, -0.223)
  } else {
    for (const s of sides)
      k.sign(s * 1.787, 3.069, 0.299, 1.109, 0.462, 'RSPCA', navy, white, 0, {
        height: 0.59,
        weight: 800,
        border: true,
      })
    k.sign(0, 3.062, 0.297, 2.113, 0.204, 'CAMBRIDGE & DISTRICT', 'transparent', navy, 0, { weight: 700 })
  }
  k.at(0, step, 0, 0, () => {
    // Keep the light ceiling below the brick soffit to avoid coplanar faces.
    const room = [sharps, sense, rspca][i - 1]
    room(k, w, h - 0.043)
    k.at(axis, 0, 0, 0, () => glazedEntrance(k, opening, h, paint, false, true))
    k.at(windowX, 0, 0, 0, () => displayCase(k, width, h, paint, 'clear', i))
    k.box(windowX, -0.109, 0.127, width, 0.237, 0.271, paint)
    k.box(edge, h / 2, 0.159, 0.106, h, 0.314, paint)
    k.box(side * (w / 2 - 0.224), h / 2, 0.079, 0.056, h, 0.144, paint)
  })
}
