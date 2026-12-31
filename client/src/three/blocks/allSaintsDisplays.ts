import type { Kit } from '../kit'
import { handbag } from '../trinityJigsaw'
import { panel } from '../wallPanel'
import { lining, shelves } from './displayJoinery'

const brass = 'metal:#c9a369',
  oak = 'weatheredOak:#93613e',
  ivory = '#f6eada',
  ink = '#292730',
  glow = 'light:#ffe6b6'
const sides = [-1, 1]

// Narrow cabinets with a sales surface under glass and a solid till end.
// Face the trays towards the window so they can be seen from the passage.
function cabinet(k: Kit, x: number, z: number, width: number, wood: string, edge: string) {
  k.box(x, 0.35, z, width, 0.7, 0.598, wood)
  k.box(x, 0.713, z, width + 0.04, 0.033, 0.627, edge)
  for (const s of sides) k.box(x + s * (width / 2 - 0.013), 0.934, z, 0.026, 0.408, 0.61, edge)
  k.box(x, 1.157, z, width, 0.045, 0.619, edge)
  k.box(x, 1.116, z + 0.265, width - 0.053, 0.031, 0.041, glow)
  panel(k, x, 0.934, z + 0.304, width - 0.048, 0.408, 'plateGlass:#b9c7ca')
  const till = x + width / 2 + 0.407
  k.box(till, 0.452, z, 0.763, 0.904, 0.576, wood)
  k.box(till, 0.93, z, 0.791, 0.052, 0.619, edge)
  k.box(till, 1.005, z, 0.124, 0.099, 0.148, ink)
  k.box(till, 1.124, z, 0.316, 0.209, 0.058, ink, 0.18)
  panel(k, till, 1.115, z + 0.052, 0.227, 0.059, '#8ba2a3')
}

function cheese(k: Kit, x: number, y: number, z: number, colour: string) {
  k.cyl(x, y + 0.081, z, 0.179, 0.183, 0.162, colour, 12)
  k.cyl(x, y + 0.084, z, 0.184, 0.185, 0.046, ivory, 12)
  k.cyl(x, y + 0.084, z + 0.184, 0.038, 0.038, 0.014, '#953724', 7, Math.PI / 2)
}

function deli(k: Kit, x: number, span: number, sill: number) {
  const rinds = ['#d99034', '#eec772', '#ede1ba', '#af4a32']
  for (let j = 0; j < 5; j++) {
    const u = x + (j - 2) * span * 0.18
    k.box(u, sill + 0.078, -0.172, 0.591, 0.156, 0.542, oak)
    for (const dy of [0.04, 0.105]) panel(k, u, sill + dy, 0.102, 0.573, 0.012, '#543d2c')
    for (let i = 0; i < [2, 1, 3, 1, 2][j]; i++)
      cheese(k, u + i * 0.018, sill + 0.156 + 0.162 * i, -0.161, rinds[(i + j) % 4])
    panel(k, u, sill + 0.085, 0.108, 0.169, 0.081, ivory)
  }
  cabinet(k, 0.012, -3.693, 2.923, '#23365b', oak)
  for (let i = -3; i <= 3; i++) cheese(k, i * 0.397, 0.73, -3.624, rinds[(i + 3) % 4])
  k.at(-2.317, 0, -3.873, Math.PI / 2, () => shelves(k, 3.62, oak, ['#a44727', '#89663a', '#71804d', ivory], 5))
  for (let i = 0; i < 3; i++) {
    const y = 0.693 + 0.532 * i
    k.box(0.82, y, -5.682, 2.97, 0.044, 0.429, oak)
    for (let j = -3; j <= 3; j++) cheese(k, 0.82 + j * 0.4, y + 0.022, -5.672, rinds[(j + i + 3) % 4])
  }
  k.box(-1.561, 2.017, -5.584, 1.279, 0.038, 0.042, brass)
  for (let j = -2; j <= 2; j++) {
    const u = -1.56 + j * 0.239
    k.cyl(u, 1.91, -5.584, 0.009, 0.015, 0.216, ivory, 5)
    k.cyl(u, 1.603, -5.584, 0.058, 0.088, 0.412, j % 2 ? '#803b2f' : '#b25c41', 7)
    k.cyl(u, 1.59, -5.584, 0.082, 0.084, 0.078, ivory, 7)
  }
}

