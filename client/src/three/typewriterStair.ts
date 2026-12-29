import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../geo'
import { absolute, type Kit } from './kit'
import { foliage, leafyShrub } from './plants'
import { clippedHedge } from './regional/clippedHedge'
import { stairPieces, stairPoint, stairStart, stairYaw } from './typewriterPlan'

// Christ's New Court south stair, Robert Lamb, 13 November 2021.
// https://www.geograph.org.uk/photo/7018193
// The broad treads have narrow dark joints across the flight, with the
// paler leading edges overhanging the dark, recessed risers.
const cap = ['castConcrete:#585752', 'castConcrete:#4c4c48', 'castConcrete:#565550', 'castConcrete:#504f4b']
const riser = ['castConcrete:#383834', 'castConcrete:#41403c', 'castConcrete:#3d3b38']
const tube = 'enamel:#cdd5d8'
const coping = 'castConcrete:#97958d'
const landing = 'wornFlags:#77766e'
type Point = [number, number, number]

// The clipped east side of Darwin's garden follows w147488060.
// Taller foliage behind it in Lamb's view reaches about 3.2 m in
// the EA returns. Keep it on the garden side, north of w147488054.
export function darwinHedge(k: Kit, line: Vec2[]) {
  clippedHedge(k, line, 1.42, 0.44, '#849865', 2.1)
  absolute(k, () => {
    function clump(u: number, r: number, width: number, height: number, tint: string, cards: number) {
      const [x, z] = stairPoint(u, r)
      leafyShrub(k, [x, terrainHeight(x, z), z], width, height, foliage(tint), { seed: u, cards })
    }
    clump(7.58, -5.21, 2.22, 3.2, '#849667', 110)
    clump(9.05, -5.86, 1.98, 2.63, '#6e845b', 77)
    clump(10.46, -4.99, 1.56, 2.04, '#9aab68', 55)
  })
}

// w147488045 runs through a paved court. Its nominal footway width
// stops short of both the garden hedge and the stair. Carry one set
// of flag courses from the hedge to the cheek, in the stair frame.
export function lobbyPaving(k: Kit) {
  // Stations and west edge projected from w147488060, w147488077
  // and the lobby return of w13219655. Leave the garden paths intact.
  const rows: Vec2[] = [
    [-2.05, -3.54],
    [11.14, -3.49],
    [13.59, -3.38],
    [27.27, -3.48],
    [27.28, -4.94],
    [28.27, -5.02],
    [31.86, -5.62],
  ]
  const [x, z] = stairPoint(0, 0)
  k.at(x, 0, z, stairYaw, () => {
    const uv = ([u, , r]: Point): Vec2 => [r, u]
    for (let i = 1; i < rows.length; i++) {
      const [u, r] = rows[i - 1],
        [v, s] = rows[i]
      // Seven millimetres above the crossing side paths at the joins.
      const y = -0.012
      const a: Point = [u, y, r],
        b: Point = [u, y, 0]
      const c: Point = [v, y, 0],
        d: Point = [v, y, s]
      const flags = 'wornFlags:#a3a297'
      k.tri(a, b, c, flags, [uv(a), uv(b), uv(c)])
      k.tri(a, c, d, flags, [uv(a), uv(c), uv(d)])
    }
  })
}

