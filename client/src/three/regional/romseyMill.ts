import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { archBricks, course, downpipe, ground, onLine, side, soldiers, type Item } from './catharineParts'
import { board, eavesBoard, lights, onEdge, verge, type Site } from './gwydirParts'
import { coat, dim, face, flat, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import {
  along,
  barrier,
  barrierOut,
  benches,
  binLine,
  bins,
  chapel,
  cross,
  fence,
  hall,
  hedge,
  hoops,
  link,
  lobby,
  lowWalls,
  origin,
  planter,
  rails,
  shrubs,
} from './romseyMillPlan'
import { at, P, slates, soffit } from './rossParts'

// Romsey Mill Centre: a Methodist chapel of 1891 on Hemingford Road, its larger hall of 1906 on the
// corner of Mill Road, and the entrance of our own time between them. The plan is in romseyMillPlan.ts,
// the sources are in blocks/w132852503.ts.

const mid = (p: Vec2) => (p[0] + p[1]) / 2
const wallBrick = coat('gault:#97896f'),
  paleBrick = coat('gault:#aea485'),
  newBrick = coat('gault:#bf9560'),
  filled = coat('gault:#dccfa6'),
  red = coat('brick:#a84e35'),
  darkRed = coat('brick:#7e4637'),
  brown = coat('brick:#6d3a2f'),
  slate = coat('slate:#4b4a4c'),
  brownSlate = coat('slate:#5f5b60')
const white = '#eceeed',
  black = '#24272c',
  oak = '#332a28',
  boards = '#cfccc1',
  purple = '#a094bb',
  clay = '#ab4a33',
  lead = '#9aa1a6'
const hallBands: [number, Coat][] = [[99, wallBrick]],
  chapelBands: [number, Coat][] = [[99, paleBrick]],
  newBands: [number, Coat][] = [
    [0.36, newBrick],
    [0.44, red],
    [99, newBrick],
  ]
/** Height of the moulded course below the windows of the hall, and of the one above its foot. */
const sillLine = 1.6,
  foot = 0.5

/** White window with a mullion and transoms, all of one width, under a low arch of red brick. */
function arched(
  middle: number,
  w: number,
  low: number,
  top: number,
  {
    parts = 2,
    rows = 3,
    rise = 0.13,
    brick = red,
    high = 0.31,
    panels = 0,
    stoneSill,
    glass = '#3a4650',
  }: {
    parts?: number
    rows?: number
    rise?: number
    brick?: Coat
    high?: number
    /** Height of the white boards that fill the foot of the window. */
    panels?: number
    stoneSill?: string
    glass?: string
  } = {}
): Item {
  return {
    from: middle - w / 2,
    to: middle + w / 2,
    low,
    top,
    deep: 0.13,
    arch: rise,
    paint: (k, o) => {
      const [l, r, z] = [middle - w / 2, middle + w / 2, -o.deep],
        f = 0.065
      sheet(k, l + 0.02, r - 0.02, low + 0.02, top - 0.02, z + 0.006, 'glass:' + glass)
      for (const t of [-1, 1])
        k.box(middle + t * (w / 2 - f / 2), (low + top - rise) / 2, z + 0.04, f, top - rise - low, 0.08, white)
      k.box(middle, low + f / 2, z + 0.04, w, f, 0.081, white)
      for (let i = 1; i < parts; i++)
        k.box(l + (w * i) / parts, (low + top) / 2 - 0.02, z + 0.035, f, top - low - 0.04, 0.07, white)
      for (let i = 1; i < rows; i++)
        k.box(middle, low + ((top - low) * i) / rows, z + 0.034, w - 0.1, f, 0.066, white)
      // The head of the frame follows the arch.
      const R = (w * w) / (8 * rise) + rise / 2,
        n = 4,
        up = (x: number) => top - R + Math.sqrt(R * R - (x - middle) ** 2)
      for (let i = 0; i < n; i++) {
        const [a, b] = [l + (w * i) / n, l + (w * (i + 1)) / n]
        k.box(
          (a + b) / 2,
          (up(a) + up(b)) / 2 - f / 2,
          z + 0.042,
          (b - a) * 1.03,
          f,
          0.08,
          white,
          0,
          0,
          Math.atan2(up(b) - up(a), b - a)
        )
      }
      if (panels) {
        sheet(k, l + f, r - f, low + f, low + panels, z + 0.05, '#dfe2e4')
        k.box(middle, low + panels, z + 0.036, w - 0.1, f, 0.07, white)
        for (let i = 1; i < parts; i++)
          sheet(
            k,
            l + (w * i) / parts - 0.008,
            l + (w * i) / parts + 0.008,
            low + f,
            low + panels,
            z + 0.077,
            '#b9bec2'
          )
      }
      archBricks(k, o, rise, brick, high)
      if (stoneSill) k.box(middle, low - 0.06, 0, w + 0.26, 0.12, 0.26, stoneSill)
    },
  }
}
/** Opening closed with a painted board. The outer two on Hemingford Road have a grille at the foot. */
const boarded = (
  middle: number,
  w: number,
  low: number,
  top: number,
  tint: string,
  grille = 0,
  rise = 0.14
): Item => ({
  from: middle - w / 2,
  to: middle + w / 2,
  low,
  top,
  deep: 0.09,
  arch: rise,
  lining: dim(tint, 0.8),
  paint: (k, o) => {
    sheet(k, middle - w / 2, middle + w / 2, low + grille, top, -0.085, tint)
    if (grille) {
      sheet(k, middle - w / 2, middle + w / 2, low, low + grille, -0.085, '#33363c')
      const n = Math.round(grille / 0.075)
      for (let i = 0; i < n; i++)
        k.box(middle, low + 0.04 + (i * grille) / n, -0.06, w - 0.06, 0.035, 0.05, '#5a5c66', 0.5)
    }
    archBricks(k, o, rise, red, 0.33)
    // Lead-covered sill.
    k.box(middle, low - 0.03, 0.02, w + 0.1, 0.07, 0.24, dim(tint, 0.95), 0.25)
  },
})
const louvre = (
  middle: number,
  w: number,
  low: number,
  top: number,
  brick: Coat,
  slats: string,
  rise = 0.05
): Item => ({
  from: middle - w / 2,
  to: middle + w / 2,
  low,
  top,
  deep: 0.12,
  arch: rise,
  paint: (k, o) => {
    sheet(k, middle - w / 2, middle + w / 2, low, top, -0.115, '#1f2124')
    const n = Math.round((top - low) / 0.09)
    for (let i = 0; i < n; i++)
      k.box(middle, low + 0.05 + (i * (top - low - 0.06)) / n, -0.06, w, 0.02, 0.1, slats, 0.6)
    archBricks(k, o, rise, brick, 0.23)
    panel(k, middle - w / 2 - 0.05, middle + w / 2 + 0.05, low - 0.08, low, 0.012, brick)
  },
})

/** Red brick below a window of the hall, with a corbel at both ends. */
function apron(k: Kit, x: number, w: number, top: number, high: number, brick = red) {
  const [l, r] = [x - w / 2 - 0.08, x + w / 2 + 0.08]
  course(k, l, r, top - high, top, brick, 0.03)
  for (const [a, b] of [
    [l, l + 0.24],
    [r - 0.24, r],
  ]) {
    course(k, a, b, top - high - 0.12, top - high, brick, 0.03)
    course(k, a + 0.05, b - 0.05, top - high - 0.2, top - high - 0.12, brick, 0.022)
  }
}
/** Red band which steps up beside the heads of the windows. */
function band(k: Kit, w: number, low: number, high: number, heads: { x: number; w: number; top: number }[]) {
  let from = 0
  for (const h of heads) {
    const [l, r] = [h.x - h.w / 2, h.x + h.w / 2]
    if (l > from) course(k, from, l, low, high, red, 0.008)
    for (const [a, b] of [
      [Math.max(0, l - 0.36), l],
      [r, Math.min(w, r + 0.36)],
    ])
      if (b - a > 0.02) course(k, a, b, high, Math.max(high + 0.05, h.top + 0.1), red, 0.008)
    from = r
  }
  if (from < w) course(k, from, w, low, high, red, 0.008)
}
/** Moulded courses along the foot and below the windows. `gaps` leaves the doors free. */
function courses(k: Kit, w: number, gaps: Vec2[] = []) {
  const spans: Vec2[] = []
  let from = 0
  for (const [a, b] of gaps) {
    spans.push([from, a])
    from = b
  }
  spans.push([from, w])
  for (const [a, b] of spans) {
    course(k, a, b, sillLine, sillLine + 0.11, brown, 0.05)
    course(k, a, b, sillLine - 0.07, sillLine, red, 0.025)
    course(k, a, b, foot, foot + 0.12, brown, 0.045)
    course(k, a, b, foot - 0.07, foot, darkRed, 0.022)
  }
}
/** Small pale stones let into the wall between the courses. */
const stones = (k: Kit, xs: number[], y = 1.1, w = 0.34) => {
  for (const x of xs) k.box(x, y, 0.008, w, 0.23, 0.02, '#c9b27c')
}

/** Red ridge tiles with a scalloped crest. */
function crest(k: Kit, a: Point, b: Point) {
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]),
    turn = Math.atan2(a[2] - b[2], b[0] - a[0]),
    n = Math.round(long / 0.25)
  k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2], 0.105, clay, 6)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    k.at(a[0] + (b[0] - a[0]) * t, a[1] + 0.13, a[2] + (b[2] - a[2]) * t, turn, () =>
      k.cyl(0, 0, 0, 0.1, 0.1, 0.045, i % 5 ? clay : dim(clay, 0.85), 8, Math.PI / 2)
    )
  }
}
/** Skylight in a slope along the front. `up` is the way up the slope: 1 into the plot, -1 back to the street. */
function skylight(k: Kit, u: number, n: number, y: number, slope: number, w: number, long: number, up: number) {
  k.at(u, y, -n, 0, () => {
    const tilt = up * Math.atan(slope)
    k.box(0, 0.05, 0, w, 0.09, long, '#5d6266', tilt)
    k.box(0, 0.075, 0, w - 0.14, 0.08, long - 0.14, 'glass:#a9b7c0', tilt)
  })
}

