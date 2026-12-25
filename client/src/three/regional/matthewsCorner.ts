import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, roofProfiles, wallProfile } from '../foundations'
import type { BuildingDetail } from '../blocks/types'
import { rigid, terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { coat, dim, on, panel, sheet, slope, spandrels, type Coat, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import { clip, heightAt, type Plane } from './homePlan'
import { apart, corners, doorAt, meet, outOf, towards, type Corner } from './matthewsCornerPlan'
import {
  bars,
  black,
  both,
  brickArch,
  deep,
  dormer,
  french,
  frenchHoles,
  hood,
  lead,
  rail,
  reliefArch,
  sash,
  soldiers,
  stack,
  streetDoor,
  triple,
  white,
  type Opening,
} from './matthewsCornerParts'

// The eight corner blocks of St Matthew's Gardens, built about 2000: three storeys
// with a half-octagon turret on the corner, white boxed eaves 65 cm wide, a hipped
// slate roof up to a cream stack and a white pediment over the garden bay. Four are of
// buff brick. The four on the green are rendered in cream, which the photographs show
// from the green (Geograph 7354502, 2 December 2022) and from the loop road
// (Geograph 8287675, 3 April 2026).
//
// Heights count courses of brick, 75 mm each, in the squared front of 74 to 80 (estate
// agent, June 2025). The roof then agrees with the Environment Agency survey of
// 11 December 2019. Courts: Geograph 3154632 (2012) and 8287746 (3 April 2026). Turret:
// Geograph 3551735 (5 July 2013) and 8287946 (3 April 2026).

const buff = coat('gault:#cbb483'),
  cream = coat('render:#e8d9ac'),
  hung = coat('slate:#4b5157'),
  slates = coat('slate:#6b6a68'),
  steep = coat('slate:#55595e')
const frame = '#f0efea'

/** Sill and head of the windows on the three floors, and the floor of a French window. */
const floors = [
  { low: 0.42, top: 2.18, foot: 0.02 },
  { low: 3.28, top: 4.78, foot: 2.72 },
  { low: 6.22, top: 7.3, foot: 5.35 },
]
/** Underside of the eaves, edge of the slates, overhang and pitch of the roof. */
const soffitAt = 7.65,
  edgeAt = 7.9,
  over = 0.65,
  pitch = 0.53,
  turretPitch = 0.75
const wide = 1.98,
  slim = 0.64

const add = ([x, y]: Vec2, [u, v]: Vec2, by: number): Vec2 => [x + u * by, y + v * by]
const dot = ([x, y]: Vec2, [u, v]: Vec2) => x * u + y * v

/** Everything one block needs while it is drawn. */
class Block {
  walls: Coat
  level: number
  street: boolean
  constructor(
    readonly k: Kit,
    readonly plan: Corner,
    readonly site: Feature
  ) {
    this.walls = plan.cream ? cream : buff
    this.level = foundationLevel(site)
    this.street = k.scope === 'district'
  }
  /** Height of the ground beside a wall. */
  ground([x, y]: Vec2) {
    return this.street ? walkHeight(x, -y) - this.level : 0
  }
  foot([a, b]: Vec2, [c, d]: Vec2) {
    return this.street ? wallProfile([a, -b], [c, -d], this.level, -0.12).base : 0
  }
  /**
   * A wall from p to q on the way round. `paint` gets its length and a function which
   * turns the distance from p into the place along the wall, seen from outside.
   */
  wall(p: Vec2, q: Vec2, paint: (w: number, at: (t: number) => number) => void) {
    const { turned } = this.plan
    const [a, b] = turned ? [q, p] : [p, q]
    on(this.k, a, b, (w) => paint(w, (t) => (turned ? w - t : t)))
  }
  /** Brickwork or render with openings cut out of it. The openings are places seen from outside. */
  skin(w: number, base: number, top: number, holes: Opening[], phase = 0, paint = this.walls, from = 0) {
    const { k } = this
    const ys = [base, Math.min(top, base + 0.7), top, ...holes.flatMap((h) => [h.low, h.top])]
      .filter((y) => y >= base && y <= top)
      .sort((a, b) => a - b)
    const light = (y: number) => 0.84 + 0.16 * Math.min(1, (y - base) / 0.7)
    const sorted = holes.slice().sort((a, b) => a.x - b.x)
    for (let i = 1; i < ys.length; i++) {
      const [low, high] = [ys[i - 1], ys[i]]
      if (high - low < 1e-4) continue
      let left = from
      const pier = (to: number) => {
        if (to - left > 1e-3) panel(k, left, to, low, high, 0, paint, phase, light(low), light(high))
      }
      for (const h of sorted) {
        if (h.low >= high - 1e-4 || h.top <= low + 1e-4) continue
        pier(h.x - h.w / 2)
        left = h.x + h.w / 2
      }
      pier(w)
    }
    for (const { x, w: wide, low, top: head, rise = 0 } of holes) {
      const inner = { ...paint, gain: paint.gain * 0.7 }
      for (const s of both)
        k.at(x + (s * wide) / 2, 0, 0, (-s * Math.PI) / 2, () =>
          panel(k, s > 0 ? -deep : 0, s > 0 ? 0 : deep, low, head - rise, 0, inner)
        )
      if (rise) spandrels(k, { x, w: wide, sill: low, head, rise }, paint, deep)
      else
        k.box(
          x,
          head + 0.004,
          -deep / 2 - 0.003,
          wide,
          0.012,
          deep,
          dim(this.plan.cream ? '#e8d9ac' : '#cbb483', 0.6)
        )
    }
  }
}

type Bay = { at: number; kind: 'triple' | 'slim' | 'sash' | 'french' | 'door'; relief?: boolean }
/** Street front of three floors. Each row lists the openings from the ground up, by their distance from p. */
function front(b: Block, p: Vec2, q: Vec2, rows: Bay[][]) {
  const { k, plan } = b
  const step = b.ground(add(add(p, towards(p, q), doorAt), outOf(towards(p, q), plan.turned), 0.35))
  const head = Math.max(2.06, step + 2.04)
  b.wall(p, q, (w, at) => {
    const holes: Opening[] = []
    const paint: (() => void)[] = []
    rows.forEach((row, floor) => {
      const { low, top, foot } = floors[floor]
      for (const { at: t, kind, relief } of row) {
        const x = at(t)
        const arch = !plan.cream && floor < 2
        if (kind === 'door') {
          const o = { x, w: 0.92, low: step, top: head }
          holes.push(o)
          paint.push(() => {
            streetDoor(k, x, step + 0.03, head, Math.sign(at(1) - at(0)))
            hood(k, x, head + 0.02)
          })
          continue
        }
        if (kind === 'french') {
          holes.push(...frenchHoles(x, 2.1, low, top, foot))
          paint.push(() => french(k, { x, w: 2.1, low, top }, foot, floor > 0))
          if (relief) paint.push(() => reliefArch(k, x, top + 0.12, 1.16))
          continue
        }
        const size = kind === 'triple' ? wide : kind === 'slim' ? slim : 0.86
        const o: Opening = { x, w: size, low, top, rise: arch ? size * 0.095 : 0 }
        holes.push(o)
        paint.push(() => {
          if (kind === 'triple') triple(k, o)
          else sash(k, o, kind === 'slim' ? 1 : 2)
          if (arch) brickArch(k, o)
          else if (!plan.cream) soldiers(k, x, top + 0.006, size + 0.1)
        })
      }
    })
    b.skin(w, b.foot(p, q), soffitAt, holes, p[0] + p[1])
    for (const draw of paint) draw()
  })
}
/** The five sides of the turret and the walls beside it. */
function turret(b: Block) {
  const { k, plan } = b
  const { near, door, turret: t } = plan
  const base = b.foot(near, door)
  const phase = near[0]
  b.wall(near, t[0], (w) => b.skin(w, base, soffitAt, [], phase))
  b.wall(t[5], door, (w) => b.skin(w, base, soffitAt, [], phase))
  for (let i = 1; i < t.length; i++)
    b.wall(t[i - 1], t[i], (w) => {
      const size = i === 3 ? slim + 0.02 : i === 2 || i === 4 ? 0.48 : 0
      const holes = size
        ? floors.map(
            ({ low, top }, j): Opening => ({
              x: w / 2,
              w: size,
              low: j ? low : 0.7,
              top: top - (j ? 0.06 : 0.02),
            })
          )
        : []
      b.skin(w, base, soffitAt, holes, i * 0.7)
      holes.forEach((o, j) => {
        sash(k, o, 1)
        if (!plan.cream) soldiers(k, o.x, o.top + 0.006, o.w + 0.06, j > 1 ? 0.24 : 0.215)
      })
    })
  // A pipe on each side, down from the inner corner of the gutter.
  for (const [corner, next, s] of [
    [t[0], near, -1],
    [t[5], door, 1],
  ] as const) {
    const flat = towards(corner, next),
      out = outOf(towards(near, door), plan.turned)
    const wall = add(add(corner, flat, 0.09), out, 0.075)
    const eave = add(add(corner, flat, over), out, over)
    k.rod(eave[0], edgeAt - 0.12, -eave[1], wall[0], 7.05, -wall[1], 0.038, black, 7)
    k.cyl(wall[0], (7.05 + base) / 2, -wall[1], 0.04, 0.04, 7.05 - base, black, 8)
    for (const y of [6.6, 4.75, 2.9, 1.05]) k.cyl(wall[0], y, -wall[1], 0.052, 0.052, 0.08, black, 8)
    if (s > 0 && !plan.cream) k.ball(wall[0], 7.05, -wall[1], 0.045, 0.045, 0.045, black)
  }
}

// Roofs. A plane gives the height of the slates over a plan point.
type Line = { p: Vec2; d: Vec2; out: Vec2 }
const eave = ({ p, out }: Line, slopeBy = pitch): Plane => [
  -out[0] * slopeBy,
  -out[1] * slopeBy,
  edgeAt + (over + dot(p, out)) * slopeBy,
]
const minus = (a: Plane, b: Plane): Plane => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
/** The parts of an outline where each plane is the lowest. */
function parts(outline: Vec2[], planes: Plane[]) {
  return planes.map((plane) => {
    let piece = outline
    for (const other of planes) if (other !== plane && piece.length) piece = clip(piece, minus(other, plane))
    return piece
  })
}
const anticlockwise = (points: Vec2[]) => {
  const area = points.reduce((s, [x, y], i) => {
    const [u, v] = points[(i + 1) % points.length]
    return s + x * v - y * u
  }, 0)
  return area > 0 ? points : points.slice().reverse()
}
const shifted = ({ p, d, out }: Line, by = over): [Vec2, Vec2] => [add(p, out, by), d]
const cross = (a: Line, b: Line, by = over, other = by) => meet(...shifted(a, by), ...shifted(b, other))

type Roof = { ring: Vec2[]; plane: Plane; paint: Coat }
/** Main roof, turret, the wing or link and the garden gable, which run into each other. */
function roofs(plan: Corner) {
  const { turned, far, near, door, party, back, inner, turret: t } = plan
  const line = (p: Vec2, q: Vec2): Line => {
    const d = towards(p, q)
    return { p, d, out: outOf(d, turned) }
  }
  const beside = line(far, near),
    corner = line(near, door),
    front = line(door, party),
    houses = line(party, back),
    bay = line(back, inner)
  // The side towards the wing or link has no wall of its own on the map of the brick blocks.
  const wing = line(inner, plan.cream ? far : meet(inner, front.d, far, beside.d))
  const gable = 0.45
  const outline = anticlockwise([
    cross(houses, bay, over, gable),
    cross(houses, front),
    cross(front, corner),
    cross(corner, beside),
    cross(beside, wing),
    cross(wing, bay, over, gable),
  ])
  const sides = [front, corner, beside, wing, houses]
  const main = sides.map((s) => eave(s))
  const list: Roof[] = parts(outline, main).map((ring, i) => ({ ring, plane: main[i], paint: slates }))

  // Turret: its own eaves, then back into the main roof.
  const faces = t.slice(1).map((q, i) => line(t[i], q))
  const inwards = corner.out.map((n) => -n) as Vec2
  const head = anticlockwise([
    add(add(t[0], faces[0].out, over), inwards, 2.55),
    cross(faces[0], faces[1]),
    cross(faces[1], faces[2]),
    cross(faces[2], faces[3]),
    cross(faces[3], faces[4]),
    add(add(t[5], faces[4].out, over), inwards, 2.55),
  ])
  const up = faces.map((f) => eave(f, turretPitch))
  parts(head, up).forEach((ring, i) => list.push({ ring, plane: up[i], paint: slates }))
  return { beside, corner, front, houses, bay, wing, gable, outline, main, faces, list, line }
}
type Roofs = ReturnType<typeof roofs>

const lift = (plane: Plane, p: Vec2): Point => [p[0], heightAt(plane, p), -p[1]]
/** Ridge tiles on the creases between two parts of one roof. The front slope of a brick block runs on over its wing. */
function hips(k: Kit, { list, main, bay, gable }: Roofs, wing?: Plane) {
  const beside = main[2]
  const key = ([x, y]: Vec2) => Math.round(x * 50) + ',' + Math.round(y * 50)
  const seen = new Map<string, Plane>()
  for (const { ring, plane } of list)
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length]
      const [a, b] = [lift(plane, p), lift(plane, q)]
      if (apart(p, q) < 0.2) return
      const other = seen.get(key(q) + ' ' + key(p))
      seen.set(key(p) + ' ' + key(q), plane)
      if (!other) return
      if (wing && [plane, other].includes(wing) && [plane, other].includes(beside)) {
        const [low, high] = a[1] < b[1] ? [a, b] : [b, a]
        const t = Math.max(0, (wingRidge - low[1]) / (high[1] - low[1]))
        for (let i = 0; i < 3; i++) low[i] += (high[i] - low[i]) * t
      }
      // Tiles which run out to the pediment stop behind it.
      const past = (m: Point) => (m[0] - bay.p[0]) * bay.out[0] + (-m[2] - bay.p[1]) * bay.out[1] - gable + 0.25
      for (const [m, n] of [
        [a, b],
        [b, a],
      ]) {
        const t = past(m) / (past(m) - past(n))
        if (past(m) > 0 && past(n) < 0) for (let i = 0; i < 3; i++) m[i] += (n[i] - m[i]) * t
      }
      k.rod(...a, ...b, 0.075, '#5b5955', 6)
    })
}

