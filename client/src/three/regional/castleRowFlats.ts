import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { bush, flags, kerbside, pave } from './castleEndGround'
import {
  bands,
  brickRun,
  brownTiles,
  buff,
  cantedBay,
  casement,
  coped,
  eavesRing,
  edgeBrick,
  flatDoor,
  oriel,
  rafterFeet,
  roofOf,
} from './castleRowParts'
import { aprons, courtShrubs, deck, deckPosts, flatsAt, flatsBed, flatsFront, portCars, portLevel, rear, row } from './castleRowPlan'
import { downpipe, ground, side, type Item } from './catharineParts'
import { stack, type Site } from './gwydirParts'
import { coat, dim, type Point } from './homeFinish'
import { parked } from './parkerFurniture'

// Flats of about 1980 on the corner of Castle Street and Castle Row. Three storeys and
// two stand over car ports with brick arches, and a deck behind leads to the upper doors.
// Seen: https://www.rightmove.co.uk/properties/150797357 (September 2024, the front, the
// court, the deck and the car ports), https://www.geograph.org.uk/photo/6949935 (October
// 2020, the Castle Street end) and https://www.geograph.org.uk/photo/7068368 (June 2021).
// Measured: ridges, eaves and the deck in the Environment Agency survey of 11 December 2019.
// Estimates: the rooms' side beside the car ports, and what stands inside the ports.
const iron = '#1f2123',
  timber = '#4b3340',
  concrete = '#a7a298',
  redDoor = '#7c2b2a',
  paving = 'render:#a39c8e'

/** Height of the ground itself in the frame of the front. The grade of the site counts the deck. */
const earth = (k: Kit, y: number, x: number, z: number) =>
  k.scope === 'building' ? 0 : terrainHeight(...flatsAt(x, z)) - portLevel() + y

