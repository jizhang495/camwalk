import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cloister, piers } from './newCourtPlan'
import {
  aged,
  arch,
  battlements,
  both,
  buttress,
  course,
  deep,
  dressed,
  headLine,
  hoodMould,
  iron,
  ketton,
  lead,
  orders,
  parallel,
  pierced,
  pinnacle,
  pipe,
  quad,
  rib,
  ring,
  strip,
  type Light,
  type Point,
} from './newCourtStone'

// The cloister that closes the court to the south, 1829–31. Seven traceried
// windows on each side of the gate look over the Backs and seven open arches
// face them. Heights and widths are measured from photographs taken square on.
const { south, north, thick, bays } = cloister
const foot = -0.6
const inside = south - thick,
  court = north + thick
/** Springing and crown of the vault, and the flat of its lead. */
const rise = { spring: 3.05, crown: 5.32, lead: 6.02 }
// Inside the covered walk the backs of the piers stay in shade. The court
// and its bright walls should still be visible between them from the lawn.
const sheltered = 'stone:#705e50'

const middles = (side: -1 | 1) => {
  const p = piers(side),
    bay = p[1] - p[0]
  return { ends: p, bay, windows: p.slice(0, -1).map((u) => u + bay / 2) }
}

export function* cloisterWalk(k: Kit) {
  for (const side of [-1, 1] as const) {
    yield* southWall(k, side)
    yield* courtArches(k, side)
    yield* vault(k, side)
  }
}

/** The three-light window of the south wall, open to the air behind iron bars. */
const opening = (x: number, by = 0) => parallel(arch(x, 0.92, 1.24, 3.27, 1.59, 0, dressed), by)

function* southWall(k: Kit, side: -1 | 1) {
  const { ends, windows } = middles(side)
  const [l, r] = [ends[0], ends[bays]]
  k.at(0, 0, south, 0, () => {
    pierced(
      k,
      l,
      r,
      foot,
      5.55,
      ketton,
      windows.map((x) => opening(x, 0.3))
    )
    strip(
      k,
      l,
      r,
      0,
      [
        [0.11, foot],
        [0.11, 0.6],
        [0.15, 0.66],
        [0.15, 0.72],
        [0.02, 0.9],
      ],
      dressed,
      false
    )
    k.at(l, 0, 0, 0, () =>
      battlements(
        k,
        r - l,
        { foot: 5.53, head: 5.74, gap: 6.23, top: 6.71, back: 5.9 },
        { pitch: 0.76, slot: 0.27 }
      )
    )
  })
  // The inner face, with the same openings splayed towards the walk.
  k.at(0, 0, inside, Math.PI, () =>
    pierced(
      k,
      -r,
      -l,
      foot,
      rise.crown,
      sheltered,
      windows.map((x) => opening(-x, 0.14))
    )
  )
  yield
  for (const x of windows) {
    k.at(x, 0, south, 0, () => traceried(k))
    yield
  }
  k.at(0, 0, south, 0, () => {
    for (let i = 1; i < bays; i++) {
      const x = ends[i]
      buttress(k, x, 0.38, foot, [
        { top: 2.6, out: 0.6 },
        { top: 4.6, out: 0.44 },
      ])
      strip(
        k,
        x - 0.24,
        x + 0.24,
        0,
        [
          [0.66, foot],
          [0.66, 0.66],
          [0.7, 0.72],
          [0.6, 0.9],
        ],
        dressed
      )
      pinnacle(k, x, 0.17, { foot: 4.5, neck: 7.12, top: 8.65, half: 0.16 })
    }
  })
  // Corbels of the vault along the wall.
  k.at(0, 0, inside, Math.PI, () => {
    for (let i = 1; i < bays; i++) corbel(k, -ends[i], 0, rise.spring)
  })
}

