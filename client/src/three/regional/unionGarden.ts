import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foil, trefoilHead } from './johnsChapelStone'
import {
  gateway,
  great,
  hall,
  pavilionBay,
  pavilionLength,
  place,
  recess,
  wingBay,
  wingLength,
  type Bay,
} from './unionPlan'
import {
  apron,
  archLine,
  bands,
  belt,
  black,
  both,
  buttress,
  canted,
  cantedLine,
  coping,
  cornice,
  downpipe,
  face,
  finial,
  flat,
  hole,
  iron,
  lid,
  lightHole,
  lights,
  lined,
  moulding,
  newTile,
  on,
  plinth,
  quad,
  rect,
  red,
  reveal,
  roof,
  sash,
  shaft,
  skirt,
  soot,
  sooty,
  stage,
  stone,
  stoneTile,
  voussoirs,
  worn,
  type Arch,
  type Band,
  type Lights,
  type Point,
} from './unionWork'

// Garden front of the Cambridge Union. Alfred Waterhouse built the two gables,
// the long range and the pavilion in 1866. The wing on the left is of 1885.
// Levels and rhythm follow the frontal view of 19 March 2016 and the oblique
// ones of 22 August 2015 and 10 May 2025, scaled on the ridges of the survey.
export type Foot = (a: Vec2, b: Vec2) => number
const oak = 'matte:#8a6a42',
  leads = 'leaded:#7b838a',
  hollow = 'portland:#6b6457'
const sillBand = lined(1.06, 1.3),
  lintelBand = lined(4.05, 4.32),
  floorBand = lined(5.72, 5.98),
  headBand = lined(8.45, 8.75)

/** Shoulder stones of a gable. */
function kneelers(k: Kit, w: number, y: number) {
  for (const s of both) {
    const x = w / 2 + s * (w / 2 - 0.27)
    k.box(x, y + 0.02, 0.0, 0.54, 0.34, 0.07, stone)
    k.box(x + s * 0.12, y - 0.31, 0.0, 0.3, 0.32, 0.07, stone)
    k.box(w / 2 + s * (w / 2 + 0.06), y - 0.1, 0, 0.16, 0.36, 0.4, stone)
  }
}

export function gardenFront(k: Kit, foot: Foot) {
  longRange(k, foot)
  entrance(k, foot)
  greatGable(k, foot)
}

const pairs = [1.5, 4.6, 7.8],
  piers = [3.05, 6.2]
function longRange(k: Kit, foot: Foot) {
  const w = recess.end,
    at = (d: number): [Vec2, Vec2] => [place(hall, 0, d), place(hall, w, d)]
  on(k, ...at(recess.upper), () => {
    const list = pairs.map(
        (x): Lights => ({ x, low: 5.98, high: 8.25, w: 0.82, gap: 0.3, tint: 'portland:#b9ad97', blind: 0.3 })
      ),
      ring = rect(0, w, 5.2, 9.3),
      holes = list.map(lightHole)
    face(k, ring, holes, red)
    bands(k, ring, holes, [...floorBand, ...headBand])
    for (const o of list) lights(k, o)
    for (const x of piers) {
      buttress(
        k,
        x,
        0.72,
        [
          [5, 0.6],
          [6.9, 0.32],
        ],
        8.5
      )
      k.box(x, 5.85, 0.3, 0.76, 0.24, 0.66, stone)
    }
    cornice(k, 0, w, 9.2)
  })
  on(k, ...at(recess.lower), () => {
    const list = pairs.map(
        (x): Lights => ({
          x: x - 0.05,
          low: 1.36,
          high: 3.72,
          w: 0.84,
          gap: 0.42,
          tint: sooty,
          column: true,
        })
      ),
      base = foot(...at(recess.lower)),
      ring = rect(-0.18, w, base, 4.6),
      holes = list.map(lightHole)
    face(k, ring, holes, red)
    bands(k, ring, holes, [...sillBand, ...lintelBand])
    for (const o of list) lights(k, o)
    for (const x of piers) {
      buttress(
        k,
        x,
        0.78,
        [
          [base, 0.5],
          [2.45, 0.32],
        ],
        4.02
      )
      k.box(x, 1.18, 0.25, 0.82, 0.24, 0.56, stone)
    }
    plinth(k, -0.1, w, base)
    cornice(k, -0.18, w, 4.6)
    downpipe(k, 0.12, base, 4.5, 0.14)
    // Tiled pent roof over the ground floor.
    roof(
      k,
      [
        [-0.2, 4.68, 0.32],
        [w, 4.68, 0.32],
        [w, 5.62, -1.42],
        [0, 5.62, -1.42],
      ],
      newTile
    )
    for (const x of piers) k.box(x, 5.3, -0.75, 0.84, 0.1, 0.5, '#9a9da0', 0.5)
  })
}