/** Roof edge over a gable of the hall: boarded soffit, purlin ends and a black board. */
function bargeboards(k: Kit, line: Vec2[], out: number) {
  verge(
    k,
    line.map(([x, y]): Vec2 => [x, y + 0.03]),
    out,
    black,
    0.3,
    0.05
  )
  verge(
    k,
    line.map(([x, y]): Vec2 => [x, y + 0.05]),
    out + 0.02,
    '#3c4046',
    0.08,
    0.05
  )
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.9),
      turn = Math.atan2(b[1] - a[1], b[0] - a[0])
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      k.box(
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t - 0.2,
        out / 2,
        0.12,
        0.17,
        out - 0.04,
        boards,
        0,
        0,
        turn
      )
    }
  }
}
/** Slope of a roof with its boarded underside at the eaves and at the gables. */
function roofSide(
  k: Kit,
  s: Site,
  paint: Coat,
  eaves: number,
  a: Point,
  b: Point,
  c: Point,
  d: Point,
  lining = boards
) {
  slates(k, s, paint, eaves, a, b, c, d)
  const under = (p: Point): Point => [p[0], p[1] - 0.05, p[2]]
  soffit(k, lining, under(a), under(b), under(c), under(d))
}
/** White rafter feet below the gutter. */
function rafters(k: Kit, w: number, eaves: number, out: number) {
  const n = Math.round(w / 0.42)
  for (let i = 0; i < n; i++) k.box((w * (i + 0.5)) / n, eaves - 0.16, out / 2, 0.06, 0.11, out, boards, 0.45)
}

function hallWalls(k: Kit, s: Site) {
  const { u, n, eaves, ridge } = hall
  const deep = n[1] - n[0],
    peak = deep / 2
  // Hemingford Road. X runs from the lobby to the corner.
  const gable: Vec2[] = [
    [0, eaves],
    [peak, ridge],
    [deep, eaves],
  ]
  const low: [number, number, number][] = [
    [2.9, 1.28, 4.15],
    [7.1, 1.95, 4.32],
    [11.35, 1.3, 4.15],
  ]
  side(
    k,
    s,
    P([u[0], n[1]]),
    P([u[0], 0]),
    {
      tops: gable,
      bands: hallBands,
      items: [
        ...low.map(([x, w, top], i) => boarded(x, w, sillLine + 0.1, top, purple, i === 1 ? 0 : 0.62)),
        arched(5.35, 0.82, 5.72, 7.95, { parts: 1, rows: 3, panels: 0.72, rise: 0.07 }),
        arched(7.15, 1.95, 5.72, 8.3, { parts: 3, rows: 3, panels: 0.78, rise: 0.17 }),
        arched(8.95, 0.82, 5.72, 7.95, { parts: 1, rows: 3, panels: 0.72, rise: 0.07 }),
        louvre(peak, 0.32, 9.2, 9.95, red, '#3a3b3e'),
      ],
    },
    (w) => {
      courses(k, w)
      band(
        k,
        w,
        3.82,
        4.15,
        low.map(([x, wide, top]) => ({ x, w: wide, top }))
      )
      for (const [x, wide] of low) apron(k, x, wide, sillLine - 0.07, 0.36)
      // The three upper lights share a sill and a deep apron.
      course(k, 4.8, 9.5, 5.6, 5.72, brown, 0.1)
      apron(k, 7.15, 4.45, 5.6, 0.42)
      stones(k, [1.3, 4.9, 9.3, 12.9])
      stones(k, [2.9, 11.35], 0.86, 0.26)
      bargeboards(k, gable, 0.55)
      downpipe(k, w - 0.22, 0.1, eaves - 0.55, 0.09)
      k.rod(w - 0.22, eaves - 0.55, 0.09, w - 0.05, eaves - 0.15, 0.4, 0.045, black, 7)
      downpipe(k, 0.35, 2.9, eaves - 0.55, 0.09)
      k.rod(0.35, eaves - 0.55, 0.09, 0.1, eaves - 0.15, 0.4, 0.045, black, 7)
      // Aerial with a dish at the top of the gable.
      k.cyl(peak - 0.05, 10.3, 0.72, 0.03, 0.03, 4.3, '#b9bdbf', 6)
      for (const y of [8.75, 10.25]) k.box(peak - 0.05, y, 0.38, 0.05, 0.05, 0.7, '#6f7578')
      k.cyl(peak - 0.05, 12.35, 0.78, 0.3, 0.08, 0.12, '#e3e4e2', 14, Math.PI / 2 - 0.2)
    }
  )
  // The short return and the cross gable.
  side(k, s, P([0, 0]), P([cross.u[0], 0]), { tops: eaves, bands: hallBands }, (w) => {
    courses(k, w)
    course(k, 0, w, 3.82, 4.15, red, 0.008)
    memorial(k, 0.95, 1.08)
    rafters(k, w, eaves, 0.34)
    downpipe(k, w - 0.12, 0.1, 1.9, 0.07, '#6e4334', 0.035)
  })
  side(
    k,
    s,
    P([cross.u[0], 0]),
    P([cross.u[0], -cross.front]),
    { tops: eaves, bands: hallBands, items: [arched(1.5, 1.08, sillLine + 0.12, 3.3, { rows: 1, rise: 0.1 })] },
    (w) => {
      courses(k, w)
      apron(k, 1.5, 1.08, sillLine - 0.07, 0.42)
      rafters(k, w, eaves, 0.34)
      k.box(2.5, 1.15, 0.09, 0.26, 0.5, 0.16, '#26282b')
    }
  )
  const wide = cross.u[1] - cross.u[0],
    top: Vec2[] = [
      [0, cross.eaves],
      [wide / 2, cross.ridge],
      [wide, cross.eaves],
    ]
  const threshold = 0.34
  side(
    k,
    s,
    P([cross.u[0], -cross.front]),
    P([cross.u[1], -cross.front]),
    {
      tops: top,
      bands: hallBands,
      items: [
        hallDoor(1.86, 1.98, threshold, 2.93),
        boarded(4.92, 1.42, sillLine - 0.42, sillLine + 0.32, '#4a2c2b', 0, 0.09),
        arched(wide / 2, 2.02, 4.42, 6.3, { parts: 3, rows: 2, rise: 0.17, high: 0.34 }),
        louvre(wide / 2, 0.32, 7.45, 8.12, red, '#33353a'),
      ],
    },
    (w) => {
      courses(k, w, [[0.84, 2.88]])
      apron(k, wide / 2, 2.02, 4.42, 0.62)
      course(k, wide / 2 - 1.1, wide / 2 + 1.1, 4.32, 4.42, brown, 0.07)
      // Below the small window the red brick runs down to the ground.
      course(k, 4.15, 5.69, foot + 0.12, sillLine - 0.48, red, 0.03)
      course(k, 4.0, 5.85, -0.12, foot - 0.07, red, 0.03)
      // Where a notice board has been taken away.
      sheet(k, 3.2, 3.95, 1.78, 2.55, 0.004, '#b8a787')
      bargeboards(k, top, 0.5)
      steps(k, 1.86, 2.3, threshold)
      centreSign(k)
      k.box(1.86, 3.08, 0.05, 0.4, 0.14, 0.09, '#d8cfae')
      k.box(1.75, 3.6, 0.05, 0.2, 0.32, 0.1, '#e3e2dc')
      k.box(1.1, 6.42, 0.16, 0.16, 0.14, 0.24, '#26282b')
    }
  )
  side(k, s, P([cross.u[1], -cross.front]), P([cross.u[1], 0]), { tops: eaves, bands: hallBands }, (w) => {
    courses(k, w)
    rafters(k, w, eaves, 0.34)
  })
  // Long wall on Mill Road.
  const row = [0.79, 3.78, 6.78]
  side(
    k,
    s,
    P([cross.u[1], 0]),
    P([u[1], 0]),
    {
      tops: eaves,
      bands: hallBands,
      items: row.map((x, i) =>
        arched(x, 1.27, sillLine + 0.12, 4.98, { rise: 0.12, glass: ['#39444d', '#45525c', '#333d47'][i] })
      ),
    },
    (w) => {
      courses(k, w)
      band(
        k,
        w,
        4.62,
        4.95,
        row.map((x) => ({ x, w: 1.27, top: 4.98 }))
      )
      for (const x of row) apron(k, x, 1.27, sillLine - 0.07, 0.46)
      stones(k, [0.75, 2.6, 5.3, 8.2], 0.9, 0.42)
      rafters(k, w, eaves, 0.34)
      k.box(w - 0.35, 5.35, 0.06, 0.22, 0.34, 0.1, '#e6e5df')
      downpipe(k, w - 0.12, 0.1, eaves - 0.3, 0.08)
    }
  )
  // Gable to the yard, not seen on any photograph.
  side(
    k,
    s,
    P([u[1], 0]),
    P([u[1], n[1]]),
    { tops: gable, bands: hallBands, items: [louvre(peak, 0.32, 9.2, 9.95, red, '#3a3b3e')] },
    (w) => {
      courses(k, w)
      bargeboards(k, gable, 0.3)
    }
  )
  // North wall over the lobby.
  side(k, s, P([link.u + 0.1, n[1]]), P([0, n[1]]), { tops: eaves, bands: hallBands, base: 2.2 }, (w) =>
    rafters(k, w, eaves, 0.34)
  )
}

