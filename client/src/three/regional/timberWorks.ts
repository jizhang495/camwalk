import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, face, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import { room } from './homeFronts'
import { cladding } from './homeModern'
import {
  cherry,
  eastRing,
  first,
  links,
  mulberry,
  neck,
  origin,
  passageHigh,
  slabRing,
  slabs,
  south,
  storey,
  topOf,
  towerRing,
  walnut,
  westRing,
  yaw,
  type Link,
  type Slab,
  type Tower,
} from './timberWorksPlan'

// The flats of Timber Works: walls with real openings, balconies, loggias and
// sedum roofs, from the plan in timberWorksPlan.ts. Every wall is one of the
// lists below, with its bays in metres from the left as seen from outside.
const dark = coat('gault:#695c51'),
  pale = coat('gault:#ac9d8a'),
  red = coat('brick:#8a6a5e'),
  maroon = coat('board:#532b2d')
const frame = '#24282b',
  slate = '#474e54',
  iron = '#25292c',
  sedum = 'aggregate:#96705f',
  coping = 'metal:#a2a8aa'

/** Openings by letter: width, then foot and head over the floor. Those on the ground floor sit higher. */
const sizes = {
  // Window with a narrow side light in three panes.
  w: [1.5, 0.25, 2.35],
  n: [0.95, 0.25, 2.35],
  // Glazed doors to a balcony, with and without a third light.
  d: [2.85, 0.04, 2.25],
  e: [2.1, 0.04, 2.25],
  // Winter garden, and its opening round the corner.
  g: [2.65, 0.12, 2.4],
  s: [1.05, 0.12, 2.4],
  // Loggia behind the wall.
  l: [2.6, 0.06, 2.4],
  // Small window of a stair or bathroom.
  b: [1, 1.15, 2.3],
  m: [1.5, 1.05, 2.3],
  // Doors of stores, a shared entrance, and a way through.
  D: [1.05, 0, 2.2],
  S: [2.2, 0, 2.3],
  E: [2.5, 0, 2.45],
  P: [0, 0, passageHigh],
  V: [2.65, 0, 2.4],
  Q: [2.6, 0.12, 2.75],
} satisfies Record<string, [number, number, number]>
type Letter = keyof typeof sizes
/** Middle of a bay, its letter upstairs and on the ground, and the first storey that shows. */
type Bay = [x: number, up: Letter | '', ground?: Letter | '', from?: number]
type Balcony = {
  x: Vec2
  kind: 'solid' | 'bars'
  /** Between the walls of a recess, so without sides. */
  set?: boolean
  deep?: number
}
type Side = {
  brick: Coat
  bays?: Bay[]
  balconies?: Balcony[]
  /** Raised courses between the windows of two storeys. */
  bands?: 'courses' | 'line'
  pipes?: number[]
  /** Part of the edge, where the brick changes in one plane. */
  span?: Vec2
  /** Ground floor in another finish. */
  base?: Coat
}
type Block = { ring: Vec2[]; sides: (Side | Side[])[]; floors: number; level: number; low?: boolean }

const floorAt = (n: number) => (n ? first + (n - 1) * storey : 0)
const base = -0.75
type Hole = { x: number; w: number; low: number; top: number; letter: Letter; floor: number }

function holesOf(bays: Bay[], floors: number): Hole[][] {
  return bays.map(([x, up, ground = up, from = 0]) =>
    Array.from({ length: floors }, (_, floor): Hole | undefined => {
      const letter = floor ? up : ground
      if (!letter || floor < from) return
      const [wide, foot, head] = sizes[letter]
      const low = !floor && (letter === 'w' || letter === 'n') ? 0.95 : foot
      const y = floorAt(floor)
      return { x, w: wide || passageWide, low: low ? y + low : base, top: y + head, letter, floor }
    }).filter((h) => !!h)
  )
}
let passageWide = 4

