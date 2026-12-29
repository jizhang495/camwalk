import type { Feature, Vec2 } from '../../geo'
import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { prism, slope } from './wesleyCourt'
import {
  archedDoor,
  both,
  brickwork,
  gable,
  gableFace,
  lightHole,
  lightWidth,
  mullioned,
  rangeEdge,
  ridge,
  type Door,
  type Gable,
  type Hole,
  type Light,
} from './wesleyRanges'
import { collegeFloor, collegeOrigin, collegeYaw, onCollege } from './westminsterPlan'
import { foundationLevel } from '../foundations'

// Masonry of Westminster College by Henry Hare, 1899, and its chapel of 1921.
// Tints are matched by eye to daylight photographs of 2008 to 2025.
// Queen’s Road, April 2023 (Geograph 7513258). The hall brick is a
// deeper red-brown than the clay pots, with an olive-grey roof.
export const brick = 'brick:#9b9090',
  ashlar = 'stone:#dbdad6',
  worn = 'stone:#bfbbb2',
  tile = 'slate:#d0c49e',
  gutterLead = '#5f6365',
  glass = 'glass:#859398',
  leadwork = 'metal:#3c4347',
  black = 'metal:#262829'

/** The local frame of the college, for roofs and stacks. */
export const inCollege = (k: Kit, site: Feature, paint: () => void) =>
  k.at(collegeOrigin[0], collegeFloor - foundationLevel(site), collegeOrigin[1], collegeYaw, paint)

export type Window = Light & { ogee?: boolean }
/** Stone window with `n` lights between two levels. A tall one gets a transom. */
export const light = (
  x: number,
  sill: number,
  head: number,
  lights = 2,
  more: Partial<Window> = {}
): Window => ({
  x,
  sill,
  head,
  lights,
  wide: 0.5,
  bars: head - sill > 1.7 ? [sill + (head - sill) * 0.6] : [],
  ...more,
})

type Wall = {
  windows?: Window[]
  holes?: Hole[]
  gables?: (Omit<Gable, 'from'> & { attic?: Window })[]
  /** Stone coping on a parapet, or the tiles that overhang at the eaves. */
  finish?: 'coping' | 'eaves' | 'none'
  strings?: number[]
  /** Foot of the brickwork, where a lower roof covers the rest. */
  from?: number
  tint?: string
  paint?: (w: number, base: number, step: (x: number) => number) => void
}
/** One face from left to right as seen from outdoors, in the frame of the college. */
export function wall(k: Kit, site: Feature, a: Vec2, b: Vec2, top: number, o: Wall = {}) {
  const { windows = [], holes = [], gables = [], finish = 'coping', strings = [], tint = brick } = o
  rangeEdge(
    k,
    site,
    onCollege(...a),
    onCollege(...b),
    (w, ground, step) => {
      const base = o.from ?? ground
      brickwork(k, 0, w, base, top, [...windows.map(lightHole), ...holes], { tint, foot: o.from === undefined })
      for (const l of windows) {
        mullioned(k, l, ashlar)
        if (l.ogee) ogee(k, l)
      }
      if (o.from === undefined) {
        // Moulded brick plinth. It stops at the doors.
        let left = 0
        for (const h of [...holes].sort((a, b) => a.l - b.l)) {
          if (h.low > 0.6) continue
          if (h.l > left) k.box((left + h.l) / 2, (base + 0.62) / 2, 0.02, h.l - left, 0.62 - base, 0.1, tint)
          left = h.r
        }
        if (left < w) k.box((left + w) / 2, (base + 0.62) / 2, 0.02, w - left, 0.62 - base, 0.1, tint)
      }
      for (const y of strings) k.box(w / 2, y, 0.03, w, 0.11, 0.14, worn)
      for (const { attic, ...g } of gables) {
        gable(k, { ...g, from: top, tint, stone: ashlar })
        if (attic) k.at(0, 0, 0.17, 0, () => mullioned(k, { ...attic, tooth: false }, ashlar))
      }
      // Copings and gutters leave out the gables.
      let left = 0
      const spans = gables.map((g) => [g.x - g.half, g.x + g.half]).sort((a, b) => a[0] - b[0])
      for (const [l, r] of [...spans, [w, w]]) {
        const long = l - left,
          x = (left + l) / 2
        if (long > 0.05) {
          if (finish === 'coping') k.box(x, top + 0.06, -0.13, long, 0.13, 0.46, ashlar)
          if (finish === 'eaves') {
            k.box(x, top - 0.05, 0.13, long, 0.1, 0.36, '#54483c')
            k.box(x, top + 0.02, 0.34, long, 0.12, 0.11, black)
          }
        }
        left = Math.max(left, r)
      }
      o.paint?.(w, base, step)
    },
    collegeFloor
  )
}

