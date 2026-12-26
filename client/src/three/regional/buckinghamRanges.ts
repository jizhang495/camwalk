import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band, brick, concrete, glass, soffit } from './buckinghamCourt'
import { iron, opening, panel, pitch, sheet, wall, type Opening, type Point } from './magdaleneVillage'

// Bays of the long ranges of Buckingham Court. Spacing along each front is
// scaled from two photographs, with the mapped length as the measure. Rooms
// come in handed pairs, so their balconies meet at a narrow brick pier.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8092011.html (lawn front, August 2000)
// https://www.geograph.org.uk/photo/795466 (car park front, Sebastian Ballard, May 2008)
// https://commons.wikimedia.org/wiki/File:Magdalene_Cambridge_Buckingham_Court.jpg (Deryck Chan, May 2010)
const lintel = '#a6a298',
  frame = '#b5ae9f',
  joint = '#54332a',
  curtain = '#bdb6a4',
  lead = 'metal:#8b9196',
  dark = '#1d1e1f'

/** A course of bricks on end, from l to r with its foot at y. */
export function soldier(k: Kit, l: number, r: number, y: number, h = 0.22) {
  const p: Point[] = [
    [l, y, 0.005],
    [r, y, 0.005],
    [r, y + h, 0.005],
    [l, y + h, 0.005],
  ]
  const uv = ([u, v]: Point): Vec2 => [v - y, u]
  for (const t of [
    [p[0], p[1], p[2]],
    [p[0], p[2], p[3]],
  ])
    k.tri(t[0], t[1], t[2], 'brick:#b0adba', t.map(uv))
}

// A deep brick return. Its courses follow the wall instead of stretching.
function cheek(k: Kit, x: number, z: number, lo: number, hi: number, s: number) {
  const q: Point[] = [
    [x, lo, 0],
    [x, hi, 0],
    [x, hi, z],
    [x, lo, z],
  ]
  if (s < 0) q.reverse()
  const uv = ([, y, d]: Point): Vec2 => [d, y]
  for (const t of [
    [q[0], q[1], q[2]],
    [q[0], q[2], q[3]],
  ])
    k.tri(t[0], t[1], t[2], brick, t.map(uv), k.scope === 'district' ? [0.72, 0.72, 0.72] : undefined)
}

/** Timber glazing across the back of a balcony, with lights over a transom. */
function glazing(k: Kit, l: number, r: number, floor: number, head: number, z: number, curtains = true) {
  const w = r - l,
    c = (l + r) / 2,
    bar = Math.min(head - 0.25, floor + 2.02),
    n = Math.max(2, Math.round(w / 0.8))
  panel(k, c, (floor + head) / 2, z, w, head - floor, glass, 0.9, 0.6)
  if (curtains)
    for (const [u, v] of [
      [l + 0.1, 0.32],
      [r - 0.5, 0.36],
    ])
      panel(k, u + v / 2, (floor + bar) / 2, z + 0.012, v, bar - floor - 0.12, curtain, 0.75, 0.55)
  for (let i = 0; i <= n; i++)
    k.box(l + 0.035 + (i / n) * (w - 0.07), (floor + head) / 2, z + 0.045, 0.07, head - floor, 0.08, frame)
  for (const [y, h] of [
    [floor + 0.06, 0.12],
    [bar, 0.09],
    [head - 0.04, 0.08],
  ])
    k.box(c, y, z + 0.045, w, h, 0.08, frame)
}

export type Level = {
  /** Top of the parapet. */
  sill: number
  /** Underside of the ceiling. */
  head: number
  floor: number
  /** Lead drip below the parapet. */
  drip: number
}

