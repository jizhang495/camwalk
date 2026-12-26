import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, terrain, type Kit } from '../kit'
import { coat, face, flat, panel, sheet, type Point } from './homeFinish'
import { door, lights, onEdge, opening, pipe, sill, slope, wall, type Opening, type Site } from './gwydirParts'
import { from, landing, recess, rows, stair, stairAt, yardHigh, yardWall, type Row } from './newParkPlan'

// The two rows of the 1996 houses: brick piers under short slopes of slate, a glazed tower and a
// balcony in each recess, white stairs over dark light wells, and a covered roof terrace behind each
// parapet. Sizes were read from https://www.geograph.org.uk/photo/748138 (22 March 2008) against the
// roof heights of the Environment Agency survey. Y is counted from the pavement.

// Even buff brick of the 1990s, paler and greyer than the stock brick of the older streets.
export const brick = coat('gault:#c0ad92'),
  zinc = 'metal:#76838d',
  stone = 'portland:#ece5d6',
  white = '#e9e7de',
  black = '#1b1c1f',
  leadGrey = '#7b858c'
const slates = coat('slate:#5c5f64'),
  dark = '#6b6e74',
  well = '#4d4f52'
export const buff: [number, typeof brick][] = [[99, brick]]

/** Roof line of a row: height over the front wall, then up to the ridge. */
const roof = { eaves: 6.65, rise: 0.9, ridge: 4.45, out: 0.42 }
const crest = roof.eaves + roof.rise * roof.ridge
const slopeAt = (d: number) => roof.eaves + roof.rise * d
const floors = { first: 3.6, soffit: 5.85, band: 6.2, terrace: 6.35, parapet: 7.4, room: 1.3, canopy: 8.74 }
const deep = 1.6
const canopyBack = (floors.canopy - roof.eaves) / roof.rise

export function siteOf(k: Kit, site: Feature, at: Site['map'], drop = 0.35): Site {
  return { site, ring: [], width: 0, map: at, local: (p) => p, grade: () => 0, foot: () => -drop }
}

/** Square white bars under two rails, level or down a stair. */
export function balustrade(k: Kit, a: Point, b: Point, high = 1.05, ends = true) {
  const size = Math.hypot(b[0] - a[0], b[2] - a[2])
  for (const [y, r] of [
    [high, 0.021],
    [high - 0.12, 0.014],
    [0.1, 0.014],
  ])
    k.rod(a[0], a[1] + y, a[2], b[0], b[1] + y, b[2], r, white, 6)
  const n = Math.max(1, Math.round(size / 0.115))
  for (let i = ends ? 0 : 1; i <= (ends ? n : n - 1); i++) {
    const t = i / n,
      post = i % n === 0
    const [x, y, z] = a.map((c, j) => c + t * (b[j] - c))
    const top = post ? high : high - 0.12,
      low = post ? 0 : 0.1
    k.box(x, y + (top + low) / 2, z, post ? 0.045 : 0.015, top - low, post ? 0.045 : 0.015, white)
  }
}

/** Black railing on a stone kerb. X runs from a to b on the ground, on the line z. */
export function railing(k: Kit, a: number, b: number, z: number, kerb = true, foot = 0, top = 1.12) {
  const w = b - a
  if (kerb) {
    k.box((a + b) / 2, foot + 0.02, z, w, 0.28, 0.24, stone)
    k.box((a + b) / 2, foot + 0.165, z, w - 0.04, 0.03, 0.17, stone)
  }
  for (const y of [top - 0.12, 0.27]) k.box((a + b) / 2, foot + y, z, w, 0.035, 0.012, black)
  const n = Math.max(1, Math.round(w / 0.112)),
    bay = Math.max(1, Math.round(w / 1.25))
  for (let i = 1; i < n; i++)
    k.box(a + (i * w) / n, foot + (top + 0.18) / 2, z, 0.014, top - 0.18, 0.014, black)
  for (let i = 0; i <= bay; i++)
    k.box(a + 0.03 + (i * (w - 0.06)) / bay, foot + (top + 0.06) / 2, z, 0.055, top + 0.06, 0.055, black)
}

