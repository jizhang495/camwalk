import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { jlSpot } from './jlShell'
import { jlMatHead, jlStreetEntrances, jlStreetHead, jlStreetSections } from './jlStreetPlan'

// The dark reveal, low lights and framed panels follow the retained
// shopfront at 25 St Andrew's Street. The fall to the sales floor,
// handrails, wayfinding and seasonal graphics are estimates.
// https://commons.wikimedia.org/wiki/File:25_St_Andrew%27s_Street,_Cambridge.jpg
// https://www.johnlewis.com/our-shops/cambridge
const metal = 'metal:#b2aea0'
const charcoal = '#252731'
const ivory = '#f3ede2'
const lamp = '!#fff9eb'
const sides = [-1, 1]
type Point = [number, number, number]
type Section = ReturnType<typeof jlStreetSections>[number]

// Each row spans the actual quadrilateral, including its slightly
// different widths at the street and shop ends.
export function jlStreetCeiling(k: Kit, a: Section, b: Section, height: number) {
  const rows = Math.max(1, Math.round(Math.hypot(b.left[0] - a.left[0], b.left[1] - a.left[1]) / 2.7))
  const at = (u: number, t: number): Point => {
    function coord(i: number) {
      const l = a.left[i] + t * (b.left[i] - a.left[i])
      const r = a.right[i] + t * (b.right[i] - a.right[i])
      return l + u * (r - l)
    }
    return [coord(0), a.y + t * (b.y - a.y) + height, -coord(1)]
  }
  for (let i = 0; i < rows; i++) {
    const near = i / rows,
      far = (i + 1) / rows
    for (const l of [0, 0.5]) {
      const mid = at(l + 0.25, (near + far) / 2)
      const rim = [at(l, near), at(l, far), at(l + 0.5, far), at(l + 0.5, near)]
      for (let j = 0; j < 4; j++)
        k.tri(mid, rim[j], rim[(j + 1) % 4], '!#c5bfb7', undefined, [1.07, 0.95, 0.95])
      jlSpot(k, mid[0], -mid[2], mid[1] - 0.016, false)
    }
  }
}

// Pairs of dark frames above the cream skirting. Draw original silhouettes
// of the roofline with a single wash of colour and fine ink details.
// https://www.geograph.org.uk/photo/6660578
function print(k: Kit, w: number, index: number) {
  k.box(0, 0, 0.028, w, 1.297, 0.056, charcoal)
  k.box(0, 0, 0.055, w - 0.078, 1.213, 0.013, '#f7efdd')
  const tint = ['#8b9e60', '#d18a59', '#74a49b'][Math.floor(index / 2) % 3]
  const px = (u: number, v: number, z = 0.072): Point => [u * w, v, z]
  const stroke = (l: number, y: number, r: number, h: number) => {
    k.tri(px(l, y), px(r, y), px(r, h), charcoal)
    k.tri(px(l, y), px(r, h), px(l, h), charcoal)
  }
  const x = index % 2 ? -0.214 : 0.24
  for (let j = 0; j < 10; j++) {
    const p = (i: number) =>
      px(x + 0.134 * Math.cos((i * Math.PI) / 5), 0.129 + 0.256 * Math.sin((i * Math.PI) / 5), 0.066)
    k.tri(px(x, 0.129, 0.066), p(j), p(j + 1), tint)
  }
  stroke(-0.43, -0.272, 0.43, -0.251)
  if (index % 3 === 1) {
    // A punt slipping beneath a shallow arch.
    stroke(-0.433, 0.071, 0.433, 0.108)
    const arch = (u: number) => px(u, 0.042 - 1.71 * u * u)
    for (let j = -5; j < 5; j++) {
      const u = j * 0.082,
        v = (j + 1) * 0.082
      k.tri(arch(u), arch(v), px(u, 0.071), charcoal)
      k.tri(px(u, 0.071), arch(v), px(v, 0.071), charcoal)
      stroke(u - 0.004, 0.108, u + 0.004, 0.169)
    }
    stroke(-0.427, 0.162, 0.421, 0.177)
    k.tri(px(-0.224, -0.174), px(0, -0.238), px(0.216, -0.174), charcoal)
    k.tri(px(-0.157, -0.173), px(-0.136, -0.173), px(-0.163, -0.018), charcoal)
    return
  }
  for (let j = 0; j < 5; j++) {
    const u = (j - 2) * 0.152
    const chapel = index % 3 === 2
    const tower = chapel || j === (index + 2) % 5
    const h = tower ? 0.22 : -0.026 + ((j + index) % 3) * 0.035
    if (chapel) {
      stroke(u - 0.076, h, u + 0.076, h + 0.042)
      for (const s of sides)
        k.tri(px(u + 0.079 * s, h), px(u + 0.051 * s, h), px(u + 0.065 * s, 0.401), charcoal)
    } else k.tri(px(u - 0.077, h), px(u + 0.077, h), px(u, tower ? 0.478 : h + 0.123), charcoal)
    stroke(u - 0.065, -0.26, u - 0.056, h)
    stroke(u + 0.056, -0.26, u + 0.065, h)
    for (const side of sides) {
      const a = u + side * 0.026
      stroke(a - 0.009, chapel ? -0.154 : h - 0.118, a + 0.009, h - 0.048)
    }
    if (tower) stroke(u - 0.019, -0.26, u + 0.019, -0.118)
  }
}