/** Carved head with crockets over the small first-floor lights of the south front. */
function ogee(k: Kit, l: Window) {
  const y = l.head + 0.14
  const half: Vec2[] = [
    [0.68, 0],
    [0.62, 0.14],
    [0.34, 0.27],
    [0.13, 0.44],
    [0, 0.72],
  ]
  const ring: Vec2[] = [...half.map(([x, h]): Vec2 => [l.x + x, y + h])]
  for (const [x, h] of half.slice(0, -1).reverse()) ring.push([l.x - x, y + h])
  gableFace(k, [[l.x, y], ...ring], 0.07, ashlar)
  for (const s of both) {
    k.box(l.x + s * 0.66, y - 0.05, 0.05, 0.16, 0.18, 0.2, ashlar)
    k.ball(l.x + s * 0.46, y + 0.27, 0.07, 0.07, 0.07, 0.06, worn)
    k.ball(l.x + s * 0.22, y + 0.41, 0.07, 0.06, 0.07, 0.06, worn)
  }
  k.box(l.x, y + 0.05, 0.05, 1.3, 0.08, 0.12, worn)
  k.ball(l.x, y + 0.76, 0.06, 0.08, 0.13, 0.08, worn)
}

/** Tiles between four corners. The first two lie along the courses. */
export const tiles = (k: Kit, ...points: Point[]) => slope(k, tile, ...points)

/** A pitched roof. Its ridge runs along U or V at `at`, from `from` to `to`.
 * Where it runs into a higher roof, the eaves end earlier than the ridge. */
export function pitched(
  k: Kit,
  along: 'u' | 'v',
  at: number,
  half: number | Vec2,
  eave: number | Vec2,
  top: number,
  from: number,
  to: number,
  eaveTo = to
) {
  const [l, r] = typeof half === 'number' ? [half, half] : half
  const [low, high] = typeof eave === 'number' ? [eave, eave] : eave
  const p = (across: number, y: number, run: number): Point =>
    along === 'v' ? [at + across, y, run] : [run, y, at + across]
  for (const [side, y] of [
    [-l, low],
    [r, high],
  ])
    if (side) {
      const ring = [p(0, top, from), p(0, top, to), p(side, y, eaveTo), p(side, y, from)]
      tiles(k, ...(Math.abs(eaveTo - from) < 0.01 ? ring.slice(0, 3) : ring))
    }
  ridge(k, p(0, top, from), p(0, top, to))
}

/** Lead between parapets. */
export function flat(k: Kit, l: number, r: number, back: number, front: number, y: number, tint = gutterLead) {
  sheet(k, [l, y, front], [r, y, front], [r, y, back], [l, y, back], tint)
}

/** Chimney stack in the frame of the college. The banded ones carry red and cream courses. */
export function chimney(
  k: Kit,
  u: number,
  v: number,
  w: number,
  d: number,
  from: number,
  top: number,
  bands: 'banded' | 'plain' | 'one' = 'plain'
) {
  k.box(u, (from + top - 0.5) / 2, v, w, top - 0.5 - from, d, brick)
  if (bands === 'banded') {
    // Moulded shafts stand on a plain base.
    const low = top - 2.5
    k.box(u, low, v, w + 0.14, 0.14, d + 0.14, ashlar)
    for (const s of both)
      for (const t of [-1, 0, 1])
        k.box(u + (t * w) / 3, (low + top) / 2 - 0.2, v + (s * d) / 2, 0.2, top - low - 0.5, 0.12, brick)
    for (let i = 0; i < 5; i++) k.box(u, low + 0.42 + i * 0.36, v, w + 0.05, 0.13, d + 0.05, '#cfb795')
  }
  if (bands === 'one') k.box(u, top - 1.5, v, w + 0.07, 0.2, d + 0.07, ashlar)
  for (const [y, out] of [
    [0.45, 0.1],
    [0.33, 0.2],
    [0.18, 0.3],
    [0.04, 0.16],
  ])
    k.box(u, top - y, v, w + out, 0.13, d + out, brick)
  const n = Math.max(1, Math.round(w / 0.55))
  for (let i = 0; i < n; i++)
    k.cyl(u + ((i + 0.5) / n - 0.5) * (w - 0.1), top + 0.2, v, 0.12, 0.15, 0.42, '#a2543c', 8)
}