// The stacked boxes sit below the fine brass grid on the glass.
function chocolatier(k: Kit, x: number, span: number, sill: number) {
  const wrappers = ['#d89b9b', '#8e4d5d', '#ecbbaf', '#a98758']
  for (const [i, n] of [2, 1, 3, 2, 1].entries()) {
    const u = x + (i - 2) * span * 0.172
    for (let j = 0; j < n; j++) {
      const y = sill + j * 0.167
      k.box(u, y + 0.083, -0.034, 0.342, 0.166, 0.237, wrappers[(i + j) % 4])
      k.box(u, y + 0.103, -0.034, 0.346, 0.019, 0.242, brass)
      k.box(u - 0.064, y + 0.084, -0.034, 0.025, 0.168, 0.247, brass)
    }
  }
  cabinet(k, -0.564, -2.567, 2.616, ink, brass)
  for (let i = -2; i <= 2; i++) {
    const u = -0.564 + i * 0.496
    k.box(u, 0.766, -2.558, 0.455, 0.07, 0.425, '#614536', -0.14)
    for (let j = -1; j <= 1; j++)
      for (const row of sides) {
        const c = ['#663721', '#94492b', '#ece0c3', '#4c2c25'][(i + j + row + 4) % 4]
        k.cyl(u + j * 0.127, 0.843 + row * 0.014, -2.558 - row * 0.093, 0.039, 0.054, 0.079, c, 7)
      }
  }
  for (const s of sides) {
    k.at(s * 1.38, 0, -5.516, 0, () => shelves(k, 1.507, ink, wrappers, 5))
    k.cyl(s * 0.514, 2.134, -2.534, 0.01, 0.01, 0.596, brass, 5)
    k.ball(s * 0.514, 1.85, -2.534, 0.124, 0.139, 0.124, glow)
  }
  k.sign(0, 1.553, -5.719, 1.046, 0.336, 'Hill St.', 'transparent', '#745135', 0, { border: false })
}

function necklace(k: Kit, x: number, y: number, z: number, velvet: string, gem: string) {
  k.box(x, y + 0.018, z, 0.263, 0.036, 0.208, velvet)
  k.cyl(x, y + 0.119, z, 0.122, 0.072, 0.166, velvet, 8)
  k.cyl(x, y + 0.244, z, 0.055, 0.122, 0.084, velvet, 8)
  for (const s of sides) k.rod(x + s * 0.085, y + 0.246, z + 0.065, x, y + 0.14, z + 0.132, 0.006, brass, 5)
  k.cyl(x, y + 0.127, z + 0.137, 0.024, 0.024, 0.012, gem, 7, Math.PI / 2)
}

