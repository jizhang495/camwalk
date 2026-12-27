import type { Kit } from '../kit'
import { deck, onWall } from '../regional/matthewSchoolParts'
import type { BuildingDetail } from './types'
import { doubleDoor, lettering, panel } from './aruCourt'

// Coslett courtyard, as photographed before the Creative Quarter project.
// https://commons.wikimedia.org/wiki/File:Webb_Building,_Anglia_Ruskin,_21_June,_2013.jpg
const wall = 'brick:#9a6350',
  white = 'enamel:#efe8da',
  blue = 'enamel:#273248',
  top = 6.1
type Point = [number, number, number]

// The fanlights are independent of the windows. Even the low doors have
// the same round head, brick arch and intersecting curved glazing bars.
function fanlight(k: Kit, x: number) {
  const line = 4.18,
    r = 0.894,
    rise = 0.746
  const point = (i: number, grow: number, z: number): Point => {
    const a = (i * Math.PI) / 12
    return [x + (r + grow) * Math.cos(a), line + (rise + grow) * Math.sin(a), z]
  }
  const strip = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  for (let i = 0; i < 12; i++) {
    const a = point(i, 0.055, 0.116),
      b = point(i + 1, 0.055, 0.116)
    const brick = i % 3 === 0 ? '#a66d55' : i % 3 === 1 ? '#865341' : '#9a6048'
    strip(a, point(i, 0.27, 0.116), point(i + 1, 0.27, 0.116), b, brick)
    strip(point(i, 0.27, 0.116), point(i, 0.27, 0), point(i + 1, 0.27, 0), point(i + 1, 0.27, 0.116), brick)
    strip(point(i, 0.055, 0.024), a, b, point(i + 1, 0.055, 0.024), '#593c33')
    k.tri([x, line, 0.035], point(i, 0.065, 0.035), point(i + 1, 0.065, 0.035), 'glass:#37424b')
    strip(
      point(i, -0.022, 0.092),
      point(i, 0.062, 0.092),
      point(i + 1, 0.062, 0.092),
      point(i + 1, -0.022, 0.092),
      white
    )
  }
  // Three stems divide into six bows. Each ends on the elliptical frame.
  for (const stem of [-0.445, 0, 0.445])
    for (const s of [-1, 1]) {
      const end = stem + s * 0.348,
        h = rise * Math.sqrt(1 - (end / r) ** 2)
      const pt = (t: number, d: number): Point => [
        x + stem + s * 0.348 * t ** 1.75 + d,
        line + h * t,
        0.074 + s * 0.006,
      ]
      for (let j = 0; j < 5; j++) {
        const a = j / 5,
          b = (j + 1) / 5
        strip(pt(a, -0.019), pt(a, 0.019), pt(b, 0.019), pt(b, -0.019), white)
      }
    }
  k.box(x, line - 0.012, 0.069, 1.91, 0.071, 0.15, white)
  k.box(x, line - 0.194, 0.017, 2.01, 0.237, 0.11, 'brick:#85503c')
}

function studio(k: Kit, x: number, shade: number) {
  const tint = ['glass:#414548', 'glass:#544e49', 'glass:#394348', 'glass:#4b5154']
  k.box(x, 2.15, 0.009, 1.92, 3.415, 0.059, '#493832')
  for (const s of [-1, 1]) {
    panel(k, x + s * 0.45, 0.55, 0.05, 0.868, 3.21, tint[(shade + 1 + s) % 4])
    k.box(x + s * 0.941, 2.15, 0.06, 0.091, 3.44, 0.153, 'brick:#734435')
    k.box(x + s * 0.879, 2.15, 0.081, 0.071, 3.32, 0.092, white)
    k.box(x + s * 0.445, 2.15, 0.086, 0.029, 3.26, 0.06, white)
  }
  k.box(x, 2.15, 0.083, 0.132, 3.32, 0.101, white)
  for (const y of [1.07, 1.59, 2.11, 3.19]) k.box(x, y, 0.091, 1.74, 0.029, 0.065, white)
  for (const y of [0.51, 2.64, 3.8]) k.box(x, y, 0.101, 1.83, 0.103, 0.096, white)
  k.box(x, 0.415, 0.091, 1.984, 0.087, 0.226, 'stone:#b7a092')
}

