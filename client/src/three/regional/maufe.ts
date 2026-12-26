import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, splay } from './chapelCourtStone'
import { bar, both, headLine, light, panel, parallel, quad, reveal, type Point } from './selwynStone'

// Details which Edward Maufe repeats round Chapel Court and North Court at St
// John's College: steel casements in thin stone frames, copper dormers, plain
// brick stacks, round stone arches and pipes under lantern shaped hoppers.
// Sizes come from two photographs, checked against the 2022 survey. Tints come
// from daylight photographs and are not measured colours.
// https://www.geograph.org.uk/photo/7110295
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_03.JPG
export const maufeBrick = 'stock:#bdaa9b'
export const headerBrick = 'stock:#a58e7e'
export const stackBrick = 'stock:#8a7567'
export const maufeTile = 'slate:#7d6a5c'
export const maufeStone = 'stone:#f1e6cd'
export const plinthStone = 'stone:#dcd2bd'
export const copper = 'matte:#86bba8'
export const copperShade = 'matte:#5f9384'
export const steel = 'enamel:#1f2a2c'
export const pipe = 'enamel:#24302f'
const collar = '#e4e4dc',
  gilt = 'metal:#c39a45'
const glasses = ['glass:#354153', 'glass:#38444f', 'glass:#333f50', 'glass:#3a4654']

/** Panes of one steel casement in front of a dark frame. */
export function steelLight(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  z: number,
  cols: number,
  rows: number,
  seed = 0
) {
  panel(k, l, r, low, high, z - 0.012, steel)
  const edge = 0.045,
    lead = 0.028
  const w = (r - l - 2 * edge + lead) / cols,
    h = (high - low - 2 * edge + lead) / rows
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const x = l + edge + i * w,
        y = low + edge + j * h
      // Old glass is never quite flat, so neighbouring panes catch different light.
      panel(k, x, x + w - lead, y, y + h - lead, z, glasses[(seed * 7 + i * 3 + j * 5) % 4])
    }
}

/** A window of the ranges, measured over its stone frame. Lights are given by their relative widths. */
export type Casement = {
  x: number
  w: number
  sill: number
  head: number
  lights?: number[]
  rows?: number
}
export const opening = ({ x, w, sill, head }: Casement) => light(x, w - 0.03, sill, head, 0, 0)

export function casement(k: Kit, { x, w, sill, head, lights = [1, 1, 1], rows = 4 }: Casement) {
  const jamb = 0.11,
    post = 0.09,
    back = -0.15
  const l = x - w / 2,
    r = x + w / 2,
    h = head - sill
  for (const u of [l + jamb / 2, r - jamb / 2])
    k.box(u, (sill + head) / 2, (0.03 + back) / 2, jamb, h, 0.03 - back, maufeStone)
  k.box(x, head - jamb / 2, (0.036 + back) / 2, w, jamb, 0.036 - back, maufeStone)
  k.box(x, sill + 0.035, -0.02, w + 0.14, 0.1, 0.25, maufeStone, 0.12)
  const sum = lights.reduce((a, b) => a + b, 0),
    clear = w - 2 * jamb - (lights.length - 1) * post
  let u = l + jamb
  lights.forEach((part, i) => {
    const wide = (clear * part) / sum
    steelLight(
      k,
      u,
      u + wide,
      sill + 0.08,
      head - jamb,
      -0.11,
      wide > 0.85 ? 2 : 1,
      rows,
      Math.round(x * 3) + i
    )
    u += wide
    if (i < lights.length - 1)
      k.box(u + post / 2, (sill + head) / 2, (0.012 + back) / 2, post, h - 0.1, 0.012 - back, maufeStone)
    u += post
  })
}

/** Roof slope through the eave (z, y), which rises backwards by its slope. */
export type Slope = { z: number; y: number; rise: number }
const roofAt = ({ z, y, rise }: Slope, h: number) => z - (h - y) / rise

