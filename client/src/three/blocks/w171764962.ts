import type { Kit } from '../kit'
import { glazed, pitched, sheet, threshold, walls } from '../regional/placeParts'
import { glass, hole, pierced, quad, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Huntingdon Road near the college. The 1 m surface has a long hip, a much
// lower link, then a narrower cross-ridge. The footprint combines all three.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const brick = 'brick:#b27a60'
const tile = 'slate:#885e4d'
const frame = '#ede8da'
const eaves = 5.5,
  ridge = 8.7
const lower = 3.15,
  front = 2.92,
  back = 2.78
const shoulders = [9.42, 13.28] as const

// From the left end of edge 9, X follows the road north-west.
function roofs(k: Kit) {
  const finishes = { finish: tile, wall: brick, trim: frame }
  k.at(0.74, 0, -5.11, 0, () => pitched(k, { ...finishes, w: 8.68, d: 5.11, eaves, ridge, hips: [3.89, 3.55] }))
  k.box(0.74, eaves - 0.09, -5.11, 17.38, 0.16, 10.26, frame)
  // Two peaks in the surface just off the main ridge.
  for (const [x, z, h] of [
    [-5.34, -2.81, 8.43],
    [4.83, -5.12, 9.77],
  ]) {
    k.box(x, h - 1.71, z, 0.76, 3.42, 1.08, brick)
    k.box(x, h - 0.16, z, 0.92, 0.18, 1.23, 'brick:#8f523f')
    k.box(x, h, z, 0.95, 0.12, 1.28, 'stone:#bbb1a1')
    for (const s of [-1, 1]) k.cyl(x, h + 0.21, z + s * 0.23, 0.129, 0.156, 0.36, '#895343', 7)
  }

  // Openings above the low roof of the two mapped projections.
  k.at(0, 0, -0.998, 0, () => {
    quad(k, -5.32, 0.01, front - 0.04, eaves, 0, brick)
    for (const u of [-4.36, -0.93]) glazed(k, u, 4.01, 0.916, 0.98, { lights: 1, transom: 0.67, frame })
  })
  k.at(0, 0, -0.5, -Math.PI / 2, () => quad(k, -0.51, 0.51, front, eaves, 0, brick))
  k.at(-0.566, 0, -10.085, Math.PI + 0.0526, () => {
    quad(k, -2.411, 2.411, back - 0.06, eaves, 0, brick)
    glazed(k, 1.52, 3.92, 1.07, 1.03, { lights: 2, frame })
  })
  k.at(-2.654, 0, 0.467, Math.PI / 2, () =>
    pitched(k, { ...finishes, w: 1.661, d: 2.64, eaves: front, ridge: 4.41, over: 0.17 })
  )
  k.at(-0.54, 0, -10.9, Math.PI / 2, () =>
    pitched(k, { ...finishes, w: 1.112, d: 2.405, eaves: back, ridge: 4.09, over: 0.16 })
  )
  k.box(-2.654, front - 0.089, 0.48, 5.34, 0.14, 3.34, frame)
  k.box(-0.54, back - 0.091, -10.9, 4.8, 0.15, 2.24, frame)

  k.at(17.16, 0, -5.07, Math.PI / 2, () =>
    pitched(k, { ...finishes, w: 5.07, d: 3.88, eaves: lower, ridge: 7.27, over: 0.21 })
  )
  k.box(17.16, lower - 0.137, -5.07, 7.805, 0.16, 10.2, frame)
  for (const s of [-1, 1]) {
    k.at(17.16, 0, -5.07 + s * 5.07, s === 1 ? 0 : Math.PI, () => {
      glazed(k, 0, 3.86, s === 1 ? 1.86 : 1.51, 1.25, { frame, lights: s === 1 ? 3 : 2, transom: 0.72 })
    })
    // The low ridge dies into the steep western pitch.
    const z = -5.08 + s * 5.28,
      a = s === 1 ? 9.39 : 15.55,
      b = s === 1 ? 15.55 : 9.39
    sheet(
      k,
      [
        [a, 3.07, z],
        [b, 3.07, z],
        [b, 5.32, -5.08],
        [a, 5.32, -5.08],
      ],
      tile
    )
    k.box(11.39, 3.028, z, 4.04, 0.153, 0.132, frame)
  }
  k.rod(9.36, 5.32, -5.08, 15.54, 5.32, -5.08, 0.08, tile, 6)
  k.at(9.42, 0, -5.11, Math.PI / 2, () => quad(k, -5.11, 5.11, 3.01, eaves, 0, brick))
}

function frontDoor(k: Kit, door: Hole) {
  const x = (door.l + door.r) / 2,
    y = door.y
  k.at(x, y, 0, 0, () => {
    k.box(0, 1.115, -0.176, 1.46, 2.23, 0.072, frame)
    k.box(0, 1.04, -0.124, 1.04, 2.08, 0.054, 'enamel:#384c45')
    for (const s of [-1, 1]) {
      k.box(s * 0.239, 0.546, -0.087, 0.368, 0.718, 0.036, '#576556')
      k.box(s * 0.62, 1.24, -0.119, 0.109, 1.53, 0.051, 'glass:#6c726f')
      k.box(s * 0.805, 1.17, 0.047, 0.148, 2.34, 0.162, 'brick:#a76951')
      k.rod(s * 0.805, 1.921, 0.102, s * 0.805, 2.361, 0.654, 0.051, '#675046', 6)
    }
    glass(k, hole(0, 0.815, 1.19, 0.709), -0.081, { frame, lights: 3, bars: [0.48], bar: 0.035 })
    k.box(0.387, 1, -0.056, 0.2, 0.047, 0.106, 'metal:#c2a05c')
    k.box(0, 0.901, -0.064, 0.294, 0.064, 0.076, 'metal:#ad8b51')
    k.box(0, -0.066, 0, 1.864, 0.15, 0.473, 'stone:#c4b6a0')
    k.box(0, 2.51, 0.385, 2.164, 0.129, 1.03, tile, 0.214)
    k.box(0, 2.38, 0.855, 2.15, 0.125, 0.071, frame)
  })
}

export default {
  id: 'w171764962',
  name: 'Huntingdon Road cross-gable opposite Girton College',
  view: [-2294.3, -2574.5, -2311.84, -2553.55, 3.7],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    walls(k, site, eaves, (f, base, i) => {
      const half = f.w / 2
      const holes: Hole[] = []
      const light = (x: number, w: number, y: number, h: number) => {
        const op = hole(x, w, y, h)
        holes.push(op)
        const lights = w > 2.6 ? 4 : w > 1.6 ? 3 : w > 1 ? 2 : 1
        glass(k, op, -0.142, {
          lights,
          frame,
          bars: [0.704],
          tint: y > 3 ? 'glass:#525d68' : x < 0 ? 'glass:#38464a' : 'glass:#454f55',
        })
        k.box(x, y - 0.055, -0.021, w + 0.164, 0.108, 0.306, 'stone:#d4c7af')
        quad(k, op.l - 0.115, op.r + 0.115, op.Y, op.Y + 0.149, 0.034, 'brick:#9b5e45')
      }
      const panel = (l: number, r: number, h: number) => {
        pierced(k, [l, r], [base, h], holes, brick)
        holes.length = 0
      }
      if (i === 9) {
        k.at(-half, 0, 0, 0, () => roofs(k))
        light(1.55 - half, 1.84, 0.881, 1.57)
        light(1.55 - half, 1.84, 3.47, 1.499)
        light(4.394 - half, 1, 3.67, 1.222)
        light(7.201 - half, 2.474, 0.827, 1.624)
        light(7.201 - half, 2.094, 3.47, 1.499)
        const x = 4.394 - half,
          door = hole(x, 1.46, threshold(k, site, f, x) + 0.103, 2.23, 0.197)
        holes.push(door)
        frontDoor(k, door)
        panel(-half, shoulders[0] - half, eaves)
        light(11.38 - half, 2.57, 1.04, 1.241)
        panel(shoulders[0] - half, shoulders[1] - half, lower)
        light(15.55 - half, 1.5, 0.842, 1.484)
        light(18.75 - half, 1.5, 0.842, 1.484)
        panel(shoulders[1] - half, half, lower)
      } else if (i === 11) {
        const start = half + 1.82
        light(start - 17.16, 3.225, 0.627, 1.744)
        panel(-half, start - shoulders[1], lower)
        const x = start - 11.34,
          y = threshold(k, site, f, x) + 0.074
        const opening = hole(x, 2.497, y, 2.311)
        holes.push(opening)
        glass(k, opening, -0.13, { frame, lights: 4, bars: [0.31, 0.76] })
        k.box(x, y - 0.066, 0, 2.69, 0.137, 0.4, 'stone:#beb3a0')
        k.box(x + 0.1, y + 1.02, -0.039, 0.056, 0.241, 0.094, 'metal:#97856a')
        panel(start - shoulders[1], start - shoulders[0], lower)
        light(start - 7.24, 2.247, 0.66, 1.782)
        light(start - 7.24, 1.911, 3.494, 1.462)
        light(start - 3.921, 1.487, 0.844, 1.594)
        light(start - 3.921, 1.487, 3.494, 1.462)
        panel(start - shoulders[0], half, eaves)
      } else {
        const h = i <= 2 ? back : i >= 6 && i <= 8 ? front : i === 10 ? lower : eaves
        if (i === 1) light(0, 3.5, 0.483, 1.88)
        if (i === 2 || i === 6) light(0, 0.857, 1.05, 1.181)
        if (i === 3) {
          light(0.03, 2.251, 0.721, 1.68)
          light(0.27, 1.97, 3.493, 1.445)
        }
        if (i === 4) {
          light(-2.54, 1.198, 1.01, 1.284)
          light(0.747, 1.65, 0.951, 1.412)
          light(0.747, 1.65, 3.477, 1.402)
          light(3.019, 0.839, 3.816, 1.044)
        }
        if (i === 5) light(0, 1.206, 3.533, 1.331)
        if (i === 7) light(0, 3.621, 0.854, 1.529)
        if (i === 10) {
          light(-2.317, 1.461, 1.06, 1.25)
          light(1.454, 1.247, 1.382, 0.928)
        }
        panel(-half, half, h)
      }
      if (i === 9 || i === 11) {
        for (const x of [-half + 0.17, half - 0.17]) {
          const h = (i === 9) === x < 0 ? eaves : lower
          k.cyl(x, (base + h) / 2, 0.086, 0.054, 0.054, h - base, 'metal:#433f3c', 7)
        }
      }
    })
    return true
  },
} satisfies BuildingDetail
