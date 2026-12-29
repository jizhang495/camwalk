import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { cut } from '../regional/cutLetters'
import { type Hole, band, lining, panel, pierced } from '../regional/libraryParts'
import { flatCap, grid } from '../regional/parkSideLights'
import { sheet, threshold, walls } from '../regional/placeParts'
import { windowGlass } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail, Elevation } from './types'

// Parkside Place from Gonville Place, Mr Ignavy, 27 October 2025.
// https://www.geograph.org.uk/photo/8220138
// The fire service asset list confirms four bays. The left end behind the
// tree, recess depths and the door beside tower w992027356 are estimates.
const stone = 'castConcrete:#c9b99e',
  bronze = 'metal:#76675a',
  copper = 'metal:#e5ba8a',
  aluminium = 'metal:#ede0c5',
  glass = 'glass:#3e5058',
  frame = 'metal:#454847'
const head = 4.01,
  fascia = 5.32,
  end = 16.14

// The four sectional doors have a pale grid and individually reflective
// panes. The lower rows show more of the dim hall than the upper rows.
const reflections = ['glass:#85827c', 'glass:#888881', 'glass:#79777a', 'glass:#797a77', 'glass:#91908b']

function appliance(k: Kit, holes: Hole[], x: number, y: number, seed: number) {
  const half = 2.29,
    opening: Hole = [x - half, x + half, y, head],
    back = -0.89
  holes.push(opening)
  lining(k, opening, 0, back, 'metal:#574841')
  panel(k, x - half, x + half, y, head, aluminium, back)
  const h = (head - 0.32 - y) / 6
  for (let j = -1; j <= 1; j++) {
    const u = x + 1.12 * j
    panel(k, u - 0.032, u + 0.032, y + 0.2, head, aluminium, back + 0.032)
  }
  for (let i = 0; i < 6; i++) {
    const v = y + 0.23 + i * h
    k.box(x, v, back + 0.05, 4.56, 0.084, 0.067, aluminium)
    for (let j = 0; j < 4; j++) {
      const u = x + 1.12 * (j - 1.5)
      const tint = reflections[(seed + 3 * i + j * (i + 2)) % reflections.length]
      windowGlass(k, u, v + h / 2, back + 0.014, 1.12, h, 0, i < 3, tint)
    }
  }
  k.box(x, head - 0.09, back + 0.05, 4.56, 0.084, 0.067, aluminium)
  k.box(x, y - 0.027, -0.39, 4.62, 0.079, 1.02, 'castConcrete:#938e87')
}

// Widely spaced metal capitals. The thin dark edge and the raised face
// share the building batches even at the far end of Parker's Piece.
function stationName(k: Kit) {
  for (const [word, x, width] of [
    ['CAMBRIDGE', -2.98, 10.48],
    ['FIRE', 4.98, 3.19],
    ['STATION', 11.49, 7.21],
  ] as const) {
    const spaced = [...word].join(' ')
    cut(k, spaced, width, 0.69, 'metal:#564733', (u, v) => [x + u + 0.031, v + 4.29, 0.022], 0.094)
    cut(k, spaced, width, 0.69, 'metal:#ffedd3', (u, v) => [x + u, v + 4.32, 0.063], 0.073)
  }
  // Narrow plaque at the stone end. The small markings are unresolved.
  k.box(15.74, 4.67, 0.026, 0.45, 1.06, 0.065, 'metal:#625e51')
  for (const y of [4.27, 4.37, 4.94, 5.04]) panel(k, 15.59, 15.89, y, y + 0.023, aluminium, 0.068)
}