function accessories(k: Kit, x: number, span: number, sill: number, grace: boolean) {
  const cloth = grace ? '#c6ad8d' : ink
  const colours = grace ? ['#864333', '#b77666', '#4b6368'] : ['#79a6a6', ivory, '#c69475']
  const rows = grace ? 3 : 2
  const stand = (rows - 1) * 0.433
  for (const s of sides) k.box(x + s * (span / 2 - 0.081), sill + stand / 2, -0.114, 0.029, stand, 0.03, brass)
  for (let row = 0; row < rows; row++) {
    const y = sill + row * 0.433
    k.box(x, y + 0.015, -0.097, span, 0.03, 0.464, ivory)
    k.box(x, y + 0.013, 0.143, span, 0.018, 0.018, brass)
    for (let j = 0; j < 6; j++) {
      const u = x + ((j - 2.5) * span) / 6
      if (grace && row === 2) handbag(k, u, y + 0.03, -0.062, colours[j % 3])
      else if ((j + row) % 3 !== 1) necklace(k, u, y + 0.03, -0.057, cloth, colours[j % 3])
      else {
        k.box(u, y + 0.145, -0.051, 0.228, 0.235, 0.045, cloth, -0.25)
        for (const s of sides) {
          k.cyl(u + s * 0.056, y + 0.155, -0.027, 0.034, 0.034, 0.013, brass, 8, Math.PI / 2 - 0.25)
          k.cyl(u + s * 0.056, y + 0.155, -0.019, 0.024, 0.024, 0.007, ivory, 8, Math.PI / 2 - 0.25)
        }
      }
    }
  }
  cabinet(k, -0.61, -3.516, 2.622, cloth, brass)
  for (let j = -2; j <= 2; j++) necklace(k, -0.61 + j * 0.478, 0.732, -3.469, cloth, colours[(j + 2) % 3])
  const back = grace ? -5.39 : -6.54
  for (const s of sides) {
    const u = 1.352 * s
    k.box(u, 1.183, back, 1.547, 2.062, 0.107, grace ? '#b99073' : '#464042')
    for (let j = 0; j < 3; j++) {
      const y = 0.733 + j * 0.513
      k.box(u, y, back + 0.155, 1.547, 0.04, 0.288, ivory)
      k.box(u, y + 0.441, back + 0.184, 1.503, 0.021, 0.036, glow)
      for (let i = -1; i <= 1; i++) {
        const c = colours[(i + j + 1) % 3]
        if (grace) handbag(k, u + i * 0.43, y + 0.02, back + 0.16, c)
        else necklace(k, u + i * 0.43, y + 0.02, back + 0.16, ivory, c)
      }
    }
  }
  k.box(0, 1.288, back, 0.964, 1.953, 0.057, brass)
  panel(k, 0, 1.288, back + 0.031, 0.847, 1.834, 'glass:#a8a59e')
}

function gelato(k: Kit, x: number, span: number, sill: number) {
  const steel = 'metal:#b9b7ac'
  const flavours = ['#e0bea4', '#9cab64', '#cb7961', '#f8e4ba', '#663b2c', '#dfad42', '#de97a0']
  // The counter and cone stacks are part of the ochre serving window.
  const y = sill + 0.575
  k.box(x, y / 2, -0.196, span, y, 0.686, 'stock:#d0b590')
  k.box(x, y - 0.03, -0.194, span, 0.061, 0.762, 'portland:#f0e7db')
  for (const s of sides) {
    const u = x + s * span * 0.41
    k.cyl(u, y + 0.135, -0.024, 0.094, 0.015, 0.267, '#c58c50', 9)
    for (let i = 0; i < 6; i++)
      k.cyl(u, y + 0.282 + i * 0.035, -0.024, 0.101, 0.087, 0.035, i % 2 ? '#c79967' : '#deb278', 9)
  }
  k.box(x, y - 0.095, -0.939, span, 0.344, 0.775, steel)
  for (const [i, tint] of flavours.entries()) {
    const u = x + (i - 3) * span * 0.135
    k.box(u, y + 0.113, -0.936, span * 0.123, 0.071, 0.601, tint, -0.097)
    k.box(u, y + 0.155, -0.675, 0.15, 0.096, 0.014, ivory, -0.215)
  }
  k.box(0, 0.481, -4.29, 3.514, 0.962, 0.591, oak)
  k.box(0, 0.992, -4.29, 3.562, 0.06, 0.627, ivory)
  for (const s of sides) {
    const u = s * 0.814
    k.box(u, 1.635, -4.837, 1.496, 1.325, 0.038, ink)
    k.sign(u, 2.11, -4.811, 0.964, 0.149, s < 0 ? 'GELATO' : 'SORBET', 'transparent', '#f0bb82', 0, {
      border: false,
    })
    for (let i = 0; i < 7; i++) {
      panel(k, u - 0.153, 1.929 - 0.116 * i, -4.812, 0.801 - 0.143 * (i % 3), 0.023, ivory)
      panel(k, u + 0.466, 1.929 - 0.116 * i, -4.812, 0.124, 0.028, '#ddb889')
    }
    k.cyl(u, 2.164, -1.984, 0.009, 0.009, 0.629, ink, 5)
    k.cyl(u, 1.898, -1.984, 0.057, 0.168, 0.154, '#cc8043', 10)
    k.ball(u, 1.813, -1.984, 0.066, 0.074, 0.066, glow)
  }
}

