import type { Kit } from '../kit'
import { curtains } from './clareHallParts'
import { coat } from './homeFinish'
import { frame, glass, lead, oxblood, pipe } from './wolfsonParts'
import { collegeRoom } from './wolfsonRoom'
import { hole, pierced, quad, type Hole } from './wychfieldParts'

// A separate stair behind each pair of entrances. Read left to right
// facing the wall, starting at the Sundial Garden end for Lee Court.
export const face = coat('gault:#c59a68:#b39a7a:0.45')
export const buff = face.tint
const silver = 'metal:#a8b2ba'
const split = 'matte:#4f443e'
const white: [string, string] = ['#e5dfd5', '#c1bdba']
const grey: [string, string] = ['#bebfc0', '#939ca1']
const tint = 'plateGlass:#a6b1b1'
export const top = 8.6

// The four flat-roofed porches follow the returns in the mapped footprint.
// Viewed from East Court the opposite doors sit between broad bays. The
// last one stands clear of the Jack King link.
const front = [3.44, 7.12, 10.84, 14.72, 18.27, 21.87, 25.37, 29.11, 32.77, 36.68]
const court = [1.87, 5.85, 9.13, 13.16, 16.48, 19.78, 23.47, 27.48, 30.04, 33.95, 37.37]
const entrances = [3.86, 11.14, 25.46, 31.98]

export function door(k: Kit, x: number, letter: string, deep: number) {
  const metal = 'metal:#9f9180'
  k.at(x, 0, -deep, 0, () => {
    k.box(0, 1.176, 0, 1.15, 2.4, 0.08, frame)
    k.box(0, 1.093, 0.053, 1.015, 2.167, 0.055, oxblood)
    quad(k, -0.423, 0.423, 0.38, 2.063, 0.085, 'glass:#433a33')
    quad(k, -0.508, 0.508, 2.22, 2.307, 0.044, glass)
    k.box(0, 0.138, 0.086, 0.948, 0.205, 0.026, metal)
    k.box(0.455, 1.121, 0.127, 0.024, 0.517, 0.052, metal)
    k.box(0, 0.04, deep / 2, 1.16, 0.11, deep + 0.145, 'portland:#b8af9e')
  })
  // Small brick-red staircase plate and the lamp above it.
  const at = x - 0.775
  k.box(at, 1.686, 0.018, 0.228, 0.259, 0.044, '#602826')
  k.sign(at, 1.686, 0.043, 0.208, 0.234, letter, '#772b29', '#e7dece', 0, { font: 'Arial', height: 0.85 })
  k.box(at, 2.148, 0.061, 0.071, 0.15, 0.142, frame)
  k.box(at, 2.185, 0.159, 0.152, 0.177, 0.117, '#ece4cc')
  k.box(at, 2.281, 0.159, 0.189, 0.035, 0.157, frame)
}

export function porch(k: Kit, l: number, r: number, d: number, letter: string) {
  for (const side of [-1, 1])
    k.at(side === 1 ? r : l, 0, d / 2, (side * Math.PI) / 2, () => {
      quad(k, -d / 2, d / 2, -0.25, 2.83, 0, buff, face.gain)
    })
  const mid = (l + r) / 2
  k.at(mid, 0, d, 0, () => {
    pierced(k, [l - mid, r - mid], [-0.25, 2.83], [hole(0.17, 1.15, 0, 2.376)], buff, 0.363, face.gain)
    door(k, 0.17, letter, 0.363)
  })
  k.box(mid, 2.78, d / 2, r - l + 0.086, 0.096, d + 0.082, 'metal:#695e55')
  k.box(mid, 2.847, d / 2, r - l + 0.018, 0.04, d + 0.016, 'matte:#55524e')
}