/** Parapet of a balcony: coping, lead drip and a straight joint at each end. Its back starts at `inner`. */
function breast(k: Kit, l: number, r: number, { sill, floor, drip }: Level, ends: number[], inner = l) {
  const c = (l + r) / 2,
    w = r - l
  sheet(k, [r, floor, -0.22], [inner, floor, -0.22], [inner, sill, -0.22], [r, sill, -0.22], brick, 0.7)
  k.box(c, sill + 0.02, -0.1, w + 0.02, 0.075, 0.27, concrete)
  k.box(c, drip, 0.018, w + 0.02, 0.085, 0.05, band)
  for (const x of ends) k.box(x, (sill + drip) / 2, 0.002, 0.022, sill - drip, 0.012, joint)
}

/** A window in the side of a balcony at x, between two depths. It faces the balcony. */
function sideLight(k: Kit, x: number, s: number, from: number, to: number, floor: number, head: number) {
  const e = x - s * 0.012,
    d = Math.abs(from - to)
  const q: Point[] = [
    [e, floor, from],
    [e, head, from],
    [e, head, to],
    [e, floor, to],
  ]
  if (s < 0) q.reverse()
  sheet(k, q[0], q[1], q[2], q[3], glass, 0.8, 0.6)
  for (const z of [from - 0.035, to + 0.035])
    k.box(e - s * 0.03, (floor + head) / 2, z, 0.08, head - floor, 0.07, frame)
  for (const [y, h] of [
    [floor + 0.06, 0.12],
    [head - 0.04, 0.08],
  ])
    k.box(e - s * 0.03, y, (from + to) / 2, 0.08, h, d, frame)
  k.box(e - s * 0.005, (floor + head) / 2 - 0.1, to + 0.24, 0.012, head - floor - 0.3, 0.3, curtain)
}

/** Floor, ceiling and brick sides behind an opening. */
function recess(k: Kit, l: number, r: number, z: number, floor: number, head: number, sides: number[]) {
  sheet(k, [l, floor, 0], [r, floor, 0], [r, floor, z], [l, floor, z], '#8b857b')
  const y = head - 0.004
  sheet(k, [r, y, 0], [l, y, 0], [l, y, z], [r, y, z], soffit, 0.92, 0.6)
  for (const s of sides) cheek(k, (l + r) / 2 + s * ((r - l) / 2 - 0.004), z, floor, head, s)
}

/**
 * A balcony within the wall. The room beside it, on side `s`, has a window in
 * the return and hides a little of the glazing at the back.
 */
export function loggia(k: Kit, o: Opening, level: Level, s: number, exposed: boolean) {
  const { x, w, head, depth } = o,
    l = x - w / 2,
    r = x + w / 2,
    z = -depth
  const { floor } = level,
    room = 0.62
  recess(k, l, r, z, floor, head, [-1, 1])
  glazing(k, s > 0 ? l : l + room, s > 0 ? r - room : r, floor, head, z + 0.02)
  panel(k, x + s * (w / 2 - room / 2), (floor + head) / 2, z + 0.02, room, head - floor, brick, 0.8, 0.6)
  sideLight(k, x + (s * w) / 2, s, -0.42, z + 0.1, floor, head)
  breast(k, l, r, level, [l, r])
  if (exposed) k.box(x, head + 0.035, 0.004, w + 0.05, 0.07, 0.03, lintel)
}

/**
 * The balcony on a corner. It opens at the left of this wall and at the right
 * of the wall before it. Local coordinates belong to this wall.
 */
export function corner(k: Kit, w: number, long: number, short: number, level: Level) {
  const { sill, head, floor, drip } = level,
    l = -w / 2,
    r = l + long,
    z = -short
  recess(k, l, r, z, floor, head, [1])
  // The corners are not quite square, so the pier stands a little inside the wall.
  k.box(l + 0.1375, (floor + head) / 2, z + 0.1, 0.205, head - floor, 0.2, brick)
  glazing(k, l + 0.24, r, floor, head, z + 0.02)
  sideLight(k, r, 1, -0.5, z + 0.12, floor, head)
  breast(k, l, r, level, [r], l + 0.1)
  // The parapet turns the corner. A dark post stands inside it.
  k.at(l, 0, 0, -Math.PI / 2, () => {
    k.box(z / 2, sill + 0.02, -0.1, short, 0.075, 0.27, concrete)
    k.box(z / 2, drip, 0.018, short + 0.04, 0.085, 0.05, band)
    k.box(z, (sill + drip) / 2, 0.002, 0.022, sill - drip, 0.012, joint)
    sheet(k, [-0.1, floor, -0.22], [z, floor, -0.22], [z, sill, -0.22], [-0.1, sill, -0.22], brick, 0.7)
  })
  k.box(l + 0.32, (sill + head) / 2, -0.32, 0.1, head - sill, 0.1, dark)
}