export function castleRowFlats(k: Kit, s: Site) {
  const w = s.width,
    y = s.grade(6.45, 0.6),
    [, p1, p2, p3, p4] = s.ring,
    brick = bands(buff),
    low = y + row.eaves,
    high = y + 7.0,
    top = y + 10.35,
    ridge = y + 7.9,
    t = row.tall
  const open = ([l, r]: Vec2, deep: number, up?: number, sill = false): Item => ({
    from: l,
    to: r,
    low: up,
    top: y + row.crown,
    deep,
    arch: 0.34,
    paint: (kit, o) => {
      // Bricks on edge round the arch.
      const n = 22,
        rise = 0.34,
        half = o.w / 2,
        R = (half * half + rise * rise) / (2 * rise),
        a = Math.asin(half / R)
      for (let i = 0; i < n; i++) {
        const q = -a + ((i + 0.5) / n) * 2 * a
        kit.box(o.x + Math.sin(q) * (R + 0.11), o.top - R + Math.cos(q) * (R + 0.11), 0, ((2 * a) / n) * R * 0.93, 0.22, 0.03, i % 3 ? '#a68c64' : '#967c57', 0, 0, -q) // prettier-ignore
      }
      if (sill && up !== undefined) {
        kit.box(o.x, up + 0.03, -deep / 2, o.w, 0.09, deep + 0.06, edgeBrick)
      }
    },
  })
  // Front: three storeys at the left, then two.
  side(k, s, [0, 0], [t, 0], {
    tops: high,
    bands: brick,
    items: [
      open(row.arches[0], row.wall),
      open(row.arches[1], row.wall),
      casement(2.1, 1.5, y + 3.15, y + 4.45, 3),
      casement(5.5, 1.05, y + 3.35, y + 4.45, 2),
      casement(5.3, 1.15, y + 5.75, y + 6.7, 2),
    ],
  }, (n) => {
    oriel(k, 2.2, y + 5.72, y + 6.85, 1.35)
    downpipe(k, 0.12, y, high - 0.1)
    downpipe(k, n - 0.12, y, high - 0.1)
    rafterFeet(k, 0.3, n - 0.3, high + 0.02)
  }) // prettier-ignore
  side(k, s, [t, 0], [w, 0], {
    tops: low,
    bands: brick,
    items: [
      open([row.arches[2][0] - t, row.arches[2][1] - t], row.wall),
      open([row.arches[3][0] - t, row.arches[3][1] - t], row.wall),
      casement(8.2 - t, 0.95, y + 3.45, y + 4.5, 2),
      casement(11.5 - t, 0.75, y + 3.45, y + 4.5, 1),
      casement(13.7 - t, 0.75, y + 3.45, y + 4.5, 1),
      casement(16.75 - t, 2.0, y + 3.4, y + 4.5, 3),
      casement(16.75 - t, 1.8, y + 0.98, y + 2.15, 3),
    ],
  }, () => {
    cantedBay(k, 13.98 - t, y + 0.78, y + 2.1, { w: 1.65, out: 0.45, foot: y - 0.7 })
    downpipe(k, w - t - 0.14, y - 0.55, low - 0.1)
    rafterFeet(k, 0.2, w - t - 0.2, low + 0.02)
  }) // prettier-ignore
  // End to Castle Street, blank but for one window under a round lead hood.
  side(k, s, p1, p2, { tops: low, bands: brick, items: [casement(4.0, 1.05, y + 3.3, y + 4.5, 2, { level: true })] }, (n) => {
    k.at(4.0, y + 4.52, 0.1, 0, () => {
      for (let i = 0; i < 8; i++) {
        const a = ((i + 0.5) / 8) * Math.PI
        k.box(Math.cos(a) * 0.62, Math.sin(a) * 0.2, 0, 0.27, 0.05, 0.42, '#7d868b', 0, 0, Math.atan2(Math.cos(a) * 0.2, -Math.sin(a) * 0.62)) // prettier-ignore
      }
      k.box(0, 0.05, 0.02, 1.16, 0.22, 0.12, '#8b9397')
    })
    downpipe(k, n - 0.15, y - 0.3, low - 0.1)
    rafterFeet(k, 0.2, n - 0.2, low + 0.02)
  }) // prettier-ignore
  side(k, s, p2, p3, { tops: low, bands: brick, items: [casement(1.65, 0.75, y + 3.4, y + 4.5, 1), casement(1.65, 0.75, y + 1.0, y + 2.1, 1)] }, (n) => rafterFeet(k, 0.2, n - 0.2, low + 0.02)) // prettier-ignore
  // Rear, seen from the court: arches below, the deck and its doors above.
  const L = Math.hypot(p4[0] - p3[0], p4[1] - p3[1]),
    u = (x: number) => ((p3[0] - x) / (p3[0] - p4[0])) * L,
    back = (x: number, d = 0): Vec2 => [x, rear(x) - d]
  const deckAt = y + deck.level,
    rearItems: Item[] = [
      ...row.arches.map(([l, r], i) =>
        open([u(r), u(l)], row.wall, i === row.way ? earth(k, y, (l + r) / 2, rear(l) - 0.3) : y + row.sill, i !== row.way) // prettier-ignore
      ),
      flatDoor(u(3.55), 0.95, deckAt + 2.05, redDoor, deckAt),
      flatDoor(u(9.35), 0.95, deckAt + 2.05, redDoor, deckAt),
      flatDoor(u(10.6), 0.95, deckAt + 2.05, redDoor, deckAt),
      casement(u(12.6), 0.8, deckAt + 0.95, deckAt + 1.95, 1),
      casement(u(7.6), 0.8, deckAt + 0.95, deckAt + 1.95, 1),
      casement(u(16.4), 1.2, y + 3.4, y + 4.5, 2),
      casement(u(19.4), 1.2, y + 3.4, y + 4.5, 2),
      casement(u(19.4), 1.4, y + 1.0, y + 2.1, 2),
      flatDoor(u(16.0), 0.95, y + 2.1, redDoor),
    ]
  const split = u(t)
  side(k, s, p3, back(t), { tops: low, bands: brick, items: rearItems.filter((o) => o.to < split) }, () => {
    rafterFeet(k, 0.2, u(deck.r), low + 0.02)
    downpipe(k, 0.15, y - 0.1, low - 0.1)
  })
  side(
    k,
    s,
    back(t),
    p4,
    {
      tops: high,
      bands: brick,
      items: [
        ...rearItems.filter((o) => o.from > split).map((o) => ({ ...o, from: o.from - split, to: o.to - split })),
        casement(1.7, 0.9, y + 5.75, y + 6.7, 2),
      ],
    },
    (n) => {
      cantedBay(k, u(5.5) - split, deckAt + 0.75, deckAt + 1.95, { w: 1.5, out: 0.27 })
      oriel(k, u(2.4) - split, y + 5.72, y + 6.85, 1.35)
      rafterFeet(k, 0.3, n - 0.3, high + 0.02)
      downpipe(k, n - 0.12, y, high - 0.1)
    }
  )
  // Coped gables of the three-storey part.
  const mid = -4.0,
    gable = (from: number, to: number): Vec2[] => [
      [from, high],
      [from + (to - from) / 2, top],
      [to, high],
    ]
  side(k, s, p4, [0, 0], { tops: gable(0, 7.96), bands: brick }, () => coped(k, gable(-0.1, 8.06)))
  side(k, s, [t, 0], back(t), { tops: gable(0, -rear(t)), bands: brick, base: low - 0.2 }, () => coped(k, gable(-0.1, -rear(t) + 0.1))) // prettier-ignore
  ports(k, s, y)

  // Brown tiles.
  const tiles = roofOf(k, s, brownTiles, low),
    upper = roofOf(k, s, brownTiles, high),
    o = 0.32
  upper([0.12, high - 0.05, o], [t - 0.12, high - 0.05, o], [t - 0.12, top, mid], [0.12, top, mid])
  upper([t - 0.12, high - 0.05, rear(t) - o], [0.12, high - 0.05, rear(0) - o], [0.12, top, mid], [t - 0.12, top, mid]) // prettier-ignore
  const edge = eavesRing(s.ring, o),
    P = (i: number): Point => [edge[i][0], low - 0.05, edge[i][1]],
    hip: Point = [18.4, ridge, -4.25],
    start: Point = [t, ridge, mid - 0.05]
  tiles([t, low - 0.05, o], P(1), hip, start)
  tiles(P(1), P(2), hip)
  tiles(P(2), P(3), hip)
  tiles(P(3), [t, low - 0.05, rear(t) - o], start, hip)
  const cap = '#6b5648'
  k.rod(0.2, top + 0.03, mid, t - 0.2, top + 0.03, mid, 0.09, cap, 6)
  for (const [a, b] of [[start, hip], [P(1), hip], [P(2), hip], [P(3), hip]] as [Point, Point][]) k.rod(a[0], a[1] + 0.04, a[2], b[0], b[1] + 0.03, b[2], 0.085, cap, 6) // prettier-ignore
  stack(k, { x: 0.45, z: mid, wide: 0.6, long: 0.95, low: top - 1.2, top: top + 0.95, pots: 2, brick: buff, clay: '#b08a5c' }) // prettier-ignore
  stack(k, { x: 12.2, z: mid - 0.1, wide: 0.6, long: 0.95, low: ridge - 0.7, top: ridge + 0.85, pots: 2, brick: buff, clay: '#b08a5c', across: true }) // prettier-ignore
  // Rooflight above the oriel.
  k.at(4.1, high + 1.75, -1.72, 0, () => {
    const tilt = Math.atan2(top - high, -mid + o)
    k.box(0, 0.08, 0, 0.8, 0.09, 1.1, '#44474a', tilt)
    k.box(0, 0.13, 0.01, 0.64, 0.03, 0.92, 'glass:#5c6b78', tilt)
  })
  deckAndStair(k, s, y)
}

