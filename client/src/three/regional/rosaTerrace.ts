import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { onLine, plane, side, type Item } from './catharineParts'
import { door, eavesBoard, lights, pipe, sash, sill, stack, type Opening, type Site } from './gwydirParts'
import { coat, dim, panel, type Coat } from './homeFinish'
import { rosa, rosaFront } from './yorkMarksPlan'

// 33 to 39b Abbey Walk, built as Rosa Terrace in the 1890s, with three homes added at its south
// end in the same manner. Locally listed.
//
// Seen: the whole front from the south on 29 December 2019, https://www.geograph.org.uk/photo/6353894
// (John Sutton). Nine homes, alternate red and yellow bricks in the arches, red courses between
// them on both floors, toothed red strips at the party walls, white sashes and doors, two red ball
// finials, and stacks with red pots. The text of the Mill Road appraisal of 2011 names the same
// things. Its number for the home between the finials is 35, in the photo it is the fourth.
// Measured: nine equal homes, the three stacks, eaves, ridge and the backs, from the survey of
// 11 December 2019. Estimated: every window at the back, the depth of each room there, and the
// doors that parked cars hide in the photo.
const old = coat('gault:#c2b588'),
  pale = coat('gault:#d8c794'),
  fresh = coat('gault:#dfcb92'),
  red = coat('brick:#b4583c'),
  slates = coat('slate:#53565b'),
  white = '#eeece5',
  black = '#25272a'
const { home, deep, south } = rosa
const eaves = 5.55,
  ridge = 8.05,
  mid = 3.85,
  level = 7.55
const upper = 4.88,
  lower = 2.22,
  arch = 0.27

/** Red bricks beside yellow ones on end round a low arch, with a white curved head under them. */
function striped(k: Kit, o: Opening, rise: number, own: Coat) {
  const { x, w, top } = o,
    half = w / 2 + 0.02
  const r = (half * half) / (2 * rise) + rise / 2,
    span = Math.asin(half / r)
  const at = (t: number, over: number): Vec2 => {
    const a = span * (2 * t - 1)
    return [x + (r + over) * Math.sin(a), top - r + (r + over) * Math.cos(a)]
  }
  const n = Math.max(9, 2 * Math.round(w / 0.155) + 1)
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [at(i / n, 0), at((i + 1) / n, 0), at((i + 1) / n, arch), at(i / n, arch)]
    const paint = i % 2 ? own : red,
      z = 0.007
    // The scan is turned, so that a brick stands on end.
    const uv: Vec2[] = [
      [0, 0.004],
      [0, 0.069],
      [0.215, 0.069],
      [0.215, 0.004],
    ]
    const g = paint.gain
    k.tri([...a, z], [...b, z], [...c, z], paint.tint, [uv[0], uv[1], uv[2]], [g, g, g])
    k.tri([...a, z], [...c, z], [...d, z], paint.tint, [uv[0], uv[2], uv[3]], [g, g, g])
  }
  const m = 6
  for (let i = 0; i < m; i++) {
    const [a, b] = [at(i / m, -0.05), at((i + 1) / m, -0.05)],
      z = 0.05,
      [c, d] = [at((i + 1) / m, 0.012), at(i / m, 0.012)]
    k.tri([...a, z], [...b, z], [...c, z], white)
    k.tri([...a, z], [...c, z], [...d, z], white)
    k.tri([a[0], a[1], -0.05], [b[0], b[1], -0.05], [...b, z], dim(white, 0.7))
    k.tri([a[0], a[1], -0.05], [...b, z], [...a, z], dim(white, 0.7))
    k.tri([...d, z], [...c, z], [c[0], c[1], 0.004], white)
    k.tri([...d, z], [c[0], c[1], 0.004], [d[0], d[1], 0.004], white)
  }
}

