import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge, opening, type Opening, type Site } from './gwydirParts'
import { coat, dim, panel, sheet, type Point } from './homeFinish'
import { deck } from './hillsVillas'
import {
  board,
  brickCurve,
  brickWall,
  campusBrick,
  chords,
  darkWindow,
  felt,
  frame,
  gable,
  glassWall,
  lamp,
  lift,
  louvrePosts,
  louvres,
  mapSite,
  mottle,
  plate,
  quad,
  roofEdge,
  slab,
  zinc,
} from './youngCampusParts'
import { chimneys, inset, inWall, lowShaft, passage, range as plan, shaft } from './youngCampusPlan'

// The range on New Street: the wall with its chimneys and window boxes, the passage to the
// court, the drums at both ends, the glass front to the court and the roofs. Heights are
// above the ground floor level of the outline, about 0.1 m below New Street.

const eave = 10.15,
  ridge = 12.65,
  flat = 10.3,
  lowRoof = 6.65,
  drum = 14.05
/** Box of the second floor. */
const box = { low: 6.72, head: 8.85 }
const zincCoat = coat('zinc:' + zinc)
type Range = NonNullable<typeof plan>

/** Two brick shafts side by side with pointed fronts and black louvred cowls. */
function chimney(k: Kit, x: number, foot: number, seed: number) {
  const pair: [Vec2[], number, number, number, number][] = [
    [[...shaft, [0.62, -0.78], [-0.66, -0.78]], 13.5, 0.47, 0, 0.92],
    [[...lowShaft, [1.42, -0.66], [0.62, -0.66]], 12.9, 0.3, 1.02, 0.72],
  ]
  k.at(x, 0, 0, 0, () => {
    pair.forEach(([ring, top, r, mid, tall], n) => {
      ring.forEach((a, i) => {
        const b = ring[(i + 1) % ring.length]
        onEdge(k, a, b, (w) => {
          const low = i < 3 ? foot : eave - 0.1
          panel(k, 0, w, low, top, 0, campusBrick, i * 0.4, i < 3 ? 0.97 : 0.92)
          if (i < 4) mottle(k, w, low, top, [], seed + i * 3 + n * 11, 4)
        })
      })
      deck(k, ring, top + 0.004, slab)
      const z = -0.2
      k.cyl(mid, top + 0.05, z, r + 0.06, r + 0.12, 0.1, slab, 8)
      k.cyl(mid, top + tall / 2, z, r - 0.05, r - 0.05, tall, '#1d1f22', 8)
      for (let i = 0; i < 5; i++)
        k.cyl(mid, top + 0.2 + ((tall - 0.3) * i) / 4, z, r - 0.02, r + 0.02, 0.06, '#33363a', 8)
      k.cyl(mid, top + tall, z, r + 0.02, r + 0.02, 0.06, '#3a3d41', 8)
    })
  })
}

/** Deep grey box with a band of windows under a sloping fascia and a jutting eave. */
function windowBox(k: Kit, o: Opening, seed: number) {
  const { x, w, low } = o,
    [l, r] = [x - w / 2, x + w / 2],
    z = -o.deep + 0.02
  sheet(k, l, r, low, box.head, z, 'glass:#4a5663')
  const parts = Math.max(1, Math.round(w / 1.2)),
    bar = low + (box.head - low) * 0.66
  for (let i = 0; i <= parts; i++) {
    const at = l + ((w - 0.08) * i) / parts + 0.04
    k.box(at, (low + box.head) / 2, z + 0.05, i * 2 === parts ? 0.14 : 0.075, box.head - low, 0.1, frame)
    // Blinds hang at different heights behind the panes.
    if (i < parts && (i * 7 + seed * 5) % 4) {
      const drop = 0.5 + ((i * 3 + seed) % 5) * 0.22
      sheet(
        k,
        at + 0.05,
        at + w / parts - 0.05,
        Math.max(low + 0.1, box.head - drop),
        box.head - 0.05,
        z + 0.008,
        '#c9cfc8'
      )
    }
  }
  for (const y of [low + 0.04, bar, box.head - 0.03]) k.box(x, y, z + 0.045, w, 0.075, 0.09, frame)
  k.box(x, low - 0.03, -0.1, w + 0.02, 0.05, 0.32, slab)
  // The metal leans out from the head of the glass to the roof.
  const top = eave - 0.02
  quad(k, zinc, [l, box.head, z + 0.1], [r, box.head, z + 0.1], [r, top, 0.12], [l, top, 0.12])
  const n = Math.round(w / 0.62)
  for (let i = 1; i < n; i++) {
    const at = l + (w * i) / n
    quad(
      k,
      dim(zinc, 0.7),
      [at - 0.01, box.head, z + 0.108],
      [at + 0.01, box.head, z + 0.108],
      [at + 0.01, top, 0.128],
      [at - 0.01, top, 0.128]
    )
  }
  for (const [at, t] of [
    [l, 1],
    [r, -1],
  ])
    k.tri(
      [at + t * 0.004, box.head, z + 0.1],
      [at + t * 0.004, top, 0.12],
      [at + t * 0.004, top, z],
      dim(zinc, 0.8)
    )
  k.box(x, eave + 0.03, 0.2, w + 0.42, 0.13, 1.05, slab, 0.13)
  k.box(x, eave - 0.05, 0.7, w + 0.46, 0.2, 0.07, dim(slab, 1.12), 0.13)
}

