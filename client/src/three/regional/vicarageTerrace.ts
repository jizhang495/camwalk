import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { door, eavesBoard, lights, onFront, opening, pipe, ridge, slope, verge, wall } from './gwydirParts'
import type { Bands, Opening, Site } from './gwydirParts'
import { coat, dim, face, shaded, sheet, type Coat, type Point } from './homeFinish'
import { lid } from './sturtonParts'
import { across, low, tall, walls, type Plot, type Terrace } from './vicarageTerracePlan'

// 1 to 19 Vicarage Terrace, a council row in mottled brown-red brick. The front of 9 to 19 is
// drawn from https://www.geograph.org.uk/photo/7075561 (John Sutton, 20 January 2022): paired
// doors in recesses, blank brick beside them, and above a course of dark brick one white window
// under the eaves of each home, whose sill slants down to a tall pane at the outer end. In the
// distance it also shows the small window, the porch with a red top, the blue-cheeked box
// window and the higher gable of 5 and 7. Roofs, walls and the low rooms at the back follow the
// 2019 height survey. Estimates: the colours of the doors, 1 and 3 in the manner of 5, and
// everything behind.

const brick = coat('brick:#9a725a'),
  gable = coat('brick:#a57557'),
  dark = '#3f332d',
  black = '#1f2021',
  white = '#e9e8e4',
  concrete = '#9a9484',
  jamb = '#84715a',
  net = 'glass:#8d9494',
  tile = coat('concrete:#4c423c'),
  felt: Coat = { ...coat('felt:#74736d'), gain: 1 }
const front: Bands = [[99, brick]],
  side: Bands = [[99, gable]]
/** Pale and burnt bricks among the others. */
const odd = ['#c9b79c', '#7c5440', '#b9a083', '#a8784f', '#d2c6b0', '#5a3d32', '#b08a62', '#8f5a40']

/** Pavement before 9 to 19, which all heights are measured from. */
const datum = 7.06
type Frame = Site & {
  at: (x: number, back: number) => Vec2
  /** Metres from the end of the front where the two porches meet. */
  from: (t: number) => number
  deep: Vec2
}
function terrace(k: Kit, site: Feature, home: Terrace, paint: (s: Frame) => void) {
  // The front is the edge that starts at its left end.
  const [x, z] = home.plot[0]
  const edge = Math.max(
    0,
    site.points.findIndex((p) => Math.hypot(p[0] - x, p[1] - z) < 0.2)
  )
  onFront(k, site, edge, (s) => {
    const up = k.scope === 'district' ? datum - foundationLevel(site) : 0
    const n = s.ring.length
    const plot = [0, 1, 2, 3].map((i) => s.ring[(edge + i) % n]) as Plot
    const long = ([p, q]: [Vec2, Vec2]) => Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at(0, up, 0, 0, () =>
      paint({
        ...s,
        foot: (p, q) => s.foot(p, q) - up,
        grade: (u, v) => (k.scope === 'district' ? s.grade(u, v) - up : 0),
        at: across(plot),
        from: (t) => (home.pair === 'left' ? t : s.width - t),
        deep: [long([plot[0], plot[3]]), long([plot[1], plot[2]])],
      })
    )
  })
}

type Rect = [left: number, right: number, low: number, high: number]
/** Bricks of other colours, laid in the courses of the scan. */
function mottle(
  k: Kit,
  seed: number,
  [l, r, y0, y1]: Rect,
  holes: (x: number, y: number) => boolean,
  many = 4.2
) {
  const n = Math.round((r - l) * (y1 - y0) * many)
  for (let i = 0; i < n; i++) {
    const a = (Math.sin(seed * 12.9 + i * 78.233) * 43758.5453) % 1,
      b = (Math.sin(seed * 39.3 + i * 11.135) * 24634.6345) % 1
    const w = i % 3 ? 0.112 : 0.228
    const x = l + 0.15 + Math.abs(a) * (r - l - 0.3),
      y = Math.round((y0 + 0.08 + Math.abs(b) * (y1 - y0 - 0.16)) / 0.075) * 0.075 + 0.007
    if (holes(x, y)) continue
    sheet(k, x - w / 2, x + w / 2, y, y + 0.06, 0.004, 'matte:' + odd[(i * 7 + seed) % odd.length])
  }
}

const floor = 2.6,
  /** Upper floor, forward of the lower wall. */
  proud = 0.045
