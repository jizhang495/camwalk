import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel as masonry, sheet, type Coat } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { supports } from '../regional/places/plans/perseSportsCentre'
import type { BuildingDetail } from './types'

// D06 B784-01, The Perse Sports Centre. The successive flat roof
// heights come from 22/00922/FUL paragraphs 11.52–53. The public
// entrance faces the eastern service road, behind the climbing wall.
// https://democracy.cambridge.gov.uk/documents/s60523/22-00922-FUL%20Perse%20Upper%20School%20Hills%20Road.pdf#page=25
const plant = 8.3
const pool = 6.8
const hall = 9.6
const tower = 12.2
const street = 7.36
const brick = coat('gault:#dc9c53')
const plinth = coat('brick:#483c42')
const slate = 'metal:#53657b'
const pale = 'metal:#a2b2c0'
const frame = 'metal:#283341'
const edge = 'metal:#9faeb9'
const timber = 'weatheredOak:#d28d47'

function panel(k: Kit, x0: number, x1: number, y0: number, y1: number, finish: string | Coat, z = 0) {
  if (typeof finish === 'string') sheet(k, x0, x1, y0, y1, z, finish)
  else masonry(k, x0, x1, y0, y1, z, finish)
}

// Continuous glazing with projecting jambs and transoms. Keep the
// sealed public doors and fit out the areas visible through the glass.
function curtain(k: Kit, x0: number, x1: number, y0: number, y1: number, across: number, up: number) {
  const w = x1 - x0,
    h = y1 - y0
  panel(k, x0, x1, y0, y1, 'plateGlass:#a9bdcb', -0.018)
  for (let i = 0; i <= across; i++) k.box(x0 + (w * i) / across, (y0 + y1) / 2, 0.012, 0.061, h, 0.126, frame)
  for (let j = 0; j <= up; j++) k.box((x0 + x1) / 2, y0 + (h * j) / up, 0.009, w + 0.055, 0.059, 0.112, frame)
}

function skin(k: Kit, length: number, top: number, finish: string | Coat) {
  panel(k, 0, length, -0.52, 0.39, plinth)
  panel(k, 0, length, 0.39, top, finish)
  k.box(length / 2, top, 0, length + 0.035, 0.11, 0.143, edge)
}

function plantRoom(k: Kit, length: number) {
  skin(k, length, plant, slate)
  const bays = Math.max(2, Math.round(length / 4.6))
  for (let i = 0; i < bays; i++) {
    const x = ((i + 0.5) * length) / bays
    k.box(x, 5.81, 0.055, 2.33, 1.4, 0.12, frame)
    for (let j = 0; j < 6; j++)
      panel(k, x - 1.14, x + 1.14, 5.21 + j * 0.21, 5.27 + j * 0.21, 'metal:#667789', 0.13)
  }
}

// Long Road sees the higher ribbon of glass, with coloured headers
// set between the buff stretchers. The larger east lights are low.
function poolWall(k: Kit, length: number, south = false) {
  skin(k, length, pool, brick)
  const bottom = south ? 3.27 : 0.79,
    top = south ? 4.26 : 3.16
  const count = south ? 3 : 2
  for (let run = 0; run < count; run++) {
    const x0 = (length * run) / count + (south ? 1.72 : 1.05)
    const x1 = (length * (run + 1)) / count - (south ? 1.72 : 0.67)
    const w = x1 - x0
    k.box(x0 + w / 2, (top + bottom) / 2, 0.014, w + 0.14, top - bottom + 0.14, 0.1, frame)
    for (let i = 0; i < 5; i++)
      panel(
        k,
        x0 + (w * i) / 5 + 0.028,
        x0 + (w * (i + 1)) / 5 - 0.028,
        bottom,
        top,
        i % 3 ? 'streetWindow:#607987' : 'streetWindow:#7f949a',
        0.075
      )
    if (!south) for (const y of [1.49, 2.52]) k.box(x0 + w / 2, y, 0.081, w, 0.061, 0.068, frame)
    k.box(x0 + w / 2, bottom - 0.095, 0.055, w + 0.23, 0.132, 0.22, 'metal:#a69f9c')
  }
  const chips = ['#528e98', '#e9e3d6', '#74524f', '#98b0b6']
  for (let i = 0; i < Math.floor(length * 2.7); i++) {
    const x = 0.21 + ((i * 311) % Math.floor((length - 0.53) * 100)) / 100
    const y = 4.7 + ((i * 7 + Math.floor(i * 0.23)) % 16) * 0.083
    panel(k, x, x + 0.22, y, y + 0.072, chips[i % 4], 0.016)
  }
}

