import type { Feature, Vec2 } from '../../geo'
import { masonry, opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { archRing, flatArch, houseSash, paint, roundHead } from './jesusLaneHouses'
import {
  both,
  brick,
  buff,
  cream,
  dark,
  door,
  downpipe,
  floor,
  gable,
  gault,
  iron,
  onFront,
  pipe,
  red,
  reveal,
  sill,
  sixes,
  slate,
  sooty,
  stack,
  strip,
  vault,
  wall,
  white,
} from './parkerParts'
import { passage as way, terrace } from './parkerPlan'
import { slope } from './wesleyCourt'

// 1 to 6 Parker Street, dated 1838. Six houses of three bays and three arched
// passages make 21 equal bays between giant brick pilasters.
// Historic England 1126119, https://historicengland.org.uk/listing/the-list/list-entry/1126119
// https://www.geograph.org.uk/photo/3815280 (26 October 2013, Nos 1 to 4)
// https://www.geograph.org.uk/photo/710742 (22 February 2008)
// https://www.greatercambridgeplanning.org/media/bippd0nj/parker-street.pdf
// (Historic Core Appraisal, about 2006: the pedimented door, the higher
// parapet of No 5 and the white front of No 6)
// Heights follow the 2022 survey. The rear and the depth of the stacks are estimates.
const top = 6.3,
  frieze = 5.62,
  ridge = 6.45,
  gutter = 4.72,
  { back } = terrace
type House = {
  from: number
  bays: number
  tint: string
  door: string
  arch?: true
  pediment?: true
  raised?: number
}
const houses: House[] = [
  { from: 0, bays: 4, tint: sooty, door: 'enamel:#26282a', arch: true },
  { from: 4, bays: 3, tint: cream, door: 'enamel:#2b2c2e', pediment: true },
  { from: 7, bays: 4, tint: white, door: 'enamel:#1b1c1f', pediment: true, arch: true },
  { from: 11, bays: 3, tint: sooty, door: 'enamel:#1f2c4d' },
  { from: 14, bays: 4, tint: sooty, door: 'enamel:#29463c', arch: true, raised: 0.28 },
  { from: 18, bays: 3, tint: white, door: 'enamel:#434a86' },
]
const arch = { half: way.half, spring: 2.5 }
const painted = (tint: string) => tint.startsWith('painted')

/** Small gable on brackets, with a stepped moulding climbing its slopes. */
function pediment(k: Kit, x: number, low: number, high: number) {
  for (const s of both) {
    k.box(x + s * 0.6, (low + high) / 2, 0.07, 0.17, high - low, 0.14, paint)
    k.box(x + s * 0.6, high - 0.05, 0.09, 0.22, 0.1, 0.2, paint)
  }
  k.box(x, high + 0.05, 0.1, 1.62, 0.1, 0.22, paint)
  const y = high + 0.1,
    peak = y + 0.42
  sheet(k, [x - 0.76, y, 0.13], [x + 0.76, y, 0.13], [x, peak, 0.13], [x, peak, 0.13], '#d3d0c6')
  const lean = Math.atan2(peak - y, 0.82),
    run = Math.hypot(0.82, peak - y)
  for (const s of both) {
    k.box(x + s * 0.41, (y + peak) / 2 + 0.03, 0.12, run + 0.04, 0.07, 0.26, '#8d8e8b', 0, 0, -s * lean)
    for (let i = 0; i < 5; i++)
      k.box(x + s * (0.1 + i * 0.155), peak + 0.08 - i * 0.08, 0.04, 0.13, 0.1, 0.09, '#8d8e8b')
  }
}

/** An open passage: arch, iron gate, walls and vault through to the yard. */
function passage(k: Kit, x: number, ground: number, tint: string) {
  const { half, spring } = arch,
    lining = painted(tint) ? tint : gault
  roundHead(k, x, spring, half, half, 0.24, tint, lining)
  reveal(k, opening(x, 2 * half, ground, spring + half, 0.24), lining)
  archRing(k, x, spring, half, half, 0.23, 0.006, painted(tint) ? tint : 'stock:#b0b6b5')
  for (const s of both) k.box(x + s * (half + 0.13), spring - 0.06, 0.02, 0.3, 0.14, 0.1, paint)
  const deep = back - 0.24
  k.at(x, 0, 0, 0, () => {
    for (const s of both) {
      const [a, b]: Vec2[] =
        s > 0
          ? [
              [half, -back],
              [half, 0],
            ]
          : [
              [-half, 0],
              [-half, -back],
            ]
      // The walls behind the jambs are dim.
      wall(k, a, b, (w) => {
        const g = ground - 0.1,
          y = (g + spring) / 2,
          h = spring - g
        panel(k, 0, y, 0.004, w - 0.48, h, gault, 0.42, 0.52)
      })
    }
    vault(k, 0, spring, half, [0.24, deep], gault, [0.55, 0.45])
    floor(k, [-half, half, -back, 0.02], ground + 0.02, 'pavement:#6e6a60')
    // One gate leaf, as high as the imposts. The arch above it stands open.
    for (let i = 0; i <= 8; i++) {
      const u = (i / 8 - 0.5) * (2 * half - 0.06),
        h = spring - 0.1 - ground - 0.06
      k.box(u, ground + 0.06 + h / 2, -way.gate, i % 8 ? 0.02 : 0.045, h, i % 8 ? 0.02 : 0.045, iron)
    }
    for (const y of [0.16, 1.15, spring - ground - 0.24])
      k.box(0, ground + y, -way.gate, 2 * half, 0.045, 0.03, iron)
  })
}

/** The street front of one house, from its first bay. */
function front(k: Kit, house: House, bay: number, base: number, ground: (x: number) => number) {
  const { from, bays, tint, raised = 0 } = house,
    l = from * bay,
    r = (from + bays) * bay,
    light = painted(tint)
  const at = (i: number) => (i + 0.5) * bay
  const step = ground(l + at(1)) + 0.13
  const upper = [0, 1, 2, 3].slice(0, bays).map((i) => opening(at(i), 0.92, 3.92, 5.4, 0.12)),
    lower = [0, 2].map((i) => opening(at(i), 0.98, 0.8, 2.62, 0.12)),
    entry = opening(at(1), 0.98, step, 2.62, 0.16)
  const rest = 3 * bay
  brick(k, [l, 0], [l + rest, 0], base, frieze, tint, [...upper.slice(0, 3), ...lower, entry], (o) => {
    if (o.sill === step) {
      door(k, o, house.door, { light: 0.24, bars: 3 })
      if (house.pediment) pediment(k, o.x, step, 2.62)
      k.box(o.x, step - 0.09, 0.12, 1.25, 0.18, 0.34, 'stone:#c4bdae')
      return
    }
    houseSash(k, o, { ...sixes, sill: light ? '#d9d6cc' : sill })
    if (!light) flatArch(k, o, 0.26, 0.12, 'stock:#b0b6b5')
  })
  if (house.arch) {
    const x = bay / 2,
      g = ground(l + at(3))
    const hole = opening(x, 2 * arch.half, g, arch.spring + arch.half, 0.24)
    brick(
      k,
      [l + rest, 0],
      [r, 0],
      base,
      frieze,
      tint,
      [hole, { ...upper[3], x }],
      (o) => {
        if (o.sill === g) return passage(k, o.x, g, tint)
        houseSash(k, o, { ...sixes, sill: light ? '#d9d6cc' : sill })
        if (!light) flatArch(k, o, 0.26, 0.12, 'stock:#b0b6b5')
        for (const s of both)
          k.box(o.x + s * (o.w / 2 - 0.005), (o.sill + o.head) / 2, -0.05, 0.012, 1.48, 0.1, paint)
      },
      light ? tint : gault
    )
  }
  // Pilasters rise from the pavement to an entablature in the same plane.
  for (let i = 0; i <= bays; i++) {
    const last = i === bays
    if (last && from + bays < 21) continue
    const x = l + i * bay + (i === 0 ? 0.21 : last ? -0.21 : 0)
    strip(k, x, 0.4, 0.1, base, frieze - 0.17, tint)
    k.box(x, frieze - 0.13, 0.05, 0.48, 0.09, 0.18, tint)
    k.box(x, frieze - 0.04, 0.07, 0.56, 0.09, 0.22, tint)
  }
  const high = top + raised,
    mid = (l + r) / 2,
    w = r - l
  k.box(mid, (frieze + high) / 2, -0.09, w, high - frieze, 0.36, tint)
  k.at(mid, 0, 0.094, 0, () => masonry(k, w, frieze, high, tint))
  k.box(mid, frieze + 0.05, 0.1, w, 0.1, 0.06, tint)
  k.box(mid, high + 0.03, -0.05, w + 0.02, 0.07, 0.5, light ? '#a7a69c' : 'stone:#8c877b')
  if (raised) {
    k.box(mid, high - 0.06, 0.12, w, 0.07, 0.1, tint)
    const n = Math.round(w / 0.17)
    for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) / n) * w, high - 0.14, 0.115, 0.085, 0.1, 0.07, tint)
  }
  if (light) k.box(mid, (base + step + 0.06) / 2, 0.045, w, step + 0.06 - base, 0.12, '#3a3936')
}

