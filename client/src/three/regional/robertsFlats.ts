import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge, opening, pipe, slope, stack, wall, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, sheet, type Point } from './homeFinish'
import { half, type Range } from './robertsFlatsPlan'

// The council flats of about 1960 on the green beside East Road. One front has pairs of tall windows
// with a glazed box between them. The other has blank brick bays with recesses between them, where an
// access deck runs along the third storey and coloured panels line the sides.
// The details were read from two views of the sister blocks at Wheaton and Shenstone,
// https://www.cambridge2000.com/ (photographs P7111627 and P7111628), and from these two blocks in
// https://www.geograph.org.uk/photo/1624126 (Keith Edkins, 18 December 2009) and
// https://www.geograph.org.uk/photo/6671284 (2019). Heights, the pitch of the roof, the stacks and
// the rhythm of the bays are from the 1 m survey.

/** Ground floor of both blocks above the Cam, near the ground at the doors on the green. */
export const datum = 6.75
export const storeys = { first: 2.5, deck: 5.02, third: 7.4 }
const slopeOf = 0.42
const bricks = coat('gault:#a98f5b'),
  brick: Bands = [[99, bricks]]
const slates = coat('slate:#54565b')
export const white = '#e7e5dc',
  black = '#1d1e20'
const brown = '#35281f',
  lead = '#85898c',
  bare = 'glass:#48525a',
  milk = '#b9c0bd'
const panels = ['#b2323a', '#dfd3ab', '#dfd3ab', '#b2323a', '#dfd3ab', '#b2323a']
const doors = ['#ddd9cc', '#5f7b4e', '#8f2a2c', '#3e5273', '#ddd9cc', '#7a5a38']

export type Block = Range & {
  /** Ground above the datum before the window wall and before the bays. */
  ground: (x: number, side: 'windows' | 'deck') => number
  /** The deck of the first recess goes on into the stair. */
  open?: boolean
}

export function paintBlock(k: Kit, s: Site, b: Block) {
  const end = b.start + b.unit * b.flats,
    ridgeAt = b.front + 4.28,
    top = 11.4
  const at = (d: number) => top - Math.abs(d - ridgeAt) * slopeOf
  const base = -1.25
  windows(k, s, b, at(b.front), base)
  const bays = Array.from({ length: b.flats / 2 }, (_, i) => b.start + (2 * i + 1) * b.unit)
  const gaps = [b.start, ...bays.flatMap((x) => [x - half, x + half]), end]
  for (const [i, x] of bays.entries()) {
    wall(k, s, [x + half, -b.bay], [x - half, -b.bay], { tops: at(b.bay), bands: brick, base }, () => {
      pipe(k, 0.12, base, at(b.bay) - 0.1, 0.07, black)
      if (i % 2 === 0) k.box(half, 3.3, 0.09, 0.34, 0.12, 0.17, '#d8d6cd')
    })
    for (const side of [-1, 1]) flank(k, s, b, x, side as 1 | -1, i, at, base)
  }
  for (let i = 0; i < gaps.length; i += 2) recess(k, s, b, [gaps[i], gaps[i + 1]], i / 2, at, base, end)
  for (const [x, left] of [
    [b.start, true],
    [end, false],
  ] as const) {
    const [p, q]: Vec2[] = left
      ? [
          [x, -b.recess],
          [x, -b.front],
        ]
      : [
          [x, -b.front],
          [x, -b.recess],
        ]
    const line: Vec2[] = [b.front, ridgeAt, b.recess].map(
      (d): Vec2 => [left ? b.recess - d : d - b.front, at(d)]
    )
    line.sort((m, n) => m[0] - n[0])
    wall(k, s, p, q, { tops: line, bands: brick, base }, () => {
      for (let i = 1; i < 3; i++) {
        const [a, c] = [line[i - 1], line[i]]
        k.box(
          (a[0] + c[0]) / 2,
          (a[1] + c[1]) / 2 + 0.02,
          0.03,
          Math.hypot(c[0] - a[0], c[1] - a[1]),
          0.1,
          0.09,
          black,
          0,
          0,
          Math.atan2(c[1] - a[1], c[0] - a[0])
        )
      }
    })
  }
  roofs(k, s, b, bays, at, end, ridgeAt, top)
}

