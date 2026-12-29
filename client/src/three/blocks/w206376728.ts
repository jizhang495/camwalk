import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { face } from '../regional/trumpingtonRowParts'
import { masonry, opening, panel, stroke, trim, type Point } from './botolphMasonry'
import { entrance, gableLights, gardenLight, kStock as brick } from './kLawn'
import type { BuildingDetail } from './types'
import { door, gutter, hip, light, pitch, range, shutters } from './westRoadVillas'

// No. 1 West Road. In the 2007 view the porch had a flat lintel. Use the
// later arch and green door in the March 2022 garden view.
// https://www.cambridge2000.com/cambridge2000/html/2007/P60120435e.html
// https://commons.wikimedia.org/wiki/File:K_Block,_Gonville_%26_Caius,_West_Road,_Cambridge.jpg
const coal = '#27282d'
const lead = 'metal:#899297',
  capping = 'metal:#c4c2b8',
  slate = 'slate:#8d8b8a',
  copper = 'metal:#79a997'
const turn = Math.PI / 2

// Close the solid returns where the garden faces are cut out for windows.
function sideWall(k: Kit, x: number, z: number, u: number, v: number, top: number, low = -0.76) {
  face(k, [x, z], [u, v], (w) => panel(k, w / 2, (top + low) / 2, 0, w, top - low, brick))
}

// Warm buff terminals and stepped caps. Keep the previous overall stack
// heights, including the pots, and the positions where they meet the slate.
function chimney(k: Kit, x: number, z: number, base: number, top: number, w: number) {
  const cap = top - 0.283
  k.box(x, (base + cap) / 2, z, w, cap - base, 0.691, brick)
  k.box(x, cap - 0.217, z, w + 0.105, 0.092, 0.78, brick)
  k.box(x, cap - 0.074, z, w + 0.182, 0.148, 0.854, 'honedStone:#9f937d')
  k.box(x, cap + 0.143, z, 0.373, 0.28, 0.368, 'honedStone:#dfc58f')
}

function dormer(k: Kit, x: number, pair: boolean) {
  const w = pair ? 2.88 : 1.49
  // Pale, deeply framed lights between darker lead cheeks. The sides
  // meet the slates behind the small apron beneath the sill.
  k.at(x, 0, -1.979, 0, () => {
    const lights = (pair ? [-0.68, 0.68] : [0]).map((u) => opening(u, 1.195, 7.78, 8.91, 0.115))
    masonry(k, w, 7.57, 8.98, trim, lights, '#948979')
    for (const side of [-1, 1]) k.box(side * (w / 2 - 0.036), 8.27, -1.394, 0.072, 1.42, 2.78, lead)
    k.box(0, 8.998, -1.384, w + 0.16, 0.069, 3.08, gutter)
    k.box(0, 9.056, -1.384, w + 0.19, 0.066, 3.11, capping)
    k.box(0, 7.636, 0.088, w + 0.108, 0.054, 0.213, lead, 0.504)
    for (const o of lights) gardenLight(k, o, Math.round(x + o.x), 4, 3, true)
  })
}