/** Window or door set: glass, frame and bars as flat strips in front of one another. */
function glazing(k: Kit, h: Hole, z: number, seed: number) {
  const [l, r, b, t] = [h.x - h.w / 2, h.x + h.w / 2, h.low, h.top]
  const n = Math.round(h.x * 7 + h.floor * 11 + seed)
  const bar = 0.06
  const upright = (x: number, w = bar) => sheet(k, x - w / 2, x + w / 2, b, t, z + 0.035, frame)
  const level = (y: number, x0: number, x1: number, w = bar) =>
    sheet(k, x0, x1, y - w / 2, y + w / 2, z + 0.034, frame)
  const surround = () => {
    upright(l + bar / 2)
    upright(r - bar / 2)
    level(b + bar / 2, l, r)
    level(t - bar / 2, l, r)
  }
  // Some rooms have drawn a white curtain across part of the glass.
  const curtain = (from: number, to: number) => {
    if (n % 5 < 3)
      sheet(
        k,
        from,
        from + (to - from) * (n % 5 ? 0.45 + (n % 4) * 0.12 : 1),
        b + 0.05,
        t - 0.05,
        z + 0.012,
        n % 2 ? 'glass:#c3c8c9' : 'glass:#adb5b8'
      )
  }
  switch (h.letter) {
    case 'g':
    case 's': {
      // Behind the glass a small paved room with the doors of the flat.
      sheet(k, l, r, b, t, z, n % 4 ? 'glass:#39444c' : 'glass:#59646a')
      if (h.letter === 'g') sheet(k, l + 0.35, r - 0.5, b + 0.15, t - 0.35, z + 0.01, room(n))
      surround()
      const mid = l + h.w * 0.47
      if (h.letter === 'g') upright(mid)
      level(b + 1.12, l, r)
      sheet(
        k,
        l + bar,
        r - bar,
        b + bar,
        b + 1.09,
        z + 0.03,
        n % 2 ? 'plateGlass:#93a3a6' : 'plateGlass:#7f9094'
      )
      return
    }
    case 'd':
    case 'e': {
      sheet(k, l, r, b, t, z, room(n))
      surround()
      const a = l + (h.letter === 'd' ? 0.85 : 0.8),
        c = r - 0.95
      curtain(a, r - bar)
      upright(a, 0.08)
      if (h.letter === 'd') upright(c, 0.08)
      level(b + 1.05, l, a)
      return
    }
    case 'D':
    case 'S': {
      sheet(k, l, r, b, t, z, '#1d2536')
      surround()
      if (h.letter === 'S') upright(h.x, 0.03)
      for (const x of h.letter === 'S' ? [h.x - 0.12, h.x + 0.12] : [r - 0.2])
        k.box(x, 1.05, z + 0.06, 0.03, 0.3, 0.04, '#b9bcbd')
      return
    }
    case 'E': {
      sheet(k, l, r, b, t, z, 'glass:#4d585d')
      surround()
      upright(h.x - 0.55, 0.08)
      upright(h.x + 0.55, 0.08)
      level(2.12, l, r, 0.08)
      k.box(h.x + 0.42, 1.05, z + 0.06, 0.03, 0.42, 0.04, '#b9bcbd')
      return
    }
    case 'Q': {
      sheet(k, l, r, b, t, z, 'glass:#5c676a')
      surround()
      upright(h.x)
      return
    }
    case 'V': {
      // Planted screen of a store.
      sheet(k, l, r, b, t, z, 'foliage:#5d8238')
      surround()
      return
    }
    default: {
      sheet(k, l, r, b, t, z, room(n))
      surround()
      if (h.letter === 'b') return
      const a = l + Math.min(0.55, h.w * 0.42)
      curtain(a, r - bar)
      upright(a)
      const lights = t - b > 1.6 ? 3 : 2
      for (let i = 1; i < lights; i++) level(b + ((t - b) * i) / lights, l, a, 0.05)
    }
  }
}

/** Sides, head and foot of an opening. */
function reveals(k: Kit, { x, w, low, top }: Hole, deep: number, brick: Coat, foot?: string) {
  const [l, r, z] = [x - w / 2, x + w / 2, -deep]
  const side = shaded(brick, 0.72)
  const uv: Vec2[] = [
    [0, low],
    [deep, low],
    [deep, top],
    [0, top],
  ]
  face(k, [[l, low, 0], [l, low, z], [l, top, z], [l, top, 0]], side, uv) // prettier-ignore
  face(k, [[r, low, z], [r, low, 0], [r, top, 0], [r, top, z]], side, [uv[1], uv[0], uv[3], uv[2]]) // prettier-ignore
  const head: Point[] = [[l, top, z], [r, top, z], [r, top, 0], [l, top, 0]] // prettier-ignore
  face(k, head, shaded(brick, 0.45), [[l, 0], [r, 0], [r, deep], [l, deep]]) // prettier-ignore
  if (foot) {
    k.tri([l, low, 0], [r, low, 0], [r, low, z], foot)
    k.tri([l, low, 0], [r, low, z], [l, low, z], foot)
  }
}

