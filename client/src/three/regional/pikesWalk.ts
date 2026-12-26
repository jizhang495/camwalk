import type { Feature, Vec2 } from '../../geo'
import { opening, panel, sheet, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { sash } from './dollsCloseParts'
import { chimney, flagged, ridgeTiles, roof } from './earlStreetParts'
import { roundDoor, streetPlate } from './emmanuelRoadParts'
import { door, hung, shopfront, type Hole } from './kingStreetSouth'
import { sheetSign } from './kingStreetEast'
import { castBollard } from './matthewsGroundParts'
import { brick, door as yardDoor, downpipe, gable, onFront, wall } from './parkerParts'
import { bollards, gateHigh, outline96, parkGate, splay, splayed } from './pikesWalkPlan'
import { pave } from './placeParts'
import { pierced } from './quaysideParts'
import { planOf } from './shortStreet'
import { slope } from './wesleyCourt'

// 96 and 98 King Street with 2 and 1 Pike's Walk behind them, all of the 19th century.
// https://capturingcambridge.org/centre/king-street/96-king-street/ (both fronts, 22 March 2020)
// https://www.geograph.org.uk/photo/4913516 (both, 2015), /4881816 (2015) and /5913631 (2018)
// https://www.geograph.org.uk/photo/5716576 (the walk and its gate, 2017), /4161836 and /709765 (2008)
// Openings are measured in those views, roofs in the 2022 survey. No photograph shows the
// backs or the wall of 1 Pike's Walk towards Christ's Pieces, so those are estimates.
const soot = 'stock:#d8dbd5',
  brown = 'stock:#cdd0ca',
  patch = 'stock:#f2e6c2',
  white = '#efeee9',
  ochre = 'stone:#f6e4bf',
  incised = '#b89a66',
  slates = 'slate:#84858a',
  lead = 'metal:#7d858b',
  black = '#24231f',
  iron = 'metal:#262623',
  mauve = 'enamel:#aaa09a',
  dim = 'glass:#3c464c',
  room = 'shopWindow:#7a7468'
const both = [-1, 1]
/** Floors and roofs of the corner run level, so heights count from the pavement of King Street. */
const datum = 3.1
const lift = (site: Feature) => foundationLevel(site) - datum

/** Bricks on edge along a cambered head, standing in the plane of the wall. */
function camber(k: Kit, { x, sill, w, h, arch = 0.09 }: Hole, high: number, tint: string) {
  const R = (w * w) / 8 / arch + arch / 2,
    centre = sill + h - R,
    end = Math.asin(w / 2 / R),
    n = 8
  const at = (r: number, t: number): Point => [x + r * Math.sin(t), centre + r * Math.cos(t), 0.007]
  for (let i = 0; i < n; i++) {
    const [t, u] = [i, i + 1].map((j) => end - (2 * end * j) / n),
      [p, q] = [t, u].map((a) => a * R)
    k.tri(at(R, t), at(R + high, t), at(R + high, u), tint, [
      [0, p],
      [high, p],
      [high, q],
    ])
    k.tri(at(R, t), at(R + high, u), at(R, u), tint, [
      [0, p],
      [high, q],
      [0, q],
    ])
  }
}

/** Sashes in a white box frame that nearly fills the opening. */
function framed(k: Kit, o: Hole, cols: number, rows: number) {
  const { x, sill, w, h, arch = 0 } = o,
    edge = 0.075
  for (const s of both) k.box(x + s * (w / 2 - edge / 2), sill + (h - arch) / 2, -0.045, edge, h - arch, 0.07, white)
  if (!arch) k.box(x, sill + h - edge / 2, -0.045, w, edge, 0.07, white)
  const inner = { ...o, w: w - 2 * edge + 0.01, h: arch ? h : h - edge }
  hung(k, inner, cols, rows, { paint: white, sill: false })
  k.box(x, sill - 0.05, 0.02, w + 0.24, 0.1, 0.2, white)
}
/** One tall pane in a painted leaf with a flap below it. `low` is the foot of the glass. */
function glassDoor(k: Kit, x: number, foot: number, w: number, h: number, z: number, tint: string, bead: string, low = 0.4) {
  const pane = w - 0.26,
    top = h - 0.16,
    y = foot + (low + top) / 2
  k.box(x, foot + h / 2, z - 0.02, w, h, 0.05, tint)
  k.box(x, y, z + 0.008, pane, top - low, 0.012, dim)
  for (const s of both) {
    k.box(x + s * (pane / 2 + 0.012), y, z + 0.014, 0.028, top - low + 0.05, 0.02, bead)
    k.box(x, y + s * ((top - low) / 2 + 0.012), z + 0.014, pane, 0.028, 0.02, bead)
  }
  k.box(x, foot + low - 0.14, z + 0.01, 0.28, 0.07, 0.02, '#38332f')
  k.ball(x + w / 2 - 0.06, foot + 1.02, z + 0.04, 0.026, 0.026, 0.026, 'metal:#b79f62')
}
const square = (w: number, base: number, top: number): Vec2[] => [
  [0, base],
  [w, base],
  [w, top],
  [0, top],
]

/** Broad gault front of 98 King Street, with bricked-up windows in its middle bay. */
export function kingStreet98(k: Kit, site: Feature) {
  const p = site.points,
    down = lift(site),
    h = (y: number) => y - down
  const plan = planOf([p[3], p[0], p[1], p[2]]),
    { w, L, R, dl, dr } = plan
  flagged(k, p[2], p[3], ['w53142666'], [0.3, 0])
  onFront(k, site, 2, (_, base, grade) => {
    const eaves = h(8.2),
      ridge = h(9.35),
      rear = h(7.75)
    const hole = (x: number, wide: number, sill: number, head: number, arch = 0): Hole => ({
      x,
      w: wide,
      sill: h(sill),
      h: head - sill,
      arch,
    })
    const upper = [hole(2.13, 1.26, 6.6, 7.98), hole(6.94, 1.24, 6.6, 7.98)],
      middle = [hole(2.13, 1.3, 4, 5.64, 0.1), hole(6.94, 1.28, 4, 5.64, 0.1)],
      blind = [hole(4.55, 1.22, 6.7, 7.94), hole(4.55, 1.22, 4.04, 5.64, 0.1)],
      little = hole(8.5, 0.6, 4.92, 5.72),
      lower = [hole(4.6, 1.26, 1.13, 2.77, 0.1), hole(6.9, 0.82, 0.76, 2.19, 0.06)]
    const doors = [
      { x: 2.15, w: 0.8, tint: 'enamel:#c23c30', glazed: false },
      { x: 8.57, w: 0.74, tint: 'enamel:#dfe1df', glazed: true },
    ]
    const foot = (x: number) => grade(x, 0.25) + 0.03
    const entries = doors.map((d): Hole => ({ x: d.x, w: d.w, sill: foot(d.x), h: 2.1 }))
    pierced(k, square(w, base, eaves), [...upper, ...middle, ...blind, little, ...lower, ...entries], brown, 0.1)
    // The blocked windows lie half a brick back, in the same sooty brick.
    for (const o of blind) {
      panel(k, o.x, o.sill + o.h / 2, -0.06, o.w + 0.02, o.h + 0.02, 'stock:#bfc1bb', 0.84, 0.66)
    }
    for (const o of [...middle, blind[1], ...lower]) camber(k, o, 0.22, brown)
    for (const o of upper) {
      framed(k, o, 4, 2)
      // A slim board stands over the top windows in place of an arch.
      k.box(o.x, o.sill + o.h + 0.035, 0.035, o.w + 0.36, 0.07, 0.1, white)
    }
    for (const o of middle) framed(k, o, 4, 2)
    framed(k, little, 2, 1)
    framed(k, lower[0], 4, 2)
    // Yellower brick was laid round the small window when its opening changed.
    const small = lower[1]
    panel(k, small.x, (base + small.sill) / 2, 0.006, 1.16, small.sill - base - 0.1, patch)
    for (const s of both) panel(k, small.x + s * (small.w / 2 + 0.1), small.sill + 0.62, 0.006, 0.18, 1.3, patch)
    framed(k, small, 3, 2)
    doors.forEach((d, i) => {
      const y = foot(d.x),
        side = d.x - w / 2,
        head = y + 2.1
      if (d.glazed) glassDoor(k, d.x, y, d.w, head - y, -0.08, d.tint, '#e4e6e2')
      else door(k, d.x, y - 0.06, d.w, head, d.tint, { frame: white, z: -0.06 })
      for (const s of both) {
        // White lining of the opening.
        k.box(d.x + s * (d.w / 2 - 0.004), (y + head) / 2, -0.04, 0.03, head - y, 0.1, white)
        k.box(d.x + s * (d.w / 2 + 0.12), (y + head) / 2, 0.03, 0.24, head - y + 0.1, 0.09, white)
        k.box(d.x + s * (d.w / 2 + 0.12), y + 0.14, 0.045, 0.27, 0.34, 0.12, white)
        k.box(d.x + s * (d.w / 2 + 0.12), (y + head) / 2 + 0.16, 0.08, 0.12, head - y - 0.6, 0.016, '#dfddd5')
      }
      k.box(d.x, head + 0.14, 0.03, d.w + 0.5, 0.26, 0.1, white)
      k.box(d.x, head + 0.31, 0.12, d.w + 0.74, 0.07, 0.32, white)
      k.box(d.x, head + 0.37, 0.13, d.w + 0.8, 0.05, 0.36, lead)
      k.box(d.x + (side > 0 ? -0.55 : 0.55) * 1.02, y + 1.42, 0.09, 0.08, 0.14, 0.02, '#e9e7df')
    })
    // Roof, gutter and the dark board up the east verge.
    roof(
      k,
      { l: 0, r: w, L, R, dl, dr },
      [
        [0, eaves, slates],
        [3.1, ridge, slates],
        [Math.max(dl, dr), rear, slates],
      ],
      brown,
      { near: 0.18, rear: 0.16, ends: [base, 4.4] }
    )
    ridgeTiles(k, -0.05, w, 3.1, ridge)
    k.box(w / 2, eaves - 0.08, 0.05, w, 0.16, 0.1, black)
    k.box(w / 2, eaves + 0.0, 0.17, w + 0.16, 0.1, 0.12, iron)
    const line: Vec2[] = [
      [-0.15, eaves - 0.02],
      [3.1, ridge + 0.02],
      [dl + 0.1, rear + 0.02],
    ]
    line.slice(1).forEach(([d, y], i) => {
      const [a, b] = line[i],
        m = (a + d) / 2
      k.at((L * m) / dl - 0.04, (b + y) / 2 - 0.04, -m, Math.PI / 2, () =>
        k.box(0, 0, 0, Math.hypot(d - a, y - b), 0.15, 0.06, black, 0, 0, Math.atan2(y - b, d - a))
      )
    })
    chimney(k, 4.4, 3, [1.3, 0.75], ridge - 0.5, ridge + 1.5, ['#cfc4a8', '#c9bd9f', '#d3c8ad', '#c4b797'], brown, 0.42)
    // Back towards the yard: an estimate, with a door and plain sashes.
    const wide = Math.hypot(R - L, dr - dl)
    const g = grade(R - 1, -dr - 0.4) + 0.05
    const backs: Opening[] = [
      ...[2.2, 5.5, 8.8].flatMap((x) => [opening(x, 0.95, h(3.95), h(5.45), 0.1), opening(x, 0.95, h(6.2), h(7.4), 0.1)]),
      opening(2.2, 0.95, h(1), h(2.45), 0.1),
      opening(8.8, 0.95, h(1), h(2.45), 0.1),
      opening(5.5, 0.88, g, g + 2.05, 0.1),
    ]
    brick(k, [R, -dr], [L, -dl], base, rear, brown, backs, (o) =>
      o.sill < h(0.8) ? yardDoor(k, o, 'enamel:#4c574f', { light: 0.02, bars: 1, frame: white }) : sash(k, o, Math.round(o.x))
    )
    wall(k, [R, -dr], [L, -dl], () => k.box(0, rear - 0.04, 0.17, wide, 0.1, 0.11, iron))
  })
  return true
}

// Eaves, ridge and hips of the long roof over 96 King Street and 2 and 1 Pike's Walk.
const top = { eaves: 9.15, ridge: 10.45, wing: 10.12, x: 563.88, w: 560.82, e: 566.95 }
/** Small blocks of brick below the gutter, along a wall between two points of the map. */
function cornice(k: Kit, a: Vec2, b: Vec2, y: number, dentils = true) {
  wall(k, a, b, (w) => {
    k.box(0, y - 0.05, 0.05, w, 0.1, 0.1, soot)
    if (dentils) {
      const n = Math.round(w / 0.23)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, y - 0.145, 0.03, 0.11, 0.09, 0.07, soot)
      k.box(0, y - 0.22, 0.012, w, 0.06, 0.03, soot)
    }
    k.box(0, y + 0.015, 0.13, w + 0.24, 0.03, 0.26, black)
    k.box(0, y + 0.05, 0.27, w + 0.4, 0.11, 0.12, iron)
  })
}
/** Tall sash with an ochre stone over it. Rows: panes across the upper and lower leaves. */
function stoneHead(k: Kit, o: Hole, cols: number, tint = ochre, mark = true) {
  const y = o.sill + o.h
  framed(k, o, cols, 1)
  k.box(o.x, y + 0.13, 0.006, o.w + 0.34, 0.26, 0.05, tint)
  if (!mark) return
  // Three leaves are cut into the middle of each stone.
  const z = 0.034
  stroke(k, o.x, y + 0.05, o.x, y + 0.19, z, 0.014, incised)
  for (const s of both) stroke(k, o.x, y + 0.07, o.x + s * 0.045, y + 0.14, z, 0.016, incised)
}