/** Metal-framed strip below the eaves, or a single light. */
export function strip(k: Kit, o: Opening, lights: number, curtained = false) {
  const { x, w, sill, head, depth } = o,
    y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, -depth, w, h, 'glass:#4b585f', 0.95, 0.7)
  if (curtained) panel(k, x + w * 0.3, y, 0.01 - depth, w * 0.28, h - 0.1, '#cfcabd', 0.85, 0.6)
  for (let i = 0; i <= lights; i++)
    k.box(x + (i / lights - 0.5) * (w - 0.045), y, 0.03 - depth, 0.045, h, 0.05, '#c9cac6')
  for (const v of [sill + 0.022, head - 0.022]) k.box(x, v, 0.03 - depth, w, 0.045, 0.05, '#c9cac6')
  k.box(x, sill - 0.012, 0.012, w + 0.02, 0.028, 0.09, '#d4d3cd')
  k.box(x, head + 0.035, 0.004, w + 0.05, 0.07, 0.03, lintel)
}

/** A sunk outlet with a sloping brick back, as beside each room of the lower bars. */
export const outlet = (x: number, y: number) => opening(x, 0.34, y, y + 0.34, 0.22)
export function chute(k: Kit, { x, w, sill, head, depth }: Opening) {
  const l = x - w / 2,
    r = x + w / 2
  sheet(k, [l, sill, 0], [r, sill, 0], [r, head, -depth], [l, head, -depth], brick, 0.6, 0.16)
}
export function grille(k: Kit, x: number, y: number) {
  k.box(x, y, 0.003, 0.16, 0.3, 0.012, dark)
}

/** A rainwater pipe with its swan neck from the gutter of a deep eaves. */
export function rainpipe(k: Kit, x: number, eaves: number, base: number, over = 0.8) {
  const foot = eaves - 0.42
  k.rod(x, eaves + 0.03, over, x, eaves - 0.1, over - 0.06, 0.04, iron, 7)
  k.rod(x, eaves - 0.1, over - 0.06, x, foot + 0.04, 0.09, 0.04, iron, 7)
  k.cyl(x, (foot + 0.06 + base) / 2, 0.085, 0.043, 0.043, foot + 0.06 - base, iron, 8)
  for (let y = base + 0.9; y < foot; y += 1.9) k.box(x, y, 0.055, 0.14, 0.06, 0.08, iron)
}

/** Dark boarded door in a plain frame, or a glazed one. */
export function door(k: Kit, o: Opening, glazed = true) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    z = 0.02 - depth
  for (const s of [-1, 1]) cheek(k, x + s * (w / 2 - 0.004), -depth, sill, head, s)
  panel(k, x, (sill + head) / 2, z, w, h, glazed ? glass : '#2b2623', 0.85, 0.55)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.045), (sill + head) / 2, z + 0.03, 0.09, h, 0.08, '#3a332d')
  for (const [y, t] of glazed
    ? [
        [sill + 0.13, 0.26],
        [sill + 1.02, 0.1],
        [head - 0.05, 0.1],
      ]
    : [[head - 0.05, 0.1]])
    k.box(x, y, z + 0.03, w, t, 0.07, '#3a332d')
  k.box(x + w * 0.3, sill + 1.05, z + 0.09, 0.03, 0.3, 0.04, '#b0aca2')
  k.box(x, head + 0.035, 0.004, w + 0.1, 0.07, 0.03, lintel)
}