/** Curtains, dark rooms and the pale panels of the floors behind the panes. */
const glazing = ['glass:#4b575e', 'glass:#69757c', 'glass:#58656c', 'glass:#849097']
function glassFace(k: Kit, p: Vec2, q: Vec2, columns: number, vents: boolean) {
  const n = 9,
    [low, high] = [landing, floors.soffit],
    h = (high - low) / n
  onEdge(k, p, q, (w) => {
    for (let i = 0; i < n; i++) {
      const y = low + i * h
      if (i === 4) sheet(k, 0, w, y, y + h, -0.02, '#a3bcc0')
      else
        for (let j = 0; j < columns; j++)
          sheet(
            k,
            (j * w) / columns,
            ((j + 1) * w) / columns,
            y,
            y + h,
            -0.02,
            glazing[(i * 3 + j * 2 + columns) % 4]
          )
      k.box(w / 2, y + 0.002, 0, w, i === 4 || i === 5 ? 0.075 : 0.05, 0.075, white)
    }
    k.box(w / 2, high - 0.03, 0, w, 0.06, 0.08, white)
    for (let j = 1; j < columns; j++)
      k.box((j * w) / columns, (low + high) / 2, 0, 0.05, high - low, 0.08, white)
    if (!vents) return
    // Two hinged lights with a heavier frame.
    for (const i of [2, 8]) {
      const [x, y] = [((columns - 0.5) * w) / columns, low + (i + 0.5) * h]
      for (const s of [-1, 1]) {
        k.box(x + (s * (w / columns - 0.11)) / 2, y, 0.03, 0.04, h - 0.05, 0.04, white)
        k.box(x, y + (s * (h - 0.09)) / 2, 0.03, w / columns - 0.11, 0.04, 0.04, white)
      }
    }
  })
}

/** Deep-set small window in a white surround. */
function peephole(k: Kit, o: Opening) {
  const y = (o.low + o.top) / 2
  sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.05, white)
  for (const s of [-1, 1]) {
    k.box(o.x + (s * (o.w - 0.09)) / 2, y, -0.02, 0.09, o.top - o.low, 0.07, white)
    k.box(o.x, y + (s * (o.top - o.low - 0.09)) / 2, -0.02, o.w - 0.18, 0.09, 0.07, white)
  }
  k.box(o.x, y - 0.02, -0.035, 0.17, o.top - o.low - 0.26, 0.04, 'glass:#1f2529')
}