/** White boxed eaves with a black gutter between two outlines with the same corners. */
function eaves(b: Block, wall: Vec2[], edge: Vec2[]) {
  const { k, plan } = b
  const under = '#d5d2c8'
  for (let i = 1; i < wall.length; i++) {
    const quad = [wall[i - 1], wall[i], edge[i], edge[i - 1]].map(([x, y]): Point => [x, soffitAt, -y])
    down(k, quad, under)
    const [p, q] = [edge[i - 1], edge[i]]
    if (apart(p, q) < 0.05) continue
    b.wall(p, q, (w) => {
      k.box(w / 2, soffitAt + 0.105, -0.014, w + 0.02, 0.23, 0.028, white)
      k.rod(-0.03, edgeAt - 0.055, 0.05, w + 0.03, edgeAt - 0.055, 0.05, 0.062, black, 8)
    })
    if (!plan.cream) continue
    // Small brackets under the eaves of the rendered blocks.
    b.wall(wall[i - 1], wall[i], (w) => {
      if (w < 0.7) return
      const n = Math.max(1, Math.round(w / 0.56))
      for (let j = 0; j < n; j++)
        k.box(((j + 0.5) * w) / n, soffitAt - 0.075, 0.22, 0.09, 0.15, 0.44, '#ddd0a8')
    })
  }
}
/** A level face which looks down. */
function down(k: Kit, points: Point[], tint: string) {
  const [a, b, c] = points
  const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
  const order = turn > 0 ? points.slice().reverse() : points
  for (let i = 2; i < order.length; i++) k.tri(order[0], order[i - 1], order[i], tint)
}
/** Garden bay with French windows on all floors, and the white pediment over it. */
function garden(b: Block, r: Roofs) {
  const { k, plan } = b
  const { back, inner } = plan
  b.wall(back, inner, (w) => {
    const holes: Opening[] = [],
      x = w / 2,
      size = Math.min(2.1, w - 0.5)
    floors.forEach(({ low, top, foot }, i) => {
      const f = i
        ? foot
        : Math.min(
            low - 0.2,
            b.ground(add([(back[0] + inner[0]) / 2, (back[1] + inner[1]) / 2], r.bay.out, 0.3)) + 0.04
          )
      holes.push(...frenchHoles(x, size, low, top, f))
    })
    b.skin(w, b.foot(back, inner), soffitAt, holes, back[0])
    floors.forEach(({ low, top }, i) => {
      const foot = holes[i * 3 + 1].low,
        rise = plan.cream || i > 1 ? 0 : 0.17
      const o = { x, w: size, low, top, rise }
      if (rise) {
        spandrels(k, { x, w: size, sill: low, head: top, rise }, b.walls, deep)
        brickArch(k, o)
      } else if (!plan.cream) soldiers(k, x, top + 0.006, size + 0.12)
      french(k, o, foot, i > 0)
    })
  })
  // The gable stands on the ends of the eaves.
  const [p, q] = [cross(r.houses, r.bay, over, r.gable), cross(r.wing, r.bay, over, r.gable)]
  const w = apart(p, q),
    rise = 0.66 * (w / 2)
  const middle: Vec2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const far = (m: Vec2) => add(m, r.bay.out, -2.7)
  for (const s of [p, q]) {
    const ring: Point[] = [
      [s[0], edgeAt - 0.02, -s[1]],
      [middle[0], edgeAt + rise, -middle[1]],
      [far(middle)[0], edgeAt + rise, -far(middle)[1]],
      [far(s)[0], edgeAt - 0.02, -far(s)[1]],
    ]
    slope(k, ring, slates)
  }
  const top = far(middle)
  // The ridge starts behind the white boards.
  const lip = add(middle, r.bay.out, -0.16)
  k.rod(lip[0], edgeAt + rise, -lip[1], top[0], edgeAt + rise, -top[1], 0.07, '#5b5955', 6)
  down(
    k,
    [back, inner, q, p].map(([x, y]): Point => [x, soffitAt, -y]),
    '#d5d2c8'
  )
  b.wall(p, q, (l) => {
    k.tri(
      // Just in front of the ends of the main slopes.
      [0.1, soffitAt + 0.1, 0.004],
      [l - 0.1, soffitAt + 0.1, 0.004],
      [l / 2, edgeAt + rise - 0.1, 0.004],
      '#d8cdab'
    )
    k.box(l / 2, soffitAt + 0.11, 0, l, 0.23, 0.1, white)
    k.box(l / 2, soffitAt + 0.235, 0.01, l, 0.03, 0.14, white)
    const turn = Math.atan2(rise, l / 2),
      long = Math.hypot(rise, l / 2)
    for (const s of both) {
      const [x, y] = [l / 2 + (s * l) / 4, edgeAt + rise / 2]
      k.box(
        x - s * 0.13 * Math.sin(turn),
        y - 0.13 * Math.cos(turn),
        0.01,
        long + 0.04,
        0.24,
        0.08,
        white,
        0,
        0,
        -s * turn
      )
      k.box(x, y - 0.01, 0.01, long + 0.06, 0.05, 0.14, '#5d6264', 0, 0, -s * turn)
    }
  })
}