/** White double doors with four small lights in each leaf. */
const hallDoor = (x: number, w: number, low: number, top: number): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top,
  deep: 0.16,
  arch: 0.13,
  paint: (k, o) => {
    const z = -0.1
    sheet(k, x - w / 2, x + w / 2, low, top, z - 0.04, white)
    for (const t of [-1, 1]) {
      const c = x + (t * w) / 4,
        half = w / 4 - 0.03
      k.box(c, (low + top) / 2 - 0.07, z, 2 * half, top - low - 0.14, 0.05, white)
      for (const e of [-1, 1]) {
        for (const y of [low + 1.62, low + 2.0])
          sheet(k, c + e * 0.18 - 0.1, c + e * 0.18 + 0.1, y - 0.12, y + 0.12, z + 0.028, '#23282d')
        // Two sunk panels below the lights.
        for (const [a, b] of [
          [0.16, 0.68],
          [0.8, 1.36],
        ]) {
          sheet(k, c + e * 0.2 - 0.14, c + e * 0.2 + 0.14, low + a, low + b, z + 0.027, '#c9ced0')
          sheet(k, c + e * 0.2 - 0.125, c + e * 0.2 + 0.125, low + a + 0.012, low + b - 0.02, z + 0.03, white)
        }
      }
      k.box(x + t * 0.09, low + 1.1, z + 0.06, 0.03, 0.22, 0.05, '#8d9193')
    }
    sheet(k, x - 0.008, x + 0.008, low, top - 0.03, z + 0.03, '#8f9698')
    archBricks(k, o, 0.13, red, 0.33)
  },
})
/** Two stone steps before the doors. */
function steps(k: Kit, x: number, w: number, top: number) {
  const tint = '#a79c88'
  k.box(x, (top - 0.36) / 2 - 0.01, 0.17, w, top + 0.36, 0.42, tint)
  k.box(x, (top / 2 - 0.36) / 2, 0.4, w + 0.3, top / 2 + 0.36, 0.52, dim(tint, 0.95))
}
/** Stone in the corner by the crossing, read on the photographs of 2012 and 2021. */
function memorial(k: Kit, x: number, y: number) {
  k.box(x, y, 0, 0.86, 0.6, 0.02, '#cdb583')
  board(k, x, y, 0.013, 0.84, 0.58, (c, w, h) => {
    c.fillStyle = '#cbb281'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#8a7650'
    for (const [text, v] of [
      ['MEMORIAL STONE', 0.25],
      ['LAID', 0.5],
      ['JUNE 4TH 1906', 0.76],
    ] as const) {
      c.font = `600 ${h * 0.17}px Georgia, serif`
      c.fillText(text, w / 2, h * v, w * 0.92)
    }
  })
}
const orange = '#f0a02a'
/** Mark of the centre, two crossed strokes. */
function mark(c: CanvasRenderingContext2D, x: number, y: number, size: number) {
  c.strokeStyle = '#ffffff'
  c.lineWidth = size * 0.2
  for (const [a, b, d, e] of [
    [-0.55, -0.12, 0.55, 0.2],
    [0.12, -0.5, -0.22, 0.62],
  ]) {
    c.beginPath()
    c.moveTo(x + a * size, y + b * size)
    c.lineTo(x + d * size, y + e * size)
    c.stroke()
  }
}
function lines(
  c: CanvasRenderingContext2D,
  rows: [text: string, x: number, y: number, size: number, weight?: number][]
) {
  c.textAlign = 'left'
  c.fillStyle = '#ffffff'
  for (const [text, x, y, size, weight = 700] of rows) {
    c.font = `${weight} ${size}px "Helvetica Neue", Arial, sans-serif`
    c.fillText(text, x, y)
  }
}
/** The two orange boards beside the doors on Mill Road, as on the photographs of February 2021. */
function centreSign(k: Kit) {
  k.box(1.05, 5.02, 0.02, 1.42, 2.36, 0.03, dim(orange, 0.8))
  board(k, 1.05, 5.02, 0.04, 1.4, 2.34, (c, w, h) => {
    c.fillStyle = orange
    c.fillRect(0, 0, w, h)
    mark(c, w * 0.82, h * 0.08, w * 0.17)
    lines(c, [
      ['Romsey Mill', w * 0.09, h * 0.24, w * 0.125],
      ['Centre', w * 0.09, h * 0.3, w * 0.125],
      ['Open to...', w * 0.09, h * 0.42, w * 0.07, 500],
      ['•  Young People', w * 0.09, h * 0.46, w * 0.07, 500],
      ['•  Families', w * 0.09, h * 0.5, w * 0.07, 500],
      ['•  The Community', w * 0.09, h * 0.54, w * 0.07, 500],
      ['www.romseymill.org', w * 0.14, h * 0.955, w * 0.075, 600],
    ])
    // A row of people, large and small.
    for (const [x, tall] of [
      [0.08, 0.12],
      [0.19, 0.15],
      [0.32, 0.19],
      [0.47, 0.11],
      [0.6, 0.18],
      [0.72, 0.19],
      [0.83, 0.18],
      [0.92, 0.19],
    ]) {
      const [X, base, t] = [x * w, h * 0.9, tall * h]
      c.beginPath()
      c.arc(X, base - t, t * 0.1, 0, 7)
      c.fill()
      c.fillRect(X - t * 0.13, base - t * 0.88, t * 0.26, t * 0.45)
      c.fillRect(X - t * 0.12, base - t * 0.5, t * 0.09, t * 0.5)
      c.fillRect(X + t * 0.03, base - t * 0.5, t * 0.09, t * 0.5)
    }
  })
  k.box(0.43, 2.16, 0.02, 0.8, 0.78, 0.03, dim(orange, 0.8))
  board(k, 0.43, 2.16, 0.04, 0.78, 0.76, (c, w, h) => {
    c.fillStyle = orange
    c.fillRect(0, 0, w, h)
    mark(c, w * 0.83, h * 0.13, w * 0.2)
    lines(c, [
      ['Main', w * 0.1, h * 0.28, w * 0.16],
      ['Entrance', w * 0.1, h * 0.43, w * 0.16],
    ])
    c.strokeStyle = '#ffffff'
    c.lineWidth = w * 0.04
    c.beginPath()
    c.moveTo(w * 0.36, h * 0.86)
    c.lineTo(w * 0.2, h * 0.86)
    c.lineTo(w * 0.2, h * 0.6)
    c.moveTo(w * 0.11, h * 0.7)
    c.lineTo(w * 0.2, h * 0.6)
    c.lineTo(w * 0.29, h * 0.7)
    c.stroke()
  })
}

