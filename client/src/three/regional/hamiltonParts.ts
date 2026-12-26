import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  archedSash,
  black,
  coat,
  dim,
  flat,
  lid,
  mullioned,
  on,
  onFacet,
  panel,
  rim,
  roof,
  sheet,
  sides,
  skirt,
  slope,
  spread,
  white,
  type Coat,
  type Point,
} from './defrevilleParts'
import { onMap, place, plots, tread, type Site } from './hamiltonPlan'
import { arch, cut, leaves, reveal, ring, type Hole } from './tenisonMasonry'
import { thicket } from './ruralParts'

// Parts which the houses between Chesterton Road and Hamilton Road share:
// painted hoods and doorways, canted bays, dormers, iron railings, steps and
// garden walls. Plan points lie at (u, y, -v), as in defrevilleParts.ts.

export const iron = '#26282a'

/** Paint in the frame of a plot: X along the front, -Z into it. */
export function onSite(k: Kit, site: Site, paint: () => void) {
  const { x, z, yaw } = place(site)
  k.at(x, 0, z, yaw, paint)
}

/** Moulded hood with a keystone and level ends over a segmental window. */
export function hood(
  k: Kit,
  { x, w, head, rise = 0.12 }: Omit<Hole, 'sill'>,
  tint: string,
  ends: Vec2 = [1, 1]
) {
  arch(k, { x, w, sill: 0, head, rise }, 0.27, tint, 0.065)
  for (const [i, s] of [
    [0, -1],
    [1, 1],
  ]) {
    if (!ends[i]) continue
    k.box(x + s * (w / 2 + 0.11), head - rise + 0.03, 0.025, 0.26, 0.24, 0.09, tint)
    k.box(x + s * (w / 2 + 0.11), head - rise - 0.1, 0.03, 0.19, 0.06, 0.08, dim(tint, 0.9))
  }
  k.box(x, head + 0.15, 0.05, 0.22, 0.44, 0.13, tint)
  k.box(x, head + 0.37, 0.055, 0.28, 0.06, 0.15, tint)
}

/** Round-headed doorway: hood, fanlight, six-panel leaf and a lit number if one is seen. */
export function doorway(
  k: Kit,
  { x, w, sill, head }: Hole,
  look: { hood: string; door: string; trim?: string; number?: string; deep?: number }
) {
  const { deep = 0.2, trim = white } = look
  const rise = w / 2,
    spring = head - rise,
    leaf = spring - 0.09
  arch(k, { x, w, sill, head, rise }, 0.32, look.hood, 0.08)
  arch(k, { x, w: w + 0.5, sill, head: head + 0.25, rise: rise + 0.25 }, 0.09, look.hood, 0.12)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.22), spring - 0.06, 0.035, 0.52, 0.17, 0.12, look.hood)
    k.box(x + s * (w / 2 + 0.2), spring - 0.18, 0.03, 0.42, 0.08, 0.09, dim(look.hood, 0.9))
  }
  k.box(x, head + 0.14, 0.07, 0.24, 0.5, 0.17, look.hood)
  k.box(x, head + 0.4, 0.075, 0.31, 0.07, 0.2, look.hood)
  // Behind the brick jambs stands a white frame.
  sheet(k, x - w / 2, x + w / 2, sill, spring, -deep, trim)
  archedSash(k, { x, w, sill: spring - 0.02, head, rise }, -deep, trim, 1, false)
  k.box(x, spring - 0.04, -deep + 0.04, w, 0.09, 0.09, trim)
  leaves(k, x, sill + 0.03, w - 0.13, leaf - sill - 0.03, -deep + 0.03, 1, look.door, [
    [0.2, 0.72, false],
    [0.86, 1.3, false],
    [1.44, 1.86, false],
  ])
  k.box(x, sill + 0.79, -deep + 0.065, 0.24, 0.05, 0.02, '#b49a5a')
  k.ball(x + w * 0.33, sill + 1.02, -deep + 0.08, 0.035, 0.035, 0.035, '#b49a5a')
  if (look.number)
    k.sign(x, spring + rise * 0.4, -deep + 0.03, 0.28, 0.2, look.number, '#3a4650', '#f4f2ea', 0, {
      border: false,
      pixelsPerMetre: 700,
      height: 0.9,
    })
}

