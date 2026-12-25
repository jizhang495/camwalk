import type { Vec2 } from '../../geo'
import { opening, panel, stroke, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import {
  band,
  both,
  brick,
  cap,
  coping,
  cornice,
  flat,
  metal,
  oldTiles,
  pane,
  shade,
  spread,
  steelWindow,
  stone,
  tiled,
  timber,
  towerTiles,
  wall,
  weathered,
} from './universityLibraryParts'
import { depth, front, porchBlock } from './libraryPlan'
import type { P3 } from './placeParts'

// The tower and the entrance of the University Library, drawn in the frame of
// the front: +X north, +Z east, with the main door at x = 0. Heights are metres
// above the drive. They scale from Michael Behrend's photograph of 14 March 2014
// against the 2019 surface survey, and agree with it to about 0.2 m.
const bronze = 'enamel:#2f4a44',
  dark = 'enamel:#233732',
  pale = 'portland:#d7c4a8'
const turns = [0, 1, 2, 3].map((n) => (n * Math.PI) / 2)

/** One stone with a pitched edge. Corners run anticlockwise as seen from outdoors. */
function rock(k: Kit, ring: Vec2[], back: number, face: number, finish = stone, edge = 0.04) {
  const [cx, cy] = [0, 1].map((n) => ring.reduce((total, p) => total + p[n], 0) / 4)
  const inner = ring.map(([x, y]): Vec2 => {
    const d = Math.hypot(x - cx, y - cy)
    return [x + ((cx - x) * edge * 1.3) / d, y + ((cy - y) * edge * 1.3) / d]
  })
  const quad = (a: P3, b: P3, c: P3, d: P3) => {
    k.tri(a, b, c, finish)
    k.tri(a, c, d, finish)
  }
  ring.forEach((p, i) => {
    const j = (i + 1) % 4,
      q = ring[j]
    quad([...p, back], [...q, back], [...q, face - edge], [...p, face - edge])
    quad([...p, face - edge], [...q, face - edge], [...inner[j], face], [...inner[i], face])
  })
  const [a, b, c, d] = inner.map((p): P3 => [...p, face])
  quad(a, b, c, d)
}
const oblong = (l: number, r: number, lo: number, hi: number): Vec2[] => [
  [l, lo],
  [r, lo],
  [r, hi],
  [l, hi],
]

// The five courses of rock-faced stone at the foot of the porch.
const courses = [1.4, 1.83, 2.13, 2.56, 2.86, 3.35]
function rustication(k: Kit, [from, to]: Vec2, z: number, face: number, shift = 0) {
  courses.slice(1).forEach((hi, i) => {
    const lo = courses[i],
      n = Math.max(1, Math.round((to - from) / 0.95)),
      step = (to - from) / n
    // The joints of each course sit over the middle of the stones below.
    const cuts = [
      from,
      ...Array.from({ length: n }, (_, j) => from + step * (j + ((i + shift) % 2 ? 0.5 : 1))),
      to,
    ]
    for (let j = 1; j < cuts.length; j++)
      if (cuts[j] - cuts[j - 1] > 0.1)
        rock(
          k,
          oblong(cuts[j - 1] + 0.008, cuts[j] - 0.008, lo + 0.008, hi - 0.008),
          z,
          face,
          (i + j) % 3 ? stone : pale
        )
  })
}

const arch = { r: 2.33, ring: 2.62, spring: 6.03, back: -0.62 }

/** Visible length of a line behind the arch, above a given height. */
function clip([x, y]: Vec2, [dx, dy]: Vec2, low: number): [Vec2, Vec2] | undefined {
  let from = -1e3,
    to = 1e3
  const cut = (at: number, d: number, limit: number, side: number) => {
    if (Math.abs(d) < 1e-9) return (at - limit) * side >= 0
    const t = (limit - at) / d
    if (d * side > 0) from = Math.max(from, t)
    else to = Math.min(to, t)
    return true
  }
  const r = arch.r
  if (!cut(x, dx, -r, 1) || !cut(x, dx, r, -1) || !cut(y, dy, low, 1) || !cut(y, dy, arch.spring + r, -1))
    return
  const ends = [from, to].map((t): Vec2 => [x + dx * t, y + dy * t])
  const v = y - arch.spring,
    b = x * dx + v * dy,
    q = b * b - (dx * dx + dy * dy) * (x * x + v * v - r * r)
  const bend = ends.map((p, i): Vec2 | undefined => {
    if (p[1] <= arch.spring || Math.hypot(p[0], p[1] - arch.spring) <= r + 1e-6) return p
    if (q <= 0) return
    const t = (-b + (i ? 1 : -1) * Math.sqrt(q)) / (dx * dx + dy * dy)
    return [x + dx * t, y + dy * t]
  })
  const [p, s] = bend
  if (from < to && p && s && (s[0] - p[0]) * dx + (s[1] - p[1]) * dy > 0.05) return [p, s]
}

/** Bronze screen across the arch: a square grid with a cross in each cell. */
function screen(k: Kit, foot: number) {
  const { r, spring, back } = arch,
    top = 3.75,
    cell = (2 * r) / 11
  const n = 20
  const rim = Array.from({ length: n + 1 }, (_, i): P3 => {
    const a = (i / n) * Math.PI
    return [r * Math.cos(a), spring + r * Math.sin(a), back - 0.03]
  })
  flat(k, [-r, r], [top, spring], back - 0.03, 'glass:#35443f')
  for (let i = 1; i <= n; i++) k.tri([0, spring, back - 0.03], rim[i - 1], rim[i], 'glass:#35443f')
  const line = (p: Vec2, d: Vec2, width: number, z: number) => {
    const ends = clip(p, d, top)
    if (ends) stroke(k, ...ends[0], ...ends[1], z, width, bronze)
  }
  for (let i = 1; i < 11; i++) line([-r + i * cell, 0], [0, 1], 0.045, back + 0.02)
  for (let i = 0; i < 11; i++) line([0, top + i * cell], [1, 0], 0.045, back + 0.021)
  for (let i = -11; i < 12; i++)
    for (const s of both) line([-s * r, top + i * cell], [1, s], 0.032, back + 0.012)

  // Doorcase, side lights with carved panels above, and the lantern.
  const w = 1.275,
    door = 0.9,
    head = foot + 2.25
  for (const s of both) {
    const mid = (s * (w + r)) / 2,
      side = r - w
    flat(k, [mid - side / 2, mid + side / 2], [foot, 3.2], back - 0.03, 'glass:#26312f')
    for (let i = 1; i < 3; i++)
      panel(k, mid + (i / 3 - 0.5) * side, (foot + 3.2) / 2, back + 0.02, 0.045, 3.2 - foot, bronze)
    const rows = Math.round((3.2 - foot - 0.3) / (side / 3)),
      step = (2.9 - foot) / rows
    for (let i = 0; i <= rows; i++) panel(k, mid, foot + 0.3 + i * step, back + 0.021, side, 0.045, bronze)
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < 3; j++) {
        const l = mid + (j / 3 - 0.5) * side,
          y = foot + 0.3 + i * step
        stroke(k, l, y, l + side / 3, y + step, back + 0.012, 0.032, bronze)
        stroke(k, l, y + step, l + side / 3, y, back + 0.013, 0.032, bronze)
      }
    k.box(mid, foot + 0.15, back, side, 0.3, 0.08, bronze)
    k.box(mid, 3.48, back, side, 0.54, 0.09, bronze)
    k.box(mid, 3.48, back + 0.05, side - 0.2, 0.34, 0.04, 'enamel:#3d5d54')
    for (const [a, b] of [
      [-0.28, 0.04],
      [-0.1, -0.05],
      [0.1, 0.05],
      [0.28, -0.04],
    ])
      k.ball(mid + a, 3.48 + b, back + 0.07, 0.075, 0.09, 0.04, bronze)
    k.box(s * (r - 0.05), (foot + spring) / 2, back + 0.02, 0.1, spring - foot, 0.12, dark)
    k.box(s * (w - 0.19), (foot + 3.2) / 2, back + 0.16, 0.375, 3.2 - foot, 0.4, bronze)
    k.box(s * (w - 0.19), (foot + 3.2) / 2 + 0.1, back + 0.37, 0.2, 2.8 - foot, 0.03, 'enamel:#3d5d54')
    k.box(s * (w - 0.19), foot + 0.12, back + 0.2, 0.41, 0.24, 0.42, bronze)
    k.box(s * (door - 0.02), foot + 1.12, back - 0.5, 0.04, 2.25, 1, dark)
  }
  k.box(0, 3.78, back + 0.02, 2 * r, 0.09, 0.14, bronze)
  k.box(0, (head + 3.62) / 2, back + 0.16, 2 * w, 3.62 - head, 0.4, bronze)
  k.box(0, (head + 3.6) / 2 + 0.02, back + 0.37, 1.7, Math.min(0.2, 3.4 - head), 0.03, 'enamel:#3d5d54')
  k.box(0, 3.69, back + 0.2, 2 * w + 0.22, 0.14, 0.5, bronze)
  // Scrolls that rise to the lantern.
  const scroll: Vec2[] = [
    [0, 0.5],
    [0.17, 0.48],
    [0.3, 0.33],
    [0.52, 0.26],
    [0.75, 0.13],
    [1, 0.09],
    [1.2, 0.12],
    [1.3, 0],
  ]
  for (const s of both)
    for (let i = 1; i < scroll.length; i++) {
      const [a, b] = [scroll[i - 1], scroll[i]].map(([x, y]): Vec2 => [s * x, 3.76 + y])
      const z = back + 0.3
      const [p, q] = s > 0 ? [a, b] : [b, a]
      k.tri([p[0], 3.76, z], [q[0], 3.76, z], [...q, z], bronze)
      k.tri([p[0], 3.76, z], [...q, z], [...p, z], bronze)
      k.rod(...a, z, ...b, z, 0.045, bronze, 6)
      k.rod(...a, z - 0.12, ...b, z - 0.12, 0.045, bronze, 6)
    }
  for (const s of both) k.cyl(s * 1.2, 3.83, back + 0.27, 0.09, 0.09, 0.2, bronze, 10, Math.PI / 2)
  k.box(0, 4.02, back + 0.33, 0.24, 0.26, 0.05, 'enamel:#4a6c60')
  k.cyl(0, 4.36, back + 0.26, 0.05, 0.09, 0.2, bronze, 8)
  k.cyl(0, 4.5, back + 0.26, 0.15, 0.1, 0.09, bronze, 6)
  k.cyl(0, 4.75, back + 0.26, 0.14, 0.12, 0.42, '!#e8c98d', 6)
  for (const t of spread(0, (Math.PI * 5) / 3, 6))
    k.rod(
      0.12 * Math.sin(t),
      4.54,
      back + 0.26 + 0.12 * Math.cos(t),
      0.145 * Math.sin(t),
      4.96,
      back + 0.26 + 0.145 * Math.cos(t),
      0.014,
      dark,
      4
    )
  k.cyl(0, 5.02, back + 0.26, 0.06, 0.19, 0.13, bronze, 6)
  k.cyl(0, 5.24, back + 0.26, 0.012, 0.05, 0.36, bronze, 6)

  // The lobby is dark behind the open bronze doors.
  flat(k, [-door, door], [foot, head], back - 1, 'glass:#1d2524')
  k.box(0, head + 0.02, back - 0.5, 1.8, 0.05, 1, dark)
  k.box(0, foot + 1.1, back - 0.97, 0.09, 2.2, 0.05, 'enamel:#55483a')
  for (const s of both) {
    k.box(s * 0.82, foot + 1.1, back - 0.97, 0.08, 2.2, 0.05, 'enamel:#55483a')
    k.box(s * 0.42, foot + 1.02, back - 0.95, 0.72, 0.05, 0.03, 'metal:#a98c58')
    k.box(s * 0.42, foot + 2.05, back - 0.97, 0.8, 0.08, 0.05, 'enamel:#55483a')
  }
  k.box(0, foot + 0.012, back - 0.2, 1.8, 0.03, 1.5, 'matte:#3a3835')
}

