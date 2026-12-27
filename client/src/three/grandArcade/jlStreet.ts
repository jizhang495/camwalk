import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { jlAndrews, jlStreetCeiling, jlStreetDirectory } from './jlAndrews'
import { cookshopWall } from './jlCookshop'
import {
  jlApron,
  jlMatHead,
  jlStreetEntrances,
  jlStreetHead,
  jlStreetSections,
  type JlStreetEntrance,
} from './jlStreetPlan'

const steel = 'metal:#b2aea0'
const charcoal = '#252731'
const ivory = '#f3ede2'
const sides = [-1, 1]
type Point = [number, number, number]
type Section = ReturnType<typeof jlStreetSections>[number]

// Both entrances have a ribbed mat, a metal sill and short railings
// protecting the swing on the pavement. The flanking leaves stay shut.
// https://www.geograph.org.uk/photo/4935572
// https://www.geograph.org.uk/photo/6660578
// https://commons.wikimedia.org/wiki/File:25_St_Andrew%27s_Street,_Cambridge.jpg
function threshold(k: Kit, e: JlStreetEntrance, depth: number) {
  const { points, y } = jlApron(e)
  const [a, b, c, d] = points.map(([x, s], i): Point => [x, typeof y === 'number' ? y : y[i], -s])
  k.tri(a, b, c, steel)
  k.tri(a, c, d, steel)
  for (const [p, q] of [
    [a, d],
    [c, b],
  ]) {
    const foot = ([x, h, z]: Point): Point => [x, h - 0.13, z]
    k.tri(p, foot(p), q, steel)
    k.tri(q, foot(p), foot(q), steel)
  }

  k.at(e.x, e.base, -e.s, e.yaw, () => {
    k.box(0, -0.065, -depth / 2, e.width, 0.13, depth, '#383739')
    for (const z of [e.doorZ, -depth + 0.037]) k.box(0, 0.002, z, e.width, 0.009, 0.074, steel)
    for (let z = e.doorZ - 0.083; z > -depth + 0.08; z -= 0.054) {
      const x = e.width / 2
      const p: Point = [-x, 0.002, z],
        q: Point = [x, 0.002, z - 0.016]
      k.tri(p, [x, 0.002, z], q, '#232427')
      k.tri(p, q, [-x, 0.002, z - 0.016], '#232427')
    }
    for (const sign of sides) {
      const x = sign * (e.half + 0.115),
        z = e.doorZ + 0.107,
        end = e.doorZ + e.half + 0.062
      k.rod(x, 1, z, x, 1, end, 0.024, steel)
      const foot = (u: number, h: number) => {
        k.rod(x, h, u, x, 1.007, u, 0.024, steel)
        k.cyl(x, h, u, 0.064, 0.064, 0.034, steel, 8)
      }
      foot(z, 0)
      foot(end, e.id === 'downing' ? -0.021 + sign * 0.009 : -0.042 - sign * 0.011)
    }
  })
}

