import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'

// Nevile's two cloisters meet Wren's orders at the west end. The eastern
// ends stop short of the terrace. Dimensions taken from the scale on the
// Essex half of Willis and Clark's fig. 28, adjusted to the two plans.
// https://commons.wikimedia.org/wiki/File:Trinity_College_Nevile%27s_Court_Willis_1886.jpg
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Trinity_College_Neviles_Court.jpg
export const ketton = 'portland:#dbbc91'
export const ashlar = 'portland:#e4cfad'
export const slate = 'slate:#99a2ac'
export const lead = 'metal:#464341'
export const eaves = 11.1
const cornice = 'portland:#c4a47e'
const light = '#ecdaba'
const iron = 'metal:#292521'
type Point = [number, number, number]

export function along(k: Kit, a: Vec2, b: Vec2, draw: (width: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => draw(length(a, b)))
}

// Rings start with the left jamb as seen from outside. At the cloisters
// the separate arcade supplies the first wall and its own stepped plinth.
export function range(k: Kit, site: Feature, corners: Vec2[], h: number, wall: string, omit: number[]) {
  const level = foundationLevel(site)
  for (let i = 0; i < corners.length; i++) {
    if (omit.includes(i)) continue
    const a = corners[i],
      b = corners[(i + 1) % corners.length]
    const base = k.scope === 'building' ? -0.13 : wallFooting(a, b, level, -0.13)
    // Butt the adjoining brick and stone faces at the annexe corner.
    along(k, a, b, (w) => k.box(w / 2, (h + base) / 2, -0.09, w, h - base, 0.18, wall))
  }
  const top = (i: number): Point => [corners[i][0], h - 0.01, corners[i][1]]
  const plan = corners.map((p) => new Vector2(...p))
  for (const [a, b, c] of ShapeUtils.triangulateShape(plan, [])) k.tri(top(a), top(c), top(b), 'metal:#807e78')
}

// A straight slate ridge behind the balustrade. Close both ends even
// where the neighbouring staircase or parapet conceals the gable.
export function ridge(k: Kit, width: number, depth: number, h: number, rise: number) {
  const slope = Math.hypot(depth / 2, rise)
  for (const s of [-1, 1]) {
    k.box(
      width / 2,
      h + rise / 2 - 0.04,
      -depth / 2 + (s * depth) / 4,
      width + 0.126,
      0.114,
      slope,
      slate,
      s * Math.atan2(rise, depth / 2)
    )
    const x = s < 0 ? 0 : width
    const z = s < 0 ? 0 : -depth
    k.tri([x, h - 0.05, z], [x, h + rise, -depth / 2], [x, h - 0.05, -depth - z], ashlar, [
      [0, 0],
      [depth / 2, rise],
      [depth, 0],
    ])
  }
  k.box(width / 2, h + rise, -depth / 2, width + 0.154, 0.123, 0.19, lead)
}

// Keep the stone mullions and sill in relief. The fine white casement
// bars need only two triangles each, including the paired meeting stiles.
export function lights(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  n: number,
  trim: string,
  transom = true
) {
  const paint = '#f3edde'
  const step = w / n
  panel(k, x, y, 0.018, w + 0.148, h + 0.115, '#554333')
  panel(k, x, y, 0.034, w, h, x % 5 < 2 ? 'glass:#3e4c56' : 'glass:#50606a')
  for (let i = 0; i <= n; i++) {
    const u = x - w / 2 + i * step
    k.box(u, y, 0.063, 0.089, h + 0.026, 0.126, trim)
    panel(k, u, y, 0.058, 0.154, h, paint)
    if (i < n) panel(k, u + step / 2, y, 0.054, 0.036, h, paint)
  }
  const panes = transom ? 5 : 3
  for (let j = 1; j < panes; j++) {
    const v = y + h * (j / panes - 0.5)
    if (transom && j === 3) k.box(x, v, 0.09, w + 0.094, 0.107, 0.119, trim)
    else panel(k, x, v, 0.055, w, 0.035, paint)
  }
  k.box(x, y - h / 2 - 0.067, 0.055, w + 0.19, 0.134, 0.241, ashlar)
  k.box(x, y + h / 2 + 0.052, 0.035, w + 0.19, 0.104, 0.138, trim)
}