/** Window of 9 to 19. Distances from the porch end, then the heights of its three sills. */
const long = { from: 0.83, bend: 2.98, foot: 4.4, high: 4.56, sill: 4.0, deep: 2.74 }

/** Strip of small panes that turns down at the outer end. */
function slantWindow(k: Kit, s: Frame, home: Terrace) {
  const w = s.width,
    end = w - 0.85,
    x = s.from,
    { from, high, sill, deep } = long,
    bend = end - 2.07,
    foot = end - 0.65
  const upper = (t: number) =>
    t <= bend ? sill : t >= foot ? deep : sill - ((t - bend) * (sill - deep)) / (foot - bend)
  const mid = (a: number, b: number) => [x((a + b) / 2), Math.abs(b - a)] as const
  const [sx, sw] = mid(from, bend),
    [dx, dw] = mid(bend, end)
  // Hardly any reveal, since the frame stands flush with the brick.
  const holes = [opening(sx, sw, sill, high, 0.002), opening(dx, dw, deep, high, 0.002)]
  wall(k, s, [0, proud], [w, proud], { tops: 4.95, base: floor + 0.05, bands: front, ops: holes }, () => {
    // Brick under the slanting sill.
    const corner: Vec2[] = [
      [x(bend), sill],
      [x(bend), deep],
      [x(foot), deep],
    ]
    const ring = home.pair === 'left' ? corner : [corner[0], corner[2], corner[1]]
    face(
      k,
      ring.map(([u, v]): Point => [u, v, 0]),
      brick,
      ring
    )
    mottle(k, home.no, [0.1, w - 0.1, floor + 0.1, 4.8], (u, v) => {
      const t = home.pair === 'left' ? u : w - u
      return (t > from - 0.2 && t < end + 0.2 && v > upper(t) - 0.25) || Math.abs(t - 1.95) < 0.25
    })
    const stops = [
      ...[0, 1, 2].map((i) => from + ((bend - from) * i) / 3),
      bend,
      bend + (foot - bend) / 2,
      foot,
      end,
    ]
    const glass = ['#36424c', '#46525a', '#2d3841', '#59646a', '#737d80']
    for (let i = 1; i < stops.length; i++) {
      const [a, b] = [stops[i - 1], stops[i]],
        tint = i === 6 ? net : 'glass:' + glass[(i * 3 + home.no) % 5]
      const [l, r] = home.pair === 'left' ? [a, b] : [b, a]
      const p: Point = [x(l), upper(l), -0.04],
        q: Point = [x(r), upper(r), -0.04]
      k.tri(p, q, [x(r), high, -0.04], tint)
      k.tri(p, [x(r), high, -0.04], [x(l), high, -0.04], tint)
    }
    // Frames, a heavier post where the sill turns, then the sills themselves.
    const post = (t: number, wide: number, low = upper(t)) =>
      k.box(x(t), (low + high) / 2, 0, wide, high - low, 0.1, white)
    post(from + 0.035, 0.07)
    post(stops[1], 0.06)
    post(stops[2], 0.06)
    post(bend, 0.09)
    post(stops[4], 0.05)
    post(foot, 0.08)
    post(end - 0.035, 0.07)
    const [tx, tw] = mid(from, end)
    k.box(tx, high - 0.035, 0.002, tw, 0.07, 0.104, white)
    k.box(sx - Math.sign(dx - sx) * 0.04, sill - 0.035, 0.035, sw + 0.1, 0.07, 0.17, white)
    const [fx, fw] = mid(foot - 0.06, end + 0.06)
    k.box(fx, deep - 0.05, 0.035, fw, 0.1, 0.17, white)
    const run = Math.hypot(foot - bend, sill - deep),
      turn = Math.atan2(deep - sill, x(foot) - x(bend))
    const [cx, cy] = [x((bend + foot) / 2), (sill + deep) / 2 - 0.03]
    k.box(cx, cy, 0.03, run + 0.08, 0.15, 0.16, white, 0, 0, turn)
    k.box(cx, cy, 0.111, run - 0.1, 0.035, 0.006, '#8d8b86', 0, 0, turn)
    // One of the small lights of 17 stood open.
    if (home.no === 17) {
      const [ox, ow] = mid(from + 0.05, stops[1] - 0.02)
      k.at(ox, high - 0.05, 0.05, 0, () => {
        k.box(0, -0.2, 0.14, ow, 0.05, 0.03, white, -0.6)
        for (const e of [-1, 1]) k.box(e * (ow / 2 - 0.02), -0.2, 0.13, 0.04, 0.44, 0.03, white, -0.6)
        k.box(0, -0.2, 0.128, ow - 0.06, 0.4, 0.008, 'glass:#6f7f88', -0.6)
      })
    }
    // Outlet of a fan below the small panes.
    const cowl = home.no % 4 === 3 ? '#ddd9cf' : '#b9b2a4'
    k.box(x(1.95), 3.52, 0.06, 0.2, 0.24, 0.12, cowl)
    k.box(x(1.95), 3.5, 0.124, 0.14, 0.17, 0.008, '#2b2a29')
  })
}