const door: Arch = { x: 2.25, half: 0.81, foot: 0.5, spring: 2.4, rise: 1.5 },
  tall: Arch = { x: 2.25, half: 0.9, foot: 7.78, spring: 10.15, rise: 1.6 }
function entrance(k: Kit, foot: Foot) {
  const { from, to, front } = gateway,
    w = to - from,
    m = w / 2,
    a = place(hall, from, front),
    b = place(hall, to, front),
    base = foot(a, b),
    eave = 10.8,
    apex = 13.95
  on(k, a, b, () => {
    const ring: Vec2[] = [
        [0, base],
        [w, base],
        [w, eave],
        [m, apex],
        [0, eave],
      ],
      gate = hole(archLine({ ...door, foot: base }, 0.6)),
      high = hole(archLine(tall, 0.14)),
      seal = Array.from({ length: 24 }, (_, i): Vec2 => {
        const t = (i * Math.PI) / 12
        return [m + 0.92 * Math.cos(t), 6.25 + 0.92 * Math.sin(t)]
      })
    face(k, ring, [gate, high, seal], red)
    bands(
      k,
      ring,
      [hole(archLine({ ...door, foot: base }, 0.95)), hole(archLine(tall, 0.5)), seal],
      [
        ...sillBand,
        ...lined(4.12, 4.4),
        ...lined(6.12, 6.38),
        ...lined(7.5, 7.78),
        ...lined(10, 10.3),
        ...lined(12.35, 12.65),
      ]
    )
    // Door case: a pointed arch in five orders on short paired shafts.
    const spring = { ...door, foot: door.spring }
    moulding(
      k,
      [0.7, 0.56, 0.5, 0.36, 0.3, 0.14, 0.08, 0].map((g) => archLine(spring, g, 8)),
      [0.07, 0.07, -0.04, -0.06, -0.18, -0.2, -0.34, -0.42],
      [stone, worn, stone, worn, stone, worn, stone]
    )
    voussoirs(k, spring, 0.68, 1.0, [stone, red, stone, red, stone, red, stone, red])
    for (const s of both) {
      const [l, r] = [m + s * 0.81, m + s * 1.44].sort((p, q) => p - q)
      face(k, rect(l, r, 0.5, 2.4), [], stone)
      const u = m + s * 0.81
      quad(
        k,
        ...((s < 0
          ? [
              [u, 0.5, 0],
              [u, 0.5, -0.42],
              [u, 2.4, -0.42],
              [u, 2.4, 0],
            ]
          : [
              [u, 0.5, -0.42],
              [u, 0.5, 0],
              [u, 2.4, 0],
              [u, 2.4, -0.42],
            ]) as [Point, Point, Point, Point]),
        worn
      )
      k.box((l + r) / 2, 2.4, 0.06, 0.76, 0.1, 0.26, stone)
      k.box((l + r) / 2, 0.62, 0.08, 0.74, 0.26, 0.24, stone)
      k.box((l + r) / 2, 0.25, 0.1, 0.66, 0.52, 0.36, stone)
      for (const x of [-0.15, 0.15]) shaft(k, (l + r) / 2 + x, 0.09, 0.66, 2.36, 0.072)
    }
    // Oak leaves with long iron hinges.
    face(k, hole(archLine(door)), [], oak, -0.4)
    for (let i = -3; i <= 3; i++) {
      const x = m + i * 0.23,
        top = 3.75 - Math.abs(i) * 0.36
      k.box(x, (0.5 + top) / 2, -0.395, i ? 0.014 : 0.03, top - 0.5, 0.02, '#4c3921')
    }
    for (const s of both)
      for (const y of [1.0, 2.35]) {
        k.box(m + s * 0.45, y, -0.38, 0.68, 0.05, 0.02, iron)
        // Two scrolls curl back towards the frame.
        for (const v of both) {
          const curl = [0, 1, 2, 3, 4].map((i): Vec2 => {
            const t = (i / 4) * 2.6
            return [m + s * (0.42 + 0.17 * Math.sin(t)), y + v * (0.02 + 0.13 * (1 - Math.cos(t)))]
          })
          for (let i = 1; i < curl.length; i++) k.rod(...curl[i - 1], -0.38, ...curl[i], -0.38, 0.016, iron, 4)
        }
      }
    k.box(m, 0.47, -0.1, 1.62, 0.08, 0.66, worn)

    // Lantern on the point of the arch.
    k.box(m, 4.98, 0.17, 0.05, 0.05, 0.34, iron)
    k.cyl(m, 4.86, 0.3, 0.05, 0.17, 0.12, iron, 6)
    k.cyl(m, 4.64, 0.3, 0.14, 0.09, 0.32, 'glass:#8b8f86', 6)
    k.cyl(m, 4.47, 0.3, 0.1, 0.07, 0.04, iron, 6)

    roundel(k, m, 6.25)
    tallWindow(k)
    kneelers(k, w, eave)
    coping(k, 0, w, eave, apex, 0.02)
    finial(k, m, apex, 0.02, 1.35)
    for (const s of both) {
      const x = m + s * (m - 0.32)
      buttress(
        k,
        x,
        0.64,
        [
          [base, 0.5],
          [2.48, 0.32],
        ],
        4.1
      )
      k.box(x, 1.2, 0.25, 0.68, 0.24, 0.56, stone)
      k.box(x, 0.46, 0.26, 0.72, 0.12, 0.6, stone)
    }
    // Two small plates beside the door. The words are left out.
    k.box(w - 0.32, 1.25, 0.54, 0.36, 0.32, 0.02, '#6d5a3c')
  })
  // The returns to the range and to the great gable.
  on(k, place(hall, from, recess.lower + 1.4), a, (r) => {
    face(k, rect(0, r, base, eave), [], red)
    bands(k, rect(0, r, base, eave), [], [...lined(7.5, 7.78), ...lined(10, 10.3)])
  })
  on(k, b, place(hall, to, great.front), (r) => {
    const side = rect(0, r, base, eave)
    face(k, side, [], red)
    bands(k, side, [], [...lined(6.12, 6.38), ...lined(7.5, 7.78), ...lined(10, 10.3)])
    buttress(
      k,
      0.34,
      0.64,
      [
        [base, 0.72],
        [2.48, 0.42],
      ],
      4.1
    )
    k.box(0.34, 1.2, 0.35, 0.68, 0.24, 0.78, stone)
  })
}

