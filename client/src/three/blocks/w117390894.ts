import type { Kit } from '../kit'
import { sheet, threshold, walls } from '../regional/placeParts'
import { glass, hole, pierced, quad, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// The Grange, looking across the garden from Grange Drive. Slide 7 shows
// the paired, shuttered bays and the much smaller sashes in the gable.
// https://www.girton.cam.ac.uk/sites/default/files/2025-03/Postgraduate%20Accommodation%20slides%20for%202025.pdf#page=7
const stock = 'stock:#e4d4ae'
const tile = 'slate:#bc7455'
const paint = '#f1eee2'
const copper = 'metal:#90c0ad'
const iron = 'enamel:#45413a'
const eaves = 8.05
const ridge = 13.1

function sash(k: Kit, opening: Hole, shuttered = false) {
  const { l, r, y, Y } = opening
  const x = (l + r) / 2,
    h = Y - y
  glass(k, opening, -0.155, { frame: paint, tint: x < 0 ? 'glass:#495967' : 'glass:#394754', bars: [0.51] })
  // Cover the masonry reveal by 12 mm. Leave a short nose on the projecting gable.
  k.box(x, y - 0.056, -0.075, r - l + 0.19, 0.136, 0.23, 'stone:#eee6d4')
  if (!shuttered) return
  for (const side of [-1, 1]) {
    const centre = x + side * ((r - l) / 2 + 0.34)
    k.box(centre, (y + Y) / 2, 0.017, 0.605, h + 0.06, 0.046, '#393733')
    // The shutter leaves read as dark, finely striped panels on the lawn side.
    for (let i = 1; i < 13; i++) {
      const a = y + (h * i) / 13
      quad(k, centre - 0.247, centre + 0.247, a - 0.023, a + 0.026, 0.051, '#706859')
    }
    k.box(x + (side * (r - l)) / 6, y + h * 0.75, -0.134, 0.026, h * 0.47, 0.032, paint)
  }
  k.box(x, y + h * 0.75, -0.129, r - l - 0.08, 0.03, 0.03, paint)
}

function gardenDoors(k: Kit, opening: Hole) {
  const { l, r, y, Y } = opening,
    x = (l + r) / 2
  glass(k, opening, -0.19, { lights: 4, bars: [0.27, 0.51, 0.77], frame: paint, tint: 'glass:#63594c' })
  k.box(x, y - 0.045, 0, r - l + 0.37, 0.15, 0.47, 'stone:#d6c6ab')
  k.box(x + 0.085, y + 1, -0.072, 0.04, 0.24, 0.11, 'metal:#b28752')
  for (const side of [-1, 1]) {
    const u = x + side * 1.095
    k.box(u, (y + Y) / 2, 0.074, 0.125, Y - y, 0.21, iron)
    k.rod(u, Y - 0.63, 0.1, u, Y - 0.03, 0.83, 0.064, iron, 6)
  }
  k.box(x, Y + 0.13, 0.53, 2.64, 0.11, 1.29, copper, 0.32)
  k.box(x, Y - 0.081, 1.12, 2.67, 0.123, 0.096, iron)
  for (const u of [-1.24, -0.61, 0, 0.61, 1.24])
    k.box(x + u, Y + 0.197, 0.53, 0.037, 0.032, 1.27, 'metal:#547069', 0.32)
}

function dormer(k: Kit, x: number) {
  // Canted cheeks and a pointed green cap over the casements.
  k.at(x, 8.68, -1.36, 0, () => {
    k.box(0, 0.65, -1.19, 2.4, 1.87, 2.18, '#eee8d4')
    for (const s of [-1, 0, 1]) {
      k.at(s * 0.884, 0, s ? 0.12 : 0.4, s * 0.77, () => {
        const width = s ? 0.865 : 1.19
        k.box(0, 0.615, -0.058, width, 1.88, 0.14, paint)
        glass(k, hole(0, width - 0.09, 0.07, 1.38), 0.021, { frame: paint, bars: [0.58], lights: s ? 1 : 2 })
      })
    }
    k.box(0, 1.58, -0.93, 2.57, 0.12, 2.96, '#474640')
    k.cyl(0, 2.05, -0.82, 0.045, 1.925, 1.01, copper, 8, 0, Math.PI / 8)
    k.cyl(0, 2.8, -0.82, 0.035, 0.055, 0.64, iron, 6)
  })
}

function roof(k: Kit, half: number) {
  // Run the main ridge between the two end gables, slightly towards the garden.
  const d = 16.35,
    crest = -6.38
  const left = -half - 0.24,
    right = half + 0.24
  sheet(
    k,
    [
      [left, eaves, 0.17],
      [right, eaves, 0.17],
      [right, ridge, crest],
      [left, ridge, crest],
    ],
    tile
  )
  sheet(
    k,
    [
      [right, eaves, -d - 0.25],
      [left, eaves, -d - 0.25],
      [left, ridge, crest],
      [right, ridge, crest],
    ],
    tile
  )
  k.box(0, eaves - 0.058, -d / 2 - 0.04, 2 * right, 0.14, d + 0.42, '#6a5545')
  k.rod(left, ridge, crest, right, ridge, crest, 0.125, '#af6543', 7)
  for (const s of [-1, 1]) {
    const x = s * half
    sheet(
      k,
      [
        [x, eaves, s > 0 ? 0.17 : -d - 0.25],
        [x, eaves, s > 0 ? -d - 0.25 : 0.17],
        [x, ridge, crest],
      ],
      stock
    )
    for (const z of [0.17, -d - 0.25]) k.rod(s * right, eaves, z, s * right, ridge, crest, 0.105, iron, 6)
  }
  dormer(k, -8.56)
  dormer(k, 7.62)
  for (const [x, z, width, height] of [
    [-8.7, -6.45, 1.85, 14.13],
    [-1.73, -6.42, 1.14, 14.58],
    [5.07, -4.86, 1.04, 14.51],
    [10.53, -6.6, 1.51, 14.04],
  ]) {
    k.box(x, height - 2.03, z, width, 4.06, 1.11, stock)
    k.box(x, height - 0.49, z, width + 0.13, 0.15, 1.27, 'stock:#ccbd9d')
    k.box(x, height, z, width + 0.32, 0.16, 1.4, 'stone:#dfceb0')
    const n = Math.round(width / 0.415)
    for (let i = 0; i < n; i++)
      k.cyl(x + ((i + 0.5) / n - 0.5) * width, height + 0.21, z, 0.127, 0.171, 0.36, '#b48d69', 7)
  }
}

// Two high cross-ridges on the north side of the surface survey.
function yardGable(k: Kit, x: number, a: number, peak: number) {
  k.tri([x - a, eaves, 0], [x + a, eaves, 0], [x, peak, 0], stock)
  for (const s of [-1, 1]) {
    const side = x + s * a,
      start = s > 0 ? 0.02 : -9.96,
      end = s > 0 ? -9.96 : 0.02
    sheet(
      k,
      [
        [side, eaves, start],
        [side, eaves, end],
        [x, peak, end],
        [x, peak, start],
      ],
      tile
    )
    k.rod(side, eaves, 0.08, x, peak, 0.08, 0.112, iron, 6)
    const centre = x + s * 0.62
    glass(k, hole(centre, 0.92, 8.67, 1.55), 0.026, { frame: paint, bars: [0.54] })
    k.box(centre, 8.63, 0.071, 1.096, 0.111, 0.24, 'stone:#dfd8c7')
  }
}

function gardenGable(k: Kit, base: number) {
  // The source outline absorbs the projection. Compress its depth to
  // keep the visible edges of the house close to its collision rectangle.
  const a = 3.22,
    spring = 8.78,
    peak = 11.99
  const openings: Hole[] = []
  for (const x of [-1.55, 1.55]) {
    openings.push(hole(x, 1.23, 1.06, 2.74), hole(x, 1.23, 5.02, 2.4))
  }
  pierced(k, [-a, a], [base, spring], openings, stock)
  for (const op of openings) sash(k, op, true)
  for (const s of [-1, 1]) {
    k.at(s * a, 0, -0.62, (s * Math.PI) / 2, () => quad(k, -0.62, 0.62, base, spring, 0, stock))
    const start = s > 0 ? 0 : -5.68,
      end = s > 0 ? -5.68 : 0
    sheet(
      k,
      [
        [s * a, spring, start],
        [s * a, spring, end],
        [0, peak, end],
        [0, peak, start],
      ],
      tile
    )
    k.rod(s * (a + 0.13), spring - 0.126, 0.119, 0, peak, 0.119, 0.128, iron, 6)
    k.rod(s * a, spring - 0.2, 0.078, 0, peak - 0.21, 0.078, 0.077, paint, 6)
    const x = s * 0.7
    k.box(x, 8.69, 0.054, 1.067, 0.12, 0.23, 'stone:#eee6d4')
    k.box(x, 9.65, 0.013, 0.92, 1.8, 0.065, paint)
    glass(k, hole(x, 0.89, 8.76, 1.78), 0.056, {
      frame: paint,
      lights: 2,
      bars: [0.28, 0.53, 0.78],
      bar: 0.041,
    })
  }
  k.tri([-a, spring, 0], [a, spring, 0], [0, peak, 0], stock)
  k.cyl(0, peak + 0.21, 0.1, 0.043, 0.085, 0.66, iron, 6)
}

export default {
  id: 'w117390894',
  name: 'The Grange, Girton College',
  view: [-2436, -2988.35, -2464.52, -3011.45, 5.1],
  eaves,
  roofRise: ridge - eaves,
  wall: stock,
  roof: tile,
  mass(k, site) {
    walls(k, site, eaves, (face, base, i) => {
      const half = face.w / 2
      const openings: Hole[] = []
      if (i === 0) {
        roof(k, half)
        for (const x of [-10.64, -7.52, 7.54]) {
          openings.push(hole(x, 1.29, 1.06, 2.74), hole(x, 1.29, 5.02, 2.4))
        }
        openings.push(hole(-4.31, 1.29, 5.02, 2.4))
        const door = hole(-4.31, 2, threshold(k, site, face, -4.31) + 0.098, 3.14, 0.19)
        gardenDoors(k, door)
        k.at(0.73, 0, 0.206, 0, () => gardenGable(k, base))
        for (const op of openings) sash(k, op, true)
        openings.push(door)
      } else {
        if (i === 2) {
          yardGable(k, -0.28, 3.44, 12.51)
          yardGable(k, 8.49, 3.23, 12.06)
        }
        const bays =
          i === 1
            ? [-5.99, -2.55, 2.66, 5.75]
            : i === 2
              ? [-10.18, -6.88, -3.52, 0.28, 4.61, 8.58, 10.22]
              : [-5.56, -0.86, 3.48, 5.35]
        const entry = i === 2 ? -3.52 : undefined
        for (const x of bays) {
          const w = Math.abs(x) > 8 ? 0.99 : 1.22
          openings.push(hole(x, w, 4.95, 2.18))
          if (x !== entry) openings.push(hole(x, w, i === 2 ? 0.82 : 1.03, 2.4))
        }
        for (const op of openings) sash(k, op)
        if (entry !== undefined) {
          const y = threshold(k, site, face, entry) + 0.08
          const door = hole(entry, 1.38, y, 2.57)
          openings.push(door)
          k.box(entry, y + 1.285, -0.146, 1.38, 2.57, 0.064, '#475449')
          glass(k, hole(entry, 1.13, y + 1.11, 1.27), -0.093, { lights: 2, bars: [0.5], frame: paint })
          k.box(entry + 0.47, y + 1.01, -0.025, 0.14, 0.05, 0.16, 'metal:#aa9664')
          k.box(entry, y - 0.065, 0, 1.52, 0.14, 0.42, 'stone:#a39988')
          k.box(entry, y + 2.68, 0.27, 1.97, 0.17, 0.85, 'slate:#7d7770', 0.12)
        }
      }
      pierced(k, [-half, half], [base, eaves], openings, stock)
      if (i === 0 || i === 2) {
        const spans =
          i === 0
            ? [
                [-half - 0.24, -2.49],
                [3.95, half + 0.24],
              ]
            : [[-half - 0.24, half + 0.24]]
        for (const [l, r] of spans) k.box((l + r) / 2, eaves - 0.09, 0.221, r - l, 0.173, 0.163, iron)
        for (const s of [-1, 1])
          k.cyl(s * (half - 0.28), (base + eaves) / 2, 0.084, 0.066, 0.066, eaves - base, iron, 7)
      }
    })
    return true
  },
} satisfies BuildingDetail