/** Box dormer in copper sheet, with a flat top and wedge-shaped cheeks. */
export function copperDormer(k: Kit, x: number, w: number, low: number, high: number, slope: Slope) {
  const face = roofAt(slope, low) + 0.05,
    back = roofAt(slope, high) - 0.1
  const l = x - w / 2,
    r = x + w / 2,
    t = 0.13
  // The sheet turns outwards round the front like a picture frame.
  for (const u of [l + t / 2, r - t / 2]) k.box(u, (low + high) / 2, face - 0.03, t, high - low, 0.24, copper)
  k.box(x, low + 0.04, face, w + 0.06, 0.09, 0.3, copper)
  k.box(x, high - 0.05, face - 0.01, w + 0.1, 0.12, 0.34, copper)
  quad(
    k,
    [l - 0.05, high, face + 0.14],
    [r + 0.05, high, face + 0.14],
    [r + 0.05, high + 0.03, back],
    [l - 0.05, high + 0.03, back],
    copperShade
  )
  for (const [u, s] of [
    [l, -1],
    [r, 1],
  ]) {
    const a: Point = [u, low, face],
      b: Point = [u, high, face],
      c: Point = [u, high, back],
      d: Point = [u, low, face - 0.1]
    if (s > 0) quad(k, a, d, c, b, copper)
    else quad(k, d, a, b, c, copper)
  }
  const lights = w > 2.4 ? 4 : w > 1.6 ? 3 : 2,
    clear = w - 2 * t
  for (let i = 0; i < lights; i++) {
    const a = l + t + (clear * i) / lights
    steelLight(k, a, a + clear / lights, low + 0.1, high - 0.12, face - 0.06, 1, 4, Math.round(x) + i)
  }
}

/** Plain stack over the ridge. Its upper courses were rebuilt in paler brick. */
export function brickStack(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  low: number,
  high: number,
  slope: Slope
) {
  const turn = low + (high - low) * 0.42
  const at = (o: number): [number, number, number, number] => [
    x - w / 2 - o,
    x + w / 2 + o,
    z - d / 2 - o,
    z + d / 2 + o,
  ]
  block(k, ...at(0), low - 1.6, turn, stackBrick)
  block(k, ...at(0.012), turn, high - 0.27, headerBrick)
  block(k, ...at(0.05), high - 0.27, high - 0.18, headerBrick)
  block(k, ...at(0.1), high - 0.18, high - 0.09, headerBrick)
  splay(k, at(0), 0.14, high - 0.09, high, 'stone:#8e897f')
  block(k, ...at(-0.1), high - 0.05, high + 0.004, '#3a3431')
  // Copper apron in front, with steps of sheet up both sides.
  const front = z + d / 2,
    foot = slope.y + (slope.z - front) * slope.rise
  k.box(x, foot + 0.02, front + 0.05, w + 0.22, 0.2, 0.09, copper, -0.35)
  const run = Math.min(d / 2, front - roofAt(slope, slope.y + 5.6))
  for (const s of both)
    k.box(
      x + s * (w / 2 + 0.03),
      foot + (run * slope.rise) / 2 + 0.06,
      front - run / 2,
      0.07,
      0.15,
      Math.hypot(run, run * slope.rise),
      copper,
      Math.atan(slope.rise)
    )
}

/** Dentils and a brick band under a copper gutter. */
export function brickCornice(k: Kit, l: number, r: number, low: number, tint = headerBrick) {
  const x = (l + r) / 2,
    w = r - l,
    n = Math.round(w / 0.225)
  k.box(x, low + 0.11, 0.015, w, 0.22, 0.05, tint)
  for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * w) / n, low + 0.29, 0.05, 0.11, 0.12, 0.12, tint)
  k.box(x, low + 0.29, 0.005, w, 0.14, 0.04, '#4b3830')
  k.box(x, low + 0.42, 0.07, w, 0.14, 0.16, tint)
  k.box(x, low + 0.53, 0.1, w, 0.08, 0.22, tint)
}
export function gutter(k: Kit, l: number, r: number, y: number, z: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y, z, w, 0.13, 0.15, 'matte:#3f6158')
  k.box(x, y + 0.075, z + 0.02, w, 0.03, 0.19, 'matte:#5b8276')
}

/** Rainwater pipe with pale brackets below a hopper shaped like a street lantern. */
export function lanternPipe(k: Kit, x: number, low: number, high: number) {
  const z = 0.14
  k.cyl(x, (low + high) / 2, z, 0.055, 0.055, high - low, pipe, 10)
  for (let i = 0, y = low + 0.35; y < high; y += i++ ? 1.55 : 0.4) {
    k.cyl(x, y, z, 0.075, 0.075, 0.07, collar, 10)
    k.box(x, y, 0.05, 0.07, 0.06, 0.12, pipe)
  }
  k.cyl(x, high + 0.1, z + 0.03, 0.17, 0.07, 0.2, pipe, 6)
  k.cyl(x, high + 0.38, z + 0.03, 0.19, 0.17, 0.36, pipe, 6)
  k.cyl(x, high + 0.59, z + 0.03, 0.12, 0.23, 0.07, pipe, 6)
  k.cyl(x, high + 0.7, z + 0.03, 0.02, 0.12, 0.17, pipe, 6)
  k.ball(x, high + 0.4, z + 0.2, 0.06, 0.09, 0.02, gilt)
}