export type Bay = { x: number; s: number }
export const wide = 2.8
/**
 * Bays of the higher bar from its left end: wide balconies in handed pairs,
 * single lights between them and a pipe midway between two pairs.
 */
export function rhythm(length: number, full = 31.66) {
  const half = [1.55, 8.85, 12.1],
    lone = [3.79, 6.61, 14.34],
    side = [1, -1, 1]
  const every = <T>(list: number[], make: (x: number, i: number, mirrored: boolean) => T) => [
    ...list.map((x, i) => make(x, i, false)),
    ...list.map((x, i) => make(full - x, i, true)),
  ]
  const fits = (x: number, w: number) => x + w / 2 < length - 0.1
  return {
    bays: every(half, (x, i, m): Bay => ({ x, s: m ? -side[i] : side[i] })).filter((b) => fits(b.x, wide)),
    singles: every(lone, (x) => x).filter((x) => fits(x, 0.92)),
    pipes: [5.2, full - 5.2].filter((x) => fits(x, 0.3)),
  }
}

export type Heights = {
  eaves: number
  /** Balconies one storey above the car park. */
  first: Level
  /** Strips below the eaves. */
  strip: [number, number]
}

/** The car park front of a higher bar, from a to b. */
export function carParkFront(k: Kit, site: Feature, a: Vec2, b: Vec2, h: Heights) {
  const { bays, singles, pipes } = rhythm(Math.hypot(b[0] - a[0], b[1] - a[1]))
  const { first, eaves } = h,
    [low, high] = h.strip
  wall(
    k,
    site,
    a,
    b,
    eaves,
    brick,
    [
      ...bays.map(({ x }) => opening(x, wide, first.sill, first.head, 1.2)),
      ...bays.map(({ x }) => opening(x, wide, low, high, 0.12)),
      ...singles.map((x) => opening(x, 0.92, low, high, 0.12)),
    ],
    (holes, w, base) => {
      bays.forEach(({ s }, i) => {
        loggia(k, holes[i], first, s, true)
        strip(k, holes[bays.length + i], 3, i % 2 === 1)
      })
      singles.forEach((_, i) => strip(k, holes[2 * bays.length + i], 1))
      soldier(k, -w / 2, w / 2, first.drip - 0.27)
      let left = -w / 2
      for (const r of [...holes.slice(0, bays.length).sort((p, q) => p.x - q.x), undefined]) {
        const right = r ? r.x - r.w / 2 : w / 2
        if (right - left > 0.6) soldier(k, left, right, first.head)
        if (r) soldier(k, r.x - r.w / 2, r.x + r.w / 2, first.head + 0.07)
        left = r ? r.x + r.w / 2 : right
      }
      for (const x of pipes) rainpipe(k, x - w / 2, eaves, base)
      // Movement joint midway along a full range
      if (w > 30) k.box(15.83 - w / 2, (base + eaves) / 2, 0.004, 0.022, eaves - base, 0.01, '#c9ab9d')
    }
  )
}

/**
 * The lawn front of a lower bar. `bays` start the balconies that open right up
 * to the eaves. An open corner takes the first three metres.
 */
export function lawnFront(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  eaves: number,
  level: Level,
  {
    bays,
    pipes,
    ground,
    open = 0,
    short = 0,
  }: { bays: Bay[]; pipes: number[]; ground: (x: number) => number; open?: number; short?: number }
) {
  const holes = bays.map(({ x }) => opening(x, wide + 0.15, level.sill, eaves, 1.3))
  const vents = [...(open ? [0.62, 5.35] : []), ...bays.map(({ x, s }) => x - s * 1.3)],
    grilles = [...(open ? [open] : []), ...bays.map(({ x, s }) => x + s * 1.2)]
  wall(
    k,
    site,
    a,
    b,
    eaves,
    brick,
    [
      ...holes,
      // The ground climbs along the front, and the outlets climb with it.
      ...vents.map((x) => outlet(x, ground(x) + 0.45)),
      ...(open ? [opening(open / 2, open, level.sill, eaves, 0.001)] : []),
    ],
    (list, w, base) => {
      bays.forEach(({ s }, i) => loggia(k, list[i], { ...level, head: eaves }, s, false))
      vents.forEach((_, i) => chute(k, list[bays.length + i]))
      for (const x of grilles) grille(k, x - w / 2, ground(x) + 0.62)
      if (open) corner(k, w, open, short, { ...level, head: eaves })
      soldier(k, -w / 2, w / 2, level.drip - 0.27)
      for (const x of pipes) rainpipe(k, x - w / 2, eaves, base)
    }
  )
}