function pureSource(k: Kit, x: number, span: number, sill: number) {
  const colours = ['#936344', '#a0b6b2', '#60715b', '#d7b2a2', '#876046']
  const birch = 'weatheredOak:#c8a677'
  const base = sill + 0.31
  k.box(x, base / 2, -0.211, span, base, 0.699, birch)
  for (let j = 0; j < 3; j++) {
    const u = x + (j - 1) * span * 0.305
    const h = j === 1 ? 0.337 : 0.1
    k.box(u, base + h / 2, -0.118, 0.593, h, 0.381, ivory)
    for (let i = -1; i <= 1; i++) {
      const v = u + 0.157 * i
      const y = base + h
      const rise = 0.182 + ((j + i + 1) % 3) * 0.051
      k.cyl(v, y + rise / 2, -0.102, 0.052, 0.059, rise, colours[j + i + 1], 8)
      k.cyl(v, y + rise + 0.031, -0.102, 0.029, 0.041, 0.062, brass, 8)
      panel(k, v, y + rise / 2, -0.045, 0.068, 0.091, ivory)
      if (i === 0) k.box(v + 0.023, y + rise + 0.071, -0.102, 0.099, 0.02, 0.034, ink)
    }
  }
  cabinet(k, -0.437, -4.401, 1.976, birch, ivory)
  for (let j = 0; j < 6; j++) {
    const u = -1.211 + j * 0.301
    k.cyl(u, 0.794, -4.336, 0.103, 0.105, 0.128, colours[j % 5], 8)
    k.cyl(u, 0.877, -4.336, 0.106, 0.106, 0.04, ivory, 8)
  }
  for (const s of sides)
    k.at(s * 1.592, 0, -2.471, (-s * Math.PI) / 2, () => shelves(k, 2.854, birch, colours, 5))
  k.at(0, 0, -6.443, 0, () => shelves(k, 2.941, ivory, colours, 5))
}

// Local x is the window centre relative to the middle of the entire unit.
// Ground levels vary across the row but the original sills stay aligned.
export function passageRoom(k: Kit, unit: number, w: number, h: number, x: number, span: number, sill: number) {
  const depth = unit === 4 ? 6.018 : unit === 5 ? 5.771 : unit === 6 ? 5.601 : unit === 7 ? 4.931 : 6.791
  const wall = unit === 4 ? '#e1c699' : unit === 73 ? '#877667' : '#eadbcb'
  lining(k, w, h, depth, wall, unit === 7 ? '#82786b' : 'weatheredOak:#b38d67')
  if (unit !== 7 && unit !== 72) {
    k.box(x, (sill - 0.066) / 2, -0.274, span - 0.152, sill - 0.066, 0.535, oak)
    k.box(x, sill - 0.033, -0.287, span, 0.066, 0.566, wall)
  }
  k.box(x, h - 0.036, -0.126, span - 0.093, 0.046, 0.059, glow)
  if (unit === 4) deli(k, x, span, sill)
  else if (unit === 5) chocolatier(k, x, span, sill)
  else if (unit === 7) gelato(k, x, span, sill)
  else if (unit === 72) pureSource(k, x, span, sill)
  else accessories(k, x, span, sill, unit === 6)
}
