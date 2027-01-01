import type { Kit } from '../kit'
import { buff, door, face, light, porch } from './wolfsonCourtEastParts'
import { frame, glass, lead, lights, pipe } from './wolfsonParts'
import { hole, pierced, quad, type Hole } from './wychfieldParts'

export const eaves = 9.8
const band = 8.81
type Stair = [x: number, letter: string, rise: number]

/** Low brick piers project just beyond the bronze frames. The seams of
 * the lead fascia continue the verticals, right up to the eaves. */
function pier(k: Kit, x: number, width: number) {
  k.box(x, (band - 0.257) / 2, 0.089, width, band + 0.259, 0.193, buff)
  k.box(x, (band + eaves) / 2, 0.123, width + 0.079, eaves - band + 0.024, 0.263, lead)
  for (const side of [-1, 1])
    k.box(x + (side * width) / 2, (band + eaves) / 2, 0.269, 0.028, eaves - band, 0.042, 'metal:#999a9f')
}

// The college lists the step on each side of C to G separately. The two
// J entrances have a slight gradient. All entrances remain closed.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-information-students
function entrance(k: Kit, holes: Hole[], [x, letter, rise]: Stair) {
  const dy = rise ? rise - 0.095 : 0
  holes.push(hole(x, 1.15, 0, 2.376 + dy, 0.313))
  for (const offset of [-0.79, 0.79]) pier(k, x + offset, 0.393)
  k.at(0, dy, 0.186, 0, () => door(k, x, letter, 0.499))
  if (rise) {
    k.box(x, (rise - 0.136) / 2, 0.206, 1.187, rise + 0.13, 0.547, 'portland:#bab4a8')
  } else {
    k.box(x, -0.004, 0.774, 1.168, 0.093, 1.112, 'flags:#bcaf9e', 0.084)
  }
}

function landings(k: Kit, holes: Hole[], x: number) {
  for (const y of [3.045, 5.961]) {
    const h = hole(x, 0.649, y, 1.967, 0.165)
    holes.push(h)
    quad(k, h.l, h.r, y, h.Y, -0.165, frame)
    quad(k, h.l + 0.051, h.r - 0.051, y + 0.067, h.Y - 0.067, -0.157, glass)
  }
}

type Front = {
  doors: Stair[]
  windows: number[]
  piers: number[]
  studies?: number[]
  link?: number
  start?: number
}

// The two published photographs show the front under the trees and the
// north side of the court. Count the wider bedroom lights separately
// from the narrow ones over the doors. Only the lower rooms have views in.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=14
function wall(k: Kit, w: number, { doors, windows, piers, studies = [], link, start = 0 }: Front) {
  const holes: Hole[] = []
  doors.forEach((stair) => {
    entrance(k, holes, stair)
    landings(k, holes, stair[0])
  })
  for (const x of piers) {
    pier(k, x, 0.478)
    pipe(k, x, eaves - 0.272, 0.252)
  }
  windows.forEach((x, i) => {
    const seed = i * 5 + start
    const width = w < 11 || x > 39 ? 1.408 : 1.736
    // The low Alborada link meets C below its first window.
    if (link !== i) {
      const low = hole(x, width, 0.935, 1.526)
      holes.push(low)
      light(k, low, -0.137, seed, studies.includes(i))
    }
    for (let floor = 1; floor < 3; floor++) {
      const y = 0.935 + floor * 2.89
      holes.push(hole(x, width, y, 1.549))
      k.at(0, 0, -0.187, 0, () => lights(k, x, y, width, 1.549, seed + floor * 3, seed % 2 ? 0.31 : 0.69))
    }
  })
  pierced(k, [0, w], [-0.34, eaves], holes, buff, 0.137, face.gain)
  k.box(w / 2, (band + eaves) / 2, 0.061, w + 0.023, eaves - band, 0.173, lead)
}

export function courtyard(k: Kit, w: number) {
  wall(k, w, {
    doors: [
      [5.182, 'C', 0.13],
      [12.506, 'D', 0.16],
      [21.349, 'E', 0.16],
      [29.483, 'F', 0.16],
      [37.423, 'G', 0.18],
      [41.128, 'J', 0],
    ],
    windows: [2.178, 7.187, 10.137, 14.901, 18.869, 23.573, 27.05, 31.87, 35.045, 39.222],
    piers: [8.489, 16.607, 25.184, 33.501],
    studies: [2, 5, 6],
    link: 0,
    start: 3,
  })
}

// The return with K and L meets the Hall at the eastern end.
export function courtReturn(k: Kit, w: number) {
  wall(k, w, {
    doors: [
      [4.96, 'K', 0.08],
      [14.397, 'L', 0.14],
    ],
    windows: [2.328, 7.591, 11.788, 16.72],
    piers: [9.537, w - 0.417],
    studies: [1],
    start: 7,
  })
}

// The projecting porches follow the five returns in the map. X now runs
// south from the bicycle shelter, opposite to the face across West Court.
export function field(k: Kit, w: number) {
  const porches: Stair[] = [
    [5.494, 'G', 0.13],
    [13.002, 'F', 0.13],
    [20.465, 'E', 0.08],
    [28.93, 'D', 0.09],
    [37.095, 'C', 0.09],
  ]
  wall(k, w, {
    doors: [],
    windows: [2.26, 8.139, 10.609, 15.522, 18.039, 22.991, 26.318, 31.651, 34.562, 39.755],
    piers: [9.383, 16.764, 24.717, 33.124],
    studies: [4],
    start: 12,
  })
  for (const [x, letter, rise] of porches) {
    k.at(0, rise - 0.095, 0, 0, () => porch(k, x - 1.333, x + 1.333, 1.342, letter))
    for (const y of [3.141, 6.011]) lights(k, x, y, 0.759, 1.857, 0, 0.5)
  }
}

export function fieldReturn(k: Kit, w: number) {
  wall(k, w, {
    doors: [
      [3.615, 'H', 0.13],
      [9.281, 'J', 0],
    ],
    windows: [1.429, 5.657, 7.481],
    piers: [],
    start: 11,
  })
}

// H, K and L also have doors onto the back lane. J has its second
// entrance on the Western Field side and several rooms facing the lane.
export function serviceSide(k: Kit, w: number) {
  wall(k, w, {
    doors: [
      [4.292, 'L', 0.08],
      [13.882, 'K', 0.08],
      [34.646, 'H', 0.03],
    ],
    windows: [1.831, 6.781, 11.29, 16.424, 19.365, 21.97, 24.54, 27.12, 29.672, 32.314, 37.104],
    piers: [9.488, 17.991, 31.061],
    start: 2,
  })
}
