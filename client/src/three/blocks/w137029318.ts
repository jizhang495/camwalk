import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Harvey Court. The elevations, sections and four plans in Architecture Today 225
// (2012, pp. 40–45) show the fifteen-bay grid, the two interruptions in it and
// the reversal of the south wing so that all its windows face the garden.
// https://lkaaarchitecturalreferences.wordpress.com/wp-content/uploads/2018/07/martin_cambridge-harvey-court.pdf
// https://www.cambridge2000.com/cambridge2000/html/0004/P4070619.html
const bay = 3.405,
  side = 15 * bay,
  floor = 2.73
const gault = 'stock:#c9b596',
  shadow = 'stock:#ad997e',
  lead = 'metal:#9aada9'
const bronze = 'metal:#4b4036',
  teak = '#724b32',
  edge = '#443e37'
const timberGlass = 'glass:#37434c'

// From outside the perimeter towards the dark fins of the circulation gallery.
function screen(k: Kit, u: number, base: number, back: number, door: boolean) {
  const width = bay - 0.44
  const height = floor - 0.24
  panel(k, u, base + height / 2, back + 0.02, width, height, timberGlass, 0.81, 0.46)
  for (let n = -2; n <= 2; n++) {
    const x = u + n * 0.55
    if (door && n === 0) continue
    k.box(x, base + height / 2, back + 0.074, door ? 0.107 : 0.19, height, 0.16, door ? teak : edge)
  }
  k.box(u, base + height + 0.04, back + 0.06, width, 0.13, 0.15, edge)
  if (door) {
    k.box(u, 0.18, back + 0.085, width, 0.34, 0.108, teak)
    k.box(u, 2.19, back + 0.114, width, 0.097, 0.11, teak)
    k.box(u, 1.18, back + 0.09, 0.12, 2.14, 0.16, teak)
    for (const dx of [-0.13, 0.13]) k.box(u + dx, 1.05, back + 0.194, 0.025, 0.44, 0.05, 'metal:#ae996c')
  }
}

function highLight(k: Kit, x: number, y: number, z: number) {
  panel(k, x, y, z + 0.016, 0.63, 1.28, edge)
  panel(k, x, y, z + 0.033, 0.51, 1.14, 'glass:#53616a')
  k.box(x, y - 0.65, z + 0.049, 0.74, 0.067, 0.154, bronze)
}

// Inclined underside of the enclosed stair between pairs of brick fins.
function stair(k: Kit, start: number, end: number) {
  const a = start * bay,
    b = end * bay,
    low = floor + 0.11,
    high = 2 * floor + 0.1
  const near = -0.45,
    far = -bay
  const rise: Point = [a, low, near]
  // The flights reverse on the west gallery. The soffit always faces down
  // and the return faces away from the high end.
  const face = (p: Point, q: Point, r: Point, vertical = false) => {
    const [u, v] = a > b ? [q, r] : [r, q]
    k.tri(
      p,
      u,
      v,
      vertical ? shadow : '#776957',
      vertical ? [p, u, v].map(([, y, z]): [number, number] => [z, y]) : undefined
    )
  }
  k.tri(rise, [Math.max(a, b), high, near], [Math.min(a, b), high, near], shadow)
  face(rise, [b, high, near], [b, high, far])
  face([b, high, far], [a, low, far], rise)
  face(rise, [a, low, far], [a, high, far], true)
  face(rise, [a, high, far], [a, high, near], true)
}

type Front = {
  start: number
  end: number
  lights: number[]
  entries: number[]
  fullLights: number[]
  runs: [number, number][]
}

function colonnade(k: Kit, { start, end, lights, entries, fullLights, runs }: Front) {
  const mid = ((start + end) * bay) / 2
  const w = (end - start) * bay
  k.box(mid, floor * 4 + 0.026, -0.08, w, 0.08, 0.24, lead)
  for (let n = start + 1; n < end; n++) {
    const x = n * bay
    k.box(x, 1.5 * floor - 0.095, -0.68, 0.43, 3 * floor + 0.19, 1.43, gault)
  }
  for (let n = start + 1; n < end - 1; n++) {
    const u = (n + 0.5) * bay
    const step = runs.some(([i, j]) => n >= Math.min(i, j) && n < Math.max(i, j))
    if (entries.includes(n) || fullLights.includes(n)) screen(k, u, 0, -0.16, entries.includes(n))
    else {
      panel(k, u, 1.94, -0.144, bay - 0.44, 1.05, timberGlass)
      for (let j = -2; j <= 2; j++) panel(k, u + j * 0.56, 1.94, -0.117, 0.105, 1.05, teak)
    }
    screen(k, u, floor, -bay, false)
    if (step) k.box(u, 2.5 * floor, -0.77, bay - 0.42, floor, 0.64, shadow)
    else {
      highLight(k, u - 0.62, 2.65 * floor, -bay / 2)
      if (n % 3 === 1) highLight(k, u + 0.64, 2.65 * floor, -bay / 2)
    }
  }
  for (const [i, j] of runs) stair(k, i, j)
  for (const n of lights) highLight(k, n * bay, floor * 3.48, 0)
}