/** Rear of a house: two sashes above, a yard door and two sashes below. */
function rear(k: Kit, l: number, r: number, base: number, ground: (x: number) => number, through?: number) {
  const w = r - l,
    x = (t: number) => r - t
  const holes: Opening[] = [
    ...[0.2, 0.8].map((f) => opening(f * w, 0.92, 2.95, 4.4, 0.12)),
    opening(0.2 * w, 0.95, 0.95, 2.5, 0.12),
    opening(0.8 * w, 0.95, 0.95, 2.5, 0.12),
    opening(0.5 * w, 0.92, ground(x(0.5 * w)) + 0.12, 2.35, 0.14),
  ]
  brick(k, [r, -back], [l, -back], base, gutter, gault, holes, (o) => {
    if (o.sill < 0.5) return door(k, o, 'enamel:#39423f', { light: 0.25 })
    houseSash(k, o, { ...sixes, sill })
  })
  if (through === undefined) return
  const g = ground(through),
    half = arch.half
  brick(
    k,
    [through + 1.31, -back],
    [through - 1.31, -back],
    base,
    gutter,
    gault,
    [opening(1.31, 2 * half, g, arch.spring + half, 0.24)],
    (o) => {
      roundHead(k, o.x, arch.spring, half, half, 0.24, gault, gault)
      reveal(k, o, gault)
      archRing(k, o.x, arch.spring, half, half, 0.23, 0.006, 'stock:#d3ccb7')
    },
    gault
  )
}