function roofs(
  k: Kit,
  s: Site,
  b: Block,
  bays: number[],
  at: (d: number) => number,
  end: number,
  ridgeAt: number,
  top: number
) {
  const [l, r] = [b.start - 0.06, end + 0.06]
  const quad = (x0: number, x1: number, d0: number, d1: number) =>
    slope(
      k,
      s,
      [
        [x0, at(d0), -d0],
        [x1, at(d0), -d0],
        [x1, at(d1), -d1],
        [x0, at(d1), -d1],
      ],
      slates,
      at(d0)
    )
  quad(l, r, b.front - 0.26, ridgeAt)
  quad(l, r, b.recess + 0.22, ridgeAt)
  k.rod(l, top + 0.02, -ridgeAt, r, top + 0.02, -ridgeAt, 0.07, '#4b4d50', 6)
  // Eaves of the windows' side.
  const x = (l + r) / 2,
    edge = at(b.front - 0.26)
  k.box(x, edge - 0.05, -b.front + 0.13, r - l, 0.05, 0.28, white)
  k.box(x, edge + 0.0, -b.front + 0.3, r - l, 0.12, 0.12, black)
  const under = at(b.recess + 0.22)
  k.box(x, under - 0.06, -b.recess - 0.12, r - l, 0.05, 0.22, white)
  for (let i = 0; i <= bays.length; i++) {
    const x0 = i ? bays[i - 1] + half + 0.1 : l,
      x1 = i < bays.length ? bays[i] - half - 0.1 : r
    k.box((x0 + x1) / 2, under - 0.01, -b.recess - 0.27, x1 - x0, 0.11, 0.11, black)
  }
  for (const c of bays) {
    quad(c - half - 0.1, c + half + 0.1, b.bay + 0.24, b.recess + 0.15)
    const low = at(b.bay + 0.24)
    k.box(c, low - 0.05, -b.bay - 0.1, 2 * half + 0.2, 0.05, 0.28, white)
    k.box(c, low, -b.bay - 0.29, 2 * half + 0.2, 0.12, 0.12, black)
    // White boards on the sides of the roof over each bay.
    const run = b.bay + 0.24 - b.recess,
      long = Math.hypot(run, run * slopeOf)
    for (const t of [-1, 1])
      k.box(
        c + t * (half + 0.11),
        (low + at(b.recess)) / 2 - 0.06,
        -(b.recess + b.bay + 0.24) / 2,
        0.035,
        0.15,
        long,
        white,
        -Math.atan(slopeOf)
      )
  }
  // A stack on each wall between two pairs of flats, and one in each end wall.
  for (let i = 0; i <= b.flats; i += 2) {
    const u = b.start + i * b.unit + (i ? (i === b.flats ? -0.36 : 0) : 0.36)
    stack(k, {
      x: u,
      z: -ridgeAt,
      wide: 0.82,
      long: 1.2,
      low: top - 0.5,
      top: 12.5,
      pots: 2,
      brick: bricks,
      clay: '#8d7a5c',
      tall: 0.09,
    })
  }
}