// Backlit botanical artwork and small perfume bottles. These cabinets
// fit within the shallow gap before the party walls of the narrow house.
function showcase(k: Kit, w: number, kind: number) {
  const colours = ['#c78468', '#e9d1bc', '#578482', '#6e3449']
  const bg = colours[kind % 4]
  const ink = colours[(kind + 2) % 4]
  k.box(0, 0, -0.078, w, 1.717, 0.021, bg)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.033), 0, -0.016, 0.066, 1.804, 0.154, charcoal)
    k.box(0, s * 0.87, -0.016, w - 0.132, 0.07, 0.154, charcoal)
    k.box(0, s * 0.818, 0.004, w - 0.132, 0.024, 0.046, lamp)
  }
  const x = (kind % 2 ? 1 : -1) * w * 0.243
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    const p = (a: number, r: number): Point => [
      x + r * Math.cos(angle + a),
      0.086 + r * Math.sin(angle + a),
      -0.062,
    ]
    k.tri(p(0, 0), p(-0.34, 0.467), p(0, 0.686), ink, undefined, [0.72, 1.09, 1.76])
    k.tri(p(0, 0), p(0, 0.686), p(0.28, 0.468), ivory, undefined, [0.5, 1.54, 0.84])
  }
  k.box(x, -0.026, -0.029, 0.532, 0.662, 0.044, '#dc9e69')
  k.box(x, 0.408, -0.029, 0.224, 0.202, 0.044, charcoal)
  k.box(x, 0.029, -0.002, 0.327, 0.194, 0.014, ivory)
  for (let j = 0; j < 2; j++) {
    const y = -0.632 + j * 0.598
    k.box(-x, y, -0.011, w * 0.404, 0.037, 0.116, ivory)
    for (let i = -2; i <= 2; i++) {
      const u = -x + i * 0.239
      const h = 0.288 - Math.abs(i) * 0.055
      k.box(u, y + 0.018 + h / 2, -0.013, 0.149, h, 0.077, colours[(i + 2 + kind + j) % 4])
      k.box(u, y + 0.049 + h, -0.013, 0.085, 0.062, 0.065, metal)
      k.tri([u - 0.048, y + 0.146, 0.028], [u, y + 0.064, 0.028], [u + 0.048, y + 0.146, 0.028], ivory)
    }
  }
  k.box(0, 0, 0.048, w - 0.127, 1.674, 0.009, 'plateGlass:#c5dbe1')
}

