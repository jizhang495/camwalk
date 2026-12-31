import type { Kit } from '../kit'
import { ivory, millShop, sans } from '../regional/millCoopShops'
import { bevel, locomotiveRoof } from '../regional/millLocomotive'
import { bar, panel, quad } from '../regional/millPanels'
import { bistro, counter } from './displayJoinery'
import { espresso, menu, millRoom, shade } from './millCoventRooms'
import type { BuildingDetail } from './types'

// Former Locomotive. Simon Middleton's 2026 photograph shows 12/6/12
// panes across the tops, six fielded panels per stall and two roof heights.
// https://capturingcambridge.org/mill-road-area/mill-road/44-mill-road-the-locomotive/
// October 2024, before the change of operator. The lattice and lower
// joinery match the later frontage, including the door and its hinges.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=dau_1LURbNgfxqRQusG01w&heading=212&pitch=5
// The council's 2014 planning history records the replacement shopfront.
// https://democracy.cambridge.gov.uk/documents/s26827/Enforcement%2044%20Mill%20Road%20Appendix%20B.pdf
const red = '#cc262f',
  shadow = '#8e1e22',
  brick = 'stock:#ad9878',
  iron = '#352f30',
  brass = '#ac8957',
  type = { ...sans, weight: 900, height: 0.97, raised: true, font: 'Impact, Arial, sans-serif' }

function marvins(k: Kit, x: number, y: number, z: number, w: number, h: number, yaw = 0) {
  k.sign(x, y, z, w, h, 'MARVIN’S', 'transparent', ivory, yaw, type)
}

function field(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  panel(k, x, y, z, w, h, shadow)
  bevel(k, x, y, z + 0.006, w - 0.033, h - 0.035, 0.046, 0.035, '#b9232c')
  panel(k, x, y, z + 0.041, w - 0.125, h - 0.127, red)
}

// Original sandwich motifs stand in for the changing window vinyls.
function sandwich(k: Kit, x: number, y: number, z: number, size: number, ink: string, fill: string) {
  function layer(w: number, depth: number, colour: string) {
    k.tri(
      [x - w, y - w * 0.63, depth],
      [x + w, y - w * 0.43, depth],
      [x + w * 0.622, y + w * 0.81, depth],
      colour
    )
  }
  layer(size, z, ink)
  layer(size * 0.87, z + 0.004, fill)
  for (const offset of [-0.08, 0.1]) {
    const h = y - size * (0.41 + offset)
    quad(
      k,
      [x - size * 0.81, h, z + 0.01],
      [x + size * 0.9, h + size * 0.17, z + 0.01],
      [x + size * 0.9, h + size * 0.238, z + 0.01],
      [x - size * 0.78, h + size * 0.068, z + 0.01],
      ink
    )
  }
}

function coffee(
  k: Kit,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  ink: string,
  fill: string
) {
  function layer(scale: number, depth: number, colour: string) {
    const w = width * scale,
      h = height * scale
    quad(
      k,
      [x - w * 0.7, y - h, depth],
      [x + w * 0.7, y - h, depth],
      [x + w, y + h, depth],
      [x - w, y + h, depth],
      colour
    )
  }
  layer(0.5, z, ink)
  layer(0.909 / 2, z + 0.005, fill)
  panel(k, x, y + height * 0.471, z + 0.012, width * 1.081, height * 0.077, ink)
  panel(k, x, y + height * 0.526, z + 0.015, width * 0.914, height * 0.066, ink)
  panel(k, x, y - 0.003, z + 0.015, width * 0.845, height * 0.326, ink)
  for (const s of [-1, 1]) {
    const u = x + s * width * 0.089
    quad(
      k,
      [u - width * 0.03, y, z + 0.021],
      [u + width * 0.01, y + height * 0.089, z + 0.021],
      [u + width * 0.037, y, z + 0.021],
      [u - width * 0.01, y - height * 0.089, z + 0.021],
      fill
    )
  }
}

function entrance(k: Kit) {
  for (const s of [-1, 1]) {
    const x = s * 0.391
    k.box(x, 0.594, 0.082, 0.767, 1.089, 0.098, red)
    k.box(x, 2.215, 0.082, 0.767, 0.126, 0.098, red)
    for (const j of [-1, 1]) k.box(x + j * 0.328, 1.646, 0.082, 0.111, 1.026, 0.098, red)
    for (const n of [-1, 1]) field(k, x + n * 0.154, 0.677, 0.139, 0.264, 0.691)
    k.box(x, 1.646, 0.141, 0.55, 1.026, 0.014, 'plateGlass:#d1dddf')
    bevel(k, x, 1.646, 0.181, 0.62, 1.102, 0.039, -0.026, shadow)
    bar(k, x, 0.248, 0.168, 0.739, 0.052, 0.073, shadow)
    for (const y of [0.278, 1.943]) panel(k, s * 0.093, y, 0.173, 0.174, 0.03, iron)
  }
  k.box(0, 2.758, 0.147, 1.613, 0.884, 0.013, 'plateGlass:#cfdeee')
  // Narrow horizontal letter plate, brass catch and notices behind the glass.
  k.box(0.399, 1.047, 0.17, 0.306, 0.086, 0.046, brass)
  panel(k, 0.399, 1.052, 0.2, 0.251, 0.033, iron)
  bar(k, -0.063, 1.397, 0.216, 0.032, 0.272, 0.095, brass)
  for (const x of [0.276, 0.47]) {
    const y = x < 0.3 ? 1.673 : 1.459
    panel(k, x, y, 0.171, 0.251, 0.179, '#e7e4db')
    for (let i = 0; i < 4; i++)
      panel(k, x, y + 0.044 - i * 0.028, 0.177, i === 3 ? 0.101 : 0.184, 0.008, '#86817e')
  }
  k.box(0, 0.042, 0.18, 1.563, 0.126, 0.416, red)
  k.box(0, 0.129, 0.16, 1.544, 0.059, 0.312, shadow)
}