type Bay = { from: number; to: number; box?: Vec2; first?: Vec2[]; ground?: Vec2[]; big?: boolean }
/** Narrow windows of the two lower floors between two chimneys. */
const small = (from: number): Pick<Bay, 'first' | 'ground'> => ({
  first: [0, 1, 2, 3].map((i): Vec2 => [from + i * 0.98, 0.54]),
  ground: [0, 1, 2].map((i): Vec2 => [from + 0.1 + i * 1.08, 0.56]),
})
const large = (from: number): Pick<Bay, 'first' | 'ground'> => ({
  first: [0, 1, 2, 3].map((i): Vec2 => [from + i * 1.18, 0.9]),
  ground: [0, 1, 2].map((i): Vec2 => [from + 0.1 + i * 1.5, 1.12]),
})
/** Bays of each wall, in metres from its east end. */
const bays: Bay[][] = [
  [
    {
      from: 1.95,
      to: 3.45,
      first: [
        [2.0, 0.5],
        [2.82, 0.5],
      ],
      ground: [[2.35, 0.52]],
    },
    ...[4.2, 11.6, 19.1, 26.7].map((c, i): Bay => {
      const l = c + 1.7,
        r = [11.6, 19.1, 26.7, 34.3][i] - 0.95
      return { from: l, to: r, box: [l, r], ...small(l + 0.25) }
    }),
    { from: 36, to: 40.75, box: [36, 40.75] },
    { from: 43.4, to: 47.5, box: [43.4, 47.5] },
  ],
  [
    { from: passage.from, to: passage.to, box: [3.3, 8.2] },
    ...[9.2, 17.4].map((c, i): Bay => {
      const l = c + 1.7,
        r = [17.4, 25.7][i] - 0.95
      return { from: l, to: r, box: [l, r], ...small(l + 0.35) }
    }),
  ],
  [
    {
      from: 0.15,
      to: 3,
      box: [0.15, 3],
      first: [
        [0.3, 0.8],
        [1.3, 0.8],
        [2.3, 0.6],
      ],
      ground: [
        [0.3, 0.95],
        [1.6, 0.95],
      ],
    },
    { from: 5.6, to: 11.1, box: [5.6, 11.05], ...large(5.9) },
    { from: 13.7, to: 18.4, box: [13.7, 18.35], ...large(13.85) },
    {
      from: 21,
      to: 24.2,
      box: [21, 24.1],
      first: [
        [21.2, 0.6],
        [22.2, 0.6],
        [23.2, 0.6],
      ],
      ground: [
        [21.3, 0.62],
        [22.5, 0.62],
      ],
    },
  ],
]

