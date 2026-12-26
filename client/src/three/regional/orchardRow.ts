import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { orchardShop, shopSide } from './orchardShop'
import { bays, party, railed, steps, type Bay, type Side } from './orchardRowPlan'
import {
  buff,
  chalk,
  chimney,
  clean,
  front,
  gault,
  gutter,
  mixed,
  red,
  ridgeTiles,
  roof,
  smoke,
  yardWall,
  type House,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { houseSash } from './jesusLaneHouses'
import { both, brick, downpipe, flight, floor, onFront, pipe, railings, wall, type Grade } from './parkerParts'
import { wallIvy } from './wallIvy'
import { slope } from './wesleyCourt'

// 17 to 31 Orchard Street. Fifteen houses of about 1825 to 1890, no two alike. All but the
// shop are on the council's local list.
// https://www.geograph.org.uk/photo/5365188 (21 April 2017), 17 and the edge of 18
// https://www.geograph.org.uk/photo/5777146 (10 February 2018), bays of 21 and 23
// https://www.geograph.org.uk/photo/5513928 (27 August 2017), 23 to 26
// https://www.geograph.org.uk/photo/6606547 (17 September 2020), 24 to 27
// The Kite Conservation Area Appraisal (2014) gives the order, storeys, dormers, bays,
// steps and creepers. Ridges follow the 2022 height survey. No photograph shows 20 and 28
// to 31 square on, so their openings are estimates, and so is the whole yard side.
const white = '#efece3',
  cream = '#e3dccb',
  slate = 'slate:#85878c'

/** Heights of one house above the pavement before it, then what stands on its roof. */
type Own = {
  house: Omit<House, 'w'>
  look: Look
  roof: Section
  /** Roof slates or tiles where they differ. */
  dormer?: { at: number; w: number; low: number; high: number; back: number; tint: string; flat?: boolean }[]
  dentil?: string
  pots?: string[]
  stackTop?: number
  gutterAt?: number
}
const look = (
  top: number,
  upper: [number, number, number],
  lower: [number, number, number],
  more: Partial<Look> = {}
): Look => ({
  top,
  upper,
  lower,
  spring: 2.02,
  half: 0.43,
  step: 0.13,
  ...more,
})
const fan = (at: number, tint: string) => ({ at, tint, ribs: 5, impost: white, ring: white })

const list: Record<Side, Own[]> = {
  4: [
    // 18 and 19, a pair of gault brick with a mansard each and brick dentils at the eaves.
    {
      house: {
        wall: gault,
        upper: [
          { at: 1.15, cap: white },
          { at: 3.2, cap: white },
        ],
        lower: [{ at: 3.05, cap: white }],
        doors: [{ at: 1.05, tint: 'enamel:#1f2126', square: true, light: 0.3, cap: white }],
      },
      look: look(5.75, [3.45, 5.05, 0.92], [0.75, 2.4, 0.96]),
      roof: [
        [0.12, 5.72, slate],
        [1, 7.75],
        [3.55, 9.05],
        [0, 5.6],
      ],
      dormer: [{ at: 2.2, w: 1.25, low: 6.25, high: 7.6, back: 0.3, tint: white }],
      dentil: gault,
      pots: [red, red],
      stackTop: 10,
    },
    {
      house: {
        wall: gault,
        upper: [
          { at: 1.15, cap: white },
          { at: 3.2, cap: white },
        ],
        lower: [{ at: 1.25, cap: white }],
        doors: [{ at: 3.3, tint: 'enamel:#33424d', square: true, light: 0.3, cap: white }],
      },
      look: look(5.75, [3.45, 5.05, 0.92], [0.75, 2.4, 0.96]),
      roof: [
        [0.12, 5.72, slate],
        [1.05, 8.3],
        [3.5, 9.45],
        [0, 5.6],
      ],
      dormer: [{ at: 2.2, w: 2.3, low: 6.3, high: 8, back: 0.32, tint: '#8e9496', flat: true }],
      dentil: gault,
      pots: [red, buff, red],
      stackTop: 10.5,
    },
    // 20, low and painted, with shutters and a string course.
    {
      house: {
        wall: 'paintedStock:#e8e6dd',
        arch: 'none',
        upper: [
          { at: 1.1, w: 0.85 },
          { at: 3.1, w: 0.85 },
        ],
        lower: [{ at: 1.25, shut: 'enamel:#66786f' }],
        doors: [{ at: 3.25, tint: 'enamel:#4d6158', square: true, light: 0.02 }],
        scraper: false,
      },
      look: look(4.55, [2.92, 4.2, 0.85], [0.75, 2.2, 0.95]),
      roof: [
        [0, 4.55],
        [3.5, 6.3],
        [0, 4.4],
      ],
      pots: [red],
      stackTop: 7.5,
    },
    // 21: two arched doors, one with a coloured fan, beside a bay with a parapet.
    {
      house: {
        wall: gault,
        upper: [
          { at: 1, cap: white },
          { at: 2.85, cap: white },
        ],
        lower: [],
        doors: [
          { ...fan(0.6, 'enamel:#2c4a63'), w: 0.8 },
          { ...fan(1.62, 'enamel:#4a2f33'), w: 0.8 },
        ],
        scraper: false,
      },
      look: look(5.75, [3.6, 5.2, 0.95], [0.75, 2.3, 0.95], { spring: 1.96 }),
      roof: [
        [0, 5.75],
        [3.6, 8.05],
        [0, 5.6],
      ],
      pots: [red, red, red],
      stackTop: 9.4,
    },
    {
      house: {
        wall: gault,
        upper: [
          { at: 1.05, cap: white },
          { at: 2.95, cap: white },
        ],
        lower: [{ at: 1.15, cap: white }],
        doors: [fan(3.1, 'enamel:#dcdad1')],
      },
      look: look(5.95, [3.7, 5.35, 0.95], [0.75, 2.4, 0.98]),
      roof: [
        [0, 5.95],
        [3.5, 8.4],
        [0, 5.7],
      ],
      pots: [red, buff],
      stackTop: 9.7,
    },
    // 23, red brick of the later nineteenth century on a basement, with a tall white bay.
    {
      house: {
        wall: 'brick:#b06a50',
        arch: white,
        upper: [{ at: 0.95, w: 0.9 }],
        lower: [],
        doors: [{ at: 0.95, tint: 'enamel:#23303a', square: true, light: 0.42, cap: white }],
        scraper: false,
      },
      look: look(6.2, [4.15, 5.75, 0.95], [1.2, 2.8, 0.95], { spring: 2.45, step: 0.52 }),
      roof: [
        [0, 6.2],
        [3.4, 7.3],
        [0, 5.9],
      ],
      pots: [red, red],
      stackTop: 8.7,
    },
    // 24, dark window surrounds over a cream bay with dentils.
    {
      house: {
        wall: gault,
        arch: 'none',
        upper: [{ at: 1.2 }, { at: 3.35 }],
        lower: [],
        doors: [{ at: 1.05, tint: 'enamel:#2f3d46', square: true, light: 0.36 }],
        scraper: false,
      },
      look: look(5.95, [3.75, 5.4, 0.95], [0.9, 2.4, 0.95], { sill: '#5f7f97', step: 0.2 }),
      roof: [
        [0, 5.95],
        [3.5, 7.75],
        [0, 5.7],
      ],
      pots: [red, red],
      stackTop: 9.05,
    },
    // 25, painted purple.
    {
      house: {
        wall: 'paintedStock:#675a72',
        arch: 'none',
        upper: [{ at: 1.15 }, { at: 3.1 }],
        lower: [{ at: 1.3 }],
        doors: [{ at: 3.35, tint: 'enamel:#e4e1d6', square: true, light: 0.34 }],
        scraper: false,
      },
      look: look(5.9, [3.7, 5.35, 0.95], [0.8, 2.45, 1]),
      roof: [
        [0, 5.9],
        [3.5, 7.95],
        [0, 5.7],
      ],
      pots: [red, red, buff],
      stackTop: 9.2,
    },
  ],
  5: [
    // 26, cream, with a dormer and a timber hood.
    {
      house: {
        wall: 'paintedStock:#e4dcbb',
        arch: 'none',
        upper: [{ at: 1.25 }, { at: 3.35 }],
        lower: [{ at: 1.5 }],
        doors: [{ at: 3.4, tint: 'enamel:#54402f', square: true, light: 0.02 }],
        scraper: false,
      },
      look: look(5.6, [3.5, 5.05, 0.92], [0.8, 2.35, 0.98]),
      roof: [
        [0, 5.6],
        [3.6, 8.05],
        [0, 5.5],
      ],
      dormer: [{ at: 2.3, w: 1.3, low: 6.15, high: 7.35, back: 0.85, tint: white }],
      pots: [red, buff],
      stackTop: 9.1,
    },
    // 27, one bow window above another behind wrought railings.
    {
      house: {
        wall: 'paintedStock:#e9e7df',
        arch: 'none',
        upper: [{ at: 0.9, w: 0.85 }],
        lower: [],
        doors: [{ at: 0.9, tint: 'enamel:#2d3b34', square: true, light: 0.3 }],
        scraper: false,
      },
      look: look(5.1, [3.35, 4.75, 0.9], [0.8, 2.3, 0.95]),
      roof: [
        [0, 5.1],
        [3.5, 6.85],
        [0, 5],
      ],
      pots: [red, red],
      stackTop: 8.1,
    },
    // 28 and 29, creeper on the brickwork and shutters below.
    {
      house: {
        wall: gault,
        upper: [{ at: 1.05 }, { at: 3.05 }],
        lower: [{ at: 2.75, shut: 'enamel:#e6e3d9' }],
        doors: [fan(0.85, 'enamel:#35503f')],
      },
      look: look(5.2, [3.3, 4.8, 0.9], [0.75, 2.25, 0.95]),
      roof: [
        [0, 5.2],
        [3.4, 7.1],
        [0, 5],
      ],
      pots: [red, red],
      stackTop: 8.3,
    },
    {
      house: {
        wall: gault,
        upper: [{ at: 0.95 }, { at: 2.65 }],
        lower: [{ at: 2.6, w: 0.85, shut: 'enamel:#5b6f7c' }],
        doors: [fan(0.8, 'enamel:#7a3032')],
      },
      look: look(5.35, [3.4, 4.95, 0.88], [0.75, 2.25, 0.92]),
      roof: [
        [0, 5.35],
        [3.3, 7.75],
        [0, 5.1],
      ],
      pots: [red, buff],
      stackTop: 8.9,
    },
    // 30 and 31, taller, with a raised ground floor, four steps and pilasters at the doors.
    ...[0, 1].map(
      (i): Own => ({
        house: {
          wall: i ? clean : gault,
          upper: [{ at: 1.15 }, { at: 3.1 }, ...(i ? [] : [])],
          lower: [{ at: 1.55, w: 1.05 }],
          doors: [{ at: 4, tint: i ? 'enamel:#efeee8' : 'enamel:#26313c', square: true, light: 0.4 }],
          scraper: false,
        },
        look: look(6.75, [4.45, 6.2, 0.98], [1.35, 3.15, 1.05], { spring: 2.72, step: 0.64 }),
        roof: [
          [0, 6.75],
          [3.1, 9.3 - i * 0.05],
          [0, 6.5],
        ],
        pots: i ? [red, red, red, red] : [red, red, red],
        stackTop: 10.7,
      })
    ),
  ],
}

/** Canted bay of one or two storeys: glazed fronts, an apron between and a parapet. */
function canted(
  k: Kit,
  { at, half, out, cut }: Bay,
  base: number,
  foot: number,
  floors: [sill: number, head: number][],
  {
    top,
    coat = white,
    apron = coat,
    plinth = apron,
    columns = 1,
    rows = 1,
    frieze = false,
    dentils = false,
  }: {
    top: number
    coat?: string
    apron?: string
    plinth?: string
    columns?: number
    rows?: number
    frieze?: boolean
    dentils?: boolean
  }
) {
  const line: Vec2[] = [
    [at - half, 0],
    [at - half + cut, out],
    [at + half - cut, out],
    [at + half, 0],
  ]
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      middle = i === 1
    let low = base
    floors.forEach(([sill, head], j) => {
      const next = floors[j + 1]?.[0],
        high = next === undefined ? foot + top : foot + next - 0.75,
        inset = middle ? 0.3 : 0.22
      // Brick or paint below the sill, then the painted window stage.
      brick(k, a, b, low, foot + sill - 0.1, j ? apron : plinth)
      brick(
        k,
        a,
        b,
        foot + sill - 0.1,
        high,
        coat,
        [opening(w / 2, w - inset, foot + sill, foot + head, 0.1)],
        (o) => houseSash(k, o, { columns: middle ? Math.max(columns, 1) : 1, rows, trim: white, sill: white }),
        coat
      )
      wall(k, a, b, () => {
        k.box(0, foot + head + 0.2, 0.03, w + 0.05, 0.08, 0.12, coat)
        k.box(0, high - 0.05, 0.05, w + 0.1, 0.1, 0.17, coat)
      })
      low = high
    })
    wall(k, a, b, () => {
      const y = foot + top
      if (dentils) {
        const n = Math.round(w / 0.11)
        for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, y - 0.16, 0.05, 0.055, 0.08, 0.07, coat)
      }
      if (frieze) {
        // Pierced parapet of rings, as over the bay of No. 23.
        k.box(0, y + 0.2, 0, w, 0.4, 0.09, coat)
        k.box(0, y + 0.43, 0.01, w + 0.06, 0.08, 0.17, coat)
        const n = Math.max(1, Math.round(w / 0.3))
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) / n - 0.5) * w
          for (let j = 0; j < 10; j++) {
            const [t, u] = [j, j + 1].map((v) => (v * Math.PI) / 5)
            const p = (a: number, r: number): Point => [x + r * Math.cos(a), y + 0.2 + r * Math.sin(a), 0.052]
            k.tri(p(t, 0.075), p(t, 0.115), p(u, 0.115), '#aaa69b')
            k.tri(p(t, 0.075), p(u, 0.115), p(u, 0.075), '#aaa69b')
          }
        }
      }
    })
  })
  const y = foot + top + 0.02,
    [p, q, s, t] = line.map(([x, z]): Point => [x, y, z])
  k.tri(p, q, s, 'matte:#77756f')
  k.tri(p, s, t, 'matte:#77756f')
}