/** Slate hanging on the side of a block above a lower roof. */
function cheek(b: Block, p: Vec2, q: Vec2, low: number) {
  b.wall(p, q, (w) => panel(b.k, 0, w, low, soffitAt, 0.006, hung))
}

/** Place and height of the ridge over the wing of a brick block. */
const ridge = 2.15,
  wallHead = edgeAt + over * pitch,
  wingRidge = wallHead + pitch * ridge
/** End of a brick block beside the court entrance: ridge near the street and a long slope behind. */
function endWing(b: Block, r: Roofs) {
  const { k, plan } = b
  const { far, inner } = plan
  const [rear] = plan.rest
  const deepTo = apart(far, rear)
  const height = (v: number) => wallHead + pitch * (v < ridge ? v : 2 * ridge - v)
  // Gable wall. The distance runs from the garden to the street.
  b.wall(rear, far, (w, at) => {
    const line = [0, w - ridge, w].map((t): Vec2 => [at(t), height(w - t) - 0.03])
    const base = b.foot(rear, far),
      low = Math.min(...line.map((p) => p[1]))
    const vent = { x: at(w * 0.58), w: 2, low: 1.55, top: 2.8 }
    b.skin(w, base, low, [vent], far[1])
    const tops = line.sort((m, n) => m[0] - n[0])
    face(
      k,
      [
        [0, low, 0],
        [w, low, 0],
        ...tops
          .slice()
          .reverse()
          .map(([x, y]): Point => [x, y, 0]),
      ],
      b.walls,
      [
        [far[1], low],
        [w + far[1], low],
        ...tops
          .slice()
          .reverse()
          .map(([x, y]): Vec2 => [x + far[1], y]),
      ]
    )
    // Louvred panel.
    sheet(k, vent.x - 1, vent.x + 1, vent.low, vent.top, -0.05, '#15171a')
    for (const s of both) {
      k.box(vent.x + s * 0.98, 2.175, 0, 0.05, 1.27, 0.1, '#2b2e34')
      k.box(vent.x, 2.175 + s * 0.615, 0, 2, 0.05, 0.1, '#2b2e34')
    }
    for (let i = 0; i < 16; i++) k.box(vent.x, 1.64 + i * 0.0715, -0.012, 1.92, 0.05, 0.012, '#353941', 0.62)
    // Pale edge under the slates, and the bricks which step out below the rear eaves.
    for (let i = 1; i < tops.length; i++) {
      const [p, q] = [tops[i - 1], tops[i]]
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]),
        turn = Math.atan2(q[1] - p[1], q[0] - p[0])
      k.box((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 0.01, 0.025, l, 0.07, 0.07, '#d6cfbd', 0, 0, turn)
    }
    const s = Math.sign(at(0) - at(1))
    for (let i = 0; i < 3; i++) {
      const out = 0.08 * (i + 1)
      k.box(at(0) + (s * out) / 2, height(w) - 0.38 + i * 0.11, -0.12, out, 0.112, 0.24, buff.tint)
    }
    // White end of the boxed eaves at the street.
    const e = at(w)
    const box: Point[] = [
      [e, soffitAt, 0.004],
      [e - s * over, soffitAt, 0.004],
      [e - s * over, edgeAt - 0.02, 0.004],
      [e, wallHead - 0.02, 0.004],
    ]
    const order = s > 0 ? box.slice().reverse() : box
    k.tri(order[0], order[1], order[2], white)
    k.tri(order[0], order[2], order[3], white)
  })
  // Garden wall: one sash on each floor.
  b.wall(inner, rear, (w) => {
    const holes = floors
      .slice(0, 2)
      .map(({ low, top }): Opening => ({ x: w / 2, w: 0.86, low: Math.max(low, 0.6), top, rise: 0.08 }))
    b.skin(w, b.foot(inner, rear), height(deepTo) - 0.02, holes, inner[0])
    for (const o of holes) {
      sash(k, o, 2)
      brickArch(k, o)
    }
  })
  cheek(b, inner, meet(inner, r.wing.d, far, r.beside.d), 5.6)
  // Slates. The front slope is part of the main roof and stops at its hip.
  const { p, d, out } = r.beside
  // The end wall is not quite square to the street.
  const skew = dot([rear[0] - far[0], rear[1] - far[1]], d) / deepTo
  const place = (u: number, v: number) => add(add(p, d, u > 0 ? u : u + skew * v), out, -v)
  const long = apart(far, meet(inner, r.wing.d, far, r.beside.d)) + 3.6
  const beside = eave(r.beside),
    hidden = eave(r.wing)
  const before = clip(
    anticlockwise([place(-0.05, -over), place(long, -over), place(long, ridge), place(-0.05, ridge)]),
    minus(beside, hidden)
  )
  slope(
    k,
    before.map((m) => lift(beside, m)),
    slates
  )
  const edge = deepTo + 0.28
  slope(
    k,
    [
      [place(-0.05, ridge), height(ridge)],
      [place(long, ridge), height(ridge)],
      [place(long, edge), height(edge)],
      [place(-0.05, edge), height(edge)],
    ].map(([m, y]) => {
      const [x, z] = m as Vec2
      return [x, y as number, -z]
    }),
    slates
  )
  const [m, n] = [place(-0.05, ridge), place(long - 1.2, ridge)]
  k.rod(m[0], height(ridge), -m[1], n[0], height(ridge), -n[1], 0.075, '#5b5955', 6)
  // Gutter at the back.
  const [g, h] = [place(-0.02, edge + 0.04), place(long - 3.6, edge + 0.04)]
  k.rod(g[0], height(edge) - 0.04, -g[1], h[0], height(edge) - 0.04, -h[1], 0.058, black, 7)
  b.wall(inner, rear, (w) => k.box(w / 2, height(edge) - 0.05, 0.13, w, 0.09, 0.26, white))
}

