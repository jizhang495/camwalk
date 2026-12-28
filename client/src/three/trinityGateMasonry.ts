import type { Kit } from './kit'
import { panel, windowGlass } from './wallPanel'

// Trinity Great Gate, looking west from Trinity Street. Approximate dimensions
// from Andreas Praefcke's 2011 photograph and closer view of the niche.
// The old panel edges set the radius, string courses and depths of the returns.
type Point = [number, number, number]
const limestone = 'portland:#e0eafa',
  worn = 'portland:#b3acaa',
  pale = 'portland:#f3f5fd',
  frame = '#f9fafc',
  strap = 'metal:#858187'

const face = 1.647 * Math.cos(Math.PI / 8)
const half = 1.647 * Math.sin(Math.PI / 8)

// The mortar lines continue around the arrises. Quoins reverse the long
// and short faces on alternate lifts, as on the adjacent office turret.
export function gateTowerFace(k: Kit, side: number, i: number) {
  // Keep the one break in the bond at the back, away from the street.
  const start = 2 * half * (((i + 4) % 8) + (side < 0 ? 0 : 8))
  const end = start + 2 * half
  const behind = i >= 3 && i <= 5
  for (const [base, top, tint] of [
    [0.56, 5.12, 'stock:#d0b7ae:#a7988f:0.91'],
    [5.12, 9.12, 'stock:#daccca:#c2b3ac:0.88'],
    [9.12, 13.84, 'stock:#dbced3:#b6aaa4:0.84'],
    [13.84, 18.65, 'stock:#e2d6d8:#bbb2af:0.76'],
  ] as const) {
    const low = behind ? Math.max(base, 15.3) : base
    if (low >= top) continue
    const a: Point = [-half, low, face],
      b: Point = [half, low, face],
      c: Point = [half, top, face],
      d: Point = [-half, top, face]
    k.tri(a, b, c, tint, [
      [start, low],
      [end, low],
      [end, top],
    ])
    k.tri(a, c, d, tint, [
      [start, low],
      [end, top],
      [start, top],
    ])
    const courses = Math.round((top - low) / 0.344),
      lift = (top - low) / courses
    for (let j = 0; j < courses; j++) {
      const y = low + (j + 0.5) * lift
      for (const s of [-1, 1]) {
        const run = ((j % 2 ? s : -s) > 0 ? 0.338 : 0.161) + 0.021 * Math.sin(j * 7 + i + s)
        const w = y < 5.1 ? run * 0.8 : run
        const color = y < 5.1 ? worn : (i * 5 + j * 7 + s) % 11 === 0 ? 'portland:#c0c5cf' : limestone
        panel(k, s * (half - w / 2), y, face + 0.005, w + 0.006, lift - 0.008, color)
      }
    }
  }
  // A dark slit in each inward cant between the lower strings. The upper
  // openings are blocked in stone and staggered around the two towers.
  const inward = i === (8 - side) % 8
  if (inward) {
    k.box(0, 8.44, face + 0.026, 0.43, 0.968, 0.079, worn)
    panel(k, 0, 8.46, face + 0.071, 0.178, 0.681, 'glass:#292f36')
    k.box(0, 8.456, face + 0.083, 0.021, 0.681, 0.018, strap)
    for (const y of [8, 8.89]) k.box(0, y, face + 0.046, 0.439, 0.079, 0.105, limestone)
  }
  if ((side < 0 && inward) || (side > 0 && i === 0)) {
    for (const y of side < 0 ? [13.16] : [13.16, 15.94]) {
      k.box(0, y, face + 0.024, 0.418, 0.86, 0.07, limestone)
      panel(k, 0, y, face + 0.061, 0.247, 0.674, 'stone:#8d8171')
      panel(k, 0, y - 0.024, face + 0.066, 0.19, 0.59, worn)
    }
  }
}