/** Dark band painted round a window of No. 24. */
function surround(k: Kit, x: number, sill: number, head: number, w: number, tint: string) {
  for (const s of both)
    k.box(x + s * (w / 2 + 0.09), (sill + head) / 2 + 0.06, 0.008, 0.17, head - sill + 0.12, 0.022, tint)
  k.box(x, head + 0.11, 0.008, w + 0.35, 0.2, 0.026, tint)
}

/** Pitched hood on timber brackets over the door of No. 26. */
function hood(k: Kit, x: number, y: number) {
  const a = 0.72,
    out = 0.78,
    rise = 0.34,
    wood = 'matte:#4a3c31'
  for (const s of both) {
    slope(
      k,
      'slate:#6f6660',
      [x + s * (a + 0.06), y - 0.03, out],
      [x + s * (a + 0.06), y - 0.03, 0],
      [x, y + rise, 0],
      [x, y + rise, out]
    )
    k.box(x + s * a, y - 0.05, out / 2, 0.07, 0.08, out, wood)
    k.rod(x + s * a, y - 0.62, 0.03, x + s * a, y - 0.08, out - 0.12, 0.034, wood, 5)
    k.box(x + s * a, y - 0.36, 0.03, 0.07, 0.66, 0.06, wood)
    k.box(
      x + (s * a) / 2,
      y + rise / 2 - 0.02,
      out,
      Math.hypot(a, rise) + 0.1,
      0.09,
      0.04,
      wood,
      0,
      0,
      -s * Math.atan2(rise, a)
    )
  }
  k.box(x, y - 0.03, out - 0.02, 2 * a, 0.07, 0.06, wood)
  // The underside, seen from the pavement.
  for (const s of both) {
    const p: Point[] = [
      [x + s * a, y - 0.045, 0],
      [x + s * a, y - 0.045, out],
      [x, y + rise - 0.03, out],
      [x, y + rise - 0.03, 0],
    ]
    if (s > 0) p.reverse()
    k.tri(p[0], p[1], p[2], '#6a5848')
    k.tri(p[0], p[2], p[3], '#6a5848')
  }
}