function shaft(k: Kit, x: number, floor: number) {
  const neck = 2.63
  k.box(x, floor + 0.101, -0.112, 0.68, 0.202, 0.68, cornice)
  k.cyl(x, floor + 0.255, -0.112, 0.274, 0.31, 0.108, ashlar, 10)
  k.cyl(x, (floor + 0.309 + neck) / 2, -0.112, 0.172, 0.206, neck - floor - 0.309, ketton, 10)
  k.cyl(x, neck + 0.058, -0.112, 0.276, 0.187, 0.12, ashlar, 10)
  k.box(x, 2.789, -0.112, 0.591, 0.084, 0.585, cornice)
  // The spandrels carry narrow pendants above the column heads.
  k.box(x, 3.832, 0.067, 0.102, 0.643, 0.153, cornice)
  k.box(x, 4.067, 0.082, 0.212, 0.102, 0.17, ashlar)
}

// Intrados, stepped face and the masonry above the round head. Keeping
// the same angular vertices on all three surfaces closes the reveal.
function roundHead(k: Kit, x: number, half: number) {
  const r = half - 0.164
  const spring = 2.83
  const n = 12
  function point(i: number, radius: number, z: number): Point {
    const a = (Math.PI * i) / n
    return [x + radius * Math.cos(a), spring + radius * Math.sin(a), z]
  }
  const cap = (p: Point): Point => [p[0], 4.429, 0]
  for (let i = 0; i < n; i++) {
    const a = point(i, r, 0.091),
      b = point(i + 1, r, 0.091)
    const c = point(i, half, 0),
      d = point(i + 1, half, 0)
    const e = point(i, r, -0.385),
      f = point(i + 1, r, -0.385)
    const u = (i * Math.PI * r) / n,
      v = ((i + 1) * Math.PI * r) / n
    k.tri(a, b, e, cornice, [
      [u, 0],
      [v, 0],
      [u, 0.476],
    ])
    k.tri(e, b, f, cornice, [
      [u, 0.476],
      [v, 0],
      [v, 0.476],
    ])
    k.tri(a, c, b, ashlar)
    k.tri(b, c, d, ashlar)
    k.tri(c, cap(c), d, ketton)
    k.tri(d, cap(c), cap(d), ketton)
  }
  k.box(x, spring + r + 0.069, 0.015, 0.224, 0.26, 0.241, ashlar)
}

function parapet(k: Kit, x: number, pitch: number) {
  k.box(x, 11.668, -0.043, 0.448, 0.976, 0.366, ashlar)
  // Curved silhouettes between the long coping and the continuous foot.
  // Both halves meet at a raised arris so these still read in raking light.
  const step = (pitch - 0.429) / 11
  for (let i = 0; i < 11; i++) {
    const u = x + 0.2145 + (i + 0.5) * step
    const foot: Point = [u, 11.487, 0.072],
      top: Point = [u, 12.063, 0.072]
    for (const s of [-1, 1]) {
      const a: Point = [u + s * 0.087, 11.487, -0.033]
      const b: Point = [u + s * 0.044, 11.817, -0.033]
      const c: Point = [u + s * 0.082, 12.063, -0.033]
      if (s > 0) {
        k.tri(foot, a, b, light)
        k.tri(foot, b, top, light)
        k.tri(top, b, c, light)
      } else {
        k.tri(foot, b, a, light)
        k.tri(foot, top, b, light)
        k.tri(top, c, b, light)
      }
    }
  }
}

