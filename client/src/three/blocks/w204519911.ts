import type { Kit } from '../kit'
import { coat, deck, front, onWall, placed, type Coat, type Look, type Vec2 } from '../regional/causewayParts'
import { flat } from '../regional/defrevilleParts'
import { convexSlab } from '../regional/newmarketNorthModern'
import { columns, darwin, recess } from '../regional/newmarketNorthPlan'
import type { BuildingDetail } from './types'

// Darwin House, flats of about 2007 between Kingsley Walk and Midsummer Common.
//
// Seen: undated summer photographs in https://search.savills.com/property-detail/gbcarecal130088l and
// https://www.rightmove.co.uk/properties/86931648 (for looking only): pale brick corner with two steel
// balconies round it over an open ground floor with one white column, a metal roof with a panelled
// underside, grey panels with dark window frames beyond, and a curved north end with a terrace on every floor.
// Measured: the outline, both roof levels and the low link in the Environment Agency survey of 11 December 2019.
// Estimates: the west range, the rear and the number of windows on each face.
const frame = '#4d555b',
  steel = '#6d767b',
  timber = '#a98a66',
  panelGrey = '#8f8c89',
  panelPink = '#aa9a90',
  glass = 'glass:#3a4650'
const make = (brick: Coat): Look => ({ brick, red: brick, stone: steel, frame })
const buff = make(coat('gault:#d2b88a')),
  dark = make(coat('brick:#5a4a47')),
  grey = make(flat(panelGrey)),
  white = make(coat('render:#e9e6de'))
/** Floors over the foundation, and the undersides of both roofs. */
const F = [1.5, 4.65, 7.8, 10.95],
  roofS = 12.95,
  roofN = 14.1,
  base = -1.6
type Opening = [x: number, w: number, low: number, top: number, rail?: boolean]

/** Dark framed window or glazed doors behind a steel rail. */
function light(k: Kit, [x, w, low, top, rail]: Opening) {
  const h = top - low,
    y = (low + top) / 2,
    lights = w > 1.5 ? 3 : w > 0.9 ? 2 : 1
  k.box(x, y, -0.11, w, h, 0.04, glass)
  for (let i = 0; i <= lights; i++) k.box(x + (i / lights - 0.5) * (w - 0.07), y, -0.07, 0.075, h, 0.08, frame)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.035), -0.07, w, 0.07, 0.08, frame)
  if (!rail) return
  k.box(x, low + 1.05, 0.08, w + 0.1, 0.05, 0.06, steel)
  k.box(x, low + 0.1, 0.08, w + 0.1, 0.04, 0.04, steel)
  const n = Math.round(w / 0.12)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * w, low + 0.57, 0.08, 0.016, 0.95, 0.016, steel)
}
function wallOf(
  k: Kit,
  a: Vec2,
  b: Vec2,
  from: number,
  top: number,
  look: Look,
  lights: Opening[] = [],
  more?: (w: number) => void
) {
  // prettier-ignore
  front(k, a, b, top, look, {
    base: from,
    doors: lights.map(([x, w, low, t]) => ({ x, w, foot: low, top: t, deep: 0.13 })),
    more: (w) => {
      for (const l of lights) light(k, l)
      more?.(w)
    },
  })
}
/** Joints of the metal panels, with lighter and pinker sheets between them. */
function panels(k: Kit, w: number, low: number, high: number, gaps: Vec2[], step = 1.55) {
  const rows = Math.round((high - low) / 0.79)
  for (let j = 0; j < rows; j++) {
    const y = low + ((j + 0.5) * (high - low)) / rows,
      h = (high - low) / rows
    let from = 0
    for (const [a, b] of [...gaps, [w, w] as Vec2].sort((p, q) => p[0] - q[0])) {
      const n = Math.max(1, Math.round((a - from) / step))
      if (a - from > 0.12)
        for (let i = 0; i < n; i++) {
          const x = from + ((i + 0.5) * (a - from)) / n
          k.box(x, y, 0.006, (a - from) / n - 0.025, h - 0.025, 0.02, (j >> 1) % 2 ? panelGrey : panelPink)
        }
      from = Math.max(from, b)
    }
  }
}
/** Rail with thin uprights and a timber hand rail along a line of the plan. */
function guard(k: Kit, line: Vec2[], y: number) {
  for (let i = 1; i < line.length; i++)
    onWall(k, line[i - 1], line[i], (l) => {
      k.box(l / 2, y + 1.08, 0, l, 0.05, 0.075, timber)
      k.box(l / 2, y + 0.98, 0, l, 0.035, 0.04, steel)
      k.box(l / 2, y + 0.1, 0, l, 0.035, 0.04, steel)
      const n = Math.max(1, Math.round(l / 0.13))
      for (let j = 0; j < n; j++) k.box(((j + 0.5) * l) / n, y + 0.54, 0, 0.015, 0.88, 0.015, steel)
      const p = Math.max(1, Math.round(l / 1.6))
      for (let j = 0; j <= p; j++) k.box((j / p) * l, y + 0.52, 0, 0.05, 1.1, 0.05, frame)
    })
}
const balcony = (k: Kit, ring: Vec2[], y: number, open: Vec2[]) => {
  convexSlab(k, ring, y - 0.29, y, steel, '#8b7d6c')
  guard(k, open, y)
}

