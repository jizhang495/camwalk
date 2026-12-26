import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { casement, pierced, type Hole } from './franklinRange'
import { coat, type Coat } from './homeFinish'
import { arc, plane, ribbon, sides, type Point } from './newnhamLibrary'
import { climber, creeper } from './newnhamPlanting'
import { capping, dark, eaves, footing, gable, glass, rainPipe, run, slopes, threshold, walled, white } from './newnhamWalk' // prettier-ignore
import { cupboard, porch, range, three, threeRing, threeWalls, wingPier } from './newnhamWalkPlan'

// 3 Newnham Walk, a house of 1898 in dark-headed red brick with a white upper
// floor, a round-headed stair window, a hooded porch and one wide dormer.
// See blocks/w161911275.ts for the sources and estimates.
const wall = coat('brick:#b06e54')
export const brick = 'brick:#ffd8c8',
  tile = 'slate:#a98d7d'
const orange = 'brick:#ffd2b8',
  dim = 'brick:#c4988a',
  cast = 'plaster:#e8dfc6',
  stone = 'stone:#e3d2a8',
  brown = 'enamel:#54382c',
  oak = 'matte:#8a5a30',
  lead = 'metal:#7f868a',
  came = '#2f3335'
const { main, east, wing } = threeWalls

const over = 0.45,
  eave = 6.55,
  pitch = 0.77,
  middle = main.south / 2,
  top = eave + pitch * (middle + over),
  ridge: Vec2 = [middle, main.east + over - middle - over]
const lower = { eave: 5.3, pitch: 0.737, e: 20.8, n: 2, s: 11.5 },
  half = (lower.s - lower.n) / 2,
  crest = (lower.n + lower.s) / 2,
  high = lower.eave + lower.pitch * half,
  meet = main.east + over - (high - eave) / pitch,
  sink = lower.n + (eave + pitch * over - lower.eave) / lower.pitch
const spur = { u: 14.1, h: 6.2, pitch: 0.75, w: wing.west - 0.35, e: wing.east + 0.3, n: wing.north - 0.3 }
const onMain = (v: number) => eave + pitch * (v + over),
  onSpur = (u: number) => spur.h - Math.abs(u - spur.u) * spur.pitch

function roofs(k: Kit) {
  const w = -over,
    e = main.east + over,
    n = -over,
    s = main.south + over
  slopes(
    k,
    [
      [
        (_, v) => onMain(v),
        [
          [w, n],
          [e, n],
          [ridge[1], middle],
          [ridge[0], middle],
        ],
      ],
      [
        (_, v) => onMain(main.south - v),
        [
          [w, s],
          [e, s],
          [ridge[1], middle],
          [ridge[0], middle],
        ],
      ],
      [
        (u) => onMain(u),
        [
          [w, n],
          [w, s],
          [ridge[0], middle],
        ],
      ],
      [
        (u) => onMain(main.east - u),
        [
          [e, n],
          [e, s],
          [ridge[1], middle],
        ],
      ],
      [(_, v) => lower.eave + lower.pitch * (v - lower.n), [[main.east, lower.n], [lower.e, lower.n], [lower.e - half, crest], [meet, crest], [main.east, sink]]], // prettier-ignore
      [(_, v) => lower.eave + lower.pitch * (lower.s - v), [[main.east, lower.s], [lower.e, lower.s], [lower.e - half, crest], [meet, crest], [main.east, lower.n + lower.s - sink]]], // prettier-ignore
      [(u) => lower.eave + lower.pitch * (lower.e - u), [[lower.e, lower.n], [lower.e, lower.s], [lower.e - half, crest]]], // prettier-ignore
      [
        onSpur,
        [
          [spur.w, spur.n],
          [spur.u, spur.n],
          [spur.u, 0.02],
          [spur.w, 0.02],
        ],
      ],
      [onSpur, [[spur.u, spur.n], [spur.e, spur.n], [spur.e, east.north], [15.25, east.north], [spur.u, 3.3]]], // prettier-ignore
    ],
    tile
  )
  const cap = 'slate:#8a6c5e',
    corner = (u: number, v: number): Point => [u, eave + 0.02, v]
  for (const [
    a,
    b,
  ] of [
    [[ridge[0], top + 0.02, middle], [ridge[1], top + 0.02, middle]],
    [corner(w, n), [ridge[0], top + 0.02, middle]],
    [corner(w, s), [ridge[0], top + 0.02, middle]],
    [corner(e, n), [ridge[1], top + 0.02, middle]],
    [corner(e, s), [ridge[1], top + 0.02, middle]],
    [[meet, high + 0.02, crest], [lower.e - half, high + 0.02, crest]],
    [[lower.e, lower.eave + 0.02, lower.n], [lower.e - half, high + 0.02, crest]],
    [[lower.e, lower.eave + 0.02, lower.s], [lower.e - half, high + 0.02, crest]],
    [[spur.u, spur.h + 0.02, spur.n], [spur.u, spur.h + 0.02, 3.3]],
  ] as [Point, Point][]) // prettier-ignore
    capping(k, a, b, cap, 0.08)
  const edge = (a: Vec2, b: Vec2, y = eave, wide = over) => eaves(k, a, b, y - 0.1, wide, { high: 0.08 })
  edge([e, n], [w, n])
  edge([w, n], [w, s])
  edge([w, s], [e, s])
  edge([e, s], [e, lower.s])
  edge([e, lower.n], [e, n])
  edge([lower.e, lower.n], [spur.e, lower.n], lower.eave, 0.4)
  edge([main.east, lower.s], [lower.e, lower.s], lower.eave, 0.4)
  edge([lower.e, lower.s], [lower.e, lower.n], lower.eave, 0.5)
  edge([spur.w, spur.n], [spur.w, 0], onSpur(spur.w), wing.west - spur.w)
  edge([spur.e, lower.n], [spur.e, spur.n], onSpur(spur.e), spur.e - wing.east)
}

