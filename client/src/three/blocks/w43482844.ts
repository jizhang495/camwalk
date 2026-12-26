import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { length, yawOf } from '../roadPlan'
import { masonry, opening, panel, sheet, stroke, trim, type Opening, type Point } from './botolphMasonry'
import { hip, stack } from './westRoadVillas'
import type { BuildingDetail } from './types'

// The Gothic cottage above Hobson's Brook. The raised west door faces
// Trumpington Road. See the 2016 and 2023 views in sites/w43482844.json.
const brick = 'stock:#ddceaf',
  blue = 'slate:#8b94a6',
  iron = 'metal:#313235'
const shutter = '#25242c',
  stone = 'stone:#c2b296'
const eaves = 4.46,
  rise = 1.22

// Fill the spandrels of each rectangular cut and turn the inner soffit
// down to the inset fanlight. The two open shutters follow the pointed head.
function arch(k: Kit, o: Opening, spring: number, door = false, shutters = false) {
  const { x, w, sill, head, depth } = o
  const r = w / 2,
    y = (sill + spring) / 2,
    h = spring - sill
  const z = -depth
  const glass = 'glass:#36444e'
  panel(k, x, (sill + head) / 2, z, w, head - sill, glass, 1, 0.54)
  k.box(x, spring, z + 0.059, w, 0.069, 0.068, trim)
  for (const s of [-1, 1]) {
    const end = x + s * r
    k.box(end - s * 0.036, y, z + 0.037, 0.072, h, 0.08, trim)
    const curve = (i: number): Point => [
      x + s * r * (1 - (i / 4) ** 1.7),
      spring + ((head - spring) * i) / 4,
      0,
    ]
    for (let i = 0; i < 4; i++) {
      const a = curve(i),
        b = curve(i + 1),
        p = s < 0 ? a : b,
        q = s < 0 ? b : a
      k.tri(p, q, [end, head, 0], brick)
      sheet(k, q, p, [p[0], p[1], z], [q[0], q[1], z], '#8d816a', 1, 0.47)
      stroke(k, a[0], a[1], b[0], b[1], z + 0.065, 0.099, trim)
    }
    const [u, v] = curve(3)
    stroke(k, x, spring, u, v, z + 0.048, 0.047, trim)
    if (door) continue
    stroke(k, end - s * 0.035, spring, u, v, z + 0.049, 0.042, trim)
    panel(k, x + s * r * 0.5, y, z + 0.032, 0.025, h, trim)
    if (shutters) {
      const hinge = end + s * 0.05,
        tip = hinge + s * 0.56
      k.box((tip + hinge) / 2, y, 0.057, 0.56, h, 0.082, shutter)
      const a: Point = [hinge, spring, 0.098],
        b: Point = [tip, spring, 0.098],
        c: Point = [tip, head - 0.044, 0.098]
      k.tri(s > 0 ? a : b, s > 0 ? b : a, c, shutter)
      stroke(k, hinge, spring, tip, head - 0.044, 0.1, 0.035, iron)
      for (const f of [-1, 1]) panel(k, hinge + s * 0.14, y + f * h * 0.39, 0.105, 0.24, 0.045, iron)
    }
  }
  if (door) return
  k.box(x, y, z + 0.039, 0.071, h, 0.078, trim)
  for (const f of h > 0.8 ? [1 / 3, 2 / 3] : [0.5]) panel(k, x, sill + h * f, z + 0.043, w - 0.095, 0.029, trim)
  k.box(x, sill + 0.032, z + 0.044, w, 0.069, 0.081, trim)
  k.box(x, sill - 0.039, 0.008, w + 0.15, 0.086, 0.325, stone)
}

function entrance(k: Kit, ground: number) {
  const door = opening(0, 1.12, 1.32, 4.08, 0.18)
  arch(k, door, 3.63, true)
  k.box(0, 2.46, -0.14, 0.99, 2.28, 0.064, '#edece5')
  for (const s of [-1, 1]) {
    for (const [y, h] of [
      [1.81, 0.64],
      [3, 0.96],
    ]) {
      panel(k, s * 0.212, y, -0.099, 0.353, h, '#d1cdbf')
      panel(k, s * 0.212, y, -0.091, 0.294, h - 0.064, '#ebe9df', 1, 0.89)
    }
  }
  k.box(0, 2.23, -0.072, 0.285, 0.11, 0.059, 'metal:#413529')
  k.box(-0.394, 2.32, -0.064, 0.053, 0.152, 0.087, iron)
  // The flight is compressed against the mapped solid above the bottom treads.
  // Leave a 20 mm lip between the upper tread and the inset threshold.
  const step = (door.sill - 0.02 - ground) / 7
  for (let i = 0; i < 7; i++) {
    const front = i < 2 ? 0.59 - i * 0.2 : 0.246 - (i - 2) * 0.056
    const top = ground + (i + 1) * step,
      low = i === 0 ? ground - 0.26 : top - step
    k.box(
      0,
      (top + low) / 2,
      (front - 0.18) / 2,
      1.27,
      top - low,
      front + 0.18,
      i % 2 ? stone : 'stone:#b7a98d'
    )
  }
  for (const s of [-1, 1]) {
    const x = s * 0.626
    k.rod(x, ground, 0.21, x, ground + 1.65, 0.21, 0.024, iron, 6)
    k.rod(x, ground + 1.65, 0.21, x, 2.14, 0, 0.028, iron, 6)
  }
  return door
}

export default {
  id: 'w43482844',
  name: 'Gothic lodge across Hobson’s Brook',
  tenantUnverified: true,
  view: [454.324, 1307.085, 465.257, 1303.331, 2.31],
  wall: brick,
  roof: blue,
  eaves,
  roofRise: rise,
  mass(k, site) {
    const [a, b, , d] = site.points,
      w = length(d, a),
      depth = length(a, b)
    k.at((a[0] + d[0]) / 2, 0, (a[1] + d[1]) / 2, yawOf(d, a), () => {
      function wall(span: number, axes: number[], front = false) {
        const holes: Opening[] = []
        if (front)
          holes.push(entrance(k, k.scope === 'district' ? k.ground(0, 0.4) - foundationLevel(site) : 0))
        for (const x of axes) {
          const upper = opening(x, 1.24, 2.24, 3.87)
          const lower = opening(x, 1.19, 0.035, 1.06)
          holes.push(upper, lower)
          arch(k, upper, 3.36, false, front)
          arch(k, lower, 0.62)
        }
        masonry(k, span, -0.64, eaves, brick, holes)
        k.box(0, eaves - 0.18, 0.035, span, 0.141, 0.19, '#726d61')
      }
      wall(w, [-2.77, 3.03], true)
      for (const s of [-1, 1]) {
        k.at((s * w) / 2, 0, -depth / 2, (s * Math.PI) / 2, () => wall(depth, [0]))
        k.cyl(s * (w / 2 - 0.18), 2, -depth - 0.097, 0.055, 0.055, 4.65, iron, 7)
      }
      k.at(0, 0, -depth, Math.PI, () => wall(w, [-2.38, 2.58]))
      hip(k, -w / 2 - 0.29, -depth - 0.29, w / 2 + 0.29, 0.29, eaves, eaves + rise, iron, blue)
      stack(k, -3.36, -5.96, eaves, 5.89, 2, brick)
      stack(k, 1.74, -6.42, eaves, 5.71, 2, brick)
    })
    return true
  },
} satisfies BuildingDetail