/** South-east block: brick, the wrapped corner and the oversailing roof. */
function corner(k: Kit) {
  const G = 4.35,
    end = 8.7
  // Ground floor stands back under the corner: a white curved wall and a column.
  for (let i = 1; i < recess.length; i++) wallOf(k, recess[i - 1], recess[i], base, G, white)
  wallOf(k, [end, 2.6], [end, 0], base, G, dark)
  wallOf(k, [6.3, 2.6], [end, 2.6], base, G, dark, [[1.2, 1.9, F[0], 4]])
  for (const [u, v, wide] of columns) k.box(u, (base + G) / 2, -v, wide, G - base, wide, '#ecebe6')
  convexSlab(k, [[0, 0], [end, 0], [end, 7.6], [0, 7.6]], G - 0.02, G + 0.06, '#d8d5cc') // prettier-ignore
  const low = G + 0.02
  // Brick above, with timber and glass behind the balconies at the corner.
  const uppers: Opening[] = [[2.2, 2.6, F[1], F[1] + 2.35], [2.2, 2.6, F[2], F[2] + 2.35], [4.9, 1.1, F[1] + 1.6, F[1] + 2.05], [4.9, 1.1, F[2] + 1.6, F[2] + 2.05], [7.1, 1.5, F[1], F[1] + 2.3, true], [7.1, 1.5, F[2], F[2] + 2.3, true]] // prettier-ignore
  const boarded = (w: number) => {
    for (const y of [F[1], F[2]])
      for (let i = 0; i < 16; i++) for (const x of [0.45, 3.75]) if (x < w) k.box(x, y + 0.1 + i * 0.15, 0.015, 0.66, 0.14, 0.03, i % 3 ? timber : '#9c7e5c') // prettier-ignore
  }
  wallOf(k, [0, 0], [end, 0], low, roofS, buff, uppers, boarded)
  wallOf(
    k,
    [0.1, 7.6],
    [0, 0],
    low,
    roofS,
    buff,
    [
      [5.6, 2.4, F[1], F[1] + 2.35],
      [5.6, 2.4, F[2], F[2] + 2.35],
      [2, 1.5, F[1], F[1] + 2.3],
      [2, 1.5, F[2], F[2] + 2.3],
    ],
    () => {
      // prettier-ignore
      for (const y of [F[1], F[2]]) for (let i = 0; i < 16; i++) k.box(7.15, y + 0.1 + i * 0.15, 0.015, 0.7, 0.14, 0.03, i % 3 ? timber : '#9c7e5c') // prettier-ignore
    }
  )
  // South side to the low link: brick with windows and small balconies.
  wallOf(k, [0.1, 16], [0.1, 7.6], base, roofS, buff, [F[0], F[1], F[2]].flatMap((y): Opening[] => [[2, 1.5, y, y + 2.3, y > 2], [6, 1.5, y, y + 2.3, y > 2]])) // prettier-ignore
  for (const y of [F[1], F[2]]) {
    const o = 1.9
    balcony(k, [[-o, -o], [4.35, -o], [4.35, 0], [0, 0]], y, [[-o, -o], [4.35, -o], [4.35, -0.05]]) // prettier-ignore
    balcony(k, [[-o, 5], [-o, -o], [0, 0], [0.05, 5]], y, [[0, 5], [-o, 5], [-o, -o]]) // prettier-ignore
    for (const [u, v] of [
      [1.4, -0.95],
      [3, -0.95],
    ] as Vec2[])
      k.box(u, y - 0.2, -v, 0.12, 0.2, 1.9, frame)
  }
  plate(k, [[-1, -1.1], [17.2, -1.1], [17.2, 16.4], [-1, 16.4]], roofS, 0.42, 0.35) // prettier-ignore
}
/** Metal roof with a tapered edge and panel joints under its overhang. */
function plate(k: Kit, ring: Vec2[], y: number, thick: number, rise: number) {
  convexSlab(k, ring, y, y + thick, '#8b9296', '#6b7277')
  const c: Vec2 = [0, 1].map((i) => ring.reduce((s, p) => s + p[i], 0) / ring.length) as Vec2
  const inner = ring.map(([u, v]): Vec2 => [c[0] + (u - c[0]) * 0.72, c[1] + (v - c[1]) * 0.72])
  deck(k, inner, y + thick + rise, '#757c80')
  ring.forEach((p, i) => {
    const j = (i + 1) % ring.length,
      [a, b, d, e]: [number, number, number][] = [[p[0], y + thick, -p[1]], [ring[j][0], y + thick, -ring[j][1]], [inner[j][0], y + thick + rise, -inner[j][1]], [inner[i][0], y + thick + rise, -inner[i][1]]] // prettier-ignore
    k.tri(a, b, d, '#7d8488')
    k.tri(a, d, e, '#7d8488')
  })
}