/** Fills the space between two lines that run side by side, as short upright pieces. */
function between(k: Kit, a: Vec2[], b: Vec2[], z: number, finish: string | Coat) {
  for (let i = 1; i < a.length; i++) gable(k, [a[i - 1], a[i], b[i], b[i - 1]], z, finish)
}
/** Roughcast panel in a raised white frame. */
function panel(k: Kit, x0: number, x1: number, y0: number, y1: number) {
  const x = (x0 + x1) / 2,
    y = (y0 + y1) / 2,
    f = 0.045
  k.box(x, y, 0.004, x1 - x0, y1 - y0, 0.02, cast)
  for (const s of sides) {
    k.box(x + s * ((x1 - x0) / 2), y, 0.012, f, y1 - y0 + f, 0.03, white)
    k.box(x, y + s * ((y1 - y0) / 2), 0.012, x1 - x0 + f, f, 0.032, white)
  }
}
/** Lead bars of small square panes in a light. */
function leads(k: Kit, x0: number, x1: number, y0: number, y1: number, z: number) {
  const across = Math.max(2, Math.round((x1 - x0) / 0.17)),
    up = Math.max(2, Math.round((y1 - y0) / 0.21))
  for (let i = 1; i < across; i++) k.box(x0 + ((x1 - x0) * i) / across, (y0 + y1) / 2, z, 0.014, y1 - y0, 0.012, came) // prettier-ignore
  for (let i = 1; i < up; i++) k.box((x0 + x1) / 2, y0 + ((y1 - y0) * i) / up, z, x1 - x0, 0.014, 0.012, came)
}
/** Casements under small top lights with lead bars, in one white frame. */
function crossed(
  k: Kit,
  x: number,
  y0: number,
  y1: number,
  w: number,
  leaves: number,
  seed: number,
  small = true
) {
  const bar = y0 + (y1 - y0) * 0.62,
    z = -0.07
  k.box(x, (y0 + y1) / 2, z - 0.05, w, y1 - y0, 0.03, glass)
  if (small) leads(k, x - w / 2, x + w / 2, bar, y1, z - 0.03)
  if (seed % 2) k.box(x, (y0 + bar) / 2, z - 0.033, w * 0.8, bar - y0, 0.008, 'glass:#b2b6b2')
  for (let i = 0; i <= leaves; i++) {
    const u = x - w / 2 + (i * w) / leaves
    k.box(
      Math.min(x + w / 2 - 0.04, Math.max(x - w / 2 + 0.04, u)),
      (y0 + y1) / 2,
      z,
      0.08,
      y1 - y0,
      0.1,
      white
    )
  }
  for (const y of [y0 + 0.04, bar, y1 - 0.04]) k.box(x, y, z + 0.003, w, 0.08, 0.1, white)
  for (let i = 0; i < leaves; i++) {
    const u = x - w / 2 + ((i + 0.5) * w) / leaves,
      s = w / leaves - 0.13
    for (const t of sides) k.box(u + t * (s / 2), (y0 + bar) / 2, z - 0.01, 0.05, bar - y0 - 0.1, 0.07, white)
  }
  k.box(x, y0 - 0.03, 0.02, w + 0.12, 0.06, 0.24, white)
}
/** Row of upright bricks standing out of the wall. */
function dentils(k: Kit, x0: number, x1: number) {
  const count = Math.round((x1 - x0) / 0.22)
  for (let i = 0; i < count; i++)
    k.box(x0 + ((i + 0.5) * (x1 - x0)) / count, 3.5, 0.012, 0.105, 0.2, 0.03, i % 2 ? brick : dim)
  k.box((x0 + x1) / 2, 3.63, 0.012, x1 - x0, 0.05, 0.034, dim)
}

