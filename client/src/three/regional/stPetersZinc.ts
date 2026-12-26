import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { cobble, flags, kerbside, pave } from './castleEndGround'
import { frameAt } from './solidSpans'
import { downpipe, side, type Item } from './catharineParts'
import { door, lights, onEdge, onFront, verge, type Bands, type Site } from './gwydirParts'
import { coat, dim, sheet, type Point } from './homeFinish'
import { bowLeft, bowRight, roundCorner, zinc } from './shellyPlan'

// 18 to 24 St Peter's Street: two rendered blocks over red brick, with a zinc storey that
// swells out in two bows beside the carriage way, and balconies across it.
// Seen: https://www.geograph.org.uk/photo/8072977 (2008), the whole street front.
// Measured: one flat roof 7.9 m over the street in the Environment Agency 1 m survey.
// Estimates: the side to Albion Row behind its corner windows, the south-east end and the rear.
const red = coat('brick:#bb6f50'),
  tan = coat('render:#dcc79d'),
  metal = coat('zinc:#6a737f'),
  seam = '#3f4650',
  green = '#1d4a3a',
  pale = '#dfe5e0',
  steel = '#20292a'
const soffit = 2.12,
  string = 2.7,
  waist = 5.12,
  top = 8.05
const block: Bands = [[99, tan]]
const bow: Bands = [
  [string, red],
  [waist, tan],
  [99, metal],
]

/** Panel of small square lights between X0 and X1. */
function lattice(
  k: Kit,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z: number,
  base: string,
  light: string,
  step = 0.2
) {
  // prettier-ignore
  sheet(k, x0, x1, y0, y1, z, base)
  const n = Math.max(1, Math.round((x1 - x0) / step)),
    m = Math.max(1, Math.round((y1 - y0) / step)),
    [u, v] = [(x1 - x0) / n, (y1 - y0) / m]
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) sheet(k, x0 + u * (i + 0.17), x0 + u * (i + 0.83), y0 + v * (j + 0.17), y0 + v * (j + 0.83), z + 0.006, light) // prettier-ignore
}
/** Dark green window, with a lattice below the glass or all over it. */
const pane = (at: number, w: number, low: number, high: number, { parts = 1, foot = 0, all = false, glass }: { parts?: number; foot?: number; all?: boolean; glass?: string } = {}): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top: high,
  deep: 0.09,
  paint: (k, o) => {
    lights(k, o, { frame: green, parts, transom: foot ? low + foot : undefined, glass })
    const [l, r] = [at - w / 2 + 0.07, at + w / 2 - 0.07]
    if (foot) for (let i = 0; i < parts; i++) lattice(k, l + ((r - l) * i) / parts + 0.02, l + ((r - l) * (i + 1)) / parts - 0.02, low + 0.07, low + foot - 0.03, -0.055, green, '#a9b8b6', 0.17) // prettier-ignore
    if (all) lattice(k, l, r, low + 0.07, high - 0.07, -0.06, green, '#a9b8b6', 0.2)
    k.box(at, low - 0.03, 0.02, w + 0.08, 0.05, 0.1, dim(green, 0.8))
  },
}) // prettier-ignore
/** Green door with one small square light, a plate and a letter box. */
const flatDoor = (at: number, high: number): Item => ({
  from: at - 0.46,
  to: at + 0.46,
  top: high,
  deep: 0.1,
  paint: (k, o) => {
    door(k, o, { paint: green, frame: dim(green, 0.8), kind: 'plain', step: '#9b978d' })
    k.box(at, high - 0.5, -0.045, 0.27, 0.27, 0.03, '#e8ebe4')
    sheet(k, at - 0.09, at + 0.09, high - 0.59, high - 0.41, -0.028, 'glass:#46545a')
    k.box(at, high - 1.12, -0.045, 0.28, 0.05, 0.03, '#d9dcd8')
    k.box(at, o.low + 0.13, -0.05, 0.76, 0.2, 0.02, '#c3c7c5')
  },
})
/** Standing seams on a sheet of zinc. */
function seams(k: Kit, w: number, low: number, high: number, step = 0.46) {
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) k.box((i * w) / n, (low + high) / 2, 0.012, 0.028, high - low, 0.045, seam)
}