/** Upright bars under a flat rail, between two points at the edge of a floor. */
function bars(k: Kit, x0: number, x1: number, y: number, z: number, high = 1.1) {
  const w = x1 - x0,
    x = (x0 + x1) / 2
  k.box(x, y + high, z, w, 0.045, 0.05, iron)
  sheet(k, x0, x1, y + 0.07, y + 0.11, z, iron)
  const n = Math.max(2, Math.round(w / 0.115))
  for (let i = 0; i <= n; i++) {
    const p = x0 + 0.01 + ((w - 0.02) * i) / n
    sheet(k, p - 0.009, p + 0.009, y + 0.09, y + high, z, iron)
  }
}
function balcony(k: Kit, { x: [l, r], kind, set, deep = 1.5 }: Balcony, y: number) {
  k.box((l + r) / 2, y - 0.17, deep / 2, r - l, 0.3, deep, slate)
  if (kind === 'solid') {
    cladding(k, [l, r], [y - 0.02, y + 1.12], deep - 0.03, 'zinc:' + slate)
    k.box((l + r) / 2, y + 1.13, deep - 0.05, r - l, 0.05, 0.08, slate)
  } else bars(k, l + 0.02, r - 0.02, y, deep - 0.05)
  if (set) return
  for (const [x, turn] of [
    [l, -Math.PI / 2],
    [r, Math.PI / 2],
  ])
    k.at(x, 0, 0, turn, () => {
      const [a, b] = x === l ? [0.03, deep - 0.05] : [0.05 - deep, -0.03]
      bars(k, a, b, y, -0.03)
    })
}

function loggia(k: Kit, h: Hole, brick: Coat, seed: number) {
  const deep = 1.45
  reveals(k, h, deep, brick, '#8f8d86')
  const [l, r] = [h.x - h.w / 2, h.x + h.w / 2]
  panel(k, l, r, h.low, h.top, -deep, shaded(brick, 0.62), 0)
  glazing(k, { ...h, x: h.x + 0.12, w: 2.2, top: h.top - 0.12, letter: 'd' }, -deep + 0.03, seed)
  if ((h.floor + Math.round(h.x)) % 3 === 1) {
    sheet(k, l, r, h.low + 0.05, h.low + 1.05, -0.08, '#2e3547')
    k.box(h.x, h.low + 1.08, -0.08, h.w, 0.05, 0.05, iron)
  } else bars(k, l, r, h.low - 0.05, -0.08)
}

/** One wall between two points of the plan, with the outdoors on +Z. */
function wall(k: Kit, w: number, side: Side, floors: number, top: number, seed: number) {
  const { brick, bays = [], balconies = [], bands, pipes = [] } = side
  const [from, to] = side.span ?? [0, w]
  const columns = holesOf(bays, floors)
  const lay = (x0: number, x1: number, y0: number, y1: number) => {
    if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3) return
    const paint = side.base
    if (!paint || y0 >= first) return panel(k, x0, x1, y0, y1, 0, brick, seed)
    if (y1 <= first) return panel(k, x0, x1, y0, y1, 0, paint)
    panel(k, x0, x1, y0, first, 0, paint)
    panel(k, x0, x1, first, y1, 0, brick, seed)
  }
  // Piers of full height, then what lies between them over and under the openings.
  // The pieces overlap by 3 mm, so that no light comes through the joints.
  let x = from
  bays.forEach((_, i) => {
    const holes = columns[i]
    if (!holes.length) return
    const half = Math.max(...holes.map((h) => h.w)) / 2
    const [l, r] = [holes[0].x - half, holes[0].x + half]
    lay(x, l, base, top)
    let y = base
    for (const h of holes) {
      lay(l - 0.003, r + 0.003, y, h.low)
      if (h.w / 2 < half - 0.01) {
        lay(l - 0.003, h.x - h.w / 2, h.low, h.top)
        lay(h.x + h.w / 2, r + 0.003, h.low, h.top)
      }
      y = h.top
    }
    lay(l - 0.003, r + 0.003, y, top)
    x = r
    for (const h of holes) {
      if (h.letter === 'P') continue
      const own = h.floor ? brick : (side.base ?? brick)
      if (h.letter === 'l') {
        loggia(k, h, own, seed)
        continue
      }
      const deep = 'ED'.includes(h.letter) ? 0.3 : 0.11
      reveals(k, h, deep, own)
      glazing(k, h, -deep, seed)
      if (h.low <= base) continue
      sheet(k, h.x - h.w / 2 - 0.02, h.x + h.w / 2 + 0.02, h.low - 0.05, h.low + 0.012, 0.014, frame)
      // Air brick beside the head.
      if (h.floor && 'wnde'.includes(h.letter)) {
        const ax = h.x - h.w / 2 - 0.42
        if (ax > from + 0.1) sheet(k, ax, ax + 0.21, h.top + 0.13, h.top + 0.2, 0.005, '#2a2623')
      }
      // Bricks on end over the head.
      if (!side.base || h.floor)
        face(
          k,
          [[h.x - h.w / 2, h.top, 0.004], [h.x + h.w / 2, h.top, 0.004], [h.x + h.w / 2, h.top + 0.215, 0.004], [h.x - h.w / 2, h.top + 0.215, 0.004]], // prettier-ignore
          shaded(brick, 0.93),
          [[0, h.x - h.w / 2], [0, h.x + h.w / 2], [0.215, h.x + h.w / 2], [0.215, h.x - h.w / 2]] // prettier-ignore
        )
    }
  })
  lay(x, to, base, top)
  const line = shaded(brick, 0.56)
  for (let n = 1; n < floors && bands; n++)
    for (const y of bands === 'courses' ? [-0.4, -0.25, -0.1, 0.05] : [-0.12])
      panel(k, from, to, floorAt(n) + y, floorAt(n) + y + 0.035, 0.006, line, seed)
  for (const p of pipes) {
    k.cyl(p, (top - 1 + base) / 2, 0.08, 0.05, 0.05, top - 1 - base, iron, 6)
    k.box(p, top - 0.95, 0.1, 0.22, 0.26, 0.18, iron)
  }
  for (const b of balconies) {
    for (let n = 1; n < floors; n++) balcony(k, b, floorAt(n))
    // Rainwater of the balconies.
    const x = b.x[1] - 0.35,
      high = floorAt(floors - 1) - 0.4
    k.cyl(x, high / 2, 0.06, 0.035, 0.035, high, iron, 5)
  }
}