/** Ceilings, inner walls and floor of the car ports. */
function ports(k: Kit, s: Site, y: number) {
  const up = y + row.ceiling,
    c = row.wall,
    l = 0.24,
    r = row.port,
    inner = coat('gault:#a58f6b')
  k.tri([-0.27, up, rear(-0.27)], [0, up, 0], [r, up, 0], '#c9c6bb')
  k.tri([-0.27, up, rear(-0.27)], [r, up, 0], [r, up, rear(r)], '#c9c6bb')
  for (const x of [3.7, 7.15, 10.25]) k.box(x, up - 0.12, rear(x) / 2, 0.22, 0.24, -rear(x) - 2 * c, '#b9b5a8')
  // Seen from inside, the front wall runs from right to left.
  const hole = ([a, b]: Vec2, low?: number): Item => ({ from: a, to: b, low, top: y + row.crown, deep: 0.01, arch: 0.34, paint: () => {} }) // prettier-ignore
  side(k, s, [r, -c], [l, -c], { tops: up, bands: bands(inner), items: row.arches.map(([a, b]) => hole([r - b, r - a])).reverse() }) // prettier-ignore
  const b0: Vec2 = [l, rear(l) + c],
    b1: Vec2 = [r, rear(r) + c]
  side(k, s, b0, b1, { tops: up, bands: bands(inner), items: row.arches.map(([a, b], i) => hole([a - l, b - l], i === row.way ? earth(k, y, (a + b) / 2, -7.4) : y + row.sill)) }) // prettier-ignore
  side(k, s, [l, -c], b0, { tops: up, bands: bands(inner) })
  side(k, s, b1, [r, -c], { tops: up, bands: bands(inner) })
  k.at((r + l) / 2, up - 0.06, -4, 0, () => {
    for (const x of [-4.4, 0, 4.4]) {
      k.box(x, 0, 0, 0.16, 0.09, 1.2, '#d9d8d0')
      k.box(x, -0.05, 0, 0.1, 0.03, 1.1, 'glow:#fff3cf')
    }
  })
  ground(k, 0.03, paving, [-0.1, -7.9], [0.1, 0.1], [r, 0.1], [r, rear(r) + 0.02])
  if (k.scope === 'building') return
  // White lines between the bays.
  for (const x of [3.7, 7.15, 10.25]) ground(k, 0.042, '#d5d2c6', [x - 0.05, -6.6], [x - 0.05, -0.8], [x + 0.05, -0.8], [x + 0.05, -6.6]) // prettier-ignore
}