/** Voussoirs, jamb stones and the smooth ring inside them. */
function archStones(k: Kit, foot: number) {
  const { r, ring, spring, back } = arch,
    n = 29,
    set = -0.1
  const at = (radius: number, a: number, z: number): P3 => [
    radius * Math.cos(a),
    spring + radius * Math.sin(a),
    z,
  ]
  const quad = (a: P3, b: P3, c: P3, d: P3, near = 1, far = near) => {
    k.tri(a, b, c, stone, undefined, [near, near, far])
    k.tri(a, c, d, stone, undefined, [near, far, far])
  }
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI,
      b = ((i + 1) / n) * Math.PI,
      out = i % 2 ? ring + 0.93 : ring + 1.08,
      gap = 0.0025
    rock(
      k,
      [
        [ring * Math.cos(a + gap), spring + ring * Math.sin(a + gap)],
        [out * Math.cos(a + gap), spring + out * Math.sin(a + gap)],
        [out * Math.cos(b - gap), spring + out * Math.sin(b - gap)],
        [ring * Math.cos(b - gap), spring + ring * Math.sin(b - gap)],
      ],
      set,
      i % 2 ? 0.13 : 0.17,
      i % 3 ? stone : pale
    )
    quad(at(r, a, set), at(ring, a, set), at(ring, b, set), at(r, b, set))
    quad(at(r, b, back), at(r, a, back), at(r, a, set), at(r, b, set), 0.6, 1)
  }
  for (const s of both) {
    const [l, m] = s > 0 ? [r, ring] : [-ring, -r]
    flat(k, [l, m], [foot, spring], set, stone)
    const x = s * r
    if (s < 0) quad([x, foot, set], [x, foot, back], [x, spring, back], [x, spring, set])
    else quad([x, foot, back], [x, foot, set], [x, spring, set], [x, spring, back])
    // Six tall stones between six thin ones on each side.
    const pair = (spring - 3.35) / 6
    for (let i = 0; i < 12; i++) {
      const lo = 3.35 + (i >> 1) * pair + (i % 2 ? pair * 0.62 : 0),
        hi = 3.35 + (i >> 1) * pair + (i % 2 ? pair : pair * 0.62),
        out = ring + (i % 2 ? 0.93 : 1.08)
      const [a, b] = s > 0 ? [ring, out] : [-out, -ring]
      rock(
        k,
        oblong(a, b, lo + 0.006, hi - 0.006),
        set,
        i % 2 ? 0.13 : 0.17,
        i % 3 ? stone : pale,
        i % 2 ? 0.03 : 0.04
      )
    }
  }
}