export type Level = {
  low: number
  top: number
  /** Rise of the window heads. */
  rise?: number
}
export type Bay = {
  line: Vec2[]
  /** Painted or stone face, and the finish of its foot. */
  tint: string
  foot: Coat
  /** Where the foot starts, below the ground if not given. */
  base?: number
  /** Where the foot ends and the painted face starts. */
  from: number
  top: number
  floors: Level[]
  /** Width of the windows on a side of a given length. */
  light?: (length: number) => number
  frame?: string
  /** Sashes side by side on the front. */
  pair?: boolean
  /** Small window into the cellar. */
  cellar?: Vec2
}
/** Canted bay with a smooth face: windows set back in it and mouldings at every floor. */
export function facedBay(k: Kit, b: Bay) {
  const { line, tint, from, top, floors, frame = white, light = (l) => l - 0.46 } = b
  sides(k, line, (l, i) => {
    const front = i === (line.length - 2) / 2
    const w = light(l)
    if (b.cellar) {
      const hole: Hole = { x: l / 2, w: w * 0.92, sill: b.cellar[0], head: b.cellar[1] }
      cut(
        k,
        [
          [0, -0.16],
          [l, -0.16],
          [l, from],
          [0, from],
        ],
        [ring(hole)],
        b.foot.tint,
        0,
        b.foot.gain
      )
      reveal(k, ring(hole), 0, -0.1, frame)
      sheet(k, hole.x - hole.w / 2, hole.x + hole.w / 2, hole.sill, hole.head, -0.09, 'glass:#2b333b')
      k.box(l / 2, (hole.sill + hole.head) / 2, -0.07, hole.w, 0.05, 0.05, frame)
      for (const s of [-1, 1])
        k.box(
          l / 2 + s * (hole.w / 2 - 0.02),
          (hole.sill + hole.head) / 2,
          -0.065,
          0.05,
          hole.head - hole.sill,
          0.06,
          frame
        )
    } else panel(k, 0, l, b.base ?? -0.16, from, 0, b.foot)
    const holes = floors.map(({ low, top: head, rise }): Hole => ({ x: l / 2, w, sill: low, head, rise }))
    cut(
      k,
      [
        [0, from],
        [l, from],
        [l, top],
        [0, top],
      ],
      holes.map((h) => ring(h)),
      tint
    )
    for (const h of holes) {
      reveal(k, ring(h), 0, -0.12, tint)
      const lights = front && b.pair ? 2 : 1
      for (let j = 0; j < lights; j++) {
        const each = w / lights
        const x = h.x + (j - (lights - 1) / 2) * each
        archedSash(k, { ...h, x, w: each, rise: h.rise ?? 0.03 }, -0.12, frame)
      }
      if (lights === 2) k.box(h.x, (h.sill + h.head) / 2, -0.06, 0.13, h.head - h.sill, 0.12, tint)
      // Sill on two small brackets.
      rim(k, l, h.sill - 0.11, h.sill, 0.1, tint)
      for (const s of [-1, 1]) k.box(l / 2 + s * w * 0.46, h.sill - 0.2, 0.035, 0.11, 0.16, 0.1, tint)
    }
    rim(k, l, top - 0.22, top - 0.12, 0.07, tint)
    rim(k, l, top - 0.12, top, 0.15, tint)
  })
}
/** Parapet with battlements over a bay. */
export function battlements(k: Kit, line: Vec2[], y: number, high: number, tint: string) {
  sides(k, line, (l) => {
    panel(k, 0, l, y, y + high, 0, flat(tint))
    const n = Math.max(2, Math.round(l / 0.48))
    for (let i = 0; i < n; i++) {
      k.box(((i + 0.5) * l) / n, y + high + 0.14, -0.06, (l / n) * 0.56, 0.3, 0.16, tint)
      k.box(((i + 0.5) * l) / n, y + high + 0.3, -0.055, (l / n) * 0.62, 0.05, 0.2, tint)
    }
    k.box(l / 2, y + high + 0.01, -0.06, l, 0.04, 0.2, tint)
    k.box(l / 2, y + 0.2, -0.13, l, 0.44, 0.05, dim(tint, 0.8))
  })
  lid(k, line, y + 0.06, '#7d8285')
}
/** Tiled or leaded hip which leans on the wall over a canted bay. */
export function bayHip(
  k: Kit,
  line: Vec2[],
  y: number,
  rise: number,
  cover: Coat,
  board = white,
  flatTop = 0.55
) {
  const edge = spread(line, 0.2)
  const mid = (line[0][0] + line.at(-1)![0]) / 2
  lid(k, edge, y - 0.02, dim(board, 0.66), true)
  sides(k, edge, (l) => {
    k.box(l / 2, y + 0.01, -0.02, l + 0.05, 0.13, 0.05, board)
    k.box(l / 2, y + 0.06, 0.03, l + 0.06, 0.08, 0.1, black)
  })
  const top = line.map(([x, out]): Vec2 => [mid + (x - mid) * flatTop, out * 0.06])
  skirt(k, edge, y + 0.08, top, y + rise, cover)
}