function corbel(k: Kit, x: number, z: number, y: number) {
  const half: Vec2[] = [
    [x - 0.2, z],
    [x - 0.12, z + 0.17],
    [x + 0.12, z + 0.17],
    [x + 0.2, z],
  ]
  course(
    k,
    half,
    [
      [-0.16, y - 0.46],
      [-0.1, y - 0.3],
      [-0.02, y - 0.16],
      [0.03, y - 0.1],
      [0.03, y - 0.03],
      [-0.05, y],
    ],
    dressed,
    { caps: false }
  )
}

function traceried(k: Kit) {
  const o = opening(0)
  orders(k, o, 0.3, 0, 0.3, 2, [dressed, aged])
  hoodMould(k, o, 0.4, 0, 0.1, 0.11, aged, 0.02)
  // The sill sheds the rain well out of the wall.
  quad(k, [-1.28, 1.2, 0.07], [1.28, 1.2, 0.07], [0.95, 1.5, -0.3], [-0.95, 1.5, -0.3], aged)
  strip(
    k,
    -1.28,
    1.28,
    0,
    [
      [0, 1.02],
      [0.07, 1.06],
      [0.07, 1.2],
    ],
    aged
  )
  const z = -0.4
  // Behind the tracery the opening widens again.
  orders(k, { ...o, sill: 1.4 }, 0.14, -thick, -(thick - 0.46), 1, [deep])
  quad(k, [-1, 1.5, -0.3], [1, 1.5, -0.3], [1.06, 1.24, -thick - 0.06], [-1.06, 1.24, -thick - 0.06], dressed)

  const head = headLine(o, 7)
  const top = (x: number) => {
    for (let i = 1; i < head.length; i++)
      if (x <= head[i][0]) {
        const [a, p] = head[i - 1],
          [b, q] = head[i]
        return p + ((q - p) * (x - a)) / (b - a)
      }
    return o.spring
  }
  const m = 0.31,
    bar = 0.1,
    thin = 0.07
  for (const s of both) {
    rib(
      k,
      [
        [s * m, 1.46],
        [s * m, top(s * m)],
      ],
      z,
      bar,
      0.16
    )
    // Each mullion throws a branch over the outer light to the arch.
    rib(
      k,
      [
        [s * m, 3.42],
        [s * 0.36, 3.72],
        [s * 0.48, 4.02],
        [s * 0.67, 4.28],
      ],
      z,
      thin,
      0.14
    )
  }
  const ogee = (x: number, y: number, w: number, h: number): Vec2[] => [
    [x - w, y],
    [x - w * 0.88, y + h * 0.36],
    [x - w * 0.3, y + h * 0.7],
    [x, y + h],
    [x + w * 0.3, y + h * 0.7],
    [x + w * 0.88, y + h * 0.36],
    [x + w, y],
  ]
  const cusps = (x: number, y: number, w: number, h: number) => {
    for (const s of both)
      for (const f of both) {
        const a: Point = [x + s * w * 0.95, y + h * 0.16, z + f * 0.02],
          b: Point = [x + s * w * 0.6, y + h * 0.56, z + f * 0.02],
          tip: Point = [x + s * w * 0.42, y + h * 0.26, z]
        k.tri(a, tip, b, dressed)
      }
  }
  for (const [x, w, h] of [
    [0, 0.31, 0.52],
    [-0.61, 0.29, 0.46],
    [0.61, 0.29, 0.46],
  ]) {
    rib(k, ogee(x, 3.2, w, h), z, thin, 0.12)
    cusps(x, 3.2, w, h)
  }
  rib(
    k,
    [
      [0, 3.7],
      [0, top(0)],
    ],
    z,
    thin,
    0.13
  )
  // Two tiers of small lights fill the middle of the head.
  for (const y of [3.86, 4.3])
    for (const s of both) {
      const x = s * m * 0.5,
        w = m * 0.5
      rib(
        k,
        [
          [x - w, y],
          [x, y + 0.22],
          [x + w, y],
        ],
        z,
        0.05,
        0.1
      )
    }
  // A foiled piercing over each outer light.
  for (const s of both)
    rib(
      k,
      [
        [s * 0.36, 3.74],
        [s * 0.55, 3.8],
        [s * 0.7, 3.98],
        [s * 0.72, 4.16],
      ],
      z,
      0.05,
      0.1
    )
  // Saddle bars in the lights.
  const flat = (a: number, b: number, c: number, d: number) =>
    quad(k, [a, b, z - 0.03], [c, b, z - 0.03], [c, d, z - 0.03], [a, d, z - 0.03], iron)
  for (let i = 1; i < 9; i++) {
    const y = 1.5 + i * 0.215
    flat(-0.92, y - 0.012, 0.92, y + 0.012)
  }
  for (const x of [-0.61, 0, 0.61]) flat(x - 0.012, 1.5, x + 0.012, 3.5)
}