type Kind = 1 | 2 | 3
const light = (at: number, w: number, low: number, top: number, kind: Kind, own: Coat): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  arch: 0.08,
  lining: own === fresh ? undefined : white,
  paint: (k, o) => {
    const p = { ...o, top: o.top - 0.045 }
    if (kind === 3) {
      const small = 0.34
      sash(k, { ...p, w: w - 2 * small }, { frame: white, lights: 1 })
      for (const t of [-1, 1])
        sash(k, { ...p, x: o.x + (t * (w - small)) / 2, w: small }, { frame: white, lights: 1 })
    } else sash(k, p, { frame: white, lights: kind })
    striped(k, o, 0.08, own)
    sill(k, o, '#c9c2b0', 0.07, 0.085, 0.1)
  },
})
const entry = (at: number, own: Coat, paint: string): Item => ({
  from: at - 0.44,
  to: at + 0.44,
  top: lower,
  deep: 0.1,
  arch: 0.07,
  lining: own === fresh ? undefined : white,
  paint: (k, o) => {
    door(
      k,
      { ...o, top: o.top - 0.04 },
      { paint, frame: white, over: own === fresh ? 0 : 0.28, step: '#a49d90' }
    )
    if (own === fresh) {
      // Two small lights in the upper part of the newer doors, over a letter plate
      for (const s of [-1, 1]) k.box(at + s * 0.13, o.top - 0.42, -0.046, 0.17, 0.36, 0.02, 'glass:#4a555b')
      k.box(at, o.low + 0.72, -0.045, 0.24, 0.05, 0.02, '#2a2b2d')
    }
    striped(k, o, 0.07, own)
  },
})

/** Courses between the arches: a red one, small red squares, and red again on the ground floor. */
function courses(k: Kit, l: number, r: number, items: Item[], low: number, both: boolean) {
  let from = l
  const stops = [...items]
    .filter((i) => Math.abs(i.top - low) < 0.05)
    .sort((a, b) => a.from - b.from)
    .map((i) => [i.from - 0.07, i.to + 0.07])
  for (const [a, b] of [...stops, [r, r]]) {
    if (a - from > 0.05) {
      panel(k, from, a, low + 0.01, low + 0.075, 0.005, red)
      if (both) panel(k, from, a, low + 0.16, low + 0.225, 0.005, red)
      const n = Math.max(1, Math.round((a - from) / 0.225))
      for (let i = 0; i < n; i++) {
        const x = from + ((i + 0.5) * (a - from)) / n
        panel(k, x - 0.05, x + 0.05, low + 0.085, low + 0.15, 0.005, red)
      }
    }
    from = b
  }
}
/** Toothed strip at a party wall. */
function teeth(k: Kit, x: number, base: number) {
  for (let y = 0.02, i = 0; y < eaves - 0.12; y += 0.075, i++) {
    if (y < base) continue
    const w = i % 2 ? 0.055 : 0.112
    panel(k, x - w, x + w, y, y + 0.066, 0.006, red)
  }
}

/** Red pier with mouldings, a tapering cap and a ball, on the edge of the roof. */
function finial(k: Kit, x: number) {
  const clay = '#b0583b',
    y = eaves - 0.05
  k.box(x, y + 0.2, -0.02, 0.36, 0.5, 0.36, red.tint)
  for (const [h, w, d] of [
    [0.47, 0.44, 0.06],
    [0.55, 0.5, 0.07],
    [0.63, 0.42, 0.08],
  ])
    k.box(x, y + h, -0.02, w, d, w, clay)
  k.cyl(x, y + 0.76, -0.02, 0.13, 0.19, 0.2, clay, 8)
  k.cyl(x, y + 0.92, -0.02, 0.05, 0.12, 0.14, clay, 8)
  k.ball(x, y + 1.09, -0.02, 0.13, 0.13, 0.13, clay)
}

/** Where the door and window of each home are, as seen from the street. */
const plans: ['left' | 'right', Coat, string][] = [
  ['left', old, '#e9e7e0'],
  ['right', pale, '#e9e7e0'],
  ['left', old, '#e9e7e0'],
  ['right', old, '#e9e7e0'],
  ['left', old, '#e9e7e0'],
  ['right', old, '#e9e7e0'],
  ['right', fresh, '#f0efea'],
  ['left', fresh, '#f0efea'],
  ['right', fresh, '#f0efea'],
]

function fronts(k: Kit, s: Site, i: number) {
  const [where, own, paint] = plans[i],
    [l, r] = [i * home, (i + 1) * home],
    at = (u: number) => (where === 'left' ? u : home - u),
    late = i > 5,
    wide: Kind = i > 6 ? 3 : late ? 2 : 1
  const items: Item[] = [
    entry(at(0.72), own, paint),
    light(
      at(late ? 2.85 : 2.8),
      wide === 3 ? 1.75 : wide === 2 ? 1.6 : 1.3,
      wide === 3 ? 0.72 : 0.75,
      lower,
      wide,
      own
    ),
    light(at(0.72), 0.86, 3.22, upper, 1, own),
    light(at(2.8), late ? 0.98 : 0.92, 3.22, upper, late && i > 6 ? 2 : 1, own),
  ]
  side(k, s, [l, 0], [r, 0], { tops: eaves, bands: [[99, own]], items }, () => {
    courses(k, 0, home, items, lower, true)
    courses(k, 0, home, items, upper, true)
    if (!late) return
    // Lamp in a wire guard beside each newer door
    const u = at(1.42)
    k.box(u, 1.92, 0.05, 0.12, 0.26, 0.1, 'glass:#c9cbc2')
    for (const y of [1.78, 2.07]) k.box(u, y, 0.055, 0.14, 0.045, 0.12, '#8d9296')
  })
}

