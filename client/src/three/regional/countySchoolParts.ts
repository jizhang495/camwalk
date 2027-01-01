import type { Vec2 } from '../../geo'
import { at, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { sheet } from './placeParts'
import { face, wall } from './trumpingtonRowParts'
import { even, light, like } from './unionRoadParts'

// The County Council's 2004–06 wings at Castle School and Milton Road
// Primary use low mono-pitches, pale edges and timber posts over the walk.
export const buff = like('gault:#d0b786:#dbc8a3:0.36')
export const clay = like('plain:#b66b48')
export const chalk = 'enamel:#eeeae0'
export const timber = 'weatheredOak:#c58f55'
const glass = 'glass:#43555d'

export function classroom(k: Kit, w: number, top: number, holes: Opening[], finish = buff, frame = chalk) {
  wall(k, [0, w], [-0.66, top], finish, holes, '#b6a68a')
  for (const h of holes) {
    const door = h.sill < 0.45
    light(k, h, {
      across: h.w < 1.26 ? 1 : Math.max(2, Math.round(h.w / 0.85)),
      bars: door ? [0.16, 0.82] : [0.73],
      frame,
      glass,
      sill: door ? undefined : 'stone:#d6cdb6',
    })
    if (door) {
      k.box(h.x, h.sill - 0.063, 0, h.w + 0.09, 0.124, 0.35, 'stone:#b9b4a4')
      k.box(
        h.x + (h.w < 1.26 ? h.w / 2 - 0.14 : 0.09),
        h.sill + 1.04,
        0.071 - h.depth,
        0.041,
        0.38,
        0.052,
        '#afa99f'
      )
    }
  }
}

/** The first two points are the low wall. Extend the tiled plane over
 * the posts, keeping the sloping infill back on the actual end walls. */
export function schoolPitch(
  k: Kit,
  [a, b, c, d]: Vec2[],
  foot: number,
  ridge: number,
  out = 0,
  end = 'render:#e9e3d5',
  roof = clay,
  low = foot
) {
  const width = Math.hypot(b[0] - a[0], b[1] - a[1])
  const nx = (a[1] - b[1]) / width,
    nz = (b[0] - a[0]) / width
  const depth = ((a[0] - d[0] + b[0] - c[0]) * nx + (a[1] - d[1] + b[1] - c[1]) * nz) / 2
  const rise = (ridge - low) / depth
  const eave = (p: Vec2) => at([p[0] + nx * out, p[1] + nz * out], low - rise * out)
  const [l, r] = [eave(a), eave(b)]
  sheet(k, [l, r, at(c, ridge), at(d, ridge)], roof)
  if (low > foot) sheet(k, [at(a, foot), at(b, foot), at(b, low), at(a, low)], end)
  sheet(k, [at(c, foot), at(d, foot), at(d, ridge), at(c, ridge)], end)
  for (const [p, q] of [
    [a, d],
    [b, c],
  ]) {
    sheet(k, [at(p, foot), at(q, foot), at(q, ridge), at(p, low)], end)
    k.rod(...eave(p), ...at(q, ridge), 0.091, chalk, 5)
  }
  k.rod(...at(d, ridge), ...at(c, ridge), 0.097, chalk, 5)
  face(k, a, b, (w) => {
    k.box(w / 2, l[1] - 0.078, out, w + 0.08, 0.181, 0.122, chalk)
    if (out <= 0.4) return
    k.box(w / 2, l[1] - 0.259, out - 0.21, w, 0.175, 0.16, chalk)
    for (const x of even(0, w, Math.round(w / 0.76))) {
      k.box(x, l[1] - 0.107, out - 0.23, 0.079, 0.202, 0.42, chalk, Math.atan(rise))
    }
  })
}
