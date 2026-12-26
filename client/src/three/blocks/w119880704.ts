import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { type Kit, terrain } from '../kit'
import {
  apron,
  arcade,
  both,
  brown,
  cap,
  casement,
  course,
  crown,
  deck,
  dormer,
  type Dormer,
  downpipe,
  dress,
  frame,
  gutter,
  hipped,
  iron,
  lantern,
  light,
  type Light,
  orange,
  panel,
  parapet,
  paving,
  pierced,
  quad,
  ripe,
  shaft,
  side,
  slotted,
  type Slope,
  steel,
  stepAt,
  stoneDoor,
  tile,
  wallLantern,
  zinc,
} from '../regional/annsCourt'
import {
  arcadeBack,
  arch,
  archAt,
  bollards,
  east,
  eastArches,
  garden,
  gardenWidth,
  pavilionNorth,
  way,
} from '../regional/annsCourtPlan'
import { headLine } from '../regional/selwynStone'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Ann's Court at Selwyn College: the east range with staircases O and P, now
// the Christopher Dobson Building, the stair tower and the pavilion towards the
// garden. Porphyrios Associates with CMC Architects, 2003 to 2005. The court
// side follows the view of 26 September 2005, the garden front one of 9 April
// 2022. The east side was seen only from above, so its windows repeat the west.
// https://cambridge2000.com/cambridge2000/html/2005/P92617401.html
// https://commons.wikimedia.org/wiki/File:Ann%27s_Court,_Selwyn_College.jpg
// https://www.sel.cam.ac.uk/alumni/anns-court-north
const [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11] = east
const pale = 'portland:#dedace'

const leads = 10,
  top = 10.9,
  roof: Slope = { foot: 0.62, low: leads, top: 3.8, high: 14.45 }
const attic: Dormer = {
  w: 2.1,
  glazed: 1.6,
  lights: 3,
  low: leads,
  sill: 10.85,
  head: 11.8,
  eave: 12.25,
  apex: 12.95,
  timber: ripe,
}
const pitchOf = 4.88,
  bays = Array.from({ length: 6 }, (_, i) => 2.7 + i * pitchOf)
const rows = [0.75, 3.95, 7]

/** Three pale stone lights with dark casements, flush in the brick. */
const triple = (x: number, sill: number, w = 1.95): Light => light(x, w, sill, sill + 1.75, 0, 0.16)
function stoneLights(k: Kit, o: Light, lights: number) {
  frame(k, o, 0.2, 0.18, 0.025)
  casement(k, o, lights, [], pale, steel, 1)
}

/** Bands, parapet and balusters shared by the long fronts. */
function rangeTop(k: Kit, w: number, xs: number[]) {
  course(k, -w / 2, w / 2, 9.05, 9.18, 0.09)
  course(k, -w / 2, w / 2, 9.5, 9.72, 0.2)
  const gaps = xs.map((x) => ({ x, w: 2.1 }))
  parapet(k, -w / 2, w / 2, leads, top, orange, gaps)
  for (const x of xs) slotted(k, x, 2.1, leads, top + 0.02)
  return gaps.map((g): Light => light(g.x, g.w + 0.016, leads + 0.02, top - 0.09, 0, 0.34, orange))
}

function court(k: Kit, w: number, base: number, level: number) {
  const xs = bays.map((b) => b - w / 2)
  const lights: Light[] = []
  const add = (o: Light, n: number) => {
    lights.push(o)
    stoneLights(k, o, n)
  }
  const last = xs[5]
  xs.forEach((x, i) => {
    add(triple(x, rows[2]), 3)
    if (i < 5) add(triple(x, rows[1]), 3)
    if (i !== 1 && i < 5) add(triple(x, rows[0]), 3)
  })
  // The last bay lights a stair: one broad and one narrow window, and the door below.
  add(triple(last - 0.5, rows[1], 1.25), 2)
  add(triple(last + 1, rows[1], 0.62), 1)
  add(triple(last - 0.95, rows[0], 0.62), 1)
  const doors = [xs[1], last + 1.12].map((x): Light => light(x, 1.14, base, 2.55, 0, 1.2, orange))
  for (const o of doors) {
    stoneDoor(k, o, 0.3, 3.5, stepAt(k, p8, p9, o.x, level), orange)
    wallLantern(k, o.x - 1.35, 2.98)
  }
  // The brick stands just behind the stone of the door cases.
  const cut = doors.map((o): Light => ({ ...o, w: o.w + 0.016, spring: o.spring + 0.008 }))
  pierced(k, -w / 2, w / 2, base, top, orange, [...lights, ...cut, ...rangeTop(k, w, xs)])
  const stops = [-w / 2, ...doors.flatMap((o) => [o.x - 0.88, o.x + 0.88]), w / 2]
  for (let i = 0; i < stops.length; i += 2) {
    course(k, stops[i], stops[i + 1], 0.4, 0.55, 0.09)
    course(k, stops[i], stops[i + 1], 2.7, 2.83, 0.08)
  }
  for (const i of [0, 2, 4]) downpipe(k, xs[i] + pitchOf / 2, 9.05, base, [2.76, 0.48])
  for (const x of xs) dormer(k, x, attic, roof)
}