const band = 4.55,
  soffit = eave - 0.09
/** The front towards Newnham Walk. X runs from the east corner to the west one. */
function front(k: Kit, site: Feature, base: number) {
  const at = (u: number) => main.east - u,
    w = main.east,
    stair = at(7.7),
    p = at(porch.u)
  const low: Hole = [at(11) - 0.55, at(11) + 0.55, 1.05, 2.9],
    west: Hole = [at(0.95) - 0.5, at(0.95) + 0.5, 1.05, 2.9],
    wide: Hole = [at(11.15) - 0.6, at(11.15) + 0.6, 4.73, 6.2],
    slim: Hole = [at(4.25) - 0.43, at(4.25) + 0.43, 4.73, 6.2]
  const reach = 1.7,
    spring = 4.77,
    rise = 1.5,
    inner = reach - 0.3,
    glow = 0.95,
    sill = 3.83,
    turn = 5.05,
    head = 5.93
  const crown = 2.3 + porch.recess
  walled(k, [0, w], [base, band], [low, west, [p - porch.recess, p + porch.recess, base, crown], [stair - glow, stair + glow, sill, band]], wall) // prettier-ignore
  pierced(k, [0, w], [band, soffit], [wide, slim, [stair - reach, stair + reach, band, spring + rise]], white)

  // Moulded brick course under the white upper floor, broken by the big arch.
  dentils(k, at(wing.west), p - 1.36)
  dentils(k, p + 1.36, w - 0.02)
  for (const [a, b] of [
    [at(wing.west), stair - reach],
    [stair + reach, w],
  ]) {
    k.box((a + b) / 2, band - 0.12, 0.02, b - a, 0.08, 0.05, brick)
    k.box((a + b) / 2, band - 0.04, 0.05, b - a, 0.08, 0.11, dim)
  }
  // Arch of two rings of headers, with white render on both sides of it.
  const steps = 22,
    curve = (rx: number, ry: number, y = spring) => arc(stair, y, rx, ry, Math.PI, 0, steps)
  const outer = curve(reach, rise),
    inside = curve(inner, rise - 0.3),
    light = curve(glow, head - turn, turn)
  const flat = (line: Vec2[], y: number) => line.map(([x]): Vec2 => [x, y])
  between(k, outer, flat(outer, spring + rise), 0, white)
  for (const s of sides) {
    const x = stair + s * reach
    // Below its springing the arch stands on brick, a step wider than the window.
    k.box(x - s * 0.15, (band + spring) / 2, -0.15, 0.3, spring - band, 0.36, brick)
    k.box(stair + s * ((inner + glow) / 2), (band + spring) / 2 - 0.04, -0.15, inner - glow, spring - band - 0.08, 0.34, brick) // prettier-ignore
    k.box(stair + s * ((inner + glow) / 2), spring - 0.04, -0.12, inner - glow + 0.02, 0.08, 0.36, dim)
  }
  for (let i = 1; i <= steps; i++) {
    const tint = i % 2 ? brick : dim
    const a = outer[i - 1],
      b = outer[i],
      c = inside[i],
      d = inside[i - 1]
    gable(k, [a, b, c, d], 0.035, tint)
    plane(k, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], 0.035], [a[0], a[1], 0.035]], dim) // prettier-ignore
    plane(k, [[c[0], c[1], -0.03], [d[0], d[1], -0.03], [d[0], d[1], 0.035], [c[0], c[1], 0.035]], dim) // prettier-ignore
  }
  // White infill between the ring and the window, with a quarter of roughcast on each side.
  const start = light.map(([x, y], i): Vec2 => (i === 0 || i === steps ? [x, spring] : [x, y]))
  between(k, inside, start, -0.03, white)
  for (const s of sides) {
    const x0 = stair + s * (glow + 0.1),
      line = arc(stair, spring, inner - 0.09, rise - 0.39, 0.12, 0.72, 6).map(([x, y]): Vec2 => [stair + s * (x - stair), y]) // prettier-ignore
    const foot: Vec2 = [x0, line[0][1] - 0.04]
    for (let i = 1; i < line.length; i++) {
      if (s * (line[i][0] - x0) < 0) break
      gable(k, [foot, line[i - 1], line[i]], -0.022, cast)
    }
    k.box(stair + s * (glow + 0.03), (spring + turn + 0.35) / 2, -0.05, 0.07, turn + 0.35 - spring, 0.1, white)
  }
  // Stair window: three lights with lead bars under one round head.
  const back = -0.16
  k.box(stair, (sill + turn) / 2, back - 0.02, glow * 2, turn - sill, 0.02, glass)
  between(k, light, flat(light, turn), back - 0.01, glass)
  leads(k, stair - glow + 0.05, stair + glow - 0.05, sill, turn + 0.35, back + 0.004)
  leads(k, stair - 0.42, stair + 0.42, turn + 0.35, head - 0.06, back + 0.004)
  ribbon(k, light, back + 0.06, 0.1, 0.12, white)
  for (const x of [-glow + 0.05, -0.36, 0.36, glow - 0.05]) {
    const y = Math.abs(x) < 0.5 ? turn + (head - turn) * Math.sqrt(1 - (x / glow) ** 2) : turn
    k.box(stair + x, (sill + y) / 2, back + 0.05, 0.09, y - sill, 0.1, white)
  }
  for (const y of [sill + 0.05, 4.62, 5.24]) k.box(stair, y, back + 0.053, glow * 2 - 0.04, 0.09, 0.1, white)
  for (const s of sides)
    k.box(stair + s * (glow - 0.02), (sill + turn) / 2, -0.08, 0.05, turn - sill, 0.16, white)
  k.box(stair, sill - 0.04, 0.03, glow * 2 + 0.2, 0.09, 0.34, white)

  crossed(k, (wide[0] + wide[1]) / 2, wide[2], wide[3], 1.2, 2, 1)
  crossed(k, (slim[0] + slim[1]) / 2, slim[2], slim[3], 0.86, 1, 1)
  for (const [a, b] of [
    [9.8, 10.4],
    [4.87, 5.6],
    [2.58, 3.4],
    [1.44, 2.28],
    [0.6, 1.25],
  ]) {
    panel(k, at(b), at(a), 5.98, 6.33)
    panel(k, at(b), at(a), 4.78, 5.85)
  }
  // Toothed brick corner beside the render, and segment heads below.
  for (let i = 0; i < 8; i++)
    k.box(w - (i % 2 ? 0.13 : 0.18), band + 0.12 + i * 0.238, 0.008, i % 2 ? 0.26 : 0.36, 0.236, 0.024, brick)
  for (const [i, [a, b, c, d]] of [low, west].entries()) {
    const x = (a + b) / 2
    k.box(x, c + 0.17, -0.06, b - a, 0.34, 0.1, white)
    casement(k, x, c + 0.34, d - 0.1, b - a, i + 2, { z: -0.08 })
    // The head is a shallow arch of upright bricks.
    const line = arc(x, d - 0.1, (b - a) / 2, 0.1, Math.PI, 0, 8)
    between(
      k,
      line,
      line.map(([u]): Vec2 => [u, d + 0.005]),
      0.001,
      wall
    )
    k.box(x, d - 0.05, -0.12, b - a, 0.12, 0.08, white)
    for (let j = 0; j < 11; j++) {
      const t = (j - 5) / 5
      k.box(x + t * ((b - a) / 2 + 0.06), d + 0.13 - 0.09 * t * t, 0.006, 0.105, 0.22, 0.014, j % 2 ? dim : brick, 0, 0, -t * 0.16) // prettier-ignore
    }
    k.box(x, c - 0.04, 0.02, b - a + 0.14, 0.08, 0.24, stone)
  }
  // Alarm box, pipe from the gutter and a plinth.
  k.box(at(9.7), 3.98, 0.05, 0.22, 0.32, 0.1, '#cfc7ac')
  k.box(at(9.7), 4.02, 0.103, 0.12, 0.12, 0.01, '#2c2b2b')
  k.rod(at(1.7), base, 0.09, at(1.7), soffit, 0.09, 0.045, brown, 7)
  k.box(at(1.7), soffit - 0.1, 0.09, 0.18, 0.2, 0.15, brown)
  for (const y of [0.7, 2.4, 4.2, 5.6]) k.box(at(1.7), y, 0.07, 0.16, 0.06, 0.13, brown)
  for (const [a, b] of [
    [at(wing.west), p - 1.6],
    [p + 1.6, w],
  ])
    k.box((a + b) / 2, base / 2 + 0.17, 0.02, b - a, 0.34 - base, 0.05, dim)
  entrance(k, site, base, p)

  if (k.scope !== 'district') return
  // The climber between the window and the porch, and the leaves over the cupboard.
  climber(k, 1898, [3.5, 8.9], (x) => 2.4 + 1.95 * Math.exp(-(((x - 6.9) / 1.75) ** 2)), [[3.5, 4.5, 0, 1.2], [8.9, 9.6, 0, 9]], creeper, { z: 0.16, size: 0.42, density: 26 }) // prettier-ignore
}