/** Panelled range between the brick corner and the curved end, over a base of dark brick. */
function range(k: Kit) {
  const [l, r] = [8.7, 25],
    gap = [2.6, 6.1, 9.6, 13.4]
  const lights = gap.flatMap((x): Opening[] => [F[1], F[2]].map((y): Opening => [x, 1.9, y, y + 2.35, true]))
  const ground = gap.map((x): Opening => [x, 1.9, F[0], F[0] + 2.35, true])
  const paint = (w: number) => {
    panels(
      k,
      w,
      F[0] + 0.15,
      F[3] - 0.1,
      gap.map((x): Vec2 => [x - 1, x + 1])
    )
    for (const y of [F[1], F[2]]) k.box(w / 2, y - 0.16, 0.03, w, 0.2, 0.07, frame)
    for (const x of gap) for (const y of [F[1], F[2]]) k.box(x, y - 0.5, 0.004, 1.98, 0.62, 0.02, panelGrey)
  }
  const plinth = (w: number) => {
    // Louvres of the car park.
    for (const x of [3, 8, 13]) {
      if (x + 1.5 > w) continue
      k.box(x, 0.35, 0.02, 2.8, 1.5, 0.05, '#33383b')
      for (let i = 0; i < 10; i++) k.box(x, -0.32 + i * 0.15, 0.05, 2.7, 0.05, 0.05, '#4b5257', 0.5)
    }
    k.box(w / 2, F[0] + 0.02, 0.04, w, 0.16, 0.12, steel)
  }
  wallOf(k, [l, 0], [r, 0], base, F[0], dark, [], plinth)
  wallOf(k, [l, 0], [r, 0], F[0], F[3], grey, [...ground, ...lights], paint)
  wallOf(k, [r, 15.9], [17.2, 16.2], base, F[0], dark, [], plinth)
  const back = [2, 5.6]
  wallOf(
    k,
    [r, 15.9],
    [17.2, 16.2],
    F[0],
    F[3],
    grey,
    back.flatMap((x) => [F[0], F[1], F[2]].map((y): Opening => [x, 1.9, y, y + 2.35, true])),
    (w) => {
      // prettier-ignore
      panels(k, w, F[0] + 0.15, F[3] - 0.1, back.map((x): Vec2 => [x - 1, x + 1]))
      for (const y of [F[1], F[2]]) k.box(w / 2, y - 0.16, 0.03, w, 0.2, 0.07, frame)
    }
  )
  // The brick block ends above the roof of the panels at the south, and the top floor stands back.
  wallOf(
    k,
    [8.7, 0.9],
    [17.2, 0.9],
    F[3],
    roofS,
    grey,
    [2, 5.6].map((x): Opening => [x, 1.9, F[3], F[3] + 1.9])
  )
  wallOf(
    k,
    [17.2, 1.3],
    [r, 1.3],
    F[3],
    roofN,
    grey,
    [2, 5.6].map((x): Opening => [x, 2.2, F[3], F[3] + 2.4])
  )
  wallOf(k, [17.2, 16.2], [17.2, 1.3], F[3], roofN, grey)
  wallOf(k, [r, 14.6], [17.2, 14.9], F[3], roofN, grey, [2, 5.6].map((x): Opening => [x, 2.2, F[3], F[3] + 2.4])) // prettier-ignore
  convexSlab(k, [[8.7, 0], [r, 0], [r, 15.9], [8.7, 16.2]], F[3] - 0.05, F[3] + 0.06, '#80878b') // prettier-ignore
  guard(
    k,
    [
      [8.75, 0.12],
      [r, 0.12],
    ],
    F[3]
  )
  // Balconies on the east side.
  for (const u of [14.3, 21.8]) for (const y of [F[1], F[2]]) balcony(k, [[u - 1.6, -1.7], [u + 1.6, -1.7], [u + 1.6, 0], [u - 1.6, 0]], y, [[u - 1.6, 0], [u - 1.6, -1.7], [u + 1.6, -1.7], [u + 1.6, 0]]) // prettier-ignore
}