/** Black railings of flat bars, from A to B at the given heights. */
function railing(k: Kit, a: Point, b: Point, high = 1.05) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2]),
    n = Math.max(2, Math.round(run / 0.12)),
    at = (t: number, up: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + up, a[2] + (b[2] - a[2]) * t] // prettier-ignore
  for (const up of [0.1, high]) {
    const [p, q] = [at(0, up), at(1, up)]
    k.rod(p[0], p[1], p[2], q[0], q[1], q[2], up > 1 ? 0.024 : 0.016, iron, 5)
  }
  for (let i = 0; i <= n; i++) {
    const [x, y, z] = at(i / n, 0)
    const post = i === 0 || i === n || i % 12 === 0
    k.box(x, y + (high + (post ? 0 : 0.1)) / 2, z, post ? 0.045 : 0.014, high - (post ? 0 : 0.1), post ? 0.045 : 0.014, iron) // prettier-ignore
  }
}

function deckAndStair(k: Kit, s: Site, y: number) {
  const { l, r, out, level, land, wide, foot } = deck,
    at = y + level,
    far = out - wide
  // Boards on joists, open below.
  const slab = (ring: Vec2[]) => {
    for (const [up, tint] of [[0, '#8d8577'], [-0.2, '#5b4650']] as [number, string][]) {
      const p = ring.map(([x, z]): Point => [x, at + up, z])
      if (up) p.reverse()
      k.tri(p[0], p[1], p[2], tint)
      k.tri(p[0], p[2], p[3], tint)
    }
  }
  slab([[l, out], [l, rear(l)], [r, rear(r)], [r, out]]) // prettier-ignore
  slab([[land[0], far], [land[0], out], [land[1], out], [land[1], far]]) // prettier-ignore
  // Joints between the boards.
  for (let x = l + 0.14; x < r; x += 0.145) k.box(x, at + 0.002, (out + rear(x)) / 2, 0.014, 0.006, rear(x) - out - 0.02, '#5f594f') // prettier-ignore
  k.box((l + r) / 2, at - 0.11, out, r - l, 0.24, 0.07, timber)
  for (const x of [l, r]) k.box(x, at - 0.11, (out + rear(x)) / 2, 0.07, 0.24, rear(x) - out, timber)
  k.box((land[0] + land[1]) / 2, at - 0.11, far, land[1] - land[0], 0.24, 0.07, timber)
  for (const x of land) k.box(x, at - 0.11, (far + out) / 2, 0.07, 0.24, wide, timber)
  for (let x = l + 0.6; x < r; x += 0.6) k.box(x, at - 0.24, (out + rear(x)) / 2, 0.05, 0.1, rear(x) - out, '#4a3a40')
  // Posts carry the deck and the plate of the roof above it.
  const plate = y + 4.6
  for (const x of deckPosts) {
    const foot0 = earth(k, y, x, out + 0.06)
    k.box(x, (foot0 + plate) / 2, out + 0.06, 0.13, plate - foot0, 0.13, timber)
    for (const t of [-1, 1]) if (x + t * 0.4 > l && x + t * 0.4 < r) k.box(x + t * 0.22, plate - 0.24, out + 0.06, 0.06, 0.62, 0.09, timber, 0, 0, -t * 0.8) // prettier-ignore
  }
  k.box((l + r) / 2, plate + 0.03, out + 0.06, r - l + 0.3, 0.17, 0.12, timber)
  const lean = roofOf(k, s, brownTiles, plate)
  const over = 0.3,
    joint = y + 5.02
  lean([r + 0.15, plate + 0.05, out - over], [l - 0.15, plate + 0.05, out - over], [l - 0.15, joint, rear(l) - 0.03], [r + 0.15, joint, rear(r) - 0.03]) // prettier-ignore
  const under: Point[] = [[l, plate, out - 0.2], [l, joint - 0.07, rear(l)], [r, joint - 0.07, rear(r)], [r, plate, out - 0.2]] // prettier-ignore
  k.tri(under[0], under[2], under[1], '#5a4a45')
  k.tri(under[0], under[3], under[2], '#5a4a45')
  k.box((l + r) / 2, plate + 0.02, out - over - 0.04, r - l + 0.4, 0.1, 0.11, '#26282a')
  for (const x of [l - 0.15, r + 0.15]) k.box(x, (plate + joint) / 2 + 0.02, (out - over + rear(x)) / 2, 0.05, 0.16, rear(x) - out + over, timber, Math.atan2(joint - plate, rear(x) - out + over) * -1) // prettier-ignore
  // Railings to the deck, and to the landing and its flight.
  railing(k, [l, at, out], [land[0], at, out])
  railing(k, [land[1], at, out], [r, at, out])
  railing(k, [l, at, rear(l) - 0.05], [l, at, out])
  railing(k, [r, at, rear(r) - 0.05], [r, at, out])
  railing(k, [land[0], at, out], [land[0], at, far])
  railing(k, [land[0], at, far], [land[1], at, far])
  const g = earth(k, y, foot, out - wide / 2),
    n = 15,
    going = (foot - land[1]) / n
  // Concrete closes the flight and its landing below.
  const string = bands(coat('render:#9d9382')),
    head = at - 0.12,
    base = g - 0.3
  side(k, s, [foot, far], [land[0], far], { tops: [[0, g + 0.05], [foot - land[1], head], [foot - land[0], head]], bands: string, base }) // prettier-ignore
  side(k, s, [land[0], out], [foot, out], { tops: [[0, head], [land[1] - land[0], head], [foot - land[0], g + 0.05]], bands: string, base }) // prettier-ignore
  side(k, s, [land[0], far], [land[0], out], { tops: head, bands: string, base })
  for (let i = 0; i < n; i++) {
    const top = g + ((n - i) / (n + 1)) * (at - g),
      x = land[1] + (i + 0.5) * going
    k.box(x, top - 0.13, out - wide / 2, going + 0.02, 0.26, wide - 0.08, concrete)
    k.box(x + going / 2, top - 0.02, out - wide / 2, 0.05, 0.045, wide - 0.08, '#d3cfc2')
  }
  for (const z of [far + 0.03, out - 0.03]) {
    const a: Point = [land[1], at - 0.32, z],
      b: Point = [foot, g - 0.05, z]
    k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.09, dim(concrete, 0.9), 4)
    railing(k, [land[1], at, z], [foot, g + 0.12, z], 1.0)
  }
}