function hallRoof(k: Kit, s: Site) {
  const { u, n, eaves, ridge } = hall
  const m = mid(n),
    rise = (ridge - eaves) / m,
    out = 0.36,
    [L, R] = [u[0] - 0.56, u[1] + 0.32],
    low = eaves - rise * out
  const top = (x: number): Point => at([x, m], ridge)
  roofSide(k, s, slate, eaves, at([L, n[1] + out], low), at([R, n[1] + out], low), top(R), top(L))
  // The cross gable covers the middle of the south slope. Its ridge dies into it at `back`.
  const [a, b] = cross.u,
    c = mid(cross.u),
    back = (cross.ridge - eaves) / rise
  const foot = (x: number): Point => at([x, -out], low)
  roofSide(k, s, slate, eaves, foot(L), foot(a - out), top(a - out), top(L))
  roofSide(k, s, slate, eaves, foot(b + out), foot(R), top(R), top(b + out))
  slates(k, s, slate, eaves, at([a - out, 0], eaves), at([b + out, 0], eaves), top(b + out), top(a - out))
  const steep = (cross.ridge - eaves) / (c - a),
    f = -cross.front - 0.52
  for (const [e, t] of [
    [a, -1],
    [b, 1],
  ])
    roofSide(
      k,
      s,
      slate,
      eaves,
      at([e + t * out, f], eaves - steep * out),
      at([e + t * out, 0.05], eaves - steep * out),
      at([c, back + 0.05], cross.ridge),
      at([c, f], cross.ridge)
    )
  crest(k, top(L), top(R))
  crest(k, at([c, f], cross.ridge), at([c, back], cross.ridge))
  // Lead in the valleys.
  for (const [e, t] of [
    [a, -1],
    [b, 1],
  ]) {
    const p = at([e + (t * (0.05 * rise)) / steep, 0.05], eaves + 0.05 * rise + 0.03),
      q = at([c, back], cross.ridge + 0.02)
    k.rod(...p, ...q, 0.07, '#5b6066', 5)
  }
  const gutter = { trim: black, gutter: black, out, drop: rise * out }
  eavesBoard(k, P([0, 0]), P([a - out, 0]), eaves, { ...gutter, ends: [0.5, 0] })
  eavesBoard(k, P([b + out, 0]), P([u[1], 0]), eaves, { ...gutter, ends: [0, 0.3] })
  eavesBoard(k, P([link.edge + 0.2, n[1]]), P([0, n[1]]), eaves, { ...gutter, ends: [0, 0.5] })
  eavesBoard(k, P([a, 0]), P([a, -cross.front]), eaves, { ...gutter, drop: steep * out, ends: [0, 0.5] })
  eavesBoard(k, P([b, -cross.front]), P([b, 0]), eaves, { ...gutter, drop: steep * out, ends: [0.5, 0] })
  // Skylights: one beside the cross gable, two on the side of the lobby.
  const y = (into: number) => eaves + rise * into
  skylight(k, 1.35, 3.1, y(3.1), rise, 1.25, 0.95, 1)
  skylight(k, 1.9, n[1] - 3, y(3), rise, 1.25, 0.95, -1)
  skylight(k, 5.4, n[1] - 3, y(3), rise, 0.8, 0.95, -1)
  // Two louvred outlets on the ridge.
  for (const x of [8.2, 12.3]) {
    const zinc = '#9ba1a4',
      pale = '#b7b09f'
    k.at(x, 0, -m, 0, () => {
      k.box(0, ridge - 0.02, 0, 0.92, 0.75, 0.92, zinc)
      k.box(0, ridge + 0.8, 0, 0.78, 0.9, 0.78, '#6f6b61')
      for (let i = 0; i < 9; i++) k.box(0, ridge + 0.42 + i * 0.1, 0, 0.88, 0.055, 0.88, pale)
      k.box(0, ridge + 1.32, 0, 0.92, 0.07, 0.92, pale)
    })
  }
}

/** Stepped courses of red brick under a gable of the chapel, a thin board and the two kneelers. */
function redVerge(
  k: Kit,
  line: Vec2[],
  {
    deep = 0.36,
    brick = darkRed,
    bright = red,
    wide = 0.42,
  }: { deep?: number; brick?: Coat; bright?: Coat; wide?: number } = {}
) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [c, s] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
    // One course over the other, each a little further out.
    const strip = (from: number, to: number, out: number, paint: Coat) => {
      const p = (t: number, d: number, z: number): Point => {
        // The courses of both slopes meet upright under the ridge.
        const [x, y] = [a[0] + c * t, a[1] + s * t]
        return [x, y - d / Math.abs(c), z]
      }
      face(k, [p(0, to, out), p(long, to, out), p(long, from, out), p(0, from, out)], paint, [
        [0, 0],
        [long, 0],
        [long, to - from],
        [0, to - from],
      ])
      face(k, [p(0, to, 0), p(long, to, 0), p(long, to, out), p(0, to, out)], shaded(paint, 0.5), [
        [0, 0],
        [long, 0],
        [long, out],
        [0, out],
      ])
    }
    strip(0.02, deep * 0.36, 0.1, brick)
    strip(deep * 0.36, deep * 0.68, 0.07, bright)
    strip(deep * 0.68, deep, 0.04, brick)
  }
  verge(
    k,
    line.map(([x, y]): Vec2 => [x, y + 0.05]),
    0.09,
    '#8d7a5c',
    0.07,
    0.18
  )
  for (const [x, t] of [
    [line[0], 1],
    [line[line.length - 1], -1],
  ] as const) {
    const [l, r] = t > 0 ? [x[0], x[0] + wide] : [x[0] - wide, x[0]]
    course(k, l, r, x[1] - 0.42, x[1] - 0.02, bright, 0.1)
    course(k, l + (t > 0 ? 0 : 0.06), r - (t > 0 ? 0.06 : 0), x[1] - 0.56, x[1] - 0.42, brick, 0.075)
    course(k, l + (t > 0 ? 0 : 0.12), r - (t > 0 ? 0.12 : 0), x[1] - 0.68, x[1] - 0.56, brick, 0.045)
  }
}