function endBoard(k: Kit, x: number) {
  k.box(x, 1.781, 0.106, 0.844, 2.907, 0.22, ivory)
  k.box(x, 0.156, 0.093, 0.846, 0.384, 0.198, red)
  k.box(x + 0.276, 1.421, 0.271, 0.078, 2.913, 0.103, iron)
  k.box(x, 1.785, 0.302, 0.733, 2.654, 0.064, red)
  marvins(k, x, 2.875, 0.349, 0.61, 0.224)
  coffee(k, x, 1.937, 0.344, 0.515, 0.932, iron, '#f5f2ea')
  sandwich(k, x, 1.115, 0.346, 0.298, iron, '#f5f2ea')
  // The second, transverse blade is high above the walking line.
  const u = x + 0.378
  k.box(u, 3.234, 0.529, 0.052, 0.052, 0.791, iron)
  for (const z of [0.395, 0.815]) k.box(u, 3.147, z, 0.023, 0.151, 0.025, iron)
  k.box(u, 2.874, 0.66, 0.072, 0.421, 0.576, red)
  for (const s of [-1, 1]) marvins(k, u + s * 0.044, 2.881, 0.66, 0.511, 0.161, (s * Math.PI) / 2)
}

function sandwichCase(k: Kit) {
  k.box(0, 0.458, 0, 3.677, 0.916, 0.838, red)
  k.box(0, 0.924, 0, 3.716, 0.053, 0.913, 'metal:#c2b8a4')
  for (const y of [0.968, 1.228]) {
    k.box(0, y, 0.056, 3.632, 0.031, 0.543, ivory)
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 0.396
      const crust = i % 2 ? '#cc914c' : '#e8bb79'
      k.ball(x, y + 0.046, 0.124, 0.172, 0.046, 0.081, crust)
      k.box(x, y + 0.081, 0.126, 0.322, 0.022, 0.154, i % 2 ? '#8c9c42' : '#d98053')
      k.box(x, y + 0.098, 0.142, 0.306, 0.018, 0.153, i % 3 ? '#f8cc73' : '#a83c31')
      k.ball(x, y + 0.127, 0.128, 0.177, 0.054, 0.089, crust)
      if (i % 2 === 0) panel(k, x, y + 0.02, 0.348, 0.105, 0.051, '#d0b784')
    }
  }
  for (const x of [-1.792, 0, 1.792]) k.box(x, 1.211, 0.36, 0.033, 0.557, 0.058, iron)
  k.box(0, 1.221, 0.382, 3.647, 0.531, 0.012, 'plateGlass:#c9d5c6')
  k.box(0, 1.513, 0.095, 3.689, 0.051, 0.638, iron)
  k.box(0, 1.479, 0.333, 3.579, 0.019, 0.041, 'light:#ffe4b7')
}

function sandwichBar(k: Kit) {
  millRoom(k, -4.728, 3.991, 3.571, 7.731, 3.071, '#e4d5bb', '#a58368')
  // Red bench backs above the panelled stalls of the former pub.
  for (const side of [-1, 1]) {
    const x = side < 0 ? -2.908 : 2.471,
      span = side < 0 ? 3.48 : 2.826
    k.box(x, 0.234, -0.514, span, 0.468, 0.657, '#864530')
    k.box(x, 0.496, -0.514, span, 0.09, 0.696, '#a3392f')
    k.box(x, 0.867, -0.224, span, 0.823, 0.132, '#7a332c')
    k.box(x, 1.302, -0.224, span, 0.056, 0.176, '#ba8963')
    for (let i = 0; i < 7; i++)
      k.box(x + (i * span) / 7 - (span * 3) / 7, 0.894, -0.156, span / 7 - 0.037, 0.691, 0.031, '#9d3c37')
    for (const z of [-1.879, -3.706]) k.at(x, 0, z, side * 0.053, () => bistro(k, '#9a704d', red))
    for (const offset of [-0.733, 0.733]) k.at(x + offset, 0, -1.486, 0, () => shade(k, 3.071, 0.724, red))
  }
  k.at(-1.744, 0, -5.55, 0, () => sandwichCase(k))
  k.at(1.569, 0, -5.573, 0, () => counter(k, 2.897, '#c73231', ivory))
  k.at(0.823, 0.94, -5.571, 0, () => espresso(k, iron))
  k.at(-0.632, 2.144, -7.614, 0, () => menu(k, ['SANDWICHES', 'SIDES', 'COFFEE'], '#383232', red))
  // A pile of takeaway cups on the right, below the red lettering.
  for (const i of [0, 1, 2]) {
    const x = 2.541 + 0.152 * i,
      h = 0.217 + i * 0.067
    k.cyl(x, 0.94 + h / 2, -5.548, 0.064, 0.047, h, ivory, 8)
    k.cyl(x, 1.019, -5.548, 0.06, 0.056, 0.057, red, 8)
  }
  k.sign(2.247, 2.167, -7.678, 1.928, 0.611, 'MARVIN’S', red, ivory, 0, sans)
}