// A full-height polygonal bay each side of the verandah, below its own
// shallow lead-ribbed cap. Keep the fronts within the mapped garden line.
function cant(k: Kit, x: number) {
  const peak: Point = [x, 8.14, -1.22]
  // Carry the metal edge out over the shutters on both angled returns.
  // The face of the masonry stays on the original garden line.
  const edge = (u: number, z: number): Point => [x + u * 1.066, 7, z + 0.16]
  const front = (u: number, z: number, v: number, q: number) => {
    const width = Math.hypot(u - v, z - q)
    k.at(x + (u + v) / 2, 0, (z + q) / 2, Math.atan2(z - q, v - u), () => {
      const bottom = opening(0, 1.11, 0.458, 2.94),
        upper = opening(0, 1.09, 4.34, 6.31)
      masonry(k, width, -0.76, 7, brick, [bottom, upper], brick)
      k.box(0, 6.926, 0.046, width + 0.17, 0.15, 0.346, gutter)
      k.box(0, 6.816, 0.016, width + 0.069, 0.074, 0.207, 'honedStone:#bfae93')
      k.box(0, 4.239, 0, width + 0.032, 0.08, 0.179, 'stone:#c5b79b')
      gardenLight(k, bottom, Math.round(x + u), 3, 5)
      gardenLight(k, upper, Math.round(x + v + 2) % 5)
      for (const [a, b] of [
        [0.45, 2.939],
        [4.331, 6.322],
      ])
        shutters(k, 0, a, b, 0.61, 0.414, coal)
    })
    const a = edge(u, z),
      b = edge(v, q)
    k.tri(a, b, peak, slate)
    k.rod(...a, ...b, 0.038, capping, 6)
    k.rod(...a, ...peak, 0.047, capping, 6)
    if (v === 2.85) k.rod(...b, ...peak, 0.047, capping, 6)
  }
  front(-2.85, -1.1, -1.08, 0.039)
  front(-1.08, 0.039, 1.08, 0.039)
  front(1.08, 0.039, 2.85, -1.1)
  k.tri(edge(2.85, -1.1), [x, 7, -3.85], peak, slate)
  k.tri([x, 7, -3.85], edge(-2.85, -1.1), peak, slate)
}

// Tall sashes flank a blocked light. The two-stage canopy
// projects over the steps and slender diamond-braced iron standards.
function verandah(k: Kit) {
  const upper = [-4.885, -1.693, 1.693, 4.885].map((x) => opening(x, 1.285, 4.32, 6.29))
  const lower = [-5.739, -3.909, -1.24, 2.98, 5.439].map((x) => opening(x, 1.29, 0.38, 3.073))
  const blocked = opening(0.875, 1.291, 0.36, 3.073, 0.079)
  masonry(k, 13.71, -0.76, 7, brick, [...upper, ...lower, blocked], brick)
  for (const [i, o] of upper.entries()) {
    gardenLight(k, o, i + 2)
    shutters(k, o.x, 4.311, 6.31, 0.708, 0.566, coal)
  }
  for (const [i, o] of lower.entries()) gardenLight(k, o, i + 7, 3, 5)
  panel(
    k,
    blocked.x,
    (blocked.sill + blocked.head) / 2,
    -blocked.depth,
    blocked.w,
    blocked.head - blocked.sill,
    'stock:#e4d4b2'
  )
  k.box(0, 4.235, 0.049, 13.6, 0.077, 0.185, 'stone:#c5b79b')
  // Raised stone flags below the standards. The nosing is 14 cm beyond
  // the mapped line. Return the darker base course down to the falling lawn.
  k.box(0, -0.186, 0.496, 13.758, 0.925, 1.214, 'stone:#baad97')
  k.box(0, 0.312, 0.552, 13.842, 0.097, 1.376, 'flags:#e6dcc4')
  k.box(0, 0.241, 1.101, 13.798, 0.049, 0.106, 'honedStone:#bda987')
  // Low slatted bench against the blocked opening in the 2022 photograph.
  k.at(0.875, 0.36, 0.438, 0, () => {
    const oak = 'weatheredOak:#bc966b'
    k.box(0, 0.432, 0, 1.718, 0.067, 0.493, oak)
    k.box(0, 0.873, -0.193, 1.719, 0.094, 0.063, oak)
    for (const side of [-1, 1]) {
      k.box(side * 0.747, 0.461, -0.196, 0.064, 0.914, 0.064, oak)
      k.box(side * 0.747, 0.211, 0.201, 0.064, 0.423, 0.064, oak)
    }
    for (let i = -5; i <= 5; i++) panel(k, i * 0.127, 0.649, -0.18, 0.072, 0.406, oak)
  })
  // Fold the copper at the change of pitch. Each standing seam follows
  // both slopes down to the rolled edge of the gutter.
  for (const [a, b, c, d] of [
    [3.855, 0, 3.574, 0.324],
    [3.574, 0.324, 3.178, 1.368],
  ]) {
    const angle = Math.atan2(a - c, d - b)
    const length = Math.hypot(a - c, d - b)
    const y = (a + c) / 2,
      z = (b + d) / 2
    k.box(0.76, y, z, 12.41, 0.068, length, copper, angle)
    for (let i = 0; i <= 10; i++)
      k.box(-5.4 + i * 1.232, y + 0.052, z + 0.016, 0.039, 0.049, length, 'metal:#9bbfac', angle)
  }
  k.box(0.76, 3.592, 0.341, 12.418, 0.066, 0.054, 'metal:#7cad97')
  k.box(0.76, 3.177, 1.368, 12.56, 0.105, 0.139, gutter)
  k.rod(-5.52, 3.201, 1.437, 7.04, 3.201, 1.437, 0.041, 'metal:#82a893', 6)
  for (const x of [-5.227, -3.051, 0.028, 2.047, 4.243, 6.721]) {
    k.box(x, 0.395, 1.135, 0.291, 0.072, 0.204, gutter)
    k.box(x, 0.493, 1.135, 0.228, 0.129, 0.124, 'enamel:#40443f')
    k.box(x, 3.146, 1.226, 0.256, 0.128, 0.339, gutter)
    for (const side of [-1, 1]) {
      k.box(x + side * 0.093, 1.791, 1.135, 0.046, 2.78, 0.066, gutter)
      for (let i = 0; i < 9; i++) {
        const bottom = 0.554 + i * 0.282
        stroke(k, x + side * 0.094, bottom, x - side * 0.094, bottom + 0.282, 1.172, 0.025, 'enamel:#65665e')
      }
    }
  }
}

