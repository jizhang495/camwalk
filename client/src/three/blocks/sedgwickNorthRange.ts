import type { Kit } from '../kit'
import { masonry, panel, sheet, type Point } from './botolphMasonry'
import { arch } from './clareOldCourt'
import { collegeGlazing } from './collegeGlazing'
import { lights, type Wall } from './downingLabs'

// The Sedgwick side of the Downing Site entrance and the north laboratory
// range. Distances run east from the party wall at p25 (right in wall space).
// Keith Edkins, Geograph 699009, and N Chadwick, 4838143. See w40900608.
const brick = 'mixedStock:#cfafa5:#ad9275:0.64'
const red = 'brick:#c29e8e:#9c785f:0.62'
const stone = 'portland:#e4c99f'
const worn = 'portland:#b49a79'
const shade = '#57473a'
const lead = 'metal:#676262'
const iron = 'enamel:#3d3836'
const white = '#e7e2d7'
const sides = [-1, 1]

// A blind stone arch at the library, then the narrower arched lights of
// the laboratory basement. Carry the soffit back to the glass or masonry.
function arcade(k: Kit, x: number, blind = false) {
  const r = blind ? 1.32 : 1.05
  const spring = blind ? 2.02 : 2.56
  const base = blind ? 0.31 : 0.64
  const z = blind ? 0.315 : 0.176
  const fill = blind ? 'mixedStock:#b69882:#987e63:0.54' : 'glass:#464441'
  const ring = blind ? 0.252 : 0.198
  const point = (i: number, edge: number, depth: number): Point => {
    const a = (Math.PI * i) / 14
    return [x + (r + edge) * Math.cos(a), spring + (r + edge) * Math.sin(a), depth]
  }
  for (let i = 0; i < 14; i++) {
    const a = point(i, 0, 0.02),
      b = point(i + 1, 0, 0.02)
    const p = point(i, 0, z),
      q = point(i + 1, 0, z)
    const u = point(i, ring, z),
      v = point(i + 1, ring, z)
    k.tri([x, spring, 0.02], a, b, fill)
    sheet(k, p, q, b, a, shade)
    sheet(k, p, u, v, q, blind ? stone : i % 3 ? red : 'brick:#b18f7f')
    sheet(k, u, point(i, ring, 0), point(i + 1, ring, 0), v, '#8e765a')
    if (blind) {
      for (const edge of [0, ring]) k.rod(...point(i, edge, z), ...point(i + 1, edge, z), 0.043, stone, 6)
      if (i) k.rod(...point(i, 0.03, z + 0.004), ...point(i, ring - 0.03, z + 0.004), 0.008, shade, 4)
    }
  }
  const h = spring - base
  panel(k, x, base + h / 2, 0.02, 2 * r, h, fill, 0.96, 0.66)
  k.box(x, spring + r + ring / 2, z, 0.229, 0.354, 0.135, stone)
  k.box(x, base - 0.103, z / 2, 2 * r + 0.58, 0.206, z + 0.18, worn)
  for (const s of sides) {
    const u = x + s * (r + ring / 2)
    k.box(u, base + h / 2, z / 2, ring, h, z, blind ? stone : red)
    k.box(u, spring, z / 2, ring + 0.187, 0.131, z + 0.142, stone)
    if (blind) {
      k.cyl(u, 1.192, z + 0.022, 0.091, 0.117, 1.563, stone, 10)
      k.box(u, 0.409, z / 2, 0.381, 0.242, z + 0.283, worn)
      k.box(u, 1.913, z / 2, 0.395, 0.087, z + 0.24, worn)
    }
  }
  if (blind) return
  for (let j = -3; j <= 3; j++) {
    const top = spring + r * Math.sqrt(1 - (j / 4) ** 2)
    panel(k, x + (j * r) / 4, (base + top) / 2, 0.041, j % 2 ? 0.024 : 0.047, top - base, iron)
  }
  for (const y of [1.12, 1.6, 2.08, spring, spring + 0.474])
    panel(k, x, y, 0.053, y > spring ? 1.87 : 2 * r, y === spring ? 0.078 : 0.032, iron)
}