function lane(k: Kit, w: number, base: number) {
  const xs = bays.map((b) => w / 2 - b).reverse()
  const lights = xs.flatMap((x) => rows.map((sill) => triple(x, sill)))
  for (const o of lights) stoneLights(k, o, 3)
  pierced(k, -w / 2, w / 2, base, top, orange, [...lights, ...rangeTop(k, w, xs)])
  course(k, -w / 2, w / 2, 0.4, 0.55, 0.09)
  course(k, -w / 2, w / 2, 2.7, 2.83, 0.08)
  for (const i of [1, 3, 5]) downpipe(k, xs[i] - pitchOf / 2, 9.05, base, [2.76, 0.48])
  // Two more dormers stand behind the broader south end.
  for (const x of [xs[0] - 2 * pitchOf, xs[0] - pitchOf, ...xs]) dormer(k, x, attic, roof)
}

/** Plain brick with the bands of the range, for the short returns. */
function plain(k: Kit, a: Vec2, b: Vec2, level: number, from: number | undefined, lights: Light[] = []) {
  side(k, a, b, level, (w, base) => {
    pierced(k, -w / 2, w / 2, from ?? base, top, orange, lights)
    for (const o of lights) stoneLights(k, o, 3)
    course(k, -w / 2, w / 2, 9.05, 9.18, 0.09)
    course(k, -w / 2, w / 2, 9.5, 9.72, 0.2)
    if (from === undefined) {
      course(k, -w / 2, w / 2, 0.4, 0.55, 0.09)
      course(k, -w / 2, w / 2, 2.7, 2.83, 0.08)
    }
    parapet(k, -w / 2, w / 2, leads, top, orange)
  })
}

function annex(k: Kit, level: number) {
  const high = 7.1,
    ring = [p7, p3, p4, p5, p6]
  const wall = (a: Vec2, b: Vec2, xs: (w: number) => Light[], n: number) =>
    side(k, a, b, level, (w, base) => {
      const lights = xs(w)
      pierced(k, -w / 2, w / 2, base, high, orange, lights)
      for (const o of lights) stoneLights(k, o, n)
      course(k, -w / 2, w / 2, 0.4, 0.55, 0.09)
      course(k, -w / 2, w / 2, 6.1, 6.3, 0.16)
      parapet(k, -w / 2, w / 2, 6.6, high, orange)
    })
  const low = (x: number, w: number, sill: number) => light(x, w, sill, sill + 1.35, 0, 0.16)
  wall(p3, p4, () => [], 1)
  wall(p4, p5, () => [low(0, 0.62, 1), low(0, 0.62, 3.95)], 1)
  wall(p5, p6, (w) => [0.2, 0.5, 0.8].flatMap((t) => [1, 3.95].map((s) => low((t - 0.5) * w, 1.3, s))), 2)
  wall(p6, p7, () => [low(0.4, 0.62, 1), low(0.4, 0.62, 3.95)], 1)
  deck(k, ring, 6.6, gutter)
  const t = hipped(k, [p7, p3, p5, p6], [0.4, 0.6, 0.6, 0.6], [2.9, 4, 2.9, 4], 6.65, 7.4, zinc, true)
  deck(k, t, 7.4, zinc)
}

/** Narrow stone hood over the stair windows, with a drop at each end. */
function label(k: Kit, o: Light) {
  const y = o.spring + 0.3
  k.box(o.x, y, 0.07, o.w + 0.72, 0.12, 0.2, dress)
  for (const s of both) k.box(o.x + s * (o.w / 2 + 0.3), y - 0.16, 0.05, 0.12, 0.26, 0.16, dress)
}