// Local +Z faces the passage. Run the rail and skirting down the
// slope but keep each cabinet and its product shelves level.
function wall(k: Kit, a: Vec2, b: Vec2, y: number, endY: number, variant: number) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  const w = Math.hypot(dx, ds),
    rise = endY - y
  const floor = (x: number) => (rise * x) / w
  k.at(a[0], y, -a[1], Math.atan2(ds, dx), () => {
    function strip(l: number, r: number, bottom?: number, top?: number) {
      const p: Point = [l, bottom ?? floor(l), 0]
      const q: Point = [r, top ?? floor(r) + jlStreetHead, 0]
      const a: Point = [r, bottom ?? floor(r), 0]
      const b: Point = [l, top ?? floor(l) + jlStreetHead, 0]
      const shade = ([x, h]: Point) => 0.81 + (0.28 * (h - floor(x))) / jlStreetHead
      k.tri(p, a, q, ivory, undefined, [shade(p), shade(a), shade(q)])
      k.tri(p, q, b, ivory, undefined, [shade(p), shade(q), shade(b)])
    }
    const count = Math.max(1, Math.floor(w / 4.65))
    const bay = w / count,
      width = Math.min(3.941, bay - 0.82)
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * bay,
        mid = floor(x) + 2.113
      if (i !== count - 1 - variant) {
        strip(i * bay, (i + 1) * bay)
        for (const s of sides)
          k.at(x + s * width * 0.248, mid - 0.216, 0, 0, () =>
            print(k, width * 0.486, 2 * (variant * count + i) + (s + 1) / 2)
          )
        continue
      }
      const l = x - width / 2,
        r = x + width / 2
      strip(i * bay, l)
      strip(l, r, undefined, mid - 0.899)
      strip(l, r, mid + 0.899)
      strip(r, (i + 1) * bay)
      k.at(x, mid, 0, 0, () => showcase(k, width, variant))
    }
    const tilt = Math.atan2(rise, w),
      run = Math.hypot(w, rise)
    k.box(w / 2, rise / 2 + 0.101, 0.012, run - 0.016, 0.202, 0.026, '#fff9ec', 0, 0, tilt)
    k.box(w / 2, rise / 2 + 0.919, 0.071, run - 0.345, 0.049, 0.041, metal, 0, 0, tilt)
    for (let i = 0; i <= count * 3; i++) {
      const x = 0.197 + ((w - 0.394) * i) / (count * 3)
      k.box(x, floor(x) + 0.908, 0.032, 0.036, 0.048, 0.073, metal)
    }
  })
}

export function jlStreetDirectory(k: Kit, end: Section, street: string, department: string) {
  const [x, s] = end.left
  const [r, f] = end.right
  k.at((x + r) / 2, end.y, -(s + f) / 2, Math.atan2(f - s, r - x), () => {
    for (const side of sides) k.box(side * 1.119, 3.803, 0.53, 0.024, 0.811, 0.024, metal)
    k.box(0, 3.319, 0.53, 2.98, 0.473, 0.095, '#253e3c')
    for (const side of sides) {
      const exit = side < 0
      k.sign(
        0,
        3.319,
        0.53 + side * 0.054,
        2.71,
        0.294,
        exit ? street : department,
        'transparent',
        ivory,
        exit ? Math.PI : 0,
        { font: 'Arial,sans-serif', weight: 500, tracking: 0.057, border: false }
      )
    }
  })
}

export function jlAndrews(k: Kit) {
  const e = jlStreetEntrances[1]
  const [street, landing, store] = jlStreetSections(e)
  const soffit = jlMatHead(e)
  jlStreetCeiling(k, street, landing, soffit)
  jlStreetCeiling(k, landing, store, jlStreetHead)
  const depth = Math.hypot(landing.left[0] - street.left[0], landing.left[1] - street.left[1])
  k.at(e.x, e.base, -e.s, e.yaw, () => {
    for (const s of sides)
      k.box(s * (e.width / 2 - 0.009), soffit / 2, -depth / 2, 0.018, soffit, depth, charcoal)
    k.box(0, (soffit + jlStreetHead) / 2, -depth + 0.035, e.width, jlStreetHead - soffit, 0.07, ivory)
    k.box(0, soffit - 0.046, -depth, e.width, 0.092, 0.052, metal)
  })
  wall(k, landing.left, store.left, landing.y, store.y, 0)
  wall(k, store.right, landing.right, store.y, landing.y, 1)
  jlStreetDirectory(k, store, 'St Andrew’s Street', 'Beauty   ·   Fragrance')
}