/** Brick porch: an arched recess behind a white barrel hood on paired columns. */
function entrance(k: Kit, site: Feature, base: number, p: number) {
  const { half: r, out, recess, deep, pier } = porch,
    spring = 2.3,
    n = 14
  const grade = threshold(k, site, three.map(porch.u, -0.3)),
    floor = grade + 0.13
  const hoop = (radius: number, y = spring) => arc(p, y, radius, radius, Math.PI, 0, n)
  // Recess: brick sides on a tall stone dado, under a round brick vault.
  const mouth = hoop(recess),
    crown = spring + recess
  between(
    k,
    mouth,
    mouth.map(([x]): Vec2 => [x, crown + 0.002]),
    0.001,
    wall
  )
  between(k, mouth, hoop(recess + 0.22), 0.014, dim)
  for (let i = 1; i <= n; i++) {
    const [a, b] = [mouth[i - 1], mouth[i]]
    plane(k, [[a[0], a[1], 0.014], [b[0], b[1], 0.014], [b[0], b[1], -deep], [a[0], a[1], -deep]], brick) // prettier-ignore
  }
  for (const s of sides) {
    const x = p + s * (recess + 0.042)
    k.box(x, (1.35 + spring) / 2, -deep / 2, 0.1, spring - 1.35, deep, brick)
    k.box(x - s * 0.02, (base + 1.35) / 2, -deep / 2 + 0.01, 0.12, 1.35 - base, deep, stone)
    k.box(x - s * 0.03, 1.37, -deep / 2 + 0.01, 0.13, 0.07, deep, 'stone:#cdb98c')
  }
  k.box(p, (base + crown) / 2, -deep - 0.05, 2 * recess + 0.2, crown - base, 0.1, brick)
  k.box(p, (base + floor) / 2, -deep / 2, 2 * recess, floor - base, deep, stone)
  k.box(p, (base + grade + 0.07) / 2, 0.24, 2 * recess - 0.1, grade + 0.07 - base, 0.5, stone)
  // Oak door with a leaded head, beside a fixed panel.
  const z = -deep + 0.05
  k.box(p, floor + 1.09, z - 0.03, 1.42, 2.18, 0.06, 'matte:#6f4726')
  k.box(p - 0.16, floor + 1.03, z + 0.02, 0.95, 2.04, 0.05, oak)
  k.box(p - 0.16, floor + 1.6, z + 0.045, 0.72, 0.62, 0.02, 'glass:#46525a')
  for (const t of [-1.5, -0.5, 0.5, 1.5]) k.box(p - 0.16 + t * 0.24, floor + 1.6, z + 0.058, 0.035, 0.66, 0.02, oak) // prettier-ignore
  for (const y of [1.27, 1.6, 1.93]) k.box(p - 0.16, floor + y, z + 0.06, 0.76, 0.035, 0.02, oak)
  for (const s of sides) {
    k.box(p - 0.16 + s * 0.2, floor + 0.62, z + 0.046, 0.3, 0.86, 0.01, 'matte:#5b3a1f')
    k.box(p - 0.16 + s * 0.2, floor + 0.62, z + 0.05, 0.24, 0.8, 0.016, oak)
  }
  k.ball(p + 0.22, floor + 1.02, z + 0.08, 0.03, 0.03, 0.03, '#b59a5c')
  k.box(p + 0.52, floor + 1.5, z + 0.01, 0.22, 0.9, 0.03, 'glass:#46525a')

  // Pedestals and paired white columns, set a little under their beam.
  for (const s of sides) {
    const x = p + s * (r + pier.wide / 2),
      m = out - pier.deep / 2
    k.box(x, base / 2 + 0.55, m, pier.wide, 1.1 - base, pier.deep, brick)
    k.box(x, base / 2 + 0.13, m, pier.wide + 0.1, 0.26 - base, pier.deep + 0.1, stone)
    k.box(x, 1.12, m, pier.wide + 0.06, 0.07, pier.deep + 0.06, dim)
    k.box(x, 0.68, out + 0.004, 0.2, 0.2, 0.02, '#e9e6dc', 0, 0, Math.PI / 4)
    k.box(x, 0.68, out + 0.012, 0.09, 0.09, 0.02, '#c9c3b2', 0, 0, Math.PI / 4)
    for (const v of [out - 0.17, out - pier.deep + 0.17]) {
      k.box(x, 1.2, v, 0.3, 0.09, 0.3, white)
      // Square and tapered: four turned sides give the slope.
      k.cyl(x, 1.62, v, 0.13, 0.175, 0.78, white, 4, 0, Math.PI / 4)
      k.box(x, 2.03, v, 0.27, 0.06, 0.27, white)
    }
    k.box(x, 2.12, out / 2 + 0.02, pier.wide - 0.04, 0.12, out - 0.04, white)
    k.box(x, 2.22, out / 2 + 0.03, pier.wide + 0.06, 0.1, out + 0.04, white)
    k.box(x + s * 0.02, 2.29, out / 2 + 0.04, pier.wide + 0.14, 0.05, out + 0.1, white)
  }
  // Barrel hood: white below and in front, lead over the back.
  const low = hoop(r, 2.31),
    face = hoop(r + 0.13, 2.31),
    rim = hoop(r + 0.27, 2.31)
  for (let i = 1; i <= n; i++) {
    const deepen = (l: Vec2[], a: number, b: number, finish: string) =>
      plane(k, [[l[i - 1][0], l[i - 1][1], a], [l[i][0], l[i][1], a], [l[i][0], l[i][1], b], [l[i - 1][0], l[i - 1][1], b]], finish) // prettier-ignore
    deepen(low, 0, out + 0.02, white)
    deepen(face, out + 0.02, out + 0.07, white)
    deepen(rim, 0, out + 0.07, lead)
  }
  between(k, low, face, out + 0.02, white)
  between(k, face, rim, out + 0.07, white)
}