type Look = { paint: string; panel?: string; glazed?: boolean }
const doors: Record<number, Look> = {
  19: { paint: white, panel: '#4b4f55', glazed: true },
  17: { paint: white, panel: white },
  15: { paint: '#4a3a30', panel: '#574a3f' },
  13: { paint: '#5d6d78', panel: '#4d5357', glazed: true },
  11: { paint: '#35423b', panel: '#4b4a44' },
  9: { paint: '#6d3a33', panel: '#5a4a40', glazed: true },
  7: { paint: '#433a36', panel: '#4d4641' },
  5: { paint: white, panel: '#4d5357', glazed: true },
  3: { paint: '#2f4a63', panel: '#4b4f55', glazed: true },
  1: { paint: '#4b3a32', panel: '#574a3f' },
}
/** Door and side light at the back of a recess, with its frame, head and step. */
function porch(k: Kit, s: Frame, home: Terrace, o: Opening) {
  const inner = o.w - 0.02,
    wide = Math.min(0.92, inner),
    toward = s.from(1) - s.from(0)
  const look = doors[home.no],
    top = Math.min(o.top - 0.16, o.low + 2.06)
  const d: Opening = { ...o, x: o.x + (toward * (inner - wide)) / 2, w: wide, low: o.low + 0.012, top }
  door(k, d, { paint: look.paint, frame: white, kind: look.glazed ? 'glazed' : 'plain', step: false })
  k.box(o.x, (top + o.top) / 2, -o.deep + 0.03, o.w, o.top - top, 0.06, dim(jamb, 0.62))
  if (inner - wide > 0.2) {
    const l: Opening = { ...o, x: o.x - (toward * wide) / 2, w: inner - wide, low: o.low + 0.86, top }
    lights(k, l, { frame: white, parts: 1 })
    k.box(l.x, o.low + 0.44, -o.deep + 0.035, l.w, 0.86, 0.07, look.panel ?? white)
  }
  k.box(o.x, o.low - 0.078, -o.deep / 2 + 0.05, o.w + 0.1, 0.18, o.deep + 0.14, concrete)
  for (const e of [-1, 1])
    k.box(o.x + e * (o.w / 2 + 0.055), (o.low + o.top) / 2, 0.006, 0.11, o.top - o.low, 0.03, jamb)
  k.box(o.x, o.top + 0.06, 0.012, o.w + 0.22, 0.12, 0.04, dim(jamb, 0.7))
}

/** Points along the top of a side wall under its two slopes. */
const line = (length: number, y: (back: number) => number, crest: number, flip = false): Vec2[] => {
  const list = [0, crest, length].map((b): Vec2 => [flip ? length - b : b, y(b) - 0.04])
  return flip ? list.reverse() : list
}
const point = ([x, z]: Vec2, y: number): Point => [x, y, z]