function bay(k: Kit, s: Site, r: Row, l: number) {
  const x = (t: number) => from(r, l, t),
    mid = l + recess / 2,
    right = r.hand > 0
  // Walls of the recess. The side by the balcony has two small windows.
  const by = (d: number) => (right ? deep - d : d)
  const small = [opening(by(1.03), 0.44, 2.45, 2.95, 0.06), opening(by(1.03), 0.44, 4.65, 5.13, 0.06)]
  wall(
    k,
    s,
    [l + recess, -deep],
    [l + recess, 0],
    { tops: floors.soffit, bands: buff, ops: right ? small : [] },
    () => {
      if (right) small.forEach((o) => peephole(k, o))
    }
  )
  wall(k, s, [l, 0], [l, -deep], { tops: floors.soffit, bands: buff, ops: right ? [] : small }, () => {
    if (!right) small.forEach((o) => peephole(k, o))
  })
  const doors = [
    opening(x(2.13) - l, 0.94, landing + 0.02, 3.1, 0.1),
    opening(x(2.13) - l, 0.94, floors.first + 0.02, 5.7, 0.08),
  ]
  wall(k, s, [l, -deep], [l + recess, -deep], { tops: floors.soffit, bands: buff, ops: doors }, () => {
    door(k, doors[0], { paint: '#dfddd3', frame: white, kind: 'glazed', over: 0.32, step: false })
    lights(k, doors[1], { frame: white, parts: 2, bars: 4, glass: 'glass:#4b565c' })
  })
  k.box(mid, floors.soffit + 0.03, -deep / 2 - 0.15, recess, 0.06, deep - 0.3, '#f6f4ec')

  // Glazed tower: two panes in front and one on each splay, through both floors.
  const plan: Vec2[] = (
    [
      [0.05, -0.62],
      [0.33, -0.3],
      [1.31, -0.3],
      [1.61, -0.6],
      [1.61, -deep],
    ] as Vec2[]
  ).map(([t, z]) => [x(t), z])
  for (const [u, z] of plan.slice(0, 4))
    k.box(u, (landing + floors.soffit) / 2, z, 0.075, floors.soffit - landing, 0.075, white, 0, Math.PI / 8)
  for (let i = 1; i < plan.length; i++) {
    const [p, q] = right ? [plan[i - 1], plan[i]] : [plan[i], plan[i - 1]]
    glassFace(k, p, q, i === 2 ? 2 : i === 4 ? 2 : 1, i === 2)
  }

  // Balcony with a pale floor, hung between the tower and the pier.
  const [b0, b1] = [x(1.64), x(recess - 0.02)].sort((a, b) => a - b)
  k.box((b0 + b1) / 2, floors.first - 0.06, -0.95, b1 - b0, 0.13, 1.28, '#dedcd4')
  k.box((b0 + b1) / 2, floors.first - 0.02, -0.3, b1 - b0, 0.07, 0.05, white)
  k.box(x(1.95), floors.first - 0.22, -0.95, 0.5, 0.2, 1.2, '#d3d0c6')
  balustrade(k, [b0 + 0.03, floors.first, -0.33], [b1 - 0.03, floors.first, -0.33], 1.08)

  // Landing over the light well, with the head of the basement window below it.
  k.box(mid, landing - 0.17, -deep / 2 + 0.02, recess, 0.34, deep + 0.04, dark)
  k.box(mid, landing + 0.006, -deep / 2, recess - 0.01, 0.02, deep - 0.02, '#a5a49e')
  sheet(k, l, l + recess, -0.35, landing - 0.33, -0.45, '#3a3c3f')
  const b = x(0.95)
  k.box(b, 0.12, -0.42, 1.5, 0.75, 0.05, white)
  for (const s of [-1, 1]) k.box(b + s * 0.36, 0.1, -0.4, 0.62, 0.66, 0.04, 'glass:#2b3236')

  // White stair beside the pier.
  const m = stairAt(r, l),
    going = stair.run / (stair.steps - 1),
    riser = landing / stair.steps
  for (let i = 1; i < stair.steps; i++) {
    const y = riser * i,
      z = (stair.steps - i - 0.5) * going
    k.box(m, (y - 0.35) / 2, z, stair.wide - 0.04, y + 0.35, going, dark)
    k.box(m, y - 0.012, z + 0.01, stair.wide - 0.02, 0.035, going + 0.02, '#8b8d91')
  }
  const [near, far] = [x(recess - stair.wide), x(recess - 0.03)]
  balustrade(k, [x(0.05), landing, -0.05], [near, landing, -0.05])
  for (const u of [near, far]) {
    balustrade(k, [u, landing, -0.05], [u, riser * 0.4, stair.run + 0.05], 1.02)
    k.box(u, 0.5, stair.run + 0.05, 0.045, 1.1, 0.045, white)
  }
}

/** Ends of the parapet over a recess. It laps on to the pier beside the balcony. */
function parapet(r: Row, l: number): Vec2 {
  const [a, b] = r.hand > 0 ? [l, l + recess + 0.5] : [l - 0.5, l + recess]
  return [a - r.left < 0.5 ? r.left : a, r.right - b < 0.5 ? r.right : b]
}