/** Window wall, seen from outside with X from the left. */
function windows(k: Kit, s: Site, b: Block, eaves: number, base: number) {
  const width = b.unit * b.flats,
    { first, deck, third } = storeys
  const ops: Opening[] = [],
    middles: number[] = []
  for (let i = 0; i < b.flats; i++) {
    const c = (i + 0.5) * b.unit
    middles.push(c)
    for (const t of [-1.63, 1.63]) {
      ops.push(opening(c + t, 0.98, third, eaves - 0.12, 0.08))
      ops.push(opening(c + t, 0.94, first + 0.2, deck - 0.14, 0.08))
    }
  }
  const boxes = middles.map((c) => opening(c, 1.86, deck + 0.05, third - 0.32, 0.12, dim('#a98f5b', 0.6)))
  const french = middles.map((c) => {
    const low = Math.max(0.05, b.ground(b.start + c, 'windows') + 0.05)
    return opening(c, 1.86, low, first - 0.26, 0.08)
  })
  wall(
    k,
    s,
    [b.start, -b.front],
    [b.start + width, -b.front],
    { tops: eaves, bands: brick, ops: [...ops, ...boxes, ...french], base },
    () => {
      k.box(width / 2, third - 0.13, 0.012, width, 0.24, 0.04, white)
      k.box(width / 2, deck - 0.07, 0.012, width, 0.1, 0.04, white)
      k.box(width / 2, first - 0.13, 0.012, width, 0.25, 0.04, white)
      for (const [i, o] of ops.entries()) pairLight(k, o, i)
      for (const [i, o] of french.entries()) {
        sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.075, bare)
        const h = o.top - o.low
        for (const t of [-1, 0, 1])
          k.box(o.x + (t * (o.w - 0.1)) / 2, o.low + h / 2, -0.04, t ? 0.1 : 0.16, h, 0.08, white)
        for (const y of [o.low + 0.07, o.top - 0.05])
          k.box(o.x, y, -0.04, o.w - 0.1, y > 1 ? 0.1 : 0.16, 0.07, white)
        if (i % 3)
          sheet(
            k,
            o.x - o.w / 2 + 0.1,
            o.x - 0.12,
            o.low + 0.15,
            o.top - 0.1,
            -0.068,
            i % 2 ? '#8b7a5e' : '#a7a69d'
          )
      }
      for (const [i, c] of middles.entries()) glassBox(k, c, i)
      for (let i = 0; i <= b.flats; i += 2) {
        const x = Math.min(width - 0.16, Math.max(0.16, i * b.unit))
        pipe(k, x, base, eaves - 0.05, 0.075, black, 0.04)
        k.box(x, eaves - 0.1, 0.16, 0.05, 0.05, 0.2, black)
      }
    }
  )
}

/** Tall white window: a light over a lower light with a heavy middle rail. */
function pairLight(k: Kit, o: Opening, i: number) {
  const { x, w, low, top } = o,
    y = low + (top - low) * 0.47,
    z = -o.deep,
    f = 0.075
  sheet(k, x - w / 2, x + w / 2, low, top, z + 0.005, bare)
  if (i % 7) sheet(k, x - w / 2 + f, x + w / 2 - f, y, top - f, z + 0.012, i % 3 ? '#aab2b2' : '#9a9f99')
  if (i % 4 === 1) sheet(k, x - w / 2 + f, x + w / 2 - f, low + f, y, z + 0.012, '#a3abaa')
  // Folds of a net curtain.
  if (i % 7)
    for (const u of [-0.24, -0.05, 0.17])
      sheet(k, x + u * w - 0.03, x + u * w + 0.03, y, top - f, z + 0.014, i % 3 ? '#969fa1' : '#878c86')
  for (const t of [-1, 1]) k.box(x + t * (w / 2 - f / 2), (low + top) / 2, z + 0.045, f, top - low, 0.09, white)
  k.box(x, top - f / 2, z + 0.045, w - 2 * f, f, 0.09, white)
  k.box(x, low + f / 2, z + 0.055, w + 0.04, f, 0.12, white)
  k.box(x, y, z + 0.045, w - 2 * f, 0.09, 0.09, white)
}

/** Glazed box in dark timber with a sloping glass top and a lead flashing. */
export function glassBox(k: Kit, x: number, i: number, blind?: string) {
  const { deck, third } = storeys
  const w = 2.12,
    out = 0.62,
    low = deck + 0.02,
    high = third - 0.62,
    head = third - 0.12,
    [l, r] = [x - w / 2, x + w / 2]
  const f = 0.075
  k.box(x, low - 0.02, out / 2, w, 0.09, out + 0.05, brown)
  const curtain = blind ?? (i % 2 ? '#c3c8c6' : '#a9b3b6')
  if (blind || i % 3 !== 2) sheet(k, l + 0.1, r - 0.1, low + 0.06, high - 0.05, out - 0.05, curtain)
  else {
    for (let j = 0; j < 7; j++)
      k.box(
        l + 0.25 + j * 0.27,
        low + 0.2 + (j % 3) * 0.06,
        out - 0.18,
        0.16,
        0.3 + (j % 3) * 0.12,
        0.16,
        ['#8a5a44', '#5c7352', '#b7a68a'][j % 3]
      )
  }
  sheet(k, l, r, low, high, out - 0.012, curtain === '#c3c8c6' ? 'plateGlass:#8d9da4' : 'plateGlass:#7d8d96')
  for (const t of [-1, 0, 1]) k.box(x + (t * (w - f)) / 2, (low + high) / 2, out, f, high - low, f, brown)
  for (const y of [low + 0.05, (low + high) / 2 - 0.05, high]) k.box(x, y, out, w, f, f, brown)
  const rise = Math.hypot(out, head - high),
    lean = Math.atan2(head - high, out)
  for (const t of [-1, 1]) {
    const X = x + t * (w / 2)
    const p = (y: number, z: number): Point => [X, y, z]
    for (const [a, b, c] of [
      [p(low, 0), p(low, out), p(high, out)],
      [p(low, 0), p(high, out), p(head, 0)],
    ])
      k.tri(a, b, c, 'glass:#59656c')
    k.box(X, (low + high) / 2 - 0.05, out / 2, f * 0.8, f, out, brown)
    k.box(X, (head + high) / 2, out / 2, f, f, rise, brown, lean)
  }
  k.tri([l, high, out], [r, high, out], [r, head, 0], 'glass:#6c787e')
  k.tri([l, high, out], [r, head, 0], [l, head, 0], 'glass:#6c787e')
  for (const t of [-0.17, 0.17]) k.box(x + t * w, (head + high) / 2, out / 2, 0.05, 0.05, rise, brown, lean)
  k.box(x, head + 0.03, 0.07, w + 0.12, 0.2, 0.16, lead, 0.5)
}