/** Letters painted straight on a board. Each is set apart from the next. */
function letters(k: Kit, x: number, y: number, z: number, w: number, high: number, text: string, ink: string, gap = 0.2) {
  sheetSign(
    k,
    [x, y, z],
    w,
    high * 1.5,
    700,
    (ctx, width, height) => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = ink
      ctx.textBaseline = 'alphabetic'
      const size = height / 1.5
      ctx.font = '500 ' + size + 'px "Century Gothic",Futura,"Helvetica Neue",Arial,sans-serif'
      const wide = [...text].map((c) => ctx.measureText(c).width + size * gap)
      const total = wide.reduce((a, b) => a + b, -size * gap),
        fit = Math.min(1, (width * 0.98) / total)
      let from = (width - total * fit) / 2
      ctx.setTransform(fit, 0, 0, 1, 0, 0)
      ;[...text].forEach((c, i) => {
        ctx.fillText(c, from / fit, height * 0.74)
        from += wide[i] * fit
      })
      ctx.setTransform(1, 0, 0, 1, 0, 0)
    },
    { clear: true }
  )
}

/** Bracket with a round head at the top of a pilaster. Y is the underside of the board. */
function bracket(k: Kit, x: number, y: number, z: number, w = 0.34) {
  k.box(x, y + 0.31, z + 0.1, w, 0.66, 0.24, mauve)
  k.rod(x, y + 0.64, z - 0.02, x, y + 0.64, z + 0.22, w / 2, mauve, 14)
  k.box(x, y + 0.3, z + 0.225, w - 0.13, 0.4, 0.02, '#948a84')
  k.box(x, y + 0.3, z + 0.232, w - 0.18, 0.35, 0.02, mauve)
  k.box(x, y + 0.63, z + 0.21, w + 0.07, 0.045, 0.05, mauve)
  // Two rolls below, each a little smaller.
  k.box(x, y - 0.07, z + 0.08, w - 0.06, 0.12, 0.17, mauve)
  k.box(x, y - 0.2, z + 0.055, w - 0.1, 0.16, 0.11, mauve)
  for (const s of both) k.box(x + s * 0.06, y - 0.2, z + 0.115, 0.03, 0.14, 0.02, '#948a84')
}
const unit = (a: Vec2, b: Vec2): Vec2 => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
}
const plus = (p: Vec2, d: Vec2, s: number): Vec2 => [p[0] + d[0] * s, p[1] + d[1] * s]