/** Carved arms in a deep round frame. */
function roundel(k: Kit, x: number, y: number) {
  const n = 24,
    at = (r: number, i: number): Vec2 => {
      const t = (2 * Math.PI * (i % n)) / n
      return [x + r * Math.cos(t), y + r * Math.sin(t)]
    }
  const line = (r: number) => Array.from({ length: n + 1 }, (_, i) => at(r, n - i))
  moulding(k, [0.98, 0.78, 0.74, 0.68].map(line), [0.05, 0.05, -0.02, -0.16], [stone, stone, worn])
  face(k, line(0.68).slice(0, -1).reverse(), [], hollow, -0.16)
  // A ring of small cusps, then the shield with its cross and four lions.
  for (let i = 0; i < n; i += 2) {
    const [a, b, c] = [at(0.69, i), at(0.69, i + 1.6), at(0.56, i + 0.8)]
    k.tri([...a, -0.1], [...b, -0.1], [...c, -0.1], worn)
  }
  const shield: Vec2[] = [
    [x - 0.3, y + 0.32],
    [x - 0.29, y - 0.02],
    [x - 0.18, y - 0.27],
    [x, y - 0.42],
    [x + 0.18, y - 0.27],
    [x + 0.29, y - 0.02],
    [x + 0.3, y + 0.32],
  ]
  face(k, shield, [], sooty, -0.08)
  k.box(x, y - 0.03, -0.07, 0.13, 0.68, 0.05, stone)
  k.box(x, y + 0.04, -0.07, 0.58, 0.13, 0.05, stone)
  for (const s of both) {
    k.box(x + s * 0.18, y + 0.2, -0.07, 0.14, 0.09, 0.05, worn)
    k.box(x + s * 0.15, y - 0.13, -0.07, 0.12, 0.09, 0.05, worn)
  }
}