// Interpolate the same diagonal as the collision slab, from the left
// store jamb to the right side of the landing. The two ends are skewed.
function floor(k: Kit, a: Section, b: Section) {
  const at = (u: number, t: number, y = 0): Point => {
    const corner = Math.max(0, u + t - 1)
    const p = (i: number) =>
      (1 - u - t + corner) * a.left[i] +
      (u - corner) * a.right[i] +
      (t - corner) * b.left[i] +
      corner * b.right[i]
    return [p(0), a.y + t * (b.y - a.y) + y, -p(1)]
  }
  const tint = ['#c9bdad', '#cec3b2', '#cbbfae', '#d2c7b9', '#c7bbaa']
  const rows = Math.round(Math.hypot(b.left[0] - a.left[0], b.left[1] - a.left[1]))
  function tile(l: number, r: number, n: number, f: number, y: number, colour: string) {
    const p = at(l, n, y),
      q = at(r, n, y),
      s = at(l, f, y),
      t = at(r, f, y)
    const shade = (x: number, z: number) =>
      0.94 - 0.094 * Math.cos(x * 4 * Math.PI) - 0.09 * Math.cos((z * rows * 2 * Math.PI) / 2.8)
    const a = shade(l, n),
      b = shade(r, n),
      c = shade(l, f),
      d = shade(r, f)
    k.tri(p, q, s, colour, undefined, [a, b, c])
    k.tri(s, q, t, colour, undefined, [c, b, d])
  }
  tile(0, 1, 0, 1, -0.006, '#877668')
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < 6; j++) {
      const colour = tint[(i * i + 5 * i + j * 3 + Math.floor(i / 3)) % tint.length]
      tile((j + 0.002) / 6, (j + 0.998) / 6, (i + 0.002) / rows, (i + 0.998) / rows, 0, colour)
    }
  const [x, s] = b.left,
    [r, f] = b.right
  const w = Math.hypot(r - x, f - s)
  k.at((r + x) / 2, 0, -(s + f) / 2, Math.atan2(f - s, r - x), () => {
    for (const side of sides) k.box((side * w) / 2, jlStreetHead / 2, 0.074, 0.098, jlStreetHead, 0.193, steel)
    k.box(0, jlStreetHead - 0.05, 0.074, w, 0.1, 0.19, steel)
    k.box(0, 0.003, 0, w, 0.014, 0.068, steel)
  })
}

// A trio of original prints inspired by a table setting. Dark oak
// reveals, deep coloured paper and a band of light over the frames.
function prints(k: Kit, w: number, index: number) {
  const colours = ['#477470', '#c26541', '#d1a65d', '#485360']
  for (let i = -1; i <= 1; i++) {
    const radius = Math.min(0.596, w * 0.126),
      x = (i * w) / 3
    k.box(x, 0, 0.019, w / 3 - 0.06, 1.734, 0.04, charcoal)
    k.box(x, 0, 0.038, w / 3 - 0.147, 1.643, 0.013, colours[i + 1 + index])
    function disc(r: number, z: number, ink: string) {
      const pt = (j: number): Point => [x + r * Math.cos((j * Math.PI) / 8), r * Math.sin((j * Math.PI) / 8), z]
      for (let j = 0; j < 16; j++) k.tri([x, 0, z], pt(j), pt(j + 1), ink, undefined, [0.81, 1, 1])
    }
    disc(radius, 0.047, ivory)
    disc(radius * 0.84, 0.05, '#c79a64')
    disc(radius * 0.75, 0.053, ivory)
    const kind = (index + i + 1) % 3
    if (kind === 0) {
      // Espresso cup and saucer.
      k.box(x + radius * 0.448, 0, 0.056, 0.175, 0.11, 0.005, ivory)
      disc(radius * 0.468, 0.061, '#936344')
      disc(radius * 0.396, 0.064, '#4b352a')
    } else {
      // Painted leaves or a citrus rosette.
      const n = kind === 1 ? 6 : 10
      for (let j = 0; j < n; j++) {
        const point = (r: number, a: number): Point => {
          const angle = ((j + a) * Math.PI * 2) / n
          return [x + radius * r * Math.cos(angle), radius * r * Math.sin(angle), 0.057]
        }
        const ink = colours[(index + j) % 4]
        k.tri(point(0.07, 0), point(0.46, -0.39), point(0.66, 0), ink)
        k.tri(point(0.07, 0), point(0.66, 0), point(0.46, 0.39), kind === 1 ? '#83a069' : '#df9b3e')
      }
    }
  }
  k.box(0, 0.969, 0.043, w, 0.083, 0.089, '#ac8057')
  k.box(0, 0.921, 0.059, w - 0.086, 0.015, 0.045, '!#fff9eb')
}