function terrace(k: Kit, r: Row, l: number) {
  const [a, b] = parapet(r, l),
    w = b - a,
    mid = (a + b) / 2
  // At the end of the row the band returns on the gable.
  const [e, E] = [a === r.left ? a - 0.02 : a, b === r.right ? b + 0.02 : b]
  k.box((e + E) / 2, (floors.soffit + floors.band) / 2, -0.14, E - e, floors.band - floors.soffit, 0.31, stone)
  panel(k, a, b, floors.band, floors.parapet, 0, brick)
  // The parapet turns back into the slates on both sides.
  const flank = (u: number, inside: boolean) => {
    const top: Vec2[] = [
      [0, floors.parapet],
      [(floors.parapet - roof.eaves) / roof.rise, floors.parapet],
      [floors.room, slopeAt(floors.room)],
      [floors.room, floors.band],
      [0, floors.band],
    ]
    const ring = top.slice(-1).concat(top.slice(0, -1))
    face(
      k,
      ring.map(([d, y]): Point => [u, y, -d]),
      inside ? flat(brick.tint, brick.gain * 0.86) : brick,
      ring.map(([d, y]): Vec2 => [d, y])
    )
  }
  flank(a, false)
  flank(b, false)
  flank(a + 0.22, true)
  flank(b - 0.22, true)
  onEdge(k, [b, -0.24], [a, -0.24], (n) => panel(k, 0, n, floors.terrace, floors.parapet, 0, brick))
  k.box(mid, floors.parapet + 0.05, -0.11, w + 0.06, 0.1, 0.34, stone)
  for (const u of [a + 0.09, b - 0.09]) k.box(u, floors.parapet + 0.047, -0.58, 0.28, 0.09, 0.62, stone)
  k.box(mid, floors.terrace - 0.04, -0.75, w - 0.1, 0.08, 1.12, '#8f8e88')
  // White tube on low brackets along the coping.
  k.rod(a + 0.1, floors.parapet + 0.24, -0.12, b - 0.1, floors.parapet + 0.24, -0.12, 0.02, white, 6)
  for (let i = 0; i < 5; i++)
    k.box(a + 0.15 + (i * (w - 0.3)) / 4, floors.parapet + 0.17, -0.12, 0.03, 0.14, 0.03, white)

  // Attic room behind the terrace: glass between zinc cheeks.
  const front = opening(mid, w - 0.36, floors.terrace + 0.12, floors.canopy - 0.2, 0)
  k.at(0, 0, -floors.room, 0, () => {
    lights(k, front, { frame: white, parts: 4, glass: 'glass:#4d5a62' })
    k.box(mid, floors.canopy - 0.12, 0.02, w, 0.18, 0.1, white)
    for (const s of [-1, 1]) k.box(mid + s * (w / 2 - 0.11), 7.5, 0.02, 0.18, 2.3, 0.09, zinc)
  })
  // At the end of the row they stand just behind the gable.
  for (const u of [e + (a - e) * 2, E + (b - E) * 2]) {
    const cheek: Point[] = [
      [u, 7.2, -floors.room + 0.06],
      [u, floors.canopy - 0.02, -floors.room + 0.06],
      [u, floors.canopy - 0.02, -canopyBack - 0.05],
      [u, 7.2, -canopyBack - 0.05],
    ]
    k.tri(cheek[0], cheek[1], cheek[2], zinc)
    k.tri(cheek[0], cheek[2], cheek[3], zinc)
  }
  // Level metal canopy on two white posts. Its outer edge is an open grid of ribs.
  const [c, C] = r.hand > 0 ? [a - 0.32, b - 0.14] : [a + 0.14, b + 0.32],
    x = (c + C) / 2,
    wide = C - c,
    out = 0.32
  const run = canopyBack + 0.12 + out,
    z = out - run / 2
  k.box(x, floors.canopy + 0.055, z, wide, 0.05, run, zinc)
  k.box(x, floors.canopy + 0.02, z - 0.3, wide - 0.5, 0.04, run - 0.62, '#faf8f2')
  for (const t of [out - 0.02, out - 0.3]) k.box(x, floors.canopy - 0.01, t, wide, 0.09, 0.03, leadGrey)
  for (const u of [c + 0.015, c + 0.24, C - 0.24, C - 0.015])
    k.box(u, floors.canopy - 0.01, z, 0.03, 0.09, run, leadGrey)
  const ribs = Math.round(wide / 0.32)
  for (let i = 1; i < ribs; i++)
    k.box(c + (i * wide) / ribs, floors.canopy - 0.005, out - 0.16, 0.025, 0.07, 0.28, leadGrey)
  for (const t of [0.3, 2.66]) {
    const u = from(r, l, t)
    k.cyl(
      u,
      (floors.parapet + 0.08 + floors.canopy) / 2,
      -0.16,
      0.04,
      0.04,
      floors.canopy - floors.parapet - 0.06,
      white,
      10
    )
  }
}