function chapelWalls(k: Kit, s: Site) {
  const { u, n, eaves, ridge, porch, back } = chapel
  const deep = n[1] - n[0],
    m = deep / 2,
    gable: Vec2[] = [
      [0, eaves],
      [m, ridge],
      [deep, eaves],
    ]
  const stoneSill = '#a39c88'
  side(
    k,
    s,
    P([u[0], n[1]]),
    P([u[0], n[0]]),
    {
      tops: gable,
      bands: chapelBands,
      items: [
        arched(m - 2.75, 1.26, 1.36, 3.92, { brick: darkRed, stoneSill, glass: '#36424c' }),
        arched(m + 2.75, 1.26, 1.36, 3.92, { brick: darkRed, stoneSill, glass: '#3e4a52' }),
        louvre(m, 0.42, 6.42, 7.1, darkRed, '#c9c9c4'),
      ],
    },
    (w) => {
      redVerge(k, gable)
      for (const x of [m - 2.75, m + 2.75]) k.box(x, 1.02, 0.008, 0.36, 0.3, 0.02, '#cfc3a4')
      k.box(w - 0.55, 3.55, 0.06, 0.24, 0.36, 0.1, '#e6e5df')
      k.box(m - 2.05, 4.85, 0.06, 0.15, 0.14, 0.1, '#e6e5df')
      downpipe(k, w - 0.1, 0.05, eaves - 0.5, 0.07)
    }
  )
  // Porch: its doorway is walled up in pale brick under a red tympanum.
  const c = mid(n),
    half = porch.half,
    small: Vec2[] = [
      [0, porch.eaves],
      [half, porch.ridge],
      [2 * half, porch.eaves],
    ]
  side(
    k,
    s,
    P([porch.front, c + half]),
    P([porch.front, c - half]),
    { tops: small, bands: chapelBands },
    () => {
      redVerge(k, small, { deep: 0.3, bright: darkRed, wide: 0.32 })
      const [low, w] = [2.62, 1.34]
      panel(k, half - w / 2, half + w / 2, -0.1, low, 0.004, filled)
      for (const t of [-1, 1])
        sheet(k, half + t * (w / 2) - 0.006, half + t * (w / 2) + 0.006, 0, low, 0.006, '#8f8468')
      // Rather more than half a circle, with the bricks of its rim on end.
      const R = 0.79,
        y = low + 0.36,
        start = -Math.asin(0.36 / R),
        N = 14,
        arc = (i: number, r: number): Vec2 => {
          const a = Math.PI - start - ((Math.PI - 2 * start) * i) / N
          return [half + r * Math.cos(a), y + r * Math.sin(a)]
        }
      for (let i = 0; i < N; i++) {
        const [p, q, g, h] = [arc(i, R), arc(i + 1, R), arc(i + 1, R - 0.2), arc(i, R - 0.2)]
        const ring = [h, g, q, p]
        face(
          k,
          ring.map(([a, b]): Point => [a, b, 0.012]),
          red,
          [
            [0, i * 0.18],
            [0, i * 0.18 + 0.18],
            [0.2, i * 0.18 + 0.18],
            [0.2, i * 0.18],
          ]
        )
        const turned = ([a, b]: Vec2): Vec2 => [(a - b) * 0.707, (a + b) * 0.707]
        const core: Vec2[] = [[half, low], g, h]
        face(
          k,
          core.map(([a, b]): Point => [a, b, 0.01]),
          shaded(red, 0.92),
          core.map(turned)
        )
      }
      const [e, f] = [arc(0, R - 0.2), arc(0, R)]
      sheet(k, f[0], 2 * half - f[0], low - 0.012, low, 0.013, '#7c3a28')
      sheet(k, e[0], 2 * half - e[0], low, low + 0.004, 0.009, '#8a3a26')
    }
  )
  for (const t of [-1, 1]) {
    const [p, q] =
      t > 0
        ? [P([u[0], c + half]), P([porch.front, c + half])]
        : [P([porch.front, c - half]), P([u[0], c - half])]
    side(
      k,
      s,
      p,
      q,
      {
        tops: porch.eaves,
        bands: chapelBands,
        items: [
          {
            from: 0.36,
            to: 0.66,
            low: 1.25,
            top: 2.62,
            deep: 0.1,
            paint: (g, o) => {
              lights(g, o, { frame: white, parts: 1, glass: 'glass:#77838b' })
              soldiers(g, o.x - 0.2, o.x + 0.2, o.top, darkRed, { high: 0.15 })
              g.box(o.x, o.low - 0.05, 0.01, 0.42, 0.1, 0.22, stoneSill)
            },
          },
        ],
      },
      (w) => {
        course(k, 0, w, porch.eaves - 0.28, porch.eaves - 0.14, darkRed, 0.04)
        course(k, 0, w, porch.eaves - 0.14, porch.eaves, darkRed, 0.07)
      }
    )
  }
  // North side: piers with sunk fields between them, as far as the first photograph shows it.
  const long = u[1] - u[0],
    bay = long / 4
  side(
    k,
    s,
    P([back, n[1]]),
    P([u[0], n[1]]),
    {
      tops: [
        [0, 3.2],
        [back - u[1], 3.2],
        [back - u[1] + 0.001, eaves],
        [back - u[0], eaves],
      ],
      bands: chapelBands,
      items: [0, 1, 2, 3].map((i) =>
        arched(back - u[1] + bay * (i + 0.5), 0.95, 1.05, 2.95, {
          brick: darkRed,
          stoneSill,
          rise: 0.09,
          high: 0.23,
          rows: 2,
        })
      ),
    },
    (w) => {
      const start = back - u[1]
      course(k, start, w, eaves - 0.32, eaves - 0.16, darkRed, 0.12)
      course(k, start, w, eaves - 0.16, eaves, red, 0.16)
      for (let i = 0; i <= 4; i++) {
        const x = Math.min(w - 0.27, Math.max(start + 0.27, start + i * bay))
        course(k, x - 0.27, x + 0.27, -0.1, eaves - 0.32, paleBrick, 0.09)
        for (const t of [-1, 1])
          if (x + t * 0.4 > start && x + t * 0.4 < w)
            course(k, x + t * 0.36 - 0.09, x + t * 0.36 + 0.09, eaves - 0.5, eaves - 0.32, darkRed, 0.07)
      }
    }
  )
  // South side, behind the railings.
  side(
    k,
    s,
    P([u[0], n[0]]),
    P([link.u, n[0]]),
    {
      tops: eaves,
      bands: chapelBands,
      items: [
        arched(1.55, 1.15, 0.35, 2.5, { brick: darkRed, rows: 2, rise: 0.09, high: 0.23, glass: '#4c565c' }),
      ],
    },
    (w) => {
      course(k, 0, w, eaves - 0.32, eaves - 0.16, darkRed, 0.12)
      course(k, 0, w, eaves - 0.16, eaves, red, 0.16)
    }
  )
  // East gable over the lower roofs, and the rooms behind it.
  side(k, s, P([u[1], n[0]]), P([u[1], n[1]]), { tops: gable, bands: chapelBands, base: 3 }, () =>
    redVerge(k, gable, { deep: 0.24 })
  )
}

function chapelRoof(k: Kit, s: Site) {
  const { u, n, eaves, ridge, porch, back } = chapel
  const m = mid(n),
    rise = (ridge - eaves) / (n[1] - m),
    out = 0.24,
    low = eaves - rise * out,
    [L, R] = [u[0] - 0.2, u[1] + 0.12]
  const top = (x: number): Point => at([x, m], ridge)
  for (const [e, t] of [
    [n[0], -1],
    [n[1], 1],
  ]) {
    slates(k, s, brownSlate, eaves, at([L, e + t * out], low), at([R, e + t * out], low), top(R), top(L))
    const ends: Vec2 = t < 0 ? [0.2, 0] : [0.1, 0.2],
      stop = t < 0 ? link.u : u[1]
    const [p, q] = t < 0 ? [P([u[0], e]), P([stop, e])] : [P([stop, e]), P([u[0], e])]
    eavesBoard(k, p, q, eaves, { trim: '#6b5d49', gutter: black, out, drop: rise * out, ends })
  }
  crest(k, top(L), top(R))
  // Tile that closes the west end of the ridge.
  k.box(L + 0.05, ridge + 0.1, -m, 0.09, 0.16, 0.16, clay)
  // Porch roof with lead against the wall.
  const steep = (porch.ridge - porch.eaves) / porch.half,
    f = porch.front - 0.14
  for (const t of [-1, 1]) {
    const e = m + t * porch.half,
      o = 0.16,
      foot = porch.eaves - steep * o
    slates(
      k,
      s,
      slate,
      porch.eaves,
      at([f, e + t * o], foot),
      at([u[0], e + t * o], foot),
      at([u[0], m], porch.ridge),
      at([f, m], porch.ridge)
    )
    k.rod(
      ...at([u[0] - 0.02, e + t * o], foot + 0.03),
      ...at([u[0] - 0.02, m], porch.ridge + 0.03),
      0.055,
      lead,
      5
    )
    k.rod(...at([f, e + t * (o + 0.04)], foot), ...at([u[0], e + t * (o + 0.04)], foot), 0.05, black, 6)
  }
  crest(k, at([f, m], porch.ridge), at([u[0], m], porch.ridge))
  const y = (into: number) => eaves + rise * into
  for (const x of [8.3, 10.2]) skylight(k, x, n[1] - 2, y(2), rise, 0.95, 1.2, -1)
  skylight(k, 2.55, n[0] + 2.7, y(2.7), rise, 0.8, 0.95, 1)
  // Lean-to slates behind the old east gable, up to the flat roof.
  const edge = n[1] - 4.1
  slates(
    k,
    s,
    slate,
    3.2,
    at([u[1], n[1] + 0.2], 3.05),
    at([back + 0.1, n[1] + 0.2], 3.05),
    at([back + 0.1, edge], link.roof),
    at([u[1], edge], link.roof)
  )
  eavesBoard(k, P([back, n[1]]), P([u[1], n[1]]), 3.2, {
    trim: '#6b5d49',
    gutter: black,
    out: 0.2,
    drop: 0.15,
    ends: [0.1, 0],
  })
}