// The three gated arches and their clock remain on w131636315. The two
// outer bays return onto the museum fronts at different eaves heights.
function endBay(k: Kit, x: number, h: number, west = false) {
  // The library cornice stops just short of p3. Run the western
  // courses back to it, without moving the shaft beside the last gate.
  const centre = west ? x - 0.115 : x,
    width = west ? 3.663 : 3.433
  k.box(centre, h / 2, 0.034, width - 0.049, h, 0.084, brick)
  k.at(x, 0, 0.076, 0, () => arcade(k, 0, true))
  for (const y of [3.967, 4.319, 4.44, 13.552, 14.319, 14.953])
    k.box(centre, y, 0.128, width, 0.128, 0.395, y === 4.44 || y > 14.9 ? lead : stone)
  k.box(centre, 13.947, 0.117, width - 0.052, 0.634, 0.257, worn)
  if (west) {
    // The museum roof meets the lower library cornice. The short light
    // in the arch infill is partly obscured by the crossing in Edkins.
    k.box(centre, 14.654, -0.279, width - 0.05, 0.567, 0.863, worn)
    k.box(centre, 4.142, 0.113, width, 0.228, 0.296, worn)
    for (const y of [7.61, 10.37]) k.box(centre, y, 0.061, width, 0.148, 0.096, stone)
    panel(k, x, 1.933, 0.112, 1.329, 1.148, 'glass:#464441')
    for (const y of [1.345, 2.516]) k.box(x, y, 0.183, 1.583, 0.112, 0.208, stone)
    for (const i of [-3, -1, 1, 3]) k.box(x + i * 0.222, 1.933, 0.147, 0.095, 1.09, 0.112, worn)
    for (const y of [1.74, 2.112]) panel(k, x, y, 0.126, 1.303, 0.026, iron)
  } else {
    // The round-headed dormer sits above the end bay, where the surveyed
    // roof steps up from the adjoining library to the laboratory range.
    k.box(
      x,
      (15 + h) / 2,
      0.242,
      3.385,
      0.096,
      Math.hypot(h - 15, 0.317),
      'slate:#bb9181',
      Math.atan2(h - 15, 0.317)
    )
    k.box(x, h - 0.43, 0.027, 1.689, 1.192, 0.878, white)
    panel(k, x, h - 0.425, 0.483, 1.489, 0.988, 'glass:#53616a')
    for (const s of sides) k.box(x + s * 0.25, h - 0.427, 0.501, 0.062, 1.038, 0.073, white)
    arch(k, x, h + 0.163, 0.467, 0.84, 0.407, 0.079, white, lead, false, 1.663)
  }
  const sill = 4.85,
    height = 8.28
  for (const side of [-1, 0, 1]) {
    const w = side ? 0.657 : 1.166
    const count = side ? 1 : 2
    k.at(x + side * 0.872, sill, side ? 0.289 : 0.444, side * 0.49, () => {
      collegeGlazing(k, 0, height / 2, 0, w, height, {
        style: 'leaded',
        seed: 15 + side,
        cols: count * 2,
        rows: 21,
        skyRows: 0,
      })
      for (let j = 0; j <= count; j++)
        k.box(w * (j / count - 0.5), height / 2, 0.039, 0.103, height, 0.172, stone)
      for (let j = 0; j <= 3; j++) k.box(0, (j * height) / 3, 0.036, w + 0.097, 0.124, 0.193, stone)
      k.box(0, -0.157, -0.178, w, 0.191, 0.597, worn)
      k.box(0, height + 0.177, -0.178, w, 0.201, 0.597, worn)
    })
  }
}