/** Joint between two wings: glass from the canopy to the roof, with the shared door under it. */
function joint(k: Kit, w: number, top: number, floors: number, seed: number) {
  sheet(k, 0, w, base, top, 0, '#16191c')
  for (let n = 0; n < floors; n++) {
    const y = floorAt(n)
    const [b, t] = n ? [y - 0.05, y + 2.35] : [0.05, 2.5]
    sheet(k, 0.1, w - 0.1, b, t, 0.012, room(seed + n * 3))
    for (const p of [0.05, 1.15, w / 2 + 0.5, w - 1, w - 0.05]) sheet(k, p - 0.045, p + 0.045, b, t, 0.03, iron)
    if (n) sheet(k, 0, w, y + 0.95, y + 1.02, 0.03, iron)
  }
  k.box(w / 2, 2.72, 0.7, w - 0.02, 0.24, 1.4, '#1e2225')
  k.cyl(0.8, 2.59, 0.8, 0.09, 0.09, 0.03, '!#fff1cf', 10)
  k.box(w / 2 + 0.3, 1.05, 0.07, 0.03, 0.42, 0.04, '#b9bcbd')
}

const edgeOf = (k: Kit, [a, b]: Vec2, [c, d]: Vec2, paint: (w: number) => void) =>
  k.at(a, 0, b, Math.atan2(b - d, c - a), () => paint(Math.hypot(c - a, d - b)))

/** Level ground or roof inside an outline. */
export function fill(k: Kit, ring: Vec2[], y: number, paint: string) {
  const points = ring.map(([u, v]) => new Vector2(u, v))
  for (const t of ShapeUtils.triangulateShape(points, [])) {
    const [a, b, c] = t.map((i): Point => [ring[i][0], y, ring[i][1]])
    const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
    k.tri(a, up ? b : c, up ? c : b, paint)
  }
}

/** Flat roof with sedum, black inside the parapet and a pale coping on top. */
function deck(k: Kit, ring: Vec2[], top: number) {
  const roof = top - 0.95
  fill(k, ring, roof, sedum)
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    edgeOf(k, p, q, (w) => {
      sheet(k, 0.3, w - 0.3, roof, top, -0.3, '#191c1f')
      k.box(w / 2, top + 0.03, -0.14, w + 0.04, 0.07, 0.36, coping)
    })
  })
}
/** Vents, a stair box and roof lights, from the photographs from the air. */
function plant(k: Kit, u: number, v: number, top: number) {
  const roof = top - 0.95
  k.box(u, roof + 0.35, v, 2.4, 0.7, 1.5, '#c9c1ac')
  k.box(u + 2.2, roof + 0.25, v - 1.6, 1.3, 0.5, 1.3, '#b9bdbd')
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      d = 2.6 + (i % 3) * 1.5
    k.cyl(u + d * Math.cos(a), roof + 0.4, v + 0.7 * d * Math.sin(a), 0.07, 0.07, 0.8, '#d4d7d6', 6)
  }
}

function block(k: Kit, { ring, sides, floors, level }: Block, ground: number, i: number) {
  const top = topOf(floors)
  k.at(0, level - ground, 0, 0, () => {
    ring.forEach((p, j) => {
      const list = [sides[j]].flat()
      edgeOf(k, p, ring[(j + 1) % ring.length], (w) => {
        for (const side of list) wall(k, w, side, floors, top, i * 3 + j)
      })
    })
    deck(k, ring, top)
  })
}