function flight(k: Kit, from: Point, to: Point, width: number, count: number) {
  const run = (to[0] - from[0]) / count
  const rise = (to[1] - from[1]) / count
  const pieces = width > 4 ? 5 : 4
  const stone = width / pieces
  const shadow = 'castConcrete:#252422'

  function tread(a: number, b: number, y: number, l: number, r: number, tint: string) {
    k.tri([a, y, l], [a, y, r], [b, y, r], tint)
    k.tri([a, y, l], [b, y, r], [b, y, l], tint)
  }
  function face(
    u: number,
    low: number,
    high: number,
    l: number,
    r: number,
    tint: string,
    light: number,
    bevel = 0
  ) {
    // Vertical returns face down the flight, so their UVs run across it.
    const a: Point = [u, low, l],
      b: Point = [u, low, r]
    const c: Point = [u + bevel, high, r],
      d: Point = [u + bevel, high, l]
    k.tri(
      a,
      b,
      c,
      tint,
      [
        [l, low],
        [r, low],
        [r, high],
      ],
      [1, 1, light]
    )
    k.tri(
      a,
      c,
      d,
      tint,
      [
        [l, low],
        [r, high],
        [l, high],
      ],
      [1, light, light]
    )
  }

  // Carry the landing up to the first recessed face. At ground level
  // the sloping approach paving already runs under the first riser.
  const ground = from[0] === stairStart
  if (!ground) tread(from[0], from[0] + run / 2 + 0.026, from[1], 0, width, landing)
  for (let i = 0; i < count; i++) {
    // The smooth walking plane cuts each riser at half height.
    const u = from[0] + (i + 0.5) * run
    const back = Math.min(to[0], u + run + 0.026)
    const y = from[1] + (i + 1) * rise
    const foot = y - rise - (ground && !i ? 0.25 : 0)
    tread(u + 0.026, u, y - 0.05, 0, width, shadow)

    function slab(left: number, right: number, j: number) {
      // The joint continues down the recessed face. A small worn arris
      // catches light without painting a white stripe on every step.
      const tint = j < 0 ? shadow : cap[(3 * i + j) % cap.length]
      const front = j < 0 ? shadow : riser[(i + j) % riser.length]
      face(u + 0.026, foot, y - 0.05, left, right, front, 0.44)
      face(u, y - 0.05, y - 0.008, left, right, tint, 1.08)
      face(u, y - 0.008, y, left, right, tint, 1.22, 0.011)
      tread(u + 0.011, back, y, left, right, tint)
    }
    const stagger = i % 2
    let start = 0
    for (let j = 1; j < pieces + stagger; j++) {
      const joint = (j - 0.5 * stagger) * stone
      slab(start, joint - 0.005, j)
      slab(joint - 0.005, joint + 0.005, -1)
      start = joint + 0.005
    }
    slab(start, width, pieces + stagger)
  }
}