// The operator's October 2024 photograph shows paired sliding doors
// between glazed returns. Only the strip visible behind the sealed
// frontage is fitted. The bench, uprights, lockers and acoustic discs
// follow the architect's published view along the lobby.
// https://sportscentre.perse.co.uk/
// https://www.saundersboston.co.uk/our-work/view%2Cthe-perse-school-sports-centre_365.htm
function lobby(k: Kit) {
  k.box(5.03, 0.014, -6.09, 10.38, 0.1, 12.25, 'flags:#c8bcae')
  k.box(5.03, 4.29, -6.13, 10.42, 0.18, 12.42, '#36353a')
  k.box(5.03, 4.16, -6.13, 1.93, 0.103, 11.34, '#cedae4')
  for (const z of [-2.19, -4.58, -6.97, -9.36, -11.75]) k.box(5.03, 4.086, z, 2.01, 0.061, 0.095, frame)
  k.box(5.03, 2.05, -12.14, 10.42, 4.33, 0.16, '#cecac1')
  k.box(5.03, 1.87, -12.04, 5.62, 3.64, 0.12, 'streetWindow:#618187')
  for (const x of [3.32, 4.5, 5.68, 6.86]) k.box(x, 1.87, -11.93, 0.062, 3.67, 0.09, frame)
  for (const x of [-0.08, 10.18]) {
    k.box(x, 2.05, -6.05, 0.17, 4.3, 12.17, '#f1e9db')
    k.box(x, 1.16, -6.21, 0.23, 2.21, 11.85, 'weatheredOak:#b18054')
  }
  for (let i = 0; i < 13; i++) {
    const z = -3.37 - i * 0.58
    k.box(0.42, 1.03, z, 0.64, 1.96, 0.573, '#626260')
    k.box(0.764, 1.03, z, 0.042, 1.9, 0.54, ['#bece6b', '#dbdbd6', '#9fbc65', '#c9c9c1'][i % 4])
    k.box(0.792, 1.07, z + 0.17, 0.028, 0.15, 0.055, '#333738')
  }
  k.box(1.63, 0.5, -6.8, 0.57, 0.084, 3.84, '#ebdfd0')
  for (const z of [-5.19, -8.43]) k.box(1.63, 0.28, z, 0.49, 0.45, 0.13, '#c3bdad')
  k.box(9.78, 1.86, -6.9, 0.72, 1.42, 5.71, frame)
  k.box(9.49, 0.59, -6.9, 1.33, 1.09, 5.86, timber)
  k.box(9.43, 1.17, -6.9, 1.51, 0.09, 6.03, '#373530')
  const discs = ['#c15d85', '#98b749', '#eeb535', '#b96d4c']
  for (const [i, z] of [-2.93, -6.82, -10.52].entries()) {
    k.box(8.63, 2.14, z, 0.28, 4.25, 0.31, timber, 0, 0, 0.116)
    for (let j = 0; j < 3; j++) {
      const x = 2.15 + 2.53 * j + 0.46 * (i % 2)
      k.cyl(x, 3.59 + 0.23 * ((j + i) % 2), z, 0.67, 0.67, 0.078, discs[(j + i) % 4], 12)
    }
  }
  curtain(k, 0.06, 10.06, 0.09, 3.21, 8, 1)
  for (const x of [3.71, 8.33]) k.box(x, 1.63, 0.082, 0.21, 3.29, 0.25, frame)
  k.box(6.02, 3.01, 0.094, 4.68, 0.42, 0.23, frame)
  k.box(6.02, 1.45, 0.072, 0.06, 2.72, 0.13, 'metal:#879796')
  k.box(6.02, 0.06, 0.09, 4.57, 0.09, 0.25, frame)
}