const arcade = (x: number, by = 0): Light => parallel(arch(x, cloister.arch, foot, 2.28, 2.52, 0, dressed), by)

function* courtArches(k: Kit, side: -1 | 1) {
  const { ends, windows } = middles(side)
  const l = -ends[bays],
    r = -ends[0]
  k.at(0, 0, north, Math.PI, () => {
    pierced(
      k,
      l,
      r,
      foot,
      5.55,
      ketton,
      windows.map((u) => arcade(-u, 0.27))
    )
    k.at(l, 0, 0, 0, () =>
      battlements(
        k,
        r - l,
        { foot: 5.53, head: 5.74, gap: 6.23, top: 6.71, back: 5.9 },
        { pitch: 0.76, slot: 0.27 }
      )
    )
    for (const u of windows) {
      const o = arcade(-u)
      orders(k, o, 0.27, 0, thick, 3, [dressed, aged, deep])
      hoodMould(k, o, 0.36, 0, 0.1, 0.1, aged, 0)
    }
  })
  yield
  k.at(0, 0, court, 0, () =>
    pierced(
      k,
      ends[0],
      ends[bays],
      foot,
      rise.crown,
      sheltered,
      windows.map((u) => arcade(u))
    )
  )
  k.at(0, 0, north, Math.PI, () => {
    for (let i = 1; i < bays; i++) {
      const x = -ends[i]
      buttress(k, x, 0.42, foot, [
        { top: 2.62, out: 0.62 },
        { top: 4.5, out: 0.46 },
        { top: 6.25, out: 0.26 },
      ])
      strip(
        k,
        x - 0.42,
        x + 0.42,
        0,
        [
          [0.72, foot],
          [0.72, 0.18],
          [0.68, 0.24],
          [0.68, 0.62],
          [0.78, 0.7],
          [0.78, 0.76],
          [0.6, 0.94],
          [0, 0.94],
        ],
        dressed
      )
    }
    // One downpipe serves each half of the lead roof.
    const x = -ends[side < 0 ? 5 : 2]
    k.rod(x - 0.27, 0.2, 0.12, x - 0.27, 5.2, 0.12, 0.045, pipe, 8)
    k.box(x - 0.27, 5.28, 0.14, 0.26, 0.26, 0.2, pipe)
    for (const y of [1.2, 3.2]) k.box(x - 0.27, y, 0.09, 0.16, 0.06, 0.12, pipe)
  })
  k.at(0, 0, court, 0, () => {
    for (let i = 1; i < bays; i++) corbel(k, ends[i], 0, rise.spring)
  })
  yield
}

const web = 'stone:#ac9e89'
/** Height of the pointed vault above the springing, across and along a bay. */
const profile = (t: number) => {
  // Two centred, like the arches under it.
  const f = Math.min(1, Math.abs(t)),
    r = 1.45
  return Math.sqrt(Math.max(0, r * r - (f + r - 1) ** 2)) / Math.sqrt(r * r - (r - 1) ** 2)
}

