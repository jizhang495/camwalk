import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { concrete, dark, inArm, pane, roach, sheetAt, stand, steel, stone, white, yawOf } from './crippsBays'
import {
  arms,
  cloister,
  flights,
  hedge,
  hedges,
  paved,
  paving,
  pots,
  soffit,
  spot,
  type Arm,
  type ArmName,
} from './crippsPlan'

// The open cloister of the Cripps Building: paving, steps, the walls of rougher
// roach stone behind the piers, open stairs and the low beams between piers.
// The stairs and the beams follow the plan in DASH 10 (2014) and Peter Jeffery's
// view of the river end from 1970, https://www.geograph.org.uk/photo/3898152.
// Paving pattern, doors and planting positions are estimates.

const flag = 'flags:#dccbad'

type P3 = [number, number, number]
/** A piece of paving with metres of the map as its pattern, facing up. */
function slabOf(k: Kit, corners: P3[], finish: string) {
  const [a, b, c, d] = corners.map(([x, y, z]): P3 => [x, y - cloister, z])
  const uv = ([x, , z]: P3): Vec2 => [x * 0.97 + z * 0.25, z * 0.97 - x * 0.25]
  k.tri(a, b, c, finish, [uv(a), uv(b), uv(c)])
  k.tri(a, c, d, finish, [uv(a), uv(c), uv(d)])
}

/** All paving of a map building, with a stone edge below every side that is closed. */
export function cloisterFloor(k: Kit, site: string) {
  rigid(k, cloister, () => {
    for (const { site: id, steps, floor } of paved) {
      if (id !== site) continue
      const { corners } = floor
      if (!steps) {
        slabOf(k, corners, flag)
        continue
      }
      // Find the edge at the head of the flight. Its treads are level.
      const head = [0, 1, 2, 3].reduce((best, i) => {
        const high = (j: number) => corners[j % 4][1] + corners[(j + 1) % 4][1]
        return high(i) > high(best) ? i : best
      }, 0)
      const [p, q, r, s] = [0, 1, 2, 3].map((i) => corners[(head + i) % 4])
      const mid = (a: P3, b: P3, t: number): P3 => a.map((v, i) => v + (b[i] - v) * t) as P3
      const drop = p[1] - r[1],
        w = Math.hypot(q[0] - p[0], q[2] - p[2])
      const run = Math.hypot((r[0] + s[0] - p[0] - q[0]) / 2, (r[2] + s[2] - p[2] - q[2]) / 2)
      // The riser below the edge of the paving.
      const [x, , z] = mid(p, q, 0.5)
      k.at(x, 0, z, Math.atan2(p[2] - q[2], q[0] - p[0]), () => {
        k.box(0, p[1] - cloister - 0.355, 0, w, 0.7, 0.05, white)
      })
      for (let i = 0; i < steps; i++) {
        // The first tread lies one riser below the head.
        const t = (i + 0.5) / steps
        const [x, , z] = mid(mid(p, s, t), mid(q, r, t), 0.5)
        const y = p[1] - ((i + 1) * drop) / (steps + 0) + drop / steps / 2 - cloister
        k.at(x, 0, z, Math.atan2(p[2] - q[2], q[0] - p[0]), () => {
          k.box(0, y - 0.6, 0, w, 1.2, run / steps + 0.02, white)
          k.box(0, y - 0.015, 0, w, 0.036, run / steps + 0.05, 'flags:#dccbad')
        })
      }
    }
  })
}

/** Openings between the piers of one side at the ground. */
function gaps(arm: Arm, side: 'front' | 'back', from: number, to: number) {
  const edge = side === 'front' ? arm.front : arm.back
  const stops = [
    ...(side === 'front' ? arm.fronts : arm.backs).filter((b) => b.kind === 'pier').map((b) => [b.from, b.to]),
    ...arm.posts
      .filter(([, , c, d]) => Math.min(Math.abs(c - edge), Math.abs(d - edge)) < 0.3)
      .map(([a, b]) => [a, b]),
  ].sort((a, b) => a[0] - b[0])
  const result: [number, number][] = []
  let at = from
  for (const [a, b] of [...stops, [to, to]]) {
    if (a > to + 0.01 || b < from) continue
    if (a - at > 0.5) result.push([at, a])
    at = Math.max(at, b)
  }
  return result
}

