import type { Kit } from '../kit'
import type { regionalDeck } from './bridgeDecks'
import { carterPlanting } from './carterPlanting'

// Eastern approach from Rustat Road. John Sutton, 27 August 2025.
// https://www.geograph.org.uk/photo/8135998
// The map gives the shared deck 2.70 m. Fit the foot strip, rails and
// paint to that width, leaving the deck profile and side guards intact.
type Strip = NonNullable<ReturnType<typeof regionalDeck>>[number]
type P = [number, number, number]
type Sample = (distance: number, right: number, rise?: number) => P
const half = 1.35
const paint = 'marking:#849194'
const binder = 'asphalt:#938f8c'

function quad(k: Kit, a: P, b: P, c: P, d: P, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

// Sample each side of the actual a-c collision diagonal. Even the
// crossfall at the street end is carried through to the cycle stencils.
function position({ a, b, c, d, start, end }: Strip): Sample {
  return (s, x, rise = 0) => {
    const u = 0.5 + x / (2 * half),
      v = s / (end - start)
    const axis = (i: number) =>
      u >= v ? a[i] + u * (b[i] - a[i]) + v * (c[i] - b[i]) : a[i] + u * (c[i] - d[i]) + v * (d[i] - a[i])
    return [axis(0), axis(1) + rise, axis(2)]
  }
}

// The opposing bicycles read across the ramp, one upside down. The
// arrows above them point along it. Dimensions estimated from the post.
function stencils(k: Kit, at: Sample, post: number) {
  for (const side of [-1, 1]) {
    // The downhill stencil is distinctly narrower in the reference.
    const point = (u: number, v: number) =>
      side < 0
        ? at(post - 3.53 + 1.15 * v, -0.735 + 0.95 * u, 0.006)
        : at(post - 3.57 - 0.9 * v, 0.682 - 0.68 * u + 0.08 * v, 0.006)
    const stroke = (u: number, v: number, r: number, s: number, w = 0.042) => {
      const scale = w / 2 / Math.hypot(r - u, s - v)
      const dx = (v - s) * scale,
        dz = (r - u) * scale
      quad(k, point(u - dx, v - dz), point(r - dx, s - dz), point(r + dx, s + dz), point(u + dx, v + dz), paint)
    }
    for (const hub of [-0.306, 0.306]) {
      const rim = (i: number, radius: number) =>
        point(hub + radius * Math.cos((i * Math.PI) / 7), -0.212 + radius * Math.sin((i * Math.PI) / 7))
      for (let i = 0; i < 14; i++)
        quad(k, rim(i, 0.156), rim(i, 0.193), rim(i + 1, 0.193), rim(i + 1, 0.156), paint)
    }
    stroke(-0.306, -0.212, -0.166, 0.35)
    stroke(-0.306, -0.212, -0.036, -0.212)
    stroke(-0.036, -0.212, -0.16, 0.298)
    stroke(-0.036, -0.212, 0.2, 0.218)
    stroke(-0.18, 0.218, 0.2, 0.218)
    stroke(0.306, -0.212, 0.17, 0.325)
    stroke(0.17, 0.325, 0.293, 0.325)
    stroke(-0.25, 0.35, -0.092, 0.35, 0.064)
    const x = side < 0 ? -0.674 : 0.432
    const arrow = (r: number, s: number) => at(post - 1.9 - side * s, x - side * r, 0.006)
    quad(k, arrow(-0.053, -0.48), arrow(0.053, -0.48), arrow(0.053, 0.158), arrow(-0.053, 0.158), paint)
    k.tri(arrow(-0.161, 0.158), arrow(0.161, 0.158), arrow(0, 0.49), paint)
  }
}

function footStrip(k: Kit, at: Sample, length: number) {
  // Split each material exactly on the deck diagonal, without a second
  // surface behind it. A dark repair precedes the paler strip uphill.
  const edge = (x: number) => [at(0, x), at(length * (0.5 + x / (2 * half)), x), at(length, x)]
  let previous = edge(-half)
  for (const [x, tint] of [
    [0.743, binder],
    [0.766, 'marking:#92958c'],
    [0.794, 'asphalt:#64615d'],
    [half, 'aggregate:#c9bfb0'],
  ] as const) {
    const [a, m, d] = previous
    const next = edge(x)
    const [b, n, c] = next
    if (x === half && length > 12) {
      const p = at(6, 0.794),
        q = at(6, half)
      quad(k, a, b, q, p, 'asphalt:#9a9591')
      quad(k, p, q, n, m, tint)
    } else {
      k.tri(a, b, n, tint)
      if (x !== 0.743) k.tri(a, n, m, tint)
    }
    if (x !== half) k.tri(m, n, c, tint)
    k.tri(m, c, d, tint)
    previous = next
  }
  if (length < 12) return
  for (const s of [3.3, 6, 11.1, 20.5]) {
    const stripe = s === 11.1
    const x = stripe ? 0.74 : half
    const w = stripe ? 0.105 : 0.031
    quad(
      k,
      at(s, -half, 0.005),
      at(s, x, 0.005),
      at(s + w, x, 0.005),
      at(s + w, -half, 0.005),
      stripe ? paint : 'asphalt:#696464'
    )
  }
}

function rail(k: Kit, at: Sample, length: number, side: number, mouth: boolean) {
  const x = side * half
  const point = (s: number, h: number) => at(s, x, h)
  const beam = (from: number, to: number, y: number, r: number, finish: string) =>
    k.rod(...point(from, y), ...point(to, y), r, finish, 6)
  beam(0, length, 0.016, 0.038, 'stone:#746f63')
  if (mouth) {
    // The short white returns flare out towards the street. End them
    // above both bicycle symbols, clear of the painted wheel outlines.
    const mark = (t: number, inset: number) =>
      at(length - 1.14 - 1.42 * t, x - (inset + 0.108 * (1 - t) ** 2) * side, 0.006)
    for (let i = 0; i < 4; i++) {
      const a = (side < 0 ? i : i + 1) / 4,
        b = (side < 0 ? i + 1 : i) / 4
      quad(k, mark(a, 0.08), mark(b, 0.08), mark(b, 0.132), mark(a, 0.132), paint)
    }
    return
  }
  const start = length > 12 ? 8.55 : 0
  const colour = side < 0 ? 'enamel:#719bc0' : 'enamel:#abb6b7'
  const edge = side < 0 ? 'metal:#6a8aa7' : 'metal:#929b9a'
  // Low dark rails behind the hedge run into blue and off-white sheets.
  if (start) {
    for (const y of [0.53, 1]) beam(0, start, y, 0.026, 'metal:#465349')
    for (let i = side > 0 ? 1 : 0; i < 6; i++) {
      const p = point((i * start) / 6, 0.52)
      k.cyl(...p, 0.032, 0.039, 1.02, 'metal:#465349', 6)
    }
  }
  const n = Math.ceil((length - start) / 1.53)
  const line = (i: number) => start + ((length - start) * i) / n
  for (let i = 0; i < n; i++) {
    const p = line(i),
      q = line(i + 1)
    const panel = i % 5 === 3 ? (side < 0 ? 'enamel:#638cb5' : 'enamel:#a3adb0') : colour
    const [a, b] = side < 0 ? [p, q] : [q, p]
    quad(k, point(a, 0.04), point(b, 0.04), point(b, 1.08), point(a, 1.08), panel)
    k.rod(...point(p, 0.025), ...point(p, 1.12), 0.029, edge, 5)
  }
  beam(start, length, 1.09, 0.025, edge)
}

function portal(k: Kit, strip: Strip, at: Sample) {
  // The red portal extends beyond the mapped deck. The survey steps
  // up to the crown at about 22 m ODN, 2.65 m above the ramp.
  const { a, b, cover } = strip
  const yaw = Math.atan2(a[2] - b[2], b[0] - a[0])
  const [x, y, z] = at(0, 0)
  const red = 'enamel:#a55c44'
  const rim = 'enamel:#617d8b'
  k.at(x, y, z, yaw, () => {
    k.box(0, cover + 0.12, 0, 4.94, 0.24, 0.23, red)
    k.box(0, cover + 0.265, 0, 5.02, 0.055, 0.27, 'metal:#65534d')
    // Pale rectangular housing on the header. No inscription is legible.
    k.box(0, cover + 0.241, 0.157, 0.89, 0.354, 0.14, 'metal:#4a5557')
    k.box(0, cover + 0.241, 0.231, 0.815, 0.281, 0.02, 'enamel:#bdba9b')
    for (const side of [-1, 1]) {
      k.box(side * 2.25, cover - 0.57, 0, 0.44, 1.14, 0.22, red)
      k.box(side * 1.718, cover - 0.21, 0, 0.624, 0.42, 0.22, red)
      k.box(side * 2.024, 0.881, 0.129, 0.107, 1.762, 0.125, rim)
      const arc = (i: number): P => {
        const t = (i * Math.PI) / 14
        return [side * (1.27 + 0.756 * Math.cos(t)), 1.752 + 0.818 * Math.sin(t), 0.136]
      }
      // Fold the surround back into the covered side, keeping the
      // shoulder outside the deck and the crown clear of the riders.
      const returnAt = (h: number): P => [side * 1.426, h, -0.68]
      const toe: P = [side * 2.026, -0.014, 0.136]
      const upper = 'metal:#6e828b'
      quad(k, toe, arc(0), returnAt(1.752), returnAt(0), upper)
      k.rod(...toe, ...returnAt(0), 0.06, rim, 6)
      for (let i = 0; i < 7; i++) {
        const a = arc(i),
          b = arc(i + 1)
        quad(k, a, b, returnAt(b[1]), returnAt(a[1]), upper)
        k.rod(...a, ...b, 0.084, rim, 7)
      }
      for (let i = 0; i < 9; i++)
        k.box(side * (0.46 + i * 0.241), cover + 0.338, 0, 0.032, 0.123, 0.04, 'metal:#64605b')
    }
    k.box(0, 2.57, 0.135, 2.55, 0.144, 0.14, rim)
  })
}

// Flaked cream paint exposes the steel at the top and a ragged line of
// rust around the foot. Colour the faces of one casing, without decals.
function guardPost(k: Kit, [x, y, z]: P) {
  const sides = 12
  function edge(i: number): P[] {
    const t = (2 * Math.PI * i) / sides
    const point = (h: number): P => [x + 0.084 * Math.sin(t), y + h, z + 0.084 * Math.cos(t)]
    const flake = 0.047 * Math.sin(5 * t) + 0.022 * Math.cos(2 * t)
    return [
      point(0),
      point(0.081 + 0.4 * flake),
      point(0.348 - flake),
      point(0.441 - 0.018 * Math.sin(3 * t)),
      point(0.879 + flake),
      point(1.011),
    ]
  }
  for (let i = 0; i < sides; i++) {
    const a = edge(i),
      b = edge(i + 1)
    const colours = [
      'metal:#4f4b43',
      i % 3 === 0 ? 'matte:#67392f' : 'matte:#844f39',
      i % 2 ? 'matte:#805449' : 'matte:#ad9280',
      i % 4 ? 'enamel:#a5a396' : 'enamel:#959288',
      i % 3 ? 'metal:#636461' : 'enamel:#918d7d',
    ]
    colours.forEach((tint, j) => quad(k, a[j], b[j], b[j + 1], a[j + 1], tint))
  }
  k.cyl(x, y + 1.014, z, 0.079, 0.084, 0.014, 'metal:#5e5d56', sides)
}

/** The open sections leading to the first covered bay. */
export function carterRamp(k: Kit, strip: Strip) {
  const at = position(strip),
    length = strip.end - strip.start
  const mouth = ((strip.tie ?? 0) & 1) !== 0
  if (mouth) {
    quad(k, strip.a, strip.b, strip.c, strip.d, binder)
    stencils(k, at, length)
    // Keep the right post on the existing guard line. A centre post
    // would obstruct the mapped route, so the middle stays open.
    guardPost(k, strip.c)
    carterPlanting(k)
  } else footStrip(k, at, length)
  for (const side of [-1, 1]) rail(k, at, length, side, mouth)
}

// The photograph aligns both feet and the tip near 35 m along the
// covered span from the eastern bridge node. The 2019 1 m EA surface
// has slight edge rises there but no resolved mast. Height estimated
// from the photograph, with the feet on the outside roof beams.
function carterFrame(k: Kit, at: Sample, s: number) {
  const steel = 'metal:#726b62'
  const clamp = 'metal:#52514c'
  for (const side of [-1, 1]) {
    const foot = side * 1.445,
      tip = side * 0.086
    k.rod(...at(s - 0.18, foot, 2.459), ...at(s + 0.18, foot, 2.459), 0.092, clamp, 7)
    k.rod(...at(s, foot, 2.462), ...at(s, tip, 10.55), 0.094, steel, 8)
    k.rod(...at(s, tip, 10.55), ...at(s, tip, 11.24), 0.094, steel, 8)
  }
  for (const h of [10.58, 11.16]) k.rod(...at(s, -0.18, h), ...at(s, 0.18, h), 0.071, clamp, 6)
}

/** Enclosed entry and light channel under the surveyed roof. */
export function carterCover(k: Kit, strip: Strip) {
  const at = position(strip)
  const length = strip.end - strip.start
  const crown = strip.cover + 0.18
  const beam = (x: number, y: number, r: number, finish: string) =>
    k.rod(...at(0, x, y), ...at(length, x, y), r, finish, 6)
  const diffuser = crown - 0.135
  quad(
    k,
    at(0, -0.086, diffuser),
    at(length, -0.086, diffuser),
    at(length, 0.086, diffuser),
    at(0, 0.086, diffuser),
    'light:#ffe99d'
  )
  for (const side of [-1, 1]) beam(side * 0.092, diffuser + 0.023, 0.029, 'metal:#4d5554')
  if (strip.start < 2) portal(k, strip, at)
  if (strip.start <= 35 && strip.end > 35) carterFrame(k, at, 35 - strip.start)
  for (const side of [-1, 1]) {
    const x = side * (half + 0.086)
    const [a, b] = side < 0 ? [0, length] : [length, 0]
    quad(k, at(a, x), at(b, x), at(b, x, strip.cover), at(a, x, strip.cover), 'metal:#788286')
    beam(side * 1.29, 0.79, 0.03, 'enamel:#e0d5b9')
  }
}