/** Bar on the slates, from one distance behind the front wall to another. */
function onSlope(
  k: Kit,
  u: number,
  d0: number,
  d1: number,
  wide: number,
  high: number,
  tint: string,
  lift = 0.03
) {
  const [y0, y1] = [slopeAt(d0), slopeAt(d1)]
  k.box(
    u,
    (y0 + y1) / 2 + lift,
    -(d0 + d1) / 2,
    wide,
    high,
    Math.hypot(d1 - d0, y1 - y0),
    tint,
    Math.atan(roof.rise)
  )
}

/** Short slope of slate over a pier, with its gutter and pipe. */
function pierRoof(k: Kit, s: Site, a: number, b: number, drain: number) {
  panel(k, a, b, floors.soffit, roof.eaves, 0, brick)
  const y = slopeAt(-roof.out)
  slope(
    k,
    s,
    [
      [a - 0.04, y, roof.out],
      [b + 0.04, y, roof.out],
      [b + 0.04, slopeAt(canopyBack), -canopyBack],
      [a - 0.04, slopeAt(canopyBack), -canopyBack],
    ],
    slates,
    roof.eaves
  )
  for (const u of [a - 0.05, b + 0.05]) onSlope(k, u, -roof.out, 0.9, 0.05, 0.12, leadGrey, 0)
  k.box((a + b) / 2, y - 0.035, roof.out - 0.03, b - a + 0.1, 0.07, 0.05, '#4b4f54')
  k.rod(a - 0.08, y - 0.03, roof.out + 0.06, b + 0.08, y - 0.03, roof.out + 0.06, 0.06, leadGrey, 8)
  // Ends of the rafters.
  const n = Math.max(2, Math.round((b - a) / 0.5))
  for (let i = 0; i <= n; i++)
    k.box(a + 0.08 + (i * (b - a - 0.16)) / n, 6.33, 0.18, 0.06, 0.1, 0.36, '#4b4f54', Math.atan(roof.rise))
  k.rod(drain, y - 0.06, roof.out + 0.05, drain, 5.72, 0.09, 0.042, leadGrey, 8)
  pipe(k, drain, -0.3, 5.75, 0.09, leadGrey, 0.045)
}

function gable(k: Kit, s: Site, r: Row, end: 'left' | 'right') {
  const u = r[end],
    left = end === 'left'
  const corner = r.open.some((l) => parapet(r, l)[left ? 0 : 1] === u)
  const line: Vec2[] = [
    ...(corner
      ? ([
          [0, floors.parapet],
          [(floors.parapet - roof.eaves) / roof.rise, floors.parapet],
        ] as Vec2[])
      : ([[0, roof.eaves]] as Vec2[])),
    [roof.ridge, crest],
    [r.depth, crest - roof.rise * (r.depth - roof.ridge)],
  ]
  const tops = left ? line.map(([d, y]): Vec2 => [r.depth - d, y]).reverse() : line
  // The survey has no photograph of the end beside the path. Its small windows are estimates.
  const ops =
    end === 'left' && r.hand > 0 ? [opening(3.2, 0.62, 4.5, 5.2, 0.09), opening(6.1, 0.62, 4.5, 5.2, 0.09)] : []
  const [p, q]: Vec2[] = left
    ? [
        [u, -r.depth],
        [u, 0],
      ]
    : [
        [u, 0],
        [u, -r.depth],
      ]
  wall(k, s, p, q, { tops, bands: [[floors.parapet, brick], ...buff], ops }, () =>
    ops.forEach((o) => {
      lights(k, o, { frame: white, parts: 1 })
      k.box(o.x, o.top + 0.13, 0.004, o.w + 0.36, 0.26, 0.03, stone)
      sill(k, o, stone, 0.05, 0.1, 0.08)
    })
  )
  const side = left ? -0.03 : 0.03
  onSlope(k, u + side, corner ? 0.85 : -roof.out, roof.ridge, 0.1, 0.16, leadGrey, 0)
  const back = r.depth + 0.3,
    y = crest - roof.rise * (back - roof.ridge)
  k.box(
    u + side,
    (crest + y) / 2,
    -(roof.ridge + back) / 2,
    0.1,
    0.16,
    Math.hypot(back - roof.ridge, crest - y),
    leadGrey,
    -Math.atan(roof.rise)
  )
}