/** The two stone blocks that stand at the foot of the porch. */
function cornerBlock(k: Kit, foot: number) {
  const { u, w, front: face } = porchBlock,
    d = face - depth.porch + 0.6
  for (const s of both)
    k.at(s * u, 0, face - d / 2, 0, () => {
      k.box(0, (foot + 1.2) / 2 - 0.1, 0.12, w + 0.5, 1.4 - foot, d + 0.24, weathered)
      k.box(0, 1.33, 0.05, w + 0.2, 0.16, d + 0.1, pale)
      k.box(0, 2.3, 0, w - 0.1, 2.2, d - 0.1, pale)
      rustication(k, [-w / 2, w / 2], d / 2 - 0.06, d / 2 + 0.05, 1)
      for (const t of both)
        k.at(0, 0, 0, (t * Math.PI) / 2, () => rustication(k, [-d / 2, d / 2], w / 2 - 0.06, w / 2 + 0.05))
      k.box(0, 3.42, 0, w + 0.1, 0.14, d + 0.1, pale)
      k.box(0, 3.54, 0, w + 0.3, 0.12, d + 0.3, weathered)
      k.box(0, 3.66, 0, w + 0.16, 0.14, d + 0.16, weathered)
      k.box(0, 3.76, 0, w - 0.3, 0.08, d - 0.3, weathered)
    })
}

