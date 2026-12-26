import type { Feature } from '../../geo'
import { opening, panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { area, eastDepth, eastLines, railed, sideRail, stoops } from './clarendonPlan'
import { areaRail, backs, coat, hipEnd, rear, stacks, stoop, yellow, type Stack } from './clarendonParts'
import {
  buff,
  front,
  gault,
  gutter,
  lead,
  mixed,
  red,
  ridgeTiles,
  roof,
  slates,
  smoke,
  type Entry,
  type House,
  type Light,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { flatArch, houseSash } from './jesusLaneHouses'
import { both, brick, downpipe, floor, onFront, type Grade } from './parkerParts'

// 1 to 19 Clarendon Street, the east side, of about 1825 to 1850.
// https://www.geograph.org.uk/photo/1182410 (17 February 2009), 13 to 16 straight on
// https://www.geograph.org.uk/photo/1131408 (23 December 2008), 17 to 19
// https://www.geograph.org.uk/photo/710721 (22 February 2008), 19 and the row to the south
// https://www.geograph.org.uk/photo/1182430 (17 February 2009), 10 to 13
// https://www.geograph.org.uk/photo/7655240 (19 November 2023), 7 to 12
// https://www.geograph.org.uk/photo/5513934 (27 August 2017), 1 to 6 from the south
// https://www.geograph.org.uk/photo/6856015 (3 June 2021), the north gable
// Party lines, eaves and ridges follow the 2022 height survey. Doors of 4 to 6 and the
// whole yard side are estimates.
const reds = 'brick:#cf9d88',
  maroon = 'paintedStock:#7d4c4b',
  chalk = '#efece4',
  black = '#26262a'
type Own = {
  house: Omit<House, 'w'>
  look: Look
  roof: Section
  /** Finish of the party walls. */
  sides?: string
}
const fan = (at: number, tint: string, more: Partial<Entry> = {}): Entry => ({
  at,
  tint,
  ribs: 5,
  impost: chalk,
  ...more,
})
const cellar = (at: number, w = 0.9): Light => ({ at, w, sill: 0.1, head: 0.62, cap: 'none', columns: 2 })

// 14 to 18: a sash and an arched door on the right, over a basement behind railings.
const tall: Look = {
  top: 6.25,
  upper: [4.2, 5.95, 0.95],
  lower: [1.2, 3.05, 1],
  spring: 2.6,
  half: 0.43,
  step: 0.14,
}
const terrace: Section = [
  [0, 6.25],
  [3.35, 8.05],
  [0, 5.75],
]
const pair = (tint: string, more: Partial<House> = {}): Own => ({
  house: {
    wall: gault,
    upper: [1.2, 3.85],
    lower: [1.2, cellar(1.2)],
    doors: [fan(3.9, tint)],
    scraper: false,
    ...more,
  },
  look: tall,
  roof: terrace,
})
const plain: Look = {
  top: 6.05,
  upper: [4.05, 5.75, 0.95],
  lower: [1.1, 2.9, 1],
  spring: 2.5,
  half: 0.43,
  step: 0.14,
}
const low: Section = [
  [0, 6.05],
  [3.3, 7.85],
  [0, 5.7],
]

const list: Own[] = [
  // 19: three sashes over a door in a double arch, behind a brick parapet.
  {
    house: {
      wall: gault,
      upper: [1.35, 4.65, 7.9],
      lower: [1.35, 7.9, cellar(1.35), cellar(7.9)],
      doors: [fan(4.65, 'enamel:#2f4a9c', { w: 1 })],
      scraper: false,
    },
    look: { top: 7.25, upper: [4.35, 6.15, 1], lower: [1.3, 3.2, 1.05], spring: 2.92, half: 0.5, step: 0.16 },
    roof: [
      [0.3, 7.02],
      [3.7, 8.55],
      [0, 6.55],
    ],
  },
  pair('enamel:#a8323a'),
  pair('enamel:#2a292c', {
    wall: maroon,
    arch: 'none',
    lower: [{ at: 1.2, shut: 'enamel:#232327' }, cellar(1.2)],
    doors: [fan(3.9, 'enamel:#2a292c')],
  }),
  pair('enamel:#a9c0d2', { lower: [{ at: 1.2, shut: 'enamel:#a9c0d2' }, cellar(1.2)] }),
  pair('enamel:#b2303a'),
  pair('enamel:#24382f'),
  // 13: clean pale brick, a parapet over a double string and a mansard with two dormers.
  {
    house: {
      wall: yellow,
      upper: [
        { at: 1.45, w: 0.95 },
        { at: 3.85, w: 0.95 },
        { at: 6.2, w: 0.95 },
      ],
      lower: [3.7, 6.1, cellar(3.7), cellar(6.1)],
      doors: [
        {
          at: 1.2,
          tint: 'enamel:#2b1f1d',
          square: true,
          light: 0.42,
          w: 1,
          cap: yellow,
        },
      ],
      arch: yellow,
      scraper: false,
    },
    look: { top: 8.05, upper: [4.95, 6.75, 0.95], lower: [1.45, 3.45, 1.05], spring: 3.05, half: 0.5, step: 0.16 },
    roof: [
      [0.3, 7.75],
      [1.35, 9.35],
      [4.2, 10],
      [0, 7.9],
    ],
    sides: 'plaster:#a7a49b',
  },
  // 12 to 10.
  {
    house: {
      wall: gault,
      upper: [1.25, 4.2],
      lower: [1.25, cellar(1.25)],
      doors: [fan(4.3, 'enamel:#2c3f77', { ring: chalk })],
      scraper: false,
    },
    look: plain,
    roof: low,
  },
  {
    house: {
      wall: gault,
      upper: [1.1, 3.9],
      lower: [{ at: 3.9, cap: chalk }, cellar(3.9)],
      doors: [fan(1, 'enamel:#b5793c', { ring: chalk })],
      scraper: false,
    },
    look: plain,
    roof: low,
  },
  {
    house: {
      wall: gault,
      upper: [1.2, 4.3],
      lower: [{ at: 1.2, cap: chalk }, cellar(1.2)],
      doors: [fan(4.4, 'enamel:#dcdad0', { ring: chalk })],
      scraper: false,
    },
    look: plain,
    roof: low,
  },
  // 9: three narrow storeys with red arches.
  {
    house: {
      wall: gault,
      arch: reds,
      upper: [
        1.2,
        3.75,
        { at: 1.2, sill: 6.5, head: 7.95, cap: 'none' },
        { at: 3.75, sill: 6.5, head: 7.95, cap: 'none' },
      ],
      lower: [3.75, cellar(3.75)],
      doors: [fan(1.15, 'enamel:#dfe5e0', { ring: reds })],
      scraper: false,
    },
    look: { ...plain, top: 8.2, upper: [4, 5.8, 0.95], lower: [1.1, 2.95, 1] },
    roof: [
      [0, 8.2],
      [3.4, 10.3],
      [0, 8.35],
    ],
    sides: mixed,
  },
  // 8, 7 and 6: the door on the left. 7 is painted white.
  ...['enamel:#8fa39b', 'enamel:#e0bd3d', 'enamel:#33424d'].map((tint, i): Own => ({
    house: {
      wall: i === 1 ? coat : gault,
      arch: i === 1 ? 'none' : undefined,
      upper: [{ at: 1.15, w: 0.75 }, 3.95],
      lower: [3.95, cellar(3.95)],
      doors: [{ at: 1.15, tint, square: true, light: 0.36, w: 0.9 }],
      scraper: false,
    },
    look: plain,
    roof: i
      ? low
      : [
          [0, 6.05],
          [3.3, 7.85],
          [6.4, 8.75, lead],
          [0, 7.9],
        ],
  })),
  // 5 and 4.
  ...['enamel:#4c5a45', 'enamel:#7c2f33'].map((tint): Own => ({
    house: { wall: gault, upper: [1.2, 4.1], lower: [4.1], doors: [fan(1.2, tint, { ring: chalk })], cellar: [4.1] },
    look: plain,
    roof: low,
  })),
  // 3: a blind window over the door.
  {
    house: {
      wall: gault,
      upper: [{ at: 1, w: 0.85 }, { at: 2.8, w: 0.85, blind: gault }, { at: 4.6, w: 0.85 }],
      lower: [
        { at: 1, w: 0.9 },
        { at: 4.6, w: 0.9 },
      ],
      doors: [fan(2.8, 'enamel:#2d4a5a', { ring: chalk })],
      cellar: [1, 4.6],
    },
    look: plain,
    roof: low,
  },
  // 2 and 1, painted white.
  {
    house: {
      wall: coat,
      arch: 'none',
      upper: [1.3, 4.2],
      lower: [4.2],
      doors: [{ at: 1.3, tint: 'enamel:#4b6a86', square: true, light: 0.34, w: 0.9 }],
    },
    look: plain,
    roof: low,
  },
  {
    house: { wall: coat, arch: 'none', upper: [1.4, 4.2], lower: [1.4, 4.2], doors: [], scraper: false },
    look: plain,
    roof: low,
  },
]
/** Houses that share one level: 19, 18 to 14, 13, 12 to 10, 9, 8 to 6, 5 to 1. */
const groups = [0, 1, 1, 1, 1, 1, 2, 3, 3, 3, 4, 5, 5, 5, 6, 6, 6, 6, 6]

export function clarendonEast(k: Kit, site: Feature) {
  let ends = [0, 0]
  onFront(k, site, 4, (w, base, grade) => {
    const pave = (u: number) => grade(u, 1.1)
    const lifts = groups.map((g) => {
      const mine = groups.flatMap((v, i) => (v === g ? [pave((eastLines[i] + eastLines[i + 1]) / 2)] : []))
      return mine.reduce((s, v) => s + v, 0) / mine.length
    })
    const plans = list.map((_, i): Plan => {
      const l = eastLines[i],
        r = i === 18 ? w : eastLines[i + 1],
        flat = i === 7 // No. 12 keeps the depth of its neighbours to the south.
      return {
        l,
        r,
        L: i ? l : -0.29,
        R: i === 18 ? w - 0.23 : r,
        dl: flat ? 7.42 : eastDepth(l),
        dr: eastDepth(flat ? 42.4 : r),
      }
    })
    list.forEach((own, i) => {
      const plan = plans[i],
        { l, r } = plan,
        lift = lifts[i],
        up = (v: number) => v + lift
      const look: Look = {
        ...own.look,
        top: up(own.look.top),
        upper: [up(own.look.upper[0]), up(own.look.upper[1]), own.look.upper[2]],
        lower: [up(own.look.lower[0]), up(own.look.lower[1]), own.look.lower[2]],
        spring: up(own.look.spring),
      }
      const raise = (v: number | Light) =>
        typeof v === 'number' || v.sill === undefined ? v : { ...v, sill: up(v.sill), head: up(v.head!) }
      const house = {
        ...own.house,
        w: r - l,
        upper: own.house.upper.map(raise),
        lower: own.house.lower.map(raise),
      }
      const step = stoops.find((s) => s.at > l && s.at < r)
      front(k, l, 0, house, look, base, (x) => (step && r < 78.1 ? pave(step.at) + step.top : pave(x) + 0.17))
      const section = own.roof.map(([d, y, finish], j, all): [number, number, string?] => [
        j === all.length - 1 ? plan.dr : d,
        up(y),
        finish ?? (i === 6 && !j ? 'slate:#6f7176' : slates),
      ])
      const tint = own.sides ?? gault
      const edge = i === 6 || i === 10
      const party = edge ? up(5.4) : up(4.6)
      if (i === 18)
        hipEnd(k, plan, 'r', [up(6.05), up(7.85), up(5.7)], 3.3, 3.5, gault, party)
      else {
        // The two taller houses stand a little inside their party lines, clear of the lower walls.
        const own = i === 6 || i === 10 ? { ...plan, l: l + 0.012, L: l + 0.012, r: r - 0.012, R: r - 0.012 } : plan
        roof(k, own, section, tint, {
          near: i && i !== 6 ? 0.16 : 0,
          from: party,
          // No. 12 is shallower than No. 13, whose side shows down to the yard.
          ends: [i ? party : base, i === 6 ? up(2.4) : party],
        })
        const peak = section[i === 11 ? 1 : section.length - 2]
        ridgeTiles(k, l, r, peak[0], peak[1])
      }
      rear(k, 'east', plan, base, section[section.length - 1][1], lift, grade(l + 1.2, -plan.dl - 0.4) + 0.06, i % 4 === 2 ? mixed : gault)
      if (i && i !== 6) gutter(k, l, r, 0, look.top)
    })
    // The parapet of 19: its back, a brick coping and the return to the north.
    const cap = (l: number, r: number, y: number, tint: string, deep: number) => {
      k.box((l + r) / 2, y - 0.5, -0.165, r - l, 1, 0.29, tint)
      // Lower down it stands behind the windows.
      k.box((l + r) / 2, y - 0.5 - deep / 2, -0.38, r - l, deep - 1, 0.3, tint)
      k.box((l + r) / 2, y + 0.035, -0.13, r - l + 0.04, 0.07, 0.4, 'stone:#a39b8a')
    }
    cap(0, eastLines[1], lifts[0] + 7.25, gault, 1.4)
    k.box(eastLines[1] / 2, lifts[0] + 6.72, 0.025, eastLines[1], 0.09, 0.07, gault)
    const [n13l, n13r] = [eastLines[6], eastLines[7]],
      y13 = lifts[6]
    cap(n13l, n13r, y13 + 8.05, yellow, 2.4)
    for (const v of [7.2, 7.42]) k.box((n13l + n13r) / 2, y13 + v, 0.03, n13r - n13l, 0.09, 0.08, yellow)
    for (const x of [n13l + 2.15, n13l + 5.45]) dormer(k, x, y13 + 8.1)
    // Side light and lantern of its door.
    const door = pave(33.7) + 0.62
    k.box(n13l + 1.86, door + 1.35, 0.02, 0.24, 1.75, 0.05, '#efece4')
    panel(k, n13l + 1.86, door + 1.35, 0.047, 0.15, 1.6, 'glass:#39434b')
    k.box(n13l + 0.5, door + 2.62, 0.1, 0.16, 0.3, 0.16, 'metal:#1f2122')
    k.box(n13l + 0.5, door + 2.86, 0.06, 0.04, 0.05, 0.2, 'metal:#1f2122')
    ends = [lifts[0], lifts[18]]
    backs(k, 'east', base)
    const s = (i: number, more: number) => lifts[i] + more
    const four = [red, red, red, red],
      six = [red, buff, red, smoke, red, red]
    const row: Stack[] = [
      [0.42, 3.7, [0.62, 2.1], s(0, 10.2), [buff, buff, buff, buff]],
      [eastLines[1], 3.6, [0.62, 1.6], s(1, 9.75), [red, red, buff]],
      [eastLines[2], 3.4, [0.6, 1.9], s(1, 9.5), [smoke, smoke, buff, buff, smoke]],
      [eastLines[3], 3.4, [0.6, 1.8], s(1, 9.45), [buff, red, buff, red]],
      [eastLines[4], 3.4, [0.6, 0.95], s(1, 9.4), [buff, buff]],
      [eastLines[5], 3.4, [0.6, 0.95], s(1, 9.3), [red]],
      [eastLines[6], 4, [0.62, 1.7], s(6, 10.9), [red, red, smoke]],
      [eastLines[7] - 0.05, 4.4, [0.7, 2.3], s(6, 11.45), six],
      [eastLines[9], 3.4, [0.62, 1.9], s(7, 9.35), [red, smoke, smoke, red, smoke, smoke]],
      [eastLines[11], 3.5, [0.65, 1.9], s(10, 11.6), four],
      [eastLines[12], 3.4, [0.62, 1.5], s(11, 9.4), [red, red]],
      [eastLines[14], 3.4, [0.62, 1.7], s(14, 9.3), four],
      [eastLines[15], 3.4, [0.62, 1.7], s(14, 9.3), [red, red, buff]],
      [eastLines[16], 3.4, [0.62, 1.7], s(14, 9.3), four],
      [eastLines[17], 3.4, [0.7, 2.1], s(14, 9.55), [red, red, red, red]],
      [eastLines[17] + 0.72, 2.7, [0.62, 0.8], s(14, 9.75), [], gault],
    ]
    stacks(k, lifts[1] + 5.2, row)
    // The pair of tall buff pots of No. 1.
    for (const d of [2.45, 2.95])
      k.cyl(eastLines[17] + 0.72, s(14, 10.4), -d, 0.1, 0.14, 1.3, buff, 8)
    for (const i of [1, 4, 8, 11, 13, 15, 17])
      downpipe(k, eastLines[i] + (i === 1 ? 0.1 : 0), 0, pave(eastLines[i]) + 0.05, lifts[i] + 6)
    downpipe(k, n13l + 0.12, 0, y13 + 0.1, y13 + 7.1, 'metal:#1f2122', true)
    railings(k, grade)
  })
  onNorth(k, site, ends[0])
  onSouth(k, site, ends[1])
  return true
}

/** Segmental lead dormer in the mansard of No. 13. */
function dormer(k: Kit, x: number, y: number) {
  const z = -0.55,
    w = 1.3,
    deep = 1.7,
    h = 0.98,
    n = 6
  k.box(x, y + h / 2, z - deep / 2, w, h, deep, 'matte:#6c6f72')
  const at = (i: number): [number, number] => {
    const t = i / n - 0.5
    return [x + t * (w + 0.24), y + h + 0.24 * (1 - (2 * t) ** 2)]
  }
  for (let i = 0; i < n; i++) {
    const [[a, p], [b, q]] = [at(i), at(i + 1)],
      far = z - deep
    k.tri([a, p, z + 0.12], [b, q, z + 0.12], [b, q, far], 'matte:#7c8083')
    k.tri([a, p, z + 0.12], [b, q, far], [a, p, far], 'matte:#7c8083')
    k.tri([a, y + h - 0.02, z + 0.1], [b, y + h - 0.02, z + 0.1], [b, q, z + 0.1], 'matte:#5d6063')
    k.tri([a, y + h - 0.02, z + 0.1], [b, q, z + 0.1], [a, p, z + 0.1], 'matte:#5d6063')
  }
  k.box(x, y + h / 2, z + 0.01, w, h, 0.05, 'matte:#5d6063')
  k.at(x, 0, z + 0.16, 0, () =>
    houseSash(k, opening(0, w - 0.32, y + 0.1, y + h - 0.06, 0.1), {
      columns: 2,
      rows: 1,
      sill: chalk,
      trim: chalk,
    })
  )
}

function onNorth(k: Kit, site: Feature, lift: number) {
  onFront(k, site, 3, (w) => {
    // Seen from Orchard Street: two small windows under the great stack.
    for (const [x, sill, head, wide] of [
      [2.1, 4, 4.95, 0.75],
      [3.4, 1.7, 2.45, 0.95],
    ]) {
      k.box(x, lift + (sill + head) / 2, 0.012, wide + 0.12, head - sill + 0.12, 0.03, chalk)
      panel(k, x, lift + (sill + head) / 2, 0.03, wide, head - sill, 'glass:#3b444c')
      for (const s of both) panel(k, x + (s * wide) / 6, lift + (sill + head) / 2, 0.034, 0.024, head - sill, chalk)
      panel(k, x, lift + (sill + head) / 2, 0.033, wide, 0.04, chalk)
      k.box(x, lift + sill - 0.05, 0.05, wide + 0.22, 0.09, 0.12, chalk)
      flatArch(k, opening(x, wide, lift + sill, lift + head + 0.06), 0.25, 0.1, gault, 0.008)
    }
    // The return of the parapet.
    k.box(w - 0.35, lift + 7.27, -0.13, 0.75, 0.07, 0.36, 'stone:#a39b8a')
  })
}

/** The hipped end of No. 1 to the south, with its door. */
function onSouth(k: Kit, site: Feature, lift: number) {
  onFront(k, site, 5, (w, base, grade) => {
    const g = grade(5.9, 0.6) + 0.17
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      lift + 5.98,
      coat,
      [
        opening(2.05, 1, lift + 4.05, lift + 5.75, 0.13),
        opening(4.75, 0.95, lift + 4.05, lift + 5.75, 0.13),
        opening(2.05, 1.1, lift + 0.95, lift + 2.9, 0.13),
        opening(5.9, 0.95, g, g + 2.4, 0.16),
      ],
      (o) => {
        if (o.sill !== g) {
          houseSash(k, o, { columns: 3, rows: 2, sill: chalk, trim: chalk, glass: 'glass:#39434b' })
          return
        }
        const { x, sill, head, depth } = o
        k.box(x, (sill + head) / 2, -depth, 0.95, head - sill, 0.04, chalk)
        k.box(x, sill + 1.02, 0.04 - depth, 0.8, 2, 0.05, 'enamel:#3d5a66')
        for (const s of both)
          for (const [a, h] of [
            [0.5, 0.62],
            [1.42, 0.86],
          ])
            panel(k, x + s * 0.19, sill + a, 0.068 - depth, 0.26, h, 'enamel:#2c444e')
        panel(k, x, head - 0.19, 0.03 - depth, 0.78, 0.26, 'glass:#2c3337')
        k.box(x, sill - 0.06, 0.08, 1.15, 0.15, 0.4, 'stone:#b3a78f')
      },
      chalk
    )
    gutter(k, 0, w, 0, lift + 6.02)
    // Low pointed railing round the strip in front.
    areaRail(k, sideRail.l, sideRail.r, sideRail.out, grade, sideRail.high)
  })
}

function railings(k: Kit, grade: Grade) {
  const { rail, high, end } = area
  for (const [l, r] of railed) {
    const parts = Math.max(1, Math.round((r - l) / 3))
    for (let j = 0; j < parts; j++) {
      const a = l + ((r - l) * j) / parts,
        b = l + ((r - l) * (j + 1)) / parts
      floor(k, [a, b, 0.005, rail], grade((a + b) / 2, 0.5) + 0.02, 'pavement:#8f897d')
    }
    areaRail(k, l, r, rail - 0.07, grade, high)
  }
  for (const x of [0.12, end])
    for (let i = 0; i < 6; i++) {
      const z = 0.08 + i * 0.16,
        y = grade(x, 0.5)
      k.box(x, y + high / 2 + 0.05, z, 0.019, high, 0.019, 'metal:#1f2122')
      if (!i)
        for (const v of [0.3, high - 0.16]) k.box(x, y + v, rail / 2, 0.036, 0.032, rail, 'metal:#1f2122')
    }
  for (const { at, half, top } of stoops) {
    const y = grade(at, rail + 0.1)
    stoop(k, at, half, y + top, y, rail + 0.02)
  }
  // White painted foot of the wall below the ground floor windows of 18 to 14.
  for (const i of [1, 3, 4, 5]) {
    const l = eastLines[i],
      y = grade(l + 2, 0.4)
    for (const [a, b] of [
      [0.12, 0.7],
      [1.7, 3.28],
    ])
      k.box(l + (a + b) / 2, y + 0.33, 0.006, b - a, 0.66, 0.012, coat)
  }
}
