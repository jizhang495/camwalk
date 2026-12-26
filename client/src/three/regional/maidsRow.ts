import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import type { Section } from './earlStreetParts'
import { fronts, stoops } from './maidsRowPlan'
import { buff, casedDoor, flatDormer, gabledDormer, house, outshot, red, shed, type Floor, type Home } from './maidsRowParts'
import { downpipe, onFront } from './parkerParts'

// 32 to 50 Maids' Causeway, ten houses of about 1825, listed Grade II.
// https://britishlistedbuildings.co.uk/101101771-32-50-maids-causeway-cambridge-market-ward
// Seven photographs there, about autumn 2022, show from the west: Nos 32, 34 and 36 of two
// storeys under slate mansards, No 38 low and painted white with a dark teal doorcase,
// No 40 with a parapet and two dormers clad in lead, No 42 painted cream, Nos 44 to 48 of
// three storeys in dark brick, and No 50 of two storeys with two late Victorian dormers.
// Numbers are on the doors of 32, 36, 44 and 48. The list text agrees, except that it gives
// No 36 two windows where the photograph has three.
// Party walls, ridges and eaves follow the 2022 height survey. The mansard of No 40 is newer
// than the survey, so its height is an estimate. Estimates too: the backs, the rooms in
// the yards, the door colours of Nos 34 and 42, and all inner sizes of the windows.
const sooty = 'stock:#bcbeb0',
  grey = 'stock:#d6d8c8',
  pale = 'stock:#eff2e2',
  cream = 'paintedStock:#f3ecd4',
  lime = 'paintedStock:#f3f2ec',
  ochre = 'plaster:#c9ab72',
  teal = '#4c6360'

/** Two storeys over a half basement, behind a parapet. */
const G2: Omit<Floor, 'xs'> = { sill: 1.72, head: 3.5, w: 1.04 },
  F2: Omit<Floor, 'xs'> = { sill: 4.6, head: 6.42, w: 1.04 }
/** Three storeys. */
const G3: Omit<Floor, 'xs'> = { sill: 1.82, head: 3.78, w: 1.06 },
  F3: Omit<Floor, 'xs'> = { sill: 4.78, head: 6.74, w: 1.04 },
  S3: Omit<Floor, 'xs'> = { sill: 7.72, head: 9.34, w: 1 }
const mansard = (rear: number, ridge = 11, turn = 10.05): Section => [
  [0.32, 7.6],
  [1.3, turn],
  [4.3, ridge],
  [rear, 8.85],
]
const twoBack: Vec2[] = [
  [4.7, 6.3],
  [1.7, 3.3],
]
const threeBack: Vec2[] = [
  [7.6, 9.1],
  [4.8, 6.5],
  [1.8, 3.6],
]
const two = (l: number, w: number, tone: string, rest: Partial<Home>): Home => ({
  l,
  w,
  tone,
  floors: [],
  top: 8.05,
  parapet: true,
  section: mansard(9.6),
  deep: 9.6,
  ends: [6.6, 6.6],
  rear: { floors: twoBack },
  ...rest,
})
const three = (l: number, w: number, tone: string, ridge: number, rest: Partial<Home>): Home => ({
  l,
  w,
  tone,
  floors: [],
  top: 10.5,
  section: [
    [0, 10.5],
    [4.1, ridge],
    [9, 10.05],
  ],
  deep: 9,
  ends: [9.2, 9.2],
  rear: { floors: threeBack },
  ...rest,
})

