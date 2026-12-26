import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { drain, iron, lights, shadow, weathered } from './corpusCourts'

// Looking south from the Taylor Library. The long first-floor lights
// contrast with the shallow barred slots on the lower, pale wall.
// The Pelican, Easter 2008, p. 5 and The Record, Michaelmas 2021, p. 31.
const brick = 'stock:#c0b29e'
const base = 'plaster:#dedbd0'
const frame = '#52473d'
const trim = 'stone:#c8bfae'
const paint = '#d3cfc4'

function passage(k: Kit, x: number, w: number, front: boolean) {
  const lintel = front ? 2.891 : 2.611
  k.box(x, lintel / 2, 0.03, w, lintel + 0.08, 0.078, shadow)
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 + 0.087), lintel / 2, 0.079, 0.198, lintel, 0.196, trim)
    const u = x + (side * w) / 4
    k.box(u, 1.243, 0.071, w / 2 - 0.069, 2.405, 0.061, frame)
    k.box(u, 1.366, 0.112, w / 2 - 0.223, 1.925, 0.045, front ? 'glass:#494847' : '#68584b')
    k.box(u, 1.086, 0.151, w / 2 - 0.092, 0.081, 0.056, frame)
    k.box(x + side * 0.081, 1.114, 0.185, 0.051, 0.357, 0.068, 'metal:#b2a07d')
  }
  if (front) k.box(x, 2.665, 0.101, w - 0.118, 0.327, 0.045, 'glass:#4b4844')
  k.box(x, lintel + 0.112, 0.084, w + 0.431, 0.239, 0.215, trim)
  k.box(x, 0.038, 0.094, w + 0.262, 0.114, 0.24, weathered)
}

function barred(k: Kit, x: number, w: number) {
  k.box(x, 2.004, 0.03, w + 0.147, 0.92, 0.138, trim)
  k.box(x, 2.021, 0.105, w, 0.741, 0.027, 'glass:#444749')
  for (let i = -3; i <= 3; i++) k.box(x + (w * i) / 7.2, 2.021, 0.151, 0.035, 0.814, 0.055, iron)
  for (const y of [1.645, 2.415]) k.box(x, y, 0.152, w + 0.12, 0.051, 0.069, iron)
}

function combinationRoom(k: Kit, x: number, glass: string) {
  k.box(x, 5.836, 0.028, 2.628, 3.661, 0.128, frame)
  for (const s of [-1, 0, 1]) {
    const u = x + s * 0.844
    k.box(u, 5.836, 0.073, 0.743, 3.414, 0.071, paint)
    k.box(u, 5.836, 0.123, 0.645, 3.274, 0.038, glass)
  }
  for (const y of [4.94, 5.759, 6.663]) k.box(x, y, 0.145, 2.419, 0.042, 0.041, paint)
  k.box(x, 4.002, 0.074, 2.805, 0.138, 0.263, trim)
  k.box(x, 7.711, 0.065, 2.762, 0.193, 0.205, trim)
}

export default {
  id: 'w148880395',
  name: 'South end of Kwee Court at Corpus Christi',
  view: [25.985, 59.571, 25.854, 71.79, 4.345],
  wall: brick,
  roof: 'slate:#9b9992',
  facade(k, { z, w }) {
    if (z < 73) {
      k.box(0, 1.797, 0.006, w, 3.714, 0.07, base)
      k.box(0, 3.671, 0.079, w, 0.162, 0.276, trim)
      k.box(0, 8.34, 0.078, w, 0.182, 0.226, iron)
      combinationRoom(k, -3.614, 'glass:#555466')
      combinationRoom(k, -0.094, 'glass:#54555e')
      combinationRoom(k, 3.461, 'glass:#676462')
      passage(k, 0.442, 2.335, true)
      barred(k, -2.871, 1.953)
      barred(k, 3.839, 1.83)
      k.box(0.438, 3.352, 0.122, 0.3, 0.324, 0.104, 'stone:#b4a588', 0, 0, Math.PI / 4)
      for (const y of [1.121, 1.473]) k.box(-1.26, y, 0.073, 0.329, 0.216, 0.096, 'metal:#68635b')
      drain(k, -5.438, 8.335)
      drain(k, 5.394, 8.335)
      // Two low lights sit on the shallow roof behind the parapet.
      for (const u of [-2.156, 2.571]) {
        k.box(u, 9.129, -4.035, 1.551, 0.443, 2.193, iron)
        k.box(u, 9.41, -4.035, 1.42, 0.154, 2.061, 'glass:#8f9ea4')
        k.box(u, 9.51, -4.035, 1.46, 0.043, 0.059, paint)
      }
    } else if (z > 80) {
      // Only 6.49 m of this wall faces Stable Yard. The eastern portion
      // disappears into the projecting arm of w148880396.
      const visible = 6.49
      const centre = (visible - w) / 2
      k.box(centre, 1.693, 0.01, visible, 3.481, 0.078, base)
      k.box(centre, 3.476, 0.066, visible, 0.143, 0.233, trim)
      k.box(centre, 8.342, 0.065, visible, 0.189, 0.215, iron)
      passage(k, -1.21, 1.425, false)
      barred(k, -4.397, 2.212)
      for (const x of [-4.866, -1.791]) lights(k, x, 4.575, 1.875, 2.434, 3, trim, 'glass:#55565d', 6.214)
      drain(k, -6.239, 8.295)
    }
    return true
  },
} satisfies BuildingDetail