/** Low link of a rendered block, with the mansard roof of the houses. */
function link(b: Block, r: Roofs) {
  const { k, plan } = b
  const { far, inner, rest } = plan
  const [start, end] = rest.slice(-2).reverse(),
    court = rest.at(-3)!,
    step = rest.length > 3 ? rest[0] : inner
  const head = 6.5,
    knee = 8.2
  // Side of the block over the link, and the plain walls beside it.
  b.wall(far, start, () => {})
  b.wall(start, far, (w) => b.skin(w, b.foot(start, far), soffitAt, [], far[0]))
  if (rest.length > 3) b.wall(inner, step, (w) => b.skin(w, b.foot(inner, step), soffitAt, [], inner[0]))
  cheek(b, step, start, 5.8)
  b.wall(end, start, (w) => {
    const x = w / 2,
      base = b.foot(end, start)
    const way = { x, w: Math.min(1.5, w - 0.4), low: base, top: 2.3 }
    const glazed = { x, w: 0.98, low: floors[1].foot, top: 4.72 }
    b.skin(w, base, head, [way, glazed], end[0])
    // Gate of the passage to the yard.
    sheet(k, x - way.w / 2, x + way.w / 2, base, way.top, -deep + 0.004, '#23262a')
    const n = Math.round(way.w / 0.12)
    for (let i = 0; i <= n; i++)
      k.box(x + (i / n - 0.5) * (way.w - 0.05), (base + 2.2) / 2, -0.05, 0.022, 2.2 - base, 0.022, black)
    for (const y of [0.25, 1.1, 2.18]) k.box(x, y, -0.05, way.w, 0.05, 0.035, black)
    const y = (glazed.low + glazed.top) / 2,
      h = glazed.top - glazed.low
    for (const s of both) k.box(x + s * 0.43, y, -deep + 0.03, 0.12, h, 0.07, frame)
    k.box(x, y, -deep + 0.03, 0.09, h, 0.066, frame)
    for (const [at, t] of [
      [glazed.low + 0.1, 0.2],
      [glazed.top - 0.06, 0.12],
    ])
      k.box(x, at, -deep + 0.028, 0.86, t, 0.064, frame)
    sheet(k, x - 0.4, x + 0.4, glazed.low + 0.15, glazed.top - 0.08, -deep + 0.01, 'glass:#354153')
    bars(k, x, glazed.low, 1.16)
  })
  b.wall(step, court, (w) => {
    const holes = floors
      .slice(0, 2)
      .map(({ low, top }): Opening => ({ x: w / 2, w: slim, low: Math.max(low, 0.6), top }))
    b.skin(w, b.foot(step, court), head, holes, step[0])
    for (const o of holes) sash(k, o, 1)
  })
  // Roof across the link. V runs from the street to the court.
  // None of the four walls is quite square to the next, so U and V are shares of their length.
  const depth = apart(court, end)
  const ridge = Math.min(9.3, knee + 0.42 * (depth / 2 - 0.5))
  const place = (u: number, v: number, y: number): Point => {
    const [m, n] = [
      add(start, [end[0] - start[0], end[1] - start[1]], u),
      add(step, [court[0] - step[0], court[1] - step[1]], u),
    ]
    const [x, z] = add(m, [n[0] - m[0], n[1] - m[1]], v / depth)
    return [x, y, -z]
  }
  const line: Vec2[] = [
    [-0.06, head],
    [0.44, knee],
    [depth / 2, ridge],
    [depth - 0.44, knee],
    [depth + 0.06, head],
  ]
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    const [m, n, o, r] = [place(-0.8, ...p), place(1.01, ...p), place(1.01, ...q), place(-0.8, ...q)]
    const paint = i === 1 || i === 4 ? steep : slates
    slope(k, [m, n, o], paint)
    slope(k, [m, o, r], paint)
  }
  const [a, z] = [place(-0.4, depth / 2, ridge), place(1, depth / 2, ridge)]
  k.rod(...a, ...z, 0.07, '#5b5955', 6)
  // Coping over the wall to the houses, and the gable which closes the link.
  b.wall(court, end, (w, at) => {
    const tops = line.map(([v, y]): Vec2 => [at(w - (v * w) / depth), y]).sort((m, n) => m[0] - n[0])
    face(
      k,
      [
        [0, 5, -0.01],
        [w, 5, -0.01],
        ...tops
          .slice()
          .reverse()
          .map(([x, y]): Point => [x, y - 0.02, -0.01]),
      ],
      buff,
      [[0, 5], [w, 5], ...tops.slice().reverse()]
    )
  })
  for (const [p, q] of [
    [end, start],
    [step, court],
  ])
    b.wall(p, q, (w) => {
      k.box(w / 2, head - 0.03, 0.07, w, 0.1, 0.12, lead)
      dormer(k, w / 2, 6.72)
    })
}