// One four-centred light, with the reflected panes behind the painted bars.
// A broad stone ring follows its head and returns towards the glazing.
function light(k: Kit, x: number, low: number, high: number, seed: number, upper: boolean) {
  const w = 0.393,
    r = w / 2,
    rise = upper ? 0.203 : 0.263
  const spring = high - rise,
    h = spring - low
  const glass = upper
    ? seed === 0 || seed === 2
      ? 'glass:#bcd8fa'
      : 'glass:#718fc3'
    : seed % 3 === 0
      ? 'glass:#aec7e8'
      : 'glass:#c3d5ef'
  windowGlass(k, x, low + h / 2, 0.196, w, h, seed + 2, false, glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (r + 0.037), low + h / 2, 0.247, 0.068, h, 0.126, worn)
    k.box(x + s * (r - 0.012), low + h / 2, 0.212, 0.031, h, 0.027, frame)
  }
  const curve = (j: number, offset: number, z: number): Point => {
    const t = ((j - 4) * Math.PI) / 8
    return [
      x + (r + offset) * Math.sin(t),
      spring + (rise + offset) * Math.cos(t) * (upper ? 1 : 1 - 0.19 * Math.abs(Math.sin(t))),
      z,
    ]
  }
  for (let j = 0; j < 8; j++) {
    const a = curve(j, 0, 0.196),
      b = curve(j + 1, 0, 0.196)
    k.tri([x, spring, 0.196], b, a, glass)
    const c = curve(j + 1, 0.02, 0.231),
      d = curve(j, 0.02, 0.231)
    k.tri(a, b, c, frame)
    k.tri(a, c, d, frame)
    const e = curve(j + 1, 0.079, 0.317),
      f = curve(j, 0.079, 0.317)
    k.tri(d, c, e, worn)
    k.tri(d, e, f, worn)
  }
  k.box(x, (low + high) / 2, 0.221, 0.031, high - low, 0.026, frame)
  for (let j = 1; j <= 4; j++) {
    const y = low + ((high - low) * j) / 5
    k.box(x, y, 0.228, w, j === 3 ? 0.041 : 0.028, 0.022, frame)
    // The two middle rails appear doubled behind the white bars in pier.jpg.
    if (!upper && (j === 2 || j === 3)) panel(k, x, y - 0.076, 0.202, w - 0.046, 0.021, '#899399')
  }
}

export function gateLights(k: Kit) {
  for (const s of [-1, 1]) {
    const centre = s * 1.988
    for (const upper of [false, true]) {
      const low = upper ? 12.047 : 7.405
      const top = upper ? 13.627 : 9.191
      const head = upper ? 13.935 : 9.381
      const height = head - low
      panel(k, centre, (low + head) / 2, 0.183, 1.878, height, 'portland:#726e70')
      for (const edge of [-1, 1])
        k.box(centre + edge * 0.899, low + height / 2, 0.235, 0.097, height, 0.145, worn)
      for (let j = -1; j <= 1; j++) light(k, centre + 0.552 * j, low, top, j + 1 + (s > 0 ? 3 : 0), upper)
      k.box(centre, low - 0.032, 0.268, 1.936, 0.064, 0.189, pale)
      k.box(centre, head - 0.022, 0.3, 1.935, 0.051, 0.138, limestone)
      const pier = s * 3.339
      panel(k, pier, low + height / 2, 0.176, 0.53, height, 'portland:#b8aea2')
      for (const edge of [-1, 1])
        k.box(pier + edge * 0.253, low + height / 2, 0.197, 0.036, height, 0.084, worn)
      k.box(pier, head - 0.018, 0.213, 0.59, 0.074, 0.133, limestone)
    }
  }
}

// Traverse an arch from the left impost (-1) to the right one (+1).
// The same subdivision is used for the fitted carving over the wicket.
export const gateCurve = (p: number) => Math.sign(p) * (Math.sqrt(4 - 3 * (1 - Math.abs(p)) ** 2) - 1)