function middle(k: Kit, s: Site) {
  const [from, to] = [hall.n[1], chapel.n[0]],
    face0 = link.u - 0.22,
    eaves = 4.5
  const meets = (y: number) =>
    chapel.n[0] + ((y - chapel.eaves) * (mid(chapel.n) - chapel.n[0])) / (chapel.ridge - chapel.eaves)
  const east = chapel.back
  // Entrance under the upper floor.
  side(
    k,
    s,
    P([link.u, to]),
    P([link.u, lobby.n[1]]),
    {
      tops: link.soffit,
      bands: newBands,
      items: [
        {
          from: 0.3,
          to: 2.15,
          low: 0.12,
          top: 2.4,
          deep: 0.08,
          paint: (g, o) => lights(g, o, { frame: '#5a2430', parts: 2, transom: 2.05, glass: 'glass:#252c33' }),
        },
        {
          from: 2.4,
          to: 4.3,
          low: 0.12,
          top: 2.4,
          deep: 0.08,
          paint: (g, o) => {
            lights(g, o, { frame: '#6d1f2a', parts: 2, transom: 2.05, glass: 'glass:#2b333b' })
            for (const t of [-1, 1]) {
              g.box(o.x + t * 0.46, 0.24, -0.03, 0.84, 0.2, 0.06, '#6d1f2a')
              g.box(o.x + t * 0.46, 1.1, -0.03, 0.84, 0.09, 0.06, '#6d1f2a')
              g.box(o.x + t * 0.1, 1.12, 0.03, 0.03, 0.42, 0.05, '#b9bcbd')
            }
          },
        },
      ],
    },
    () => k.box(3.35, 0.06, 0.06, 1.95, 0.12, 0.3, '#9b968c')
  )
  // Boarded upper floor. Each window runs on into the slates as a skylight.
  const bays = [16.45, 19.05, 21.65]
  const [N, S] = [meets(eaves - 0.1), from]
  onEdge(k, P([face0, N]), P([face0, S]), (w) => {
    const plank = coat('plank:#75563f')
    let x = 0
    const half = 0.38
    const holes = bays.map((n) => N - n).sort((a, b) => a - b)
    const strip = (l: number, r: number, a: number, b: number) => {
      const n = Math.round((b - a) / 0.145)
      for (let i = 0; i < n; i++) {
        const y = a + ((b - a) * i) / n
        const tone = [1, 0.84, 1.1, 0.92, 0.76][(i * 3 + Math.round(l * 2)) % 5]
        panel(k, l, r, y, y + (b - a) / n - 0.012, 0.02, shaded(plank, tone))
      }
      sheet(k, l, r, a, b, 0.004, '#3b2b22')
    }
    for (const h of holes) {
      strip(x, h - half, link.soffit, eaves)
      strip(h - half, h + half, link.soffit, 3.3)
      x = h + half
      k.at(h, 0, 0.03, 0, () =>
        lights(
          k,
          { x: 0, w: 2 * half, low: 3.3, top: eaves + 0.05, deep: 0.02 },
          { frame: '#3a3f45', parts: 1, glass: 'glass:#5d6c76' }
        )
      )
    }
    strip(x, w, link.soffit, eaves)
    downpipe(k, holes[2] - 0.7, 2.75, eaves - 0.15, 0.07)
  })
  soffit(
    k,
    '#3a3531',
    at([face0, from], link.soffit),
    at([face0, to], link.soffit),
    at([link.u, to], link.soffit),
    at([link.u, from], link.soffit)
  )
  // Slates from the boards up to the lead.
  const lean = (link.roof - eaves) / (link.edge - face0),
    o = 0.26
  const foot = eaves - lean * o
  slates(
    k,
    s,
    slate,
    eaves,
    at([face0 - o, from + 0.02], foot),
    at([face0 - o, meets(foot)], foot),
    at([link.edge, meets(link.roof)], link.roof),
    at([link.edge, from + 0.02], link.roof)
  )
  soffit(
    k,
    '#3a3531',
    at([face0 - o, from + 0.02], foot - 0.04),
    at([face0 - o, meets(foot)], foot - 0.04),
    at([face0, meets(eaves)], eaves - 0.04),
    at([face0, from + 0.02], eaves - 0.04)
  )
  // The gutter stops at each window.
  const stops = [from, ...bays.flatMap((n) => [n - 0.42, n + 0.42]), meets(foot)]
  for (let i = 0; i < stops.length; i += 2)
    k.rod(
      ...at([face0 - o - 0.05, stops[i]], foot),
      ...at([face0 - o - 0.05, stops[i + 1]], foot),
      0.055,
      black,
      6
    )
  for (const n of bays) {
    const long = 1.35,
      a = Math.atan(lean),
      c = 0.95
    k.at(face0 - 0.05 + c * 0.55, eaves + lean * (c * 0.55) + 0.05, -n, 0, () => {
      k.box(0, 0, 0, long, 0.1, 0.84, '#4a4f55', 0, 0, a)
      k.box(0, 0.03, 0, long - 0.14, 0.09, 0.7, 'glass:#aab8c1', 0, 0, a)
    })
  }
  // Flat roof behind, with a lead edge. It reaches into both slopes.
  const grey = flat('#7f8488'),
    deck = (l: number, r: number, a: number, b: number) =>
      face(
        k,
        [at([l, a], link.roof), at([r, a], link.roof), at([r, b], link.roof), at([l, b], link.roof)],
        grey,
        [
          [l, a],
          [r, a],
          [r, b],
          [l, b],
        ]
      )
  deck(link.edge, chapel.u[1], from - 0.35, meets(link.roof) + 0.1)
  deck(chapel.u[1], east, from - 0.35, chapel.n[1] - 4.1)
  k.rod(
    ...at([link.edge, from], link.roof + 0.02),
    ...at([link.edge, meets(link.roof)], link.roof + 0.02),
    0.09,
    lead,
    6
  )
  // Rounded rooflight and two boxes of plant, placed after the height survey.
  k.box(9, link.roof + 0.14, -20, 1.5, 0.26, 1.2, 'glass:#b9c4c9')
  k.box(13.2, link.roof + 0.4, -18.4, 1.6, 0.8, 1, '#a5aaab')
  // East side to the yard: an estimate.
  const wallTop: Vec2[] = [
    [0, link.roof + 0.12],
    [chapel.n[1] - 4.1 - from, link.roof + 0.12],
    [chapel.n[1] - from, 3.2],
  ]
  const white2 = (x: number, low: number, top: number, w = 1.2): Item => ({
    from: x - w / 2,
    to: x + w / 2,
    low,
    top,
    deep: 0.1,
    paint: (g, i) => {
      lights(g, i, { frame: white, parts: 2 })
      g.box(i.x, i.low - 0.05, 0.01, w + 0.16, 0.09, 0.2, '#b3ab98')
    },
  })
  side(
    k,
    s,
    P([hall.u[1], from]),
    P([east, chapel.n[1]]),
    {
      tops: wallTop,
      bands: chapelBands,
      items: [2, 5.4, 8.8, 12].flatMap((x) => [white2(x, 0.95, 2.2), white2(x, 3.7, 4.9)]),
    },
    (w) => {
      k.box((w - 4.1) / 2, link.roof + 0.14, -0.05, w - 4.1, 0.09, 0.3, lead)
      downpipe(k, 0.2, 0.05, link.roof - 0.1)
    }
  )
  // Slate shelter over the window of the chapel.
  slates(
    k,
    s,
    slate,
    2.6,
    at([0.75, to - 1.75], 2.6),
    at([face0, to - 1.75], 2.6),
    at([face0, to], 3.05),
    at([0.75, to], 3.05)
  )
  soffit(
    k,
    '#2d2b2a',
    at([0.75, to - 1.75], 2.54),
    at([face0, to - 1.75], 2.54),
    at([face0, to], 2.99),
    at([0.75, to], 2.99)
  )
  k.box((0.75 + face0) / 2, 2.55, -(to - 1.78), face0 - 0.75, 0.14, 0.05, black)
  k.box(0.75, 2.78, -(to - 0.87), 0.05, 0.14, 1.82, black, Math.atan(0.45 / 1.75))
}