/** Two lights and a quatrefoil in plate tracery, glazed with plain leads. */
function tallWindow(k: Kit) {
  const { x, half, foot, spring } = tall,
    [z, glazed] = [-0.22, -0.3]
  moulding(
    k,
    [0.42, 0.28, 0.2, 0.14].map((g) => archLine({ ...tall, foot: spring }, g, 8)),
    [0.08, 0.08, 0.02, 0.01],
    [stone, worn, stone]
  )
  moulding(k, [archLine(tall, 0.14, 8), archLine(tall, 0, 8)], [0.01, z], stone)
  voussoirs(k, { ...tall, foot: spring }, 0.4, 0.74, [red, stone, red, red, stone, red, red, stone])
  const heads = both.map((s): Vec2[] => {
    const c = x + s * 0.44
    return hole([
      [c - 0.37, foot + 0.08],
      ...trefoilHead(c, spring - 0.12, 0.74, 0.72),
      [c + 0.37, foot + 0.08],
    ])
  })
  const eye = foil(x, 11.06, 0.42, 4, Math.PI / 2, 5)
  face(k, hole(archLine(tall)), [...heads, eye], stone, z)
  for (const ring of [...heads, eye]) reveal(k, ring, z, glazed, worn)
  flat(k, x - half, x + half, foot, 11.6, glazed, leads)
  for (const s of [-1, 0, 1]) shaft(k, x + s * 0.83, z + 0.07, foot, spring - 0.05, 0.05, stone, false)
  for (const s of both) k.box(x + s * (half + 0.22), spring - 0.04, 0.07, 0.2, 0.24, 0.16, worn)
  k.box(x, foot - 0.06, 0.06, 2.5, 0.11, 0.22, worn, 0.18)
}