/** Box dormer that stands in the slope: painted casements, slated or lead cheeks. */
function dormer(
  k: Kit,
  l: number,
  y: number,
  { at, w, low, high, back, tint, flat }: NonNullable<Own['dormer']>[number]
) {
  const x = l + at,
    deep = 1.9,
    z = -back,
    n = flat ? 3 : 2
  k.box(x, y + (low + high) / 2, z - deep / 2, w, high - low, deep, flat ? 'matte:#5f6264' : 'matte:#8b8b87')
  k.box(x, y + high + 0.05, z - deep / 2 + 0.08, w + 0.24, 0.1, deep + 0.22, 'matte:#6f7072')
  k.box(x, y + (low + high) / 2, z + 0.02, w, high - low, 0.06, tint)
  const step = (w - 0.16) / n
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5 - n / 2) * step
    panel(k, u, y + (low + high) / 2 - 0.02, z + 0.055, step - 0.12, high - low - 0.28, 'glass:#4d5a63', 1, 0.8)
    if (!flat) panel(k, u, y + (low + high) / 2 + 0.12, z + 0.062, step - 0.12, 0.03, tint)
  }
}

/** Rows of bricks set corner-wise under the eaves. */
function dentilRow(k: Kit, l: number, r: number, y: number, tint: string) {
  const n = Math.round((r - l) / 0.22)
  k.box((l + r) / 2, y - 0.12, 0.03, r - l, 0.09, 0.1, tint)
  for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * (r - l)) / n, y - 0.215, 0.03, 0.105, 0.09, 0.09, tint)
}