/** A hanging moulding under a vault. */
export function vaultRib(k: Kit, line: Point[], w = 0.11, d = 0.1, tint = dressed) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1,
      p = (-(b[2] - a[2]) / l) * w * 0.5,
      q = ((b[0] - a[0]) / l) * w * 0.5
    const edge = ([x, y, z]: Point, s: number): Point => [x + s * p, y + 0.02, z + s * q],
      low = ([x, y, z]: Point): Point => [x, y - d, z]
    const uv: Vec2[] = [
      [0, 0],
      [l, 0],
      [l, 0.1],
      [0, 0.1],
    ]
    quad(k, edge(a, -1), edge(b, -1), low(b), low(a), tint, uv)
    quad(k, low(a), low(b), edge(b, 1), edge(a, 1), tint, uv)
  }
}

function* vault(k: Kit, side: -1 | 1) {
  const { windows, bay } = middles(side)
  const mid = (inside + court) / 2,
    deepness = (inside - court) / 2,
    tall = rise.crown - rise.spring
  // Closer together where the curve is steep.
  const nodes = [-1, -0.86, -0.62, -0.32, 0, 0.32, 0.62, 0.86, 1]
  const height = (a: number, b: number) => rise.spring + tall * Math.max(profile(a), profile(b))
  for (const u of windows) {
    const at = (a: number, b: number, drop = 0): Point => [
      u + (a * bay) / 2,
      height(a, b) - drop,
      mid + b * deepness,
    ]
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const [a, b, c, d] = [nodes[i], nodes[j], nodes[i + 1], nodes[j + 1]]
        const p = [at(a, b), at(c, b), at(c, d), at(a, d)]
        const uv = p.map(([x, y, z]): Vec2 => [x + y * 0.3, z + y])
        // Seen from below. The ground fold follows the groin.
        if (i < 4 === j < 4) {
          k.tri(p[0], p[1], p[2], web, [uv[0], uv[1], uv[2]])
          k.tri(p[0], p[2], p[3], web, [uv[0], uv[2], uv[3]])
        } else {
          k.tri(p[0], p[1], p[3], web, [uv[0], uv[1], uv[3]])
          k.tri(p[1], p[2], p[3], web, [uv[1], uv[2], uv[3]])
        }
      }
    const steps = [0, 0.14, 0.38, 0.68, 1]
    const curve = (from: Vec2, to: Vec2) =>
      steps.map((t) => at(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, 0.02))
    for (const a of both)
      for (const b of both) {
        vaultRib(k, curve([a, b], [0, 0]))
        // Tiercerons meet the ridge half way to the wall and to the next bay.
        vaultRib(k, curve([a, b], [a * 0.5, 0]), 0.09, 0.08)
        vaultRib(k, curve([a, b], [0, b * 0.5]), 0.09, 0.08)
      }
    vaultRib(k, [at(-1, 0), at(0, 0), at(1, 0)], 0.09, 0.08)
    vaultRib(k, [at(0, -1), at(0, 0), at(0, 1)], 0.09, 0.08)
    vaultRib(
      k,
      nodes.map((b) => at(-1, b, 0.01)),
      0.16,
      0.14
    )
    const boss = (a: number, b: number, r: number) => {
      const [x, y, z] = at(a, b)
      course(
        k,
        ring(x, z, r, 6),
        [
          [-r, y - 0.17],
          [-r * 0.3, y - 0.16],
          [0, y - 0.02],
        ],
        aged,
        { closed: true }
      )
    }
    boss(0, 0, 0.17)
    yield
  }
  // Lead behind the battlements, falling to both gutters.
  const [l, r] = [windows[0] - bay / 2, windows[bays - 1] + bay / 2]
  const s = south - 0.3,
    t = north + 0.3
  quad(k, [l, 5.9, s], [r, 5.9, s], [r, rise.lead, mid], [l, rise.lead, mid], lead)
  quad(k, [l, rise.lead, mid], [r, rise.lead, mid], [r, 5.9, t], [l, 5.9, t], lead)
  for (let x = l + 0.6; x < r; x += 1.8) {
    k.box(x, 5.98, (s + mid) / 2, 0.05, 0.05, s - mid, lead, 0.06)
    k.box(x, 5.98, (t + mid) / 2, 0.05, 0.05, mid - t, lead, -0.06)
  }
}