function greatGable(k: Kit, foot: Foot) {
  const a = place(hall, great.from, great.front),
    b = place(hall, great.to, great.front),
    w = great.to - great.from,
    m = w / 2,
    base = foot(a, b),
    eave = 11.5,
    apex = 16.3
  on(k, a, b, () => {
    const ring: Vec2[] = [
        [0, base],
        [w, base],
        [w, eave],
        [m, apex],
        [0, eave],
      ],
      twins = both.map((s): Arch => ({ x: m + s * 0.52, half: 0.4, foot: 10.72, spring: 12.62, rise: 0.78 })),
      low = both.map(
        (s): Lights => ({
          x: m + s * 1.95,
          low: 1.42,
          high: 3.95,
          w: 1,
          n: 1,
          jamb: 0.06,
          head: 0.12,
          tint: worn,
          blind: s < 0 ? 0.35 : 0,
        })
      ),
      bay: Bay = { l: m - 1.68, r: m + 1.68, a: m - 0.98, b: m + 0.98, out: 0.88 },
      holes = [...twins.map((t) => hole(archLine(t, 0.1))), ...low.map(lightHole)]
    face(k, ring, holes, red)
    bands(
      k,
      ring,
      [
        ...holes,
        rect(bay.l, bay.r, 4.4, 10.6),
        rect(m - 1.15, m + 1.15, base, 4.4),
        rect(m - 1.06, m + 1.06, 10.6, 12.6),
      ],
      [
        ...sillBand,
        ...lined(4.02, 4.3),
        ...floorBand,
        ...lined(8.5, 8.78),
        ...lined(10.42, 10.7),
        ...lined(12.45, 12.75),
      ]
    )
    low.forEach((o) => lights(k, o))
    plinth(k, 0, w, base)
    kneelers(k, w, eave)
    coping(k, 0, w, eave, apex, 0.02)
    k.box(m, apex - 0.3, 0.02, 0.5, 0.4, 0.06, stone)
    k.cyl(m, apex + 0.2, 0.02, 0.05, 0.12, 0.22, worn, 6)

    for (const t of twins) {
      const s = Math.sign(t.x - m)
      moulding(
        k,
        [0.28, 0.1].map((g) => archLine({ ...t, foot: t.spring }, g)),
        [0.06, 0.06],
        stone
      )
      moulding(k, [archLine(t, 0.1), archLine(t, 0)], [0.05, -0.22], stone)
      voussoirs(k, { ...t, foot: t.spring }, 0.27, 0.52, [red, stone, red, red, stone], (x) => (x - m) * s > 0)
      // A carved head with a rosette fills each arch above the sash.
      face(k, hole(archLine({ ...t, foot: t.spring - 0.02 })), [], worn, -0.12)
      k.cyl(t.x, t.spring + 0.28, -0.11, 0.17, 0.17, 0.05, hollow, 12, Math.PI / 2)
      k.cyl(t.x, t.spring + 0.28, -0.09, 0.08, 0.1, 0.05, stone, 8, Math.PI / 2)
      sash(k, t.x, t.foot, 0.8, t.spring - t.foot, -0.2, 0.46, 0.5)
    }
    for (const s of [-1, 0, 1]) shaft(k, m + s * 1.0, 0.06, 10.74, 12.66, 0.085)
    k.box(m, 10.68, 0.1, 2.5, 0.12, 0.3, worn, 0.15)
    for (const s of both)
      [10.85, 11.65, 12.3].forEach((y, i) =>
        k.box(m + s * (1.16 + (i ? 0 : 0.08)), y, 0.0, i ? 0.24 : 0.4, 0.3, 0.05, stone)
      )

    // Oriel on a dark moulded corbel, over a shallow brick breast.
    const breast: Bay = { l: m - 1.22, r: m + 1.22, a: m - 0.95, b: m + 0.95, out: 0.34 }
    canted(k, breast, (v) => {
      face(k, rect(0, v, base, 4.25), [], red)
      bands(
        k,
        rect(0, v, base, 4.25),
        [],
        [
          [0.3, 0.375, black],
          [0.4, 0.52, stone],
          [1.15, 1.225, black],
        ]
      )
    })
    const small = cantedLine(breast, 0.06),
      wide = cantedLine(bay, 0.1),
      step = (f: number) => small.map(([x, z], i): Vec2 => [x + (wide[i][0] - x) * f, z + (wide[i][1] - z) * f])
    ;[
      [4.2, 0, 4.36, 0.1],
      [4.36, 0.02, 4.72, 0.4],
      [4.72, 0.46, 5.08, 0.72],
      [5.08, 0.8, 5.44, 1],
    ].forEach(([y, f, top, g], i) => {
      skirt(k, step(f), y, step(g), top, 'portland:#675d52')
      if (i) lid(k, step(f), y, 'portland:#544c43', true)
    })
    lid(k, step(1), 5.44, worn)
    apron(k, bay, 5.44, 6.02)
    stage(k, bay, [6.02, 8.8], [6.32, 8.45], [1.3, 0.6], 'portland:#cfc2a6', { rail: 0.52 })
    belt(k, bay, 6.02, 0.12, 0.12, stone)
    belt(k, bay, 8.72, 0.16, 0.2, worn)
    const cap = (f: number): Vec2[] => {
      const p = cantedLine(bay, 0.24),
        q: Vec2[] = [
          [m - 1.0, 0],
          [m - 0.86, 0.12],
          [m + 0.86, 0.12],
          [m + 1.0, 0],
        ]
      return p.map(([x, z], i): Vec2 => [x + (q[i][0] - x) * f, z + (q[i][1] - z) * f])
    }
    ;[0, 0.36, 0.7].forEach((f, i) => {
      const [y, top] = [8.88 + i * 0.57, 8.88 + (i + 1) * 0.57]
      skirt(k, cap(f), y, cap([0.31, 0.65, 1][i]), top, stoneTile)
      lid(k, cap([0.31, 0.65, 1][i]), top, stoneTile)
    })
    lid(k, cap(0), 8.88, worn, true)
  })
}