/** Side of a brick bay: panel and window, the way through on the deck, and a front door. */
function flank(
  k: Kit,
  s: Site,
  b: Block,
  c: number,
  side: 1 | -1,
  i: number,
  at: (d: number) => number,
  base: number
) {
  const x = c + side * half,
    deep = b.bay - b.recess,
    { first, deck, third } = storeys
  // The side towards higher X has its left end at the bay's front.
  const [p, q]: Vec2[] =
    side > 0
      ? [
          [x, -b.recess],
          [x, -b.bay],
        ]
      : [
          [x, -b.bay],
          [x, -b.recess],
        ]
  const inner = (d: number) => (side > 0 ? d : deep - d)
  const wide = Math.min(1.36, deep - 0.26),
    m = inner(0.06 + wide / 2)
  const n = 2 * i + (side > 0 ? 1 : 0)
  const low = Math.max(0.05, b.ground(x, 'deck') + 0.06)
  const upper = opening(m, wide, third + 0.02, at(b.bay) - 0.06, 0.06),
    way = opening(m, wide, deck, third - 0.26, 0.09),
    lower = opening(m, wide, first + 0.06, deck - 0.36, 0.06),
    door = opening(m, wide, low, first - 0.24, 0.09)
  const line: Vec2[] =
    side > 0
      ? [
          [0, at(b.recess)],
          [deep, at(b.bay)],
        ]
      : [
          [0, at(b.bay)],
          [deep, at(b.recess)],
        ]
  wall(k, s, p, q, { tops: line, bands: brick, ops: [upper, way, lower, door], base }, () => {
    const tint = panels[n % panels.length],
      other = panels[(n + 2) % panels.length]
    for (const [o, colour] of [
      [upper, tint],
      [lower, other],
    ] as const) {
      const mid = o.low + (o.top - o.low) * 0.5
      sheet(k, o.x - wide / 2, o.x + wide / 2, o.low, mid, -0.03, colour)
      sheet(k, o.x - wide / 2, o.x + wide / 2, mid, o.top, -0.05, bare)
      for (const t of [-1, 1])
        k.box(o.x + t * (wide / 2 - 0.035), (o.low + o.top) / 2, -0.01, 0.07, o.top - o.low, 0.08, white)
      for (const y of [o.low + 0.035, mid, o.top - 0.035]) k.box(o.x, y, -0.01, wide - 0.14, 0.07, 0.08, white)
      k.box(o.x + 0.16, (mid + o.top) / 2, -0.015, 0.07, o.top - mid - 0.1, 0.07, white)
      if (n % 2) sheet(k, o.x + 0.2, o.x + wide / 2 - 0.07, mid + 0.05, o.top - 0.06, -0.044, '#aeb5b2')
    }
    // Slip of coloured board under the sloping roof.
    k.box(m, third - 0.13, 0.014, wide + 0.12, 0.25, 0.05, white)
    k.box(m, first - 0.12, 0.014, wide + 0.12, 0.25, 0.05, white)
    sheet(k, way.x - wide / 2, way.x + wide / 2, way.low, way.top, -0.085, '#17181a')
    k.box(way.x - inner(0) / 9 + 0.1, (way.low + way.top) / 2, -0.03, 0.08, way.top - way.low, 0.08, white)
    k.box(
      way.x + (side > 0 ? -1 : 1) * (wide / 4 + 0.05),
      way.low + 1.02,
      -0.06,
      wide / 2 - 0.16,
      2.02,
      0.04,
      doors[(n + 3) % doors.length]
    )
    // Front door of the flat below, with a glazed panel and a side light.
    sheet(k, door.x - wide / 2, door.x + wide / 2, door.low, door.top, -0.08, bare)
    const leaf = 0.84,
      u = door.x + (side > 0 ? -1 : 1) * (wide / 2 - leaf / 2 - 0.04)
    k.box(u, door.low + 0.45, -0.05, leaf, 0.9, 0.05, doors[n % doors.length])
    for (const t of [-1, 1])
      k.box(
        u + t * (leaf / 2 - 0.05),
        (door.low + door.top) / 2,
        -0.05,
        0.1,
        door.top - door.low,
        0.05,
        doors[n % doors.length]
      )
    k.box(u, door.top - 0.08, -0.05, leaf, 0.12, 0.05, doors[n % doors.length])
    for (const t of [
      door.x - wide / 2 + 0.03,
      u + (side > 0 ? 1 : -1) * (leaf / 2 + 0.03),
      door.x + wide / 2 - 0.03,
    ])
      k.box(t, (door.low + door.top) / 2, -0.03, 0.06, door.top - door.low, 0.1, white)
    k.box(u + (side > 0 ? 1 : -1) * 0.33, door.low + 1, -0.01, 0.03, 0.12, 0.04, 'metal:#b9b5a8')
    k.box(door.x, door.low - 0.1, 0.12, wide, 0.2, 0.5, '#99958a')
  })
}