/** Brick under a low gable, with deep bracketed eaves. */
function gable(k: Kit) {
  const over = 0.8,
    face = depth.porch,
    tip = 7.75,
    apex = 20.5,
    low = 17.05,
    fall = (apex - low) / tip,
    back = 4.1,
    lip = face + over
  const y = (x: number, drop = 0) => apex - Math.abs(x) * fall - drop
  k.at(0, 0, face - 0.12, 0, () => {
    const vents = Array.from({ length: 9 }, (_, i) => opening((i - 4) * 1.42, 0.62, 16.15, 16.5, 0.22))
    wall(k, 2 * front.porch, [15.9, 16.62], brick, vents)
    for (const { x } of vents) flat(k, [x - 0.31, x + 0.31], [16.15, 16.5], -0.21, 'matte:#4d4a47')
    k.box(0, 16.66, 0.02, 2 * front.porch + 0.06, 0.09, 0.12, pale)
    // Tympanum, up to the boards.
    const w = front.porch,
      side = y(w, 0.3)
    flat(k, [-w, w], [16.7, side], 0, brick)
    k.tri([-w, side, 0], [w, side, 0], [0, y(0, 0.3), 0], brick)
    // Honeycomb vent.
    for (let i = -4; i <= 4; i++)
      for (let j = -9; j <= 9; j++)
        if ((i + j) % 2 === 0 && Math.abs(i) / 4.5 + Math.abs(j) / 9.5 <= 1)
          panel(k, j * 0.085, 18.25 + i * 0.085, 0.004, 0.07, 0.07, shade)
  })
  for (const s of both) {
    // Side walls of the attic, then tiles, boards and rafter ends.
    k.at(s * (front.porch - 0.1), 0, (face + back) / 2 - 0.06, (s * Math.PI) / 2, () =>
      flat(k, [-(face - back) / 2 - 0.1, (face - back) / 2 + 0.1], [15.9, y(front.porch, 0.2)], 0, brick)
    )
    const eave: P3[] =
      s > 0
        ? [
            [tip, low, lip],
            [tip, low, back - 0.3],
            [0, apex, back - 0.3],
            [0, apex, lip],
          ]
        : [
            [-tip, low, back - 0.3],
            [-tip, low, lip],
            [0, apex, lip],
            [0, apex, back - 0.3],
          ]
    tiled(k, eave, oldTiles)
    const run = Math.hypot(tip, apex - low),
      pitch = Math.atan(fall)
    k.at(0, 0, 0, 0, () => {
      const slab = (t: number, drop: number, w: number, h: number, z: number, d: number) =>
        k.box(s * tip * t, y(tip * t, drop), z, w, h, d, timber, 0, 0, -s * pitch)
      slab(0.5, 0.13, run, 0.05, (lip + back) / 2, lip - back)
      slab(0.5, 0.1, run + 0.03, 0.17, lip - 0.02, 0.07)
      slab(0.5, 0.2, run - 0.3, 0.12, face + 0.04, 0.14)
      for (const t of spread(0.06, 0.97, 11)) {
        slab(t, 0.24, 0.13, 0.18, face + over / 2 - 0.04, over - 0.1)
        slab(t, 0.38, 0.11, 0.14, face + over / 4, over / 2)
      }
      k.box(s * tip, low - 0.06, (lip + back) / 2, 0.06, 0.15, lip - back, timber)
      for (const z of spread(back + 0.3, face - 0.2, 3))
        k.box(s * (tip - 0.42), low - 0.02, z, 0.75, 0.2, 0.12, timber, 0, 0, -s * pitch)
    })
  }
  cap(k, [0, apex, back - 0.3], [0, apex, lip])
}