export function zincHouse(k: Kit, b: Feature) {
  onFront(k, b, 3, (s) => {
    const { l, r, bow: z, brick, corner } = zinc,
      [p0, p1, p2, , , p5, p6] = s.ring,
      wall = (p: Vec2, q: Vec2, tops: number | Vec2[], bands: Bands, items: Item[] = [], base?: number, more?: (n: number) => void) => side(k, s, p, q, { tops, bands, items, base }, more) // prettier-ignore
    const arc = roundCorner(0),
      low = roundCorner(brick)
    // Brick ground floors of the two blocks, a little behind the render.
    wall(
      [0, brick],
      [l, brick],
      soffit + 0.02,
      [[99, red]],
      [flatDoor(0.85, 2.06), pane(2.3, 1.2, 1.08, 2.06, { parts: 2 }), flatDoor(4.02, 2.06)],
      undefined,
      () => {
        // prettier-ignore
        k.sign(3.42, 1.5, 0.012, 0.24, 0.24, '23', '#9d533c', '#2b2320', 0, { height: 0.8 })
      }
    )
    wall([l, brick], [l, z], soffit + 0.02, [[99, red]])
    wall([r, z], [r, brick], soffit + 0.02, [[99, red]])
    wall(
      [r, brick],
      [corner, brick],
      soffit + 0.02,
      [[99, red]],
      [flatDoor(0.56, 2.32 - 0.12), pane(2.0, 0.86, 1.3, 2.1, { parts: 2 })],
      undefined,
      () => {
        // prettier-ignore
        k.sign(1.28, 1.62, 0.012, 0.24, 0.24, '24', '#9d533c', '#2b2320', 0, { height: 0.8 })
      }
    )
    for (let i = 1; i < low.length; i++) {
      const n = Math.hypot(low[i][0] - low[i - 1][0], low[i][1] - low[i - 1][1])
      wall(low[i - 1], low[i], soffit + 0.02, [[99, red]], i < 4 ? [pane(n / 2, n - 0.03, 1.3, 2.1)] : [])
    }
    wall(low[low.length - 1], arc[arc.length - 1], soffit + 0.02, [[99, red]])
    // Render of the blocks. The top falls in a curve towards the zinc.
    const left: Vec2[] = [[0, top], [2.6, top], [2.86, top - 0.12], [3.1, top - 0.42], [3.3, top - 0.86], [3.52, top - 1.26], [3.86, top - 1.5], [4.3, top - 1.58], [l, top - 1.58]] // prettier-ignore
    const right: Vec2[] = left.map(([x, y]): Vec2 => [x > 2.5 ? corner - r - (x - 2.6) * ((corner - r) / (l - 2.6)) : corner - r, y]).reverse() // prettier-ignore
    right.pop()
    const curve = (from: number, line: Vec2[]) =>
      k.at(from, 0, 0, 0, () => {
        verge(k, line, 0.02, '#767e84', 0.1, 0.07)
        for (let i = 1; i < line.length; i++) {
          const [a, b] = [line[i - 1], line[i]],
            [A, B, C, D]: Point[] = [[a[0], a[1], 0.05], [b[0], b[1], 0.05], [b[0], b[1], z], [a[0], a[1], z]] // prettier-ignore
          k.tri(A, B, C, '#7f878c')
          k.tri(A, C, D, '#7f878c')
        }
      })
    const belt = (n: number) => {
      k.box(n / 2, string + 0.03, 0.03, n + 0.06, 0.07, 0.1, '#8d8f8b')
      k.box(n / 2, soffit + 0.02, -0.08, n, 0.05, 0.2, '#b7a27c')
    }
    wall([0, 0], [l, 0], left, block, [
      pane(2.32, 1.2, 2.92, 5.0, { parts: 2, foot: 0.62 }),
      pane(3.92, 0.7, 3.95, 4.7),
      pane(2.32, 1.2, 6.15, 7.2, { parts: 2 }),
    ], soffit, belt) // prettier-ignore
    wall([l, 0], [l, z], left[left.length - 1][1], block, [], soffit)
    curve(0, left)
    wall([r, z], [r, 0], right[0][1], block, [], soffit)
    const seen = corner - r
    wall(
      [r, 0],
      [corner, 0],
      [...right.map(([x, y]): Vec2 => [x, y]), [seen, top]].filter(
        ([x], i, a) => !i || x > a[i - 1][0] + 1e-6
      ) as Vec2[],
      block,
      [
        // prettier-ignore
        pane(0.9, 0.66, 3.75, 4.5),
        pane(seen - 0.36, 0.7, 2.92, 4.92, { foot: 0.6 }),
      ],
      soffit,
      belt
    )
    curve(r, right)
    for (let i = 1; i < arc.length; i++) {
      const n = Math.hypot(arc[i][0] - arc[i - 1][0], arc[i][1] - arc[i - 1][1]),
        glass = (a: number, b: number, foot: number) => pane(n / 2, n - 0.024, a, b, { foot })
      wall(arc[i - 1], arc[i], top, block, i < 4 ? [glass(2.92, 4.92, 0.6), glass(5.3, 7.25, 0.62)] : [], soffit, belt) // prettier-ignore
    }
    for (const x of [1.55, 1.5]) k.box(x, x > 1.52 ? 7.35 : 4.72, 0.07, 0.22, 0.24, 0.12, '#e9ebe8')
    // Zinc behind the falling edges.
    const flat = (from: number, to: number, base: number, items: Item[]) =>
      wall([from, z], [to, z], top, [[99, metal]], items, base, (n) => seams(k, n, base, top))
    flat(2.55, l, 6.3, [pane(1.25, 0.68, 6.72, 7.5)])
    flat(r, corner - 0.1, 6.3, [pane(0.92, 0.66, 6.66, 7.42)])
    // The two bows.
    const swell = (line: Vec2[], at: number, rows: [number, number, boolean?][]) => {
      for (let i = 1; i < line.length; i++) {
        const n = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
        if (n < 0.01) continue
        wall(
          line[i - 1],
          line[i],
          top,
          bow,
          i === at ? rows.map(([a, b, all]) => pane(n / 2, 0.66, a, b, { all })) : [],
          undefined,
          (m) => {
            // prettier-ignore
            seams(k, m, waist, top, 0.5)
            k.box(m / 2, waist, 0.02, m + 0.02, 0.06, 0.06, dim('#59616c', 0.8))
            k.box(m / 2, string, 0.01, m + 0.01, 0.05, 0.04, '#9c8a67')
          }
        )
      }
    }
    swell(bowLeft, 3, [[1.75, 2.45, true], [3.85, 4.88, true], [6.2, 7.22]]) // prettier-ignore
    swell(bowRight, bowRight.length - 3, [[1.85, 2.55], [3.78, 4.75], [6.05, 7.05]]) // prettier-ignore
    // Back of the carriage way, with its gate, and the rooms behind the balconies.
    const [a, c] = zinc.way,
      wide = c - a
    wall([a, zinc.back], [c, zinc.back], top, [[2.6, red], [waist - 0.05, tan], [99, metal]], [
      {
        from: 0.12, to: wide - 0.12, top: 2.16, deep: 0.7,
        paint: (kit, o) => {
          sheet(kit, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.69, '#14181a')
          for (const y of [o.low + 0.1, 1.05, 2.05]) kit.box(o.x, y, -0.2, o.w, 0.05, 0.05, steel)
          for (let i = 0; i <= 26; i++) kit.box(o.x - o.w / 2 + (i * o.w) / 26, (o.low + o.top) / 2, -0.2, 0.022, o.top - o.low - 0.08, 0.022, steel)
          for (const x of [-o.w / 2, 0, o.w / 2]) kit.box(o.x + x, (o.low + o.top) / 2, -0.2, 0.07, o.top - o.low, 0.07, steel)
        },
      },
      pane(0.78, 1.15, 2.72, 4.72, { parts: 2, glass: 'glass:#9fb0b2' }),
      pane(wide - 0.78, 1.15, 2.72, 4.72, { parts: 2, glass: 'glass:#9fb0b2' }),
      pane(0.78, 1.15, 5.1, 7.1, { parts: 2 }),
      pane(wide - 0.78, 1.15, 5.1, 7.1, { parts: 2 }),
    ], undefined, (n) => {
      seams(k, n, 7.15, top)
      for (const x of [1.32, n - 1.32]) k.cyl(x, 4.35, 0.1, 0.06, 0.06, 0.2, '#c9cdca', 8)
    }) // prettier-ignore
    balcony(k, 2.5, 3.72)
    balcony(k, 4.78, 6.02)
    k.box((a + c) / 2, (2.6 + 4.72) / 2, -0.75, 0.16, 2.1, 0.4, steel)
    // South-east end, Albion Row and the rear.
    const ends: Bands = [[soffit, red], [99, tan]] // prettier-ignore
    const south = Math.hypot(p2[0], p2[1])
    wall(p2, [0, 0], top, ends, [pane(south - 2.2, 0.7, 3.95, 4.7), pane(south - 5, 0.7, 6.2, 7.2)], undefined, (n) => k.box(n / 2, string + 0.03, 0.03, n, 0.07, 0.1, '#8d8f8b')) // prettier-ignore
    const start = arc[arc.length - 1]
    const beltOnly = (n: number) => k.box(n / 2, string + 0.03, 0.03, n, 0.07, 0.1, '#8d8f8b')
    wall(start, p5, top, ends, [pane(2.2, 1.2, 1.1, 2.06, { parts: 2 }), pane(2.2, 1.2, 2.92, 5.0, { parts: 2, foot: 0.62 }), pane(2.2, 1.2, 6.15, 7.2, { parts: 2 }), pane(4.4, 0.7, 3.95, 4.7), pane(4.4, 0.7, 6.3, 7.1)], undefined, beltOnly) // prettier-ignore
    const upper: Bands = [[soffit, red], [waist, tan], [99, metal]] // prettier-ignore
    wall(p5, p6, top, upper, [
      flatDoor(1.3, 2.3), flatDoor(8.0, 2.3),
      ...[3.2, 5.6, 10.0, 12.2].map((x) => pane(x, 1.1, 1.2, 2.06, { parts: 2 })),
      ...[1.4, 7.9].map((x) => pane(x, 0.7, 3.85, 4.75, { all: true })),
      ...[3.8, 5.9, 10.2, 12.1].map((x) => pane(x, 1.15, 2.95, 4.9, { parts: 2, foot: 0.62 })),
      ...[1.4, 3.8, 5.9, 7.9, 10.2, 12.1].map((x) => pane(x, 0.8, 6.1, 7.15)),
    ], undefined, (n) => {
      seams(k, n, waist, top)
      beltOnly(n)
      k.box(n / 2, waist, 0.02, n, 0.06, 0.06, seam)
    }) // prettier-ignore
    const back = (p: Vec2, q: Vec2, xs: number[]) =>
      wall(
        p,
        q,
        top,
        ends,
        xs.flatMap((x) => [
          pane(x, 1.15, 1.0, 2.06, { parts: 2 }),
          pane(x, 1.15, 3.6, 4.85, { parts: 2 }),
          pane(x, 1.15, 6.1, 7.2, { parts: 2 }),
        ]),
        undefined,
        (n) => {
          // prettier-ignore
          beltOnly(n)
          downpipe(k, n - 0.2, s.grade(...(q as [number, number])), top - 0.2)
        }
      )
    back(p6, p0, [1.9, 4.8, 7.7])
    back(p0, p1, [2.2, 5.4, 8.6, 11.4])
    back(p1, p2, [1.6, 4.4])
    // Flat roof with a dark capping.
    const eaves: Vec2[] = [[0, 0], [2.6, 0], [2.6, z], ...bowLeft, ...bowRight, [r, z], [corner - 0.05, z], [corner - 0.05, 0], ...arc, p5, p6, p0, p1, p2] // prettier-ignore
    cap(k, eaves)
    k.cyl(7.6, top + 0.2, -4.5, 0.09, 0.11, 0.5, '#2f3335', 10)
    k.box(11, top + 0.1, -5.2, 1.0, 0.3, 1.0, '#5f6668')
  })
}
function cap(k: Kit, ring: Vec2[]) {
  const faces = ShapeUtils.triangulateShape(ring.map(([x, z]) => new Vector2(x, z)), []) // prettier-ignore
  for (const f of faces) {
    const [a, b, c] = f.map((i): Point => [ring[i][0], top - 0.12, ring[i][1]])
    const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
    if (up > 0) k.tri(a, b, c, '#6d7072')
    else k.tri(a, c, b, '#6d7072')
  }
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.02) return
    onEdge(k, p, q, (n) => k.box(n / 2, top + 0.015, -0.07, n + 0.05, 0.1, 0.24, '#2f373d'))
  })
}
/** Deck across the carriage way with rounded ends, dark rails and pierced panels. */
function balcony(k: Kit, deck: number, high: number) {
  const [a, c] = zinc.way,
    front = 0.12
  const line: Vec2[] = [[a - 0.5, -0.86], [a - 0.42, -0.36], [a - 0.12, 0], [a + 0.3, front], [(a + c) / 2, front], [c - 0.3, front], [c + 0.12, 0], [c + 0.42, -0.36], [c + 0.5, -0.86]] // prettier-ignore
  const ring: Vec2[] = [...line, [c, zinc.back], [a, zinc.back]]
  for (const f of ShapeUtils.triangulateShape(
    ring.map(([x, z]) => new Vector2(x, z)),
    []
  )) {
    // prettier-ignore
    const p = f.map((i) => ring[i]),
      turn = (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]) - (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]),
      [x, y, z] = turn > 0 ? p : [p[0], p[2], p[1]]
    k.tri([x[0], deck + 0.12, x[1]], [y[0], deck + 0.12, y[1]], [z[0], deck + 0.12, z[1]], '#5c5f5e')
    k.tri([x[0], deck - 0.12, x[1]], [z[0], deck - 0.12, z[1]], [y[0], deck - 0.12, y[1]], '#2b3030')
  }
  for (let i = 1; i < line.length; i++)
    onEdge(k, line[i - 1], line[i], (n) => {
      k.box(n / 2, deck, -0.04, n + 0.04, 0.26, 0.1, steel)
      k.box(n / 2, high, -0.04, n + 0.03, 0.05, 0.07, steel)
      k.box(n / 2, deck + 0.24, -0.04, n + 0.02, 0.035, 0.04, steel)
      k.box(0, (deck + high) / 2, -0.04, 0.05, high - deck, 0.05, steel)
      const ends = n < 0.7
      const [l, r, y0, y1] = [0.05, n - 0.05, deck + 0.28, high - 0.16]
      sheet(k, l, r, y0, y1, -0.05, ends ? '#a9b7b8' : '#7e8f90')
      k.at(n, 0, -0.08, Math.PI, () => sheet(k, l, r, y0, y1, -0.02, '#8b9a9b'))
      if (!ends) lattice(k, l, r, y0, y1, -0.044, '#5b6c6c', pale, 0.25)
    })
}