function forecourts(k: Kit, side: Side, grade: Grade) {
  for (const { side: own, l, r, out, high, kind } of railed) {
    if (own !== side) continue
    const y = grade((l + r) / 2, out)
    if (kind === 'wall') {
      const brickwork = 'stock:#b9ad98'
      k.box((l + r) / 2, y + high / 2 - 0.1, out - 0.11, r - l, high + 0.2, 0.22, brickwork)
      k.box((l + r) / 2, y + high + 0.02, out - 0.11, r - l + 0.04, 0.06, 0.27, 'stone:#aaa18f')
      for (const x of [l + 0.11, r - 0.11])
        k.box(x, y + high / 2 - 0.1, out / 2 - 0.1, 0.22, high + 0.2, out - 0.2, brickwork)
      floor(k, [l + 0.2, r - 0.2, 0.01, out - 0.2], y + high - 0.12, 'grass:#6b5b48')
      const n = Math.round((r - l) / 0.42)
      for (let i = 0; i < n; i++) {
        const x = l + 0.35 + ((i + 0.5) * (r - l - 0.7)) / n,
          h = 0.24 + 0.09 * (i % 3)
        k.ball(
          x,
          y + high + h * 0.35,
          out * 0.45,
          0.24,
          h,
          0.26,
          ['foliage:#64823f', 'foliage:#7e955a', 'foliage:#4f6d38'][i % 3]
        )
      }
      continue
    }
    const iron = kind === 'green' ? 'metal:#2f5a52' : 'metal:#272722'
    k.box((l + r) / 2, y + 0.04, out - 0.08, r - l, 0.2, 0.16, 'stone:#a9a190')
    floor(k, [l, r, 0.01, out - 0.1], y + 0.02, 'pavement:#a39c8f')
    if (kind === 'green') {
      // Teal railings with pointed heads, as in the photograph of 2020.
      const n = Math.round((r - l) / 0.14)
      for (let i = 0; i <= n; i++) {
        const x = l + (i * (r - l)) / n
        k.box(x, y + 0.14 + high / 2, out - 0.08, 0.022, high, 0.022, iron)
        k.cyl(x, y + 0.19 + high, out - 0.08, 0.004, 0.03, 0.1, iron, 4)
      }
      for (const v of [0.24, high]) k.box((l + r) / 2, y + v, out - 0.08, r - l, 0.035, 0.04, iron)
    } else railings(k, [l, out - 0.08], [r, out - 0.08], y + 0.12, high - 0.1)
    for (const x of [l, r]) railings(k, [x, 0.05], [x, out - 0.1], y + 0.08, high - 0.06)
    for (const x of [l + 0.4, r - 0.4]) {
      k.box(x, y + 0.2, out - 0.4, 0.34, 0.34, 0.3, 'matte:#a5654a')
      k.ball(x, y + 0.55, out - 0.4, 0.24, 0.3, 0.22, 'foliage:#55753b')
    }
  }
  for (const { side: own, at, half, top, out } of steps) {
    if (own !== side) continue
    const y = grade(at, out + 0.2)
    flight(k, at, 2 * half, 0.12, y + top, y, (out - 0.35) / 3, 'stone:#bdb5a5')
    for (const s of both) {
      const u = at + s * (half - 0.04)
      k.box(u, y + 0.52, out - 0.08, 0.034, 1.04, 0.034, 'metal:#272722')
      k.box(u, y + top + 0.45, 0.1, 0.034, 0.9, 0.034, 'metal:#272722')
      k.rod(u, y + 1.04, out - 0.08, u, y + top + 0.9, 0.1, 0.018, 'metal:#272722', 5)
      for (const t of [0.33, 0.66])
        k.box(u, y + (1 - t) * top + 0.55, 0.1 + t * (out - 0.18), 0.018, 0.85, 0.018, 'metal:#272722')
    }
  }
}