function lowHome(k: Kit, site: Feature, home: Terrace) {
  terrace(k, site, home, (s) => {
    const w = s.width,
      { at, from } = s,
      n = low.indexOf(home)
    const crest = 3.4,
      top = 6.42,
      eaves = 5.03,
      main = 6.4,
      strip = 1,
      level = 3.16,
      out = 0.35
    const up = (top - eaves) / crest,
      down = 0.53,
      y = (back: number) => (back <= crest ? eaves + up * back : top - down * (back - crest))
    const base = s.grade(from(1.4), 0.4) + 0.17
    const recess = opening(from(1.44), 1.72, base, Math.max(2.36, base + 2.2), 0.45, undefined)
    // Blank brick beside the recessed door.
    wall(k, s, [0, 0], [w, 0], { tops: floor + 0.02, bands: front, ops: [recess] }, () => {
      porch(k, s, home, recess)
      mottle(k, home.no + 50, [0.1, w - 0.1, 0.25, floor - 0.1], (u) => Math.abs(u - recess.x) < 1.2, 3)
      pipe(k, from(2.68), base - 0.05, floor, 0.03, dark, 0.02)
      if (home.no === 19) {
        // A blue bin stood in the porch.
        const [bx, bz] = [recess.x + (from(0) - from(1)) * 0.5, -0.17]
        k.box(bx, base + 0.45, bz, 0.42, 0.86, 0.4, 'matte:#26375f')
        k.box(bx, base + 0.9, bz + 0.01, 0.48, 0.06, 0.46, 'matte:#2c4070')
      }
    })
    slantWindow(k, s, home)
    k.box(w / 2, floor + 0.025, 0.03, w, 0.07, 0.08, dark)
    // Each pair shares one downpipe.
    if (home.pair === 'left') {
      k.rod(0, 4.8, out, 0, 4.55, proud + 0.07, 0.045, black, 7)
      pipe(k, 0, s.grade(0, 0.2), 4.57, proud + 0.07, black, 0.048)
      for (const h of [0.9, 2.5, 3.9]) k.cyl(0, h, proud + 0.07, 0.06, 0.06, 0.06, black, 7)
    }
    // Lamp on the wall, lit in the photograph.
    if (home.no === 13) {
      k.rod(w - 0.3, 4.3, proud, w - 0.3, 4.52, 0.5, 0.02, black, 6)
      k.box(w - 0.3, 4.52, 0.68, 0.2, 0.1, 0.46, '#55585a')
      k.box(w - 0.3, 4.462, 0.68, 0.16, 0.02, 0.4, '#e8a552')
    }

    // The back: rooms under a flat roof, and beside each party wall a slope that runs on down.
    const [c, d] = [at(w, s.deep[1]), at(0, s.deep[0])]
    const deep = (x: number) => s.deep[0] + ((s.deep[1] - s.deep[0]) * x) / w
    const wide = Math.hypot(d[0] - c[0], d[1] - c[1]),
      last = y(deep(w / 2))
    const yard = s.grade(w / 2, -s.deep[0] - 0.5) + 0.1
    const glass = opening(wide / 2 + (n % 2 ? 0.8 : -0.8), 1.7, yard, yard + 2.1, 0.1),
      small = opening(wide / 2 + (n % 2 ? -1.0 : 1.0), 1.1, yard + 1, yard + 2.1, 0.1)
    wall(
      k,
      s,
      c,
      d,
      {
        tops: [
          [0, last - 0.03],
          [strip, last - 0.03],
          [strip + 0.001, level],
          [wide - strip - 0.001, level],
          [wide - strip, last - 0.03],
          [wide, last - 0.03],
        ],
        bands: front,
        ops: [glass, small],
      },
      () => {
        lights(k, glass, { frame: white, parts: 2 })
        lights(k, small, { frame: white, parts: 1 })
        k.box(glass.x, glass.low - 0.08, 0.1, glass.w + 0.2, 0.16, 0.4, concrete)
        k.box(small.x, small.low - 0.035, 0.03, small.w + 0.12, 0.07, 0.16, concrete)
        k.box(wide / 2, level - 0.06, 0.04, wide - 2 * strip + 0.1, 0.22, 0.09, white)
      }
    )
    const bed = opening(w / 2 - strip, 2.2, 3.55, 4.5, 0.08)
    wall(
      k,
      s,
      at(w - strip, main),
      at(strip, main),
      { tops: y(main) + 0.02, base: level - 0.1, bands: front, ops: [bed] },
      () => lights(k, bed, { frame: white, parts: 3 })
    )
    lid(
      k,
      [at(strip, main), at(w - strip, main), at(w - strip, deep(w - strip)), at(strip, deep(strip))],
      level,
      felt
    )
    const meets = crest + (top - level) / down
    for (const [p, q, flip] of [
      [at(strip, main), at(strip, meets), false],
      [at(w - strip, meets), at(w - strip, main), true],
    ] as const) {
      const run = meets - main
      const tops: Vec2[] = flip
        ? [
            [0, level - 0.02],
            [run, y(main)],
          ]
        : [
            [0, y(main)],
            [run, level - 0.02],
          ]
      wall(k, s, p, q, { tops, base: level - 0.1, bands: [[99, shaded(tile, 0.85)]] })
    }
    // Edge of the flat roof where the slope passes below it.
    for (const x of [strip, w - strip]) {
      const [p, q] = [at(x, meets - 0.3), at(x, deep(x))]
      k.box(
        (p[0] + q[0]) / 2,
        level - 0.12,
        (p[1] + q[1]) / 2,
        0.05,
        0.34,
        Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.08,
        '#8f8c84',
        0,
        Math.atan2(q[0] - p[0], q[1] - p[1])
      )
    }
    // Free ends: the west gable, and what stands past the back of number 7.
    const ends = [n === low.length - 1 ? 0.03 : 0, n === 0 ? 0.05 : 0]
    if (n === 0) {
      const long = s.deep[1]
      wall(
        k,
        s,
        at(w, -proud),
        c,
        { tops: line(long + proud, (b) => y(b - proud), crest + proud), bands: side },
        () => {
          mottle(k, 7, [0.3, 6.4, 0.3, 4.6], () => false, 4.5)
          // Brickwork steps out under the eaves to meet the gutter.
          for (let i = 0; i < 6; i++) {
            const reach = 0.055 * (i + 1)
            k.box(-reach / 2 + 0.01, 4.4 + (i + 0.5) * 0.075, -0.1, reach + 0.02, 0.075, 0.206, gable.tint)
          }
          k.box(-0.155, 4.868, -0.1, 0.35, 0.036, 0.206, gable.tint)
          verge(
            k,
            [-out, crest, long + 0.2].map((b): Vec2 => [b + proud, y(b) + 0.045]),
            0.03,
            dark,
            0.09,
            0.07
          )
        }
      )
    }
    if (n === low.length - 1) {
      // The whole side, since a crack stays open beside the front of 7.
      const long = s.deep[0]
      wall(k, s, d, [0, 0], { tops: line(long, y, crest, true), bands: side })
    }
    const [l, r] = [-ends[0], w + ends[1]]
    const roof = (x0: number, x1: number, b0: number, b1: number) =>
      slope(
        k,
        s,
        [
          point(at(x0, b0), y(b0)),
          point(at(x1, b0), y(b0)),
          point(at(x1, b1), y(b1)),
          point(at(x0, b1), y(b1)),
        ],
        tile,
        eaves
      )
    roof(l, r, -out, crest)
    roof(l, r, crest, main)
    roof(strip, w - strip, main, main + 0.2)
    const over = Math.max(...s.deep) + 0.2
    roof(l, strip, main, over)
    roof(w - strip, r, main, over)
    ridge(k, point(at(l, crest), top), point(at(r, crest), top), '#4a403a', 0.1)
    const trim = { trim: '#2c2725', gutter: black }
    eavesBoard(k, [0, 0], [w, 0], eaves, { ...trim, out, drop: up * out, ends: [ends[0], n ? 0 : -0.206] })
    eavesBoard(k, at(w - strip, main), at(strip, main), y(main), { ...trim, out: 0.2, drop: down * 0.2 })
    for (const [p, q] of [
      [at(w, over - 0.2), at(w - strip, over - 0.2)],
      [at(strip, over - 0.2), at(0, over - 0.2)],
    ])
      eavesBoard(k, p, q, y(over - 0.2), { ...trim, out: 0.2, drop: down * 0.2 })
    // Soil pipe and a pair of flues on the front slope.
    const vent = (t: number, back: number, high: number, r0: number) => {
      const [x, z] = at(from(t), back)
      k.cyl(x, y(back) + high / 2 - 0.05, z, r0, r0, high + 0.1, black, 8)
      k.cyl(x, y(back) + high + 0.03, z, r0 + 0.02, r0 + 0.02, 0.05, black, 8)
    }
    vent(0.55, 1.7, 0.42, 0.055)
    vent(w - 1.75, 2.5, 0.3, 0.05)
    vent(w - 2.0, 2.5, 0.3, 0.05)
    if (home.no === 13) aerial(k, at(0.9, crest), top)
  })
}
/** Television aerial on a short mast. */
function aerial(k: Kit, [x, z]: Vec2, y: number) {
  const steel = 'metal:#8f9496'
  k.rod(x, y - 0.1, z, x, y + 1.7, z, 0.018, steel, 5)
  k.rod(x - 0.5, y + 1.6, z, x + 0.4, y + 1.6, z, 0.012, steel, 4)
  for (let i = 0; i < 6; i++)
    k.rod(x - 0.45 + i * 0.16, y + 1.6, z - 0.16, x - 0.45 + i * 0.16, y + 1.6, z + 0.16, 0.006, steel, 3)
}