const rear = (x: number, y: number, w: number, h: number): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low: y,
  top: y + h,
  deep: 0.08,
  paint: (k, o) => {
    if (h > 1.7) lights(k, o, { frame: white, parts: 2 })
    else sash(k, o, { frame: white, lights: 1 })
    sill(k, o, '#c4bba7', 0.05)
  },
})

/** Main range from one party wall to another, with its slopes and the back wall. */
function range(k: Kit, s: Site, l: number, r: number, back: number, low: number, own: Coat) {
  const [a, b] = [l - (l < 0.1 ? 0.12 : 0), r + (r > 39 ? 0.12 : 0)]
  const fall = (ridge - eaves) / mid
  plane(
    k,
    s,
    slates,
    eaves,
    [a, eaves - 0.18 * fall, 0.18],
    [b, eaves - 0.18 * fall, 0.18],
    [b, ridge, -mid],
    [a, ridge, -mid]
  )
  const run = (ridge - low) / (back - mid)
  plane(
    k,
    s,
    slates,
    low,
    [b, low - 0.15 * run, -back - 0.15],
    [a, low - 0.15 * run, -back - 0.15],
    [a, ridge, -mid],
    [b, ridge, -mid]
  )
  k.rod(a, ridge + 0.03, -mid, b, ridge + 0.03, -mid, 0.085, '#8c4a38', 6)
  eavesBoard(k, [a, 0], [b, 0], eaves, { trim: '#2b2c2f', gutter: black, out: 0.17, drop: 0.12 })
  eavesBoard(k, [b, -back], [a, -back], low, { trim: '#2b2c2f', gutter: black, out: 0.12, drop: 0.09 })
  const bands: [number, Coat][] = [[99, own]]
  const windows: Item[] = []
  const w = r - l,
    n = Math.round(w / home)
  for (let i = 0; i < n; i++) {
    const c = ((i + 0.5) * w) / n
    windows.push(
      rear(c - 0.95, 3.25, 0.95, 1.35),
      rear(c + 0.95, 3.25, 0.85, 1.35),
      rear(c - 0.6, 0.12, 1.5, 2),
      rear(c + 1.25, 1, 0.9, 1.1)
    )
  }
  side(k, s, [r, -back], [l, -back], { tops: low, bands, items: windows })
}

/** Rooms behind a pair, of two storeys under one low slope that falls away from the house. */
function wing(k: Kit, s: Site, [l, r, back]: [number, number, number], own: Coat) {
  const bands: [number, Coat][] = [[99, own]],
    tall = 5.35,
    end = 4.75,
    d = back - deep
  side(k, s, [r, -back], [l, -back], {
    tops: end,
    bands,
    items:
      r - l > 3
        ? [
            rear(1.1, 3.1, 0.8, 1.15),
            rear(r - l - 1.1, 3.1, 0.8, 1.15),
            rear(1.1, 0.95, 0.9, 1.15),
            rear(r - l - 1.1, 0.95, 0.9, 1.15),
          ]
        : [rear((r - l) / 2, 3.1, 0.8, 1.15), rear((r - l) / 2, 0.95, 0.9, 1.15)],
  })
  const small = [rear(d * 0.5, 0.95, 0.85, 1.15), rear(d * 0.5, 3.05, 0.6, 0.95)]
  side(k, s, [l, -back], [l, -deep], {
    tops: [
      [0, end],
      [d, tall],
    ],
    bands,
    items: l > 0.1 ? small : [],
  })
  side(k, s, [r, -deep], [r, -back], {
    tops: [
      [0, tall],
      [d, end],
    ],
    bands,
    items: small,
  })
  plane(
    k,
    s,
    slates,
    end,
    [r + 0.1, end - 0.02, -back - 0.12],
    [l - 0.1, end - 0.02, -back - 0.12],
    [l - 0.1, tall + 0.05, -deep + 0.6],
    [r + 0.1, tall + 0.05, -deep + 0.6]
  )
  eavesBoard(k, [r, -back], [l, -back], end, { trim: '#2b2c2f', gutter: black, out: 0.1, drop: 0.06 })
}