/** Brick foot of a bay with the courses of the plinth beside it. */
function bayFoot(k: Kit, bay: Bay, base: number) {
  canted(k, bay, (v) => {
    face(k, rect(0, v, base, 1.06), [], red)
    bands(k, rect(0, v, base, 1.06), [], [[0.985, 1.06, black]])
    plinth(k, 0, v, base)
  })
}
/** Gabled front of the pavilion with its two-storey bay, in its own wall space. */
export function pavilionFront(k: Kit, base: number) {
  const w = pavilionLength,
    m = w / 2,
    ring: Vec2[] = [
      [0, base],
      [w, base],
      [w, 9.2],
      [m, 14.05],
      [0, 9.2],
    ],
    eye = Array.from({ length: 16 }, (_, i): Vec2 => {
      const t = (i * Math.PI) / 8
      return [m + 0.34 * Math.cos(t), 12.35 + 0.34 * Math.sin(t)]
    }),
    bay = pavilionBay
  face(k, ring, [eye], red)
  bands(
    k,
    ring,
    [eye, rect(bay.l, bay.r, base, 10.7)],
    [...sillBand, ...lintelBand, ...floorBand, ...headBand, ...lined(10.75, 11.05), [12.2, 12.5, stone]]
  )
  const line = (r: number) =>
    Array.from({ length: 17 }, (_, i): Vec2 => {
      const t = -(i * Math.PI) / 8
      return [m + r * Math.cos(t), 12.35 + r * Math.sin(t)]
    })
  moulding(k, [0.6, 0.38, 0.32].map(line), [0.03, 0.03, -0.2], [stone, worn])
  face(k, line(0.32).slice(0, -1).reverse(), [], leads, -0.2)
  k.box(m, 12.35, -0.12, 0.05, 0.62, 0.06, worn)
  plinth(k, 0, w, base)
  kneelers(k, w, 9.2)
  coping(k, 0, w, 9.2, 14.05, 0.02)
  finial(k, m, 14.05, 0.02, 1.35)

  bayFoot(k, bay, base)
  stage(k, bay, [1.06, 4.38], [1.36, 3.78], [1.45, 0.62], sooty, { rail: 0.52 })
  belt(k, bay, 1.1, 0.12, 0.09, stone)
  belt(k, bay, 4.3, 0.12, 0.22, worn)
  skirt(k, cantedLine(bay, 0.26), 4.42, cantedLine(bay, 0.12), 4.8, stoneTile)
  skirt(k, cantedLine(bay, 0.12), 4.8, cantedLine(bay, 0.02), 5.0, worn)
  apron(k, bay, 5.0, 5.75)
  stage(k, bay, [5.75, 8.78], [6.02, 8.3], [1.45, 0.62], 'portland:#cfc2a6')
  belt(k, bay, 5.75, 0.13, 0.12, stone)
  canted(k, bay, (v) => cornice(k, 0, v, 9.08))
  const eaves = cantedLine(bay, 0.36)
  skirt(
    k,
    eaves,
    9.14,
    [
      [m - 0.62, 0],
      [m - 0.5, 0.05],
      [m + 0.5, 0.05],
      [m + 0.62, 0],
    ],
    10.75,
    stoneTile
  )
  lid(k, eaves, 9.13, soot, true)
}
export function pavilionReturn(k: Kit, w: number, base: number) {
  const list: Lights[] = [
      { x: 2.35, low: 1.36, high: 3.75, w: 0.8, gap: 0.26, tint: sooty },
      { x: 3.7, low: 6.02, high: 8.25, w: 0.8, gap: 0.26, tint: sooty },
    ],
    ring = rect(0, w, base, 9.2),
    holes = list.map(lightHole)
  face(k, ring, holes, red)
  bands(k, ring, holes, [...sillBand, ...lintelBand, ...floorBand, ...headBand])
  for (const o of list) lights(k, o)
  plinth(k, 0, 4.4, base)
  cornice(k, 0, w, 9.15)
  downpipe(k, w - 0.15, 5.6, 9.1, 0.12)
  // Gutter of the pent roof climbs the return wall.
  k.rod(4.42, 4.72, 0.12, w - 0.2, 5.75, 0.12, 0.055, iron, 6)
}