function streetWalls(k: Kit, s: Site, p: Range) {
  const line = p.front
  for (const [n, set] of bays.entries()) {
    const [a, b] = [line[n], line[n + 1]],
      full = Math.hypot(b[0] - a[0], b[1] - a[1])
    // Cut the long walls at the ends of the passage and at the drums.
    const drum = p.northEnd[p.northEnd.length - 1]
    const cuts =
      n === 0
        ? [Math.hypot(drum[0] - a[0], drum[1] - a[1]), full]
        : n === 1
          ? [0, passage.from, passage.to, full]
          : [0, 24.4]
    cuts.slice(1).forEach((to, j) => {
      const from = cuts[j],
        base = n === 1 && j === 1 ? passage.high : undefined
      const ops: Opening[] = [],
        paints: (() => void)[] = []
      const add = (o: Opening, paint: (o: Opening) => void) => {
        ops.push(o)
        paints.push(() => paint(o))
      }
      for (const [i, bay] of set.entries()) {
        if (bay.from < from - 0.01 || bay.from >= to) continue
        if (bay.box) {
          const [l, r] = bay.box.map((v) => Math.min(v, to - 0.05) - from)
          add(opening((l + r) / 2, r - l, box.low, eave, 0.42, zinc), (o) => windowBox(k, o, i + n))
        }
        for (const [x, w] of bay.first ?? [])
          add(opening(x + w / 2 - from, w, 3.62, 5.42, 0.16), (o) => darkWindow(k, o, { transom: 4.12 }))
        for (const [x, w] of bay.ground ?? [])
          add(opening(x + w / 2 - from, w, 0.32, 2.02, 0.16), (o) =>
            darkWindow(k, o, (i + n) % 3 ? {} : { blind: 0.7 })
          )
      }
      if (n === 0) {
        // The door of the vehicle bay is two floors high.
        add(opening(38.3 - from, 3.9, 0.02, 5.55, 0.34), (o) => vehicleDoor(k, o))
        // The windows round the drum come down to the first chimney.
        add(opening(2.62 - from, 1.5, 6.85, 9.3, 0.3, zinc), (o) => {
          darkWindow(k, o, { parts: 2, transom: 8.6 })
        })
      }
      brickWall(
        k,
        s,
        inWall(a, b, from),
        inWall(a, b, to),
        { top: eave, base, ops, phase: from, seed: n * 5 + j },
        () => paints.forEach((paint) => paint())
      )
    })
    onEdge(k, a, b, () => {
      const foot = s.foot(a, b)
      chimneys.forEach(([edge, at], i) => edge === 13 + n && chimney(k, at, foot, i))
    })
  }
}
function vehicleDoor(k: Kit, o: Opening) {
  const z = -o.deep + 0.02,
    [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
  sheet(k, l, r, o.low, 3.35, z, '#17191c')
  for (let i = 1; i < 26; i++)
    k.box(l + (o.w * i) / 26, (o.low + 3.35) / 2, z + 0.03, 0.05, 3.3 - o.low, 0.05, '#24272b')
  k.box(o.x, 3.4, z + 0.05, o.w, 0.12, 0.12, frame)
  k.box(o.x, (o.low + 3.35) / 2, z + 0.05, 0.09, 3.3 - o.low, 0.08, frame)
  sheet(k, l, r, 3.46, o.top, z, '#4b4238')
  for (let i = 1; i < 8; i++) k.box(o.x, 3.46 + i * 0.26, z + 0.03, o.w, 0.04, 0.05, '#5d5044')
}

/** Passage under the second floor. */
function way(k: Kit, s: Site, p: Range) {
  const [a, b, c, d] = p.gate,
    top = passage.high
  brickWall(k, s, c, b, { top, seed: 21 }, (w) => {
    board(k, w - 1.35, 1.75, 0.72, 0.92, 'Young Street')
    k.box(w - 3.4, 2.5, 0.08, 0.26, 0.3, 0.16, '#d8a32c')
    // Handrail down to the court.
    const [y0, y1] = [s.grade(...inWall(c, b, w - 4)), s.grade(...inWall(c, b, 1.5))]
    k.rod(1.5, y1 + 0.95, 0.09, w - 4, y0 + 0.95, 0.09, 0.022, '#8f9498', 7)
  })
  brickWall(k, s, a, d, { top, seed: 23 }, (w) => {
    k.box(w * 0.55, 1.05, 0.02, 1, 2.1, 0.06, '#33373c')
    lamp(k, w * 0.3, 2.6)
  })
  quad(k, '#8f8c86', lift(a, top), lift(b, top), lift(c, top), lift(d, top))
  const [m, n] = [inWall(c, d, passage.south / 2), inWall(a, b, (passage.to - passage.from) / 2)]
  for (const t of [0.25, 0.7])
    k.cyl(m[0] + (n[0] - m[0]) * t, top - 0.05, m[1] + (n[1] - m[1]) * t, 0.13, 0.15, 0.1, '#2f3236', 10)
  // Over the mouth to the court.
  brickWall(
    k,
    s,
    c,
    d,
    { top: flat - 0.25, base: top, ops: [opening(1.85, 2.6, 7, 8.7, 0.16)], seed: 25 },
    () => darkWindow(k, opening(1.85, 2.6, 7, 8.7, 0.16), { parts: 3, transom: 8.2 })
  )
}

/** Round west end: brick, a ribbon of glass under the roof and a stair window to the lane. */
function westDrum(k: Kit, s: Site, p: Range) {
  const start = inWall(p.front[2], p.front[3], 24.4),
    end = inWall(p.p[0], p.p[1], 9),
    line: Vec2[] = [start, ...p.point, ...p.nose, ...p.west]
  const sill = 10.75,
    head = 12.95
  brickCurve(k, s, line, sill)
  chords(k, line, (w) => {
    glassWall(k, 0, w, sill, head, { bay: 1, rails: [sill + 0.55], glass: 'glass:#566674' })
    k.box(w / 2, sill + 0.02, 0.02, w + 0.03, 0.07, 0.3, slab)
    plate(k, 0, w, head, drum - 0.4, 0, zinc)
  })
  // Along the lane.
  const last = line[line.length - 1],
    tall = opening(2.6, 2.7, 7.9, head, 0.2, zinc),
    oriel = opening(2.2, 1.5, 3.7, 6.9, 0.2, zinc)
  brickWall(k, s, last, end, { top: drum - 0.4, ops: [tall, oriel], seed: 31 }, (w) => {
    glassWall(k, tall.x - tall.w / 2, tall.x + tall.w / 2, tall.low, tall.top, {
      bay: 0.9,
      rails: [9.2, 10.6, 11.8],
      glass: 'glass:#566674',
      z: -0.17,
    })
    // Glass box standing out of the wall.
    k.box(oriel.x, 5.3, 0.17, 1.62, 3.32, 0.34, frame)
    sheet(k, oriel.x - 0.66, oriel.x + 0.66, 3.85, 6.75, 0.345, 'glass:#5b6b78')
    k.box(oriel.x, 4.55, 0.35, 1.4, 0.06, 0.04, frame)
    plate(k, w - 2.2, w, sill, head, 0.01, zinc, 0.7)
    lamp(k, 0.8, 3.1)
  })
  chords(
    k,
    p.west.slice(-4, -1),
    (w, i) => i === 1 && board(k, w / 2, 1.75, Math.min(0.8, w - 0.1), 1.25, 'Young Street')
  )
  const edge = [start, ...p.point, ...p.nose, ...p.west, end]
  roofEdge(k, edge, drum - 0.62, drum - 0.36, 0.22, zinc)
  roofEdge(k, edge, drum - 0.34, drum, 0.6)
  deck(k, edge, drum - 0.02, felt)
  // Side above the lower roofs.
  onEdge(k, end, start, (w) => plate(k, 0, w, eave - 0.3, drum - 0.03, 0, zinc, 0.6))
}

/** Two drums to Sturton Street with the entrance between them. */
function eastDrums(k: Kit, s: Site, p: Range) {
  const big: Vec2[] = [p.p[7], p.p[8], ...p.south, ...p.southEnd],
    little: Vec2[] = [p.lobby[2], ...p.north, ...p.northEnd]
  const top = flat - 0.3
  brickCurve(k, s, big, 7.72)
  chords(k, big, (w, i) => {
    const glazed = i > 2 && i < big.length - 2
    if (glazed) glassWall(k, 0, w, 7.72, 9.25, { bay: 1, glass: 'glass:#5a6976' })
    else plate(k, 0, w, 7.72, 9.25, 0, zinc)
    k.box(w / 2, 7.74, 0.02, w + 0.03, 0.07, 0.3, slab)
    plate(k, 0, w, 9.25, top, 0.005, zinc)
  })
  brickCurve(k, s, little, 7.9)
  chords(k, little, (w, i) => {
    glassWall(k, 0, w, 7.9, 9.35, { bay: 1, rails: i % 2 ? [8.9] : [], glass: 'glass:#5a6976' })
    k.box(w / 2, 7.92, 0.02, w + 0.03, 0.07, 0.3, slab)
  })
  // The metal box and the roof over the north drum keep the square corner that the brick rounds off.
  const square: Vec2[] = [p.lobby[2], p.p[12], p.front[0], inWall(p.front[0], p.front[1], 3.5)]
  chords(k, square, (w) => plate(k, 0, w, 9.35, top, 0.005, zinc))
  deck(k, [...square, inWall(p.front[0], p.front[1], 3.5, 3)], 9.36, '#3c3f43', true)
  chords(k, p.north.slice(1, 4), (w, i) => i === 1 && board(k, w / 2, 3.1, 0.62, 0.82))
  chords(
    k,
    p.southEnd.slice(-3, -1),
    (w, i) => i === 1 && board(k, w / 2, 2.05, Math.min(0.78, w - 0.06), 0.95)
  )
  chords(k, p.south.slice(-3, -1), (w, i) => i === 1 && lamp(k, w / 2, 3.4))
  const [a, b] = [p.southEnd[p.southEnd.length - 1], p.lobby[0]]
  // Grey metal wall with a door, then the glass of the entrance.
  onEdge(k, a, b, (w) => {
    const foot = s.foot(a, b),
      step = s.grade(...inWall(a, b, w / 2, -0.4)) + 0.02
    plate(k, 0, w, foot, top + 0.3, 0, '#4d5054', 1)
    for (const y of [3.5, 6.6]) sheet(k, 0, w, y - 0.012, y + 0.012, 0.006, '#33363a')
    k.box(0.85, step + 1.1, 0.02, 1.1, 2.2, 0.05, '#23262c')
    k.box(1.25, step + 1.05, 0.06, 0.04, 0.5, 0.04, '#b5b9bb')
    for (const y of [1.4, 4.4, 7.4]) {
      k.box(w - 0.72, y, 0.01, 0.42, 1.3, 0.05, frame)
      sheet(k, w - 0.86, w - 0.58, y - 0.55, y + 0.55, 0.04, 'glass:#3d4853')
    }
  })
  onEdge(k, b, p.lobby[1], (w) => {
    const foot = s.foot(b, p.lobby[1]),
      step = s.grade(...inWall(b, p.lobby[1], w / 2, -0.4))
    glassWall(k, 0, w, step + 2.5, top + 0.3, {
      bay: 0.75,
      rails: [3.7, 5.4, 6.4, 8.1],
      bands: [[5.45, 6.35, '#26292d']],
      z: -0.05,
    })
    glassWall(k, 0, w, foot, step + 2.5, { bay: 0.7, z: -0.05, glass: 'glass:#27313b' })
    for (const x of [-0.09, 0.09])
      k.rod(w / 2 + x, step + 0.75, 0.07, w / 2 + x, step + 1.35, 0.07, 0.016, '#b5b9bb', 6)
    for (const x of [w * 0.27, w * 0.74]) sheet(k, x - 0.1, x + 0.1, step + 1.35, step + 1.65, 0.012, '#e3e6e2')
  })
  brickWall(k, s, p.lobby[1], p.lobby[2], { top: top + 0.3, seed: 41 })
  onEdge(k, p.lobby[1], p.lobby[2], (w) => plate(k, 0, w, 7.9, top + 0.3, 0.012, zinc))
  for (const line of [big, square]) {
    roofEdge(k, line, top - 0.02, top + 0.2, 0.3, zinc)
    roofEdge(k, line, top + 0.22, top + 0.55, 0.72)
  }
  const n = (s1: number, t: number) => inWall(p.front[0], p.front[1], s1, t)
  const roof = [...big, p.lobby[0], ...square, n(3.6, 0), n(3.6, 9.4), n(5.7, 9.4)]
  deck(k, roof, top + 0.5, felt)
  // Ceiling of the recess.
  quad(
    k,
    '#3c3f43',
    lift(a, top + 0.28),
    lift(b, top + 0.28),
    lift(p.lobby[1], top + 0.28),
    lift(p.lobby[2], top + 0.28)
  )
  onEdge(k, n(5.7, 9.2), p.p[7], (w) => plate(k, 0, w, lowRoof - 0.1, top + 0.5, 0, zinc))
}

/** Glass and louvres to the court, and the brick walls east of them. */
function courtWalls(k: Kit, s: Site, p: Range) {
  const top = flat - 0.25,
    corners = p.p
  const brown: [number, number] = [8.15, top - 0.15]
  const dark: [number, number, string][] = [[6.05, 6.85, '#2b2e33']]
  // Over the lane, east of the drum.
  const lane = inWall(corners[0], corners[1], 9)
  brickWall(k, s, lane, corners[1], { top: 3.05, seed: 51 }, (w) => {
    glassWall(k, 0, w, 3.05, top, { rails: [4.6, 7.9], bands: dark, z: 0.02 })
    louvres(k, 0.1, w - 0.1, brown[0], brown[1], 0.36)
    louvrePosts(k, 0.1, w - 0.1, brown[0] - 0.2, brown[1], 0.36)
  })
  onEdge(k, corners[1], corners[2], (w) => {
    const foot = s.foot(corners[1], corners[2]),
      door = s.grade(...inWall(corners[1], corners[2], 5.2, -0.6))
    panel(k, 0, 2.6, foot, 2.55, 0.03, campusBrick)
    mottle(k, 2.6, -0.3, 2.5, [], 53, 4)
    k.box(1.3, 2.6, 0, 2.66, 0.08, 0.2, slab)
    glassWall(k, 0, w, foot, top, { rails: [2.6, 4.5, 7.9], bands: dark, z: -0.03 })
    // Revolving door in a dark drum.
    k.cyl(5.2, door + 1.15, 0.1, 1.12, 1.12, 2.3, 'glass:#2c353e', 14)
    for (let i = 0; i < 5; i++) {
      const t = (Math.PI * (i + 0.5)) / 5
      k.box(5.2 + 1.13 * Math.cos(t), door + 1.15, 0.1 + 1.13 * Math.sin(t), 0.05, 2.3, 0.05, frame)
    }
    k.cyl(5.2, door + 2.42, 0.1, 1.2, 1.2, 0.26, '#26292d', 14)
    louvres(k, 0.1, w - 0.2, brown[0], brown[1], 0.36)
    louvrePosts(k, 0.1, w - 0.2, brown[0] - 0.2, brown[1], 0.36)
  })
  const turn = p.court[0]
  brickWall(k, s, corners[2], turn, { top: 0.72, seed: 55 }, (w) => {
    const [l, r] = [0.05, w - 1.6]
    k.box(w / 2, 0.76, 0.03, w, 0.07, 0.24, '#b9b4a8')
    glassWall(k, 0, w - 1.6, 0.78, top, {
      rails: [2.75, 3.4, 6.85, 7.95],
      bands: [[6, 6.95, '#33363b']],
      z: -0.02,
    })
    // Pale blinds on the ground floor.
    const n = Math.round((w - 1.6) / 1.35)
    for (let i = 0; i < n; i++)
      if (i % 5 !== 2)
        sheet(
          k,
          0.08 + ((w - 1.6) * i) / n,
          ((w - 1.6) * (i + 1)) / n - 0.05,
          i % 3 ? 1.3 : 1.7,
          2.7,
          -0.008,
          '#c3cdbf'
        )
    for (let i = 0; i < 6; i++) k.box((l + r) / 2, 6.1 + i * 0.15, 0.03, r - l, 0.045, 0.06, '#4a4d52', 0.5)
    louvres(k, l, r, 3.25, 5.9)
    louvres(k, l, r, 8.1, top - 0.2)
    louvrePosts(k, l, r, 3, top + 0.05)
  })
  onEdge(k, corners[2], turn, (w) => k.at(w - 1.6, 0, 0, 0, () => panel(k, 0, 1.6, 0.8, top, 0, campusBrick)))
  brickCurve(k, s, p.court, top)
  const slit = opening(1.75, 1.15, 3.7, 6.4, 0.2)
  brickWall(
    k,
    s,
    p.court[p.court.length - 1],
    p.gate[2],
    { top, ops: [slit, opening(1.75, 1.15, 7.2, 8.7, 0.2)], seed: 57 },
    () => {
      darkWindow(k, slit, { transom: 5.6 })
      darkWindow(k, opening(1.75, 1.15, 7.2, 8.7, 0.2))
    }
  )
  // East of the passage: the plant room and the stores, with windows over them.
  const east = p.gate[3],
    bend = p.step[0]
  const upper = [2.2, 5.2, 8.2].flatMap((x) => [opening(x, 1.7, 3.7, 5.3, 0.16), opening(x, 1.7, 7, 8.6, 0.16)])
  const doors = opening(5.4, 3.4, 0.02 + s.foot(east, bend) + 0.2, 2.5, 0.12)
  brickWall(k, s, east, bend, { top, ops: [...upper, doors], seed: 59 }, () => {
    upper.forEach((o) => darkWindow(k, o, { parts: 2, transom: o.low + 0.45 }))
    sheet(k, doors.x - 1.7, doors.x + 1.7, doors.low, doors.top, -0.1, '#3c4045')
    for (let i = 0; i < 14; i++)
      k.box(doors.x, doors.low + 0.1 + i * 0.16, -0.08, 3.3, 0.05, 0.05, '#4c5157', 0.5)
    for (const x of [-1.68, 0, 1.68])
      k.box(doors.x + x, (doors.low + doors.top) / 2, -0.06, 0.08, doors.top - doors.low, 0.09, frame)
  })
  brickCurve(k, s, p.step, top)
  brickWall(k, s, p.step[p.step.length - 1], corners[6], { top, seed: 61 })
  const ribbon = opening(13.4, 22.5, 0.75, 2.35, 0.2),
    first = opening(11.4, 17.6, 4, 5.65, 0.2)
  brickWall(k, s, corners[6], corners[7], { top: lowRoof - 0.1, ops: [ribbon, first], seed: 63 }, () => {
    for (const o of [ribbon, first])
      glassWall(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, { z: -0.17, rails: [o.low + 0.45] })
    louvres(k, first.x - first.w / 2, first.x + first.w / 2, 3.9, 5.75, 0.3)
    louvrePosts(k, first.x - first.w / 2, first.x + first.w / 2, 3.8, 5.85, 0.3)
  })
}

/** Metal roofs: a steep fall to New Street, a long one to the south, and flat roofs beyond it. */
function roofs(k: Kit, s: Site, p: Range) {
  const [a, b, c, d] = p.front,
    n = (at: number, t: number) => inWall(a, b, at, t)
  const start = -1.55,
    drop = 36.4,
    nodes: Vec2[] = [n(start, 0), n(3.5, 0), n(drop, 0), b, c, inWall(c, d, 24.4)]
  const row = (t: number, y: number) => inset(nodes, t).map((q): Point => lift(q, y))
  const lines = [
    row(-0.08, eave + 0.04),
    row(3.2, 10.65),
    row(5, ridge),
    row(9.2, 11.4),
    row(11.4, flat + 0.05),
  ]
  const seam = (from: Point, to: Point) =>
    k.rod(from[0], from[1] + 0.02, from[2], to[0], to[1] + 0.02, to[2], 0.022, dim(felt, 0.8), 4)
  for (let i = 1; i < nodes.length; i++)
    for (let j = 1; j < lines.length; j++) {
      if ((j === 1 && i === 1) || (j === 4 && i < 3)) continue
      const [q, r] = [lines[j - 1], lines[j]]
      quad(k, j === 2 ? zinc : felt, q[i - 1], q[i], r[i], r[i - 1])
      const count = Math.round(Math.hypot(q[i][0] - q[i - 1][0], q[i][2] - q[i - 1][2]) / 1.6)
      const mix = (u: Point, v: Point, t: number) => u.map((e, m) => e + (v[m] - e) * t) as Point
      if (j > 1)
        for (let m = 1; m < count; m++) seam(mix(q[i - 1], q[i], m / count), mix(r[i - 1], r[i], m / count))
    }
  // Ends and edges of the high roof.
  const line = (t: number) => inset(nodes, t)
  quad(k, zinc, lift(line(3.2)[0], flat), lift(line(3.2)[1], flat), lines[1][1], lines[1][0])
  k.tri(lines[3][2], lift(line(9.2)[2], flat), lines[4][2], zinc)
  const south = [n(drop, 9.2), n(5.4, 9.2)] as const
  onEdge(k, south[0], south[1], (w) => {
    plate(k, 0, w, lowRoof - 0.1, 11.3, 0, zinc, 1.2)
    glassWall(k, 2.6, w - 0.4, 7.5, 10.6, { z: 0.02, rails: [9.6] })
    louvres(k, 2.6, w - 0.4, 7.6, 10.7, 0.4)
    louvrePosts(k, 2.6, w - 0.4, 7.1, 11.1, 0.4)
  })
  roofEdge(k, [south[0], n(start, 9.2)], 11.2, 11.42, 0.5)
  // Glazed gable over the entrance on Sturton Street.
  const wallAt = -0.85
  onEdge(k, n(wallAt, 9.2), n(wallAt, 3), (w) => {
    gable(
      k,
      [
        [0, flat],
        [w, flat],
        [w - 0.2, 10.65],
        [w - 2, ridge],
        [0, 11.4],
      ],
      0,
      zincCoat
    )
    const glass: Point[] = [
      [0.5, 10.85, 0.02],
      [w - 0.75, 10.85, 0.02],
      [w - 2, 12.25, 0.02],
      [0.5, 11.25, 0.02],
    ]
    quad(k, 'glass:#6d7f8d', glass[0], glass[1], glass[2], glass[3])
    const upper = (x: number) =>
      x < w - 2 ? 11.25 + (x - 0.5) / (w - 2.5) : 12.25 - ((x - w + 2) * 1.4) / 1.25
    for (const x of [0.5, 1.7, 2.9, 4.1, w - 1.35]) {
      const y = upper(x)
      k.box(x, (10.85 + y) / 2, 0.05, 0.07, y - 10.85, 0.09, frame)
    }
    k.box((w - 0.25) / 2, 10.85, 0.05, w - 1.2, 0.08, 0.1, frame)
  })
  for (const [from, to] of [
    [lines[1][0], lines[2][0]],
    [lines[2][0], lines[3][0]],
  ])
    for (const [y, r, tint] of [
      [-0.12, 0.13, slab],
      [-0.33, 0.09, zinc],
    ] as const)
      k.rod(from[0], from[1] + y, from[2], to[0], to[1] + y, to[2], r, tint, 4)
  const under = (j: number) => inset([n(wallAt, 0), n(0, 0)], [3.2, 5, 9.2][j])[0]
  for (const j of [0, 1]) {
    const [y, Y] = [
      [10.63, ridge - 0.02],
      [ridge - 0.02, 11.38],
    ][j]
    quad(k, '#3c3f43', [lines[j + 1][0][0], y, lines[j + 1][0][2]], lift(under(j), y), lift(under(j + 1), Y), [
      lines[j + 2][0][0],
      Y,
      lines[j + 2][0][2],
    ])
  }
  // Flat roofs over the court side.
  const q = p.p,
    lane = inWall(q[0], q[1], 9)
  const wallsLine: Vec2[] = [lane, q[1], q[2], ...p.court, p.gate[2], p.gate[3], ...p.step, q[6]]
  deck(k, [...wallsLine, line(9.2)[2], line(11.4)[2], line(11.4)[3], line(11.4)[4], line(11.4)[5]], flat, felt)
  roofEdge(k, wallsLine, flat - 0.28, flat + 0.12, 0.52)
  deck(k, [q[6], q[7], n(5.7, 9.2), n(34, 9.2)], lowRoof, felt)
  roofEdge(k, [q[6], q[7]], lowRoof - 0.12, lowRoof + 0.14, 0.26)
  // Rooflight boxes and plant on the flat roof.
  for (const [at, t] of [
    [3, 14.2],
    [12, 15.4],
    [20, 15.2],
  ]) {
    const [x, z] = inWall(c, d, at, t)
    k.box(x, flat + 0.35, z, 2.2, 0.7, 1.6, '#8b8f93', 0, 0.63)
  }
}

export function paintRange(k: Kit, site: Feature) {
  if (!plan) return false
  const s = mapSite(k, site)
  streetWalls(k, s, plan)
  way(k, s, plan)
  westDrum(k, s, plan)
  eastDrums(k, s, plan)
  courtWalls(k, s, plan)
  roofs(k, s, plan)
  return true
}