/** Flags and round pebbles before the front, and the setts of the carriage way. */
export function zincGround(k: Kit) {
  if (k.scope === 'building') return
  const at = frameAt(zinc.front[0], yawOf(...zinc.front)),
    lay = (y: number, tint: string, ...ring: Vec2[]) =>
      pave(
        k,
        ring.map((p) => at(...p)),
        y,
        tint
      )
  // Pebbles lie under the flags and show where these end.
  lay(-0.06, cobble, [-1, -0.3], [15.7, -0.3], [16, -6.65], [15.9, -20], [18.6, -20], [18.6, -2], [17.2, 2.6], [15.5, 4.5], [-1, 4.5]) // prettier-ignore
  kerbside(k, zinc.front, ['w1113776312'], flags)
  kerbside(k, [zinc.front[1], [-370.4, -877], [-380, -867.6]], ['w1587152503', 'w3792617'], flags)
  const [a, c] = zinc.way
  lay(-0.024, cobble, [zinc.l, -0.5], [a, -0.5], [a, 0.5], [zinc.l, 0.5])
  lay(-0.024, cobble, [c, -0.5], [zinc.corner, -0.2], [zinc.corner, 0.5], [c, 0.5])
  lay(-0.02, 'setts:#a08a72', [a, zinc.back], [c, zinc.back], [c + 0.3, 4.3], [a - 0.3, 4.3])
}