function rear(k: Kit, s: Site, r: Row) {
  const top = crest - roof.rise * (r.depth - roof.ridge)
  const homes = r.open.map((l) => r.right - (l + (r.hand > 0 ? recess + 0.6 : recess - 0.6) / 2))
  const ops = homes.flatMap((x) => [
    opening(x - 1.2, 1.5, 0.25, 2.55, 0.1),
    opening(x + 1.25, 1.1, 1.45, 2.55, 0.1),
    opening(x - 1.2, 1.1, 4.1, 5.2, 0.1),
    opening(x + 1.25, 1.1, 4.1, 5.2, 0.1),
  ])
  wall(k, s, [r.right, -r.depth], [r.left, -r.depth], { tops: top, bands: buff, ops }, (w) => {
    for (const o of ops) {
      lights(k, o, { frame: white, parts: 2 })
      k.box(o.x, o.top + 0.13, 0.004, o.w + 0.4, 0.26, 0.03, stone)
      if (o.low > 1) sill(k, o, stone, 0.05, 0.1, 0.08)
      else k.box(o.x, 0.02, 0.22, o.w + 0.3, 0.42, 0.44, '#a9a69c')
    }
    k.rod(0, top - 0.24, 0.36, w, top - 0.24, 0.36, 0.06, leadGrey, 8)
    k.box(w / 2, top - 0.17, 0.16, w, 0.05, 0.34, '#4b4f54')
    for (const x of [0.4, w / 2, w - 0.4]) pipe(k, x, -0.3, top - 0.2, 0.09, leadGrey)
  })
  const eave = r.depth + 0.32
  slope(
    k,
    s,
    [
      [r.right, crest - roof.rise * (eave - roof.ridge), -eave],
      [r.left, crest - roof.rise * (eave - roof.ridge), -eave],
      [r.left, crest, -roof.ridge],
      [r.right, crest, -roof.ridge],
    ],
    slates,
    top
  )
  for (const x of homes)
    for (const t of [-1, 1]) {
      const d = roof.ridge + 1.9
      const [u, y] = [r.right - x + t * 0.95, crest - roof.rise * (d - roof.ridge)]
      k.box(u, y + 0.03, -d, 0.72, 0.07, 1, leadGrey, -Math.atan(roof.rise))
      k.box(u, y + 0.055, -d, 0.58, 0.05, 0.86, 'glass:#5b6870', -Math.atan(roof.rise))
    }
}

/** Flags in front of the railings, up to the mapped pavement. */
export const flags = 1.1
/** Light wells, railings and the strip of flags up to the pavement. */
function streetEdge(k: Kit, r: Row) {
  terrain(k, () => {
    const quad = (a: number, b: number, v: number, V: number, y: number, tint: string) =>
      k.convexGround(
        [
          [a, v],
          [a, V],
          [b, V],
          [b, v],
        ],
        y,
        tint
      )
    quad(r.left, r.right, -0.02, r.rail - 0.1, 0.03, 'pavement:' + well)
    quad(r.left, r.right, r.rail - 0.12, r.rail + flags, 0.05, 'pavement:#cbc5b9')
    let last = r.left
    for (const l of [...r.open, Infinity]) {
      const m = stairAt(r, l),
        end = Math.min(r.right, m - stair.wide / 2 - 0.02)
      if (end - last > 0.15) railing(k, last, end, r.rail)
      if (l === Infinity) break
      last = m + stair.wide / 2 + 0.02
      quad(m - stair.wide / 2, m + stair.wide / 2, stair.run, r.rail + 0.02, 0.06, 'pavement:#bdb8ad')
    }
    // The end of the row beside the path or the garage drive.
    const u = r.hand > 0 ? r.left + 0.06 : r.right - 0.06
    k.at(u, 0, 0, -Math.PI / 2, () => railing(k, 0.02, r.rail - 0.05, 0))
  })
}