/** Triangular louvred dormer. The face looks along local +Z. */
export function louvre(k: Kit, u: number, y: number, v: number, turn = 0) {
  k.at(u, y, v, turn, () => {
    const half = 0.78,
      h = 0.98
    k.tri([-half, 0, 0], [half, 0, 0], [0, h, 0], '#2c2825')
    for (const f of [0.18, 0.4, 0.62])
      k.box(0, h * f, 0.02, 2 * half * (1 - f) - 0.1, 0.05, 0.08, '#4a4038', 0.5)
    for (const s of both) {
      const angle = Math.atan2(h, half)
      k.box(
        (s * half) / 2,
        h / 2 + 0.05,
        -0.02,
        Math.hypot(half, h) + 0.24,
        0.07,
        0.3,
        '#3d352e',
        0,
        0,
        -s * angle
      )
      const eave: Point = [s * (half + 0.12), -0.1, 0.1],
        top: Point = [0, h + 0.1, 0.1]
      // The small roof runs back until it meets the big one.
      slope(k, tile, top, [0, h + 0.1, -h * 1.12], eave)
    }
  })
}

/** Canted stone oriel on a brick apron, with the parapet over it. The wall is at z = 0. */
export function oriel(k: Kit, x: number) {
  const half = 1.78,
    front = 1.13,
    out = 0.82
  const plan: Vec2[] = [
    [-half, 0],
    [-front, out],
    [front, out],
    [half, 0],
  ]
  // The prisms are open at the back, inside the wall.
  const ring = (grow = 0): Vec2[] => [
    [-half - grow, -0.05],
    [-front - grow * 0.6, out + grow],
    [front + grow * 0.6, out + grow],
    [half + grow, -0.05],
  ]
  k.at(x, 0, 0, 0, () => {
    prism(k, ring(), 4.25, 5.3, brick)
    prism(k, ring(0.09), 4.12, 4.27, worn, true)
    prism(k, ring(), 8.6, 10, brick)
    prism(k, ring(0.08), 8.5, 8.64, worn, true)
    prism(k, ring(0.06), 9.96, 10.12, ashlar, true)
    prism(k, ring(0.05), 5.26, 5.4, ashlar, true)
    prism(k, ring(0.01), 8.34, 8.52, ashlar)
    // Undersides of the sills and the apron.
    sheet(k, [-half, 4.12, 0], [half, 4.12, 0], [front, 4.12, out], [-front, 4.12, out], worn, 0.6, 0.8)
    // Three arched lights in front and one on each cheek.
    const pane = (a: Vec2, b: Vec2, lights: number, wide: number) =>
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        const w = Math.hypot(b[0] - a[0], b[1] - a[1])
        const frame = { x: w / 2, sill: 5.4, head: 8.35, lights, wide, bars: [6.95], cusped: true, bare: true }
        const width = lightWidth(frame),
          cheek = (w - width) / 2,
          h = frame.head - frame.sill,
          y = frame.sill + h / 2
        mullioned(k, frame, ashlar)
        for (const s of both) {
          // Return the canted cheeks all the way to the glass. The round
          // corner shafts alone leave daylight beside these side lights.
          if (lights === 1) k.box(frame.x + (s * (width + cheek)) / 2, y, -0.075, cheek, h, 0.17, ashlar)
          // The two stone mullions across the front project past the transom.
          else k.box(frame.x + (s * (width - wide)) / 4, y, 0.019, 0.145, h, 0.085, 'stone:#ece8d9')
        }
        // Dark timber rebates just inside each light, behind the stone cusps.
        const pitch = lights === 1 ? 0 : (width - wide) / (lights - 1)
        for (let i = 0; i < lights; i++)
          for (const s of both)
            panel(k, cheek + i * pitch + wide / 2 + s * (wide / 2 - 0.025), y, -0.14, 0.05, h, '#2e2723')
      })
    pane(plan[1], plan[2], 3, 0.63)
    pane(plan[0], plan[1], 1, 0.7)
    pane(plan[2], plan[3], 1, 0.7)
    for (const [u, v] of plan) k.cyl(u * 0.985, 6.87, Math.max(0.02, v - 0.05), 0.12, 0.12, 2.96, ashlar, 8)
    // Carved corbel with a cartouche.
    k.cyl(0, 3.86, 0.16, 0.34, 0.12, 0.5, ashlar, 10)
    k.ball(0, 4.62, out + 0.04, 0.24, 0.36, 0.1, ashlar)
    for (const s of both) k.ball(s * 0.24, 4.78, out + 0.03, 0.12, 0.14, 0.08, worn)
    // Short stone merlons.
    for (const s of both) k.box(s * 0.72, 10.24, out - 0.1, 0.62, 0.26, 0.34, ashlar)
    // The coping has a flat top behind it.
  })
}