const B = (x0: number, x1: number, kind: Balcony['kind'] = 'bars', rest: Partial<Balcony> = {}): Balcony => ({
  x: [x0, x1],
  kind,
  ...rest,
})
const plain = (brick: Coat): Side => ({ brick })
/** What the three towers share: the joint and the recess with its balconies. */
const recess: Side = { brick: pale, bays: [[1.5, 'n'], [4.3, 'd']], balconies: [B(0.02, neck.south - 14.2 - 0.02, 'bars', { set: true, deep: neck.deep - 0.04 })] } // prettier-ignore
const jointSide: Side = { brick: pale }

/** Sides in the order of towerRing: the park front from the south, then round by the north. */
const towerSides: Record<string, (Side | Side[])[]> = {
  south: [
    { brick: dark, bays: [[2.75, 'd'], [9.4, 'd', 'd']], balconies: [B(0.12, 5), B(7.7, 11.2)].map((b) => ({ ...b, kind: 'solid' })), pipes: [5.4] }, // prettier-ignore
    plain(dark),
    { brick: pale, bays: [[1.4, 'w'], [7, 'e']], balconies: [B(5, 9.1)], bands: 'courses', pipes: [10.1] }, // prettier-ignore
    {
      brick: pale,
      bays: [
        [2.1, 'w'],
        [5.9, 'w'],
        [9.5, 'w'],
      ],
      pipes: [0.2, 12.2],
    },
    plain(pale),
    jointSide,
    { brick: dark, bands: 'line' },
    {
      brick: dark,
      bays: [
        [3.6, 'w', 'w', 3],
        [7.4, 'w', 'w', 3],
        [11.9, 's'],
      ],
      bands: 'line',
    },
    {
      brick: dark,
      bays: [
        [2.4, 'g', 'g'],
        [6.7, 'g', 'S'],
        [11, 'g', 'V'],
      ],
      pipes: [0.2],
    },
    plain(pale),
    {
      brick: pale,
      bays: [
        [2.5, 'g', 'D'],
        [6.4, 'g', 'g'],
      ],
    },
    {
      brick: pale,
      bays: [
        [1.2, 's'],
        [4.4, 'w'],
        [7.8, 'w'],
        [11.2, 'w'],
      ],
      pipes: [13.8],
    },
    plain(pale),
    recess,
    plain(dark),
    {
      brick: dark,
      bays: [
        [2, 'w'],
        [5.7, 'w'],
        [9.4, 'w'],
      ],
      pipes: [11.9],
    },
  ],
  cherry: [
    { brick: dark, bays: [[3.2, 'w'], [11.2, 'e', 'w']], balconies: [B(9.9, 13.3, 'solid')], pipes: [0.25] }, // prettier-ignore
    { brick: dark, bands: 'line' },
    {
      brick: pale,
      bays: [
        [1.7, 'w'],
        [6.8, 'e'],
      ],
      balconies: [B(4.8, 9)],
      bands: 'courses',
    },
    {
      brick: pale,
      bays: [
        [1.9, 'w'],
        [5.6, 'w'],
        [9.4, 'w'],
      ],
      pipes: [0.2, 11.8],
    },
    plain(pale),
    jointSide,
    { brick: dark, bands: 'line' },
    { brick: dark, bays: [[2, 'w', '', 4], [4.9, 'w', '', 4], [7.8, 'w', '', 4], [9.9, 's', 's']], bands: 'line' }, // prettier-ignore
    {
      brick: dark,
      bays: [
        [2.6, 'g'],
        [7.5, 'g', 'S'],
        [12.4, 'g', 'g'],
      ],
      pipes: [0.2],
    },
    plain(pale),
    {
      brick: pale,
      bays: [
        [2.8, 'g', 'g'],
        [7, 'g', 'D'],
      ],
    },
    { brick: pale, bays: [[1.2, 's'], [3.9, 'w', '', 3], [7, 'w', '', 3], [10.1, 'w', '', 3]], pipes: [11.75] }, // prettier-ignore
    plain(pale),
    recess,
    plain(dark),
    { brick: dark, bays: [[1.8, 'w'], [5.4, 'n'], [8.4, 'e']], balconies: [B(4.7, 9.9)], bands: 'courses', pipes: [11.5] }, // prettier-ignore
  ],
  walnut: [
    { brick: dark, bays: [[3.4, 'w'], [11.6, 'e', 'w']], balconies: [B(10.3, 13.7, 'solid')], pipes: [0.25] }, // prettier-ignore
    { brick: dark, bands: 'line' },
    {
      brick: pale,
      bays: [
        [1.5, 'n', 'w'],
        [5.6, 'w', 'e'],
      ],
      bands: 'courses',
      pipes: [8.3],
    },
    {
      brick: pale,
      bays: [
        [2.2, 'e'],
        [5, 'n'],
        [8, 'w'],
      ],
      balconies: [B(0.15, 3.7)],
    },
    plain(pale),
    jointSide,
    { brick: dark, bands: 'line' },
    { brick: dark, bays: [[2.2, 'w', '', 2], [4.9, 'w', '', 2], [7.5, 'w', '', 2], [9.4, 's', 's']], bands: 'line', pipes: [0.15] }, // prettier-ignore
    [
      {
        brick: dark,
        bays: [
          [2.6, 'g'],
          [7.4, 'g', 'S'],
        ],
        pipes: [0.2],
        span: [0, 10.1],
      },
      { brick: pale, bays: [[11.6, 'w']], span: [10.1, 13.56] },
    ],
    plain(pale),
    {
      brick: pale,
      bays: [
        [2.4, 'g', 'g'],
        [6.4, 'g', 'g'],
      ],
    },
    { brick: pale, bays: [[1.2, 's'], [3.7, 'w', '', 4], [6.6, 'w', '', 4], [9.5, 'w', '', 4]], pipes: [11] }, // prettier-ignore
    plain(pale),
    { ...recess },
    plain(dark),
    { brick: dark, bays: [[1.6, 'w'], [4.7, 'w'], [7.5, 'e']], balconies: [B(3.8, 8.9)], bands: 'courses', pipes: [9.6] }, // prettier-ignore
  ],
}
/** In the order of slabRing: the park front, the north end, the railway front and the south end. */
const slabSides = (b: Slab): (Side | Side[])[] => {
  const over = 2,
    end = b.v[1] - b.v[0]
  return [
    { brick: pale, bays: [[1.5, 'w'], [5, 'e', 'd'], [8.6, 'w'], [11.7, 'e', 'd'], [14.6, 'n'], [17.1, 'e', 'w']], balconies: [B(3.1, 6.9), B(9.8, 13.6), B(15.4, 18.6)], bands: 'courses' }, // prettier-ignore
    plain(dark),
    { brick: dark, bays: [[1, 'w', 'E']], bands: 'line' },
    plain(dark),
    { brick: dark, bays: [[2.6, 'e', 'd']], balconies: [B(0.9, 4.4, 'solid')], bands: 'line' },
    { brick: dark, bays: [[2.4, 'e', 'd'], [6, 'w', 'w', over], [8.8, 'w', 'w', over], [end - 1.2, 's']], balconies: [B(0.4, 3.9, 'solid')], bands: 'line' }, // prettier-ignore
    {
      brick: dark,
      bays: [
        [2.4, 'g'],
        [6.2, 'g', 'S'],
      ],
      pipes: [0.2],
    },
    plain(dark),
    { brick: dark, bays: [[1.5, 'w', 'D']], bands: 'line' },
    plain(pale),
    {
      brick: pale,
      bays: [
        [2.5, 'g', 'S'],
        [6.9, 'g'],
        [11.3, 'g'],
        [15.9, 'g', 'g'],
      ],
    },
    {
      brick: pale,
      bays: [
        [1.2, 's'],
        [5, 'w', '', over],
        [end - 3.6, 'w', '', over],
      ],
      pipes: [end - 0.25],
    },
  ]
}