/** Brick wall with a stone coping on the ground, through places on the map. */
export function yard(k: Kit, line: Vec2[], high: number) {
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]],
      w = Math.hypot(q[0] - p[0], q[1] - p[1]),
      n = Math.ceil(w / 4)
    for (let j = 0; j < n; j++) {
      const at = (t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      const [a, b] = [at(j / n), at((j + 1) / n)]
      rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () => {
        for (const [l, m] of [
          [a, b],
          [b, a],
        ])
          onEdge(k, l, m, (d) => {
            panel(k, -0.1, d + 0.1, -0.25, high - 0.07, 0.1, brick, l === a ? (j * w) / n : 0)
            k.at(d, 0, 0, Math.PI / 2, () => panel(k, -0.1, 0.1, -0.25, high - 0.07, 0.1, brick))
          })
        onEdge(k, a, b, (d) => k.box(d / 2, high - 0.035, 0, d + 0.24, 0.07, 0.28, stone))
      })
    }
  }
}

export const newParkRow =
  (r: Row) =>
  (k: Kit, site: Feature): boolean => {
    const street = k.scope === 'district'
    const s = siteOf(k, site, r.at)
    k.at(r.start[0], street ? r.level - foundationLevel(site) : 0, r.start[1], r.yaw, () => {
      let last = r.left
      for (const l of [...r.open, r.right]) {
        if (l - last > 0.01) {
          wall(k, s, [last, 0], [l, 0], { tops: floors.soffit, bands: buff, phase: last })
          const plaque = r.hand > 0 ? last + 0.24 : l - 0.24
          if ((r.hand > 0 && last > r.left) || (r.hand < 0 && l < r.right)) {
            k.box(plaque, 2.12, 0.012, 0.19, 0.27, 0.03, 'portland:#f3ecdc')
            k.box(plaque + r.hand * 0.13, 5.5, 0.07, 0.26, 0.28, 0.12, '#e4e3de')
          }
        }
        last = l + recess
      }
      for (const l of r.open) {
        bay(k, s, r, l)
        terrace(k, r, l)
      }
      const ends = r.open.map((l) => parapet(r, l))
      let start = r.left
      for (const [a, b] of [...ends, [r.right, r.right] as Vec2]) {
        if (a - start > 0.1) {
          const wide = a - start > 2
          pierRoof(k, s, start, a, wide ? start + (r.hand > 0 ? 0.8 : a - start - 1) : (start + a) / 2)
        }
        start = b
      }
      const y = slopeAt(canopyBack)
      slope(
        k,
        s,
        [
          [r.left, y, -canopyBack],
          [r.right, y, -canopyBack],
          [r.right, crest, -roof.ridge],
          [r.left, crest, -roof.ridge],
        ],
        slates,
        roof.eaves
      )
      k.rod(
        r.left - 0.05,
        crest + 0.02,
        -roof.ridge,
        r.right + 0.05,
        crest + 0.02,
        -roof.ridge,
        0.09,
        '#5a5e64',
        6
      )
      gable(k, s, r, 'left')
      gable(k, s, r, 'right')
      rear(k, s, r)
    })
    if (!street) return true
    k.at(r.start[0], 0, r.start[1], r.yaw, () => streetEdge(k, r))
    if (r === rows.north) yard(k, yardWall, yardHigh)
    return true
  }