/** A white beam between the piers at the height of a seat, over a stone slope down to the bank. */
export function beams(k: Kit, name: ArmName, side: 'front' | 'back', from: number, to: number, slope = true) {
  const arm: Arm = arms[name],
    s = side === 'front' ? 1 : -1
  const edge = arm[side]
  inArm(k, name, () => {
    for (const [a, b] of gaps(arm, side, from, to)) {
      const y = paving[name]((a + b) / 2) - cloister,
        x = (a + b) / 2,
        w = b - a
      k.box(x, y + 0.56, edge - s * 0.34, w, 0.5, 0.34, white)
      // The edge of the paving, and the ground stop below it.
      k.box(x, y - 0.71, edge - s * 0.2, w, 1.4, 0.42, concrete)
      if (!slope) continue
      const [l, r] = s > 0 ? [a, b] : [b, a]
      const [top, low, out] = [y - 0.04, y - 1.15, edge + s * 1.25]
      const run = Math.hypot(top - low, 1.25)
      k.tri([l, low, out], [r, low, out], [r, top, edge], roach, [
        [l, 0],
        [r, 0],
        [r, run],
      ])
      k.tri([l, low, out], [r, top, edge], [l, top, edge], roach, [
        [l, 0],
        [r, run],
        [l, run],
      ])
    }
  })
}
/** A plain kerb where the paving ends beside a hedge or in the open. */
export function kerb(k: Kit, name: ArmName, side: 'front' | 'back', from: number, to: number, height = 0) {
  const arm: Arm = arms[name],
    s = side === 'front' ? 1 : -1
  inArm(k, name, () => {
    for (const [a, b] of gaps(arm, side, from, to))
      k.box(
        (a + b) / 2,
        paving[name]((a + b) / 2) - cloister - 0.6 + height,
        arm[side] - s * 0.16,
        b - a,
        1.18,
        0.32,
        concrete
      )
  })
}

/**
 * Rooms behind the walk, as a wall of roach stone with stairs behind some openings.
 * `line` is the wall towards the walk and `outer` the far side of the solid core.
 */
export function rooms(
  k: Kit,
  name: ArmName,
  [from, to]: Vec2,
  line: number,
  outer: number,
  { stairs = [], doors = [] }: { stairs?: { at: Vec2; up: -1 | 1 }[]; doors?: number[] } = {}
) {
  const s = Math.sign(line - outer),
    base = -2.7,
    top = soffit + 0.04
  inArm(k, name, () => {
    // The core stands behind the windows of the outer side, and further back in its glazed slots.
    const arm: Arm = arms[name]
    const slots = (s > 0 ? arm.backs : arm.fronts).filter(
      (b) => b.kind === 'slot' && b.from > from && b.to < to
    )
    const cuts = [
      ...new Set([from, ...stairs.flatMap(({ at }) => at), ...slots.flatMap((b) => [b.from, b.to]), to]),
    ].sort((a, b) => a - b)
    for (const [i, b] of cuts.slice(1).entries()) {
      const a = cuts[i],
        u = (a + b) / 2
      const notch = slots.find((slot) => u > slot.from && u < slot.to)
      const near = stairs.some(({ at }) => u > at[0] && u < at[1]) ? line - s * 1.5 : line
      const far = notch ? (s > 0 ? arm.back : arm.front) + s * (notch.back! + 0.04) : outer
      stand(k, [a, b, far, near], base, top, roach)
    }
    for (const {
      at: [a, b],
      up,
    } of stairs) {
      const deep = line - s * 1.5,
        y = paving[name]((a + b) / 2) - cloister
      stand(k, [a, b, deep, line], base, y + 0.004, concrete)
      // The flight starts across the opening and goes on behind the wall.
      for (let i = 0; i < 4; i++) {
        const start = up > 0 ? a + 0.25 + i * 0.28 : b - 0.25 - i * 0.28
        const end = up > 0 ? b : a
        stand(
          k,
          [Math.min(start, end), Math.max(start, end), deep, deep + s * 1.05],
          y + i * 0.17,
          y + (i + 1) * 0.17,
          white
        )
      }
      k.box(up > 0 ? a + 0.7 : b - 0.7, y + 1.05, deep + s * 1.12, 1.2, 0.05, 0.05, dark, 0, 0, up * 0.52)
    }
    for (const u of doors)
      k.at(u, paving[name](u) - cloister, line, s > 0 ? 0 : Math.PI, () => {
        k.box(0, 1.04, 0.01, 1.02, 2.08, 0.1, dark)
        k.box(0, 1.03, 0.05, 0.86, 1.98, 0.05, 'matte:#6d5a45')
        k.box(0.32, 1.02, 0.09, 0.035, 0.3, 0.05, 'metal:#b9b6ac')
      })
  })
}