const west: Home[] = [
  two(0, 6.7, grey, {
    floors: [
      { ...G2, xs: [1.35, 3.35] },
      { ...F2, xs: [1.35, 3.35, 5.55] },
    ],
    cellar: { xs: [1.35, 3.35] },
    stoop: stoops.no36,
    entry: { tint: '#5b8286', ribs: 3, jambs: true },
    stack: { back: 4.4, plan: [0.72, 1.7], top: 12.35, pots: [red, buff, red, '#4a423c', buff, '#4a423c'] },
    pipes: [6.6],
  }),
  two(6.7, 6.5, grey, {
    floors: [
      { ...G2, xs: [1.95] },
      { ...F2, xs: [1.95, 4.9] },
    ],
    cellar: { xs: [1.95] },
    stoop: stoops.no34,
    entry: { tint: '#23272b', ribs: 0 },
    steps: { tint: 'metal:#e6e4dc' },
    stack: { back: 4.4, plan: [0.72, 1.6], top: 12.3, pots: ['#4a423c', '#4a423c', red, red] },
    pipes: [10.2],
  }),
  two(13.2, 6.45, grey, {
    floors: [
      { ...G2, xs: [1.95] },
      { ...F2, xs: [1.95], guard: 'slim' },
      { ...F2, xs: [5.1], guard: 'loops' },
    ],
    cellar: { xs: [1.95] },
    stoop: stoops.no32,
    entry: { tint: '#191c22', ribs: 0 },
    // No 30 does not cover the whole of this side.
    ends: [6.6, -1],
    stack: { back: 4.2, plan: [0.72, 1.7], top: 13.1, pots: [red, red, '#7a4a3b', red, red] },
    pipes: [19.5],
  }),
]
const east: Home[] = [
  // No 50
  two(0, 5.3, sooty, {
    floors: [
      { ...G3, xs: [1.85] },
      { ...F3, xs: [1.85, 4.4] },
    ],
    cellar: { xs: [1.85], bars: 4, w: 1.15, high: 0.72 },
    top: 8.55,
    section: [
      [0.32, 8.15],
      [4.1, 11.2],
      [9, 8.5],
    ],
    deep: 9,
    ends: [-1, 7],
    stoop: { ...stoops.no50, wide: 1.36 },
    entry: { tint: '#1c1f22', jambs: true, lamp: -1 },
    rear: { floors: [[4.8, 6.6], [1.8, 3.5]] },
  }),
  three(5.3, 6.2, sooty, 13.05, {
    floors: [
      { ...G3, xs: [4.15] },
      { ...F3, xs: [0.85, 4.15], guard: 'loops' },
      { ...S3, xs: [0.85, 4.15], guard: 'slim' },
    ],
    cellar: { xs: [2.7], w: 0.8 },
    ends: [6.8, 9.2],
    stoop: stoops.no48,
    entry: { tint: '#17191b', lamp: -1 },
    stack: { back: 3.6, plan: [0.66, 1.5], top: 13.95, pots: [red, buff, red, buff] },
    pipes: [11.4],
  }),
  three(11.5, 6.2, sooty, 12.1, {
    floors: [
      { ...G3, xs: [2.05] },
      { ...F3, xs: [2.05, 4.55], guard: 'slim' },
      { ...S3, xs: [2.05, 4.55], guard: 'slim' },
    ],
    cellar: { xs: [2.05] },
    stoop: stoops.no46,
    entry: { tint: '#6f9fbe' },
    stack: { back: 3.9, plan: [0.7, 1.6], top: 14.1, pots: [buff, red, buff, red, buff] },
    pipes: [17.62, 17.84],
  }),
  three(17.7, 6.1, sooty, 12.85, {
    floors: [
      { ...G3, xs: [1.7] },
      { ...F3, xs: [1.7, 4.5], guard: 'box' },
      { ...S3, xs: [1.7, 4.5], guard: 'box' },
    ],
    cellar: { xs: [1.7] },
    stoop: stoops.no44,
    entry: { tint: '#24211f' },
    pipes: [23.7],
  }),
  three(23.8, 6.3, cream, 11.9, {
    floors: [
      { ...G3, xs: [1.9], bare: true },
      { ...F3, xs: [1.9, 4.45], guard: 'box', bare: true },
      { ...S3, xs: [1.9, 4.45], guard: 'box', bare: true },
    ],
    cellar: { xs: [1.9] },
    ends: [9.2, 6.2],
    flank: [cream, ochre],
    stoop: stoops.no42,
    entry: { tint: '#1f2224', ring: '#d5d8d6', ribs: 4, lamp: -1 },
  }),
  // No 40. The survey still shows its old low roof.
  two(30.1, 5.7, pale, {
    floors: [
      { ...G2, xs: [1.65] },
      { ...F2, xs: [1.65, 4.35] },
    ],
    cellar: { xs: [1.65] },
    top: 7.95,
    section: [
      [0.32, 7.5],
      [1.35, 9.9],
      [4.3, 10.7],
      [9, 8.3],
    ],
    deep: 9,
    ends: [6.6, 6.2],
    flank: [pale, 'stock:#f0dab0'],
    stoop: stoops.no40,
    entry: { tint: '#91b1b8', ribs: 0 },
    stack: { back: 4.3, plan: [0.72, 1.7], top: 12.1, pots: [buff, buff, buff, buff] },
    pipes: [32.95],
  }),
  two(35.8, 6.92, lime, {
    floors: [{ sill: 4.55, head: 6.12, w: 0.98, xs: [1.8, 5], bare: true }],
    top: 7.3,
    parapet: false,
    section: [
      [0, 7.3],
      [4.4, 10.3],
      [9, 8.1],
    ],
    deep: 9,
    // The two halves of the terrace meet here at an angle of three degrees.
    lean: 0.5,
    ends: [6.2, 6.4],
    stoop: stoops.no38,
    stack: { back: 4.5, plan: [0.72, 1.8], top: 12.1, pots: [buff, '#4a423c', red, '#4a423c'] },
    pipes: [39.25],
    rear: { floors: twoBack },
  }),
]

