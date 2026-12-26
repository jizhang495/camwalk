import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { archBricks, downpipe, ground, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { schoolCourt as plan } from '../regional/catharinePlan'
import { onEdge, onFront, passage, type Site } from '../regional/gwydirParts'
import { coat, dim, flat, sheet, type Point } from '../regional/homeFinish'
import {
  black,
  blueDoor,
  buff,
  cornice,
  crestTiles,
  eaves,
  eavesLine,
  gutterLine,
  plastic,
  red,
  redCourses,
  redStack,
  sillStone,
  slates,
  wallBands,
  white,
  window,
} from '../regional/schoolCourtParts'
import type { BuildingDetail } from './types'

// The street range of School Court, sheltered flats of buff brick with red
// courses. A canted corner under a hipped roof breaks out of the front, and a
// brick arch leads to the court.
// The sources are named in schoolCourtParts.ts. They show the front from the
// canted corner to the south end. The heights and the plan of the low wing
// follow the 2019 survey, and the walls to the court repeat the entrance that
// the council's picture shows.
const { wide, link, linkTo, corner, front, back, lean, wing, arch } = plan
const ridge = 7.2,
  ridgeAt = 2.3,
  tall = 5.1,
  apex: Vec2 = [5.7, 0.3],
  apexTop = 6.9
/** Local points are given as u, v and height. */
const at = ([u, v]: Vec2, y: number): Point => [u, y, -v]
const p = ([u, v]: Vec2): Vec2 => [u, -v]
const upper = (from: number, to: number): Item => window(from, to, 3.48, 4.58)
const lower = (from: number, to: number): Item => window(from, to, 0.94, 2.25)

function cantedCorner(k: Kit, s: Site) {
  const [a, b, c] = corner
  const span: Vec2 = [0.95, b[0] - a[0]],
    splay = 1.28
  const pair = (
    low: number,
    top: number,
    from: number,
    to: number,
    panes: Parameters<typeof plastic>[6]
  ): Item => ({
    from,
    to,
    low,
    top,
    deep: 0.06,
    paint: (k) => {
      plastic(k, from, to, low, top, -0.06, panes)
      sillStone(k, from - (from ? 0.07 : 0.03), to + (from ? 0.03 : 0.07), low, 0.06)
      if (top < 3) soldiers(k, from - (from ? 0.05 : 0), to + (from ? 0 : 0.05), top, red)
    },
  })
  // North side, over the low roof beside it.
  side(k, s, [a[0], -0.9], p(a), { tops: eaves, bands: wallBands, phase: 3 }, (w) => {
    onLow(w)
    k.at(1.4, 0, 0, 0, () => cornice(k, w - 1.4))
  })
  function onLow(w: number) {
    k.at(1.4, 0, 0, 0, () => redCourses(k, w - 1.4))
  }
  side(
    k,
    s,
    p(a),
    p(b),
    {
      tops: eaves,
      bands: wallBands,
      items: [
        pair(0.94, 2.25, ...span, [{ wide: 1 }, { wide: 1 }]),
        pair(3.48, 4.58, ...span, [{ wide: 1 }, { wide: 1 }]),
      ],
    },
    (w) => {
      redCourses(k, w, [[span[0] - 0.05, w]])
      cornice(k, w)
      downpipe(k, 0.12, s.grade(a[0] + 0.12, -a[1] + 0.1), gutterLine, 0.07, black)
    }
  )
  side(
    k,
    s,
    p(b),
    p(c),
    {
      tops: eaves,
      bands: wallBands,
      items: [
        pair(0.94, 2.25, 0, splay, [{ wide: 0.02 }, { wide: 1, over: 0.68 }]),
        pair(3.48, 4.58, 0, splay, [{ wide: 0.02 }, { wide: 1, over: 0.68 }]),
      ],
    },
    (w) => {
      redCourses(k, w, [[0, splay + 0.05]])
      cornice(k, w)
    }
  )
  // White post where the two halves of each window meet.
  for (const [low, top] of [
    [0.94, 2.25],
    [3.48, 4.58],
  ])
    k.box(b[0] - 0.02, (low + top) / 2, -b[1] - 0.035, 0.13, top - low, 0.13, white, 0, 0.44)
  // Low timber planter with pink flowers.
  const {
    at: [x, v],
    turn,
  } = plan.planter
  k.at(x, s.grade(x, -v), -v, turn, () => {
    for (const t of [-1, 1]) {
      for (const h of [0.09, 0.24]) k.box(0, h, t * 0.24, 1.5, 0.07, 0.03, '#c49a63')
      for (const h of [0.09, 0.24]) k.box(t * 0.75, h, 0, 0.03, 0.07, 0.5, '#b98f59')
      for (const e of [-0.73, 0, 0.73]) k.box(e, 0.15, t * 0.24, 0.05, 0.3, 0.05, '#cda56e')
    }
    k.box(0, 0.06, 0, 1.44, 0.1, 0.44, '#4b3a2b')
    const leaf = foliage('#5e7a45')
    leafyShrub(k, [-0.18, 0.08, 0], 0.42, 0.5, leaf, { cards: 26, sides: 6 })
    leafyShrub(k, [0.42, 0.08, 0], 0.3, 0.4, leaf, { seed: 3, cards: 18, sides: 5 })
    for (let i = 0; i < 16; i++) {
      const a = i * 2.4,
        r = 0.06 + (i % 4) * 0.055
      k.ball(
        -0.12 + r * Math.cos(a),
        0.44 - (i % 3) * 0.07,
        r * Math.sin(a),
        0.06,
        0.045,
        0.06,
        i % 3 ? '#cf4b86' : '#dd6f9f'
      )
    }
  })
}

/** One-storey link to the north, with the wall of the upper floor behind its roof. */
function northLink(k: Kit, s: Site) {
  const low = 2.75,
    top = 3.56,
    to = 0.9
  side(k, s, [0, -link], [linkTo, -link], { tops: low, bands: wallBands, items: [lower(1.3, 2.5)] }, (w) => {
    redCourses(k, w, [[1.26, 2.54]])
  })
  plane(
    k,
    s,
    slates,
    low,
    [-0.12, low - 0.13, 0.84],
    [linkTo, low - 0.13, 0.84],
    [linkTo, top, -to],
    [-0.12, top, -to]
  )
  eavesLine(k, [-0.12, -link], [linkTo, -link], low - 0.13)
  side(
    k,
    s,
    [0, -to],
    [linkTo, -to],
    {
      tops: tall,
      bands: wallBands,
      base: top - 0.1,
      items: [window(1.2, 2.5, 3.85, 4.58, [{ wide: 1 }, { wide: 1 }])],
    },
    (w) => {
      cornice(k, w)
      k.box(w / 2, top + 0.02, 0.02, w, 0.12, 0.05, '#8d9093')
    }
  )
  eavesLine(k, [0, -to], [linkTo, -to], tall - 0.17)
  // End wall beside no. 16. X runs from the back.
  side(k, s, [0, -back], [0, -to], {
    tops: [
      [0, eaves],
      [back - ridgeAt, ridge],
      [back - to, tall],
    ],
    bands: wallBands,
  })
  side(
    k,
    s,
    [0, -to],
    [0, -link],
    {
      tops: [
        [0, top],
        [to - link, low],
      ],
      bands: wallBands,
    },
    (w) => redCourses(k, w)
  )
}

function mainFront(k: Kit, s: Site) {
  const from = corner[2][0],
    x = (u: number) => u - from
  const [l, r] = [x(arch.from), x(arch.to)]
  const way: Item = {
    from: l,
    to: r,
    top: 2.28,
    deep: 0.02,
    arch: 0.36,
    paint: (k, o) => archBricks(k, o, 0.36, red, 0.225),
  }
  side(
    k,
    s,
    [from, -front],
    [wide, -front],
    {
      tops: eaves,
      bands: wallBands,
      items: [
        way,
        upper(x(9.35), x(10.65)),
        lower(x(12.1), x(13.35)),
        upper(x(12.1), x(13.35)),
        lower(x(16), x(17.25)),
        upper(x(16), x(17.25)),
      ],
      phase: from,
    },
    (w) => {
      redCourses(
        k,
        w,
        [
          [x(12.06), x(13.39)],
          [x(15.96), x(17.29)],
        ],
        (l + r) / 2
      )
      cornice(k, w)
      downpipe(k, r + 0.2, s.grade(arch.to + 0.2, 0.7), gutterLine, 0.07, black)
    }
  )
  // Archway to the court, with a round lamp on its wall.
  passage(
    k,
    s,
    {
      x: 10,
      w: arch.to - arch.from,
      low: s.grade(10, 0.8) + 0.02,
      top: 2.3,
      deep: back,
      from: front,
    },
    buff,
    flat('flags:#a9a297')
  )
  k.at(arch.to - 0.02, 1.95, -1.4, -Math.PI / 2, () => {
    k.cyl(0, 0, 0.04, 0.13, 0.13, 0.07, '#e9e7dd', 14, Math.PI / 2)
  })
  // South end, with the long slope at the back.
  side(
    k,
    s,
    [wide, -front],
    [wide, -lean.to],
    {
      tops: [
        [0, eaves],
        [ridgeAt - front, ridge],
        [lean.to - front, 2.6],
      ],
      bands: wallBands,
    },
    (w) => {
      redCourses(k, w)
      const rake = (a: Vec2, b: Vec2) =>
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2 - 0.03,
          0.05,
          Math.hypot(b[0] - a[0], b[1] - a[1]),
          0.09,
          0.05,
          '#8f8b84',
          0,
          0,
          Math.atan2(b[1] - a[1], b[0] - a[0])
        )
      rake([-0.24, gutterLine], [ridgeAt - front, ridge])
      rake([ridgeAt - front, ridge], [lean.to - front + 0.2, 2.45])
    }
  )
}