/** Four flat sides between two squares, for an obelisk. Half widths at the foot and the top. */
export function taper(
  k: Kit,
  x: number,
  z: number,
  low: number,
  high: number,
  foot: number,
  top: number,
  tint: string
) {
  k.at(x, 0, z, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        const [a, b, c, d]: Point[] = [
          [-foot, low, foot],
          [foot, low, foot],
          [top, high, top],
          [-top, high, top],
        ]
        if (top < 0.01) k.tri(a, b, [0, high, 0], tint)
        else {
          k.tri(a, b, c, tint)
          k.tri(a, c, d, tint)
        }
      })
  })
}

/** Rainwater pipe with a square head. */
export function pipe(k: Kit, x: number, from: number, top: number) {
  k.box(x, (from + top) / 2, 0.1, 0.11, top - from, 0.11, black)
  k.box(x, top + 0.12, 0.15, 0.34, 0.34, 0.28, black)
  k.box(x, top + 0.31, 0.16, 0.42, 0.06, 0.34, black)
  for (let y = from + 1.2; y < top - 0.5; y += 1.9) k.box(x, y, 0.09, 0.19, 0.07, 0.13, black)
}

/** Round stone arch with a dark boarded oak door and long iron hinges. */
export function oakDoor(k: Kit, o: Door) {
  archedDoor(k, { ...o, tint: '#43301f' }, ashlar)
  const { x, step, half = 0.55, spring = 1.72 } = o,
    top = Math.max(step, 0) + spring
  k.box(x, (step + top) / 2 + 0.05, -0.12, 2 * half - 0.01, top - step + 0.1, 0.05, '#43301f')
  k.box(x, top + half / 2, -0.12, 0.2, half - 0.04, 0.05, '#43301f')
  const n = 7
  for (let i = 1; i < n; i++)
    k.box(x + (i / n - 0.5) * 2 * half, (step + top + 0.3) / 2, -0.088, 0.02, top + 0.3 - step, 0.02, '#2e2015')
  for (const s of both)
    for (const y of [step + 0.35, top - 0.22])
      k.box(x + s * half * 0.55, y, -0.08, half * 0.8, 0.06, 0.02, black)
  k.cyl(x + 0.09, step + 1.02, -0.07, 0.05, 0.05, 0.03, black, 10, Math.PI / 2)
}

/** Narrow lights between dark lead bars on the two stages of the lantern. */
export function leaded(k: Kit, w: number, low: number, high: number, bars: number) {
  panel(k, 0, (low + high) / 2, 0, w, high - low, glass, 1, 0.72)
  for (let i = 0; i <= bars; i++)
    k.box((i / bars - 0.5) * w, (low + high) / 2, 0.02, 0.07, high - low, 0.07, leadwork)
  k.box(0, (low + high) / 2, 0.02, w, 0.05, 0.05, leadwork)
}