function bays(k: Kit, site: Feature, face: Elevation, base: number) {
  const holes: Hole[] = [],
    left = -12,
    right = 15.36
  for (let j = 0; j < 4; j++) {
    const x = -5.9 + j * 5.34
    appliance(k, holes, x, threshold(k, site, face, x), j)
  }
  grid(k, holes, [-10.65, -9.39, 1.14, head], 1, 2, frame, bronze, glass, 0.32)
  panel(k, -face.w / 2, left, base, fascia, stone)
  panel(k, right, end, base, fascia, stone)
  pierced(k, [left, right], [base, fascia], holes, copper)
  // Bronze cassettes continue from the name band down the piers.
  for (let i = 1; i < 24; i++) {
    const x = left + ((right - left) * i) / 24
    panel(k, x - 0.01, x + 0.01, head, fascia, bronze, 0.009)
  }
  for (const x of [-11.13, -8.9, -3.23, 2.11, 7.45, 13.35, 14.35])
    panel(k, x - 0.012, x + 0.012, base, head, bronze, 0.009)
  band(k, left, right, head, head + 0.048, 0.081, bronze)
  band(k, left, right, fascia - 0.029, fascia, 0.064, bronze)
  stationName(k)
}

// A deeper loggia and a narrow light with an ochre panel make one flat.
function flat(k: Kit, holes: Hole[], x: number, sill: number, seed: number) {
  const h = 2.45,
    top = sill + h,
    door: Hole = [x - 1.41, x + 1.41, sill, top],
    light: Hole = [x - 4.1, x - 2.04, sill, top]
  holes.push(door, light)
  lining(k, door, 0, -1.36, 'castConcrete:#786d5c')
  panel(k, door[0], door[1], sill, top, frame, -1.36)
  collegeGlazing(k, x, sill + h / 2, -1.32, 2.69, h - 0.14, {
    style: 'sash',
    rail: 0,
    seed: seed + 1,
    curtain: seed === 5 ? 'drawn' : seed % 3 ? 'open' : 'parted',
  })
  k.box(x - 0.13, sill + h / 2, -1.29, 0.057, h, 0.09, frame)
  panel(k, door[0], door[1], sill, sill + 1.09, 'plateGlass:#e5e6d8', -0.11)
  k.box(x, sill + 1.09, -0.11, 2.82, 0.036, 0.047, bronze)
  k.box(x, sill + 0.04, -0.11, 2.82, 0.068, 0.083, aluminium)
  panel(k, x - 0.016, x + 0.016, sill, sill + 1.08, aluminium, -0.095)
  lining(k, light, 0, -0.18, bronze)
  panel(k, light[0], light[1], sill, top, frame, -0.18)
  k.box(x - 3.71, sill + h / 2, -0.122, 0.67, h - 0.08, 0.1, copper)
  panel(k, x - 4.04, x - 3.38, sill + 1.18, sill + 1.2, bronze, -0.062)
  collegeGlazing(k, x - 2.7, sill + h / 2, -0.14, 1.2, h - 0.12, {
    style: 'sash',
    rail: 0.47,
    seed: seed + 5,
    curtain: seed % 4 === 1 ? 'drawn' : 'parted',
  })
  panel(k, x - 3.3, x - 2.1, sill + 1.14, sill + 1.18, frame, -0.109)
}

function apartments(k: Kit, left: number) {
  const holes: Hole[] = []
  for (let i = 0; i < 5; i++) {
    const x = 14.09 - i * 6.95
    flat(k, holes, x, 5.74, i)
    flat(k, holes, x, 8.76, i + 5)
    for (const v of [x - 4.42, x - 1.72])
      panel(k, v - 0.012, v + 0.012, fascia, 12.2, 'castConcrete:#988871', 0.009)
  }
  pierced(k, [left, end], [fascia, 12.2], holes, stone)
  band(k, left, end, 12.16, 12.23, 0.04, bronze)

  // Recessed penthouse. The light stone piers rise above the main frame.
  k.box(-0.57, 13.64, -10.9, 31.42, 2.88, 15.1, stone)
  k.box(-0.57, 14.99, -3.09, 31.42, 0.15, 0.57, stone)
  const step = 3.124
  for (let j = 0; j <= 10; j++) k.box(-16.19 + j * step, 13.64, -3.11, 0.18, 2.88, 0.51, stone)
  for (let j = 0; j < 10; j++) {
    const x = -16.19 + (j + 0.5) * step
    k.box(x, 13.56, -3.31, 2.28, 1.7, 0.095, frame)
    windowGlass(k, x, 13.56, -3.25, 2.16, 1.6, j, false, j % 3 ? 'glass:#948e80' : 'glass:#707879')
    k.box(x, 13.56, -3.22, 0.057, 1.68, 0.079, aluminium)
    panel(k, x - 1.48, x + 1.48, 12.29, 13.34, 'plateGlass:#d4d8d0', -2.94)
    k.box(x, 13.34, -2.94, 2.96, 0.034, 0.042, bronze)
  }
  k.box(-0.57, 15.14, -10.9, 31.94, 0.24, 15.59, stone)
  k.box(-0.57, 15.25, -3.082, 31.97, 0.055, 0.14, bronze)
}