/** Walls round the court, in the manner of the entrance on the council's picture. */
function courtSide(k: Kit, s: Site) {
  // Under the long slope.
  side(
    k,
    s,
    [wide, -lean.to],
    [lean.from, -lean.to],
    {
      tops: 2.6,
      bands: wallBands,
      items: [window(0.6, 1.5, 0.95, 2.1), blueDoor(2.4, 3.36), window(4.2, 5.1, 0.95, 2.1)],
    },
    (w) => redCourses(k, w, [[0.5, 5.2]])
  )
  eavesLine(k, [wide, -lean.to], [lean.from, -lean.to], 2.45, 0.2)
  side(k, s, [lean.from, -lean.to], [lean.from, -back], {
    tops: [
      [0, 2.6],
      [lean.to - back, eaves],
    ],
    bands: wallBands,
  })
  // Back of the two storeys, with the archway.
  const x = (u: number) => lean.from - u
  side(
    k,
    s,
    [lean.from, -back],
    [0, -back],
    {
      tops: eaves,
      bands: wallBands,
      items: [
        {
          from: x(arch.to),
          to: x(arch.from),
          // The paving runs through without a sill.
          low: s.grade(10, -back - 0.3) - 0.02,
          top: 2.28,
          deep: 0.02,
          arch: 0.36,
          paint: (k, o) => archBricks(k, o, 0.36, red, 0.225),
        },
        upper(x(10.6), x(9.4)),
        blueDoor(x(7.8), x(6.85)),
        upper(x(7.6), x(6.4)),
        window(x(2.9), x(1.7), 4.78 - 0.9, 4.58 + 0.2, [{ wide: 1 }]),
      ],
    },
    (w) => downpipe(k, 0.25, s.grade(12.3, -back - 0.1), gutterLine, 0.07, black)
  )
  eavesLine(k, [lean.from, -back], [0, -back], gutterLine, 0.22)
}