export type RoundArch = {
  x: number
  /** Clear width between the stone jambs. */
  w: number
  foot: number
  spring: number
  /** Width of the stone face round the opening and depth of its reveal. */
  face: number
  depth: number
  keystone?: number
}
export const archHole = ({ x, w, foot, spring }: RoundArch) => light(x, w, foot, spring, w / 2, 0)

/** Stone arch in two orders on square jambs with moulded imposts. */
export function roundArch(k: Kit, o: RoundArch, tint = maufeStone) {
  const { x, w, foot, spring, face, depth, keystone } = o
  const hole = light(x, w, foot, spring, w / 2, depth, tint)
  reveal(k, hole, headLine(hole, 9), 0.05, false)
  const inner = headLine(hole, 9),
    outer = headLine(parallel(hole, face), 9)
  let run = 0
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]],
      s = Math.hypot(c[0] - d[0], c[1] - d[1])
    const at = ([p, q]: Vec2, z: number): Point => [p, q, z]
    quad(k, at(a, 0.05), at(b, 0.05), at(c, 0.05), at(d, 0.05), tint, [
      [0, run],
      [0, run + s],
      [face, run + s],
      [face, run],
    ])
    quad(k, at(d, 0.05), at(c, 0.05), at(c, -0.02), at(d, -0.02), tint, undefined, [1, 0.8])
    run += s
  }
  bar(k, headLine(parallel(hole, face - 0.07), 8), 0.1, 0.09, 0.06, tint)
  for (const s of both) {
    const l = s < 0 ? x - w / 2 - face : x + w / 2,
      r = l + face
    block(k, l, r, -0.02, 0.05, foot, spring, tint)
    block(k, l - 0.03, r + 0.03, -0.02, 0.1, foot, foot + 0.42, plinthStone)
    // The imposts run back into the reveal.
    const inside = s < 0 ? [l - 0.04, r + 0.045] : [l - 0.045, r + 0.04]
    block(k, inside[0], inside[1], 0.05 - depth, 0.11, spring - 0.11, spring - 0.035, tint)
    block(k, inside[0] + 0.015, inside[1] - 0.015, 0.05 - depth, 0.085, spring - 0.16, spring - 0.11, tint)
  }
  if (keystone) {
    const y = spring + w / 2
    const high = y + face + keystone
    const q = (d: number, h: number, z: number): Point => [x + d, h, z]
    quad(k, q(-0.12, y - 0.04, 0.17), q(0.12, y - 0.04, 0.17), q(0.18, high, 0.17), q(-0.18, high, 0.17), tint)
    quad(
      k,
      q(0.12, y - 0.04, 0.17),
      q(0.12, y - 0.04, 0),
      q(0.18, high, 0),
      q(0.18, high, 0.17),
      tint,
      undefined,
      [0.9, 0.7]
    )
    quad(
      k,
      q(-0.12, y - 0.04, 0),
      q(-0.12, y - 0.04, 0.17),
      q(-0.18, high, 0.17),
      q(-0.18, high, 0),
      tint,
      undefined,
      [0.7, 0.9]
    )
    quad(
      k,
      q(-0.12, y - 0.04, 0),
      q(0.12, y - 0.04, 0),
      q(0.12, y - 0.04, 0.17),
      q(-0.12, y - 0.04, 0.17),
      tint,
      undefined,
      [0.5, 0.6]
    )
    k.box(x, high + 0.03, 0.08, 0.42, 0.07, 0.24, tint)
  }
}

/** Raised stone cut to an outline, with sloping sides. The outline runs anticlockwise. */
export function relief(k: Kit, line: Vec2[], z: number, high: number, tint: string, splayed = 0.03) {
  const n = line.length
  const middle = line.reduce<Vec2>(([x, y], [u, v]) => [x + u / n, y + v / n], [0, 0])
  // Pull the front face in a little. Good enough for shapes without long arms.
  const top = line.map(([x, y], i): Vec2 => {
    const [a, b] = line[(i + n - 1) % n],
      [c, d] = line[(i + 1) % n],
      l = Math.hypot(c - a, d - b) || 1
    return [x - ((d - b) / l) * splayed, y + ((c - a) / l) * splayed]
  })
  const flat = top.map(([x, y]) => new Vector2(x, y))
  for (const [a, b, c] of ShapeUtils.triangulateShape(flat, []))
    k.tri([...top[a], high], [...top[b], high], [...top[c], high], tint)
  line.forEach((p, i) => {
    const j = (i + 1) % n,
      q = line[j]
    // Light falls from above, so the lower sides of a carving are the darker ones.
    const down = p[1] + q[1] < 2 * middle[1] ? 0.55 : 0.85
    quad(k, [...p, z], [...q, z], [...top[j], high], [...top[i], high], tint, undefined, [down * 0.8, down])
  })
}