function westWing(k: Kit) {
  sideWall(k, -9.7, -7.19, -9.7, 0.85, 6.92)
  sideWall(k, -5.12, 0.85, -5.12, -7.19, 6.92)
  sideWall(k, -5.12, -7.19, -6.935, -7.19, 6.92)
  sideWall(k, -6.935, -7.19, -9.7, -7.19, 6.92, 5.964)
  const roof = 9.53
  for (const side of [-1, 1]) {
    k.at(-7.41, 0, side > 0 ? 0.85 : -7.19, side > 0 ? 0 : Math.PI, () => {
      k.tri([-2.29, 6.92, 0], [2.29, 6.92, 0], [0, roof, 0], brick)
    })
    k.box(-7.41 + side * 1.163, 8.197, -3.17, 3.566, 0.116, 8.37, pitch, 0, 0, -side * 0.851)
  }
  k.at(-7.41, 0, 0.85, 0, () => gableLights(k))
  // Only the exposed corner of the link needs end and rear walls.
  sideWall(k, -5.12, -7.46, -5.12, -7.19, 6.85)
  sideWall(k, -3.3, -7.46, -5.12, -7.46, 6.85)
  k.box(-2.56, 6.858, -4.524, 5.28, 0.159, 6.012, lead)
  k.at(-2.56, 0, -1.59, 0, () => entrance(k))
  for (const x of [-5.062, -0.478]) chimney(k, x, -1.968, 6.6, 10.743, 0.789)
  chimney(k, -4.833, -5.812, 6.52, 9.846, 0.737)
}

