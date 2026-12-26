import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'

// The Screens are the south bay of the Hall, mapped separately. One sill,
// parapet, roof pitch and ridge run right across the break in the survey.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4060465.html
// https://www.cambridge2000.com/cambridge2000/html/0006/P6151299.html
export const ketton = 'stone:#efd6ad'
export const pale = 'stone:#fff2d8'
export const worn = 'stone:#c8b394'
export const slates = 'slate:#a4afba'
export const eaves = 12.5
const ridge = 19
type Point = [number, number, number]

export function along(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(length(a, b)))
}

// Small stone spandrels curve into the square head. Keep the leadwork
// on one shared sheet behind the mullions, even on the five oriel facets.
export function hallWindow(k: Kit, x: number, width: number, lights: number, oriel = false) {
  const bottom = oriel ? 2.53 : 5.76
  const top = oriel ? 10.72 : 10.13
  const h = top - bottom,
    y = bottom + h * 0.5
  const pitch = width / lights
  k.box(x, y, 0.044, width + 0.13, h + 0.17, 0.117, 'stone:#726149')
  panel(k, x, y, 0.116, width, h, oriel ? 'leaded:#625f59' : 'leaded:#535963')
  for (let i = 0; i <= lights; ++i) {
    const u = x - width / 2 + i * pitch
    const jamb = i === 0 || i === lights
    k.box(u, y, 0.157, jamb ? 0.132 : 0.094, h + 0.15, jamb ? 0.191 : 0.146, jamb ? pale : ketton)
    if (i === lights) continue
    for (const s of [-1, 1]) {
      const v = u + pitch * 0.5
      const side = v + s * (pitch / 2 - 0.036)
      const a: Point = [side, top, 0.194]
      const b: Point = [side, top - 0.239, 0.194]
      const c: Point = [v + s * pitch * 0.24, top - 0.042, 0.194]
      const d: Point = [v, top, 0.194]
      if (s < 0) {
        k.tri(a, b, c, ketton)
        k.tri(a, c, d, ketton)
      } else {
        k.tri(a, c, b, ketton)
        k.tri(a, d, c, ketton)
      }
    }
  }
  const tiers = oriel ? 5 : 2
  for (let i = 1; i < tiers; ++i) k.box(x, bottom + h * (i / tiers), 0.171, width, 0.115, 0.141, pale)
  k.box(x, top + 0.108, 0.113, width + 0.19, 0.165, 0.303, ketton)
  k.box(x, bottom - 0.071, 0.121, width + 0.186, 0.142, 0.286, pale, 0.109)
}

export function parapet(k: Kit, w: number, bay = false) {
  const n = Math.max(1, Math.round(w / 1.56))
  k.box(0, 11.765, 0.08, w + 0.06, 0.188, 0.287, pale)
  k.box(0, 12.415, 0.016, w + 0.04, 0.205, 0.373, ketton)
  for (let i = 0; i < n; ++i) {
    const x = ((i + 0.5 - n / 2) * w) / n
    const width = (w / n) * (bay ? 0.54 : 0.48)
    k.box(x, 12.746, 0.013, width, 0.503, 0.36, ketton)
    k.box(x, 13.019, 0.009, width + 0.083, 0.102, 0.435, pale)
  }
}

// The buttresses on the Great Court side carry pinnacles above the
// battlements. On the west the lower two are behind the Tribune.
export function buttress(k: Kit, x: number, east: boolean, behind = false) {
  if (!behind) {
    k.box(x, 0.641, 0.071, 0.823, 2.152, 0.321, 'stone:#e1d6c3')
    k.box(x, 3.688, 0.083, 0.667, 4.074, 0.299, ketton)
    k.box(x, 1.713, 0.101, 0.758, 0.157, 0.284, pale, 0.23)
  }
  k.box(x, 5.708, 0.098, 0.773, 0.195, 0.388, pale)
  k.box(x, 8.363, 0.11, 0.532, 5.195, 0.306, ketton)
  for (const y of [8.251, 10.863]) k.box(x, y, 0.147, 0.645, 0.183, 0.371, pale, 0.281)
  k.box(x, 11.308, 0.059, 0.419, 0.758, 0.266, worn)
  if (!east) return
  k.box(x, 12.429, 0.093, 0.51, 1.362, 0.522, pale)
  k.cyl(x, 13.703, 0.08, 0.04, 0.328, 1.355, pale, 4, 0, Math.PI / 4)
  for (let i = 0; i < 3; ++i) {
    const d = 0.514 - 0.137 * i
    k.box(x, 13.222 + i * 0.406, 0.079, d, 0.104, d, pale)
  }
  k.cyl(x, 14.431, 0.078, 0.086, 0.091, 0.22, worn, 5)
}

export function middle(a: Vec2, b: Vec2): Vec2 {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
}

export function hallRoof(k: Kit, nw: Vec2, ne: Vec2, sw: Vec2, se: Vec2, south: boolean) {
  const n = middle(nw, ne),
    s = middle(sw, se)
  const point = (p: Vec2, h: number): Point => [p[0], h, p[1]]
  const run = length(n, s)
  const u = south ? 0 : -run
  // Orient the courses parallel to the ridge on both slopes. Distance
  // up each sloping face, rather than its height, sets the slate scale.
  for (const west of [true, false]) {
    const a = west ? nw : ne,
      b = west ? sw : se
    const l = Math.hypot(length(a, n), ridge - eaves)
    const r = Math.hypot(length(b, s), ridge - eaves)
    const v = u + run
    const A = point(a, eaves),
      B = point(b, eaves)
    const N = point(n, ridge),
      S = point(s, ridge)
    if (west) {
      k.tri(A, B, S, slates, [
        [u, 0],
        [v, 0],
        [v, r],
      ])
      k.tri(A, S, N, slates, [
        [u, 0],
        [v, r],
        [u, l],
      ])
    } else {
      k.tri(B, A, N, slates, [
        [v, 0],
        [u, 0],
        [u, l],
      ])
      k.tri(B, N, S, slates, [
        [v, 0],
        [u, l],
        [v, r],
      ])
    }
  }
  along(k, n, s, (w) => k.box(0, ridge, 0, w, 0.159, 0.228, 'metal:#c1c3bf'))
  along(k, south ? sw : ne, south ? se : nw, (w) => {
    k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [0, ridge, 0], ketton)
    for (const side of [-1, 1]) {
      const rise = ridge - eaves
      k.box(
        (side * w) / 4,
        eaves + rise / 2,
        0,
        Math.hypot(rise, w / 2) + 0.225,
        0.21,
        0.321,
        worn,
        0,
        0,
        -side * Math.atan2(rise, w / 2)
      )
    }
    k.at(0, 0, 0.014, 0, () => {
      k.box(0, 14.385, 0.037, 3.554, 2.76, 0.091, 'leaded:#49535a')
      for (let i = -2; i <= 2; ++i) k.box(i * 0.884, 14.38, 0.122, 0.134, 2.858, 0.171, pale)
      for (const y of [13.037, 15.805]) k.box(0, y, 0.106, 3.81, 0.159, 0.274, pale)
    })
    k.cyl(0, ridge + 0.29, 0, 0.052, 0.139, 0.686, worn, 6)
  })
}
