import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { archBricks, course, downpipe, ground, plane, side, type Item } from '../regional/catharineParts'
import {
  board,
  eavesBoard,
  onEdge,
  onFront,
  ridge,
  room,
  sill,
  stack,
  verge,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, face, flat, shaded, sheet } from '../regional/homeFinish'
import { centre as plan } from '../regional/rossPlan'
import { at, P, saddle, slates, soffit } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Ross Street Community Centre, built as St Philip's Infants' School by W. M. Fawcett
// in 1894 and 1898 (Romsey Town appraisal of the city council, draft of February 2010).
// The north and the street side follow John Sutton's picture of 5 January 2018,
// https://www.geograph.org.uk/photo/5643816: the hall with its white barge boards, the
// low rooms under a hipped roof, the glazed entrance and the white gable behind it.
// The walls to the south and the west are not on any picture. Their tall windows are
// an estimate from the age of the school.
const { hall, low, wing, entrance, rooms, kerbWall } = plan
const gault = coat('gault:#cdc09e'),
  darker = coat('gault:#ae9f7c'),
  old = coat('slate:#54565b'),
  newer = coat('slate:#62666e'),
  felt = coat('felt:#6a6c6c'),
  boards = flat('#e6e8ea')
const white = '#eceef0',
  iron = '#1f2123'
const bands: [number, typeof gault][] = [[99, gault]]
const crest = hall.wide / 2

/** White plastic window with a top light and a wooden sill. */
const window = (
  mid: number,
  w: number,
  sillAt: number,
  top: number,
  { transom, parts = 1, arch, glass }: { transom?: number; parts?: number; arch?: number; glass?: string } = {}
): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: sillAt,
  top,
  deep: 0.08,
  arch,
  paint: (k, o) => {
    const z = -o.deep,
      f = 0.075,
      h = o.top - o.low,
      y = o.low + h / 2,
      inner = o.w - 2 * f
    sheet(k, o.x - inner / 2, o.x + inner / 2, o.low + f, o.top - f, z + 0.01, glass ?? room(o.x * 1.7 + top))
    for (const t of [-1, 1]) {
      k.box(o.x + t * (o.w / 2 - f / 2), y, z + 0.04, f, h, 0.09, white)
      k.box(o.x, y + t * (h / 2 - f / 2), z + 0.04, inner, f, 0.09, white)
    }
    for (let i = 1; i < parts; i++)
      k.box(o.x - inner / 2 + (i * inner) / parts, y, z + 0.036, 0.07, h - 2 * f, 0.08, white)
    if (transom) k.box(o.x, transom, z + 0.038, inner, 0.07, 0.085, white)
    if (arch) archBricks(k, o, arch, darker)
    sill(k, o, white, 0.05, 0.06, 0.05)
  },
})