/** Curved north end with a terrace on every floor and an oval roof. */
function prow(k: Kit) {
  const raw: Vec2[] = [[25, 0], [30.73, 0], [35.58, 2.24], [37.51, 7.33], [35.58, 12.62], [30.64, 15.64], [25, 15.9]] // prettier-ignore
  let line = raw
  // Cut the corners twice for a smooth curve.
  for (let n = 0; n < 2; n++)
    line = [line[0], ...line.slice(1).flatMap((b, i): Vec2[] => {
      const a = line[i]
      return [[a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]] // prettier-ignore
    }), line.at(-1)!] // prettier-ignore
  const inset = (by: number) => line.map(([u, v]): Vec2 => [25 + (u - 25) * by, 7.95 + (v - 7.95) * by])
  const walls = inset(0.86),
    high = inset(0.76)
  const glazed = (ring: Vec2[], low: number, top: number, solid: (i: number) => boolean) => {
    for (let i = 1; i < ring.length; i++) {
      const l = Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1])
      if (solid(i) || l < 0.9) {
        wallOf(k, ring[i - 1], ring[i], low, top, grey, [], (w) => panels(k, w, low + 0.1, top - 0.1, [], 1.3))
        continue
      }
      wallOf(k, ring[i - 1], ring[i], low, top, grey, [[l / 2, l - 0.16, low + 0.08, low + 2.45]])
    }
  }
  // A dark plinth carries the lowest terrace.
  const plinth = inset(0.985)
  for (let i = 1; i < plinth.length; i++) wallOf(k, plinth[i - 1], plinth[i], base, F[0], dark)
  // Ends of the range beside the terraces.
  for (const [a, b] of [
    [line[0], walls[0]],
    [walls.at(-1)!, line.at(-1)!],
  ])
    wallOf(k, a, b, F[0], F[3], grey)
  for (const y of [F[0], F[1], F[2]]) {
    glazed(walls, y, y + 3.15, (i) => i % 5 === 2)
    convexSlab(k, line, y - 0.3, y, steel, '#7e858a')
    guard(k, line, y)
  }
  convexSlab(k, line, F[3] - 0.3, F[3], steel, '#7e858a')
  guard(k, line, F[3])
  for (const [a, b] of [
    [[25, 1.3], high[0]],
    [high.at(-1)!, [25, 14.6]],
  ] as [Vec2, Vec2][])
    wallOf(k, a, b, F[3], roofN, grey)
  glazed(high, F[3], roofN, (i) => i % 6 === 3)
  // Slender columns carry the terraces.
  for (const i of [5, 9, 13]) if (line[i]) k.cyl(inset(0.96)[i][0], (F[0] + F[3]) / 2, -inset(0.96)[i][1], 0.07, 0.07, F[3] - F[0], '#d8dadb', 10) // prettier-ignore
  const roof = line.map(([u, v]): Vec2 => [17 + (u - 17) * 1.0, 7.95 + (v - 7.95) * 1.02])
  plate(k, [[16.8, 0.2], ...roof, [16.8, 16]], roofN, 0.3, 0.25)
}