/** Back wall of a recess with the access deck and its railing. Its first and last are half as wide. */
function recess(
  k: Kit,
  s: Site,
  b: Block,
  [l, r]: Vec2,
  i: number,
  at: (d: number) => number,
  base: number,
  end: number
) {
  const { first, deck, third } = storeys,
    w = r - l
  // Where a bay stands beside the recess, the windows are next to it.
  const near: number[] = []
  if (r < end - 0.1) near.push(0)
  if (l > b.start + 0.1) near.push(1)
  const spot = (n: number, d: number) => (n ? w - d : d)
  const reach = near.length > 1 ? w / 2 : w,
    wide = Math.min(2.5, reach - 0.45)
  const strips: Opening[] = [],
    rows: Opening[] = [],
    ground: Opening[] = []
  for (const n of near) {
    strips.push(opening(spot(n, 0.6), 0.94, third + 0.02, at(b.recess) - 0.24, 0.06))
    strips.push(opening(spot(n, 0.6), 0.94, first + 0.06, deck - 0.36, 0.06))
    rows.push(opening(spot(n, 0.12 + wide / 2), wide, deck + 0.98, third - 0.27, 0.07))
    const low = Math.max(0.95, b.ground(l + w / 2, 'deck') + 0.5)
    ground.push(opening(spot(n, 0.12 + wide / 2), wide, low, first - 0.25, 0.07))
  }
  wall(
    k,
    s,
    [r, -b.recess],
    [l, -b.recess],
    { tops: at(b.recess), bands: brick, ops: [...strips, ...rows, ...ground], base },
    () => {
      for (const [j, o] of strips.entries()) {
        const mid = o.low + (o.top - o.low) * 0.48
        sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, mid, -0.045, milk)
        sheet(k, o.x - o.w / 2, o.x + o.w / 2, mid, o.top, -0.05, bare)
        for (const t of [-1, 1])
          k.box(o.x + t * (o.w / 2 - 0.035), (o.low + o.top) / 2, -0.01, 0.07, o.top - o.low, 0.08, white)
        for (const y of [o.low + 0.035, mid, o.top - 0.035]) k.box(o.x, y, -0.01, o.w - 0.14, 0.07, 0.08, white)
        k.box(o.x - 0.12, (mid + o.top) / 2, -0.015, 0.06, o.top - mid - 0.1, 0.07, white)
        if (j % 3 === 0) sheet(k, o.x - 0.07, o.x + o.w / 2 - 0.07, mid + 0.05, o.top - 0.06, -0.044, '#a9b1af')
      }
      for (const [j, o] of [...rows, ...ground].entries()) {
        sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.065, bare)
        const lights = 4,
          each = (o.w - 0.08) / lights
        for (let n = 0; n <= lights; n++)
          k.box(o.x - o.w / 2 + 0.04 + n * each, (o.low + o.top) / 2, -0.03, 0.08, o.top - o.low, 0.08, white)
        for (const y of [o.low + 0.035, o.top - 0.035]) k.box(o.x, y, -0.03, o.w - 0.08, 0.07, 0.08, white)
        // One pane is a white panel, as beside most doors.
        const blank = j % 2 ? lights - 1 : 0
        k.box(
          o.x - o.w / 2 + 0.04 + (blank + 0.5) * each,
          (o.low + o.top) / 2,
          -0.035,
          each - 0.08,
          o.top - o.low - 0.12,
          0.05,
          '#d4d6d1'
        )
        if (j % 3)
          sheet(
            k,
            o.x - o.w / 2 + 0.08 + each,
            o.x - o.w / 2 + 2 * each,
            o.low + 0.08,
            o.top - 0.08,
            -0.058,
            '#a4aca9'
          )
        k.box(o.x, o.low - 0.03, 0.03, o.w + 0.06, 0.05, 0.12, white)
      }
      k.box(w / 2, third - 0.13, 0.013, w, 0.24, 0.045, white)
      k.box(w / 2, first - 0.12, 0.013, w, 0.24, 0.045, white)
      if (w > 4) pipe(k, w / 2, base, deck - 0.3, 0.06, black, 0.04)
    }
  )
  // Deck of concrete with a white edge and an iron railing.
  const deep = b.bay - b.recess - 0.06,
    x = (l + r) / 2
  k.box(x, deck - 0.13, -b.recess - deep / 2, w, 0.22, deep, '#a7a69e')
  k.box(x, deck - 0.14, -b.bay + 0.1, w, 0.34, 0.1, white)
  onEdge(k, [r, -b.bay + 0.08], [l, -b.bay + 0.08], (long) => railing(k, long, deck))
  if (i === 0 && b.open) return
  for (const [side, isEnd] of [
    [l, l <= b.start + 0.1],
    [r, r >= end - 0.1],
  ] as const)
    if (isEnd) {
      const a: Vec2 = [side, -b.bay + 0.08],
        c: Vec2 = [side, -b.recess]
      const [p, q] = side === l ? [a, c] : [c, a]
      onEdge(k, p, q, (long) => {
        railing(k, long, deck)
        k.box(long / 2, deck - 0.14, 0.02, long, 0.34, 0.08, white)
      })
    }
}