/** String course, and the ends of the rafters under the gutter. */
function lowWall(k: Kit, w: number, stops: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...stops, [w, w] as Vec2]) {
    if (a - from > 0.05) course(k, from, a, 1.86, 1.93, darker, 0.022)
    from = b
  }
  const n = Math.round(w / 0.95)
  for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, low.eaves - 0.17, 0.09, 0.09, 0.17, 0.18, iron)
}
function lowRooms(k: Kit, s: Site) {
  const { long, deep, eaves, top, run } = low
  side(
    k,
    s,
    P([0, 0]),
    P([long, 0]),
    {
      tops: eaves,
      bands,
      items: [1.15, 2.8, 5.1, 6.3].map((u) => window(u, 0.48, 1.95, 2.58)),
    },
    (w) => {
      lowWall(k, w)
      // The white board on the wall is not legible in the picture.
      k.box(9.45, 2.24, 0.03, 1.5, 0.64, 0.05, white)
      for (let i = 0; i < 6; i++)
        k.box(9.45, 2.47 - i * 0.092, 0.058, 1.2 - (i % 3) * 0.18, 0.032, 0.006, '#9a9da0')
      k.box(9.62, 1.3, 0.03, 1.45, 0.64, 0.05, '#4a4e52')
      k.box(9.62, 1.3, 0.056, 1.36, 0.55, 0.006, '#b9bdb8')
      for (const [x, tint] of [
        [9.2, '#7d8a92'],
        [9.62, '#cfcfc6'],
        [10.02, '#6f7a70'],
      ] as const)
        k.box(x, 1.3, 0.061, 0.36, 0.45, 0.006, tint)
    }
  )
  side(
    k,
    s,
    P([long, 0]),
    P([long, deep]),
    {
      tops: eaves,
      bands,
      items: [
        window(5, 0.78, 1, 2.68, { transom: 2.18 }),
        window(6.5, 0.78, 1, 2.68, { transom: 2.18 }),
        window(10.2, 0.76, 2, 2.68),
        window(11.7, 0.76, 2, 2.68),
      ],
    },
    (w) => {
      lowWall(k, w, [
        [4.56, 5.44],
        [6.06, 6.94],
      ])
      sign(k, 2, 1.94)
      downpipe(k, 4.3, s.grade(long + 0.1, -4.3), eaves - 0.2, 0.08, iron)
      // Fan outlets and a cable box.
      k.box(8.25, 2.18, 0.09, 0.28, 0.3, 0.18, '#d6d8d6')
      k.box(8.95, 2.42, 0.11, 0.42, 0.42, 0.2, '#6b6258')
      k.cyl(1.9, 2.66, 0.05, 0.07, 0.07, 0.1, '#7a7466', 8, Math.PI / 2)
    }
  )
  // Short return behind the corner, as far as the entrance.
  side(k, s, P([long, deep]), P([entrance.front, deep]), { tops: eaves, bands })
  // Left end wall, and the strip of wall over the roof of the entrance.
  side(k, s, P([0, hall.from]), P([0, 0]), { tops: eaves, bands }, (w) => lowWall(k, w))
  const o = 0.24,
    fall = (top - eaves) / run,
    e = eaves - fall * o,
    end = deep - run
  const slate = (...c: Parameters<typeof at>[]) => plane(k, s, newer, eaves, ...c.map((p) => at(...p)))
  slate([[-o, -o], e], [[long + o, -o], e], [[long - run, run], top], [[run, run], top])
  slate([[-o, hall.from], e], [[-o, -o], e], [[hall.from, hall.from], eaves + fall * hall.from])
  slate([[long + o, -o], e], [[long + o, deep + o], e], [[long - run, end], top], [[long - run, run], top])
  slate(
    [[long + o, deep + o], e],
    [[hall.wide, deep + o], e],
    [[hall.wide, end], top],
    [[long - run, end], top]
  )
  slate(
    [[long - run, run], top],
    [[long - run, end], top],
    [[hall.wide - 0.1, end], 3.82],
    [[hall.wide - 0.1, run], 3.82]
  )
  const lead = '#8f959b'
  ridge(k, at([long + o, -o], e), at([long - run, run], top), lead, 0.07)
  ridge(k, at([long + o, deep + o], e), at([long - run, end], top), lead, 0.07)
  ridge(k, at([long - run, run], top), at([long - run, end], top), lead, 0.07)
  ridge(k, at([-o, -o], e), at([hall.from, hall.from], eaves + fall * hall.from), lead, 0.07)
  const gutter = (p: Vec2, q: Vec2) =>
    eavesBoard(k, P(p), P(q), eaves, {
      trim: '#2b2c2e',
      gutter: iron,
      out: o,
      drop: fall * o,
      ends: [0.24, 0.24],
    })
  gutter([0, 0], [long, 0])
  gutter([long, 0], [long, deep])
  eavesBoard(k, P([0, hall.from]), P([0, 0]), eaves, {
    trim: '#2b2c2e',
    gutter: iron,
    out: o,
    drop: fall * o,
    ends: [0, 0.24],
  })
}
/** Black board with the name, as on the picture of 2018. */
function sign(k: Kit, x: number, y: number) {
  const [w, h] = [2.4, 0.94]
  k.box(x, y, 0.035, w + 0.06, h + 0.06, 0.06, '#17181a')
  board(k, x, y, 0.07, w, h, (c, W, H) => {
    c.fillStyle = '#15161a'
    c.fillRect(0, 0, W, H)
    c.lineJoin = 'round'
    const line = (text: string, size: number, at: number, wide: number) => {
      c.font = `900 ${Math.round(H * size)}px Rockwell, "Roboto Slab", Georgia, serif`
      const all = c.measureText(text).width
      c.save()
      c.translate(W / 2, H * at)
      c.scale((W * wide) / all, 1)
      c.fillStyle = '#e8ebee'
      c.fillText(text, 0, 0)
      c.restore()
    }
    line('ROSS STREET', 0.21, 0.17, 0.8)
    line('CENTRE', 0.21, 0.85, 0.46)
    const letters = [...'COMMUNITY'],
      tints = [
        '#8ba04b',
        '#b96aa8',
        '#4f8cc4',
        '#5b7fc0',
        '#53ad7c',
        '#8fb04a',
        '#e0b13c',
        '#dd7f38',
        '#c9473a',
      ]
    c.font = `900 ${Math.round(H * 0.38)}px "Arial Rounded MT Bold", Arial, sans-serif`
    const sizes = letters.map((l) => c.measureText(l).width),
      all = sizes.reduce((a, b) => a + b, 0),
      by = (W * 0.93) / all
    c.save()
    c.translate(W * 0.035, H * 0.51)
    c.scale(by, 1)
    let from = 0
    letters.forEach((l, i) => {
      c.fillStyle = tints[i]
      c.fillText(l, from + sizes[i] / 2, 0)
      from += sizes[i]
    })
    c.restore()
  })
}