export function orchardRow(k: Kit, site: Feature) {
  for (const side of [4, 5] as const)
    onFront(k, site, side, (w, base, grade) => {
      const lines = party[side],
        far = side === 4
      // The rear wall in this frame. It steps a little at the bend.
      const depth = (u: number) =>
        far ? (u < 36 ? 7.43 - 0.0168 * (u - 6.9) : 6.94 + 0.069 * (u - 36)) : 7.46 - 0.041 * u
      const own = list[side]
      own.forEach((o, i) => {
        const j = far ? i + 1 : i,
          l = lines[j],
          r = Math.min(w, lines[j + 1]),
          lift = grade((l + r) / 2, 0.5),
          raised: Look = {
            ...o.look,
            top: o.look.top + lift,
            upper: [o.look.upper[0] + lift, o.look.upper[1] + lift, o.look.upper[2]],
            lower: [o.look.lower[0] + lift, o.look.lower[1] + lift, o.look.lower[2]],
            spring: o.look.spring + lift,
          }
        const bend = far && r > w - 0.1,
          start = !far && !i
        const plan: Plan = {
          l,
          r,
          L: start ? -0.86 : l,
          R: bend ? 40.8 : !far && r > 27.4 ? 26.97 : r,
          dl: depth(start ? 0 : l),
          dr: bend ? 7.27 : depth(r),
        }
        front(k, l, 0, { ...o.house, w: r - l }, raised, base, () => lift + raised.step)
        const section = o.roof.map(([d, y, finish], n): [number, number, string?] => [
          n === o.roof.length - 1 ? plan.dr : d,
          y + lift,
          finish ?? slate,
        ])
        roof(
          k,
          plan,
          section,
          o.house.wall.startsWith('painted') ? [gault, gault] : far && i < 2 ? [mixed, mixed] : o.house.wall,
          {
            from: base,
          }
        )
        const peak = section[section.length - 2]
        ridgeTiles(k, l, r, peak[0], peak[1])
        gutter(k, l, r, 0, raised.top)
        if (o.dentil) dentilRow(k, l, r, raised.top - 0.02, o.dentil)
        for (const d of o.dormer ?? []) dormer(k, l, lift, d)
        yardWall(
          k,
          plan,
          base,
          section[section.length - 1][1],
          grade(l + 1, -plan.dl - 0.4) + 0.05,
          i % 3 === 1 ? clean : gault,
          [
            [lift + 3.3, lift + 4.7],
            [lift + 0.9, lift + 2.3],
          ]
        )
        // One stack on each party wall, at the far end of the house from the street's start.
        if (o.pots)
          chimney(
            k,
            r - 0.02 - (r > w - 0.1 && !far ? 0.3 : 0),
            peak[0] + 0.25,
            [0.58, 0.55 + 0.3 * o.pots.length],
            lift + Math.min(o.look.top, 5.2),
            lift + o.stackTop!,
            o.pots,
            i % 4 === 1 ? mixed : gault
          )
        if (i % 2 === 0)
          downpipe(k, r - 0.1, 0, lift + 0.03, raised.top - 0.1, far && i === 4 ? 'metal:#2d3a52' : pipe)
      })
      const near = (u: number) => grade(u, 0.6)
      if (far) {
        const shop = near(3.5)
        orchardShop(k, base, shop)
        canted(k, bays.n21, base, near(23.1), [[0.75, 2.35]], { top: 2.95, frieze: true })
        canted(
          k,
          bays.n23,
          base,
          near(31.7),
          [
            [1.2, 2.95],
            [4.15, 5.75],
          ],
          { top: 6.35, apron: 'stock:#d9ccab', plinth: 'paintedStock:#e6e3da', frieze: true }
        )
        const y = near(36.4)
        canted(k, bays.n24, base, y, [[0.88, 2.55]], {
          top: 3.12,
          coat: cream,
          plinth: 'stock:#c3b99a',
          dentils: true,
        })
        for (const x of [1.2, 3.35]) surround(k, 33.2 + x, y + 3.75, y + 5.4, 0.95, 'enamel:#26313c')
        // Teal hood over the door of 24.
        k.box(34.25, y + 2.72, 0.2, 1.3, 0.1, 0.42, 'enamel:#33525a')
        for (const s of both) k.box(34.25 + s * 0.56, y + 2.56, 0.14, 0.09, 0.26, 0.28, 'enamel:#33525a')
        // String course of No. 20.
        k.box(18.2, near(18) + 2.6, 0.02, 4.16, 0.13, 0.07, 'paintedStock:#dedbd1')
      } else {
        hood(k, 3.4, near(3.4) + 2.38)
        const y = near(6.8)
        const panes = { top: 4.98, columns: 4, rows: 3 }
        canted(
          k,
          bays.n27,
          base,
          y,
          [
            [0.75, 2.3],
            [3.3, 4.7],
          ],
          panes
        )
        // Creeper between the windows of 28 and 29.
        const c = near(12)
        const grown = (seed: number, line: Vec2[]) =>
          wallIvy(
            k,
            seed,
            line.map(([x, y]): Vec2 => [x, c + y]),
            '#5f8443',
            { each: 3, size: 0.36 }
          )
        grown(3, [
          [9.05, 2.75],
          [11.4, 2.55],
          [11.5, 5.1],
          [10.55, 5.1],
          [10.5, 3.2],
          [9.1, 3.15],
        ])
        grown(4, [
          [12.55, 0.4],
          [13.25, 0.4],
          [13.45, 2.75],
          [13.4, 5.15],
          [12.5, 5.05],
          [12.6, 2.6],
        ])
        for (const x of [20.6, 26.1])
          for (const s of both) {
            const v = near(x)
            k.box(x + s * 0.6, v + 2, 0.03, 0.17, 2.72, 0.11, white)
            k.box(x + s * 0.6, v + 3.4, 0.05, 0.24, 0.12, 0.17, white)
          }
        for (const x of [20.6, 26.1]) k.box(x, near(x) + 3.52, 0.07, 1.55, 0.13, 0.24, white)
      }
      forecourts(k, side, grade)
    })
  let shop = 0
  onFront(k, site, 4, (_, __, grade) => {
    shop = grade(3.5, 0.6)
  })
  shopSide(k, site, shop)
  onFront(k, site, 6, (w, base) => {
    // The end wall next to 32 and the rest of the west gable stand in the roof above.
    k.box(w / 2, base + 0.05, 0.01, w, 0.1, 0.02, gault)
  })
  return true
}
export { chalk, smoke, type Opening }