function road(k: Kit) {
  range(k, 17.472, -13.834, 25.11, -11.82, 7, brick)
  range(k, -3.3, -13.89, 6.2, -7.46, 6.929, brick)
  range(k, -11.073, -16.96, -6.935, -7.19, 5.964, brick)
  hip(k, 17.31, -14.003, 25.23, -7.581, 7.006, 9.35)
  hip(k, -3.42, -14.051, 6.314, -7.23, 6.95, 9.22)
  hip(k, -11.25, -17.146, -6.775, -7.092, 6.001, 7.514)
  for (const [x, z, w, bays] of [
    [21.29, -13.834, 7.638, 3],
    [11.83, -11.82, 11.27, 4],
    [1.45, -13.89, 9.501, 3],
    [-9, -16.96, 4.138, 2],
  ]) {
    k.at(x, 0, z, Math.PI, () => {
      const smaller = x < 0
      for (let i = 0; i < bays; i++) {
        const u = ((i + 0.5 - bays / 2) * w) / bays
        if (i === 1 && bays === 4) door(k, u, 0.043, 1.238, '#2d4d44')
        else light(k, u, 0.808, smaller ? 2.59 : 3.028, smaller ? 0.943 : 1.249, 3, 4, 2)
        light(k, u, smaller ? 3.526 : 4.223, smaller ? 5.195 : 6.118, smaller ? 0.95 : 1.193, 3, 4, 2)
      }
      k.box(w / 2 - 0.212, 3.172, 0.041, 0.079, smaller ? 5.681 : 7.35, 0.085, gutter)
    })
  }
  k.at(25.11, 0, -1.1, turn, () => {
    for (const x of [2.33, 5.981, 10.87]) {
      light(k, x, 0.931, 2.9, 1.22, 3, 4, 2)
      light(k, x, 4.29, 6.19, 1.22, 3, 4, 2)
    }
  })
  k.at(-9.7, 0, -7.19, -turn, () => {
    for (const x of [1.293, 3.973, 6.534]) {
      light(k, x, 1.27, 3.005, 1.087, 3, 4, 2)
      light(k, x, 4.43, 5.931, 1.055, 3, 4, 2)
    }
  })
  k.at(-11.073, 0, -16.96, -turn, () => {
    for (const x of [1.641, 4.907, 8.129]) {
      light(k, x, 1.02, 2.63, 1.034, 2, 3, 2)
      light(k, x, 3.59, 5.183, 1.034, 2, 3, 2)
    }
  })
  k.at(-6.935, 0, -7.46, turn, () => {
    door(k, 1.47, 0.264, 0.973, '#43534f')
    for (const x of [4.55, 7.97]) light(k, x, 3.421, 5.156, 0.956, 2, 3, 2)
  })
}

export default {
  id: 'w206376728',
  name: 'K Block garden bays',
  view: [-406.821, 167.691, -410.389, 144.642, 4.264],
  wall: brick,
  roof: slate,
  eaves: 7,
  roofRise: 3.1,
  mass(k, b) {
    const a = b.points[5]
    k.at(a[0], 0, a[1], yawOf(a, b.points[7]), () => {
      sideWall(k, 0, -7.46, 0, -1.1, 7)
      sideWall(k, 25.11, -1.1, 25.11, -11.82, 7)
      sideWall(k, 17.472, -11.82, 6.2, -11.82, 7)
      hip(k, -0.17, -11.99, 25.263, -0.9, 7, 10.1, gutter, slate)
      for (const [eave, ridge] of [
        [-0.17, 5.375],
        [25.263, 19.718],
      ])
        k.rod(eave, 7, -0.9, ridge, 10.07, -6.445, 0.062, capping, 6)
      for (const x of [2.85, 22.26]) cant(k, x)
      k.at(12.555, 0, -1.1, 0, () => verandah(k))
      for (const x of [7.26, 12.571, 17.303]) dormer(k, x, x !== 12.571)
      for (const x of [5.98, 19.131]) k.box(x, 3.356, -0.986, 0.102, 7.314, 0.096, gutter)
      k.rod(5.808, 0, -0.973, 5.808, 6.559, -0.973, 0.047, gutter, 6)
      k.rod(5.808, 6.559, -0.973, 5.566, 6.886, -0.968, 0.047, gutter, 6)
      for (const y of [0.77, 2.89, 4.33, 6.355]) k.box(5.887, y, -1.007, 0.309, 0.054, 0.197, 'enamel:#414440')
      chimney(k, 12.411, -3.32, 8.044, 11.681, 2.295)
      chimney(k, 7.011, -7.409, 8.25, 10.808, 0.667)
      chimney(k, 21.483, -6.435, 8.37, 10.994, 1.074)
      westWing(k)
      road(k)
    })
    return true
  },
} satisfies BuildingDetail