function sideDoor(k: Kit, x: number, y: number) {
  k.box(x, y + 1.197, 0.042, 1.77, 2.405, 0.104, white)
  k.box(x, y + 1.2, 0.106, 0.041, 2.4, 0.043, '#89796d')
  for (const s of [-1, 1]) {
    panel(k, x + s * 0.425, y + 0.42, 0.101, 0.614, 1.543, 'glass:#393736')
    k.box(x + s * 0.425, y + 1.2, 0.116, 0.064, 1.57, 0.05, white)
    for (let i = 1; i < 5; i++) k.box(x + s * 0.425, y + 0.42 + 0.308 * i, 0.135, 0.64, 0.048, 0.034, white)
  }
  k.box(x, y + 2.55, 0.057, 1.84, 0.29, 0.182, white)
  k.box(x, y + 2.761, 0.11, 2.05, 0.113, 0.331, white)
  k.box(x, y + 0.008, 0.084, 1.88, 0.097, 0.296, 'stone:#998d83')
}

function court(k: Kit, w: number, ground: (x: number) => number) {
  const centres = [1.97, 5.11, 8.03, 10.95, 13.87, 16.79]
  for (const [j, x] of centres.entries()) {
    fanlight(k, x)
    if (j === 0) sideDoor(k, x, ground(x))
    else if (j === 3) {
      doubleDoor(k, x, ground(x), 1.564, white, true)
      for (const s of [-1, 1]) {
        k.box(x + s * 0.478, 1.246, 0.113, 0.042, 2.151, 0.063, white)
        k.box(x + s * 1.132, 3.025, 0.079, 0.18, 0.472, 0.199, 'metal:#5b4840')
      }
      k.box(x, 2.397, 0.071, 1.74, 0.064, 0.157, 'stone:#ddceba')
      k.box(x - 1.21, 1.455, 0.058, 0.697, 0.772, 0.102, white)
      k.box(x - 1.21, 1.455, 0.126, 0.645, 0.72, 0.04, lettering)
      k.sign(x - 1.21, 1.566, 0.153, 0.432, 0.149, 'Webb', 'transparent', '#fff6e8', 0, { border: false })
      k.sign(x, 3.102, 0.047, 1.249, 0.488, 'Webb', 'transparent', lettering, 0, {
        border: false,
        weight: 500,
        height: 0.88,
      })
    } else studio(k, x, j)
  }
  for (const x of [3.57, w - 0.56]) {
    k.cyl(x, 2.706, 0.119, 0.085, 0.085, 5.524, blue, 8)
    k.box(x, 5.485, 0.087, 0.296, 0.28, 0.28, blue)
    for (const y of [0.83, 2.71, 4.68]) k.box(x, y, 0.105, 0.223, 0.067, 0.21, blue)
  }
}

export default {
  id: 'w305121410',
  name: 'Webb Building, Anglia Ruskin University',
  view: [1243.52, 150.28, 1252.3, 136.68, 2.95],
  eaves: top,
  roofRise: 0,
  roof: 'matte:#74706d',
  wall,
  mass(k, site) {
    const p = site.points
    deck(k, p, top - 0.325, 'matte:#74706d')
    p.forEach((a, i) =>
      onWall(k, site, a, p[(i + 1) % 4], (w, base, ground) => {
        // The two footprints diverge by eleven centimetres at the back
        // of the party wall with Peter Taylor House.
        const depth = i === 2 ? 0.366 : 0.23
        k.box(w / 2, (top + base) / 2, depth / 2 - 0.23, w + 0.022, top - base, depth, wall)
        if (i === 2) return
        k.box(w / 2, 5.784, 0.009, w, 0.544, 0.066, 'brick:#ac806a')
        k.box(w / 2, top, -0.08, w + 0.034, 0.106, 0.35, 'brick:#785144')
        if (i === 3) return court(k, w, ground)
        if (i === 0) {
          sideDoor(k, 2.24, ground(2.24))
          for (const x of [5.44, 7.76]) {
            k.box(x, 3.58, 0.03, 1.365, 0.946, 0.074, 'glass:#404346')
            k.box(x, 3.58, 0.082, 0.067, 0.954, 0.067, white)
            k.box(x, 3.08, 0.054, 1.489, 0.082, 0.171, 'stone:#b9a991')
          }
        }
        if (i === 1) for (const [j, x] of [2.25, 5.18, 8.12, 11.05, 14, 16.95].entries()) studio(k, x, j)
      })
    )
    return true
  },
} satisfies BuildingDetail