/** Cars in the ports and the bed under the windows. */
export function flatsGround(k: Kit) {
  const yaw = yawOf(...flatsFront)
  parked(k, portCars.map(({ x, z, paint }) => ({ at: flatsAt(x, z), yaw: yaw - Math.PI / 2, paint })))
  const { l, r, out, high } = flatsBed,
    bed = flatsAt((l + r) / 2, 0)
  kerbside(k, aprons.row.line, aprons.row.roads)
  // Slabs below the deck, as far as the path of the court.
  const court: Vec2[] = [[-0.2, -8.05], [14.4, -8.55], [14.4, -11.2], [5.9, -11.2], [2.2, -9.7], [-0.2, -9.6]] // prettier-ignore
  pave(k, court.map((p) => flatsAt(...p)), -0.032, flags) // prettier-ignore
  for (const [i, [x, z, r, h]] of courtShrubs.entries()) bush(k, ...flatsAt(x, z), r, h, 830 + i)
  const corner = [flatsAt(l + 0.11, 0), flatsAt(l + 0.11, out - 0.11), flatsAt(r - 0.11, out - 0.11), flatsAt(r - 0.11, 0)] // prettier-ignore
  for (let i = 1; i < 4; i++) brickRun(k, corner[i - 1], corner[i], high, 0.215, buff)
  terrain(k, () =>
    k.at(bed[0], 0, bed[1], yaw, () => k.box(0, high - 0.08, out / 2 - 0.08, r - l - 0.4, 0.06, out - 0.3, '#4a3d31'))
  )
  for (let i = 0; i < 6; i++) {
    const [u, v] = flatsAt(l + 0.5 + (i * (r - l - 1)) / 5, out * 0.45)
    bush(k, u, v, 0.34 + (i % 3) * 0.05, 0.95 + ((i * 7) % 4) * 0.09, 810 + i)
  }
}