function turret(k: Kit, x: number, h: number, west = false) {
  const z = -0.542,
    radius = 1.129
  const ring = (y: number, r: number, height: number, finish: string) =>
    k.cyl(x, y, z, r, r, height, finish, 8, 0, Math.PI / 8)
  const crown = h + 0.16
  // Lay out the brick in metres around the octagon, starting at the rear.
  // Cylinder UVs would stretch one repeat over the whole circumference.
  const sideWidth = 2 * radius * Math.sin(Math.PI / 8)
  const point = (i: number, y: number): Point => {
    const a = ((i - 4.5) * Math.PI) / 4
    return [x + radius * Math.sin(a), y, z + radius * Math.cos(a)]
  }
  for (let i = 0; i < 8; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0)
    const at = (f: number, y: number): Point => [a[0] + (b[0] - a[0]) * f, y, a[2] + (b[2] - a[2]) * f]
    // Warmer brick on the edges of the western octagon. Keep the
    // courses aligned around the corner with the same metre UVs.
    const edges = west && i >= 3 && i <= 5 ? [0, 0.126, 0.874, 1] : [0, 1]
    for (let j = 1; j < edges.length; j++) {
      const l = edges[j - 1],
        r = edges[j],
        u = (i + l) * sideWidth,
        v = (i + r) * sideWidth,
        finish = r - l < 0.2 ? red : brick
      k.tri(at(l, 0), at(r, 0), at(r, crown), finish, [
        [u, 0],
        [v, 0],
        [v, crown],
      ])
      k.tri(at(l, 0), at(r, crown), at(l, crown), finish, [
        [u, 0],
        [v, crown],
        [u, crown],
      ])
    }
  }
  if (west) ring(0.071, 1.162, 0.412, worn)
  for (const y of [0.43, 2.009, 3.714, 4.354, 6.023, 8.718, 11.407, 13.396]) ring(y, 1.196, 0.33, stone)
  for (const y of [4.529, 13.659, crown]) ring(y, 1.301, 0.145, lead)
  for (const side of [-1, 0, 1]) {
    const a = (side * Math.PI) / 4
    k.at(x + 1.043 * Math.sin(a), 0, z + 1.043 * Math.cos(a), a, () => {
      // On the museum side only the street facet has small lights,
      // tucked under the two broad bands, with a projecting lip.
      if (!west || side === 0)
        for (const y of west ? [1.481, 8.183] : [1.45, 7.402]) {
          k.box(0, y, 0.022, 0.477, 0.77, 0.061, stone)
          panel(k, 0, y, 0.062, 0.252, 0.525, 'glass:#322f2b')
          if (west) {
            k.box(0, y - 0.306, 0.057, 0.554, 0.082, 0.153, worn)
            panel(k, 0, y, 0.073, 0.252, 0.032, iron)
          }
        }
      k.box(0, crown - 1.434, 0.03, 0.924, 2.622, 0.106, worn)
      panel(k, 0, crown - 1.401, 0.094, 0.574, 1.97, 'glass:#42494d')
      k.box(0, crown - 1.401, 0.132, 0.063, 1.97, 0.089, stone)
      k.box(0, crown - 1.401, 0.133, 0.598, 0.082, 0.092, stone)
    })
  }
  ring(crown + 0.158, 1.156, 0.223, worn)
  // Both views crop the western crown. Close the neck with a low cap
  // and keep the documented dome and vane on the Sedgwick side.
  if (west) {
    k.cyl(x, crown + 0.442, z, 0.211, 1.174, 0.387, lead, 8, 0, Math.PI / 8)
    return
  }
  k.ball(x, crown + 0.225, z, 1.206, 1.12, 1.206, 'metal:#97866d')
  k.cyl(x, crown + 1.444, z, 0.081, 0.278, 0.339, lead, 8)
  k.cyl(x, crown + 2.06, z, 0.025, 0.033, 1.638, iron, 6)
  k.ball(x, crown + 1.639, z, 0.123, 0.166, 0.123, lead)
  k.box(x - 0.279, crown + 2.669, z, 0.516, 0.163, 0.033, iron)
}

// MAA p3 is the west party wall of the Haddon arcade. Align the sill
// and head with the library, and the neck with the opposite turret.
export function haddonWest(k: Kit) {
  endBay(k, 1.832, 15.1, true)
  turret(k, 4.366, 16.4, true)
}

// White fronts with dark lead caps. From the west the red brick cheeks
// show between the frames and the main tiled roof.
function dormer(k: Kit, x: number, h: number) {
  k.box(x, h + 0.864, -1.624, 1.894, 1.814, 2.213, red)
  k.box(x, h + 0.927, -0.464, 1.981, 1.667, 0.161, white)
  panel(k, x, h + 0.927, -0.376, 1.713, 1.48, 'glass:#637078')
  for (const s of sides) k.box(x + s * 0.289, h + 0.927, -0.338, 0.077, 1.507, 0.112, white)
  k.box(x, h + 1.173, -0.341, 1.719, 0.066, 0.072, white)
  k.box(x, h + 1.768, -1.601, 2.123, 0.131, 2.629, lead)
}