// The pale outer bead frames a deeply shadowed channel between the two
// round mouldings. The large arch has carved roses in the spandrels.
function hood(k: Kit, x: number, spring: number, rise: number, r: number) {
  const wide = r > 1.5
  const span = wide ? 0.176 : 0.212
  const peak = wide ? 0.191 : 0.265
  const curve = (j: number, t: number, depth: number): Point => {
    const p = j / 12
    return [x + (r + span * t) * gateCurve(p), spring + (rise + peak * t) * (1 - Math.abs(p)), depth]
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (r + span / 2), spring / 2, 0.205, span, spring, 0.094, worn)
    k.box(x + s * (r + span * 0.862), spring / 2, 0.244, span * 0.276, spring, 0.046, limestone)
    panel(k, x + s * (r - 0.067), spring / 2, 0.188, 0.134, spring, 'portland:#66646a')
    if (wide) {
      // Deep lobes within a small carved ring. Expose the surrounding
      // ashlar all the way to the outer bead of the arch.
      const u = x + s * (r - 0.123),
        y = spring + rise - 0.024
      k.cyl(u, y, 0.181, 0.211, 0.23, 0.042, worn, 12, Math.PI / 2)
      k.cyl(u, y, 0.202, 0.178, 0.195, 0.018, 'portland:#65626a', 12, Math.PI / 2)
      for (let j = 0; j < 4; j++) {
        const a = (j * Math.PI) / 2
        const cx = u + 0.093 * Math.sin(a),
          cy = y + 0.093 * Math.cos(a)
        k.cyl(cx, cy, 0.22, 0.069, 0.095, 0.032, worn, 8, Math.PI / 2)
        k.cyl(cx, cy, 0.237, 0.045, 0.054, 0.009, 'portland:#736d70', 8, Math.PI / 2)
      }
      k.cyl(u, y, 0.244, 0.047, 0.071, 0.043, worn, 7, Math.PI / 2)
    } else {
      k.box(x + s * (r + 0.135), 3.06, 0.207, 0.099, 3.018, 0.102, worn)
    }
  }
  for (let i = -12; i < 12; i++) {
    const a = curve(i, 0, 0.219),
      b = curve(i + 1, 0, 0.219),
      c = curve(i + 1, 1, 0.265),
      d = curve(i, 1, 0.265)
    const l = curve(i, 0.724, 0.246),
      h = curve(i + 1, 0.724, 0.246)
    k.tri(a, b, h, worn, undefined, [0.52, 0.52, 0.97])
    k.tri(a, h, l, worn, undefined, [0.52, 0.97, 0.97])
    k.tri(l, h, c, limestone)
    k.tri(l, c, d, limestone)
    const e = curve(i + 1, 1.055, 0.17),
      f = curve(i, 1.055, 0.17)
    k.tri(d, c, e, worn)
    k.tri(d, e, f, worn)
  }
}

// Short worn fibres at the board edges. Both ends fade to the underlying
// tint. Stagger their heights independently on either side of each joint.
function wear(k: Kit, x: number, z: number, h: number, seed: number, tint: string, stile = false) {
  const count = stile ? 4 : 2
  for (let j = 0; j < count; j++) {
    const n = seed * 19 + j * 37
    const jitter = Math.sin(n * 1.849) * 759.434
    const y = (h * (j + 0.17 + 0.66 * (jitter - Math.floor(jitter)))) / count
    const w = 0.006 + 0.003 * Math.cos(n * 4.526)
    const r = 0.053 + 0.027 * Math.sin(n * 2.73)
    const a: Point = [x, y - r, z],
      b: Point = [x + w, y + 0.005, z],
      c: Point = [x + 0.002, y + r, z],
      d: Point = [x - w, y, z]
    const edge = stile ? 1 : 0.74 + (0.3 * y) / h
    const middle = edge * (stile ? 1.8 : 1.44)
    k.tri(a, b, d, tint, undefined, [edge, middle, middle])
    k.tri(d, b, c, tint, undefined, [middle, middle, edge])
  }
}