/** Yard in front of the walls: paving, a kerb of dark bricks and black railings. */
function yard(b: Block) {
  const { k, plan } = b
  if (!b.street) return
  const { door, party, near, far, rails } = plan
  const [first, second] = rails
  const paved = (points: Vec2[], finish: string) =>
    terrain(k, () =>
      k.convexGround(
        anticlockwise(points).map(([x, y]): Vec2 => [x, -y]),
        -0.012,
        finish
      )
    )
  const slabs = 'flags:#c3bba9'
  const [, , a, z] = second
  const last = second[4]
  const o = outOf(towards(door, party), plan.turned)
  const corner = add(door, o, 1.1)
  paved([party, first[1], corner, door], slabs)
  paved([door, corner, a, z, near], slabs)
  const s = outOf(towards(far, near), plan.turned)
  const reach = dot([last[0] - far[0], last[1] - far[1]], s)
  paved([near, add(near, s, reach), last, add(last, s, -reach)], slabs)
  if (plan.cream) {
    // Slabs from the gate of the link to the footway. The yard ends at the corner of the block, as on
    // the Ordnance Survey extract.
    const [start, end] = plan.rest.slice(-2).reverse()
    const out = (m: Vec2) => add(m, s, reach - dot([m[0] - far[0], m[1] - far[1]], s))
    paved([end, start, out(start), out(end)], slabs)
  }
  terrain(k, () => {
    for (const line of rails)
      line.slice(1).forEach((q, i) => {
        const p = line[i],
          l = apart(p, q)
        if (l < 0.1) return
        const n = Math.max(1, Math.round(l / 2.1)),
          d = towards(p, q)
        for (let j = 0; j < n; j++) {
          const m = add(p, d, (l * (j + 0.5)) / n),
            w = l / n
          rigid(k, k.ground(m[0], -m[1]), () =>
            k.at(m[0], 0, -m[1], Math.atan2(d[1], d[0]), () => rail(k, w, j === n - 1))
          )
        }
      })
  })
}
/** Satellite dish on the south wall of 98 to 104, seen on 3 April 2026. */
function dish(b: Block) {
  const { far, rest } = b.plan
  b.wall(rest.at(-1)!, far, (w, at) => {
    const x = at(w - 0.5)
    b.k.box(x, 6.75, 0.16, 0.04, 0.04, 0.32, '#8c8f90')
    b.k.ball(x, 6.92, 0.34, 0.4, 0.4, 0.05, '#d3d2ca')
    b.k.rod(x, 6.6, 0.3, x, 6.62, 0.75, 0.015, '#8c8f90', 5)
  })
}