// Climbing hall. The side screen turns the corner. The narrow
// opaque strips interrupt the curtain wall on the east side only.
// https://sportscentre.perse.co.uk/
const lowerGlass = 4.52
const upperGlass = 9.59
function ribs(k: Kit, length: number, start: number, end: number) {
  for (let x = 0.19; x < length - 0.08; x += 0.53) {
    const strip = (y: number, top: number) => {
      panel(k, x - 0.024, x, y, top, '#33435a', 0.016)
      panel(k, x, x + 0.019, y, top, '#768699', 0.018)
    }
    if (x > start && x < end) {
      strip(0.4, lowerGlass)
      strip(upperGlass, tower)
    } else strip(0.4, tower)
  }
}
function climbingScreen(k: Kit, length: number) {
  ribs(k, length, 0, 12.63)
  const lit = 12.63
  panel(k, 0, length, -0.52, 0.39, plinth)
  panel(k, 0, length, 0.39, lowerGlass, slate)
  panel(k, 0, length, upperGlass, tower, slate)
  panel(k, lit, length, lowerGlass, upperGlass, slate)
  k.box(length / 2, tower, 0, length + 0.04, 0.108, 0.148, edge)
  for (let i = 0; i < 4; i++) {
    const start = 3.44 * i
    curtain(k, start, start + 2.31, lowerGlass, upperGlass, i === 0 ? 3 : 2, 3)
    if (i < 3) panel(k, start + 2.31, start + 3.44, lowerGlass, upperGlass, slate)
  }
  k.box(lit / 2, lowerGlass - 0.03, 0, lit, 0.091, 0.24, edge)
  // The folded faces of the high wall show through the upper lights.
  k.box(6.84, 7.09, -6.61, 13.07, 5.84, 0.26, '#a7a297')
  k.box(13.57, 7.11, -3.23, 0.18, 5.95, 6.44, '#b8b8ad')
  k.box(6.96, 4.35, -3.37, 13.31, 0.14, 6.58, '#787e83')
  const paint = ['#c9a554', '#8a6aa8', '#e4e2d6']
  for (let i = 0; i < 5; i++) {
    const x = 0.39 + i * 2.58
    k.tri([x, 4.36, -6.35], [x + 2.58, 4.36, -6.35], [x, 9.7, -5.18], paint[i % 3])
    k.tri([x, 9.7, -5.18], [x + 2.58, 4.36, -6.35], [x + 2.58, 9.7, -5.18], paint[(i + 1) % 3])
    k.box(x + 1.14, 7.16, -4.92, 0.041, 5.57, 0.038, '#e0bd68')
    for (let j = 0; j < 6; j++) {
      const u = x + 0.41 + ((0.26 * j + i * 0.83) % 1.85),
        y = 4.91 + j * 0.79,
        z = -6.15 + j * 0.173
      k.tri(
        [u, y, z],
        [u + 0.198, y + 0.046, z + 0.023],
        [u + 0.123, y + 0.16, z + 0.069],
        ['#273143', '#3b659c', '#a83d38'][(i + j) % 3]
      )
    }
  }
  k.box(2.71, 1.67, 0.039, 1.89, 2.54, 0.092, edge)
  k.box(3.13, 1.68, 0.098, 0.921, 2.43, 0.06, frame)
  k.box(3.14, 2.18, 0.141, 0.52, 0.21, 0.036, '#36828c')
  for (let i = 0; i < 17; i++) panel(k, 1.87, 2.56, 0.58 + i * 0.133, 0.654 + i * 0.133, frame, 0.118)
}

function towerReturn(k: Kit, length: number) {
  ribs(k, length, length - 3.46, length)
  panel(k, 0, length, -0.52, 0.39, plinth)
  panel(k, 0, length, 0.39, lowerGlass, slate)
  panel(k, 0, length, upperGlass, tower, slate)
  panel(k, 0, length - 3.46, lowerGlass, upperGlass, slate)
  curtain(k, length - 3.46, length, lowerGlass, upperGlass, 3, 3)
  k.box(length / 2, tower, 0, length + 0.04, 0.108, 0.148, edge)
  k.box(length - 1.74, lowerGlass - 0.03, 0, 3.48, 0.091, 0.24, edge)
  k.box(1.51, 1.59, 0.04, 0.83, 2.28, 0.121, frame)
  for (let i = 0; i < 14; i++) panel(k, 1.23, 1.79, 0.69 + i * 0.13, 0.74 + i * 0.13, 'metal:#747f84', 0.108)
}