/** Wide dormer with four lights below a curved head. */
function dormer(k: Kit) {
  const u = 7.6,
    v = 0.35,
    w = 2.5,
    sill = onMain(v),
    head = 8.26,
    peak = 8.87,
    n = 12
  k.at(u, 0, v, Math.PI, () => {
    const z = (y: number) => -((y - eave) / pitch - over - v)
    k.box(0, (sill + head) / 2, -0.06, w - 0.1, head - sill, 0.03, glass)
    for (let i = 0; i <= 4; i++) k.box(((i - 2) * (w - 0.1)) / 4, (sill + head) / 2, 0, i % 4 ? 0.085 : 0.12, head - sill, 0.13, white) // prettier-ignore
    for (const [y, t] of [
      [sill + 0.05, 0.12],
      [(sill + head) / 2, 0.055],
      [head - 0.05, 0.12],
    ])
      k.box(0, y, 0.003, w - 0.04, t, 0.12, white)
    for (const s of sides)
      k.box(s * 1.04, (sill + head) / 2, -0.04, 0.24, head - sill - 0.1, 0.01, 'glass:#a4aaaa')
    k.box(0, sill - 0.05, 0.05, w + 0.1, 0.08, 0.2, lead)
    for (const s of sides) {
      const x = (s * w) / 2
      plane(k, [[x, sill, 0.04], [x, head + 0.12, 0.04], [x, head + 0.12, z(head + 0.12)]], lead) // prettier-ignore
      k.box(x - s * 0.02, (sill + head) / 2, 0.03, 0.07, head - sill, 0.09, white)
    }
    // Curved head with a flat shoulder at each end. The date in it cannot be read, so it is left out.
    const line: Vec2[] = [
      [-w / 2 - 0.12, head + 0.13],
      [-w / 2 + 0.2, head + 0.17],
      ...Array.from({ length: n + 1 }, (_, i): Vec2 => {
        const t = (2 * i) / n - 1
        return [t * (w / 2 - 0.22), head + 0.22 + (peak - head - 0.22) * Math.sqrt(1 - 0.94 * t * t)]
      }),
      [w / 2 - 0.2, head + 0.17],
      [w / 2 + 0.12, head + 0.13],
    ]
    between(
      k,
      line,
      line.map(([x]): Vec2 => [x, head - 0.01]),
      0.07,
      white
    )
    ribbon(k, line, 0.09, 0.05, 0.12, white)
    k.box(0, head + 0.03, 0.09, w + 0.2, 0.08, 0.14, white)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      plane(k, [[a[0], a[1] + 0.025, 0.15], [b[0], b[1] + 0.025, 0.15], [b[0], b[1] + 0.025, z(b[1] + 0.02)], [a[0], a[1] + 0.025, z(a[1] + 0.02)]], lead) // prettier-ignore
    }
  })
  k.rod(2, onMain(0.4) - 0.1, 0.4, 2, 7.95, 0.4, 0.055, '#6f655f', 7)
  k.cyl(2, 7.95, 0.4, 0.075, 0.075, 0.12, '#6f655f', 7)
}