const linkBays: Record<string, { park: Side; rail: Side }> = {
  'link-1': {
    park: { brick: pale, bays: [[1.5, 'w', 'S'], [5.85, 'l', 'P'], [10.8, 'l', 'D'], [14.2, 'w', 'w']], pipes: [8.6] }, // prettier-ignore
    rail: { brick: pale, bays: [[1.7, 'w', 'D'], [5.6, 'n', 'b'], [10.18, 'n', 'P'], [14.4, 'b', 'D']], pipes: [15.7] }, // prettier-ignore
  },
  'link-2': {
    park: { brick: pale, bays: [[1.3, 'w', 'S'], [4.8, 'l', 'P'], [8.05, 'l', 'b'], [10.35, 'w', 'D']], pipes: [6.6] }, // prettier-ignore
    rail: { brick: pale, bays: [[1.1, 'n', 'b'], [3.4, 'n', 'n'], [6.42, 'w', 'P'], [10.1, 'b', 'D']], pipes: [10.95] }, // prettier-ignore
  },
  'link-3': {
    park: {
      brick: pale,
      bays: [
        [1.2, 'b', 'D'],
        [3.7, 'm', 'm'],
        [7.2, 'm', 'Q'],
        [9.8, 'm', 'D'],
      ],
      pipes: [5.6],
    },
    rail: { brick: pale, bays: [[1.9, 'w', 'm'], [4.3, 'b', 'D'], [6.9, 'b', 'D'], [9.3, 'w', 'm']], pipes: [5.6] }, // prettier-ignore
  },
  'link-4': {
    park: { brick: pale, bays: [[1.5, 'm', 'D'], [4.1, 'm', 'Q'], [7.6, 'm', 'Q'], [10, 'm', 'D']], pipes: [5.75] }, // prettier-ignore
    rail: { brick: pale, bays: [[1.9, 'w', 'm'], [4.4, 'b', 'D'], [7, 'b', 'D'], [9.4, 'w', 'm']], pipes: [5.7] }, // prettier-ignore
  },
}