/** West range with its own roof, and the low link beside it. */
function west(k: Kit) {
  const [v0, v1, w] = [19.4, 27.55, 18.8]
  const lights = (at: number[]): Opening[] => at.flatMap((x) => [F[0], F[1], F[2]].map((y): Opening => [x, 1.5, y, y + 2.3, y > 2])) // prettier-ignore
  wallOf(k, [0.1, v1 - 0.25], [0.05, v0], base, roofS, buff, lights([2, 5.8]))
  wallOf(k, [w, v0], [w, v1], base, roofS, buff, lights([2, 5.8]))
  wallOf(k, [w, v1 + 0.2], [0.1, v1 - 0.25], base, roofS, buff, lights([2, 6, 12.6, 16.6]), (l) => {
    k.box(l / 2, F[0] - 0.02, 0.02, l, 0.14, 0.06, steel)
  })
  wallOf(k, [0.05, v0], [w, v0], 9.5, roofS, buff)
  plate(k, [[-0.7, v0 - 0.5], [w + 0.7, v0 - 0.5], [w + 0.7, v1 + 0.9], [-0.7, v1 + 0.7]], roofS, 0.4, 0.3) // prettier-ignore
  wallOf(k, [0.05, v0], [0.05, 16], base, 10.4, grey, [[1.7, 2.6, F[0], F[0] + 2.4], [1.7, 2.6, F[1], F[1] + 2.4], [1.7, 2.6, F[2], F[2] + 2.2]]) // prettier-ignore
  wallOf(k, [w, 16], [w, v0], base, 10.4, grey, [
    [1.7, 2.6, F[1], F[1] + 2.4],
    [1.7, 2.6, F[2], F[2] + 2.2],
  ])
  deck(k, [[0.05, 16], [w, 16], [w, v0 + 0.05], [0.05, v0 + 0.05]], 10.3, '#80868a') // prettier-ignore
  wallOf(k, [17.2, 16.05], [0.1, 16.05], 9.8, roofS, buff)
}

export default {
  id: darwin.id,
  name: 'Darwin House',
  view: [1232.5, -606.5, 1224.6, -617.8, 6],
  eaves: roofS,
  roofRise: 0.8,
  mass: (k) => {
    placed(k, darwin, () => {
      corner(k)
      range(k)
      prow(k)
      west(k)
    })
    return true
  },
} satisfies BuildingDetail