export type Dormer = {
  /** Middle, face and width. */
  u: number
  v: number
  w: number
  foot: number
  eaves: number
  apex: number
  /** Where its ridge meets the main roof. */
  back: number
  cover: Coat
  cheek: Coat
  face?: Coat
  board?: string
  frame?: string
  /** Sill and head of the window. */
  low: number
  top: number
  lights?: number
  small?: number
  /** Pierced boards with a spike on the gable. */
  fancy?: boolean
  over?: number
  /** Side it looks to: 0 the street, 1 the end of u, 2 the back. */
  turn?: 0 | 1 | 2
}
/** Gabled dormer. Its face, cheeks and roof run back into the slope behind. */
export function dormer(k: Kit, d: Dormer) {
  const { u, v, w, foot, eaves, apex, back, board = white, frame = white, over = 0.16 } = d
  const front = d.face ?? flat(white)
  const turn = d.turn ?? 0
  k.at(u, 0, -v, turn === 0 ? 0 : turn === 1 ? Math.PI / 2 : Math.PI, () => {
    const half = w / 2,
      deep = back - v
    panel(k, -half, half, foot, eaves, 0, front)
    const [l, r, t]: Point[] = [
      [-half, eaves, 0],
      [half, eaves, 0],
      [0, apex, 0],
    ]
    k.tri(l, r, t, front.tint, undefined, [front.gain, front.gain, front.gain])
    const lights = d.lights ?? 2,
      wide = w - 0.3
    k.at(-wide / 2, 0, 0.078, 0, () =>
      mullioned(k, wide, d.low, d.top, lights, { transom: d.small ? 0.5 : 0, frame, small: d.small ?? 1 })
    )
    k.box(0, d.low - 0.05, 0.07, wide + 0.12, 0.08, 0.19, frame)
    // Cheeks: triangles down to the slope, a little too long so that no gap shows.
    for (const s of [-1, 1])
      onFacet(k, s < 0 ? [-half, -deep] : [half, 0], s < 0 ? [-half, 0] : [half, -deep], (long) =>
        panel(k, 0, long, foot, eaves, 0, d.cheek)
      )
    roof(k, {
      u: [-half, half],
      v: [0, deep],
      along: 'v',
      eaves,
      ridge: apex,
      ends: ['gable', 'plain'],
      over,
      verge: 0.17,
      cover: d.cover,
      board,
      gutter: false,
    })
    if (!d.fancy) return
    // Scalloped boards and a spike.
    const n = 5
    for (const s of [-1, 1])
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n
        k.cyl(s * half * (1 - t) * 1.12, eaves + (apex - eaves) * t - 0.2, 0.17, 0.06, 0.06, 0.03, board, 8)
      }
    k.box(0, apex + 0.12, 0.17, 0.06, 0.62, 0.06, board)
    k.box(0, apex - 0.24, 0.165, 0.34, 0.05, 0.04, board)
    k.ball(0, apex + 0.45, 0.17, 0.045, 0.07, 0.045, board)
  })
}
/** Low crest of dark ridge tiles: a capping with a row of loops. */
export function ridgeCrest(k: Kit, a: Point, b: Point, tint: string, loops = true) {
  const long = Math.hypot(b[0] - a[0], b[2] - a[2])
  k.at((a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2, Math.atan2(a[2] - b[2], b[0] - a[0]), () => {
    for (const s of [-1, 1]) k.box(0, -0.03, s * 0.07, long, 0.03, 0.17, tint, s * 0.75)
    k.box(0, 0.04, 0, long, 0.05, 0.05, tint)
    if (!loops) return
    const n = Math.round(long / 0.34)
    for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * long, 0.11, 0, 0.19, 0.1, 0.03, tint)
  })
}