/** One-storey wing with its wider end. */
function lowWing(k: Kit, s: Site) {
  const { left, right, step, wide: far, end } = wing,
    low = 2.7
  const mid = (left + right) / 2,
    peak = 4.6,
    mid2 = (left + far) / 2,
    peak2 = 5.25
  side(
    k,
    s,
    [right, -back],
    [right, -step],
    {
      tops: low,
      bands: wallBands,
      items: [
        window(1.1, 1.75, 0.95, 2.1, [{ wide: 1 }]),
        blueDoor(2.5, 3.45),
        window(4.7, 5.9, 0.95, 2.1),
        window(7.2, 8.4, 0.95, 2.1),
      ],
    },
    (w) => redCourses(k, w, [[1, 8.5]])
  )
  eavesLine(k, [right, -back], [right, -step], low - 0.13, 0.2)
  const gable = (w: number, top: number): Vec2[] => [
    [0, low],
    [w / 2, top],
    [w, low],
  ]
  side(k, s, [left, -step], [far, -step], { tops: gable(far - left, peak2), bands: wallBands })
  side(
    k,
    s,
    [far, -step],
    [far, -end],
    { tops: low, bands: wallBands, items: [window(1.2, 2.4, 0.95, 2.1), window(4.6, 5.8, 0.95, 2.1)] },
    (w) => redCourses(k, w, [[1.1, 5.9]])
  )
  eavesLine(k, [far, -step], [far, -end], low - 0.13, 0.2)
  side(
    k,
    s,
    [far, -end],
    [left, -end],
    {
      tops: gable(far - left, peak2),
      bands: wallBands,
      items: [window(2.4, 3.9, 0.95, 2.1), blueDoor(4.9, 5.85)],
    },
    (w) => redCourses(k, w, [[2.3, 6.4]])
  )
  side(k, s, [left, -end], [left, -back], {
    tops: low,
    bands: wallBands,
    items: [window(2, 3.2, 0.95, 2.1), window(8.6, 9.8, 0.95, 2.1), window(12.6, 13.8, 0.95, 2.1)],
  })
  eavesLine(k, [left, -end], [left, -back], low - 0.13, 0.2)
  const roof = (l: number, r: number, m: number, top: number, from: number, to: number) => {
    const drop = (0.2 * (top - low)) / (m - l)
    for (const [e, t] of [
      [l, -1],
      [r, 1],
    ])
      plane(
        k,
        s,
        slates,
        low,
        [e + t * 0.2, low - drop, -from],
        [m, top, -from],
        [m, top, -to],
        [e + t * 0.2, low - drop, -to]
      )
    crestTiles(k, [m, top, -from], [m, top, -to])
  }
  roof(left, right, mid, peak, back, step)
  roof(left, far, mid2, peak2, step - 0.1, end + 0.15)
}