/** Corner house with the shop that wraps round into Pike's Walk. */
export function kingStreet96(k: Kit, site: Feature) {
  const [se, ne, nw, sw] = outline96,
    down = lift(site),
    h = (y: number) => y - down
  const eaves = h(top.eaves),
    ridge = h(top.ridge),
    head = h(3.04)
  flagged(k, ne, nw, ['w53142666'], [0, 0.35])
  if (k.scope !== 'building') lane(k)
  const hole = (x: number, w: number, sill: number, high: number): Hole => ({ x, w, sill: h(sill), h: high - sill })

  onFront(k, site, 1, (w, base, grade) => {
    const first = [1.45, 3.78].map((x) => hole(x, 1.15, 4.1, 5.8)),
      second = [1.45, 3.78].map((x) => hole(x, 1.15, 6.85, 8.5))
    pierced(k, square(w, head, eaves), [...first, ...second], soot, 0.1)
    for (const o of first) stoneHead(k, o, 1)
    for (const o of second) stoneHead(k, o, 2)
    // Ground floor: two sheets of glass between panelled pilasters.
    brick(k, [0, 0], [0.12, 0], base, head, soot)
    const foot = grade(2, 0.2)
    shopfront(k, {
      l: 0.1,
      foot,
      head,
      paint: mauve,
      backdrop: room,
      parts: [
        { to: 0.45, kind: 'pier' },
        { to: 3.62, kind: 'glass', lights: 2, sill: foot + 0.62 },
        { to: splay.from, kind: 'pier' },
      ],
    })
    k.box(splay.from / 2 + 0.05, foot + 0.06, 0.06, splay.from - 0.1, 0.18, 0.15, black)
    bracket(k, 0.28, head, 0.05)
    bracket(k, 3.84, head, 0.05)
    downpipe(k, 0.02, 0, grade(0.1, 0.2), h(8.1), black)
  })

  onFront(k, site, 2, (w, base, grade) => {
    const windows = [hole(4.5, 1.05, 4.1, 5.8), hole(4.5, 1.05, 6.85, 8.5)]
    pierced(k, square(w, head, eaves), windows, soot, 0.1)
    windows.forEach((o, i) => stoneHead(k, o, i + 1))
    const foot = grade(4, 0.2),
      end = 7.3
    brick(k, [end, 0], [w, 0], base, head, soot)
    shopfront(k, {
      l: splay.back,
      foot,
      head,
      paint: mauve,
      backdrop: room,
      parts: [
        { to: splay.back + 0.4, kind: 'pier' },
        { to: end - 0.38, kind: 'glass', lights: 3, sill: foot + 0.62 },
        { to: end, kind: 'pier' },
      ],
    })
    k.box((splay.back + end) / 2, foot + 0.06, 0.06, end - splay.back, 0.18, 0.15, black)
    bracket(k, splay.back + 0.2, head, 0.05)
    bracket(k, end - 0.19, head, 0.05)
    // Name of the walk above the corner, and the soil and rain pipes.
    streetPlate(k, 0.95, h(4.72), 1, 'Pike’s Walk')
    downpipe(k, 8.55, 0, grade(8.5, 0.2), eaves + 0.5, black)
    downpipe(k, 9.14, 0, grade(9.1, 0.2), eaves - 0.05, black)
  })

  // Door across the corner below the overhanging board.
  const [a, b] = splayed
  wall(k, a, b, (w) => {
    const foot = 0.02 - down + 0.06,
      l = -w / 2,
      x = l + 0.68,
      wide = 0.92,
      leaf = foot + 2.12
    k.box(l + 0.11, (foot + head) / 2, -0.06, 0.24, head - foot, 0.2, mauve)
    k.box(x + wide / 2 + (w / 2 - x - wide / 2) / 2, (foot + head) / 2, -0.06, w / 2 - x - wide / 2, head - foot, 0.2, mauve)
    k.box(x + wide / 2 + 0.05, (foot + head) / 2, 0.045, 0.05, head - foot, 0.03, mauve)
    for (const y of [leaf + 0.04, head - 0.04]) k.box(x, y, -0.1, wide, 0.08, 0.12, mauve)
    k.box(x, (leaf + head) / 2 + 0.02, -0.11, wide, head - leaf - 0.12, 0.02, dim)
    glassDoor(k, x, foot, wide, leaf - foot, -0.12, mauve, '#9b918b', 0.74)
    k.rod(x + 0.4, foot + 0.98, -0.05, x + 0.4, foot + 1.24, -0.05, 0.014, 'metal:#b79f62', 6)
    k.box(x + 0.35, foot + 0.06, 0.05, 0.02, 0.1, 0.02, black)
    k.box(w / 2 - 0.27, foot, 0.05, 0.56, 0.32, 0.05, black)
    // Worn half-round step.
    k.cyl(x + 0.05, foot - 0.05, -0.12, 0.76, 0.78, 0.1, 'stone:#a79f90', 24)
  })
  // Boarded ceiling over the recess.
  for (const [p, q, r] of [
    [a, nw, b],
    [a, b, nw],
  ])
    k.tri([p[0], head + 0.005, p[1]], [q[0], head + 0.005, q[1]], [r[0], head + 0.005, r[1]], '#b5aca6')
  fasciaRun(k, head)

  // Party walls: the east one shows above the roof of No. 98.
  brick(k, se, ne, -0.4, eaves, soot)
  cornice(k, ne, nw, eaves)
  cornice(k, nw, sw, eaves)
  cornice(k, se, ne, eaves, false)
  // Hipped slates over the front, running on over Pike's Walk.
  const { x, w, e } = top,
    apex: Point = [x, ridge, -361.55],
    end: Point = [x, ridge, -354.84],
    west: Point = [w, eaves + 0.03, -364.38],
    east: Point = [e, eaves + 0.03, -364.82]
  slope(k, slates, east, west, apex)
  slope(k, slates, west, [w, eaves + 0.03, -354.84], end, apex)
  slope(k, slates, [e, eaves + 0.03, -354.84], east, apex, end)
  for (const p of [west, east]) k.rod(p[0], p[1] + 0.03, p[2], apex[0], apex[1] + 0.03, apex[2], 0.07, 'slate:#77767a', 6)
  k.box(x, ridge + 0.02, (-361.55 - 354.84) / 2, 0.19, 0.09, 361.55 - 354.84, 'slate:#77767a')
  k.at(566.3, 0, -360.6, Math.PI / 2, () =>
    chimney(k, 0, 0, [1.7, 0.6], eaves - 0.2, h(12.2), [], soot)
  )
  return true
}

