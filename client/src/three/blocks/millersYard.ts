import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { charcoal, cream, limestone, sash, sides } from './millLaneJoinery'

// The 2008 survey shows the original nine upper lights, the two unequal
// cart entrances and the door against No 12. The architects' roof plan
// shows seven pairs of lights in the new storey above the retained front.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=45
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// https://democracy.cambridge.gov.uk/documents/s46253/181930FUL%20-%20Report.pdf#page=5
export const buff = 'stock:#decea9'
const sheet = 'metal:#806853'
const casing = 'metal:#56453a'

export function parapet(k: Kit, w: number) {
  k.box(0, 0.001, 0.012, w, 1.071, 0.092, 'stock:#c2ac8e')
  k.box(0, 4.01, 0.017, w, 0.314, 0.066, 'stock:#e7d7b4')
  k.box(0, 7.693, 0.037, w, 0.25, 0.125, 'stock:#c7b59b')
  k.box(0, 7.872, 0.076, w, 0.126, 0.206, limestone)
  k.box(0, 8.548, 0.036, w + 0.022, 0.092, 0.132, limestone)
}

export function yardSash(k: Kit, x: number, upper: boolean) {
  const y = upper ? 5.948 : 2.075
  const w = upper ? 1.036 : 1.197
  const h = upper ? 2.104 : 2.486
  sash(k, x, y, w, h, 1, 2, cream)
  k.box(x, y + h / 2 + 0.173, 0.018, w + 0.244, 0.264, 0.089, 'stock:#ecd8b2')
}

export function cartEntrance(k: Kit, x: number, w: number, grille: boolean) {
  k.box(x, 1.584, 0.054, w, 4.092, 0.119, grille ? '#282722' : 'glass:#505d60')
  for (const s of sides) {
    const edge = x + s * (w / 2 + 0.041)
    k.box(edge, 1.509, 0.087, 0.162, 4.091, 0.189, limestone)
    k.box(edge - s * 0.128, 3.366, 0.116, 0.282, 0.472, 0.179, limestone, 0, 0, -s * 0.574)
    k.box(edge, 3.621, 0.099, 0.384, 0.16, 0.232, 'portland:#b8a588')
  }
  k.box(x, 3.772, 0.079, w + 0.324, 0.239, 0.195, limestone)
  k.box(x, 3.957, 0.094, w + 0.534, 0.145, 0.249, 'portland:#ceba9c')
  if (grille) {
    for (let i = -11; i <= 11; i++)
      k.box(x + (i * w) / 23, 1.503, 0.138, i % 11 ? 0.027 : 0.064, 3.894, 0.052, charcoal)
    for (const y of [0.233, 1.199, 2.825, 3.306]) k.box(x, y, 0.172, w - 0.114, 0.078, 0.083, charcoal)
    k.box(x + 0.127, 1.106, 0.189, 0.203, 0.302, 0.067, 'metal:#686053')
  } else {
    k.box(x, 2.651, 0.146, w, 0.093, 0.081, casing)
    for (const s of sides) {
      k.box(x + s * 0.493, 1.265, 0.144, 0.976, 2.792, 0.055, casing)
      k.box(x + s * 0.493, 1.439, 0.182, 0.822, 2.185, 0.029, 'glass:#545f65')
      k.box(x + s * 0.137, 1.235, 0.21, 0.031, 0.516, 0.049, 'metal:#bb9258')
    }
  }
}

export function dormer(k: Kit, x: number, w: number) {
  k.box(x, 9.843, -1.126, w, 2.741, 1.696, sheet)
  k.box(x, 11.243, -1.146, w + 0.081, 0.114, 1.843, casing)
  k.box(x, 9.837, -0.236, w - 0.233, 2.501, 0.101, casing)
  k.box(x, 9.828, -0.159, w - 0.498, 2.249, 0.058, 'glass:#6c747c')
  k.box(x, 9.86, -0.098, 0.109, 2.432, 0.133, sheet)
  for (const s of sides) k.box(x + s * (w / 2 - 0.132), 9.846, -0.217, 0.117, 2.773, 0.377, casing)
}

// Interpolate each party line independently. The street and rear walls
// are slightly skew and the west end shares a footprint with No 12.
export function mansard(k: Kit, nw: Vec2, ne: Vec2, se: Vec2, sw: Vec2, level: number, westEnd = false) {
  type Point = [number, number, number]
  const point = (a: Vec2, b: Vec2, t: number, y: number): Point => [
    a[0] + (b[0] - a[0]) * t,
    y + level,
    a[1] + (b[1] - a[1]) * t,
  ]
  const west = [
    point(nw, sw, 0.038, 8.488),
    point(nw, sw, 0.179, 11.174),
    point(nw, sw, 0.804, 11.174),
    point(nw, sw, 0.957, 8.488),
  ]
  const east = [
    point(ne, se, 0.038, 8.488),
    point(ne, se, 0.179, 11.174),
    point(ne, se, 0.804, 11.174),
    point(ne, se, 0.957, 8.488),
  ]
  for (let i = 0; i < 3; i++) {
    k.tri(west[i], west[i + 1], east[i + 1], sheet)
    k.tri(west[i], east[i + 1], east[i], sheet)
  }
  if (westEnd) {
    k.tri(west[0], west[2], west[1], sheet)
    k.tri(west[0], west[3], west[2], sheet)
  }
}