/** Iron railing: a row of rings between two rails, thin bars and posts bolted to the edge of the deck. */
export function railing(k: Kit, long: number, deck: number, high = 1.06) {
  k.box(long / 2, deck + high, 0, long, 0.045, 0.05, black)
  k.box(long / 2, deck + high - 0.13, 0, long, 0.025, 0.03, black)
  k.box(long / 2, deck + 0.1, 0, long, 0.03, 0.03, black)
  const posts = Math.max(1, Math.round(long / 1.55))
  for (let i = 0; i <= posts; i++) {
    const x = 0.04 + ((long - 0.08) * i) / posts
    k.box(x, deck + high / 2 - 0.18, 0.03, 0.055, high + 0.4, 0.055, black)
    if (long > 2) k.box(x, deck - 0.12, 0.07, 0.14, 0.24, 0.06, black)
  }
  const bars = Math.max(1, Math.round(long / 0.17))
  for (let i = 1; i < bars; i++)
    k.box((long * i) / bars, deck + (high - 0.03) / 2, 0, 0.014, high - 0.23, 0.014, black)
  const rings = Math.max(1, Math.round(long / 0.23))
  for (let i = 0; i < rings; i++)
    k.cyl((long * (i + 0.5)) / rings, deck + high - 0.066, 0, 0.06, 0.06, 0.016, black, 6, Math.PI / 2)
}