/** Board of the shop from the joint with No. 98 round the corner to the pipes on Pike's Walk. */
function fasciaRun(k: Kit, low: number) {
  const [, ne, nw, sw] = outline96,
    f = unit(ne, nw),
    s = unit(nw, sw),
    out = 0.17
  // Outward normals of the two fronts, north and west.
  const north: Vec2 = [-f[1], f[0]],
    west: Vec2 = [-1, 0],
    tip: Vec2 = [nw[0] - out, plus(nw, north, out / Math.abs(north[1]))[1]],
    cut = 0.3
  const start = plus(plus(ne, f, 0.02), north, out),
    before = plus(tip, f, -cut),
    after = plus(tip, s, cut),
    end = plus(plus(nw, s, 7.32), west, out)
  const high = low + 0.56,
    y = (low + high) / 2
  const runs: [Vec2, Vec2, number][] = [
    [start, before, out + 0.02],
    [before, after, 0.3],
    [after, end, out + 0.02],
  ]
  runs.forEach(([a, b, deep], i) =>
    wall(k, a, b, (w) => {
      k.box(0, y, -deep / 2, w, high - low, deep, mauve)
      // Beads along the foot and head, then a cornice with a leaded top.
      k.box(0, low + 0.03, 0.012, w + 0.012, 0.05, 0.03, mauve)
      k.box(0, high - 0.05, 0.02, w + 0.016, 0.05, 0.05, mauve)
      k.box(0, high + 0.03, 0.05 - deep / 2, w + 0.06, 0.07, deep + 0.1, mauve)
      k.box(0, high + 0.095, 0.09 - deep / 2, w + 0.13, 0.065, deep + 0.18, mauve)
      k.box(0, high + 0.14, 0.08 - deep / 2, w + 0.12, 0.03, deep + 0.17, lead)
      const n = Math.round(w / 0.12)
      if (i !== 1) for (let j = 0; j < n; j++) k.box(((j + 0.5) / n - 0.5) * w, high - 0.013, 0.035, 0.05, 0.028, 0.04, mauve)
      const ink = '#e4dcd2'
      // Lettering as in the photographs of 2015 to 2020.
      if (!i) {
        letters(k, -w / 2 + 1.62, y, 0.022, 1.7, 0.2, 'architects.', ink)
        letters(k, w / 2 - 0.5, y + 0.02, 0.022, 0.5, 0.25, '96', ink, 0.04)
      } else if (i === 1) letters(k, 0, y + 0.02, 0.022, 0.26, 0.16, '96', '#6c625d', 0.04)
      else letters(k, 0.2, y, 0.022, 1.7, 0.2, 'architects.', ink)
    })
  )
  // Lead over the board where it stands clear of the brickwork at the corner.
  sheet(
    k,
    [before[0], high + 0.15, before[1]],
    [after[0], high + 0.15, after[1]],
    [nw[0] + 0.1, high + 0.15, nw[1] + 0.1],
    [nw[0] + 0.3, high + 0.15, nw[1] - 0.02],
    lead
  )
}