function stack(k: Kit, u: number, v: number) {
  const foot = 9.2,
    head = 12.5
  k.box(u, (foot + head) / 2, v, 1.5, head - foot, 0.78, brick)
  for (const [y, out, t] of [
    [head - 0.62, 0.08, 0.09],
    [head - 0.2, 0.12, 0.1],
    [head - 0.09, 0.2, 0.12],
  ])
    k.box(u, y, v, 1.5 + out, t, 0.78 + out, dim)
  k.box(u, head + 0.03, v, 1.4, 0.08, 0.68, '#a79c8d')
  for (const x of [-0.45, 0, 0.45]) {
    k.cyl(u + x, head + 0.26, v, 0.115, 0.14, 0.42, '#c47f5d', 8)
    k.cyl(u + x, head + 0.473, v, 0.08, 0.08, 0.01, dark, 8)
  }
}

/** Plain wall of brick below and white render above, with a row of windows on each floor. */
function plain(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  high: number,
  lower: number[],
  upper: number[],
  doorAt = -1
) {
  run(k, a, b, (w) => {
    const g = lower.map((x, i): Hole => [x - 0.6, x + 0.6, i === doorAt ? base : 1.0, 2.75]),
      f = upper.map((x): Hole => [x - 0.6, x + 0.6, 4.65, Math.min(5.95, high - 0.2)]),
      split = Math.min(band, high)
    walled(k, [0, w], [base, split], g, wall)
    if (high > band) pierced(k, [0, w], [band, high], f, white)
    k.box(w / 2, split - 0.05, 0.03, w, 0.1, 0.07, dim)
    k.box(w / 2, base / 2 + 0.17, 0.02, w, 0.34 - base, 0.05, dim)
    g.forEach(([x0, x1, y0, y1], i) => {
      const x = (x0 + x1) / 2,
        y = i === doorAt ? 0.1 : y0
      crossed(k, x, y, y1, x1 - x0, 2, i, false)
      k.box(x, y1 + 0.12, 0.006, x1 - x0 + 0.24, 0.23, 0.014, dim)
      if (i === doorAt) k.box(x, (base + y) / 2, 0.05, x1 - x0, y - base, 0.4, stone)
    })
    f.forEach(([x0, x1, y0, y1], i) => crossed(k, (x0 + x1) / 2, y0, y1, x1 - x0, 2, i + 1, false))
  })
}