/** An open concrete stair, which starts from a low platform and turns up through the soffit. */
export function openStairs(k: Kit, site: string) {
  for (const { arm, rect, up } of flights) {
    if (arms[arm].site !== site) continue
    const [u0, u1, v0, v1] = rect
    // The floor goes on below the flight, with the same falls as the walk beside it.
    const stops = [u0, ...[11, 12.5].filter((u) => arm === 'river' && u > u0 && u < u1), u1]
    const level = (u: number, v: number): P3 => {
      const [x, z] = spot(arms[arm], u, v)
      return [x, paving[arm](u) + 0.003, z]
    }
    rigid(k, cloister, () => {
      for (const [i, b] of stops.slice(1).entries())
        slabOf(k, [level(stops[i], v1), level(b, v1), level(b, v0), level(stops[i], v0)], flag)
    })
    inArm(k, arm, () => {
      const along = (t: number) => (up < 0 ? u0 + t : u1 - t)
      const width = u1 - u0
      const span = (a: number, b: number): Vec2 => [Math.min(along(a), along(b)), Math.max(along(a), along(b))]
      // Three levels of the platform. The flight rises beside it.
      const near = (v0 + v1) / 2
      for (const [a, b, top] of [
        [0, 0.8, 0.17],
        [0.8, width - 0.8, 0.34],
        [width - 0.8, width, 0.51],
      ]) {
        const [l, r] = span(a, b)
        const y = paving[arm]((l + r) / 2) - cloister
        stand(k, [l, r, near, v1], y - 0.8, y + top, concrete)
      }
      const start = along(width),
        y = paving[arm](start) - cloister + 0.51
      // Up to a half landing, which hangs just below the ceiling.
      const count = Math.round((soffit - 0.5 - y) / 0.168),
        tread = 0.28
      const middle = (v0 + near) / 2 - 0.02,
        wide = near - v0 - 0.12
      // The landing where the flight turns.
      const [l, r] = span(width - 1.05, width)
      stand(k, [l, r, v0, near], y - 1.3, y, concrete)
      for (let i = 0; i < count; i++)
        k.box(
          start + up * (0.5 * tread + i * tread),
          y + (i + 0.5) * 0.168 + 0.02,
          middle,
          tread + 0.03,
          0.2,
          wide,
          white
        )
      const [length, rise] = [count * tread, count * 0.168]
      const lean = Math.atan2(rise, length) * up
      k.box(
        start + (up * length) / 2,
        y + rise / 2 - 0.13,
        middle,
        Math.hypot(length, rise),
        0.2,
        wide,
        concrete,
        0,
        0,
        lean
      )
      // One handrail on uprights at the open side.
      k.box(
        start + (up * length) / 2,
        y + rise / 2 + 0.9,
        v0 + 0.06,
        Math.hypot(length, rise),
        0.06,
        0.05,
        steel,
        0,
        0,
        lean
      )
      for (let i = 0; i < count - 2; i += 2) {
        const low = y + i * 0.168
        k.box(start + up * (i + 0.5) * tread, (low + soffit) / 2, v0 + 0.06, 0.06, soffit - low, 0.06, steel)
      }
      k.box(start - up * 0.5, (y + soffit) / 2, v0 + 0.06, 0.07, soffit - y, 0.07, steel)
      // The half landing has concrete sides. The next flight turns back from it
      // on the other half and goes through the ceiling, with a sloping underside.
      const deep = 1.12,
        floor = y + rise,
        end = start + up * length,
        far = end + up * deep,
        under = floor - 0.2,
        side = 0.11
      const slab = (a: number, b: number, c: number, d: number, low: number, top: number) =>
        stand(k, [Math.min(a, b), Math.max(a, b), c, d], low, top, concrete)
      slab(end, far, v0, v1, under, floor)
      slab(far - up * side, far, v0, v1, floor, soffit)
      slab(end, far - up * side, v0, v0 + side, floor, soffit)
      const back = end - up * 1.15,
        low = soffit - 0.02
      const face = (ring: P3[], flip: boolean) => {
        const [a, b, c, d] = flip ? ring.slice().reverse() : ring
        k.tri(a, b, c, concrete)
        k.tri(a, c, d, concrete)
      }
      // Each side of the flight is a wedge between its underside and the ceiling.
      for (const [v, s] of [
        [v1, 1],
        [near + 0.02, -1],
      ])
        face(
          [
            [end, under, v],
            [end, soffit, v],
            [back, soffit, v],
            [back, low, v],
          ],
          up * s < 0
        )
      face(
        [
          [end, under, near + 0.02],
          [end, under, v1],
          [back, low, v1],
          [back, low, near + 0.02],
        ],
        up < 0
      )
      slab(end, far, v1 - side, v1, floor, soffit)
    })
  }
}