// Bronze casements, handed in alternate groups. The long curtains and
// the furnished study windows sit behind the bronze frames.
export function light(k: Kit, h: Hole, z: number, seed: number, study = false) {
  const { l, r, y, Y } = h
  const mid = (l + r) / 2
  const cut = l + (r - l) * (seed % 4 < 2 ? 0.3 : 0.7)
  quad(k, l, r, y, Y, z, tint)
  for (const x of [l + 0.038, cut, r - 0.038]) quad(k, x - 0.036, x + 0.036, y, Y, z + 0.012, frame)
  for (const a of [y, Y - 0.07]) quad(k, l, r, a, a + 0.07, z + 0.014, frame)
  k.box(mid, y - 0.016, z + 0.074, r - l + 0.072, 0.044, 0.246, split)
  const closed = study ? 0.22 : [0.96, 0.52, 0.81, 0.34, 1, 0.87, 0.67][seed % 7]
  k.at(0, 0, z + 0.125, 0, () => curtains(k, h, closed, seed % 3 ? white : grey))
  if (study) collegeRoom(k, mid, 'study', seed % 2 === 0, seed % 3 ? 1 : -1)
  else quad(k, l, r, y, Y, z - 0.13, seed % 2 ? '#413c3a' : '#37383a')
}

function leadBox(k: Kit, x: number, seed: number) {
  const l = x - 1.21,
    r = x + 1.21
  k.box(x, 7.363, 0.114, r - l, 2.494, 0.262, silver)
  // Rolled joints, with the taller panel across the head.
  for (const a of [l + 0.069, l + 0.685, r - 0.685, r - 0.069])
    quad(k, a - 0.012, a + 0.012, 7.737, 8.6, 0.251, lead)
  quad(k, l, r, 8.17, 8.208, 0.253, lead)
  k.box(x, 7.79, 0.282, r - l + 0.028, 0.065, 0.103, lead)
  const opening = hole(x, 1.776, 6.16, 1.57)
  for (const side of [opening.l, opening.r]) k.box(side, 6.944, 0.319, 0.056, 1.577, 0.161, frame)
  light(k, opening, 0.39, seed)
}

// The southern end meets the Jack King link at the first two floors.
// Keep it blind there, preserving the top light over the link.
export function elevation(k: Kit, w: number, lee: boolean) {
  const holes: Hole[] = []
  const bays = lee ? front : court
  bays.forEach((x, i) => {
    const seed = lee ? i * 5 + 7 : i * 5 + 3
    if (lee || i !== 9) {
      const across = lee ? [3.06, 7.64, 10.84, 15.72, 18.27, 21.87, 25.37, 30.35, 32.77, 37.855][i] : x
      const low = hole(across, x === across ? 1.77 : 1.499, 0.934, 1.498)
      const high = hole(x, 1.77, 3.551, 1.558)
      holes.push(low, high)
      light(k, low, -0.137, seed, lee ? i === 2 || i === 5 || i === 8 : i === 4)
      light(k, high, -0.137, seed + 3)
    }
    leadBox(k, x, seed + 8)
  })
  k.box(w / 2, 8.225, 0.066, w + 0.053, 0.769, 0.192, silver)
  if (lee) {
    porch(k, 4.17, 6.49, 1.41, 'P')
    porch(k, 12.29, 14.745, 1.48, 'O')
    porch(k, 26.79, 29.35, 1.55, 'N')
    porch(k, 34.09, 36.81, 1.602, 'M')
    for (const x of [9.03, 16.68, 20.073, 23.64, 27.05, 31.65, 34.62]) {
      const low = (x > 26 && x < 30) || x > 34 ? 2.87 : -0.24
      k.box(x, (7.91 + low) / 2, 0.059, 0.377, 7.91 - low, 0.125, buff)
    }
    for (const x of [9.03, 20.073, 26.37, 33.91]) pipe(k, x, 8.43, 0.216)
  } else {
    entrances.forEach((x, i) => {
      holes.push(hole(x, 1.15, 0, 2.376, 0.31))
      for (const offset of [-0.789, 0.789]) k.box(x + offset, 3.844, 0.063, 0.349, 8.165, 0.132, buff)
      k.at(0, 0, 0.129, 0, () => door(k, x, 'MNOP'[i], 0.439))
      for (const y of [2.859, 5.53]) {
        const narrow = hole(x, 0.476, y, 1.987, 0.19)
        holes.push(narrow)
        quad(k, narrow.l, narrow.r, y, narrow.Y, -0.19, glass)
      }
    })
    for (const x of [7.59, 14.85, 21.61, 28.71]) pipe(k, x, 8.42, 0.119)
  }
  pierced(k, [0, w], [-0.35, top], holes, buff, 0.137, face.gain)
}