function entrance(k: Kit, site: Feature, face: Elevation, base: number) {
  // Return the stone down to the recessed door at the short first edge.
  const back = -1.06,
    right = face.w / 2 - 0.24,
    x = (end + right) / 2,
    sill = threshold(k, site, face, x)
  const side = 'castConcrete:#9c8c76'
  sheet(
    k,
    [
      [end, base, 0],
      [end, base, back],
      [end, 12.2, back],
      [end, 12.2, 0],
    ],
    side
  )
  for (const y of [head, 5.79, 8.49, 11.22]) k.box(end + 0.004, y, back / 2, 0.012, 0.021, -back, bronze)
  panel(k, end, right, base, head, 'metal:#89765f', back)
  panel(k, end, right, head, 5.79, copper, back)
  panel(k, end, right, 5.79, 12.2, side, back)
  panel(k, x - 0.54, x + 0.54, sill + 2.76, head - 0.09, glass, back + 0.026)
  k.box(x, sill + 1.34, back + 0.053, 1.19, 2.68, 0.1, aluminium)
  panel(k, x - 0.51, x + 0.51, sill + 0.14, sill + 2.6, glass, back + 0.113)
  k.box(x + 0.39, sill + 1.12, back + 0.15, 0.043, 0.48, 0.08, aluminium)
  k.box(x, sill - 0.04, back / 2, 1.59, 0.094, -back, stone)
}

const station: BuildingDetail = {
  id: 'w137012438',
  name: 'Cambridge Fire Station',
  view: [895.4, 137.58, 902.3, 124.7, 5.4],
  eaves: 12.2,
  roofRise: 0,
  wall: stone,
  roof: 'metal:#757675',
  mass(k, site) {
    flatCap(k, site, 12.2, 'metal:#777474')
    walls(k, site, 12.2, (face, base, i) => {
      const { w } = face,
        holes: Hole[] = []
      if (i === 0 || i === 1) {
        panel(k, -w / 2, w / 2, base, 12.2, stone)
        return
      }
      if (i === 4) {
        bays(k, site, face, base)
        apartments(k, -w / 2)
        entrance(k, site, face, base)
        return
      }
      const count = i === 2 ? 10 : 7
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        const half = (w / count) * 0.414
        for (const y of [5.48, 8.88]) {
          grid(k, holes, [x - half, x + half, y, y + 2.64], 3, 1, frame, bronze, glass, 0.31)
          band(k, x - half - 0.06, x + half + 0.06, y - 0.09, y, 0.073, bronze)
        }
      }
      band(k, -w / 2, w / 2, 5.1, 5.4, 0.15, stone)
      band(k, -w / 2, w / 2, 8.52, 8.76, 0.12, stone)
      band(k, -w / 2, w / 2, 11.91, 12.29, 0.14, stone)
      band(k, -w / 2, w / 2, 12.29, 12.38, 0.15, bronze)
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        if (i === 2 && j > 3 && j < 8) continue
        const s = j === 1 ? threshold(k, site, face, x) : 1.1
        grid(k, holes, [x - 1.19, x + 1.19, s, 3.85], 2, 2, frame, stone, glass)
      }
      pierced(k, [-w / 2, w / 2], [base, 12.2], holes, stone)
    })
    return true
  },
}
export default station