/** The round wall of the main stair, from its foot at the passage. */
export function roundStair(k: Kit) {
  inArm(k, 'middle', () => {
    const y = paving.middle(22) - cloister,
      [u, v, r] = [22.65, -4.75, 1.27]
    // A half circle of short lengths, open towards the passage below its end.
    const n = 12
    for (let i = 0; i < n; i++) {
      const a = Math.PI + (Math.PI * (i + 0.5)) / n
      k.box(
        u + r * Math.cos(a),
        (soffit - 2.7) / 2,
        v + r * Math.sin(a),
        (Math.PI * (r + 0.1)) / n + 0.02,
        soffit + 2.7,
        0.2,
        roach,
        0,
        Math.PI / 2 - a
      )
    }
    stand(k, [22.42, 22.62, -4.75, -1.9], -2.7, soffit, roach)
    stand(k, [21.4, 23.95, -1.9, -0.02], -2.7, soffit + 0.04, roach)
    // Winding treads round the end of the middle wall.
    for (let i = 0; i < 6; i++) {
      const a = -(Math.PI * (i + 0.5)) / 6
      const top = y + (i + 1) * 0.17
      k.box(
        u + 0.62 * Math.cos(a),
        (top + y) / 2 - 0.1,
        v + 0.62 * Math.sin(a),
        1.12,
        top - y + 0.2,
        0.62,
        white,
        0,
        -a
      )
    }
    for (let i = 0; i < 5; i++) {
      const top = y + (7 + i) * 0.17
      stand(k, [21.45, 22.44, -4.75 + i * 0.28, -4.75 + (i + 1) * 0.28], y - 0.1, top, white)
    }
    stand(k, [21.45, 22.44, -3.35, -1.9], y - 0.1, y + 1.95, white)
  })
}

/** Low glass walls of the common room beside the entrance. */
export function commonRoom(k: Kit) {
  inArm(k, 'long', () => {
    const y = paving.long(0) - cloister,
      top = soffit
    const [l, r, near] = [-3.8, 1.55, -3.6]
    stand(k, [-5, r, -9.65, -8.05], -2.7, soffit + 0.04, stone)
    stand(k, [r - 0.35, r, -8.1, near + 0.1], -2.7, soffit + 0.04, roach)
    stand(k, [l + 0.02, r - 0.3, -8.1, near - 0.02], -2.7, y + 0.18, concrete)
    const wall = (length: number) => {
      const n = Math.round(length / 1.05)
      sheetAt(k, 0, length, y + 0.18, top, 0, pane)
      for (let i = 0; i <= n; i++) k.box((length * i) / n, (y + top) / 2, 0.02, 0.07, top - y, 0.09, dark)
      for (const v of [y + 0.09, y + 1.95, top - 0.04])
        k.box(length / 2, v, 0.02, length, v < y + 1 ? 0.18 : 0.08, 0.09, dark)
    }
    k.at(l, 0, near, 0, () => wall(r - l - 0.3))
    k.at(l, 0, -8.05, -Math.PI / 2, () => wall(near + 8.05))
  })
}

/** Clipped hedges and flower pots on the side of a court. */
export function courtPlanting(k: Kit, site: string) {
  if (k.scope === 'building') return
  for (const { arm, from, to, v, height } of hedges) {
    // Each map building plants its own side.
    if (arms[arm].site !== site) continue
    const n = Math.max(1, Math.round((to - from) / 3))
    for (let i = 0; i < n; i++) {
      const [a, b] = [i, i + 1].map((j) => spot(arms[arm], from + ((to - from) * j) / n, v))
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      terrain(k, () =>
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(arms[arm].dir), () => {
          k.box(0, height / 2 - 0.05, 0, w, height + 0.1, hedge.depth, 'foliage:#4f6b3a')
          k.box(0, height + 0.01, 0, w, 0.05, hedge.depth - 0.1, 'foliage:#5f7d44')
        })
      )
    }
  }
  for (const [x, z] of site === arms.brook.site ? pots : [])
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.22, z, 0.36, 0.24, 0.46, 'matte:#a77f63', 14)
      k.cyl(x, 0.45, z, 0.39, 0.37, 0.07, 'matte:#b58c6f', 14)
      leafyShrub(k, [x, 0.42, z], 0.72, 0.34, foliage('#6d8450'), { seed: x, size: 0.24, cards: 26 })
      for (let i = 0; i < 9; i++)
        k.ball(
          x + 0.26 * Math.cos(i * 2.4) * ((i % 3) / 3 + 0.4),
          0.72 + (i % 2) * 0.05,
          z + 0.26 * Math.sin(i * 2.4) * ((i % 3) / 3 + 0.4),
          0.05,
          0.045,
          0.05,
          i % 3 ? 'matte:#e4dfe0' : 'matte:#c0708b'
        )
    })
}