/** Tarmac from wall to wall. The map leaves grass beside the middle of the lane. */
function lane(k: Kit) {
  pave(
    k,
    [
      [561.12, -364.1],
      [561.12, -344.72],
      [555.1, -345],
      [555.55, -351],
      [556.75, -356.3],
      [555.95, -363.55],
      [556.1, -366.2],
      [560.9, -366.6],
    ],
    -0.043,
    'asphalt:#bcb6aa'
  )
  // Ground under the board at the corner door.
  const [, , nw] = outline96
  pave(k, [plus(splayed[0], [1, 0.4], 0.3), plus(splayed[1], [0.4, 1], 0.3), plus(nw, [-1, -1], 0.08)], -0.036, 'pavement:#cbc5b9')
}

/** Stone arch, painted imposts and white door of the two houses on the walk. */
function walkDoor(k: Kit, x: number, floor: number, w: number, crown: number, wallTint: string) {
  const a = w / 2
  roundDoor(k, x, floor, {
    a,
    spring: crown - a,
    depth: 0.18,
    wall: wallTint,
    ring: ochre,
    wide: 0.2,
    relief: 0.012,
    impost: white,
    tint: 'enamel:#eceae4',
    ribs: 2,
    groove: 'enamel:#c9c7c0',
  })
}