function roofs(k: Kit, s: Site) {
  const [A, B, C] = corner,
    R = at([apex[0], -apex[1]], apexTop)
  const e = gutterLine,
    grow = (apexTop - e) / (apexTop - eaves)
  const out = ([u, v]: Vec2): Point => at([apex[0] + (u - apex[0]) * grow, -apex[1] + (v + apex[1]) * grow], e)
  const steep = (ridge - tall) / (ridgeAt - 0.9),
    main = (ridge - eaves) / (ridgeAt - front)
  const meetLink = at([apex[0], 0.9 + (apexTop - tall) / steep], apexTop),
    meetMain = at([apex[0], front + (apexTop - eaves) / main], apexTop)
  const crossing: Point = [C[0], e, -front + (eaves - e) / main]
  // Roof over the canted corner.
  const [a, b, c] = [out(A), out(B), at(C, eaves)]
  plane(k, s, slates, eaves, a, b, R)
  plane(k, s, slates, eaves, b, crossing, c, R)
  plane(k, s, slates, eaves, c, meetMain, R)
  plane(k, s, slates, eaves, [a[0], e, -0.9], a, R, meetLink, [linkTo, eaves, -0.9])
  // Long front slope and the steep one behind the link.
  const [n, t] = [-0.12, wide + 0.12]
  plane(
    k,
    s,
    slates,
    eaves,
    crossing,
    [t, e, crossing[2]],
    [t, ridge, -ridgeAt],
    [apex[0], ridge, -ridgeAt],
    meetMain,
    c
  )
  plane(
    k,
    s,
    slates,
    tall,
    [n, tall - 0.2, -0.76],
    [linkTo, tall - 0.2, -0.76],
    meetLink,
    [apex[0], ridge, -ridgeAt],
    [n, ridge, -ridgeAt]
  )
  // The back falls at one slope as far as the low rooms.
  const fall = (ridge - 2.6) / (lean.to - ridgeAt),
    down = (v: number) => ridge - fall * (v - ridgeAt)
  plane(
    k,
    s,
    slates,
    eaves,
    [lean.from, ridge, -ridgeAt],
    [n, ridge, -ridgeAt],
    [n, down(back + 0.22), -back - 0.22],
    [lean.from, down(back + 0.22), -back - 0.22]
  )
  plane(
    k,
    s,
    slates,
    2.6,
    [t, ridge, -ridgeAt],
    [lean.from - 0.1, ridge, -ridgeAt],
    [lean.from - 0.1, down(lean.to + 0.2), -lean.to - 0.2],
    [t, down(lean.to + 0.2), -lean.to - 0.2]
  )
  crestTiles(k, [n, ridge, -ridgeAt], [t, ridge, -ridgeAt])
  crestTiles(k, b, R)
  crestTiles(k, a, R)
  crestTiles(k, R, meetMain)
  // Gutters of the canted corner and of the front.
  const line = (p: Point, q: Point) =>
    onEdge(k, [p[0], p[2]], [q[0], q[2]], (w) => {
      k.box(w / 2, e - 0.03, -0.12, w + 0.04, 0.16, 0.2, white)
      k.box(w / 2, e + 0.02, 0.015, w + 0.06, 0.1, 0.11, black)
    })
  line([a[0], e, -0.9], a)
  line(a, b)
  line(b, crossing)
  line(crossing, [t, e, crossing[2]])
  redStack(k, { x: 9, z: -1.65, wide: 0.62, long: 1.5, low: 5.4, top: 8.25, pots: 3 })
  k.box(9, 6.72, -1.65, 0.7, 0.05, 1.58, '#8d9093', Math.atan(main))
  redStack(k, { x: 17.3, z: -2.6, wide: 0.62, long: 1.1, low: 6.4, top: 8.15, pots: 2 })
}