/**
 * The side of a range towards the raised passage. Doors stand on the deck and
 * strips light the rooms. The upper balconies are drawn on the higher bars.
 */
export function passageFront(
  k: Kit,
  site: Feature,
  a: Vec2,
  b: Vec2,
  eaves: number,
  {
    deck,
    doors,
    strips,
    high,
    balconies = [],
    upperLevel,
  }: {
    deck: number
    doors: number[]
    strips: { x: number; w: number }[]
    high: [number, number]
    balconies?: Bay[]
    upperLevel?: Level
  }
) {
  wall(
    k,
    site,
    a,
    b,
    eaves,
    brick,
    [
      ...doors.map((x) => opening(x, 1, deck + 0.02, deck + 2.12, 0.55)),
      ...strips.map(({ x, w }) => opening(x, w, high[0], high[1], 0.12)),
      ...balconies.map(({ x }) => opening(x, wide, upperLevel!.sill, eaves, 1.2)),
    ],
    (holes, w) => {
      doors.forEach((_, i) => door(k, holes[i]))
      strips.forEach((o, i) => strip(k, holes[doors.length + i], Math.max(1, Math.round(o.w / 0.93))))
      balconies.forEach(({ s }, i) =>
        loggia(k, holes[doors.length + strips.length + i], { ...upperLevel!, head: eaves }, s, false)
      )
      if (upperLevel) soldier(k, -w / 2, w / 2, upperLevel.drip - 0.27)
    }
  )
}

/** A square brick stair tower from `foot` up, with a sunk flat roof. */
export function stairTower(
  k: Kit,
  site: Feature,
  ring: [Vec2, Vec2, Vec2, Vec2],
  foot: number,
  top: number,
  spy: number
) {
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % 4]
    wall(
      k,
      site,
      a,
      b,
      top,
      brick,
      [],
      (_, w) => {
        k.box(0, top + 0.02, -0.13, w + 0.04, 0.06, 0.3, concrete)
        sheet(
          k,
          [w / 2, top - 0.5, -0.24],
          [-w / 2, top - 0.5, -0.24],
          [-w / 2, top, -0.24],
          [w / 2, top, -0.24],
          brick,
          0.7
        )
        if (i === spy) k.box(w * 0.12, top - 1.05, 0.004, 0.22, 0.4, 0.014, dark)
      },
      foot
    )
  })
  flat(k, ring, top - 0.45)
}

/** A level lead roof over any convex ring. */
export function flat(k: Kit, ring: Vec2[], y: number, tint = lead) {
  pitch(
    k,
    ring.map(([x, z]): Point => [x, y, z]),
    tint
  )
}

/** A flat pane set in the slope that falls from the ridge to the edge from a to b. */
export function rooflight(k: Kit, a: Vec2, b: Vec2, t: number, up: number, slope: (d: number) => number) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
    n = [-u[1], u[0]]
  const at = (s: number, d: number, lift: number): Point => [
    a[0] + u[0] * s - n[0] * d,
    slope(d) + lift,
    a[1] + u[1] * s - n[1] * d,
  ]
  const ring = (g: number, lift: number) => [
    at(t - 0.55 - g, up - g, lift),
    at(t + 0.55 + g, up - g, lift),
    at(t + 0.55 + g, up + 1 + g, lift),
    at(t - 0.55 - g, up + 1 + g, lift),
  ]
  pitch(k, ring(0.08, 0.05), '#4c5052')
  pitch(k, ring(0, 0.07), 'glass:#66747c')
}