/** Tall windows of the schoolroom. */
const tall = (mid: number) => window(mid, 1.35, 1.35, 3.5, { transom: 2.75, parts: 2, arch: 0.13 })
function hallWalls(k: Kit, s: Site) {
  const { from, wide, eaves, ridge: top } = hall
  // Gable over the low rooms, with a round vent.
  side(
    k,
    s,
    P([0, from]),
    P([wide, from]),
    {
      tops: [
        [0, eaves],
        [crest, top],
        [wide, eaves],
      ],
      bands,
      base: low.eaves,
      items: [
        window(2.15, 0.8, 4.14, 4.72, { arch: 0.1 }),
        window(crest, 0.85, 4.75, 6.02, { transom: 5.55, arch: 0.14 }),
        window(4.85, 0.8, 4.14, 4.72, { arch: 0.1 }),
      ],
    },
    () => {
      k.cyl(crest, 6.5, 0.03, 0.16, 0.16, 0.06, '#8d7a55', 14, Math.PI / 2)
      k.cyl(crest, 6.5, 0.045, 0.1, 0.1, 0.06, '#4b4335', 12, Math.PI / 2)
    }
  )
  side(
    k,
    s,
    P([0, wing.from]),
    P([0, from]),
    { tops: eaves, bands, items: [1.9, 4.6, 7.9, 11.2, 13.9].map(tall) },
    (w) => {
      course(k, 0, w, 1.12, 1.2, darker, 0.022)
      for (const x of [3.25, 6.25, 9.55, 12.55]) {
        // Buttresses between the windows.
        k.at(x, 0, 0.24, 0, () => {
          const foot = s.grade(0.3, -wing.from + x)
          face(
            k,
            [
              [-0.17, foot - 0.1, 0],
              [0.17, foot - 0.1, 0],
              [0.17, 2.7, 0],
              [-0.17, 2.7, 0],
            ],
            gault,
            [
              [0, 0],
              [0.34, 0],
              [0.34, 2.8],
              [0, 2.8],
            ]
          )
          for (const t of [-1, 1])
            k.at(t * 0.17, 0, t < 0 ? -0.24 : 0, (t * Math.PI) / 2, () =>
              face(
                k,
                [
                  [0, foot - 0.1, 0],
                  [0.24, foot - 0.1, 0],
                  [0.24, 2.7, 0],
                  [0, 2.7, 0],
                ],
                shaded(gault, 0.85),
                [
                  [0, 0],
                  [0.24, 0],
                  [0.24, 2.8],
                  [0, 2.8],
                ]
              )
            )
          k.box(0, 2.82, -0.12, 0.37, 0.05, 0.4, '#a39270', 0.62)
        })
      }
      for (const x of [0.3, 15.5]) downpipe(k, x, s.grade(-0.1, -wing.from + x), eaves - 0.2, 0.08, iron)
    }
  )
  // Wall over the low rooms, which only shows from above.
  side(k, s, P([wide, from]), P([wide, wing.from]), { tops: eaves, bands, base: 3.4 })
}
function backGable(k: Kit, s: Site) {
  const { from, to, end, ridge: top } = wing,
    { eaves } = hall,
    half = (to - from) / 2
  const line: Vec2[] = [
    [0, eaves],
    [half, top],
    [2 * half, eaves],
  ]
  // White boards over the flat roofs.
  side(
    k,
    s,
    P([end, from]),
    P([end, to]),
    {
      tops: line,
      bands: [
        [rooms.roof + 0.1, gault],
        [99, boards],
      ],
    },
    () => {
      for (let y = 3.75; y < top - 0.35; y += 0.17) {
        const x = Math.max(0, ((y - eaves) / (top - eaves)) * half)
        sheet(k, x, 2 * half - x, y, y + 0.014, 0.006, '#b9bfc6')
      }
    }
  )
  side(k, s, P([0, to]), P([0, from]), {
    tops: line,
    bands,
    items: [window(2 * half - 1.9, 1.1, 1.35, 3.3, { transom: 2.6, parts: 2, arch: 0.12 })],
  })
  side(k, s, P([end, to]), P([0, to]), { tops: eaves, bands, items: [2, 5.6].map(tall) }, (w) => {
    course(k, 0, w, 1.12, 1.2, darker, 0.022)
    downpipe(k, 3.8, s.grade(4.3, -to - 0.1), eaves - 0.2, 0.08, iron)
  })
}
function bigRoofs(k: Kit, s: Site) {
  const out = 0.25,
    { from, wide, eaves, ridge: top } = hall
  // Barge boards with the roof standing out over them.
  const over = 0.42,
    mid = (wing.from + wing.to) / 2
  const slope = (top - eaves) / crest,
    e = eaves - slope * out
  slates(
    k,
    s,
    old,
    eaves,
    at([-out, from - over], e),
    at([crest, from - over], top),
    at([crest, mid], top),
    at([-out, mid], e)
  )
  slates(
    k,
    s,
    old,
    eaves,
    at([wide + out, from - over], e),
    at([crest, from - over], top),
    at([crest, mid], top),
    at([wide + out, mid], e)
  )
  soffit(
    k,
    '#c9cdd1',
    at([-out, from - over], e - 0.03),
    at([crest, from - over], top - 0.03),
    at([crest, from], top - 0.03),
    at([-out, from], e - 0.03)
  )
  soffit(
    k,
    '#c9cdd1',
    at([wide + out, from - over], e - 0.03),
    at([crest, from - over], top - 0.03),
    at([crest, from], top - 0.03),
    at([wide + out, from], e - 0.03)
  )
  ridge(k, at([crest, from - over], top), at([crest, mid], top), '#46484c', 0.08)
  onEdge(k, P([0, from - over]), P([wide, from - over]), () =>
    verge(
      k,
      [
        [-out - 0.03, e + 0.02],
        [crest, top + 0.04],
        [wide + out + 0.03, e + 0.02],
      ],
      0.03,
      white,
      0.24,
      0.05
    )
  )
  // The back gable runs across.
  const w = (wing.to - wing.from) / 2,
    rise = (wing.ridge - eaves) / w,
    g = eaves - rise * out
  for (const [v, t] of [
    [wing.from, -1],
    [wing.to, 1],
  ]) {
    const u1 = wing.end + over
    slates(
      k,
      s,
      old,
      eaves,
      at([-0.1, v + t * out], g),
      at([u1, v + t * out], g),
      at([u1, mid], wing.ridge),
      at([-0.1, mid], wing.ridge)
    )
    soffit(
      k,
      '#c9cdd1',
      at([wing.end, v + t * out], g - 0.03),
      at([u1, v + t * out], g - 0.03),
      at([u1, mid], wing.ridge - 0.03),
      at([wing.end, mid], wing.ridge - 0.03)
    )
  }
  ridge(k, at([-0.1, mid], wing.ridge), at([wing.end + over, mid], wing.ridge), '#8a4a37', 0.08)
  onEdge(k, P([wing.end + over, wing.from]), P([wing.end + over, wing.to]), () =>
    verge(
      k,
      [
        [-out - 0.03, g + 0.02],
        [w, wing.ridge + 0.04],
        [2 * w + out + 0.03, g + 0.02],
      ],
      0.03,
      white,
      0.24,
      0.05
    )
  )
  const gutter = (p: Vec2, q: Vec2) =>
    eavesBoard(k, P(p), P(q), eaves, { trim: white, gutter: iron, out, drop: slope * out })
  gutter([0, wing.from], [0, from])
  gutter([wing.end, wing.to], [0, wing.to])
  // Short stack behind the ridge.
  stack(k, { x: crest + 0.25, z: -15.4, wide: 0.62, long: 0.95, low: 6.4, top: 7.75, pots: 0, brick: darker })
}
/** White dormer with a hipped roof on the north slope. */
function dormer(k: Kit, s: Site) {
  const { eaves, ridge: top, wide } = hall,
    slope = (top - eaves) / crest
  const v = 6.4,
    half = 0.95,
    front = wide - 0.75,
    [foot, head] = [eaves + 0.75 * slope - 0.1, 5.62]
  k.at(front, 0, -v, Math.PI / 2, () => {
    const back = (head - eaves) / slope - 0.75
    k.box(0, (foot + head) / 2, -back / 2 - 0.03, 2 * half, head - foot, back, '#9aa0a5')
    const [l, r] = [-half + 0.03, half - 0.03]
    sheet(k, l + 0.1, r - 0.1, foot + 0.3, head - 0.1, 0.0, 'glass:#7d93a8')
    for (const t of [-1, 1]) k.box(t * (half - 0.08), (foot + head) / 2, 0.02, 0.13, head - foot, 0.12, white)
    for (const y of [foot + 0.24, head - 0.06]) k.box(0, y, 0.02, r - l - 0.2, 0.12, 0.12, white)
  })
  const o = 0.2,
    y = head + 0.02,
    peak = head + 0.6,
    ridgeTo = crest + (top - peak) / slope
  const c = (u: number, d: number, h: number) => at([u, v + d], h)
  plane(k, s, newer, y, c(front + o, -half - o, y), c(front + o, half + o, y), c(front - 0.75, 0, peak))
  for (const t of [-1, 1]) {
    const into = crest + (top - y) / slope
    plane(
      k,
      s,
      newer,
      y,
      c(front + o, t * (half + o), y),
      c(front - 0.75, 0, peak),
      c(ridgeTo - 0.1, 0, peak),
      c(into - 0.1, t * (half + o), y)
    )
  }
  ridge(k, c(front - 0.75, 0, peak), c(ridgeTo - 0.1, 0, peak), '#9aa0a5', 0.05)
  for (const t of [-1, 1]) ridge(k, c(front + o, t * (half + o), y), c(front - 0.75, 0, peak), '#9aa0a5', 0.045)
  k.box(front + o - 0.03, y - 0.05, -v, 0.08, 0.1, 2 * (half + o), white)
}