/** A low link between two blocks, which close its ends, with the way through under it. */
function link(k: Kit, l: Link, ground: number, i: number) {
  const { u, v, floors, passage } = l,
    top = topOf(floors),
    { park, rail } = linkBays[l.name]
  k.at(0, l.level - ground, 0, 0, () => {
    passageWide = passage ? passage[1] - passage[0] : 4
    edgeOf(k, [u[0], v[1]], [u[1], v[1]], (w) => wall(k, w, park, floors, top, i))
    edgeOf(k, [u[1], v[0]], [u[0], v[0]], (w) => wall(k, w, rail, floors, top, i + 4))
    if (passage) {
      const inside = shaded(pale, 0.6)
      const [a, b] = passage
      edgeOf(k, [a, v[1]], [a, v[0]], (w) => panel(k, 0, w, base, passageHigh, 0, inside))
      edgeOf(k, [b, v[0]], [b, v[1]], (w) => panel(k, 0, w, base, passageHigh, 0, inside))
      const y = passageHigh
      k.tri([a, y, v[0]], [b, y, v[0]], [b, y, v[1]], '#b9b7ae')
      k.tri([a, y, v[0]], [b, y, v[1]], [a, y, v[1]], '#b9b7ae')
      for (const t of [0.25, 0.75])
        k.cyl((a + b) / 2, y - 0.02, v[0] + (v[1] - v[0]) * t, 0.13, 0.13, 0.03, '!#ffeec8', 10)
    }
    const roof = top - 0.95
    k.tri([u[0], roof, v[0]], [u[0], roof, v[1]], [u[1], roof, v[1]], sedum)
    k.tri([u[0], roof, v[0]], [u[1], roof, v[1]], [u[1], roof, v[0]], sedum)
    for (const [
      p,
      q,
    ] of [
      [[u[0], v[1]], [u[1], v[1]]],
      [[u[1], v[0]], [u[0], v[0]]],
    ] as [Vec2, Vec2][]) // prettier-ignore
      edgeOf(k, p, q, (w) => {
        sheet(k, 0, w, roof, top, -0.3, '#191c1f')
        k.box(w / 2, top + 0.03, -0.14, w - 0.01, 0.07, 0.36, coping)
      })
  })
}

/** Work on the plan of the chain, at the height where the model stands. */
const onPlan = (k: Kit, paint: () => void) => k.at(origin[0], 0, origin[1], yaw, paint)

export function paintChain(k: Kit, site: Feature) {
  const ground = foundationLevel(site)
  onPlan(k, () => {
    ;[south, cherry, walnut].forEach((t: Tower, i) => {
      block(
        k,
        { ring: towerRing(t), sides: towerSides[t.name], floors: t.floors, level: t.level },
        ground,
        i * 5
      )
      const [, b] = t.u,
        top = topOf(t.floors)
      k.at(0, t.level - ground, 0, 0, () => {
        edgeOf(k, [b - neck.joint + 0.02, neck.north], [b - neck.joint + 0.02, 14.2], (w) =>
          joint(k, w, top - 0.2, t.floors, i * 7)
        )
        plant(k, (t.u[0] + b) / 2, 13.5, top)
      })
    })
    slabs.forEach((s, i) => {
      block(k, { ring: slabRing(s), sides: slabSides(s), floors: s.floors, level: s.level }, ground, 17 + i * 5)
      k.at(0, s.level - ground, 0, 0, () => plant(k, s.notch[0], (s.v[0] + s.v[1]) / 2, topOf(s.floors)))
    })
    links.forEach((l, i) => link(k, l, ground, 31 + i))
  })
}