// n1448453505 is a street door, separate from the museum steps inside
// the court. The leaves are in shadow in both photographs.
function doorway(k: Kit, x: number, h: number) {
  k.box(x, 1.744, 0.067, 2.287, 3.487, 0.112, '#452f28')
  for (const s of sides) {
    for (const y of [0.906, 2.42]) {
      k.box(x + s * 0.557, y, 0.132, 0.854, 1.236, 0.089, '#332621')
      panel(k, x + s * 0.557, y, 0.185, 0.754, 1.139, '#52392b')
    }
    const jamb = x + s * 1.324
    k.box(jamb, 1.787, 0.073, 0.424, 3.574, 0.375, stone)
    for (const y of [0.255, 3.416]) k.box(jamb, y, 0.124, 0.538, 0.286, 0.464, worn)
  }
  k.box(x, 3.729, 0.124, 3.396, 0.358, 0.544, shade)
  k.box(x, 3.982, 0.175, 3.602, 0.143, 0.695, stone)

  // Raised centre between the banks of dormers.
  const r = 2.351
  k.tri([x - r, h, 0.043], [x + r, h, 0.043], [x, h + 2.51, 0.043], brick)
  for (const s of sides) {
    k.box(
      x + (s * r) / 2,
      h + 1.255,
      -0.19,
      Math.hypot(r, 2.51),
      0.177,
      0.778,
      stone,
      0,
      0,
      -s * Math.atan2(2.51, r)
    )
    k.box(x + s * r, h + 0.407, 0.035, 0.371, 1.61, 0.321, worn)
    k.cyl(x + s * r, h + 1.384, 0.036, 0.061, 0.257, 0.436, stone, 8)
  }
  k.box(x, h + 1.673, -0.495, 1.123, 3.755, 1.131, red)
  k.box(x, h + 3.527, -0.495, 1.293, 0.172, 1.326, worn)
}

export function sedgwickNorth(k: Kit, w: number, h: number) {
  // The survey keeps p26 on the straight wall. Its distance from p25
  // fixes the centre. Four bays west and six east are estimates.
  const start = 5.184
  const length = w - start
  const gate = length / 2 - (28.47 - start)
  const west = (length / 2 - gate) / 4.5,
    east = (length / 2 + gate) / 6.5
  k.at(-start / 2, 0, 0.184, 0, () => {
    const wall: Wall = { k, w: length, base: 0, grade: () => 0, holes: [], stone: 'portland:#c3a782' }
    for (let i = -6; i <= 4; i++) {
      const x = gate + i * (i < 0 ? east : west)
      if (i) {
        arcade(k, x)
        dormer(k, x, h)
      } else doorway(k, x, h)
      // The tall paired openings need clear glass past the stone mullion
      // even when seen at a grazing angle from the pedestrian crossing.
      lights(wall, x, 2.831, 4.98, 11.263, 2)
      lights(wall, x, 2.781, 12.153, h - 0.671, 3)
      if (i < 4) {
        const u = x + (i < 0 ? east : west) / 2
        k.box(u, 7.923, 0.017, 0.491, 6.886, 0.214, brick)
        k.box(u, 4.841, 0.055, 0.592, 0.412, 0.297, stone)
        if (i % 3 === 0) {
          k.cyl(u, h / 2, 0.253, 0.069, 0.069, h, iron, 8)
          for (const y of [1.72, 5.31, 9.802, 14.297]) k.box(u, y, 0.14, 0.248, 0.047, 0.265, iron)
        }
      }
    }
    masonry(k, length, 0, h, brick, wall.holes, '#917a5b')
    for (const y of [4.372, 11.622, h - 0.287]) {
      k.box(0, y, 0.049, length, 0.232, 0.311, stone)
      k.box(0, y + 0.151, 0.091, length, 0.087, 0.357, lead)
    }
    const edge = -length / 2
    k.box(edge, h / 2, -0.095, 0.067, h, 0.203, worn)
    for (const s of sides) {
      const width = length / 2 - s * gate - 1.54
      k.box((s * (length - width)) / 2, 0.143, 0.01, width, 0.438, 0.216, worn)
    }
  })
  endBay(k, w / 2 - 1.832, h)
  turret(k, w / 2 - 4.366, h)
}