/** Low roof behind No. 2, and the narrow front with a white arched door. */
export function pikesWalk2(k: Kit, site: Feature) {
  const down = lift(site),
    h = (y: number) => y - down,
    [e1, e2, ne, nw, sw] = site.points,
    eaves = h(top.eaves),
    ridge = h(top.ridge),
    { x, w, e } = top
  onFront(k, site, 3, (wide, base, grade) => {
    const door = { x: 0.8, w: 0.9 },
      floor = grade(door.x, 0.2) + 0.12,
      crown = h(3.12)
    const hole = (at: number, sill: number, head: number, size = 0.98): Hole => ({ x: at, w: size, sill: h(sill), h: head - sill })
    const tall = [
      hole(2.98, 1.12, 2.85),
      ...[0.8, 2.98].flatMap((at) => [hole(at, 4.15, 5.8), hole(at, 6.9, 8.45)]),
    ]
    brick(
      k,
      [0, 0],
      [wide, 0],
      base,
      eaves,
      soot,
      [...tall.map((o) => opening(o.x, o.w, o.sill, o.sill + o.h, 0.1)), opening(door.x, door.w, floor, crown, 0.18)],
      undefined,
      white
    )
    for (const o of tall) stoneHead(k, o, 1, 'stone:#f2e7cf', false)
    walkDoor(k, door.x, floor, door.w, crown, soot)
    k.box(door.x + 0.68, floor + 1.45, 0.02, 0.16, 0.24, 0.04, '#2b2a28')
    downpipe(k, wide - 0.06, 0, grade(wide - 0.1, 0.2), eaves - 0.05, black)
  })
  cornice(k, nw, sw, eaves)
  // Back of the main range above the low rooms.
  const s: Vec2 = [566.7, -349.96]
  brick(k, s, ne, 2.6 - down, eaves, soot, [opening(1.4, 0.95, h(6.6), h(7.9), 0.1), opening(3.5, 0.95, h(4.9), h(6.1), 0.1)], (o) =>
    sash(k, o, 1)
  )
  cornice(k, s, ne, eaves, false)
  const span = [-354.84, -349.95]
  slope(k, slates, [w, eaves + 0.03, span[0]], [w, eaves + 0.03, span[1]], [x, ridge, span[1]], [x, ridge, span[0]])
  slope(k, slates, [e, eaves + 0.03, span[1]], [e, eaves + 0.03, span[0]], [x, ridge, span[0]], [x, ridge, span[1]])
  k.box(x, ridge + 0.02, (span[0] + span[1]) / 2, 0.19, 0.09, span[1] - span[0], 'slate:#77767a')
  // Lean-to rooms: the slates fall from the wall of No. 1 towards the yard of No. 98.
  const [low, high] = [h(3), h(4.4)]
  onFront(k, site, 0, (_, base) => {
    gable(k, [0, 0], [Math.hypot(e2[0] - e1[0], e2[1] - e1[1]), 0], base, [[0, high], [4.71, low]], soot)
  })
  onFront(k, site, 1, (wide, base, grade) => {
    const g = grade(1.2, 0.3) + 0.05
    brick(k, [0, 0], [wide, 0], base, low, soot, [opening(1.2, 0.86, g, g + 2.05, 0.1), opening(3.6, 1, h(1.15), h(2.4), 0.1)], (o) =>
      o.sill < h(0.9) ? yardDoor(k, o, 'enamel:#4c574f', { light: 0.02, bars: 1, frame: white }) : sash(k, o, 2)
    )
    k.box(wide / 2, low + 0.02, 0.17, wide, 0.1, 0.11, iron)
  })
  slope(
    k,
    slates,
    [e2[0] + 0.1, low + 0.03, e2[1] - 0.16],
    [566.72, low + 0.03, ne[1] - 0.16],
    [566.72, high + 0.03, -349.96],
    [e1[0] + 0.1, high + 0.03, -349.99]
  )
  return true
}