function stairDoor(k: Kit, x: number, floor: number, painted: boolean) {
  const y = floor + 1.113
  const wood = painted ? '#c8bfa8' : '#493326'
  k.box(x, y + 0.04, 0.043, 1.435, 2.322, 0.114, '#423326')
  panel(k, x, y, 0.115, 1.194, 2.219, wood)
  for (const side of [-1, 1]) {
    for (const row of [-1, 1]) {
      panel(k, x + side * 0.285, y + row * 0.519, 0.124, 0.441, 0.873, painted ? '#9d9583' : '#32241c')
    }
  }
  k.box(x, y + 1.274, 0.047, 1.611, 0.131, 0.222, cornice)
  k.box(x + 0.45, y, 0.158, 0.129, 0.061, 0.108, lead)
}

// Five sets of four arches. Square piers, rainwater heads and paired
// half-columns mark each break. The Wren and the Hall own the end walls.
// Both footprints are solid in the walk. The steps terminate in a
// shallow, closed-backed gallery.
export function arcade(k: Kit, w: number, floor: number, doors: number[]) {
  const mid = w / 2,
    depth = 1.91
  k.box(mid, (floor - 0.39) / 2, -0.87, w, floor + 0.39, 2.018, 'flags:#d5c9b5')
  k.box(mid, floor - 0.125, 0.121, w, 0.2, 0.192, cornice)
  k.box(mid, 2.16, -depth, w, 4.62, 0.17, 'plaster:#9c917c')
  for (const x of [0.059, w - 0.059]) k.box(x, 2.17, -0.939, 0.118, 4.599, 1.938, cornice)
  k.at(0, 0, -depth + 0.086, 0, () => doors.forEach((x, i) => stairDoor(k, x, floor, i === 2)))
  k.box(mid, 6.303, -1, w, 3.748, 2, ketton)
  k.box(mid, 9.638, -0.134, w, 2.924, 0.268, 'portland:#efdbb8')
  for (const y of [4.47, 8.127, 11.1]) {
    k.box(mid, y - 0.089, 0.041, w + 0.037, 0.122, 0.213, cornice)
    k.box(mid, y + 0.029, 0.092, w + 0.082, 0.142, 0.318, ashlar)
    k.box(mid, y + 0.131, 0.141, w + 0.098, 0.058, 0.283, lead)
  }
  k.box(mid, 11.348, -0.097, w, 0.347, 0.319, ashlar)
  k.box(mid, 12.11, -0.04, w, 0.114, 0.425, ashlar)
  k.box(mid, 12.195, -0.039, w, 0.056, 0.457, lead)

  const pier = 0.738,
    span = (w - pier) / 5,
    step = (span - pier) / 4
  for (let i = 0; i <= 5; i++) {
    const u = pier / 2 + i * span
    k.box(u, 2.283, -0.233, pier, 4.414, 0.609, ketton)
    k.box(u, floor + 0.092, -0.205, pier + 0.08, 0.196, 0.679, ashlar)
    k.box(u, 2.788, -0.164, pier + 0.078, 0.116, 0.643, ashlar)
    k.box(u, 8.342, 0.019, pier, 7.617, 0.177, ashlar)
    panel(k, u, 6.292, 0.123, 0.389, 2.771, cornice)
    panel(k, u, 9.702, 0.123, 0.389, 2.144, 'portland:#dbc6a4')
    const pipe = u + (i === 5 ? -1 : 1) * 0.367
    k.cyl(pipe, (11.147 + floor) / 2, 0.179, 0.063, 0.063, 11.147 - floor, iron, 8)
    k.box(pipe, 10.941, 0.157, 0.244, 0.271, 0.253, iron)
    if (i === 5) break
    const left = u + pier / 2
    for (let j = 0; j <= 4; j++) {
      const x = left + j * step
      shaft(k, x, floor)
      if (j === 4) break
      const centre = x + step / 2
      roundHead(k, centre, step / 2)
      lights(k, centre, 6.574, 1.75, 2.066, 3, cornice)
      lights(k, centre, 9.943, 1.745, 1.343, 3, ashlar, false)
      parapet(k, x, step)
    }
  }
}