// Customer accounts during the 2026 refit describe this as a route
// through kitchenware. The alcoves and stock are an interpretation.
// https://www.linkedin.com/pulse/designing-retail-around-how-customers-move-peter-nlt6e
function downingWall(k: Kit, a: Vec2, b: Vec2, y: number, end: number, index: number) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1],
    w = Math.hypot(dx, ds)
  const rise = end - y,
    mid = w / 2,
    level = (x: number) => (rise * x) / w
  k.at(a[0], y, -a[1], Math.atan2(ds, dx), () => {
    function panel(l: number, r: number, base?: number, top?: number) {
      const p: Point = [l, base ?? level(l), 0],
        q: Point = [r, top ?? level(r) + jlStreetHead, 0]
      k.tri(p, [r, base ?? level(r), 0], q, ivory, undefined, [0.79, 0.79, 1.04])
      k.tri(p, q, [l, top ?? level(l) + jlStreetHead, 0], ivory, undefined, [0.79, 1.04, 1.04])
    }
    const edge = mid - 2.77,
      foot = level(mid) + 0.298
    panel(0, edge)
    panel(edge, w - edge, undefined, foot)
    panel(edge, w - edge, foot + 2.981)
    panel(w - edge, w)
    k.at(mid, foot, -0.367, 0, () => cookshopWall(k, index))
    for (const side of sides) {
      const u = mid + side * 2.778
      k.box(u, foot + 1.496, -0.323, 0.082, 3.057, 0.718, steel)
      const x = mid + side * (mid - edge / 2)
      k.at(x, level(x) + 2.062, 0, 0, () => prints(k, edge - 1.034, (side + 1) / 2))
    }
    const tilt = Math.atan2(rise, w),
      run = Math.hypot(w, rise)
    k.box(mid, rise / 2 + 0.085, 0.014, run - 0.016, 0.17, 0.036, steel, 0, 0, tilt)
    k.box(mid, rise / 2 + 0.916, 0.086, run - 0.171, 0.048, 0.043, '#a77753', 0, 0, tilt)
    for (let i = 0; i <= 12; i++) {
      const x = 0.11 + ((w - 0.22) * i) / 12
      k.box(x, level(x) + 0.904, 0.04, 0.039, 0.05, 0.103, steel)
    }
  })
}

function downing(k: Kit, e: JlStreetEntrance, a: Section, b: Section, c: Section, depth: number) {
  jlStreetCeiling(k, a, b, jlMatHead(e))
  jlStreetCeiling(k, b, c, jlStreetHead)
  k.at(e.x, e.base, -e.s, e.yaw, () => {
    for (const side of sides) {
      const x = side * (e.width / 2 - 0.013)
      k.box(x, jlStreetHead / 2, -depth / 2, 0.026, jlStreetHead, depth, charcoal)
      for (let i = 0; i < 8; i++)
        k.box(x - side * 0.016, jlStreetHead / 2, -0.53 - i * 0.206, 0.03, jlStreetHead, 0.065, '#9b7651')
    }
    k.box(0, (e.head + jlStreetHead) / 2, e.doorZ + 0.014, e.width, jlStreetHead - e.head, 0.065, charcoal)
  })
  k.later(() => downingWall(k, b.left, c.left, b.y, c.y, 0))
  k.later(() => downingWall(k, c.right, b.right, c.y, b.y, 1))
  jlStreetDirectory(k, c, 'Downing Street', 'Kitchenware   ·   Gifts')
}

export function jlStreet(k: Kit) {
  for (const e of jlStreetEntrances) {
    const [a, b, c] = jlStreetSections(e)
    const depth = Math.hypot(b.left[0] - a.left[0], b.left[1] - a.left[1])
    k.later(() => {
      threshold(k, e, depth)
      floor(k, b, c)
    })
    k.later(() => {
      if (e.id === 'downing') downing(k, e, a, b, c, depth)
      else jlAndrews(k)
    })
  }
}