function tower(k: Kit, level: number) {
  const high = 15.4,
    edge: Vec2 = [-744, 217.72],
    [sw] = pavilionNorth,
    se: Vec2 = [-744, 227.03]
  const finish = (w: number, runs: Vec2[] = [[-w / 2, w / 2]]) => {
    for (const [l, r] of runs) course(k, l, r, 14.35, 14.55, 0.2)
    parapet(k, -w / 2, w / 2, 14.6, high, orange)
  }
  side(k, edge, p10, level, (w, base) => {
    const at = (along: number) => along + 1.8 - w / 2
    const stair = [
      light(at(1.95), 2.05, 3.8, 7, 0, 0.2),
      light(at(1.95), 2.05, 7.9, 11.1, 0, 0.2),
      light(at(1.75), 1.25, 11.9, 13.9, 0, 0.2),
    ]
    const small = [light(at(5.2), 0.66, 6.4, 8.2, 0, 0.2), light(at(5.2), 0.66, 10.6, 12.3, 0, 0.2)]
    stair.forEach((o, i) => {
      frame(k, o, 0.22, 0.18)
      casement(k, o, i < 2 ? 4 : 2, i < 2 ? [(o.sill + o.spring) / 2] : [], pale, steel)
      if (i) label(k, o)
    })
    for (const o of small) {
      frame(k, o, 0.2, 0.18)
      casement(k, o, 1, [], pale, steel)
    }
    // Doorway to the garden: a flat pointed arch in a square stone frame.
    const x = at(6.18),
      door = light(x, 1.8, base, 2.5, 0.85, 0.55)
    pierced(k, -w / 2, w / 2, base, high, orange, [...stair, ...small, light(x, 2.2, base, 3.5, 0, 0)])
    k.at(0, 0, 0.07, 0, () => {
      pierced(k, x - 1.18, x + 1.18, base, 3.75, dress, [door])
      for (const s of both) {
        k.at(x + s * 1.18, 0, -0.06, (s * Math.PI) / 2, () => panel(k, -0.06, 0.06, base, 3.75, 0, dress))
        k.box(x + s * 1.12, 1.85, 0.03, 0.1, 3.7, 0.08, dress)
        k.box(x + s * 0.97, 0.12, 0.03, 0.14, 0.5, 0.12, dress)
        k.box(x + s * 1.24, 3.5, 0.02, 0.14, 0.4, 0.16, dress)
      }
      const head = headLine({ ...door, w: 1.96, rise: 0.93 }, 5)
      for (let i = 1; i < head.length; i++) {
        const [a, p] = head[i - 1],
          [b, q] = head[i]
        k.box(
          (a + b) / 2,
          (p + q) / 2,
          0.02,
          Math.hypot(b - a, q - p) + 0.03,
          0.08,
          0.07,
          dress,
          0,
          0,
          Math.atan2(q - p, b - a)
        )
      }
      k.box(x, 3.79, 0.03, 2.62, 0.14, 0.2, dress)
    })
    for (const s of both) k.box(x + s * 1, 3.1, -0.26, 0.18, 1.2, 0.5, dress)
    course(k, at(0), x - 1.2, 0.4, 0.55, 0.09)
    course(k, x + 1.2, w / 2, 0.4, 0.55, 0.09)
    finish(w)
  })
  side(k, p10, sw, level, (w, base) => {
    pierced(k, -w / 2, w / 2, base, high, orange)
    const l = 2.1 - w / 2,
      r = 5 - w / 2
    finish(w, [
      [-w / 2, l],
      [r, w / 2],
    ])
    course(k, -w / 2, 1.38 - w / 2, 0.4, 0.55, 0.09)
    // Broad stack on brick corbels.
    k.at((l + r) / 2, 0, -0.4, 0, () => {
      shaft(k, r - l, 1.5, 13.1, 16.75, orange)
      quad(
        k,
        [(r - l) / -2, 13.1, 0.4],
        [(r - l) / 2, 13.1, 0.4],
        [(r - l) / 2, 13.1, 0.75],
        [(r - l) / -2, 13.1, 0.75],
        orange
      )
      k.box(0, 12.98, 0.5, r - l - 0.12, 0.24, 0.32, orange)
      cap(k, r - l, 1.5, 17)
      k.box(0, 17, 0, r - l - 0.5, 0.06, 1, gutter)
      for (const x of [-0.75, 0, 0.75]) k.box(x, 17.03, 0, 0.45, 0.05, 0.5, 'matte:#24201d')
    })
  })
  side(k, sw, se, level, (w) => {
    pierced(k, -w / 2, w / 2, 12, high, orange)
    finish(w)
  })
  side(k, se, edge, level, (w) => {
    pierced(k, -w / 2, w / 2, 9.8, high, orange)
    finish(w)
  })
  const ring = [edge, p10, sw, se]
  deck(k, ring, 14.6, gutter)
  const t = hipped(k, ring, [0.75, 0.75, 0.75, 0.75], [4.1, 4.1, 4.1, 4.1], 14.65, 15.55, zinc, true)
  deck(k, t, 15.55, zinc)
}