// Both entrances are closed in the walk. Cut the top of each board to
// the same curve as the existing stone archivolts. The lower courses,
// out of sight behind the 2011 hoarding, follow the two exposed rails.
export function gateOak(k: Kit, x: number, spring: number, rise: number, r: number) {
  hood(k, x, spring, rise, r)
  const big = r > 1.5
  const radius = r - 0.266,
    height = rise - 0.241
  const count = big ? 20 : 10
  const oak = big ? ['#66646d', '#52535d', '#5f5e67', '#706c76', '#5b5963'] : ['#484550', '#33343a', '#4f4a53']
  const fraction = (u: number) => Math.sqrt(Math.max(0, (4 - (1 + Math.abs(u)) ** 2) / 3))
  // Include the moulding's vertices as well as the board edges. Otherwise
  // the outer boards slice off the steep shoulders of the stone reveal.
  const boards = Array.from({ length: count + 1 }, (_, i) => (2 * i) / count - 1)
  const cuts = boards.concat(Array.from({ length: 25 }, (_, j) => gateCurve(j / 12 - 1))).sort((a, b) => a - b)
  const edge = (u: number): Point => [x + radius * u, spring + height * fraction(u), 0.179]
  const reveal = (u: number): Point => [x + (r - 0.134) * u, spring + (rise - 0.134) * fraction(u), 0.223]
  const outer = (u: number): Point => [x + r * u, spring + rise * fraction(u), 0.219]
  for (let j = 1; j < cuts.length; j++) {
    const l = cuts[j - 1],
      q = cuts[j]
    if (q - l < 0.00001) continue
    const a: Point = [x + radius * l, spring - 0.095, 0.179],
      b: Point = [x + radius * q, spring - 0.095, 0.179],
      c = edge(q),
      d = edge(l)
    const i = Math.floor(((1 + (l + q) / 2) * count) / 2)
    const finish = 'weatheredOak:' + oak[i % oak.length]
    k.tri(a, b, c, finish, undefined, [1.04, 1.04, 0.36])
    k.tri(a, c, d, finish, undefined, [1.04, 0.36, 0.36])
    k.tri(d, c, reveal(q), worn, undefined, [0.24, 0.24, 0.82])
    k.tri(d, reveal(q), reveal(l), worn, undefined, [0.24, 0.82, 0.82])
    k.tri(reveal(l), reveal(q), outer(q), 'portland:#66646a')
    k.tri(reveal(l), outer(q), outer(l), 'portland:#66646a')
  }
  for (let i = 0; i < count; i++) {
    const l = x + radius * boards[i],
      q = x + radius * boards[i + 1],
      y = spring - 0.095
    const tint = 'weatheredOak:' + oak[i % oak.length]
    // Continuous low-contrast grain follows the plank up to the spring.
    const cut = l + (q - l) * (0.45 + 0.19 * Math.sin(3.71 * i))
    const bands = [l, cut - 0.013, cut, cut + 0.017, q]
    const shade = [1, 1.1, 0.76, 1.05, 1]
    for (let j = 1; j < bands.length; j++) {
      const a: Point = [bands[j - 1], -0.107, 0.179],
        b: Point = [bands[j], -0.107, 0.179],
        c: Point = [bands[j], y, 0.179],
        d: Point = [bands[j - 1], y, 0.179]
      const p = shade[j - 1],
        v = shade[j]
      k.tri(a, b, c, tint, undefined, [0.74 * p, 0.74 * v, 1.04 * v])
      k.tri(a, c, d, tint, undefined, [0.74 * p, 1.04 * v, 1.04 * p])
    }
    wear(k, l + 0.024, 0.183, y, i * 2, tint)
    wear(k, q - 0.024, 0.183, y, i * 2 + 1, tint)
  }
  for (const u of boards.slice(1, -1)) {
    const [pos, h] = edge(u)
    k.box(pos, h / 2, 0.19, 0.017, h, 0.018, '#2b292a')
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (radius + 0.067), spring / 2, 0.199, 0.138, spring, 0.068, 'portland:#868385')
    const steps = big ? 5 : 3
    const w = radius / steps
    for (let j = 1; j <= steps; j++) {
      const u = x + s * w * j
      const tall = spring + height * fraction(j / steps)
      k.box(u, tall / 2, 0.203, 0.036, tall, 0.038, '#807d85')
      wear(k, u + s * 0.008, 0.225, tall, 72 + s * j, '#807d85', true)
      if (big && j < steps) {
        for (const y of [1.09, 2.34, 3.36]) {
          if (y < tall - 0.07) k.cyl(u, y, 0.224, 0.018, 0.024, 0.02, strap, 5, Math.PI / 2)
        }
      }
      for (const y of big ? [0.471, 1.703, 2.913] : [0.497, 1.736])
        k.cyl(u, y, 0.245, 0.032, 0.032, 0.029, strap, 6, Math.PI / 2)
    }
    for (const y of big ? [0.471, 1.703, 2.913] : [0.497, 1.736]) {
      k.box(x + (s * radius) / 2, y, 0.212, radius - 0.061, 0.14, 0.046, '#827d84')
      k.box(x + (s * radius) / 2, y + 0.041, 0.234, radius - 0.055, 0.022, 0.018, '#b6b5b6')
      k.box(x + (s * radius) / 2, y - 0.043, 0.234, radius - 0.055, 0.022, 0.018, strap)
    }
  }
  const stile = big ? spring + height : spring
  k.box(x, stile / 2, 0.221, 0.065, stile, 0.058, strap)
  if (big)
    for (let i = 1; i < 13; i++) k.cyl(x, i * 0.311, 0.256, 0.019, 0.026, 0.02, 'metal:#544f53', 5, Math.PI / 2)
  else {
    // The small light above the wicket survives above the open leaves
    // in Praefcke's 2011 photograph. Keep it clear of the central stile.
    k.box(x, 2.03, 0.211, 0.363, 0.378, 0.053, '#242326')
    panel(k, x, 2.03, 0.24, 0.28, 0.279, 'glass:#617777')
    for (const y of [1.861, 2.199]) k.box(x, y, 0.242, 0.399, 0.031, 0.047, strap)
  }
  k.box(x + 0.07, 1.12, 0.224, 0.124, 0.226, 0.037, strap)
  k.cyl(x + 0.065, 1.13, 0.268, 0.044, 0.044, 0.057, 'metal:#8c7560', 7, Math.PI / 2)
}