function entranceLobby(k: Kit, s: Site) {
  const { front, n, eaves, ridge, bay, half } = lobby
  const m = mid(n),
    w = n[1] - n[0],
    rise = (ridge - eaves) / (w / 2),
    out = 0.42,
    f = front - 0.5
  // Front: brick below, glass and red boards in a dark frame above the tie beam.
  side(
    k,
    s,
    P([front, n[1]]),
    P([front, n[0]]),
    {
      tops: eaves - 0.1,
      bands: newBands,
      items: [
        ...[m + 1.62, m - 1.62].map(
          (v): Item => ({
            from: n[1] - v - 0.29,
            to: n[1] - v + 0.29,
            low: 0.88,
            top: 2.05,
            deep: 0.08,
            paint: (g, o) => {
              lights(g, o, { frame: oak, parts: 1, glass: 'glass:#aab6b4' })
              g.box(o.x, o.low - 0.03, 0.02, o.w + 0.1, 0.07, 0.16, oak)
            },
          })
        ),
      ],
    },
    (wide) => {
      const c = wide / 2
      // Bay window on a dark box.
      k.box(c, 0.9, bay / 2, 2 * half + 0.12, 0.2, bay + 0.06, oak)
      for (const x of [-half + 0.05, 0, half - 0.05])
        k.box(c + x, 1.68, bay - 0.05, x ? 0.12 : 0.17, 1.4, 0.1, oak)
      k.box(c, 2.33, bay - 0.05, 2 * half, 0.1, 0.1, oak)
      for (const t of [-1, 1]) {
        sheet(
          k,
          c + t * half * 0.5 - half * 0.4,
          c + t * half * 0.5 + half * 0.4,
          1,
          2.3,
          bay - 0.07,
          'glass:#a7b5b6'
        )
        for (const e of [-1, 1])
          k.box(c + t * half * 0.5 + e * half * 0.41, 1.66, bay - 0.045, 0.05, 1.3, 0.07, oak)
        // Cheeks of the bay.
        k.at(c + t * half, 0, t > 0 ? bay : 0, (t * Math.PI) / 2, () => {
          sheet(k, 0, bay, 0.95, 2.36, 0, 'glass:#8f9da0')
          k.box(bay / 2, 1.66, 0, 0.05, 1.4, 0.03, oak)
        })
      }
      sheet(k, c - half, c + half, 0.8, 0.82, 0.01, oak)
      // Tie beam, struts, king post and the fields between them.
      const y = eaves - 0.02,
        z = 0.2,
        peak = ridge - 0.16
      sheet(k, 0.2, wide - 0.2, y, y + 0.02, z - 0.06, oak)
      const field = (points: Vec2[], tint: string) =>
        k.tri(...(points.map(([a, b]): Point => [a, b, z - 0.05]) as [Point, Point, Point]), tint)
      const knee = 0.52
      for (const t of [-1, 1]) {
        const eave: Vec2 = [c + t * (c - 0.05), y],
          foot: Vec2 = [c, y],
          top: Vec2 = [c, peak],
          joint: Vec2 = [c + t * c * (1 - knee), y + (peak - y) * knee]
        field(t > 0 ? [foot, eave, joint] : [eave, foot, joint], '#8d2028')
        field(t > 0 ? [foot, joint, top] : [joint, foot, top], 'glass:#8e9ba1')
        const beam = (p: Vec2, q: Vec2, high: number, zz: number) =>
          k.box(
            (p[0] + q[0]) / 2,
            (p[1] + q[1]) / 2,
            zz,
            Math.hypot(q[0] - p[0], q[1] - p[1]),
            high,
            0.12,
            oak,
            0,
            0,
            Math.atan2(q[1] - p[1], q[0] - p[0])
          )
        beam([c + t * 0.05, y + 0.06], joint, 0.15, z)
      }
      k.box(c, (y + peak) / 2, z + 0.01, 0.17, peak - y, 0.12, oak)
      k.box(c, y, z + 0.02, wide - 0.1, 0.19, 0.14, oak)
      sheet(k, 0, wide, eaves - 0.12, eaves, 0.002, oak)
      const line: Vec2[] = [
        [-out, eaves - rise * out],
        [c, ridge],
        [wide + out, eaves - rise * out],
      ]
      verge(k, line, 0.48, oak, 0.24, 0.06)
      // Buttressed corners under sloping tiles.
      for (const x of [0.2, wide - 0.2]) {
        const foot2 = -0.12
        for (const [a, b, Z] of [[x - 0.24, x + 0.24, 0.2]] as const) {
          panel(k, a, b, foot2, 2.1, Z, newBrick)
          for (const e of [-1, 1])
            k.at(x + e * 0.24, 0, e > 0 ? Z : 0, (e * Math.PI) / 2, () =>
              panel(k, 0, Z, foot2, 2.1, 0, shaded(newBrick, 0.88))
            )
          face(
            k,
            [
              [a - 0.02, 2.06, Z + 0.03],
              [b + 0.02, 2.06, Z + 0.03],
              [b + 0.02, 2.36, 0],
              [a - 0.02, 2.36, 0],
            ],
            red,
            [
              [a, 0],
              [b, 0],
              [b, 0.36],
              [a, 0.36],
            ]
          )
          for (const e of [-1, 1])
            k.tri([x + e * 0.24, 2.06, 0], [x + e * 0.24, 2.06, Z], [x + e * 0.24, 2.36, 0], newBrick.tint)
        }
      }
    }
  )
  // The corner beside the hall, and the side to the entrance.
  side(k, s, P([front, n[0]]), P([0, n[0]]), { tops: eaves, bands: newBands })
  side(
    k,
    s,
    P([link.u, n[1]]),
    P([front, n[1]]),
    {
      tops: eaves,
      bands: newBands,
      items: [
        {
          from: 0.5,
          to: 2.6,
          low: 0.12,
          top: 2.28,
          deep: 0.09,
          paint: (g, o) => lights(g, o, { frame: oak, parts: 3, transom: 1.95, glass: 'glass:#323a40' }),
        },
      ],
    },
    (wide) => {
      k.box(wide - 0.72, 1.68, 0.02, 0.62, 0.92, 0.03, dim(orange, 0.8))
      board(k, wide - 0.72, 1.68, 0.04, 0.6, 0.9, (c, a, b) => {
        c.fillStyle = orange
        c.fillRect(0, 0, a, b)
        mark(c, a * 0.8, b * 0.13, a * 0.22)
        lines(c, [
          ['Welcome to', a * 0.08, b * 0.32, a * 0.115, 600],
          ['Romsey Mill Centre', a * 0.08, b * 0.42, a * 0.088, 700],
        ])
      })
      k.box(wide / 2, eaves - 0.06, 0.03, wide, 0.12, 0.08, oak)
    }
  )
  const dark = '#4a3f3a',
    [lo, hi] = [n[0] - out, n[1] + out],
    low = eaves - rise * out,
    top = (u: number): Point => at([u, m], ridge)
  // The south slope passes before the hall at its foot and ends at its wall above.
  roofSide(k, s, slate, eaves, at([f, lo], low), at([-0.02, lo], low), top(-0.02), top(f), dark)
  const wallY = eaves + rise * (hall.n[1] - n[0])
  slates(
    k,
    s,
    slate,
    eaves,
    at([-0.02, hall.n[1]], wallY),
    at([link.u, hall.n[1]], wallY),
    top(link.u),
    top(-0.02)
  )
  roofSide(k, s, slate, eaves, at([f, hi], low), at([link.u, hi], low), top(link.u), top(f), dark)
  const lineOf = (a: Point, b: Point) => k.rod(a[0], a[1], a[2], b[0], b[1], b[2], 0.055, black, 6)
  lineOf(at([f, hi + 0.04], low - 0.01), at([link.u, hi + 0.04], low - 0.01))
  lineOf(at([f, lo - 0.04], low - 0.01), at([0, lo - 0.04], low - 0.01))
  k.rod(...at([-0.03, lo + 0.1], low + 0.12), ...at([-0.03, hall.n[1]], wallY + 0.05), 0.045, lead, 5)
  k.rod(
    ...at([0, hall.n[1] + 0.03], wallY + 0.04),
    ...at([link.u - 0.2, hall.n[1] + 0.03], wallY + 0.04),
    0.05,
    lead,
    5
  )
  k.rod(...at([f, m], ridge + 0.02), ...at([link.u - 0.2, m], ridge + 0.02), 0.09, clay, 6)
  skylight(k, 1.6, n[1] - 1.3, eaves + rise * 1.3, rise, 1.0, 0.8, -1)
}