const opening = (x: number): Light => light(x, arch.wide, arch.spring, arch.spring, arch.wide / 2, arch.pier)

/** Two floors of the pavilion over its arches. */
function pavilionTop(k: Kit, w: number, xs: number[], l = -w / 2, r = w / 2) {
  const first = xs.map((x) => light(x, 1.14, 5.42, 7.7, 0, 0.26)),
    second = xs.map((x) => light(x, 1.14, 9.1, 10.5, 0, 0.22, orange))
  for (const o of first) {
    frame(k, o, 0.26, 0, 0.05)
    casement(k, o, 2, [7.15], brown, brown, 1)
  }
  for (const o of second) {
    casement(k, o, 2, [], brown, brown, 2)
    k.box(o.x, 9.05, 0.03, 1.44, 0.11, 0.22, dress)
  }
  pierced(k, l, r, 4, 12.9, orange, [...first, ...second])
  course(k, l, r, 5.02, 5.32, 0.26)
}
function pavilionEaves(k: Kit, l: number, r: number) {
  course(k, l, r, 11.72, 11.98, 0.3)
  parapet(k, l, r, 12.3, 12.9, orange)
}
/** Square stone pier with a small cap, or the impost against a brick end. */
function pier(k: Kit, x: number, base: number, w: number, whole = true) {
  const z = -arch.pier / 2
  if (whole) k.box(x, (base + arch.spring) / 2, z, w, arch.spring - base, arch.pier, dress)
  k.box(x, arch.spring - 0.12, z, w + 0.08, 0.06, arch.pier + 0.08, dress)
  k.box(x, arch.spring - 0.04, z, w + 0.16, 0.1, arch.pier + 0.16, dress)
}
/** Brick below the springing beside the first and last arch, outside, inside and at the jamb. */
function abutment(k: Kit, a: number, b: number, base: number, jamb: number) {
  panel(k, a, b, base, arch.spring, 0, orange)
  k.at(0, 0, -arch.pier, Math.PI, () => panel(k, -b, -a, base, arch.spring, 0, orange))
  const s = jamb === b ? 1 : -1
  k.at(jamb, 0, -arch.pier / 2, (s * Math.PI) / 2, () =>
    panel(k, -arch.pier / 2, arch.pier / 2, base, arch.spring, 0, orange)
  )
  pier(k, jamb - s * 0.15, base, 0.32, false)
  k.box(jamb - s * 0.15, 0.1, -arch.pier / 2, 0.34, 0.3, arch.pier + 0.04, dress)
}