/** End house towards Christ's Pieces, with bricked-up windows on the walk and a wing behind. */
export function pikesWalk1(k: Kit, site: Feature) {
  const down = lift(site),
    h = (y: number) => y - down,
    [se, ne, nw, sw] = site.points,
    eaves = h(top.eaves),
    ridge = h(top.ridge),
    wing = h(top.wing),
    { x, w, e } = top
  const turn = 571.3,
    south = (at: number): Vec2 => [at, sw[1] + ((se[1] - sw[1]) * (at - sw[0])) / (se[0] - sw[0])],
    mid = -347.38
  onFront(k, site, 2, (wide, base, grade) => {
    const door = { x: 0.98, w: 0.9 },
      floor = grade(door.x, 0.2) + 0.1,
      crown = h(3.2)
    const blind = [
      [1.2, 2.88],
      [4.15, 5.8],
      [6.9, 8.45],
    ].map(([a, b]) => opening(3.35, 0.98, h(a), h(b), 0.07))
    brick(k, [0, 0], [wide, 0], base, eaves, soot, [...blind, opening(door.x, door.w, floor, crown, 0.18)], undefined, soot)
    for (const o of blind) {
      panel(k, o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, 'stock:#c6c9c3', 0.88, 0.72)
      k.box(o.x, o.head + 0.13, 0.006, o.w + 0.34, 0.26, 0.05, 'stone:#f2e7cf')
      k.box(o.x, o.sill - 0.05, 0.02, o.w + 0.24, 0.1, 0.2, white)
    }
    walkDoor(k, door.x, floor, door.w, crown, soot)
  })
  cornice(k, nw, sw, eaves)
  // Towards the park: an estimate, a quiet wall with two columns of sashes.
  onFront(k, site, 3, (wide, base, grade) => {
    const main = turn - sw[0]
    const lights = [4.9, 8.35].flatMap((at) =>
      [
        [1.2, 2.85],
        [4.15, 5.75],
        [6.95, 8.4],
      ].map(([a, b]) => opening(at, 0.98, h(a), h(b), 0.1))
    )
    brick(k, [0, 0], [main, 0], base, eaves, soot, lights, undefined, white)
    for (const o of lights)
      stoneHead(k, { x: o.x, w: o.w, sill: o.sill, h: o.head - o.sill }, 1, 'stone:#f2e7cf', false)
    gable(k, [main, 0], [wide, 0], base, [[0, h(6.2)], [wide - main, h(5.6)]], soot)
    downpipe(k, main - 0.12, 0, grade(main, 0.2), eaves - 0.05, black)
  })
  cornice(k, sw, south(turn), eaves)
  onFront(k, site, 0, (wide, base) => {
    brick(k, [0, 0], [wide, 0], base, h(5.6), soot, [opening(2.6, 0.95, h(3.7), h(5), 0.1), opening(2.6, 0.95, h(1.2), h(2.6), 0.1)], (o) =>
      sash(k, o, 3)
    )
    k.box(wide / 2, h(5.62), 0.16, wide, 0.1, 0.12, iron)
  })
  gable(k, ne, [turn, -349.98], h(4.2), [[0, h(5.6)], [ne[0] - turn, h(6.2)]], soot)
  brick(k, [turn, -349.98], [566.7, -349.96], h(2.6), eaves, soot, [opening(2.4, 0.95, h(6.8), h(8.1), 0.1)], (o) => sash(k, o, 2))
  cornice(k, [turn, -349.98], [566.7, -349.96], eaves, false)
  const [p, q] = [south(turn), [turn, -349.98] as Vec2]
  gable(k, p, q, h(5.4), [[0, eaves], [p[1] - mid, wing], [p[1] - q[1], eaves]], soot)

  // Roofs: the hip at the south end runs on into the slates of the wing.
  const y = eaves + 0.03,
    end = turn + 0.12,
    [s, n] = [sw[1] + 0.28, -350.25]
  const crownS: Point = [x, ridge, mid],
    crownN: Point = [x, ridge, -349.95],
    outer: Point = [end, wing, mid],
    valley: Point = [e, y, n]
  slope(k, slates, [w, y, -349.95], [w, y, s], crownS, crownN)
  slope(k, slates, [w, y, s], [end, y, s - 0.08], outer, crownS)
  slope(k, slates, [end, y, n], valley, crownS, outer)
  k.tri(valley, crownN, crownS, slates)
  k.tri(valley, crownS, crownN, slates)
  k.box(x, ridge + 0.02, (mid - 349.95) / 2, 0.19, 0.09, mid + 349.95, 'slate:#77767a')
  k.rod(x, ridge + 0.02, mid, end, wing + 0.02, mid, 0.08, 'slate:#77767a', 6)
  k.rod(w, y + 0.03, s, x, ridge + 0.03, mid, 0.07, 'slate:#77767a', 6)
  slope(
    k,
    slates,
    [se[0] + 0.14, h(5.62), se[1] + 0.08],
    [ne[0] + 0.14, h(5.62), ne[1] - 0.02],
    [turn, h(6.23), -349.98],
    [turn, h(6.23), p[1] + 0.08]
  )
  chimney(k, 564.75, 349.95, [1.3, 0.62], h(9.6), h(11.55), ['#b0765a', '#a8623f', '#b0765a', '#a8623f'], soot, 0.42)
  barrier(k)
  return true
}

