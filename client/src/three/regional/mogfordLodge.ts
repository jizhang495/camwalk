import type { Feature, Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { elevation, opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { joinery } from './maltingHouse'
import { archLine, stack } from './maltingLaneParts'
import { footway, privet, rooted } from './newnhamHouseGarden'
import { brickwork, curtained, downpipe, iron, slab, wallAlong, white } from './newnhamHouseParts'
import {
  gateHigh,
  gateOut,
  gateThick,
  hedgeDeep,
  hedgeHigh,
  hedgeOut,
  lodge,
  lodgeGates,
  lodgeHedges,
  lodgeLong,
  lodgePorch,
  lodgeShrub,
  northWall,
  roadHigh,
  shortWall,
  wallThick,
  yews,
} from './newnhamHousePlan'
import { bush, climber, evergreen, hedge as clipped, laurel, yewClump } from './newnhamPlanting'
import { pave } from './placeParts'

// Mogford Lodge, Newnham Road, called Ashton House until 2023. Grade II, entry 1346213:
// "Probably C18, refronted early C19 in the Gothic style."
// https://britishlistedbuildings.co.uk/101346213-ashton-house-cambridge-newnham-ward
// Views, both CC BY-SA 2.0 on Geograph: 783129 (14 April 2008) and 5560743 (5 October 2017).
// Roof levels follow the 1 m laser survey. The back and the rear wing were not found in any
// photograph, so their openings are estimates.
const render = coat('render:#dbe4cf'),
  returns = coat('render:#d2dbc6'),
  tiles = coat('plain:#615745'),
  back = coat('plain:#695c4a'),
  brick = 'stock:#c3beac',
  green = '#d6dfca',
  york = 'portland:#dcd8ca',
  grey = 'enamel:#7c8178',
  dark = 'enamel:#39403c',
  clay = 'matte:#ad6a4e'

const deep = 5.62,
  front = 5.84,
  rear = 4.95,
  ridge = { t: 2.6, y: 7.95 },
  /** Rear wing: from the front gable line to its west end. */
  wing = { from: 6.75, to: 12.45, end: 11.18, eaves: 4.95, ridge: 7.65 }
/** Metres from the south corner, behind the front, and height. */
const at = (s: number, t: number, y: number): Point => {
  const [x, z] = lodge(s, -t)
  return [x, y, z]
}
const line = (a: Vec2, b: Vec2): [Vec2, Vec2] => [lodge(a[0], -a[1]), lodge(b[0], -b[1])]

/** Three-light casement in a flat white surround with a moulding over its head. */
function casement(k: Kit, o: Opening, closed: number) {
  joinery(k, o, { cols: 3, rows: 3, posts: 2, frame: 0.07 })
  if (closed)
    for (const i of closed > 0.5 ? [-1, 0, 1] : [-1, 1])
      k.box(o.x + (i * (o.w - 0.14)) / 3, (o.sill + o.head) / 2, 0.028 - o.depth, (o.w - 0.14) / 3 - 0.08, o.head - o.sill - 0.12, 0.006, 'glass:#b4bab6') // prettier-ignore
  for (const s of [-1, 1])
    k.box(o.x + s * (o.w / 2 + 0.065), (o.sill + o.head) / 2, 0.015, 0.13, o.head - o.sill + 0.04, 0.05, white)
  k.box(o.x, o.head + 0.075, 0.015, o.w + 0.26, 0.13, 0.05, white)
  k.box(o.x, o.head + 0.16, 0.04, o.w + 0.36, 0.05, 0.1, white)
  k.box(o.x, o.sill - 0.05, 0.01, o.w + 0.34, 0.1, 0.16, white)
}

function streetFront(k: Kit, site: Feature) {
  elevation(k, site, lodge(0, 0), lodge(lodgeLong, 0), (w, base) => {
    const u = (s: number) => s - w / 2,
      bays = [3.04, 6.52, 10.02]
    const upper = bays.map((s) => opening(u(s), 1.28, 3.76, 5.06, 0.08)),
      lower = [bays[0], bays[2]].map((s) => opening(u(s), 1.28, 1.02, 2.5, 0.08))
    brickwork(k, w, base, [[front, render]], [...upper, ...lower])
    upper.forEach((o, i) => casement(k, o, [0.8, 0.3, 0][i]))
    lower.forEach((o, i) => casement(k, o, i ? 0.3 : 0.8))
    // Lead over the wall head, where the front hides the gutter.
    k.box(0, front + 0.02, -0.1, w + 0.1, 0.1, 0.34, 'metal:#7c8387')
    // The party wall stands through the roof under a white coping, with a pipe below it.
    downpipe(k, u(8.4), base + 0.1, front, white, 0.05)
    k.box(u(8.4), front - 0.05, 0.1, 0.2, 0.24, 0.2, white)
    k.box(u(8.02), 4.72, 0.006, 0.27, 0.42, 0.012, '#bcc2ae')
    k.box(u(7.78), 4.08, 0.05, 0.3, 0.2, 0.1, white)
    k.rod(-w / 2 + 0.2, base + 0.2, 0.07, -w / 2 + 0.2, front - 0.1, 0.07, 0.035, green, 6)
  })
  dormers(k, site)
}
/** Grey door with six panels below a plain white head. */
function panelled(k: Kit, o: Opening) {
  const z = -o.depth
  k.box(o.x, (o.sill + o.head) / 2, z + 0.02, o.w - 0.12, o.head - o.sill - 0.06, 0.05, grey)
  for (const s of [-1, 1]) {
    k.box(o.x + s * (o.w / 2 - 0.035), (o.sill + o.head) / 2, z + 0.06, 0.07, o.head - o.sill, 0.12, white)
    for (const [y, h] of [
      [0.42, 0.56],
      [1.16, 0.62],
      [1.74, 0.3],
    ])
      k.box(o.x + s * 0.2, o.sill + y, z + 0.05, 0.29, h, 0.014, 'enamel:#8d9288')
  }
  k.box(o.x, o.head - 0.035, z + 0.06, o.w, 0.07, 0.12, white)
  k.box(o.x, o.sill + 0.79, z + 0.056, 0.24, 0.05, 0.02, 'metal:#b79a55')
  k.ball(o.x + 0.36, o.sill + 1, z + 0.075, 0.03, 0.03, 0.03, 'metal:#b79a55')
}

const pitch = (ridge.y - 5.62) / (ridge.t - 0.22)
/** Lead boxes with a flat top, close behind the wall head. */
function dormers(k: Kit, site: Feature) {
  const sill = front + 0.1,
    head = 6.86,
    face = 0.34,
    top = head + 0.1
  const behind = 0.22 + (top - 5.62) / pitch
  for (const [i, s] of [3.32, 6.52, 9.74].entries())
    elevation(k, site, lodge(s - 0.5, -face), lodge(s + 0.5, -face), () => {
      const long = behind - face + 0.1
      k.box(0, (sill + top) / 2 - 0.12, -long / 2 - 0.05, 0.98, top - sill + 0.2, long, 'metal:#83898c')
      k.box(0, top + 0.03, -long / 2 + 0.06, 1.16, 0.06, long + 0.3, 'metal:#777e82')
      const o = opening(0, 0.9, sill, head, 0)
      k.at(0, 0, -0.045, 0, () => {
        joinery(k, o, { cols: 2, rows: 3, posts: 1, frame: 0.07 })
        if (i < 2) for (const t of i ? [-1] : [-1, 1]) k.box(t * 0.2, (sill + head) / 2, 0.028, 0.3, head - sill - 0.14, 0.006, 'glass:#b4bab6') // prettier-ignore
      })
      k.box(0, sill - 0.03, 0.06, 1, 0.06, 0.12, white)
      k.box(0, head + 0.05, 0.05, 1.02, 0.1, 0.08, white)
    })
}

/** End wall of the front range, `towards` -1 for the south and 1 for the north. */
function endWall(k: Kit, site: Feature, s: number, towards: -1 | 1) {
  const [a, b] = towards < 0 ? line([s, deep], [s, 0]) : line([s, 0], [s, deep])
  elevation(k, site, a, b, (w, base) => {
    // Distance behind the front, in the space of this wall.
    const x = (t: number) => (towards < 0 ? w / 2 - t : t - w / 2)
    const ring: Point[] = [
      [x(0), base, 0],
      [x(0), front + 0.02, 0],
      [x(ridge.t), ridge.y + 0.05, 0],
      [x(deep), rear, 0],
      [x(deep), base, 0],
    ]
    const foot: Point[] = towards < 0 ? [ring[4], ring[0], ring[1], ring[2], ring[3]] : [ring[0], ring[4], ring[3], ring[2], ring[1]] // prettier-ignore
    slab(k, foot, returns, [0, 0, 1], base)
    downpipe(k, x(0.3), base + 0.1, front - 0.2, green, 0.04)
    // Tiles are bedded in mortar along the edge.
    for (const [t0, y0, t1, y1] of [
      [0.1, 5.6, ridge.t, ridge.y],
      [deep + 0.1, rear, ridge.t, ridge.y],
    ]) {
      const [p, q] = [x(t0), x(t1)]
      k.box((p + q) / 2, (y0 + y1) / 2 + 0.06, 0.02, Math.hypot(q - p, y1 - y0) + 0.06, 0.09, 0.1, 'portland:#a9a795', 0, 0, Math.atan2(y1 - y0, q - p)) // prettier-ignore
    }
  })
}

function backs(k: Kit, site: Feature) {
  const wall = (
    a: Vec2,
    b: Vec2,
    high: number,
    holes: [d: number, w: number, sill: number, head: number][],
    door = -1
  ) =>
    elevation(k, site, ...line(a, b), (w, base) => {
      const cut = holes.map(([d, wide, sill, head]) => opening(d - w / 2, wide, sill, head, 0.09))
      brickwork(k, w, base, [[high, returns]], cut)
      cut.forEach((o, i) => {
        if (i === door) return panelled(k, o)
        curtained(k, o, 3, 4, i % 2 ? 0.8 : 0.35, 0.07)
        k.box(o.x, o.sill - 0.04, 0, o.w + 0.12, 0.09, 0.2, white)
      })
    })
  // Back of the front range south of the wing, then the wing itself.
  wall([wing.from, deep], [0, deep], rear, [
    [1.5, 1, 1, 2.4],
    [4.6, 1, 1, 2.4],
    [1.5, 1, 3.3, 4.5],
    [4.6, 1, 3.3, 4.5],
  ])
  wall([lodgeLong, deep], [wing.to, deep], rear, [])
  wall([wing.to, deep], [wing.to, wing.end], wing.eaves, [
    [1.4, 0.95, 1, 2.3],
    [4, 0.95, 1, 2.3],
    [2.7, 0.95, 3.3, 4.5],
  ])
  wall(
    [wing.from, wing.end],
    [wing.from, deep],
    wing.eaves,
    [
      [1.5, 0.95, 0.12, 2.2],
      [4, 1, 1, 2.4],
      [1.5, 1, 3.3, 4.5],
      [4, 1, 3.3, 4.5],
    ],
    0
  )
  elevation(k, site, ...line([wing.to, wing.end], [wing.from, wing.end]), (w, base) => {
    const holes = [opening(0, 1.1, 1, 2.4, 0.09), opening(0, 1.1, 3.4, 4.6, 0.09)]
    brickwork(k, w, base, [[wing.eaves, returns]], holes)
    for (const o of holes) {
      curtained(k, o, 3, 4, 0.5, 0.07)
      k.box(o.x, o.sill - 0.04, 0, o.w + 0.12, 0.09, 0.2, white)
    }
    slab(k, [[-w / 2, wing.eaves, 0], [w / 2, wing.eaves, 0], [0, wing.ridge, 0]], returns, [0, 0, 1], wing.eaves) // prettier-ignore
  })
}

function roofs(k: Kit) {
  const [s0, s1] = [-0.06, lodgeLong + 0.06],
    peak = ridge.y
  slab(k, [at(s0, 0.22, 5.62), at(s1, 0.22, 5.62), at(s1, ridge.t, peak), at(s0, ridge.t, peak)], tiles, [0.9, 1, -0.4]) // prettier-ignore
  const fall = (peak - rear) / (deep - ridge.t),
    out = deep + 0.28,
    foot = rear - 0.28 * fall
  slab(k, [at(s0, out, foot), at(s1, out, foot), at(s1, ridge.t, peak), at(s0, ridge.t, peak)], back, [-0.9, 1, 0.4]) // prettier-ignore
  for (let s = s0; s < s1 - 0.1; s += 0.36)
    k.rod(...at(s, ridge.t, peak + 0.02), ...at(Math.min(s1, s + 0.34), ridge.t, peak + 0.02), 0.085, 'matte:#5d5142', 7) // prettier-ignore
  // Coping of the party wall, down the front slope.
  k.rod(...at(8.4, 0.12, front + 0.06), ...at(8.4, ridge.t, peak + 0.12), 0.075, white, 6)
  k.rod(...at(s0, out + 0.05, foot + 0.02), ...at(wing.from - 0.3, out + 0.05, foot + 0.02), 0.06, iron, 6)

  // The wing meets the back slope of the front range below its ridge.
  const axis = (wing.from + wing.to) / 2,
    half = axis - wing.from,
    slope = (wing.ridge - wing.eaves) / half,
    over = 0.28,
    low = wing.eaves - over * slope,
    end = wing.end + 0.12
  const meet = (y: number) => ridge.t + (peak - y) / fall - 0.05
  for (const side of [-1, 1]) {
    const eave = axis + side * (half + over)
    slab(
      k,
      [
        at(eave, end, low),
        at(eave, Math.min(meet(low), out), low),
        at(axis, meet(wing.ridge), wing.ridge),
        at(axis, end, wing.ridge),
      ],
      back,
      [-side * 0.42, 1, -side * 0.9]
    )
    k.rod(
      ...at(eave + side * 0.05, out, low + 0.03),
      ...at(eave + side * 0.05, end, low + 0.03),
      0.055,
      iron,
      6
    )
    // Boards along the west gable.
    const [p, q] = [at(eave, end, low + 0.02), at(axis, end, wing.ridge + 0.02)]
    k.rod(...p, ...q, 0.05, white, 4)
  }
  k.rod(
    ...at(axis, meet(wing.ridge), wing.ridge + 0.02),
    ...at(axis, end, wing.ridge + 0.02),
    0.08,
    'matte:#5d5142',
    7
  )
}

function chimneys(k: Kit) {
  const yaw = Math.atan2(at(0, 0, 0)[2] - at(1, 0, 0)[2], at(1, 0, 0)[0] - at(0, 0, 0)[0])
  const put = (s: number, t: number, size: Vec2, low: number, top: number, pots: [number, string][]) => {
    const [x, , z] = at(s, t, 0)
    k.at(x, 0, z, yaw, () => stack(k, [0, 0], size, [low, top], brick, pots))
  }
  put(0.42, 2.75, [0.78, 1.15], 6.3, 9.45, [[0.36, clay]])
  put(12.5, 2.6, [0.66, 0.66], 6.6, 8.75, [
    [0.5, clay],
    [0.5, clay],
  ])
  put(9.6, 9.9, [0.66, 0.9], 6.2, 8.6, [[0.4, clay]])
}

/**
 * Porch almost on the line of the hedge: a wide low arch with the door close behind it, a plain
 * frieze and a mossy roof in two steps.
 */
function porch(k: Kit, site: Feature) {
  const { s, half, out } = lodgePorch,
    high = 2.86,
    set = 0.26
  elevation(k, site, lodge(s - half, out), lodge(s + half, out), (w, base, grade) => {
    const g = grade(0),
      o = opening(0, 1.8, base + 0.01, g + 2.4, set),
      rise = 0.24
    brickwork(k, w, base, [[high, render]], [o])
    const curve = archLine(o, rise, false)
    for (let i = 1; i < curve.length; i++) {
      const [[l, a], [r, b]] = [curve[i - 1], curve[i]]
      slab(k, [[l, a, 0], [r, b, 0], [r, o.head, 0], [l, o.head, 0]], render, [0, 0, 1], a) // prettier-ignore
      slab(k, [[l, a, 0], [r, b, 0], [r, b, -set], [l, a, -set]], returns, [0, -1, 0]) // prettier-ignore
    }
    k.at(0, 0, -set, 0, () => {
      const door = opening(0, 1.02, g + 0.14, g + 2.23, 0.06)
      brickwork(k, o.w + 0.02, base, [[o.head, returns]], [door])
      panelled(k, door)
      for (const t of [-1, 1]) k.box(t * 0.53, g + 1.15, 0.02, 0.09, 2.2, 0.05, white)
      k.box(0, g + 2.27, 0.02, 1.15, 0.08, 0.05, white)
      k.box(-0.02, g + 2.345, 0.008, 0.28, 0.05, 0.016, dark)
      k.box(0, g + 0.02, set / 2 + 0.1, 1.24, 0.22, set + 0.32, 'portland:#a99a88')
    })
    k.box(0, high - 0.27, 0.012, w + 0.02, 0.035, 0.03, green)
    // Cornice on three sides, then slabs that are green with moss.
    k.box(0, high - 0.02, -out / 2 + 0.03, w + 0.12, 0.08, out + 0.1, green)
    k.box(0, high + 0.065, -out / 2 + 0.07, w + 0.3, 0.1, out + 0.2, green)
    k.box(0, high + 0.135, -out / 2 + 0.08, w + 0.36, 0.05, out + 0.22, 'matte:#a9ae88')
    k.box(0, high + 0.18, -out / 2 - 0.04, w + 0.2, 0.06, out, 'matte:#9ba279')
    k.box(0, high + 0.235, -out / 2 - 0.2, w + 0.06, 0.06, out - 0.34, 'matte:#a6ab84')
  })
  for (const t of [-1, 1] as const) {
    const [a, b] =
      t < 0 ? [lodge(s - half, 0), lodge(s - half, out)] : [lodge(s + half, out), lodge(s + half, 0)]
    elevation(k, site, a, b, (w, base) => brickwork(k, w, base, [[high, returns]]))
  }
}

function frontGarden(k: Kit, site: Feature) {
  const r = rng(733)
  for (const [i, [a, b]] of lodgeHedges.entries()) {
    clipped(k, lodge(b, hedgeOut), lodge(a, hedgeOut), hedgeHigh, hedgeDeep, privet, 'grass:#93b45c')
    // The face to the pavement is close and leafy.
    elevation(
      k,
      site,
      lodge(a, hedgeOut + hedgeDeep / 2),
      lodge(b, hedgeOut + hedgeDeep / 2),
      (w, _, grade) => {
        const g = grade(0)
        climber(k, 61 + i, [-w / 2, w / 2], () => g + hedgeHigh - 0.02, [], privet, { density: 64, size: 0.25, foot: g + 0.28 }) // prettier-ignore
      }
    )
    // Older growth rises over the hedge at both ends of the house.
    bush(k, r, ...lodge(i ? 11.9 : 1.35, 0.72), i ? 1.4 : 1.7, i ? 3.1 : 3.4, laurel)
    // Stone kerb at the foot of the hedge.
    elevation(
      k,
      site,
      lodge(a, gateOut + 0.12),
      lodge(b + (i ? 0 : 0.02), gateOut + 0.12),
      (w, base, grade) => {
        const g = (grade(-w / 2) + grade(w / 2)) / 2
        k.box(0, (g + 0.26 + base) / 2 - 0.05, 0, w, g + 0.36 - base, 0.2, 'matte:#c5beac')
      }
    )
  }
  // Green walls with a dark door at each end.
  lodgeGates.forEach(({ from, to, door: s }, i) =>
    elevation(k, site, lodge(from, gateOut), lodge(to, gateOut), (w, base, grade) => {
      const x = s - from - w / 2,
        g = grade(x),
        top = g + gateHigh,
        o = opening(x, 0.86, g + 0.06, g + 1.98, 0.14)
      brickwork(k, w, base, [[top, render]], [o])
      for (const t of [-1, 1]) {
        const e = (t * w) / 2
        slab(k, [[e, base, 0], [e, base, -gateThick], [e, top, -gateThick], [e, top, 0]], returns, [t, 0, 0], base) // prettier-ignore
        k.box(x + t * 0.47, (o.sill + o.head) / 2, 0.012, 0.08, o.head - o.sill + 0.06, 0.03, white)
      }
      slab(k, [[w / 2, base, -gateThick], [-w / 2, base, -gateThick], [-w / 2, top, -gateThick], [w / 2, top, -gateThick]], returns, [0, 0, -1], base) // prettier-ignore
      k.box(x, o.head + 0.05, 0.012, 1.02, 0.09, 0.03, white)
      k.box(x, (o.sill + o.head) / 2, -0.12, o.w, o.head - o.sill, 0.05, dark)
      for (const y of [0.5, 1.4]) k.box(x, o.sill + y, -0.092, 0.6, 0.66, 0.012, 'enamel:#454d48')
      if (!i) k.box(x, o.sill + 1.62, -0.082, 0.52, 0.09, 0.012, '#dfe0d6')
      k.box(0, top + 0.04, -gateThick / 2, w + 0.1, 0.1, gateThick + 0.12, i ? york : green)
      k.box(x, g + 0.012, 0.05, 1, 0.12, 0.4, york)
    })
  )
  wallAlong(k, site, shortWall, roadHigh, wallThick, coat('gault:#a59b86'), { cap: 'round' })
  wallAlong(k, site, northWall, roadHigh, wallThick, coat('gault:#a59b86'), { cap: 'stone' })
  // The pavement is wide here. Flags run on from the kerbside paving to the hedge.
  const [p, q] = [lodge(-1.05, gateOut), lodge(13.9, gateOut)],
    near = (v: Vec2, d: number): Vec2 => [v[0] + 0.932 * d, v[1] - 0.362 * d]
  pave(k, [near(p, -0.1), near(q, -0.1), near(q, 5.2), near(p, 4)], 0.02, flags)
  footway(k, northWall, [4.7, 4.6, 4.4, 4.2], 0.1, flags)
  yewClump(k, yews.slice(0, 3))
  rooted(k, r, ...lodgeShrub, evergreen)
}
const flags = 'flags:#c3bba9'

export function mogfordLodge(k: Kit, site: Feature) {
  streetFront(k, site)
  endWall(k, site, 0, -1)
  endWall(k, site, lodgeLong, 1)
  backs(k, site)
  roofs(k)
  chimneys(k)
  porch(k, site)
  if (k.scope === 'district') frontGarden(k, site)
}