/** The gabled entrance, 13.9 m wide. */
export function porch(k: Kit, foot: number) {
  const w = 2 * front.porch,
    { ring, spring } = arch,
    crown = spring + ring,
    half = w / 2
  k.at(0, 0, depth.porch, 0, () => {
    const windows = [-3.97, -1.32, 1.32, 3.97].map((x) => opening(x, 1.3, 11.1, 13, 0.22))
    wall(k, w, [crown, 14.7], brick, windows)
    for (const s of both) {
      flat(k, s > 0 ? [ring, half] : [-half, -ring], [3.35, crown], 0, brick)
      flat(k, s > 0 ? [ring, half] : [-half, -ring], [foot, 3.35], 0, 'portland:#b5a68e')
      k.box((s * (ring + half)) / 2, (foot + 1.4) / 2, 0.02, half - ring, 1.4 - foot, 0.2, stone)
      rustication(k, s > 0 ? [ring, 5.85] : [-5.85, -ring], -0.02, 0.13, s > 0 ? 0 : 1)
      // Brickwork between the square field and the arch.
      const n = 12
      for (let i = 0; i < n; i++) {
        const [a, b] = [i, i + 1].map((j): P3 => {
          const t = (j / n) * (Math.PI / 2)
          return [s * ring * Math.cos(t), spring + ring * Math.sin(t), 0]
        })
        const corner: P3 = [s * ring, crown, 0]
        if (s > 0) k.tri(corner, b, a, brick)
        else k.tri(corner, a, b, brick)
      }
    }
    archStones(k, foot)
    screen(k, foot)
    for (const o of windows) {
      steelWindow(k, o, 4, 7, { heavy: 4, sill: false })
      k.box(o.x, 10.97, 0.04, 1.44, 0.24, 0.3, stone)
      panel(k, o.x + 0.02, 10.38, 0.004, 0.23, 0.2, shade)
    }
    k.box(0, 10.94, 0, w + 0.1, 0.16, 0.12, stone)
    k.box(0, 15.02, 0, w + 0.06, 0.65, 0.08, stone)
    k.box(0, 15.39, 0, w + 0.14, 0.12, 0.16, stone)
    cornice(k, w, 15.42, [1, 1])
  })
  const mid = (depth.porch + depth.recess) / 2,
    long = depth.porch - depth.recess
  for (const s of both)
    k.at(s * half, 0, mid, (s * Math.PI) / 2, () => {
      const o = opening(s * 1.95, 1.3, 11.1, 13, 0.22)
      wall(k, long, [foot, 14.7], brick, [o])
      steelWindow(k, o, 4, 7, { heavy: 4 })
      k.box(0, 10.94, 0, long, 0.16, 0.12, stone)
      band(k, long, [3.4, 3.6, 4.05])
      k.box(0, 15.02, 0, long, 0.65, 0.08, stone)
      k.box(0, 15.39, 0, long, 0.12, 0.16, stone)
      cornice(k, long, 15.42, s > 0 ? [2, 0] : [0, 2])
    })
  cornerBlock(k, foot)
  gable(k)
}