/** Bollards and low iron gate at the end of the walk, black with a green plate. */
function barrier(k: Kit) {
  if (k.scope === 'building') return
  for (const at of bollards) castBollard(k, at)
  const paint = 'metal:#22231f',
    high = gateHigh - 0.05
  terrain(k, () =>
    wall(k, ...parkGate, (w) => {
      const rod = (x: number, y: number, u: number, v: number, r = 0.012) => k.rod(x, y, 0, u, v, 0, r, paint, 6)
      for (const s of both) {
        const x = s * (w / 2)
        k.cyl(x, 0.5, 0, 0.05, 0.055, 1.02, paint, 10)
        k.ball(x, 1.05, 0, 0.055, 0.06, 0.055, paint)
        k.box(x - s * 0.09, high - 0.06, 0, 0.12, 0.03, 0.03, paint)
        // One leaf: rails, three uprights and crossed braces.
        const [o, i] = [s * (w / 2 - 0.14), s * 0.035],
          c = (o + i) / 2
        for (const u of [o, i]) k.box(u, high / 2 + 0.03, 0, 0.034, high + 0.02, 0.034, paint)
        k.box(c, high / 2 + 0.02, 0, 0.022, high + 0.06, 0.022, paint)
        for (const y of [high, high * 0.56, 0.2]) k.box(c, y, 0, Math.abs(o - i), 0.028, 0.028, paint)
        rod(o, high, c, 0.2)
        rod(o, 0.2, c, high)
        rod(i, high * 0.56, c, high)
        rod(i, high * 0.56, c, 0.2)
        k.ball(i, high + 0.07, 0, 0.022, 0.03, 0.022, paint)
      }
      const x = -0.39
      k.box(x, high - 0.13, 0.025, 0.44, 0.24, 0.012, '#e9ebe4')
      sheetSign(k, [x, high - 0.13, 0.033], 0.42, 0.22, 900, (ctx, width, height) => {
        ctx.fillStyle = '#1d5b45'
        ctx.fillRect(0, 0, width, height)
        ctx.fillStyle = '#f1f2ec'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.font = '700 ' + height * 0.3 + 'px Arial,sans-serif'
        ctx.fillText('PLEASE KEEP', width / 2, height * 0.3, width * 0.9)
        ctx.fillText('GATE CLOSED', width / 2, height * 0.7, width * 0.9)
      })
    })
  )
}