function northWing(k: Kit, base: number) {
  const plate = 3.35
  run(k, [wing.east, wing.north], [wing.west, wing.north], (w) => {
    const x = (u: number) => wing.east - u,
      m = w / 2
    walled(k, [0, w], [base, plate], [[m - 0.9, m + 0.9, 1.05, 2.55]], wall)
    crossed(k, m, 1.05, 2.55, 1.8, 3, 1, false)
    k.box(m, 2.67, 0.006, 2.1, 0.23, 0.014, dim)
    const y = (u: number) => onSpur(u) - 0.04
    gable(k, [[0, plate], [w, plate], [w, y(wing.west)], [x(spur.u), y(spur.u)], [0, y(wing.east)]], 0, wall) // prettier-ignore
    k.box(w / 2, 3.32, 0.02, w, 0.09, 0.05, dim)
    ribbon(k, [[x(spur.e), onSpur(spur.e) - 0.1], [x(spur.u), spur.h - 0.1], [x(spur.w), onSpur(spur.w) - 0.1]], 0.27, 0.2, 0.05, white) // prettier-ignore
    for (const u of [spur.e, spur.w])
      plane(k, [[x(u), onSpur(u) - 0.03, 0], [x(u), onSpur(u) - 0.03, 0.27], [x(spur.u), spur.h - 0.03, 0.27], [x(spur.u), spur.h - 0.03, 0]], '#e6e4dc') // prettier-ignore
  })
  const west = onSpur(wing.west) - 0.05
  run(k, [wing.west, wing.north], [wing.west, 0], (w) => {
    walled(k, [0, w], [base, west], [[2, 3.2, 1.15, 2.6]], wall)
    crossed(k, 2.6, 1.15, 2.6, 1.2, 2, 2, false)
    k.box(2.6, 2.72, 0.006, 1.5, 0.23, 0.014, dim)
  })
  run(k, [wing.east, east.north], [wing.east, wing.north], (w) => {
    walled(k, [0, w], [base, onSpur(wing.east) - 0.05], [[3.2, 4.6, 1.15, 2.5]], wall)
    crossed(k, 3.9, 1.15, 2.5, 1.4, 2, 1, false)
  })
  // Orange brick pier on the corner towards the forecourt.
  const u = (wingPier.west + wing.west) / 2,
    v = (wing.north + wingPier.south) / 2,
    wide = wing.west - wingPier.west,
    long = wingPier.south - wing.north
  k.box(u, (base + 3.5) / 2, v, wide, 3.5 - base, long, orange)
  k.box(u, base / 2 + 0.2, v, wide + 0.08, 0.4 - base, long + 0.08, stone)
  for (const y of [2.5, 3.44]) k.box(u, y, v, wide + 0.09, 0.09, long + 0.09, dim)
  k.box(u, 3.53, v, wide + 0.03, 0.09, long + 0.03, orange)
}