/** Straight iron railing or gate: bars between two rails, with spikes. */
export function railing(
  k: Kit,
  long: number,
  low: number,
  high: number,
  { tint = iron, every = 0.15, spikes = true, thick = 0.02 } = {}
) {
  const h = high - low
  k.box(long / 2, high - 0.12, 0, long, 0.035, 0.03, tint)
  k.box(long / 2, low + 0.08, 0, long, 0.035, 0.03, tint)
  const n = Math.max(1, Math.round(long / every))
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * long) / n
    // Pointed bars stand a little above the top rail.
    k.box(x, low + (h + (spikes ? 0.05 : -0.1)) / 2, 0, thick, h + (spikes ? 0.05 : -0.1), thick, tint)
  }
}
/** Steps down from a door towards the street. */
export function steps(
  k: Kit,
  x: number,
  wide: number,
  floor: number,
  out: number,
  count: number,
  tint: string
) {
  const rise = floor / count
  // The top step reaches a little way into the wall, so that its back is hidden.
  k.box(x, floor / 2 - 0.08, out / 2 - 0.02, wide, floor + 0.16, out + 0.04, tint)
  for (let i = 1; i < count; i++) {
    const top = floor - i * rise
    k.box(x, top / 2 - 0.08, out + (i - 0.5) * tread, wide, top + 0.16, tread, dim(tint, i % 2 ? 0.96 : 1))
    k.box(x, top - 0.02, out + i * tread - 0.01, wide + 0.02, 0.045, 0.05, dim(tint, 1.08))
  }
}
/** Wall which falls from the house to the garden gate, with a rounded coping. */
export function fallingWall(k: Kit, u: number, [near, far]: Vec2, [high, low]: Vec2, brick: Coat, cap: string) {
  const half = 0.13
  for (const s of [-1, 1])
    on(k, s < 0 ? [u - half, near] : [u + half, far], s < 0 ? [u - half, far] : [u + half, near], (l) => {
      const [a, b] = s < 0 ? [high, low] : [low, high]
      const line: Vec2[] = [
        [0, -0.16],
        [l, -0.16],
        [l, b],
        [0, a],
      ]
      cut(k, line, [], brick.tint, 0, brick.gain)
    })
  const long = Math.hypot(near - far, high - low)
  k.box(
    u,
    (high + low) / 2 + 0.05,
    -(near + far) / 2,
    0.36,
    0.12,
    long + 0.06,
    cap,
    Math.atan2(high - low, near - far)
  )
  k.box(
    u,
    (high + low) / 2 + 0.12,
    -(near + far) / 2,
    0.24,
    0.06,
    long + 0.06,
    cap,
    Math.atan2(high - low, near - far)
  )
}

export type Grounds = {
  brick?: Coat
  coping?: string
  leaves?: string[]
  core?: string[]
  board?: string
  /** Paving and beds in plan points. */
  paving?: { ring: Vec2[]; finish: string; y?: number }[]
}
const privet = ['#93ab62', '#7f9a52', '#a3b771', '#6d8846'],
  privetCore = ['#566f35', '#4e6630', '#5f783b']