function entrance(k: Kit, w: number) {
  panel(k, 0, w, 3.2, street, 'metal:#cad0d3')
  panel(k, 10.06, w, -0.52, 3.2, slate)
  panel(k, 0, 10.06, -0.52, 0.1, plinth)
  k.box(w / 2, street, 0, w, 0.106, 0.14, edge)
  k.box(11.83, 1.39, 0.049, 1.85, 2.79, 0.103, frame)
  for (const x of [11.23, 12.23]) k.box(x, 2.12, 0.121, 0.46, 0.68, 0.063, 'streetWindow:#627381')
  lobby(k)
  // The canopy runs north along the blue metal wall. The central
  // timber sits nearer the glass to keep the mapped path clear.
  k.box(4.96, 3.84, 3.98, 17.13, 0.53, 7.96, 'metal:#586574')
  k.box(21.23, 3.84, 6.68, 15.41, 0.53, 2.56, 'metal:#586574')
  k.box(4.96, 3.564, 3.98, 17.12, 0.041, 7.94, '#d8d3c7')
  k.box(21.23, 3.564, 6.68, 15.39, 0.041, 2.54, '#cbc9c2')
  k.box(12.65, 4.125, 7.922, 32.61, 0.085, 0.124, 'metal:#36424c')
  k.box(4.63, 4.55, 7.51, 13.21, 0.037, 0.042, frame)
  for (let i = 0; i < 7; i++) k.box(-1.33 + i * 1.96, 4.41, 7.54, 0.04, 0.61, 0.06, frame)
  k.sign(4.64, 4.6, 7.62, 13.46, 0.927, 'SPORTS CENTRE', 'transparent', '#d0ccdb', 0, {
    font: 'Arial,sans-serif',
    height: 1.03,
    weight: 500,
    tracking: 0.43,
    border: false,
    raised: true,
  })
  for (const [i, [x, z]] of supports.entries()) {
    const tilt = i === 2 ? 0.054 : -0.098
    k.box(x, 1.82, z, 0.238, 3.57, 0.28, timber, 0, 0, tilt)
    k.box(x + 1.69 * tilt, 0.143, z, 0.18, 0.31, 0.211, frame)
    if (i) k.box(x + (i === 1 ? -0.41 : 0.36), 3.18, z, 0.155, 1.19, 0.2, timber, 0, 0, i === 1 ? 0.87 : -0.86)
  }
}

function centre(k: Kit, outline: Vec2[]) {
  // The planting and canopy use the same datum as mapped edge 6.
  // Points 13–15 are the internal junctions of tower, court and pool.
  const p: Vec2[] = [...outline, [1301.9, 2676.4], [1302.95, 2679.96], [1279.2, 2689.64]]
  function roof(height: number, indices: number[]) {
    const ring = indices.map((i) => p[i])
    const x = ring.reduce((s, [u]) => s + u, 0) / ring.length
    const z = ring.reduce((s, [, v]) => s + v, 0) / ring.length
    for (const [i, [a, b]] of ring.entries()) {
      const [c, d] = ring[(i + 1) % ring.length]
      k.tri([x, height, z], [a, height, b], [c, height, d], 'matte:#757c81')
    }
  }
  roof(plant, [0, 1, 2, 3, 15])
  roof(pool, [15, 3, 4, 5, 6])
  roof(street, [0, 15, 6, 14])
  roof(street, [6, 7, 13, 14])
  roof(hall, [0, 14, 13, 10, 11, 12])
  roof(tower, [7, 8, 9, 10, 13])
  function side(i: number, j: number, paint: (k: Kit, length: number) => void) {
    onFacet(k, p[i], p[j], (length) => paint(k, length))
  }
  side(0, 1, plantRoom)
  side(1, 2, plantRoom)
  side(2, 3, (k, w) => skin(k, w, plant, slate))
  side(3, 4, (k, w) => poolWall(k, w, true))
  side(4, 5, poolWall)
  side(5, 6, (k, w) => skin(k, w, pool, brick))
  side(6, 7, entrance)
  side(7, 8, towerReturn)
  side(8, 9, climbingScreen)
  side(9, 10, (k, w) => skin(k, w, tower, slate))
  for (const i of [10, 11, 12]) side(i, (i + 1) % 13, (k, w) => skin(k, w, hall, pale))
  function step(i: number, j: number, low: number, top: number, finish: string) {
    side(i, j, (k, w) => {
      panel(k, 0, w, low, top, finish)
      k.box(w / 2, top, 0, w, 0.106, 0.14, edge)
    })
  }
  step(3, 15, pool, plant, slate)
  step(15, 0, street, plant, slate)
  step(15, 6, pool, street, pale)
  step(0, 14, street, hall, pale)
  step(14, 13, street, hall, pale)
  step(10, 13, hall, tower, slate)
  step(13, 7, street, tower, slate)
}

export default {
  id: 'w1320049449',
  name: 'The Perse Sports Centre',
  // Arrive on the Long Road path outside the school. The photographs
  // of the east entrance use a separate camera inside the grounds.
  view: [1347, 2758.6, 1315.5, 2696.9, 5.8],
  wall: brick.tint,
  roof: 'matte:#757c81',
  eaves: hall,
  roofRise: 0,
  mass(k, b) {
    centre(k, b.points)
    return true
  },
} satisfies BuildingDetail