const model: BuildingDetail = {
  id: 'w134951127',
  name: "Marvin's Sandwiches, Mill Road",
  aliases: ['44 Mill Road', 'The Locomotive', 'Marvin’s Mill Road'],
  shopOpenings: [{ from: [1204, 352.6], to: [1195.6, 347.3], head: 3.181, span: [0.024, 0.895] }],
  view: [1206.75, 342.49, 1199.8, 349.95, 3.23],
  ...millShop([1204, 352.6], brick, 3.576, (k, w) => {
    locomotiveRoof(k, w, 44)
    const left = w / 2 - 1.254,
      right = w / 2 - 2.067
    k.at(0, 0.114, 0, 0, () => sandwichBar(k))
    k.box(0, 3.355, 0.097, w, 0.348, 0.221, red)
    bar(k, 0, 3.496, 0.311, w - 0.024, 0.039, 0.337, '#b9b6ae')
    k.box(0, 3.543, 0.172, w - 0.012, 0.073, 0.408, ivory)
    bar(k, 0, 3.583, 0.334, w, 0.029, 0.36, '#888582')
    k.sign(0, 3.344, 0.222, 0.384, 0.113, '44', 'transparent', ivory, 0, { ...sans, tracking: 0.21 })
    for (const u of [-0.906, 0.906, w / 2 - 0.93, 0.124 - w / 2, w / 2 - 0.124]) {
      k.box(u, 1.782, 0.122, 0.239, 2.833, 0.264, ivory)
      k.box(u, 0.19, 0.14, 0.246, 0.452, 0.297, red)
    }
    for (const s of [-1, 1]) {
      const span = s < 0 ? left : right,
        x = s * (1.023 + span / 2)
      marvins(k, x, 3.344, 0.221, 0.863, 0.26)
      k.sign(
        x,
        3.341,
        0.223,
        span - 0.226,
        0.093,
        'SANDWICHES                                SANDWICHES',
        'transparent',
        ivory,
        0,
        { ...sans, tracking: 0.16, height: 0.87 }
      )
      k.box(x, 2.102, 0.147, span - 0.017, 2.176, 0.013, 'plateGlass:#cfdeee')
      if (s > 0) {
        panel(k, x, 1.477, 0.163, span, 0.773, '#e2e8ef')
        coffee(k, x - span * 0.239, 1.454, 0.176, 0.482, 0.529, '#292728', '#f3f1e8')
        sandwich(k, x + span * 0.247, 1.451, 0.176, 0.347, '#292728', '#f7f2de')
      }
      bar(k, x, 1.689, 0.264, 0.081, 1.211, 0.197, red)
      k.box(x, 1.099, 0.148, span, 0.073, 0.337, red)
      k.box(x, 0.532, 0.078, span, 1.083, 0.171, red)
      bar(k, x, 0.072, 0.222, span + 0.012, 0.157, 0.16, shadow)
      bar(k, x, 0.158, 0.232, span, 0.036, 0.158, red)
      const unit = span / 6
      for (let i = 0; i < 6; i++) field(k, x + (i - 2.5) * unit, 0.611, 0.172, unit - 0.092, 0.631)
    }
    // The rails continue behind the white pilasters across all three lights.
    const middle = (right - left) / 2,
      run = left + right + 2.046
    bar(k, middle, 2.287, 0.249, run + 0.012, 0.071, 0.181, red)
    for (let i = 0; i <= 4; i++) bar(k, middle, 2.339 + i * 0.211, 0.239, run, 0.044, 0.083, ivory)
    for (const [x, width, n] of [
      [-1.023 - left / 2, left, 12],
      [0, 1.59, 6],
      [1.023 + right / 2, right, 12],
    ]) {
      for (let i = 1; i < n; i++) bar(k, x + (i / n - 0.5) * width, 2.757, 0.226, 0.044, 0.884, 0.067, ivory)
    }
    entrance(k)
    endBoard(k, w / 2 - 0.514)
  }),
}
export default model