/** Garden side of the wing of 1885. The corner stands on steps of stone over a small door. */
export const squinch = [1.2, 0.9, 0.6, 0.3, 0] as const
export const squinchLevels = [2.95, 3.3, 3.65, 4.0, 4.35] as const
export function cutCorner(right: boolean, w: number, base: number, top: Vec2[]): Vec2[] {
  const steps: Vec2[] = squinch.slice(0, -1).flatMap((x, i): Vec2[] => [
    [x, squinchLevels[i]],
    [squinch[i + 1], squinchLevels[i]],
  ])
  const cut: Vec2[] = [[squinch[0], base], ...steps]
  if (right) return [[0, base], ...cut.map(([x, y]): Vec2 => [w - x, y]), ...top]
  return [
    ...cut
      .slice()
      .reverse()
      .map(([x, y]): Vec2 => [x, y]),
    [w, base],
    ...top,
  ]
}
export function wingFront(k: Kit, base: number) {
  const w = wingLength,
    list: Lights[] = [
      { x: 2.7, low: 1.36, high: 4, w: 0.95, n: 1, tint: worn, rail: 0.64 },
      { x: 9.05, low: 1.36, high: 4, w: 0.84, gap: 0.26, tint: sooty, rail: 0.64, column: true },
      { x: 11.55, low: 1.36, high: 4, w: 0.62, gap: 0.24, tint: sooty, rail: 0.64, column: true },
      { x: 2.3, low: 6.02, high: 8.2, w: 1, gap: 0.2, tint: worn, blind: 1 },
      { x: 9.05, low: 6.02, high: 8.2, w: 0.84, gap: 0.24, tint: sooty },
      { x: 11.55, low: 6.02, high: 8.2, w: 0.62, gap: 0.24, tint: sooty },
    ],
    ring = cutCorner(false, w, base, [
      [w, 9.2],
      [0, 9.2],
    ]),
    holes = list.map(lightHole),
    bay = wingBay
  face(k, ring, holes, red)
  bands(
    k,
    ring,
    [...holes, rect(bay.l, bay.r, base, 9.2)],
    [...sillBand, ...lined(4.12, 4.42), ...floorBand, ...headBand]
  )
  for (const o of list) lights(k, o)
  plinth(k, 1.2, w, base)
  cornice(k, 0, bay.l - 0.1, 9.15)
  cornice(k, bay.r + 0.1, 10.65, 9.15)
  downpipe(k, 3.86, base, 9.1, 0.14)
  k.box(10.28, 4.6, 0.09, 0.5, 6.9, 0.18, red)
  k.box(10.28, 8.02, 0.12, 0.44, 0.62, 0.14, stone, -0.12)
  for (const y of [1.18, 4.27, 5.85]) k.box(10.28, y, 0.1, 0.54, 0.24, 0.22, stone)

  const light = 'portland:#c4b799'
  bayFoot(k, bay, base)
  stage(k, bay, [1.06, 4.4], [1.36, 4.0], [0.74, 0.72], sooty, { n: 2, rail: 0.64 })
  belt(k, bay, 1.1, 0.12, 0.09, stone)
  belt(k, bay, 4.4, 0.13, 0.14, stone)
  apron(k, bay, 4.52, 5.78)
  canted(k, bay, (v) => bands(k, rect(0, v, 4.5, 5.8), [], [[4.95, 5.05, black]]))
  stage(k, bay, [5.78, 8.72], [6.05, 8.2], [0.74, 0.72], light, { n: 2 })
  belt(k, bay, 5.78, 0.12, 0.12, stone)
  belt(k, bay, 8.66, 0.16, 0.18, worn)
  canted(k, bay, (v) => {
    flat(k, 0, v, 8.8, 9.62, 0, red)
    bands(k, rect(0, v, 8.8, 9.62), [], [[9.1, 9.18, black]])
  })
  belt(k, bay, 9.62, 0.14, 0.12, stone)
  lid(k, cantedLine(bay), 9.4, '#8d9298')

  // Gabled dormers: a round-headed one behind the parapet and a pointed one.
  dormer(k, { x: 5.92, w: 3.1, foot: 8.7, eave: 10.95, apex: 13.5, back: 2.6 }, (z) => {
    const arch: Arch = { x: 0, half: 1.05, foot: 10.1, spring: 10.4, rise: 1.2 }
    return { arch, lights: 3, z }
  })
  dormer(k, { x: 11.55, w: 2.1, foot: 8.7, eave: 10.7, apex: 12.8, back: 2.2 }, (z) => ({
    arch: { x: 0, half: 0.66, foot: 9.4, spring: 10.15, rise: 1.08 },
    lights: 3,
    z,
  }))
}