export function parkerTerrace(k: Kit, site: Feature) {
  onFront(k, site, 5, (w, base, grade) => {
    const bay = w / terrace.bays,
      // The yard of No 1 Emmanuel Road cuts into the north-west corner.
      notch = 2.8,
      crest = 2.6
    const street = (x: number) => grade(x, 0.3),
      yard = (x: number) => grade(x, -back - 0.4)
    for (const house of houses) front(k, house, bay, base, street)
    for (const { from, bays, arch: open } of houses) {
      const l = Math.max(notch, from * bay),
        r = (from + 3) * bay
      rear(k, l, r, base, yard, open ? (from + bays - 0.5) * bay : undefined)
    }
    // Low slate roof behind the parapet, falling to the yards.
    const slates = (l: number, r: number, a: Vec2, b: Vec2) =>
      slope(k, slate, [l, a[1], a[0]], [r, a[1], a[0]], [r, b[1], b[0]], [l, b[1], b[0]])
    slates(0, w, [-0.26, 5.8], [-crest, ridge])
    slates(notch, w, [-back - 0.18, gutter - 0.06], [-crest, ridge])
    k.box(w / 2, ridge + 0.02, -crest, w, 0.08, 0.2, 'slate:#6f7072')
    k.box((notch + w) / 2, gutter - 0.02, -back - 0.16, w - notch, 0.1, 0.11, pipe)
    const line: [number, number][] = [
      [0, gutter],
      [back - crest, ridge],
      [back - 0.27, 5.8],
      [back - 0.27, top],
      [back, top],
    ]
    const turned = line.map(([x, y]): [number, number] => [back - x, y]).reverse()
    gable(k, [w, 0], [w, -back], base, turned, sooty)
    gable(k, [notch, -back], [notch, -crest], base, line.slice(0, 2), gault)
    gable(
      k,
      [notch, -crest],
      [0, -crest],
      base,
      [
        [0, ridge],
        [notch, ridge],
      ],
      gault
    )
    gable(
      k,
      [0, -crest],
      [0, 0],
      base,
      line.slice(1).map(([x, y]) => [x - back + crest, y]),
      sooty
    )
    // Pots in red and buff clay, two to five on a stack.
    const flues: [number, string, string[]][] = [
      [0.45, sooty, [red, red, red]],
      [3 * bay, sooty, [red, buff]],
      [7 * bay, sooty, [buff, '#8f8d86', red, red, red]],
      [10 * bay, sooty, [red, buff, red, buff]],
      [14 * bay, sooty, [red, red, red]],
      [17 * bay, gault, [red, red, buff, buff]],
      [w - 0.35, sooty, [red, buff, red]],
    ]
    flues.forEach(([x, tint, row], i) => {
      const deep = i ? 1.7 : 1.3
      stack(k, [x, i ? -2.15 : -1.75], [0.52, deep], 5.8, i === 4 ? 7.05 : 7.3, tint, row, 0.62)
    })
    // Cast-iron pipes sit in chases cut beside the party walls.
    downpipe(k, 3 * bay + 0.34, 0, 0.1, frieze)
    downpipe(k, 4 * bay - 0.06, 0, 0.1, frieze, 'metal:#2f4a3c')
    downpipe(k, 7 * bay - 0.05, 0, 0.1, frieze + 0.2)
    for (let i = 0; i < 18; i++)
      k.box(7 * bay - 0.12 - (i % 2) * 0.05, 0.8 + i * 0.27, 0.004, 0.12, 0.13, 0.012, dark)
    downpipe(k, 14 * bay - 0.06, 0, 0.1, frieze)
    downpipe(k, 18 * bay - 0.06, 0, 0.1, frieze)
    for (const i of [2, 9, 13, 16, 20]) k.at(i * bay, 0, -back, Math.PI, () => downpipe(k, 0, 0, 0.1, gutter))
  })
  return true
}