// Local x runs up the stair and z to the right. The lower path sees
// the full outer face of the concrete cheek below the white rails.
function cheek(k: Kit, a: Point, b: Point, side: -1 | 1, last = false) {
  const east = side > 0
  const lift = east ? 0.66 : 0.16
  const edge = (p: Point, out: number, h: number): Point => [p[0], h, p[2] + side * out]
  const base = stairPieces[0].bottom[0][1] - 0.55
  const wall = east ? 0.14 : 0.105
  const foot = [edge(a, 0, base), edge(a, wall, base), edge(b, wall, base), edge(b, 0, base)]
  const top = [
    edge(a, 0, a[1] + lift),
    edge(a, 0.14, a[1] + lift),
    edge(b, 0.14, b[1] + lift),
    edge(b, 0, b[1] + lift),
  ]
  if (!east) {
    foot.reverse()
    top.reverse()
  }
  k.tri(top[0], top[1], top[2], coping)
  k.tri(top[0], top[2], top[3], coping)
  // Recess the outer face under the projecting concrete cap. Keep
  // the wall closed all the way down alongside the garden walk.
  if (!east) {
    const s = edge(a, wall, a[1] + lift - 0.088)
    const t = edge(b, wall, b[1] + lift - 0.088)
    const p = edge(a, 0.14, s[1])
    const q = edge(b, 0.14, t[1])
    k.tri(foot[1], foot[2], s, 'castConcrete:#686963', undefined, [0.66, 0.66, 1])
    k.tri(foot[1], s, t, 'castConcrete:#686963', undefined, [0.66, 1, 1])
    k.tri(t, s, p, 'castConcrete:#454641')
    k.tri(t, p, q, 'castConcrete:#454641')
    k.tri(q, p, top[2], coping)
    k.tri(q, top[2], top[1], coping)
    if (a[0] === 0) {
      k.tri(foot[2], foot[3], top[3], coping)
      k.tri(foot[2], top[3], s, coping)
      k.tri(s, top[3], top[2], coping)
      k.tri(s, top[2], p, coping)
    }
    if (last) {
      k.tri(foot[0], foot[1], t, coping)
      k.tri(foot[0], t, top[0], coping)
      k.tri(t, top[1], top[0], coping)
      k.tri(t, q, top[1], coping)
    }
  }
  for (let i = 0; i < 4; i++) {
    if (!east && i !== 3) continue
    const j = (i + 1) % 4
    const tip = last && foot[i][0] === b[0]
    if (foot[i][0] === foot[j][0] && foot[i][0] !== stairStart && !tip) continue
    const tint = east ? 'castConcrete:#a6a6a1' : coping
    k.tri(foot[i], foot[j], top[j], tint)
    k.tri(foot[i], top[j], top[i], tint)
  }
  const n = Math.ceil((b[0] - a[0]) / 1.85)
  const r = east ? -0.047 : -0.012
  for (let i = 0; i < n + Number(last); i++) {
    const t = i / n
    const x = a[0] + t * (b[0] - a[0])
    const z = a[2] + t * (b[2] - a[2])
    const y = a[1] + t * (b[1] - a[1])
    k.cyl(x, y + (lift + 1.028) / 2, z + side * 0.064, 0.032, 0.032, 1.028 - lift, tube, 7)
    for (const h of [0.62, 0.99])
      k.rod(x, y + h, z + side * 0.064, x, y + h, z + side * r, 0.014, 'metal:#959590', 6)
  }
  for (const h of [0.62, 0.99]) {
    k.rod(...edge(a, r, a[1] + h), ...edge(b, r, b[1] + h), h > 0.9 ? 0.027 : 0.02, tube)
  }
}

export function typewriterStair(k: Kit) {
  const [x, z] = stairPoint(0, 0)
  absolute(k, () =>
    k.at(x, 0, z, stairYaw, () => {
      const start = stairPieces[0].bottom[0]
      cheek(k, [0, start[1], 0], start, -1)
      for (const {
        bottom: [a, b],
        top: [d, c],
        rises,
        rails,
      } of stairPieces) {
        if (rises) flight(k, a, d, b[2], rises)
        else {
          k.tri(a, b, c, landing)
          k.tri(a, c, d, landing)
        }
        if (rails & 1) cheek(k, a, d, -1, rails === 1)
        if (rails & 2) cheek(k, b, c, 1, rails === 2)
      }
    })
  )
}

// Low return beside the descending garden steps, w147488077.
export function lobbyRail(k: Kit, line: Vec2[]) {
  absolute(k, () => {
    for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1],
        [u, v] = line[i]
      const dx = u - x,
        dz = v - z,
        span = Math.hypot(dx, dz)
      const y = terrainHeight(x, z),
        h = terrainHeight(u, v)
      k.at(x, y, z, Math.atan2(-dz, dx), () => {
        const slope = Math.atan2(h - y, span)
        k.box(span / 2, (h - y) / 2 + 0.018, 0, Math.hypot(span, h - y), 0.33, 0.18, coping, 0, 0, slope)
      })
      for (const lift of [0.53, 0.995]) k.rod(x, y + lift, z, u, h + lift, v, 0.023, tube)
      const bays = Math.ceil(span / 1.9)
      for (let p = 0; p < bays + Number(i === line.length - 1); p++) {
        const t = p / bays
        k.cyl(x + t * dx, y + t * (h - y) + 0.59, z + t * dz, 0.024, 0.024, 0.84, tube, 7)
      }
    }
  })
}