const westSides: Side[] = [
  {
    brick: pale,
    bays: [
      [3.2, 'w'],
      [7.2, 'w'],
    ],
    bands: 'courses',
    pipes: [0.2],
  },
  {
    brick: pale,
    bays: [
      [2, 'w'],
      [5.6, 'w'],
      [9.2, 'w'],
      [12.8, 's'],
    ],
    bands: 'courses',
    pipes: [0.2],
  },
  { brick: pale, bays: [[2.9, 'g', 'g'], [6.6, 'g', 'g'], [10.3, 'w', 'S'], [13.9, 'w', 'D'], [17.6, 'g', 'S'], [21.2, 'w', 'D'], [25, 'g', 'D'], [28.8, 'g', 'g']], bands: 'courses' }, // prettier-ignore
  {
    brick: pale,
    bays: [
      [1.2, 's'],
      [4.7, 'w'],
      [8.4, '', 'D'],
      [12.2, 'w'],
    ],
    bands: 'courses',
  },
]
const eastSides: Side[] = [
  plain(red),
  plain(red),
  { brick: red, base: maroon, bays: [[2.4, 'e', 'w'], [5.8, 'w', 'n'], [8.6, 'w', 'D'], [11.8, 'e', 'Q']], balconies: [B(1, 4.2, 'solid'), B(10.3, 13.6, 'solid')], pipes: [14.2] }, // prettier-ignore
  { brick: red, base: maroon, bays: [[1.95, '', 'Q']] },
  { brick: red, base: maroon },
  { brick: red, base: maroon, bays: [[1.2, '', 'E']] },
  { brick: red, base: maroon },
  {
    brick: red,
    base: maroon,
    bays: [
      [1.6, 'w', 'w'],
      [5.7, 'g', 'n'],
      [9.9, 'w', 'E'],
    ],
  },
  { brick: red, base: maroon, bays: [[1.4, 'w'], [4.4, 'w'], [7.4, 'w'], [10.4, 'g', 'Q'], [13.2, 'w']] }, // prettier-ignore
  plain(red),
]

export function paintMulberry(k: Kit, site: Feature) {
  const ground = foundationLevel(site),
    { floors, level, porch } = mulberry,
    top = topOf(floors)
  onPlan(k, () => {
    block(k, { ring: westRing, sides: westSides, floors, level }, ground, 3)
    k.at(0, level - ground, 0, 0, () => {
      // The park front of the red wing runs straight over the porch.
      const upper: Vec2[] = eastRing.filter((_, i) => i < 4 || i > 7)
      eastRing.forEach((p, j) => {
        if (j === 9) return
        const q = eastRing[(j + 1) % eastRing.length]
        const front = j > 2 && j < 8
        edgeOf(k, p, q, (w) => {
          if (front) wall(k, w, eastSides[j], 1, first, 40 + j)
          else wall(k, w, eastSides[j], floors, top, 40 + j)
        })
      })
      edgeOf(k, eastRing[3], eastRing[8], (w) =>
        k.at(0, first, 0, 0, () => upperFront(k, w, floors - 1, top - first))
      )
      // Ceiling of the porch.
      const [a, b, c, d] = eastRing.slice(4, 8).map(([u, v]): Point => [u, first - 0.02, v])
      k.tri(a, b, c, '#8b3a3f')
      k.tri(a, c, d, '#8b3a3f')
      k.box(
        (a[0] + d[0]) / 2,
        first - 0.02,
        (a[2] + d[2]) / 2,
        porch.y[1] - porch.y[0],
        0.02,
        0.02,
        iron,
        0,
        -mulberry.east.turn
      )
      deck(k, upper, top)
      // Glass between the two wings.
      edgeOf(k, [203.5, 17.6], [203.5, 21.4], (w) => joint(k, w, top - 0.2, floors, 5))
      plant(k, 212, 26, top)
      plant(k, 208, 10, top)
    })
  })
}
/** The three upper storeys of the red park front, from the first floor. */
function upperFront(k: Kit, w: number, floors: number, top: number) {
  const bays: Bay[] = [[4.6, 'w'], [8.2, 'w'], [12.7, 'g'], [16.9, 'w']] // prettier-ignore
  const paint = red
  let x = 0
  for (const [at, letter] of bays) {
    const [wide, low, head] = sizes[letter as Letter]
    const [l, r] = [at - wide / 2, at + wide / 2]
    panel(k, x, l, 0, top, 0, paint)
    let y = 0
    for (let n = 0; n < floors; n++) {
      const h: Hole = {
        x: at,
        w: wide,
        low: n * storey + low,
        top: n * storey + head,
        letter: letter as Letter,
        floor: n + 1,
      }
      panel(k, l - 0.003, r + 0.003, y, h.low, 0, paint)
      reveals(k, h, 0.11, paint)
      glazing(k, h, -0.11, 9)
      sheet(k, l - 0.02, r + 0.02, h.low - 0.05, h.low + 0.012, 0.014, frame)
      y = h.top
    }
    panel(k, l - 0.003, r + 0.003, y, top, 0, paint)
    x = r
  }
  panel(k, x, w, 0, top, 0, paint)
}