export function paintRosa(k: Kit, site: Feature) {
  const [from, to] = rosa.parts[site.id],
    dy = k.scope === 'building' ? 0 : level - foundationLevel(site)
  onLine(k, site, ...rosaFront, (o) => {
    const s: Site = { ...o, grade: (x, z) => o.grade(x, z) - dy, foot: (p, q) => o.foot(p, q) - dy }
    k.at(0, dy, 0, 0, () => {
      for (let i = from; i < to; i++) fronts(k, s, i)
      const base = s.foot([from * home, 0], [to * home, 0])
      for (let i = Math.max(1, from); i <= to; i++)
        if (i < 9 && (i > from || (i === from && from === 0))) teeth(k, i * home, base)
      const [l, r] = [from * home, to * home]
      if (!from) {
        const cut = 6 * home
        range(k, s, l, cut, deep, 5.5, old)
        range(k, s, cut, r, south, 5.3, fresh)
        // The end of the deeper homes above the slope of the others
        side(k, s, [cut, -south], [cut, -deep], {
          tops: [
            [0, 5.3],
            [south - deep, 5.3 + ((ridge - 5.3) * (south - deep)) / (south - mid)],
          ],
          bands: [[99, fresh]],
        })
        k.tri(
          [cut, 5.5, -deep],
          [cut, 5.3 + ((ridge - 5.3) * (south - deep)) / (south - mid), -deep],
          [cut, ridge, -mid],
          fresh.tint
        )
        for (const w of rosa.wings.w48204805) wing(k, s, w, w[0] > 20 ? pale : old)
        // Boxed dormer behind the fourth and fifth homes
        const [a, b] = [4 * home + 0.1, 4 * home + 3.2]
        k.box((a + b) / 2, 7, -5.95, b - a, 1.75, 2.6, '#6f7478')
        k.box((a + b) / 2, 7.91, -5.9, b - a + 0.2, 0.09, 2.9, '#8d9296')
        for (const t of [0.28, 0.72]) {
          k.box(a + (b - a) * t, 7.15, -7.26, 1.05, 1.05, 0.06, white)
          k.box(a + (b - a) * t, 7.15, -7.29, 0.88, 0.88, 0.04, 'glass:#3f4a52')
        }
        gable(k, s, l, false, deep, 5.5, old)
        for (const x of [home, 3 * home, 5 * home]) {
          stack(k, { x, z: -mid + 0.68, wide: 0.9, long: 1.85, low: 6.5, top: 9.35, pots: 0, brick: pale })
          for (const t of [-1, 1])
            for (let j = 0; j < 4; j++) {
              const z = -mid + 0.68 + (j - 1.5) * 0.44
              k.cyl(x + t * 0.21, 9.6, z, 0.105, 0.13, 0.42 + ((j + (t > 0 ? 1 : 0)) % 2) * 0.07, '#a8523a', 8)
            }
          // Red course under the oversailing bricks
          k.box(x, 8.8, -mid + 0.68, 0.915, 0.07, 1.865, red.tint)
        }
        for (const i of [3, 4]) finial(k, i * home)
      } else {
        range(k, s, l, r, south, 5.3, fresh)
        if (to === 9) gable(k, s, r, true, south, 5.3, fresh)
      }
      for (const x of [1, 3, 5, 6, 7.42]) {
        const u = x * home + (x % 1 ? 0 : 0.17)
        if (u < l || u > r) continue
        pipe(k, u, s.grade(u, 0.1), eaves - 0.35, 0.07, black, 0.036)
        k.rod(u, eaves - 0.36, 0.07, u, eaves - 0.2, 0.18, 0.034, black, 6)
      }
    })
  })
}

/** End wall of the row. */
function gable(k: Kit, s: Site, x: number, right: boolean, back: number, low: number, own: Coat) {
  const bands: [number, Coat][] = [[99, own]]
  if (right)
    side(k, s, [x, 0], [x, -back], {
      tops: [
        [0, eaves],
        [mid, ridge],
        [back, low],
      ],
      bands,
      items: [rear(2, 3.3, 0.8, 1.3), rear(6.6, 1, 0.9, 1.15)],
    })
  else
    side(k, s, [x, -back], [x, 0], {
      tops: [
        [0, low],
        [back - mid, ridge],
        [back, eaves],
      ],
      bands,
    })
}