function pavilion(k: Kit, level: number) {
  const [nw, ne] = pavilionNorth
  side(k, p11, p0, level, (w, base) => {
    const xs = Array.from({ length: arch.count }, (_, i) => archAt(i))
    arcade(k, -w / 2, w / 2, arch.spring, 4, xs.map(opening), 0.25, orange, {
      to: w / 2 - arch.pier,
      top: 3.75,
    })
    pavilionTop(k, w, xs)
    pavilionEaves(k, -w / 2, w / 2)
    abutment(k, -w / 2, xs[0] - arch.wide / 2, base, xs[0] - arch.wide / 2)
    abutment(k, xs[6] + arch.wide / 2, w / 2, base, xs[6] + arch.wide / 2)
    for (let i = 1; i < arch.count; i++) pier(k, (xs[i - 1] + xs[i]) / 2, base, arch.pitch - arch.wide)
    // Back wall of the arcade. The first opening is the way through to the court.
    k.at(0, 0, -arch.deep, 0, () => {
      const rooms = xs.slice(1).map((x) => light(x, 1.15, 1.25, 2.75, 0, 0.2, orange))
      for (const o of rooms) casement(k, o, 2, [], brown, brown, 3)
      const l = 0.86 - w / 2,
        r = 3.05 - w / 2
      pierced(k, l, w / 2 - 0.3, base, 3.75, orange, [light((l + r) / 2, r - l, base, 2.6, 1, 0), ...rooms])
      course(k, r, w / 2 - 0.3, 1.1, 1.24, 0.07)
    })
    // Lantern on a chain in the first arch.
    k.rod(xs[0], 3.1, -1.2, xs[0], 3.75, -1.2, 0.012, iron, 4)
    lantern(k, xs[0], 2.4, -1.2, 1.7)
  })
  side(k, p0, ne, level, (w, base) => {
    const xs = eastArches.map((a) => a - w / 2)
    arcade(k, -w / 2, w / 2, arch.spring, 4, xs.map(opening), 0.25, orange, {
      to: arch.deep - w / 2,
      top: 3.75,
    })
    pavilionTop(k, w, xs)
    pavilionEaves(k, -w / 2, w / 2)
    abutment(k, -w / 2, xs[0] - arch.wide / 2, base, xs[0] - arch.wide / 2)
    abutment(k, xs[1] + arch.wide / 2, w / 2, base, xs[1] + arch.wide / 2)
    pier(k, (xs[0] + xs[1]) / 2, base, xs[1] - xs[0] - arch.wide)
    // The second arch is blind, with a window like those of the arcade. Its wall
    // starts at the back of the arcade, which stands within the first arch.
    k.at(0, 0, -arch.pier, 0, () => {
      const o = light(xs[1], 1.15, 1.25, 2.75, 0, 0.2, orange)
      casement(k, o, 2, [], brown, brown, 3)
      pierced(k, arch.deep - w / 2, xs[1] + 1.3, base, 3.75, orange, [o])
      course(k, xs[1] - 1.1, xs[1] + 1.1, 1.1, 1.24, 0.07)
    })
  })
  side(k, ne, nw, level, (w) => {
    pierced(k, -w / 2, w / 2, 9.8, 12.9, orange)
    pavilionEaves(k, -w / 2, w / 2)
  })
  side(k, nw, p11, level, (w, base) => {
    pierced(k, -w / 2, w / 2, base, 12.9, orange)
    course(k, -w / 2, w / 2, 5.02, 5.32, 0.26)
    pavilionEaves(k, -w / 2, w / 2)
    downpipe(k, 2.8 - w / 2, 11.7, base, [5.17])
  })
  deck(
    k,
    [arcadeBack[0], garden(0.6 - gardenWidth / 2, -arch.deep), p11, p0, arcadeBack[1]],
    3.75,
    'plaster:#ddd7c8',
    true
  )
  const ring = [p11, p0, ne, nw]
  deck(k, ring, 12.3, gutter)
  const t = hipped(k, ring, [0.8, 0.8, 0.8, 0.8], [3.35, 4.2, 3.35, 4.2], 12.35, 14.2, zinc, true)
  deck(k, t, 14.2, zinc)
}

/** Brick sides and a plain vault through the tower. */
function passage(k: Kit, level: number) {
  const west = garden(0.86 - gardenWidth / 2, -arch.deep),
    spring = 2.6
  side(k, way.south[0], west, level, (w, base) => panel(k, -w / 2, w / 2, base, 3.75, 0, orange))
  side(k, west, way.north[0], level, (w, base) => panel(k, -w / 2, w / 2, base, spring, 0, orange))
  side(k, way.north[1], arcadeBack[0], level, (w, base) => panel(k, -w / 2, w / 2, base, spring, 0, orange))
  const n = 10
  const at = (a: Vec2, b: Vec2, i: number): [number, number, number] => {
    const t = (Math.PI * i) / n,
      f = (1 - Math.cos(t)) / 2
    return [a[0] + (b[0] - a[0]) * f, spring + Math.sin(t), a[1] + (b[1] - a[1]) * f]
  }
  for (let i = 0; i < n; i++)
    quad(
      k,
      at(west, arcadeBack[0], i),
      at(way.north[0], way.north[1], i),
      at(way.north[0], way.north[1], i + 1),
      at(west, arcadeBack[0], i + 1),
      'plaster:#d6cebd'
    )
}