/** Paving, the planted strip along the front and the gate beside no. 12. */
function pavement(k: Kit, s: Site) {
  const tarmac = 'asphalt:#8b8986'
  ground(k, 0.012, tarmac, [-0.4, -link], [linkTo, -link], [linkTo, 2.9], [-0.4, 2.9])
  ground(k, 0.012, tarmac, [linkTo, 2], [corner[1][0], 2], [corner[1][0], 2.9], [linkTo, 2.9])
  ground(
    k,
    0.012,
    tarmac,
    [corner[1][0], 2],
    [corner[2][0], 0.55],
    [wide + 0.2, 0.55],
    [wide + 0.2, 2.9],
    [corner[1][0], 2.9]
  )
  const bed: Vec2[] = [
    [11.75, 0.55],
    [18.35, 0.55],
    [18.35, 2.3],
    [11.75, 2.3],
  ]
  ground(k, 0.03, 'soil:#5b4a3a', ...bed)
  const greens = ['#5a7543', '#6b824c', '#4e6a3e', '#7a8b57'].map(foliage)
  for (let i = 0; i < 11; i++)
    for (const j of [0, 1]) {
      const u = 12.1 + i * 0.59 + j * 0.2,
        z = 0.98 + j * 0.8,
        size = 0.62 + ((i * 7 + j * 3) % 5) * 0.09
      leafyShrub(k, [u, s.grade(u, z), z], size, 0.82, greens[(i + 2 * j) % 4], {
        seed: i * 3 + j,
        cards: 34,
        sides: 6,
      })
    }
  for (const [a, b] of [
    [bed[3], bed[2]],
    [bed[0], bed[3]],
  ])
    terrain(k, () =>
      k.box(
        (a[0] + b[0]) / 2,
        0.06,
        (a[1] + b[1]) / 2,
        Math.max(0.09, Math.abs(b[0] - a[0])),
        0.12,
        Math.max(0.09, Math.abs(b[1] - a[1])),
        '#a49d8f'
      )
    )
  // Brick pier with a red coping, and an iron gate to the way beside no. 12.
  const [post, v] = plan.pier.at,
    half = plan.pier.wide / 2,
    z = -v,
    foot = s.grade(post, z)
  k.at(post, foot, z, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        side(k, { ...s, foot: () => -0.1 }, [-half, half], [half, half], {
          tops: 1.35,
          bands: [[99, coat('brick:#b3835f')]],
        })
      })
    k.box(0, 1.39, 0, 0.4, 0.09, 0.4, dim('#a4563f', 0.95))
  })
  const [l, r] = plan.gate.map(([u]) => u)
  for (const h of [0.15, 1.02]) k.box((l + r) / 2, foot + h, z, r - l, 0.04, 0.03, black)
  for (let i = 0; i <= 5; i++) k.cyl(l + ((r - l) * i) / 5, foot + 0.6, z, 0.011, 0.011, 1.02, black, 5)
}

export default {
  id: 'w133758816',
  name: 'School Court',
  view: [1911.1, 646.9, 1919.4, 645.2, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      northLink(k, s)
      cantedCorner(k, s)
      mainFront(k, s)
      courtSide(k, s)
      lowWing(k, s)
      roofs(k, s)
      pavement(k, s)
    })
    return true
  },
} satisfies BuildingDetail