// One continuous brick upstand and handrail. The full-height, two-light
// screens behind it have the timber meeting rail low at desk height.
function rooms(k: Kit, count: number, level: number) {
  const w = bay * count
  if (level === 3) k.box(w / 2, floor - 0.09, 0.09, w, 0.34, 0.36, lead)
  if (level === 0) {
    k.box(w / 2, floor + 0.301, 0.302, w, 1.142, 0.487, gault)
  } else if (level === 1 || level === 2) {
    k.box(w / 2, floor + 0.34, 0.085, w, 1.015, 0.31, gault)
    k.box(w / 2, floor + 0.916, 0.073, w, 0.045, 0.08, bronze)
  }
  for (let n = 0; n <= count; n++) {
    const pier = n * bay - (!level && n === count ? 0.139 : 0)
    k.box(pier, floor / 2, level ? 0.137 : 0.069, 0.448, floor, level ? 0.47 : 0.491, gault)
    if (n === count) break
    const x = (n + 0.5) * bay
    panel(k, x, 1.25, 0.023, bay - 0.441, 2.5, n % 4 ? timberGlass : 'glass:#52626d', 0.92, 0.42)
    if (level > 1 && n % 3 !== 0) {
      const curtain = (n + level) % 4 === 1 ? 0.616 : 0.24
      const side = n % 2 ? 1 : -1
      panel(k, x + side * (1.46 - curtain / 2), 1.255, 0.035, curtain, 2.477, '#d2cebf', 0.81, 0.41)
    }
    panel(k, x, 1.25, 0.049, 0.085, 2.5, teak)
    panel(k, x, 0.881, 0.063, bay - 0.43, 0.085, teak)
    panel(k, x, 0.081, 0.049, bay - 0.43, 0.155, edge)
  }
}

// Both stairways start at the boundary of the solid on the map. The podium
// is visible through them but still requires a separate elevated walk surface.
function flight(k: Kit, width: number, run: number) {
  const steps = 17,
    tread = run / steps
  for (let n = 0; n < steps; n++) {
    const top = ((n + 1) * floor) / steps
    k.box(
      width / 2,
      (top - 0.23) / 2,
      -(n + 0.5) * tread,
      width,
      top + 0.23,
      tread,
      n % 2 ? 'stock:#b29d7d' : 'stock:#baa788'
    )
  }
}

function podium(k: Kit) {
  // Garden opening from grid line 4 to 7. The original east portico is
  // two bays wide, one for the steps and one for the common-room doors.
  k.at(4 * bay, 0, side, 0, () => flight(k, 3 * bay, 2 * bay))
  k.at(side, 0, 10 * bay, Math.PI / 2, () => {
    flight(k, bay, 2 * bay)
    screen(k, -bay / 2, 0, -0.16, true)
    k.box(0, floor - 0.03, -0.2, 0.39, 2 * floor + 0.16, 0.39, 'stone:#a49780')
    k.box(0, 2 * floor - 0.18, -1.47 * bay, 2 * bay, 0.44, 3.06 * bay, lead)
    k.cyl(0, 2 * floor - 0.405, -1.39 * bay, 1.68, 1.68, 0.034, '#e5dfcf', 18)
  })
  // Rebuilt pyramidal lantern with a flat glazed head above the breakfast room.
  k.at(6.5 * bay, floor + 0.201, 6.5 * bay, 0, () => {
    const w = 3 * bay
    k.box(0, -0.09, 0, w, 0.24, w, lead)
    k.box(0, 0.37, 0, w - 0.73, 0.738, w - 0.73, lead)
    k.box(0, 0.75, 0, w - 0.95, 0.03, w - 0.95, 'glass:#718691')
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.box(0, 0.363, w / 2 - 0.18, w, 0.821, 0.055, lead, -0.47)
        k.box(-1.53, 0.773, 0, 0.047, 0.028, w - 0.88, bronze)
      })
  })
}