const navy = '#22365c'
/** Box window of 1 to 5 with a sloping underside. X is the middle of the box. */
function boxWindow(k: Kit, x: number, w: number, top: number) {
  const out = 0.34,
    [low, foot] = [3.78, 3.1],
    [l, r] = [x - w / 2, x + w / 2]
  for (const [u, s] of [
    [l, -1],
    [r, 1],
  ]) {
    const ring: Point[] = [
      [u, foot, 0],
      [u, low, out],
      [u, top, out],
      [u, top, 0],
    ]
    const [a, b, c, d] = s < 0 ? ring : ring.slice().reverse()
    k.tri(a, b, c, navy)
    k.tri(a, c, d, navy)
  }
  k.tri([l, foot, 0], [r, foot, 0], [r, low, out], '#4d3d34')
  k.tri([l, foot, 0], [r, low, out], [l, low, out], '#4d3d34')
  k.at(0, 0, out + 0.05, 0, () => {
    lights(k, { ...opening(x, w + 0.02, low, top, 0.05) }, { frame: white, parts: 4 })
    k.box(x, low - 0.02, -0.005, w + 0.08, 0.06, 0.12, white)
  })
}

function tallHome(k: Kit, site: Feature, home: Terrace) {
  terrace(k, site, home, (s) => {
    const w = s.width,
      { at, from } = s,
      n = tall.indexOf(home)
    const crest = (walls.back - walls.front) / 2,
      top = 7.5,
      eaves = 5.34,
      out = 0.42
    const up = (top - eaves) / crest,
      y = (back: number) => top - up * Math.abs(back - crest)
    const put = (x: number, back: number) => at(x, walls.front + back)
    const [a, b, c, d] = [put(0, 0), put(w, 0), put(w, 2 * crest), put(0, 2 * crest)]
    const pave = (t: number) => s.grade(from(t), -walls.front + 0.4)
    const base = pave(0) + 0.17,
      shelf = Math.max(2.42, base + 2.16)
    const recess = opening(from(0.98), 1.24, base, shelf - 0.12, 0.45),
      // Two small lights high in the wall of 7. No view shows those of the others as well.
      kitchen =
        home.no === 7
          ? opening(from(3.9), 1.3, 1.38, 2.08, 0.09)
          : opening(from(4.2), 1.5, base + 0.75, base + 1.95, 0.09),
      loft = opening(from(1.25), 1.15, 4.22, 4.76, 0.09)
    const ops = home.no === 7 ? [recess, kitchen, loft] : [recess, kitchen]
    wall(k, s, a, b, { tops: eaves - 0.06, bands: front, ops }, (wide) => {
      porch(k, s, home, recess)
      for (const o of ops.slice(1)) {
        lights(k, o, { frame: white, parts: 2 })
        k.box(o.x, o.low - 0.035, 0.02, o.w + 0.12, 0.07, 0.16, o === loft ? white : concrete)
      }
      if (home.no !== 7) boxWindow(k, from(Math.min(3.65, w - 2.6)), 3.6, 4.98)
      mottle(
        k,
        home.no + 20,
        [0.1, wide - 0.1, 0.4, 4.9],
        (u, v) => {
          const t = home.pair === 'left' ? u : wide - u
          return (
            (t < 2.05 && v < 3.1) ||
            ops.some((o) => Math.abs(u - o.x) < o.w / 2 + 0.2 && v > o.low - 0.2 && v < o.top + 0.1) ||
            (home.no !== 7 && t > 1.5 && t < 5.7 && v > 2.95)
          )
        },
        3.2
      )
      // A flat hood runs over both doors of a pair. The one of 5 and 7 has a red top.
      const [h0, h1] = [from(-0.03), from(2)].sort((p, q) => p - q),
        red = home.no > 3
      k.box((h0 + h1) / 2, shelf + 0.06, 0.36, h1 - h0, 0.14, 0.72, '#6f6a63')
      if (red) {
        const [r0, r1] = [from(-0.03), from(1.75)].sort((p, q) => p - q),
          [y0, y1] = [shelf + 0.135, shelf + 0.42]
        const clay = '#a9453b'
        k.tri([r0, y0, 0.68], [r1, y0, 0.68], [r1, y1, 0.02], clay)
        k.tri([r0, y0, 0.68], [r1, y1, 0.02], [r0, y1, 0.02], clay)
        const free = from(1.75)
        k.tri([free, y0, 0.02], [free, y0, 0.68], [free, y1, 0.02], dim(clay, 0.75))
      }
      // The map leaves a crack of 0.1 m beside 9.
      if (n === 0) k.box(wide + 0.055, 2.55, -0.062, 0.13, 5.4, 0.1, brick.tint)
      const drain = home.no === 1 ? from(w - 0.75) : home.no === 5 ? from(w - 0.1) : undefined
      if (drain !== undefined) {
        k.rod(drain, eaves - 0.42, out, drain, eaves - 0.75, 0.07, 0.045, black, 7)
        pipe(k, drain, s.grade(drain, -walls.front + 0.2), eaves - 0.73, 0.07, black, 0.048)
      }
    })
    const wide = Math.hypot(d[0] - c[0], d[1] - c[1])
    const yard = s.grade(w / 2, -walls.back - 0.5) + 0.1,
      flip = n % 2 > 0,
      u = (x: number) => (flip ? wide - x : x)
    const rear = [
      opening(u(1.8), 1.9, yard, yard + 2.1, 0.1),
      opening(u(4.6), 1.4, yard + 0.95, yard + 2.1, 0.1),
      opening(u(1.8), 1.8, 3.7, 4.9, 0.1),
      opening(u(4.7), 1.2, 3.7, 4.9, 0.1),
    ]
    wall(k, s, c, d, { tops: eaves - 0.06, bands: front, ops: rear }, () => {
      rear.forEach((o, i) => {
        lights(k, o, { frame: white, parts: o.w > 1.3 ? 2 : 1 })
        k.box(o.x, o.low - 0.035, 0.03, o.w + 0.12, 0.07, 0.16, i ? concrete : '#8f897b')
      })
    })
    const end = (p: Vec2, q: Vec2, seed: number, base?: number) =>
      wall(k, s, p, q, { tops: line(2 * crest, y, crest), bands: side, base }, () => {
        mottle(k, seed, [0.4, 2 * crest - 0.4, 0.4, 5.1], () => false, 3.6)
        verge(
          k,
          (n === 0 ? [-out, crest, 2 * crest + 0.3] : [-0.3, crest, 2 * crest + out]).map(
            (b): Vec2 => [b, y(b) + 0.045]
          ),
          0.03,
          dark,
          0.09,
          0.07
        )
      })
    if (n === 0) end(b, c, 3)
    if (n === tall.length - 1) end(d, a, 5)
    const [l, r] = [n === tall.length - 1 ? -0.06 : 0, w + (n === 0 ? 0.13 : 0)]
    for (const [b0, b1] of [
      [-out, crest],
      [crest, 2 * crest + 0.3],
    ])
      slope(
        k,
        s,
        [
          point(put(l, b0), y(b0)),
          point(put(r, b0), y(b0)),
          point(put(r, b1), y(b1)),
          point(put(l, b1), y(b1)),
        ],
        tile,
        eaves
      )
    ridge(k, point(put(l, crest), top), point(put(r, crest), top), '#4a403a', 0.1)
    const trim = { trim: '#2c2725', gutter: black }
    eavesBoard(k, a, b, eaves, { ...trim, out, drop: up * out, ends: [-l, r - w] })
    eavesBoard(k, c, d, eaves, { ...trim, out: 0.3, drop: up * 0.3, ends: [r - w, -l] })
    const [vx, vz] = put(from(0.8), 5.2)
    k.cyl(vx, y(5.2) + 0.18, vz, 0.055, 0.055, 0.5, black, 8)
  })
}

const homes = new Map([...low, ...tall].map((h) => [h.id, h]))
/** Everything of one home, for its own file in blocks/. */
export function vicarageHome(k: Kit, site: Feature) {
  const home = homes.get(site.id)
  if (!home) return false
  if (low.includes(home)) lowHome(k, site, home)
  else tallHome(k, site, home)
  return true
}