/** What stands on the ground before the walls. */
function forecourt(k: Kit, s: Site) {
  // Blocks and tarmac between the walls and the pavements, just below them.
  const paving = 'asphalt:#8f8d8a',
    slabs = 'flags:#b9b2a4'
  const west = -4.9
  ground(k, -0.042, paving, [0, 0], [west, 0], [west, -chapel.n[1]], [chapel.u[0], -chapel.n[1]])
  ground(k, -0.042, paving, [0, 0], [cross.u[0], 0], [cross.u[0], 6.5], [west, 6.5], [west, 0])
  ground(
    k,
    -0.042,
    paving,
    [cross.u[0], cross.front],
    [cross.u[1], cross.front],
    [cross.u[1], 6.5],
    [cross.u[0], 6.5]
  )
  ground(k, -0.042, slabs, [cross.u[1], 0], [hall.u[1], 0], [hall.u[1], 3.4], [cross.u[1], 3.4])
  ground(
    k,
    -0.03,
    slabs,
    [fence, -lobby.n[1]],
    [fence, -chapel.n[0]],
    [link.u, -chapel.n[0]],
    [link.u, -lobby.n[1]]
  )
  const y = (u: number, n: number) => s.grade(u, -n)
  // Low walls with a red coping. Flints and burnt bricks fill the longer one.
  for (const [i, w] of lowWalls.entries()) {
    const [a, b] = w.n,
      c = mid(w.n),
      base = y(w.u, c)
    const long = b - a
    k.at(w.u, base, -c, 0, () => {
      for (const t of [0, 1, 2, 3])
        k.at(0, 0, 0, (t * Math.PI) / 2, () => {
          const [half, d] = t % 2 ? [long / 2, 0.12] : [0.12, long / 2]
          panel(k, -half, half, -0.15, w.high - 0.09, d, t % 2 ? newBrick : shaded(newBrick, 0.9))
        })
      const n = Math.round(long / 0.115)
      for (let j = 0; j < n; j++)
        k.box(
          0,
          w.high - 0.04,
          -long / 2 + (long * (j + 0.5)) / n,
          0.29,
          0.1,
          long / n - 0.012,
          ['#a94a33', '#b5553a', '#9c4530'][j % 3]
        )
      if (!i)
        for (let j = 0; j < 22; j++) {
          const z = -long / 2 + 0.25 + ((j * 0.618) % 1) * (long - 0.5),
            h = 0.12 + ((j * 0.371) % 1) * (w.high - 0.42)
          k.ball(-0.115, h, z, 0.03, 0.055, 0.085, ['#5c5d5c', '#777468', '#8f8a7b'][j % 3])
        }
    })
  }
  // Black railings, 1.2 m high.
  for (const line of rails)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      onEdge(k, P(a), P(b), (w) => {
        const base = y(...(a.map((v, j) => (v + b[j]) / 2) as Vec2))
        for (const h of [0.14, 1.12]) k.box(w / 2, base + h, 0, w, 0.045, 0.02, black)
        for (const x of [0, w]) k.box(x, base + 0.6, 0, 0.06, 1.24, 0.06, black)
        const n = Math.round(w / 0.115)
        for (let j = 1; j < n; j++) k.box((w * j) / n, base + 0.62, 0, 0.018, 1.08, 0.018, black)
      })
    }
  // Banner of the pre-school on the south part, as on the photographs of 2017, 2021 and 2025.
  k.at(fence - 0.05, y(fence, 19.9) + 0.82, -19.9, -Math.PI / 2, () =>
    board(
      k,
      0,
      0,
      0,
      0.86,
      0.58,
      (c, w, h) => {
        c.fillStyle = '#bfe0ec'
        c.fillRect(0, 0, w, h)
        c.fillStyle = '#86b9dd'
        for (const x of [0.2, 0.42, 0.64, 0.84]) c.fillRect(w * (x - 0.07), h * 0.34, w * 0.14, h * 0.3)
        c.fillStyle = '#4b4e9c'
        c.font = `600 ${h * 0.16}px "Trebuchet MS", sans-serif`
        c.fillText('Places available', w * 0.42, h * 0.16)
        c.fillStyle = '#16181c'
        c.font = `700 ${h * 0.24}px "Comic Sans MS", "Trebuchet MS", sans-serif`
        c.fillText('Pre-School', w * 0.56, h * 0.56)
      },
      { scale: 420 }
    )
  )
  // Hedge, planter and bench on the corner.
  const leaf = ['foliage:#4a6134', 'foliage:#567040', 'foliage:#40562e']
  const green = (u0: number, n0: number, u1: number, n1: number) => {
    const long = Math.hypot(u1 - u0, n1 - n0),
      n = Math.max(2, Math.round(long / 0.42))
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        [u, v] = [u0 + (u1 - u0) * t, n0 + (n1 - n0) * t]
      k.box(
        u,
        y(u, v) + hedge.high / 2 - 0.05,
        -v,
        Math.abs(u1 - u0) / n + (u1 === u0 ? hedge.wide : 0.05),
        hedge.high + (i % 3) * 0.03,
        Math.abs(n1 - n0) / n + (n1 === n0 ? hedge.wide : 0.05),
        leaf[i % 3],
        0,
        ((i * 7) % 5) * 0.03 - 0.06
      )
    }
  }
  green(-hedge.out, hedge.west[0], -hedge.out, hedge.west[1])
  green(hedge.south[0], -hedge.out, hedge.south[1], -hedge.out)
  {
    const { u, n, long, deep, high } = planter,
      base = y(u, n)
    k.at(u, base, -n, 0, () => {
      for (let i = 0; i < 4; i++)
        k.box(0, 0.12 + i * 0.16, 0, long, 0.145, deep, ['#b98d67', '#a87d5a', '#c0966f', '#b08560'][i])
      k.box(0, high - 0.02, 0, long + 0.08, 0.04, deep + 0.08, '#c39c76')
      k.box(0, high - 0.005, 0, long - 0.12, 0.03, deep - 0.12, '#3f3428')
      for (let i = 0; i < 9; i++)
        k.ball(
          -0.6 + i * 0.15,
          high + 0.08 + (i % 3) * 0.05,
          ((i % 2) - 0.5) * 0.22,
          0.13,
          0.13,
          0.13,
          ['foliage:#6b8a3a', 'foliage:#8ba04a', 'foliage:#547036'][i % 3]
        )
      for (let i = 0; i < 8; i++)
        k.box(
          -0.55 + i * 0.16,
          high + 0.2,
          0.12 - (i % 2) * 0.24,
          0.06,
          0.05,
          0.06,
          ['#b5475c', '#d9c04a', '#c7687f'][i % 3]
        )
    })
  }
  for (const b of benches) {
    const base = y(b.u, b.n)
    // It looks west over the crossing.
    k.at(b.u, base, -b.n, -Math.PI / 2, () => {
      const wood = '#8a7a66'
      for (const z of [-0.16, 0, 0.16]) k.box(0, 0.45, z + 0.04, 1.5, 0.04, 0.12, wood)
      for (const h of [0.6, 0.76]) k.box(0, h, -0.22 - (h - 0.6) * 0.2, 1.5, 0.11, 0.035, wood)
      for (const x of [-0.6, 0.6]) {
        k.box(x, 0.22, 0.17, 0.05, 0.44, 0.05, '#2b2d2f')
        k.box(x, 0.42, -0.2, 0.05, 0.84, 0.05, '#2b2d2f')
      }
    })
  }
  for (const [u, n] of hoops) {
    const base = y(u, n),
      z = -n
    for (const t of [-1, 1])
      k.rod(u + t * 0.33, base - 0.05, z, u + t * 0.33, base + 0.62, z, 0.024, '#5f6568', 6)
    for (const t of [-1, 1])
      k.rod(u + t * 0.33, base + 0.62, z, u + t * 0.2, base + 0.76, z, 0.024, '#5f6568', 6)
    k.rod(u - 0.2, base + 0.76, z, u + 0.2, base + 0.76, z, 0.024, '#5f6568', 6)
  }
  // Tube on timber posts, and the shrubs behind it.
  {
    const [a, b] = barrier,
      n = -barrierOut,
      posts = 3
    for (let i = 0; i < posts; i++) {
      const u = a + ((b - a) * i) / (posts - 1)
      k.box(u, y(u, n) + 0.25, -n, 0.11, 0.62, 0.11, '#8a7d6a')
    }
    k.rod(a, y(a, n) + 0.5, -n, b, y(b, n) + 0.5, -n, 0.035, '#a3a9ab', 7)
  }
  for (const [i, b] of shrubs.entries())
    leafyShrub(k, [b.u, y(b.u, b.n) - 0.05, -b.n], b.wide, b.high, foliage(['#4c5c2c', '#5d6a34'][i % 2]), {
      seed: i * 1.7,
    })
  for (const b of bins) {
    const base = y(binLine, b.n)
    k.at(binLine, base, -b.n, -Math.PI / 2, () => {
      k.cyl(0, 0.53, 0, 0.4, 0.33, 0.9, b.tint, 4, 0, Math.PI / 4)
      k.box(0, 1.01, 0.02, 0.58, 0.07, 0.66, dim(b.tint, 1.15))
      k.box(0, 1.0, -0.33, 0.5, 0.05, 0.06, dim(b.tint, 0.8))
      for (const x of [-0.24, 0.24]) k.cyl(x, 0.1, -0.26, 0.1, 0.1, 0.05, '#1f2123', 8, 0, 0, Math.PI / 2)
    })
  }
}

export function paintRomseyMill(k: Kit, site: Feature) {
  onLine(k, site, origin, along, (s) => {
    hallWalls(k, s)
    hallRoof(k, s)
    chapelWalls(k, s)
    chapelRoof(k, s)
    middle(k, s)
    entranceLobby(k, s)
    forecourt(k, s)
  })
}