/** Garden walls, railings, hedges, paths and shrubs of a plot. */
export function grounds(k: Kit, site: Site, look: Grounds = {}) {
  if (k.scope === 'building') return
  const at = onMap(site)
  const { brick = coat('gault:#b3a27c'), coping = '#a5967a', board = '#8b775f' } = look
  for (const { kind, line, high, deep } of plots[site].boundaries)
    if (kind === 'hedge')
      thicket(
        k,
        line.map(([u, v]) => at(u, v)),
        deep + 0.12,
        high,
        { rough: 0.06, sprays: 13, size: 0.4, tints: look.leaves ?? privet, core: look.core ?? privetCore }
      )
  onSite(k, site, () => {
    for (const { kind, line, high, deep, foot = 0 } of plots[site].boundaries) {
      if (kind === 'hedge') continue
      line.slice(1).forEach((b, i) => {
        const a = line[i]
        const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
          n = Math.max(1, Math.round(long / 2.4)),
          l = long / n
        const built = kind === 'wall' ? high : foot
        for (let j = 0; j < n; j++) {
          const t = (j + 0.5) / n
          terrain(k, () =>
            k.at(
              a[0] + (b[0] - a[0]) * t,
              0,
              -(a[1] + (b[1] - a[1]) * t),
              Math.atan2(b[1] - a[1], b[0] - a[0]),
              () => {
                if (built) {
                  k.box(0, built / 2 - 0.1, 0, l, built + 0.12, deep - 0.03, brick.tint)
                  k.box(0, built - 0.02, 0, l, 0.08, deep + 0.03, coping)
                }
                if (kind === 'rail' || kind === 'gate')
                  k.at(-l / 2, 0, 0, 0, () => railing(k, l, built + (kind === 'gate' ? 0.06 : 0), high))
                if (kind === 'fence') boards(k, l, high, board, j + i * 7)
                if (kind === 'knee') {
                  k.box(0, high - 0.07, 0, l, 0.12, 0.1, board)
                  for (const s of [-1, 0, 1]) k.box((s * l) / 2, high / 2 - 0.05, 0, 0.1, high, 0.1, board)
                }
              }
            )
          )
        }
        if (kind === 'fence' || kind === 'knee') return
        // Piers at the ends of a run.
        for (const [p, end] of [
          [a, i === 0],
          [b, i === line.length - 2],
        ] as const) {
          if (!end) continue
          terrain(k, () => {
            if (kind === 'gate') k.box(p[0], high / 2 + 0.05, -p[1], 0.06, high + 0.12, 0.06, iron)
            else if (high < 1.4) {
              k.box(p[0], high / 2, -p[1], 0.36, high + 0.3, 0.36, brick.tint)
              k.box(p[0], high + 0.18, -p[1], 0.44, 0.09, 0.44, coping)
            }
          })
        }
      })
    }
    for (const { ring: points, finish, y = -0.014 } of look.paving ?? []) pave(k, points, finish, y)
    for (const {
      at: [u, v],
      wide,
      high,
      tint = '#5d7440',
      seed = u * 3 + v,
    } of plots[site].shrubs ?? [])
      rigid(k, k.ground(u, -v), () => leafyShrub(k, [u, 0, -v], wide, high, foliage(tint), { seed }))
  })
}
/** A piece of ground in plan points, over the lawn. */
export function pave(k: Kit, points: Vec2[], finish: string, y = -0.014) {
  if (k.scope === 'building') return
  const area = points.reduce((s, [u, v], i) => {
    const [a, b] = points[(i + 1) % points.length]
    return s + u * b - v * a
  }, 0)
  const order = area > 0 ? points : points.slice().reverse()
  terrain(k, () =>
    k.convexGround(
      order.map(([u, v]): Vec2 => [u, -v]),
      y,
      finish
    )
  )
}
/** Chequered path of tiles laid on their corners. */
export function chequers(k: Kit, [u0, u1]: Vec2, [v0, v1]: Vec2, tints: [string, string], size = 0.36) {
  pave(
    k,
    [
      [u0, v0],
      [u1, v0],
      [u1, v1],
      [u0, v1],
    ],
    tints[0],
    -0.012
  )
  const [n, m] = [Math.round((u1 - u0) / size), Math.round((v1 - v0) / size)]
  const [w, d] = [(u1 - u0) / n / 2, (v1 - v0) / m / 2]
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const u = u0 + (2 * i + 1) * w,
        v = v0 + (2 * j + 1) * d
      pave(
        k,
        [
          [u - w, v],
          [u, v - d],
          [u + w, v],
          [u, v + d],
        ],
        tints[1],
        -0.008
      )
    }
}
/** Upright boards on two rails between posts. */
function boards(k: Kit, l: number, high: number, tint: string, seed: number) {
  k.box(0, high / 2, -0.025, l, high - 0.06, 0.02, dim(tint, 0.72))
  const n = Math.max(2, Math.round(l / 0.145))
  for (let i = 0; i < n; i++)
    k.box(
      ((i + 0.5) / n - 0.5) * l,
      high / 2,
      i % 2 ? 0.006 : -0.004,
      l / n + 0.004,
      high - 0.05,
      0.022,
      dim(tint, [1, 0.93, 1.05, 0.97, 0.9][(i * 3 + seed) % 5])
    )
  k.box(0, high, 0, l, 0.045, 0.085, dim(tint, 1.05))
  k.box(-l / 2, high / 2, -0.05, 0.1, high + 0.04, 0.1, dim(tint, 0.8))
}
/** Solar panels on a slope, in the frame of its upper surface. */
export function solar(k: Kit, at: (s: number, t: number) => Point, across: number, up: number) {
  for (let i = 0; i < across; i++)
    for (let j = 0; j < up; j++) {
      const g = 0.012
      const p = [
        [i + g, j + g],
        [i + 1 - g, j + g],
        [i + 1 - g, j + 1 - g],
        [i + g, j + 1 - g],
      ].map(([a, b]) => at(a / across, b / up))
      slope(k, p, flat('glass:#26313f'))
    }
}