/** Flat rooms: the glazed entrance under a deep white board, and the lower ones to the west. */
function entranceSide(k: Kit, s: Site) {
  const { front, to, roof } = entrance,
    from = low.deep,
    head = 3.48
  const glazing: Item = {
    from: 0.3,
    to: 4.95,
    top: head,
    deep: 0.12,
    paint: (k, o) => {
      const z = -o.deep,
        [l, r] = [o.x - o.w / 2, o.x + o.w / 2],
        f = 0.1,
        m = (l + r) / 2,
        bar = 2.72
      const pane = (a: number, b: number, y0: number, y1: number, tint: string) =>
        sheet(k, a, b, y0, y1, z + 0.012, tint)
      for (const x of [l + f / 2, m, r - f / 2])
        k.box(x, (o.low + o.top) / 2, z + 0.05, f, o.top - o.low, 0.1, white)
      for (const y of [o.low + 0.05, bar, o.top - 0.05])
        for (const c of [(l + m) / 2, (m + r) / 2]) k.box(c, y, z + 0.046, (r - l) / 2 - f, 0.1, 0.092, white)
      pane(l + f, m, bar, o.top - 0.1, 'glass:#6f7360')
      pane(m, r - f, bar, o.top - 0.1, 'glass:#4c5250')
      pane(l + f, m, o.low + 0.1, bar, 'glass:#5a5f58')
      pane(m, r - f, o.low + 0.1, bar, 'glass:#4a5150')
      // Strip lights behind the top panes, a pair of doors on the left.
      for (const x of [l + 0.62, l + 1.62]) k.box(x, bar + 0.5, z + 0.02, 0.85, 0.05, 0.008, '!#f4dc97')
      k.box((l + m) / 2, (bar + o.top) / 2, z + 0.045, 0.07, o.top - bar - 0.15, 0.09, white)
      for (const x of [l + 0.62, (l + m) / 2 + 0.3, m - 0.1])
        k.box(x, (o.low + bar) / 2, z + 0.05, 0.075, bar - o.low - 0.12, 0.095, white)
      for (const t of [-1, 1])
        k.box(
          (l + 0.62 + (l + m) / 2 + 0.3) / 2 + t * 0.16 + 0.35,
          o.low + 1.05,
          z + 0.12,
          0.03,
          0.4,
          0.04,
          '#b9bdbe'
        )
      k.box(m - 0.45, 1.75, z + 0.03, 0.3, 0.42, 0.006, '#d6dadb')
    },
  }
  side(k, s, P([front, from]), P([front, to]), { tops: roof, bands, items: [glazing], rise: 0.02 }, (w) => {
    k.cyl(5.55, 1.95, 0.02, 0.19, 0.19, 0.02, '#e8c928', 16, Math.PI / 2)
    k.box(5.45, 3.2, 0.07, 0.24, 0.3, 0.13, '#3a5a86')
    k.cyl(w - 0.25, 3.05, 0.1, 0.09, 0.09, 0.16, '!#f0d080', 10)
  })
  side(k, s, P([hall.wide, from]), P([front, from]), { tops: roof, bands, base: 2.6 })
  // Lower rooms.
  side(k, s, P([front, to]), P([rooms.front, to]), { tops: rooms.roof, bands })
  side(k, s, P([rooms.front, to]), P([rooms.front, rooms.to]), {
    tops: rooms.roof,
    bands,
    items: [
      {
        from: 0.35,
        to: 1.65,
        top: 2.4,
        deep: 0.1,
        paint: (k, o) => {
          const z = -o.deep,
            [l, r] = [o.x - o.w / 2, o.x + o.w / 2],
            m = l + 0.42
          for (const x of [l + 0.05, m, r - 0.05])
            k.box(x, (o.low + o.top) / 2, z + 0.05, 0.1, o.top - o.low, 0.1, white)
          for (const y of [o.low + 0.12, 0.95, o.top - 0.05])
            k.box(o.x, y, z + 0.045, r - l - 0.2, 0.1, 0.09, white)
          sheet(k, l + 0.1, r - 0.1, o.low + 0.1, o.top - 0.1, z + 0.012, 'glass:#59625f')
          k.box(r - 0.45, 1.55, z + 0.022, 0.42, 0.55, 0.006, '#cfd4d2')
        },
      },
      window(4.3, 0.95, 2.25, 2.62),
    ],
  })
  side(k, s, P([rooms.front, rooms.to]), P([wing.end, rooms.to]), {
    tops: rooms.roof,
    bands,
    items: [window(2.4, 1.2, 1.1, 2.3, { parts: 2 })],
  })
  // Roofs behind the white boards.
  const deck = (u0: number, u1: number, v0: number, v1: number, y: number) =>
    plane(k, s, felt, y, at([u0, v0], y), at([u1, v0], y), at([u1, v1], y), at([u0, v1], y))
  deck(hall.wide - 0.1, front, from, to, roof)
  deck(wing.end, rooms.front, to, rooms.to, rooms.roof)
  const fascia = (p: Vec2, q: Vec2, y0: number, y1: number, out = 0.16) =>
    onEdge(k, P(p), P(q), (w) => {
      k.box(w / 2, (y0 + y1) / 2, out / 2 - 0.02, w + 2 * out - 0.04, y1 - y0, out, white)
      k.box(w / 2, y1 + 0.015, out / 2 - 0.03, w + 2 * out, 0.035, out + 0.06, '#9da3a7')
      k.box(w / 2, y0 + 0.22, out - 0.015, w + 2 * out - 0.05, 0.02, 0.012, '#c3c8cb')
    })
  fascia([front, from], [front, to], 3.5, 4.18)
  fascia([hall.wide, from], [front - 0.02, from], 3.5, 4.18)
  fascia([front - 0.02, to], [hall.wide + 1, to], 3.5, 4.18, 0.12)
  fascia([rooms.front, to + 0.16], [rooms.front, rooms.to], 3.3, 3.8)
  fascia([rooms.front - 0.02, rooms.to], [wing.end, rooms.to], 3.3, 3.8)
}
/** Low wall along the pavement, with bollards and a stand for cycles behind it. */
function yard(k: Kit, s: Site) {
  if (k.scope === 'building') return
  // Car park as far as Bill Briggs Court, with white lines, and flags along the hall.
  const lane = 18.8
  ground(k, 0.014, 'asphalt:#8d8a87', [low.long - 0.6, 0], [lane, 0], [lane, -29], [low.long - 0.6, -29])
  for (const v of [4.6, 7.2, 9.8, 12.4])
    ground(
      k,
      0.02,
      'marking:#d6d5cf',
      [low.long + 1.6, -v],
      [lane - 0.2, -v],
      [lane - 0.2, -v - 0.09],
      [low.long + 1.6, -v - 0.09]
    )
  ground(k, 0.016, 'flags:#a9a498', [-1.7, 0], [0.05, 0], [0.05, -21.2], [-1.7, -21.2])
  const [u0, u1] = [low.long + 0.01, low.long + kerbWall]
  const foot = s.grade((u0 + u1) / 2, -0.15)
  for (const [p, q] of [
    [
      [u0, 0.03],
      [u1, 0.03],
    ],
    [
      [u1, 0.03],
      [u1, 0.27],
    ],
    [
      [u1, 0.27],
      [u0, 0.27],
    ],
  ] as [Vec2, Vec2][])
    side(k, s, P(p), P(q), { tops: foot + 0.72, bands: [[99, darker]] })
  k.box((u0 + u1) / 2, foot + 0.755, -0.15, u1 - u0 + 0.06, 0.08, 0.3, dim('#6d6250', 0.95))
  terrain(k, () => {
    for (const v of [7.2, 10.6]) {
      k.cyl(low.long + 1.3, 0.48, -v, 0.055, 0.055, 0.96, iron, 8)
      k.cyl(low.long + 1.3, 0.97, -v, 0.065, 0.055, 0.05, '#c9cbc8', 8)
    }
    for (const v of [2.2, 3.1]) {
      const u = low.long + 1.1
      for (const t of [-0.36, 0.36]) k.cyl(u + t, 0.36, -v, 0.024, 0.024, 0.72, iron, 6)
      k.rod(u - 0.36, 0.73, -v, u + 0.36, 0.73, -v, 0.024, iron, 6)
    }
  })
}

export default {
  id: 'w129701100',
  name: 'Ross Street Community Centre',
  view: [2109, 498.6, 2101.3, 506.8, 2.4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      lowRooms(k, s)
      hallWalls(k, s)
      backGable(k, s)
      bigRoofs(k, s)
      dormer(k, s)
      entranceSide(k, s)
      yard(k, s)
    })
    return true
  },
} satisfies BuildingDetail