/** Low hipped range on the west side. Only the surface model shows it, so its walls stay plain. */
function lowRange(k: Kit) {
  const e = 2.55,
    p = 0.575,
    o = 0.42,
    w = range.west - o,
    r = range.east + 0.25,
    n = range.north - o,
    s = range.south + o,
    reach = (s - n) / 2,
    m = (n + s) / 2
  const h = (d: number) => e + p * d
  slopes(
    k,
    [
      [
        (_, v) => h(v - n),
        [
          [w, n],
          [r, n],
          [r - reach, m],
          [w + reach, m],
        ],
      ],
      [
        (_, v) => h(s - v),
        [
          [w, s],
          [r, s],
          [r - reach, m],
          [w + reach, m],
        ],
      ],
      [
        (u) => h(u - w),
        [
          [w, n],
          [w, s],
          [w + reach, m],
        ],
      ],
      [
        (u) => h(r - u),
        [
          [r, n],
          [r, s],
          [r - reach, m],
        ],
      ],
    ],
    tile
  )
  const y = h(reach) + 0.02,
    cap = 'slate:#8a6c5e'
  capping(k, [w + reach, y, m], [r - reach, y, m], cap, 0.08)
  for (const [u, v, t] of [
    [w, n, w + reach],
    [w, s, w + reach],
    [r, n, r - reach],
    [r, s, r - reach],
  ])
    capping(k, [u, e + 0.02, v], [t, y, m], cap, 0.08)
  eaves(k, [r, n], [w, n], e - 0.1, o, { high: 0.08 })
  eaves(k, [w, n], [w, s], e - 0.1, o, { high: 0.08 })
  eaves(k, [w, s], [r, s], e - 0.1, o, { high: 0.08 })
  eaves(k, [r, s], [r, n], e - 0.1, 0.25, { high: 0.08 })
  const base = -0.5
  for (const [
    a,
    b,
    xs,
  ] of [
    [[range.east, range.north], [range.west, range.north], [2.6, 5.7, 8.8]],
    [[range.west, range.north], [range.west, range.south], [2.6, 5.5]],
    [[range.west, range.south], [range.east, range.south], [2.4, 5.7, 9]],
    [[range.east, range.south], [range.east, range.north], []],
  ] as [Vec2, Vec2, number[]][]) // prettier-ignore
    run(k, a, b, (l) => {
      const cuts = xs.map((x): Hole => [x - 0.6, x + 0.6, 1.05, 2.25])
      walled(k, [0, l], [base, e - 0.09], cuts, wall)
      cuts.forEach(([x0, x1, y0, y1], i) => crossed(k, (x0 + x1) / 2, y0, y1, 1.2, 2, i, false))
    })
}

export function walkThree(k: Kit, site: Feature) {
  const base = footing(k, site, threeRing)
  k.at(three.at[0], 0, three.at[1], three.yaw, () => {
    roofs(k)
    run(k, [main.east, 0], [0, 0], () => front(k, site, base))
    dormer(k)
    stack(k, 6.3, 8)
    plain(k, [0, 0], [0, main.south], base, soffit, [3.4, 7.6], [2.6, 8.6])
    plain(
      k,
      [0, main.south],
      [main.east, main.south],
      base,
      soffit,
      [2, 5.6, 9.2, 12.4],
      [2, 5.6, 9.2, 12.4],
      1
    )
    run(k, [main.east, main.south], [main.east, 0], (w) => {
      walled(k, [0, w], [base, band], [], wall)
      k.box(w / 2, (band + soffit) / 2, -0.15, w, soffit - band, 0.3, white)
    })
    const plate = lower.eave - 0.09
    run(k, [east.east, east.north], [main.east, east.north], (w) => {
      walled(k, [0, w], [base, band], [], wall)
      pierced(k, [0, w], [band, plate], [], white)
    })
    plain(k, [main.east, east.south], [east.east, east.south], base, plate, [1.6, 4.5], [])
    plain(k, [east.east, east.south], [east.east, east.north], base, plate, [2.4, 6.2], [])
    northWing(k, base)
    lowRange(k)
    rainPipeAtBack(k, base)
    // Louvred cupboard for the meters, with a scalloped lead top.
    const c = cupboard
    k.at(c.u, 0, c.v, Math.PI, () => {
      k.box(0, (base + c.high - 0.05) / 2, 0, c.wide, c.high - 0.05 - base, c.deep, '#2b2524')
      for (const s of sides)
        for (let i = 0; i < 9; i++) k.box(s * 0.3, 0.2 + i * 0.09, c.deep / 2 + 0.008, 0.48, 0.05, 0.02, '#3b3230', 0.5) // prettier-ignore
      for (const x of [-0.58, 0, 0.58]) k.box(x, 0.54, c.deep / 2 + 0.012, 0.07, 0.95, 0.025, '#332a28')
      k.box(0, c.high - 0.02, 0, c.wide + 0.14, 0.06, c.deep + 0.12, lead)
      for (let i = 0; i < 9; i++)
        k.ball((i - 4) * 0.15, c.high - 0.05, c.deep / 2 + 0.06, 0.07, 0.05, 0.015, lead)
    })
  })
}
const rainPipeAtBack = (k: Kit, base: number) =>
  run(k, [0, main.south], [main.east, main.south], (w) => {
    rainPipe(k, 0.3, base, soffit)
    rainPipe(k, w - 0.3, base, soffit)
  })