type Gable = { x: number; w: number; foot: number; eave: number; apex: number; back: number }
/** Stone-faced dormer gable flush with the wall below, with a roof that runs back into the main one. */
export function dormer(
  k: Kit,
  { x, w, foot, eave, apex, back }: Gable,
  window: (z: number) => { arch: Arch; lights: number; z: number },
  tint = newTile,
  brick = red
) {
  const h = w / 2,
    { arch, lights: n } = window(0)
  k.at(x, 0, 0.02, 0, () => {
    const ring: Vec2[] = [
        [-h, foot],
        [h, foot],
        [h, eave],
        [0, apex],
        [-h, eave],
      ],
      rim = Math.min(0.36, h - arch.half - 0.1),
      inner = hole(archLine(arch, rim))
    face(k, ring, [inner], brick)
    bands(k, ring, [inner], [[eave - 0.32, eave, stone]] as Band[])
    face(k, inner, [hole(archLine(arch, 0.02))], stone, 0.03)
    moulding(
      k,
      [rim + 0.07, rim - 0.03].map((g) => archLine({ ...arch, foot: arch.spring }, g)),
      [0.07, 0.03],
      worn
    )
    reveal(k, hole(archLine(arch, 0.02)), 0.03, -0.24, worn)
    // Slender lights under a plate of stone.
    const pitch = (2 * arch.half) / n,
      heads = Array.from({ length: n }, (_, i): Vec2[] => {
        const c = -arch.half + pitch * (i + 0.5),
          mid = 1 - Math.abs(i - (n - 1) / 2) / n
        return hole(
          archLine({
            x: c,
            half: pitch * 0.4,
            foot: arch.foot + 0.05,
            spring: arch.spring + arch.rise * (mid * 0.72 - 0.42),
            rise: pitch * 0.62,
          })
        )
      })
    face(k, hole(archLine(arch, 0.02)), heads, stone, -0.12)
    for (const r of heads) reveal(k, r, -0.12, -0.2, worn)
    flat(k, -arch.half, arch.half, arch.foot, arch.spring + arch.rise * 0.94, -0.2, leads)
    k.box(0, arch.foot - 0.05, 0.05, 2 * arch.half + 0.5, 0.12, 0.2, stone)
    coping(k, -h, h, eave, apex, 0.02)
    finial(k, 0, apex, 0.02, 0.62)
    for (const s of both) {
      k.box(s * (h - 0.16), eave - 0.1, 0.02, 0.34, 0.42, 0.08, stone)
      roof(
        k,
        [
          [s * (h + 0.1), eave - 0.12, 0],
          [s * (h + 0.1), eave - 0.12, -back],
          [0, apex, -back],
          [0, apex, 0],
        ],
        tint
      )
      // Cheek above the main slope.
      const u = s * h,
        c: Point[] = [
          [u, foot, 0],
          [u, foot, -back],
          [u, eave, -back],
          [u, eave, 0],
        ]
      if (s < 0) c.reverse()
      quad(k, c[0], c[1], c[2], c[3], brick, [
        [0, 0],
        [back, 0],
        [back, 1.6],
        [0, 1.6],
      ])
    }
  })
}