const slits = [-2, -1, 0, 1, 2].map((n) => n * 1.48)
/** One side of the tower. Only the west side has blind outer bays, only the east and west have glazed slits. */
function side(k: Kit, glazed: number[], lit: number[]) {
  const face = 6.8,
    back = 6.58,
    field = 6.025
  k.at(0, 0, face, 0, () => {
    const recesses = slits.map((x) => opening(x, 0.98, 20.2, 38.35, face - back))
    wall(k, 2 * field, [20.2, 38.35], brick, recesses)
  })
  // Edges of the projecting field.
  for (const s of both) {
    const near = s > 0 ? face : 6.5,
      far = s > 0 ? 6.5 : face
    for (const [a, b, c] of [
      [
        [near, 20.2],
        [far, 20.2],
        [far, 38.4],
      ],
      [
        [near, 20.2],
        [far, 38.4],
        [near, 38.4],
      ],
    ])
      k.tri(
        [s * field, a[1], a[0]],
        [s * field, b[1], b[0]],
        [s * field, c[1], c[0]],
        brick,
        undefined,
        [0.85, 0.85, 0.85]
      )
  }
  slits.forEach((x, i) =>
    k.at(x, 0, back, 0, () => {
      if (!glazed.includes(i)) return flat(k, [-0.49, 0.49], [20.2, 38.35], 0, brick, 0.9)
      const o: Opening = opening(0, 0.7, 21.3, 36.7, 0.3)
      wall(k, 0.98, [20.2, 38.35], brick, [o])
      flat(k, [-0.35, 0.35], [21.3, 36.7], -0.3, pane, 0.95, 0.75)
      for (const s of both) panel(k, s * 0.315, 29, -0.27, 0.07, 15.4, metal)
      panel(k, 0.17, 29, -0.275, 0.025, 15.4, metal)
      for (let j = 0; j <= 36; j++)
        panel(k, 0, 21.32 + (j * 15.36) / 36, -0.272, 0.66, j % 4 ? 0.032 : 0.085, metal)
      k.box(0, 21.24, -0.14, 0.84, 0.12, 0.34, stone)
    })
  )
  // Stone band, breaking forward at each pier.
  const piers = [-5.42, -3.7, -2.22, -0.74, 0.74, 2.22, 3.7, 5.42]
  k.box(0, 38.55, face - 0.17, 2 * field + 0.08, 0.4, 0.46, stone)
  for (const x of piers) k.box(x, 38.57, face - 0.1, 0.56, 0.42, 0.42, stone)

  // Frontispiece with the five openings.
  const plane = 6.6,
    wide = 5.675
  k.at(0, 0, plane, 0, () => {
    const tops = slits.map((x) => opening(x, 1, 38.85, 41.1, 0.78))
    wall(k, 2 * wide, [38.75, 41.2], brick, tops)
    for (const s of both)
      k.at(s * wide, 0, -0.25, (s * Math.PI) / 2, () => flat(k, [-0.25, 0.25], [38.7, 42.1], 0, brick, 0.85))
    slits.forEach((x, i) => {
      if (!lit.includes(i)) return flat(k, [x - 0.5, x + 0.5], [38.85, 41.1], -0.2, brick, 0.9)
      flat(k, [x - 0.5, x + 0.5], [38.85, 41.1], -0.77, brick, 0.55)
      // Leaded glass inside a brick surround.
      flat(k, [x - 0.36, x + 0.36], [39, 40.95], -0.7, 'glass:#566570', 1, 0.8)
      for (let j = -2; j < 6; j++)
        for (const t of both) {
          const y0 = 39 + j * 0.36,
            lo = Math.max(39, y0),
            hi = Math.min(40.95, y0 + 0.72)
          if (hi - lo < 0.1) continue
          const u = (y: number) => x + t * (y - y0 - 0.36)
          stroke(k, u(lo), lo, u(hi), hi, -0.69, 0.03, 'enamel:#8b928f')
        }
      for (const t of both) panel(k, x + t * 0.36, 39.97, -0.685, 0.05, 1.95, metal)
    })
    for (const x of piers) {
      k.box(x, 39.97, 0.02, 0.48, 2.3, 0.2, brick)
      k.box(x, 41.1, 0.03, 0.56, 0.2, 0.28, stone)
      k.box(x, 38.84, 0.03, 0.56, 0.18, 0.28, stone)
      k.box(x, 41.5, 0.05, 0.5, 0.62, 0.3, stone)
    }
    k.box(0, 41.3, -0.05, 2 * wide + 0.06, 0.2, 0.34, stone)
    k.box(0, 41.58, -0.06, 2 * wide, 0.36, 0.32, 'portland:#d3bfa2')
    k.box(0, 41.8, 0, 2 * wide + 0.3, 0.12, 0.5, stone)
    k.box(0, 41.9, 0.05, 2 * wide + 0.5, 0.1, 0.62, stone)
    coping(k, [-wide - 0.32, wide + 0.32], [41.96, 0.4], [42.14, -0.45], towerTiles)
  })
  // Main stage above it, and the attic with its vents.
  const stage = 6.15
  k.at(0, 0, stage, 0, () => {
    k.box(0, 42.87, -0.02, 2 * stage + 0.14, 0.1, 0.18, stone)
    coping(k, [-stage - 0.14, stage + 0.14], [42.93, 0.14], [43.08, -0.42], towerTiles, [0.56, 0.56])
  })
  k.at(0, 0, 5.75, 0, () => {
    const vents = Array.from({ length: 7 }, (_, i) => opening((i - 3) * 1.37, 0.8, 43.3, 43.6, 0.25))
    wall(k, 11.5, [42.95, 44.15], brick, vents)
    for (const { x } of vents) flat(k, [x - 0.4, x + 0.4], [43.3, 43.6], -0.24, shade)
    k.box(0, 43.1, 0, 11.56, 0.12, 0.1, stone)
    k.box(0, 44.12, 0.1, 11.9, 0.09, 0.32, timber)
    tiled(
      k,
      [
        [-6, 44.17, 0.25],
        [6, 44.17, 0.25],
        [2, 47.3, -3.75],
        [-2, 47.3, -3.75],
      ],
      towerTiles
    )
  })
  // Parapet round the flat crown.
  k.at(0, 0, 2, 0, () => {
    k.box(0, 47.32, 0, 4.2, 0.12, 0.14, 'metal:#77736c')
    k.box(0, 48.02, 0, 4.16, 0.09, 0.12, 'metal:#77736c')
    for (let i = 0; i < 14; i++)
      for (const s of both) {
        const x = (i - 6.5) * 0.286
        stroke(k, x - s * 0.143, 47.38, x + s * 0.143, 47.98, 0.01, 0.045, 'metal:#a9a69c')
      }
  })
}