export default {
  id: 'w137029318',
  name: 'Harvey Court garden terraces',
  view: [-454, 222, -458, 197.4, 5.5],
  wall: gault,
  roof: lead,
  eaves: 10.92,
  roofRise: 0,
  mass(k, b) {
    const [a, c] = b.points
    k.at(a[0], 0, a[1], yawOf(a, c), () => {
      const block = (x: number, z: number, u: number, v: number, level: number) => {
        const low = level ? level * floor : -0.33
        const top = (level + 1) * floor
        k.box((x + u) / 2, (low + top) / 2, (z + v) / 2, u - x, top - low, v - z, level === 0 ? shadow : gault)
      }
      // Ground-floor screens close to the collision envelope. The deeper
      // colonnades open above them, on the first two landings.
      block(0.16, 0.16, 4 * bay, side, 0)
      block(4 * bay, 0.16, 7 * bay, 13 * bay, 0)
      block(7 * bay, 0.16, side - 0.16, 9 * bay, 0)
      block(7 * bay, 9 * bay, 13 * bay, 10 * bay, 0)
      block(7 * bay, 10 * bay, side - 0.16, side - 0.251, 0)
      k.box(7.5 * bay, floor + 0.008, 7.5 * bay, 7 * bay, 0.02, 7 * bay, 'flags:#d1c5b3')
      for (let level = 1; level <= 3; level++) {
        const recess = ((3 - level) * bay) / 2,
          inside = (5 - level) * bay
        const length = side - inside
        block(recess, recess, inside, side, level)
        block(inside, recess, length, inside, level)
        block(length, recess, side - recess, 9 * bay, level)
        block(7 * bay, 11 * bay, side, side - (level - 1) * bay, level)
        const y = level * floor
        k.at(inside, y, inside, 0, () => rooms(k, 5 + 2 * level, level))
        k.at(inside, y, side, Math.PI / 2, () => rooms(k, 10 + level, level))
        k.at(length, y, inside, -Math.PI / 2, () => rooms(k, 4 + level, level))
        k.at(7 * bay, y, side - (level - 1) * bay, 0, () => rooms(k, 8, level))
      }
      k.at(7 * bay, 0, side - 0.251, 0, () => rooms(k, 8, 0))
      k.at(side, 0, 0, Math.PI, () =>
        colonnade(k, {
          start: 0,
          end: 15,
          lights: [0.9, 2.2, 9.55, 13.8],
          entries: [2],
          fullLights: [],
          runs: [
            [6, 4],
            [8, 10],
          ],
        })
      )
      k.at(0, 0, 0, -Math.PI / 2, () =>
        colonnade(k, {
          start: 0,
          end: 15,
          lights: [0.9, 2.1, 3.4, 7.4, 14.5],
          entries: [1, 5, 6, 9, 10, 12, 13],
          fullLights: [2, 3, 11],
          runs: [
            [2, 4],
            [9, 7],
            [11, 13],
          ],
        })
      )
      k.at(side, 0, side, Math.PI / 2, () =>
        colonnade(k, {
          start: 6,
          end: 15,
          lights: [9.7, 13.9],
          entries: [9, 10, 11, 12, 13],
          fullLights: [],
          runs: [[8, 10]],
        })
      )
      // Fin walls enclose the ends of the portico and the west return.
      k.box(0.14, 1.5 * floor, side - 0.887, 0.28, 3 * floor, 1.82, gault)
      k.box((bay + 0.28) / 2, 1.5 * floor, side - 0.2, bay - 0.28, floor, 0.4, gault)
      k.box((bay / 2 + 0.28) / 2, 2.5 * floor, side - 0.2, bay / 2 - 0.28, floor, 0.4, gault)
      k.box(side - 0.19, 1.5 * floor, 9 * bay - 0.166, 0.38, 3 * floor, 0.38, gault)
      k.at(1.35 * bay, 0, side, 0, () => screen(k, 0, floor, 0, false))
      k.at(side, 0, 12.42 * bay, Math.PI / 2, () => screen(k, 0, floor, 0, false))
      for (let n = 2; n < 13; n++) {
        const x = (n + 0.5) * bay
        k.box(x, 4 * floor + 0.34, 1.33 * bay, bay - 0.08, 0.09, 1.36, bronze, 0.4)
        k.box(x, 4 * floor + 0.4, 1.33 * bay, bay - 0.17, 0.028, 1.3, 'glass:#304157', 0.4)
      }
      podium(k)
    })
    return true
  },
} satisfies BuildingDetail