/** The door of the white house in its dark reeded case. */
function whiteDoor(k: Kit, floor: number) {
  return {
    hole: opening(stoops.no38.x, 0.98, floor, floor + 2.5, 0.16),
    draw: (o: Opening) => {
      casedDoor(k, o, teal, { frame: 'enamel:#475d5a', reeds: 4, blocks: true, light: 0.46 })
      // Leaded diamonds in the light over the door.
      const y = o.head - 0.23
      for (const s of [-1, 1])
        for (const t of [-1, 1]) k.box(o.x + s * 0.21, y + t * 0.1, 0.045 - o.depth, 0.45, 0.022, 0.014, '#dfe3df', 0, 0, s * t * -0.47)
    },
  }
}

export function maidsRow(k: Kit, site: Feature) {
  onFront(k, site, fronts.west.edge, (_, base, grade) => {
    for (const h of west) {
      const g = house(k, h, base, grade)
      for (const x of h.l === 0 ? [1.9, 4.75] : [1.75, 4.6])
        flatDormer(k, h.l + x, -0.5, g + 7.95, { w: 0.92, h: 1.12, deep: 1.7, cheek: 'matte:#5d6266', lights: 2 })
    }
  })
  onFront(k, site, fronts.east.edge, (_, base, grade) => {
    for (const h of east) {
      if (h.tone !== lime) {
        const g = house(k, h, base, grade)
        // Late Victorian dormers of No 50, and the two in lead over No 40.
        if (h.l === 0)
          for (const x of [1.45, 3.85])
            gabledDormer(k, x, -0.75, g + 8.35, (y) => -0.32 - ((y - g - 8.15) / 3.05) * 3.78 - 0.1, 'stock:#b8b3a5')
        // The parapet of No 40 is darker than the wall below.
        if (h.tone === pale) k.box(h.l + h.w / 2, g + 7.44, 0.005, h.w - 0.02, 0.92, 0.022, 'stock:#a3a498')
        if (h.tone === pale)
          for (const x of [1.55, 4.15])
            flatDormer(k, h.l + x, -0.5, g + 7.85, { w: 1.02, h: 1.5, deep: 1.9, cheek: 'metal:#8c8f90', lights: 1, tall: true })
        continue
      }
      const door = (g: number) => whiteDoor(k, g + stoops.no38.high)
      const lights: Home = {
        ...h,
        floors: [...h.floors, { sill: 1.62, head: 3.24, w: 0.96, xs: [2.05, 4.45], bare: true }],
        cellar: { xs: [2.6], w: 1.9, bars: 6, low: 0.08, high: 0.68 },
      }
      const g = house(k, lights, base, grade, door)
      // Slate-grey reveals, and low brick arches over the ground-floor windows.
      for (const x of [2.05, 4.45]) {
        const u = h.l + x
        for (const s of [-1, 1]) panel(k, u + s * 0.505, g + 2.43, 0.006, 0.05, 1.62, 'enamel:#59696a')
        k.box(u, g + 3.27, 0.002, 1.06, 0.06, 0.03, 'enamel:#59696a')
      }
    }
    // Rooms towards the yards, inside the mapped outline.
    const line = (x: number) => -(x < 5.97 ? 9.14 + ((x + 0.59) / 6.56) * 0.7 : 10.05 + ((x - 5.97) / 20.47) * 1.01)
    const rooms: [number, number, number, number][] = [
      [0.02, 5.28, 3.6, 2.7],
      [5.98, 11.45, 4.6, 4.1],
      [11.5, 17.65, 3.3, 2.7],
      [17.7, 23.75, 3.2, 2.7],
      [23.8, 26.4, 3.3, 2.8],
    ]
    for (const [l, r, high, low] of rooms) {
      // The outline turns away at the back of No 50.
      const far = l < 1 ? -9.3 : line((l + r) / 2),
        g = grade((l + r) / 2, far - 0.6)
      outshot(k, [l, r], [-9, far], base, [g + high, g + low], l > 20 ? cream : sooty, [
        opening((r - l) * 0.3, 0.95, g + 0.95, g + 2.1, 0.1),
        opening((r - l) * 0.75, 0.9, g + 0.12, g + 2.15, 0.1),
      ])
    }
    // Two yard buildings of two storeys stand on Salmon Lane, joined to the houses by low rooms.
    const yard = (x: number, z: number) => grade(x, z)
    const g1 = yard(29.5, -22),
      g2 = yard(35.4, -22)
    shed(k, [[27.02, -16.8], [30.77, -16.78], [31.38, -25.07], [27.58, -25.23]], base, g1 + 4.5, g1 + 5.7, 'stock:#c6bfa8', [opening(4, 1, g1 + 2.9, g1 + 4.1, 0.1)])
    shed(k, [[32.48, -16.77], [36.97, -16.8], [37.61, -24.91], [33.21, -25.14]], base, g2 + 4.6, g2 + 6, 'stock:#b9b4a4', [opening(4, 1, g2 + 2.9, g2 + 4.1, 0.1)])
    const flat = 'matte:#74777a'
    outshot(k, [26.75, 30.75], [-9, -16.8], base, [g1 + 2.95, g1 + 2.75], 'stock:#c6bfa8', [], flat)
    outshot(k, [32.5, 36.35], [-9, -16.8], base, [g2 + 2.45, g2 + 2.3], 'stock:#b9b4a4', [], flat)
    const g3 = yard(42, -14.4)
    outshot(k, [39.97, 44.2], [-9, -14], base, [g3 + 2.95, g3 + 2.5], 'stock:#bcb8aa', [opening(1.2, 1, g3 + 0.9, g3 + 2, 0.1), opening(3, 0.9, g3 + 0.1, g3 + 2.1, 0.1)])
    const g4 = yard(5.4, -18.2)
    outshot(k, [4.1, 6.65], [-9.8, -17.85], base, [g4 + 2.4, g4 + 2.2], sooty, [], flat)
  })
  onFront(k, site, fronts.west.edge, (_, base, grade) => {
    const g = grade(17.5, -12.8)
    outshot(k, [15.35, 19.98], [-9.6, -12.4], base, [g + 2.7, g + 2.3], grey, [opening(1.3, 1, g + 0.9, g + 1.95, 0.1), opening(3.3, 0.9, g + 0.1, g + 2.05, 0.1)])
    downpipe(k, 0.1, 0, grade(0.1, 0.2), 6, 'metal:#5d6a6b')
  })
  return true
}