export function paintCorner(k: Kit, site: Feature) {
  const plan = corners().get(site.id)
  if (!plan) return false
  const b = new Block(k, plan, site),
    r = roofs(plan)
  const { far, near, door, party, back, inner } = plan
  const w = apart(door, party),
    three = (bay: (floor: number) => Bay[]) => [0, 1, 2].map(bay)
  // From the turret: door with narrow sashes over it, then the triple windows.
  front(
    b,
    door,
    party,
    three((i) => [
      { at: doorAt, kind: i ? 'slim' : 'door' },
      { at: w - 1.87, kind: plan.cream && i === 1 ? 'french' : 'triple', relief: true },
    ])
  )
  const main = plan.cream ? apart(far, near) : apart(meet(inner, r.wing.d, far, r.beside.d), near)
  const long = apart(far, near)
  front(
    b,
    far,
    near,
    three(() => [
      { at: long - doorAt, kind: 'slim' },
      { at: long - main + 1.87, kind: 'triple' },
      ...(plan.cream ? [] : ([{ at: 1.95, kind: 'sash' }] satisfies Bay[])),
    ])
  )
  turret(b)
  garden(b, r)
  // Side towards the houses: brick or render below, slates above their roof.
  b.wall(party, back, (l) => panel(k, 0, l, b.foot(party, back), 5.4, 0, b.walls))
  b.wall(party, back, (l) => panel(k, 0, l, 5.4, soffitAt, 0, hung))
  if (plan.cream) link(b, r)
  else endWing(b, r)

  for (const { ring, plane, paint } of r.list)
    if (ring.length > 2)
      slope(
        k,
        ring.map((p) => lift(plane, p)),
        paint
      )
  hips(k, r, plan.cream ? undefined : r.main[3])
  // Boxed eaves all round, broken only by the pediment.
  const [p, q] = [cross(r.houses, r.bay, over, r.gable), cross(r.wing, r.bay, over, r.gable)]
  const wall = [party, door, ...plan.turret.slice().reverse(), near]
  // The turret is listed from the other wall, so take its sides in turn.
  const faces = r.faces.slice().reverse()
  const edge = [
    p,
    cross(r.houses, r.front),
    cross(r.front, r.corner),
    cross(r.corner, faces[0]),
    ...faces.slice(1).map((f, i) => cross(faces[i], f)),
    cross(faces[4], r.corner),
    cross(r.corner, r.beside),
  ]
  const walls: Vec2[] = [back, ...wall]
  const turnedRound = (points: Vec2[]) => points.slice().reverse()
  if (plan.cream) {
    walls.push(far, inner)
    edge.push(cross(r.beside, r.wing), q)
  } else {
    walls.push(far)
    edge.push(add(far, r.beside.out, over))
    const v = meet(inner, r.wing.d, far, r.beside.d)
    eaves(b, [inner, v], [q, cross(r.beside, r.wing)])
  }
  eaves(b, turnedRound(walls), turnedRound(edge))

  // The stack stands where the slopes meet.
  const peak = r.list
    .slice(0, 5)
    .flatMap(({ ring, plane }) => ring.map((m) => lift(plane, m)))
    .reduce((m, n) => (n[1] > m[1] ? n : m))
  const north = Math.abs(r.front.d[1]) > Math.abs(r.beside.d[1]) ? r.front.d : r.beside.d
  stack(k, [peak[0], -peak[2]], peak[1] - 0.55, peak[1] + 1.02, north)
  if (site.id === 'w884149334') dish(b)
  yard(b)

  // Sight lines use the same roof.
  if (b.street)
    roofProfiles.set(site, (x, z) => {
      const m: Vec2 = [x, -z]
      const top = Math.min(...r.main.map((plane) => heightAt(plane, m)))
      return b.level + Math.max(9, Math.min(10.7, top))
    })
  return true
}

/** One block for the list of models. The view is as in `BuildingDetail`. */
export const cornerBlock = (id: string, name: string, view: BuildingDetail['view']): BuildingDetail => ({
  id,
  name,
  view,
  wall: 'gault:#cbb483',
  roof: 'slate:#6b6a68',
  eaves: soffitAt,
  roofRise: 3,
  mass: paintCorner,
})