/** Two brick shafts joined over an arched gap. */
function pairedStack(k: Kit, low: number, high: number) {
  const w = 3.3,
    d = 1.15,
    gap = light(0, 1, 14.75, 15.75, 0.5, d, orange)
  k.at(0, 0, d / 2, 0, () => pierced(k, -w / 2, w / 2, low, high - 0.3, orange, [gap]))
  k.at(0, 0, -d / 2, Math.PI, () => pierced(k, -w / 2, w / 2, low, high - 0.3, orange, [{ ...gap, depth: 0 }]))
  for (const s of both)
    k.at((s * w) / 2, 0, 0, (s * Math.PI) / 2, () => panel(k, -d / 2, d / 2, low, high - 0.3, 0, orange))
  cap(k, w, d, high)
  k.box(0, high, 0, w - 0.4, 0.06, d - 0.4, gutter)
  for (const x of [-1.15, -0.6, 0.6, 1.15]) k.box(x, high + 0.03, 0, 0.36, 0.05, 0.42, 'matte:#24201d')
}

const model: BuildingDetail = {
  id: 'w119880704',
  name: 'Ann’s Court',
  aliases: ['Christopher Dobson Building'],
  view: [-752.8, 243, -748.5, 232.4, 6],
  mass(k, building) {
    if (building.points.length !== 12) return false
    const level = foundationLevel(building)
    const [, ne] = pavilionNorth
    side(k, p8, p9, level, (w, base) => court(k, w, base, level))
    side(k, p2, p3, level, (w, base) => lane(k, w, base))
    plain(k, p3, p8, level, undefined)
    plain(
      k,
      ne,
      p1,
      level,
      undefined,
      [-2.3, 2.3].flatMap((x) => rows.map((sill) => triple(x, sill)))
    )
    plain(k, p1, p2, level, undefined)
    annex(k, level)
    pavilion(k, level)
    passage(k, level)
    tower(k, level)
    // The roof of the range runs on behind the tower to the pavilion.
    const sw: Vec2 = [-746.26, 226.95],
      se: Vec2 = [-734.78, 227.25],
      ring = [p8, sw, se, p3]
    deck(k, [p8, sw, se, p3], leads, gutter)
    deck(k, [p2, se, ne, p1], leads, gutter)
    const t = hipped(
      k,
      ring,
      [roof.foot, 0.1, roof.foot, roof.foot],
      [roof.top, 3.6, roof.top, roof.top],
      roof.low,
      roof.high,
      tile
    )
    crown(k, t, roof.high)
    const yaw = yawOf(p8, p9)
    k.at((p8[0] + p9[0]) / 2, 0, (p8[1] + p9[1]) / 2, yaw, () => {
      for (const u of [3.6, 18.5, 28.6])
        k.at(u - 15.07, 0, -5.78, Math.PI / 2, () => pairedStack(k, 13.4, 17.2))
    })
    if (k.scope !== 'building') {
      terrain(k, () => {
        apron(k, p8, p9, bays[1])
        apron(k, p8, p9, bays[5] + 1.12)
        k.convexGround([arcadeBack[0], way.south[1], p0, arcadeBack[1]], 0.025, paving)
        k.convexGround(
          [way.north[0], garden(0.86 - gardenWidth / 2, 0), way.south[1], arcadeBack[0], way.north[1]],
          0.025,
          paving
        )
      })
      for (const [x, z] of bollards) {
        const y = walkHeight(x, z) - level
        k.cyl(x, y + 0.3, z, 0.075, 0.075, 0.64, iron, 10)
        k.cyl(x, y + 0.68, z, 0.1, 0.1, 0.05, iron, 10)
        k.cyl(x, y + 0.77, z, 0.07, 0.07, 0.14, 'glass:#cfc7ae', 10)
        for (let i = 0; i < 6; i++) {
          const t = (i * Math.PI) / 3
          k.box(x + 0.085 * Math.sin(t), y + 0.77, z + 0.085 * Math.cos(t), 0.02, 0.15, 0.02, iron, 0, t)
        }
        k.cyl(x, y + 0.87, z, 0.09, 0.11, 0.06, iron, 10)
      }
    }
    return true
  },
}
export default model