/** The 47 m tower, from the roof of the front range up. */
export function tower(k: Kit) {
  k.at(0, 0, -2.8, 0, () => {
    k.box(0, 17, 0, 13.9, 6.4, 13.9, brick)
    k.box(0, 20.2, 0, 13.86, 0.1, 13.86, brick)
    k.box(0, 29.3, 0, 12.3, 18.4, 12.3, brick)
    for (const [x, z] of both.flatMap((s) => both.map((t): Vec2 => [s, t]))) {
      k.box(x * 6.24, 29.25, z * 6.24, 0.62, 18.1, 0.62, brick)
      k.box(x * 6.3, 38.36, z * 6.3, 0.66, 0.16, 0.66, stone)
      k.box(x * 5.82, 40.35, z * 5.82, 0.66, 3.7, 0.66, brick)
      // Weathered figure under a small canopy at each corner.
      k.at(x * 6.36, 38.44, z * 6.36, Math.atan2(x, z), () => {
        const worn = 'portland:#bab5ab'
        k.box(0, 0.12, 0, 0.52, 0.24, 0.52, worn)
        k.cyl(0, 0.86, 0, 0.17, 0.25, 1.26, worn, 8)
        k.cyl(0, 1.68, 0.02, 0.13, 0.25, 0.4, worn, 8)
        k.ball(0, 2.03, 0.03, 0.13, 0.17, 0.14, worn)
        for (const s of both) k.rod(s * 0.2, 1.75, 0.05, s * 0.09, 1.15, 0.24, 0.07, worn, 6)
        k.box(0, 0.75, 0.2, 0.05, 0.95, 0.06, 'portland:#a39e94')
        k.at(0, 0, 0, Math.PI / 4, () => {
          k.box(0, 2.42, 0, 0.62, 0.16, 0.62, worn)
          k.box(0, 2.56, 0, 0.76, 0.12, 0.76, worn)
          k.box(0, 2.66, 0, 0.84, 0.08, 0.84, towerTiles[0])
        })
      })
    }
    k.box(0, 40.4, 0, 11, 4.2, 11, brick)
    k.box(0, 42.45, 0, 12.3, 0.85, 12.3, brick)
    k.box(0, 47.28, 0, 4.02, 0.12, 4.02, 'metal:#8d8f8d')
    const all = [0, 1, 2, 3, 4],
      middle = [1, 2, 3]
    turns.forEach((yaw, i) =>
      k.at(0, 0, 0, yaw, () => side(k, i === 0 ? all : i === 2 ? middle : [], i === 2 ? middle : all))
    )
    k.cyl(0, 47.6, 0, 0.16, 0.2, 0.6, 'metal:#8d8f8d', 8)
    k.cyl(0, 51, 0, 0.05, 0.09, 7, 'enamel:#e4e2da', 8)
    k.ball(0, 54.55, 0, 0.11, 0.11, 0.11, 'metal:#c9b06a')
  })
}
