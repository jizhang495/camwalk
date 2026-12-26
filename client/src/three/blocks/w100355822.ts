import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { foil, light } from '../regional/bodleyMasonry'
import { wall } from '../regional/magdaleneRiver'
import { sheet } from '../regional/placeParts'
import {
  aisle,
  at,
  bays,
  buttress,
  chancel,
  churchId,
  door,
  hall,
  lobby,
  nave,
  northFront,
  octagon,
  porch,
  rear,
  stair,
  transepts,
  wing,
  type Transept,
} from '../regional/wesleyChurchPlan'
import {
  aisleHead,
  aisleWindow,
  battlements,
  both,
  coping,
  dark,
  doors,
  drain,
  gableCross,
  headRing,
  hood,
  mould,
  ogee,
  pierced,
  pinnacle,
  pipe,
  plainHole,
  plainWindow,
  plate,
  plinth,
  rect,
  reveal,
  ribbon,
  rose,
  roseHole,
  shield,
  slate,
  square,
  squareHole,
  steps,
  stone,
  string,
  timber,
  tudor,
  turret,
  type Head,
  type Plain,
  type Pt,
  type Square,
} from '../regional/wesleyChurchStone'
import { churchGround } from '../regional/wesleyChurchGround'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Wesley Methodist Church, Gordon and Gunton, opened in October 1913. Listed Grade II.
// https://britishlistedbuildings.co.uk/101265284-wesley-church-and-attached-library-cambridge
// Ashlar in the late Gothic of the colleges: a broad gable to the north between two embattled porches
// with turrets, aisles, a clerestory of paired lights and transepts with round windows.
// North front: geograph.org.uk/photo/8137470 (22 August 2025), 5795909 (11 February 2018) and
// 4326708 (6 December 2014). East side: 6744027 (30 November 2019), 5795912 and 5795916 (11 February
// 2018). West side: 5145286 (9 April 2016) and 3917060 (11 January 2014). Low hall, stair and garden:
// 4008227 (2 June 2014), 7646309 (3 March 2023). Lobby and north wall of the transept: 3815324
// (26 October 2013).
// Ridges, eaves and the width of the aisles come from the 2019 height survey. The hall behind, the wing
// beside the west transept and every wall towards Epworth Court are estimates without a photograph.
const { c, half } = nave
const lead = 'metal:#8d9499',
  tile = 'metal:#7f5747'

type Turn = (k: Kit, depth: number, paint: () => void) => void
/** Walls of the four sides. X is u, minus v, minus u and v. */
const north: Turn = (k, v, paint) => k.at(0, 0, -v, 0, paint),
  south: Turn = (k, v, paint) => k.at(0, 0, -v, Math.PI, paint),
  side = (k: Kit, s: number, u: number, paint: () => void) => k.at(u, 0, 0, (s * Math.PI) / 2, paint)

type Site = { k: Kit; foot: number; grade: (u: number, v: number) => number }

function northFrontWall({ k, foot, grade }: Site) {
  const arches: [Head, Head][] = [-1, 0, 1].map((i) => {
    const x = c + i * 2.92,
      outer: Head = { x, w: 2.74, sill: i ? 1.5 : 4.3, spring: 7.72, rise: 0.86 }
    return [outer, { x, w: 2.06, sill: i ? 2.2 : 4.55, spring: 7.5, rise: 0.62 }]
  })
  const top: Pt[] = [
    [half, 9.55],
    [4.2, 9.55],
    [4.2, 9.28],
    [3.15, 9.28],
    [3.15, 9.98],
    [1.95, 9.98],
    [1.95, 9.7],
    [1.12, 9.7],
    [1.12, 10.08],
    [0.62, 10.12],
    [0.25, 10.26],
    [0, 10.46],
  ]
  const crest: Pt[] = [
    ...top.map(([x, y]): Pt => [c + x, y]),
    ...top
      .slice(0, -1)
      .reverse()
      .map(([x, y]): Pt => [c - x, y]),
  ]
  north(k, 0, () => {
    plate(
      k,
      [[c - half, foot], [c + half, foot], ...crest],
      arches.map(([a]) => headRing(a)),
      0,
      stone
    )
    ribbon(k, crest, 0.13, -0.4, 0.09, mould)
    ribbon(
      k,
      [-half, -3.4, -1.6, 0, 1.6, 3.4, half].map((x): Pt => [c + x, 9.12 - 0.42 * (Math.abs(x) / half) ** 1.7]),
      0.16,
      -0.02,
      0.13,
      mould
    )
    for (let x = -5.4; x < 5.5; x += 1.2)
      k.box(c + x, 9 - 0.42 * (Math.abs(x) / half) ** 1.7, 0.05, 0.13, 0.13, 0.12, mould)
    arches.forEach(([outer, inner], i) => {
      reveal(k, headRing(outer), headRing(inner), 0, 0.46, stone, 0.68)
      // A second, thinner order inside the splay.
      ribbon(k, tudor(inner, 0.17), 0.07, -0.3, -0.16, stone)
      k.at(inner.x, 0, 0, 0, () =>
        pierced(k, headRing({ ...inner, x: 0 }), i === 1 ? middleLights() : sideLights(), -0.46)
      )
      if (i !== 1) {
        k.box(inner.x, 4.4, -0.42, inner.w, 0.16, 0.12, mould)
        for (const u of [-0.75, -0.25, 0.25, 0.75])
          k.box(inner.x + u, 4.18, -0.44, 0.14, 0.14, 0.06, mould, 0, 0, Math.PI / 4)
        k.box(outer.x, 1.47, 0.05, outer.w + 0.16, 0.12, 0.22, mould)
      }
      hood(k, outer, 0.09, i === 1 ? 0.1 : 0.62)
    })
    // Slim shafts between the arches, ending in small flowers.
    for (const s of both) {
      const x = c + s * 1.46
      k.box(x, 6.2, 0.07, 0.15, 3.4, 0.18, stone)
      k.box(x, 4.72, 0.1, 0.26, 0.5, 0.24, mould)
      k.box(x, 8.45, 0.07, 0.12, 0.6, 0.12, mould)
      for (const y of [8.35, 8.62, 8.86]) k.box(x, y, 0.08, 0.24, 0.1, 0.18, mould, 0, 0, Math.PI / 4)
    }
    for (const s of both) {
      const x = c + s * buttress.at
      steps(k, x, buttress.w, foot, [
        [1.3, buttress.out],
        [5.3, 0.4],
      ])
      k.box(x, 0.88, 0.32, buttress.w + 0.05, 0.07, 0.66, mould)
      pinnacle(k, x, 0.1, 5.7, 10.65, 12.15, 0.36)
    }
    for (const [a, b] of [
      [c - buttress.at + 0.4, c - door.half + 0.2],
      [c + door.half - 0.2, c + buttress.at - 0.4],
    ])
      plinth(k, a, b, foot)
  })
  // The gable stands behind the parapet.
  north(k, 0.5, () => {
    const vent: Square = { x: c, w: 0.72, sill: 10.6, top: 11.55, n: 2, small: false, pane: dark }
    plate(
      k,
      [
        [c - 5.7, 8.4],
        [c + 5.7, 8.4],
        [c + 5.7, 9],
        [c, 12.92],
        [c - 5.7, 9],
      ],
      [squareHole(vent)],
      0,
      stone
    )
    square(k, vent)
    for (let y = 10.72; y < 11.4; y += 0.14) k.box(c, y, -0.29, 0.7, 0.03, 0.08, mould, 0.6)
    k.box(c, 10.42, 0.06, 1.05, 0.1, 0.16, mould)
    string(k, c - 1.5, c + 1.5, 11.86, 0.08, 0.1)
    for (let i = -3; i <= 3; i++) {
      const h = 0.72 - Math.abs(i) * 0.22
      if (h > 0.1)
        plate(k, light(c + i * 0.34, 0.24, 11.95, 11.95 + h * 0.6, 11.95 + h + 0.12), [], 0.012, mould)
    }
    coping(k, c, 5.7, 8.98, 12.95)
    gableCross(k, c, 12.98, -0.12, 1.35)
  })
  k.box(c, 8.62, -0.45, 2 * half, 0.06, 0.8, lead)
  mainDoor(k, foot, grade(c, -door.out) + 0.04)
}

/** Four lights under two round eyes, and four shorter ones below the band. */
function sideLights(): Pt[][] {
  const holes: Pt[][] = []
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    holes.push(light(i * 0.5, 0.42, 4.68, 6.02, 6.42), light(i * 0.5, 0.42, 2.32, 3.36, 3.66))
    holes.push(foil(i * 0.5, 3.88, 0.125, 3, Math.PI / 2, 3))
  }
  for (const s of both) {
    const eye = Array.from({ length: 16 }, (_, i): Pt => {
      const t = (i * Math.PI) / 8
      return [s * 0.49 + 0.43 * Math.cos(t), 7.03 + (0.46 + 0.05 * Math.sin(t)) * Math.sin(t)]
    })
    holes.push(eye, foil(s * 0.93, 6.5, 0.08, 3, Math.PI / 2, 3), foil(s * 0.79, 7.62, 0.1, 3, 0, 3))
  }
  holes.push(foil(0, 6.5, 0.1, 4, 0, 3), [
    [0, 7.44],
    [0.17, 7.72],
    [0, 7.99],
    [-0.17, 7.72],
  ])
  return holes
}
/** Upright panels: a tall middle light between two crossed by transoms. */
function middleLights(): Pt[][] {
  const point = (x: number, w: number, low: number, top: number) => light(x, w, low, top - w * 0.7, top)
  const holes: Pt[][] = [point(0, 0.48, 4.68, 7.2)]
  for (const s of both) {
    holes.push(
      rect(s * 0.65 - 0.25, 4.68, s * 0.65 + 0.25, 5.98),
      rect(s * 0.65 - 0.25, 6.1, s * 0.65 + 0.25, 6.68)
    )
    for (const u of [0.52, 0.78]) holes.push(point(s * u, 0.19, 6.8, u < 0.6 ? 7.62 : 7.42))
    holes.push(point(s * 0.13, 0.19, 7.3, 7.92))
  }
  return holes
}

function mainDoor(k: Kit, foot: number, sill: number) {
  const { out } = door,
    w = 1.3
  const arch: Head = { x: 0, w: 1.56, sill, spring: 1.95 + sill, rise: 1.02 }
  k.at(c, 0, out, 0, () => {
    const outer = { ...arch, w: 2.1, spring: arch.spring, rise: 1.28 }
    const peak = ogee(0, w, 3.72, 4.95)
    plate(k, [[-w, foot], [w, foot], ...peak], [headRing(outer, 0, 0)], 0, stone)
    reveal(k, headRing(outer, 0, 0), headRing(arch, 0, 0), 0, 0.34, stone, 0.68)
    reveal(k, headRing(arch, 0, 0), headRing(arch, 0, 0), -0.34, 0.24, stone, 0.6)
    doors(k, arch, -0.56)
    ribbon(k, peak, 0.15, -0.24, 0.1, mould)
    hood(k, outer, 0.07, 0.1, 0.09)
    // Sunk tracery between the arch and the gable.
    for (const [x, y, r] of [
      [0, 3.98, 0.26],
      [0.42, 3.74, 0.16],
      [-0.42, 3.74, 0.16],
      [0.76, 3.52, 0.14],
      [-0.76, 3.52, 0.14],
      [1.06, 3.4, 0.13],
      [-1.06, 3.4, 0.13],
    ])
      plate(k, foil(x, y, r, 4, Math.PI / 4, 3), [], 0.014, mould)
    // Carved flowers in the hollow of the jambs.
    for (const s of both)
      for (let i = 0; i < 5; i++)
        k.box(s * 0.93, sill + 0.55 + i * 0.36, -0.13, 0.12, 0.14, 0.12, mould, 0, s * 0.6)
    k.box(0, (foot + sill) / 2 - 0.02, 0.02, 2.3, sill - foot, 0.62, mould)
    for (const s of both) {
      k.at(s * (w + 0.06), 0, -0.02, (s * Math.PI) / 4, () => {
        steps(k, 0, 0.36, foot, [
          [1.15, 0.4],
          [2.5, 0.27],
        ])
        k.box(0, 1.9, 0.02, 0.34, 4, 0.3, stone)
        pinnacle(k, 0, 0.02, 3.8, 4.35, 5, 0.26)
      })
    }
    // Flower on the point of the gable.
    k.box(0, 5.12, -0.06, 0.16, 0.5, 0.16, mould)
    for (const [y, r] of [
      [5.12, 0.34],
      [5.34, 0.26],
    ])
      for (const t of [0, Math.PI / 4]) k.box(0, y, -0.06, r, 0.1, r, mould, 0, t)
    k.box(0, 5.5, -0.06, 0.1, 0.24, 0.1, mould)
  })
  // Sides of the stone porch under a small parapet.
  for (const s of both)
    side(k, s, c + s * w, () => {
      k.at(-s * (out / 2), 0, 0, 0, () => {
        plate(k, rect(-out / 2, foot, out / 2, 3.75), [], 0, stone)
        for (const u of [-0.24, 0.24]) plate(k, foil(u, 3.5, 0.14, 4, 0, 3), [], 0.014, mould)
        k.box(0, 3.72, -0.02, out, 0.12, 0.2, mould)
      })
    })
  k.box(c, 3.66, out / 2 - 0.04, 2 * w - 0.04, 0.06, out, lead)
}

function sidePorch({ k, foot, grade }: Site, s: 1 | -1) {
  const { out, front, deep, top, turret: tu, near, far } = porch
  const inner = c + s * half,
    v = (near + far) / 2
  const faces: [Turn, number, number][] = [
    [north, front, 1],
    [south, deep, -1],
  ]
  for (const [turn, depth, m] of faces)
    turn(k, depth, () => {
      const [a, b] = [m * inner, m * s * out].sort((p, q) => p - q)
      const x = m * s * (s > 0 ? 7.72 : 7.5)
      const windows: Square[] =
        m > 0 ? both.map((t) => ({ x: x + t * 0.67, w: 0.84, sill: 3.45, top: 5.35, n: 2 })) : []
      plate(k, rect(a, foot, b, top), windows.map(squareHole), 0, stone)
      for (const o of windows) {
        square(k, o)
        k.box(o.x, o.sill - 0.22, 0.03, o.w + 0.34, 0.1, 0.16, mould)
      }
      const [l, r] = [m * s * 6.15, m * s * 9].sort((p, q) => p - q)
      battlements(k, l, r, top, 4)
      string(k, a, b, 5.78)
      if (m < 0) return
      string(k, a, b, 3.02)
      plinth(k, a, b, foot)
      shield(k, x, 2.86, 0.16, 0.34)
      k.box(x, 3.12, 0.12, 0.3, 0.16, 0.26, mould)
      pinnacle(k, x, 0.09, 3.1, 7.02, 7.75, 0.22)
      if (s < 0) notice(k, -7.75)
      steps(k, s * tu, 0.52, foot, [
        [1.1, 0.5],
        [2, 0.34],
      ])
    })
  k.box((inner + s * out) / 2, top - 0.05, -(front + deep) / 2, out - half, 0.06, deep - front, lead)
  for (const z of [near, far]) turret(k, s * tu, -z, foot)

  side(k, s, s * out, () =>
    k.at(s * v, 0, 0, 0, () => {
      const sill = Math.max(0, grade(s * 10.3, v) + 0.03)
      const arch: Head = { x: 0, w: 1.5, sill, spring: 2.02, rise: 0.46 },
        outer = { ...arch, w: 2.02, spring: 2.12, rise: 0.56 }
      const lights: Square = { x: 0, w: 1.72, sill: 3.3, top: 4.95, n: 4, small: false }
      plate(
        k,
        [
          [-1.65, foot],
          [1.65, foot],
          [1.65, 6.35],
          [1.05, 6.42],
          [0, 7],
          [-1.05, 6.42],
          [-1.65, 6.35],
        ],
        [headRing(outer, 0, 0), squareHole(lights)],
        0,
        stone
      )
      reveal(k, headRing(outer, 0, 0), headRing(arch, 0, 0), 0, 0.3, stone, 0.68)
      reveal(k, headRing(arch, 0, 0), headRing(arch, 0, 0), -0.3, 0.24, stone, 0.6)
      doors(k, arch, -0.52)
      square(k, lights)
      string(k, -1.1, 1.1, 5.07, 0.08, 0.1)
      const line = ogee(0, 1.16, 2.82, 3.72)
      ribbon(k, line, 0.15, -0.02, 0.2, mould)
      plate(k, [[-1.16, 2.8], [1.16, 2.8], ...line], [], 0.05, stone)
      shield(k, 0, 3.04, 0.12, 0.36)
      hood(k, outer, 0.05, 0.02, 0.08)
      for (const t of both) {
        k.box(t * 1.16, (foot + 2.8) / 2, 0.06, 0.24, 2.8 - foot, 0.16, stone)
        for (let i = 0; i < 6; i++)
          k.box(t * 0.9, sill + 0.4 + i * 0.3, -0.12, 0.1, 0.12, 0.1, mould, 0, t * 0.6)
      }
      // Figure on a small pedestal before the window.
      k.box(0, 3.86, 0.1, 0.16, 0.3, 0.16, mould)
      k.box(0, 4.02, 0.1, 0.26, 0.07, 0.24, mould)
      k.box(0, 4.24, 0.1, 0.13, 0.4, 0.11, stone)
      k.box(0, 4.3, 0.1, 0.3, 0.07, 0.09, stone)
      k.ball(0, 4.5, 0.1, 0.06, 0.075, 0.06, stone)
      // Blind arcade under the coping.
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.36,
          h = 6.28 - Math.abs(i - 2.5) * 0.17
        plate(k, light(x, 0.29, 5.32, h - 0.2, h + 0.06), [], 0.014, mould)
        k.box(x, 5.3, 0.05, 0.3, 0.06, 0.12, mould)
        if (i) k.box(x - 0.18, (5.32 + h) / 2, 0.03, 0.06, h - 5.32, 0.08, stone)
      }
      ribbon(
        k,
        [
          [-1.2, 6.42],
          [-1.02, 6.45],
          [0, 7.04],
          [1.02, 6.45],
          [1.2, 6.42],
        ],
        0.17,
        -0.3,
        0.14,
        mould
      )
      // Sloping stones at the foot of both turrets.
      for (const t of both)
        k.at(t * (far - near) * 0.5, 0, s * (tu - out) * s, 0, () =>
          steps(k, 0, 0.5, foot, [
            [1.1, 0.88],
            [1.95, 0.7],
          ])
        )
      const drop = sill - grade(s * 10.6, v)
      k.box(0, (foot + sill) / 2 - 0.01, 0.02, 2.04, sill - foot, 0.6, mould)
      if (drop > 0.24) k.box(0, sill - drop / 2 - 0.4, 0.45, 2.3, 0.8, 0.62, mould)
    })
  )
}

/** Glazed notice board. The posters change, so it has no text. */
function notice(k: Kit, x: number) {
  k.box(x, 1.62, 0.06, 1.12, 1.15, 0.1, dark)
  k.box(x, 1.6, 0.115, 0.94, 0.9, 0.012, '#e7e8e6')
  k.box(x, 2.12, 0.115, 0.94, 0.07, 0.012, '#54565a')
  for (const [u, y, w, h, tint] of [
    [-0.24, 1.82, 0.34, 0.26, '#8fa3b4'],
    [0.2, 1.84, 0.36, 0.2, '#c26a5a'],
    [0.02, 1.42, 0.7, 0.3, '#c9d2d6'],
  ] as const)
    k.box(x + u, y, 0.124, w, h, 0.006, tint)
  k.box(x, 2.68, 0.2, 0.06, 0.06, 0.36, dark)
  k.box(x, 2.5, 0.36, 0.24, 0.3, 0.24, 'glass:#b9b6a4')
  k.box(x, 2.68, 0.36, 0.3, 0.07, 0.3, dark)
}

function naveSides({ k, foot }: Site) {
  const { deep, parapet, ridge } = nave
  for (const s of both) {
    const wallU = c + s * half,
      outU = c + s * aisle.out
    const end = s > 0 ? 19.23 : 20.12
    side(k, s, wallU, () => {
      const [a, b] = [0, s * deep].sort((p, q) => p - q)
      const windows = bays.flatMap((v) =>
        both.map((t): Square => ({ x: s * v + t * 0.94, w: 0.98, sill: 6.55, top: 8, n: 2, depth: 0.22 }))
      )
      plate(k, rect(a, 4, b, parapet), windows.map(squareHole), 0, stone)
      // The front stands a little before the porches.
      plate(k, rect(Math.min(0, s * 0.3), foot, Math.max(0, s * 0.3), 4), [], 0, stone)
      for (const o of windows) {
        square(k, o)
        k.box(o.x, o.sill - 0.22, 0.02, o.w + 0.3, 0.09, 0.12, mould)
      }
      for (let i = 0; i <= 5; i++)
        k.box(s * (0.2 + i * 4.05 - (i ? 0.22 : -0.1)), 7.2, 0.03, 0.5, 2, 0.14, stone)
      string(k, a, b, 8.24)
      for (const v of bays)
        for (const t of [-1.4, -0.45, 0.45, 1.4]) k.box(s * v + t, 8.14, 0.05, 0.15, 0.12, 0.12, mould)
      k.box((a + b) / 2, parapet + 0.04, -0.12, b - a, 0.14, 0.42, mould)
      drain(k, s * 4.35, 6.2, 8.4, 0.12)
      k.box(s * (deep - 0.2), 8.72, 0.08, 0.42, 1.2, 0.26, stone)
    })
    // Slates between lead gutters.
    const e = half - 0.36,
      foot2 = ridge - 0.703 * e
    const p = (u: number, v: number, y: number): [number, number, number] => [u, y, -v]
    const l = p(c + s * e, 0.6, foot2),
      r = p(c + s * e, deep - 0.3, foot2)
    sheet(
      k,
      s > 0
        ? [r, l, p(c, 0.6, ridge), p(c, deep - 0.3, ridge)]
        : [l, r, p(c, deep - 0.3, ridge), p(c, 0.6, ridge)],
      slate
    )
    k.box(c + s * (half - 0.2), foot2 - 0.02, -deep / 2, 0.42, 0.05, deep - 0.6, lead)

    // Aisle
    side(k, s, outU, () => {
      const from = s < 0 ? 20.12 : 19.23,
        [a, b] = [s * aisle.from, s * from].sort((p, q) => p - q)
      const heads = bays
        .slice(1)
        .filter((v) => s > 0 || v < 17)
        .map((v) => aisleHead(s * v))
      plate(
        k,
        rect(a, foot, b, aisle.eaves),
        heads.map((h) => headRing(h, 0.3, 0.1)),
        0,
        stone
      )
      for (const h of heads) aisleWindow(k, h)
      plinth(k, s > 0 ? a : Math.max(a, -lobby.front), b, foot, 0.5)
      for (const v of [8.07, 12.12, 16.17])
        steps(k, s * v, 0.62, foot, [
          [0.75, 0.5],
          [2.95, 0.34],
        ])
      drain(k, s * 4.55, foot + 0.3, 4.2)
      drain(k, s * 12.75, foot + 0.3, 4.2)
      k.box((a + b) / 2, aisle.eaves - 0.02, 0.12, b - a, 0.13, 0.2, pipe)
      for (const v of [7, 11]) k.box(s * v, 0.3, 0.09, 0.3, 0.16, 0.02, dark)
    })
    const low = aisle.eaves + 0.02,
      reach = c + s * (aisle.out + 0.1)
    const q = [
      p(reach, end, low),
      p(reach, aisle.from, low),
      p(wallU, aisle.from, aisle.top),
      p(wallU, end, aisle.top),
    ]
    sheet(k, s > 0 ? q : [q[1], q[0], q[3], q[2]], slate)
    k.box(wallU + s * 0.05, aisle.top + 0.02, -(aisle.from + end) / 2, 0.16, 0.08, end - aisle.from, lead)
    k.rod(reach, low + 0.05, -aisle.from - 0.12, wallU, aisle.top + 0.05, -aisle.from - 0.12, 0.08, lead, 6)
  }
  k.rod(c, ridge + 0.02, -0.6, c, ridge + 0.02, -deep + 0.3, 0.09, tile, 6)
  // Gable over the hall and the chancel.
  south(k, deep, () => {
    plate(
      k,
      [
        [-c - half, foot],
        [-c + half, foot],
        [-c + half, 9],
        [-c, 12.92],
        [-c - half, 9],
      ],
      [],
      0,
      stone
    )
    coping(k, -c, half - 0.1, 8.98, 12.95)
    gableCross(k, -c, 12.98, -0.14)
    for (const x of [-0.3, 0, 0.3])
      plate(k, light(-c + x, 0.2, 10.7, 11.5 + (x ? 0 : 0.2), 11.75 + (x ? 0 : 0.2)), [], 0.012, dark)
    for (const s of both) k.box(-c + s * (half - 0.3), 8.4, 0.12, 0.42, 1.5, 0.3, stone)
  })
}

/** Slopes on both sides of a ridge along u, or along v. Height at a distance from the ridge. */
function ridged(
  k: Kit,
  along: 'u' | 'v',
  from: number,
  to: number,
  mid: number,
  reach: number,
  eaves: number,
  ridge: number
) {
  for (const s of both) {
    const p = (t: number, o: number, y: number): [number, number, number] =>
      along === 'u' ? [t, y, -(mid + o)] : [mid + o, y, -t]
    const ring = [p(from, s * reach, eaves), p(to, s * reach, eaves), p(to, 0, ridge), p(from, 0, ridge)]
    sheet(k, s > 0 === (along === 'u') ? [ring[1], ring[0], ring[3], ring[2]] : ring, slate)
  }
  const [a, b] = along === 'u' ? [from, to] : [-from, -to]
  if (along === 'u') k.rod(a, ridge + 0.02, -mid, b, ridge + 0.02, -mid, 0.085, tile, 6)
  else k.rod(mid, ridge + 0.02, a, mid, ridge + 0.02, b, 0.085, tile, 6)
}

function transept({ k, foot }: Site, t: Transept) {
  const { side: s, out, v, half: h, eaves, ridge } = t,
    wallU = c + s * half,
    x = s * v,
    apex = ridge + 0.45,
    shoulder = eaves + 0.3
  side(k, s, s * out, () => {
    const eye = 4.6
    plate(
      k,
      [
        [x - h, foot],
        [x + h, foot],
        [x + h, shoulder],
        [x, apex],
        [x - h, shoulder],
      ],
      [roseHole(x, eye, 1.75)],
      0,
      stone
    )
    rose(k, x, eye, 1.75)
    coping(k, x, h, shoulder, apex)
    gableCross(k, x, apex + 0.03, -0.12)
    plinth(k, x - h, x + h, foot, 0.42, 0.06)
    steps(k, x, 0.62, foot, [
      [0.45, 0.5],
      [2.05, 0.34],
    ])
    if (s < 0) {
      // Red letters cut for the centenary, seen in the photographs of 2014 to 2023.
      const style = { height: 0.8, border: false, weight: 500, font: 'Georgia,serif', pixelsPerMetre: 330 }
      k.sign(
        x - 2.35,
        1.72,
        0.012,
        3.5,
        0.24,
        'WESLEY CHURCH CENTENARY 1913 2013',
        'transparent',
        '#b4573f',
        0,
        style
      )
      k.sign(
        x + 2.3,
        1.72,
        0.012,
        3.4,
        0.24,
        'THE BEST OF ALL IS GOD IS WITH US',
        'transparent',
        '#b4573f',
        0,
        style
      )
    } else
      for (const [u, w] of [
        [-3.2, 0.34],
        [-2.2, 0.44],
        [-1.6, 0.34],
        [2.6, 0.3],
      ])
        plainWindow(k, { x: x + u, w, sill: 1.35, top: 2, n: 1 })
  })
  const from = s * (out - 0.35),
    lift = ((ridge - eaves) / h) * 0.18
  ridged(k, 'u', Math.min(from, wallU), Math.max(from, wallU), v, h + 0.18, eaves - lift, ridge)

  // Towards the street, beyond the aisle
  north(k, v - h, () => {
    const [a, b] = [s * out, wallU].sort((p, q) => p - q)
    const windows: Plain[] =
      s < 0
        ? [
            ...[-14.75, -12.2, -9.9, -8.6].map((x) => ({ x, w: x < -10 ? 0.92 : 0.86, sill: 4.05, top: 5.05 })),
            { x: -14.95, w: 1.15, sill: 0.75, top: 1.85 },
            { x: -12.35, w: 1.15, sill: 0.75, top: 1.85 },
          ]
        : [10, 12.6].map((x) => ({ x, w: 0.92, sill: 4.05, top: 5.05 }))
    plate(k, rect(a, foot, b, eaves), windows.map(plainHole), 0, stone)
    for (const o of windows) plainWindow(k, o)
    const [l, r] = s < 0 ? [a, c - aisle.out] : [c + aisle.out, b]
    string(k, l, r, eaves - 0.12, 0.12, 0.14)
    k.box((l + r) / 2, eaves - 0.02, 0.22, r - l, 0.12, 0.16, pipe)
    plinth(k, l, r, foot, 0.42, 0.06)
    drain(k, s * (out - 0.75), foot + 0.3, eaves - 0.35)
    if (s < 0) k.box(-13.65, 2, 0.05, 1.35, 1, 0.06, '#54728a')
  })
}

/** Lobby with a brown roof that climbs towards the porch. */
function canopy({ k, foot, grade }: Site) {
  const wallU = c - aisle.out,
    back = 20.12,
    { l, front, post } = lobby
  const h = (u: number) => 2.35 + (u + 12.7) * 0.16
  north(k, front, () => {
    const sill = grade(-9, front - 0.4)
    k.box(
      (l + wallU) / 2,
      (foot + h(l) - 0.06) / 2,
      -0.06,
      wallU - l,
      h(l) - 0.06 - foot,
      0.04,
      'glass:#3a4147'
    )
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      const u = l + f * (wallU - l)
      k.box(u, (foot + h(u)) / 2 - 0.06, 0, 0.09, h(u) - foot - 0.1, 0.12, timber)
    }
    for (const y of [sill + 0.06, sill + 1.05, sill + 2.05])
      k.box((l + wallU) / 2, y, -0.01, wallU - l, 0.08, 0.1, timber)
    plate(
      k,
      [
        [l, h(l) - 0.12],
        [wallU, h(l) - 0.12],
        [wallU, h(wallU) - 0.05],
        [l, h(l) - 0.05],
      ],
      [],
      -0.02,
      timber
    )
  })
  side(k, -1, l, () => plate(k, rect(-back, foot, -front, h(l) - 0.05), [], 0, stone))
  k.box(post[0], (foot + h(post[0])) / 2, -post[1], 0.36, h(post[0]) - foot, 0.36, stone)
  const [a, b] = [-12.7, wallU]
  const at = (u: number, v: number, y = 0): [number, number, number] => [u, h(u) + y, -v]
  sheet(k, [at(a, back), at(a, front - 0.5), at(b, front - 0.5), at(b, back)], 'metal:#5a4a41')
  sheet(
    k,
    [at(a, front - 0.5, -0.16), at(a, back, -0.16), at(b, back, -0.16), at(b, front - 0.5, -0.16)],
    timber
  )
  const tilt = Math.atan(0.16),
    run = Math.hypot(b - a, h(b) - h(a))
  k.box((a + b) / 2, (h(a) + h(b)) / 2 - 0.07, -(front - 0.5), run, 0.22, 0.06, timber, 0, 0, tilt)
  k.box(a, h(a) - 0.07, -(front - 0.5 + back) / 2, 0.06, 0.22, back - front + 0.5, timber)
}

/** South wall of the east transept, with the steel stair to its upper floor. */
function gardenWall({ k, foot, grade }: Site) {
  south(k, 28.76, () => {
    const [a, b] = [-(c - half), 16.92]
    const holes: Plain[] = [
      ...[15.6, 14.05, 12.75, 11.4].map((x) => ({ x, w: 0.72, sill: 4.4, top: 5.45 })),
      { x: 16, w: 0.8, sill: 0.95, top: 2.15 },
    ]
    const door: Plain = { x: 14.35, w: 0.85, sill: stair.high, top: stair.high + 2 }
    plate(k, rect(a, foot, b, 6.2), [...holes, door].map(plainHole), 0, stone)
    for (const o of holes) plainWindow(k, o)
    reveal(k, plainHole(door), plainHole(door), 0, 0.14, stone, 0.7)
    k.box(door.x, stair.high + 1, -0.12, 0.85, 2, 0.05, 'matte:#73382d')
    k.box(door.x + 0.3, stair.high + 1, -0.08, 0.05, 0.14, 0.04, pipe)
    k.box(13.65, stair.high + 1.75, 0.08, 0.2, 0.2, 0.12, 'glass:#d8d8cf')
    string(k, a, b, 6.08, 0.12, 0.14)
    k.box((a + b) / 2, 6.18, 0.22, b - a, 0.12, 0.16, '#3d4044')
    drain(k, 16.65, foot + 0.3, 5.9)
    k.box(16.4, 5.5, 0.03, 0.3, 0.36, 0.05, '#9b9d9c')
    // Landing and open treads of galvanised steel
    const steel = 'metal:#9aa1a4',
      { from, landing, foot: end, wide, high } = stair
    const [x0, x1, x2] = [-from, -landing, -end],
      low = grade(end, 29.3)
    k.box((x0 + x1) / 2, high - 0.04, wide / 2, x1 - x0, 0.07, wide, steel)
    const n = 9,
      rise = (high - low) / (n + 1)
    for (let i = 0; i < n; i++)
      k.box(
        x1 + ((i + 0.5) * (x2 - x1)) / n,
        high - (i + 1) * rise - 0.02,
        wide / 2,
        (x2 - x1) / n,
        0.04,
        wide - 0.08,
        steel
      )
    for (const z of [0.05, wide - 0.05]) {
      k.rod(x1, high - 0.1, z, x2, low + 0.02, z, 0.055, steel, 6)
      if (z < 0.5) continue
      k.rod(x0, high + 1, z, x1, high + 1, z, 0.024, steel, 6)
      k.rod(x1, high + 1, z, x2, low + 1, z, 0.024, steel, 6)
      for (let i = 0; i <= 14; i++) {
        const x = x0 + ((x2 - x0) * i) / 14,
          y = x < x1 ? high : high - ((x - x1) / (x2 - x1)) * (high - low)
        k.box(x, y + 0.5, z, 0.018, 1, 0.018, steel)
      }
    }
    for (const x of [x0 + 0.1, x1 - 0.05])
      k.box(x, (high + low) / 2, wide - 0.08, 0.07, high - low, 0.07, steel)
  })
}

/** Low hall with a pointed roof. */
function lowHall({ k, foot }: Site) {
  const { u, v, r, eaves } = hall,
    slope = 0.5636,
    apex = eaves + r * slope,
    over = 0.55
  const local = ([a, b]: Vec2): Vec2 => [a, -b]
  const walls = octagon(r)
  const [e, se, sw, w] = walls
  const chancelV = v + r - (chancel.l - sw[0]) // where the south-west wall meets the chancel
  const faces: [Vec2, Vec2, Plain[]][] = [
    [
      e,
      [e[0], 28.76],
      [
        { x: -1.2, w: 1, sill: 0.15, top: 2.3 },
        { x: 0.75, w: 1, sill: 0.15, top: 2.3 },
      ],
    ],
    [se, e, [{ x: 0, w: 2.5, sill: 0.55, top: 2.35, n: 3 }]],
    [
      sw,
      se,
      [
        { x: -1.35, w: 0.75, sill: 0.55, top: 2.35, n: 1 },
        { x: 0.75, w: 2.1, sill: 0.55, top: 2.35, n: 3 },
      ],
    ],
    [[chancel.l, chancelV], sw, [{ x: 0.1, w: 1.7, sill: 0.02, top: 2.3 }]],
  ]
  const tint = 'enamel:#50302a'
  for (const [a, b, windows] of faces)
    wall(k, local(a), local(b), (width) => {
      plate(k, rect(-width / 2, foot, width / 2, eaves), windows.map(plainHole), 0, stone)
      for (const o of windows) {
        plainWindow(k, { ...o, frame: tint })
        k.box(o.x, o.top - 0.55, -0.1, o.w, 0.08, 0.07, tint)
      }
      k.box(0, eaves - 0.12, 0.03, width, 0.18, 0.1, mould)
    })
  const o = octagon(r + over),
    y = eaves - over * slope
  const point = ([a, b]: Vec2, h: number): [number, number, number] => [a, h, -b]
  const top = point([u, v], apex)
  const bend = v + ((o[3][1] - v) * (chancel.l - u)) / (o[3][0] - u),
    cutV = v + r + over - (chancel.l - o[2][0]),
    at = (a: number) => y + (u + r + over - a) * slope
  sheet(k, [point([o[0][0], 28.76], y), point(o[0], y), top, point([u, 28.76], apex)], slate)
  sheet(k, [point(o[0], y), point(o[1], y), top], slate)
  sheet(k, [point(o[1], y), point(o[2], y), top], slate)
  sheet(k, [point(o[2], y), point([chancel.l, cutV], y), point([chancel.l, bend], at(chancel.l)), top], slate)
  sheet(
    k,
    [
      point([chancel.l, bend], at(chancel.l)),
      point([chancel.l, 28.76], at(chancel.l)),
      point([u, 28.76], apex),
      top,
    ],
    slate
  )
  for (const p of [o[0], o[1], o[2]]) k.rod(p[0], y + 0.03, -p[1], u, apex + 0.03, -v, 0.07, tile, 6)
  k.rod(u, apex + 0.03, -v, u, apex + 0.03, -28.76, 0.07, tile, 6)
  const edge: Vec2[] = [[o[0][0], 28.76], o[0], o[1], o[2], [chancel.l, cutV]]
  edge.slice(1).forEach((b, i) => {
    const a = edge[i]
    wall(k, local(b), local(a), (width) => {
      k.box(0, y - 0.03, 0.02, width + 0.06, 0.14, 0.12, '#b3b6b6')
      k.box(0, y - 0.1, -over / 2, width, 0.03, over + 0.04, '#d9d3c4')
    })
  })
  // Lead cap and cross
  k.cyl(u, apex + 0.05, -v, 0.16, 0.34, 0.24, lead, 8)
  k.box(u, apex + 0.55, -v, 0.09, 0.85, 0.09, lead)
  k.box(u, apex + 0.68, -v, 0.5, 0.09, 0.09, lead)
}

function southParts({ k, foot }: Site) {
  // Chancel
  const { l, r, deep, eaves, ridge } = chancel,
    mid = (l + r) / 2,
    h = (r - l) / 2,
    from = nave.deep - 0.3
  for (const s of both)
    side(k, s, s < 0 ? l : r, () => {
      const [a, b] = [s * from, s * deep].sort((p, q) => p - q)
      plate(k, rect(a, foot, b, eaves), [], 0, stone)
      string(k, a, b, eaves - 0.55)
      k.box((a + b) / 2, eaves - 0.04, 0.1, b - a, 0.14, 0.24, '#5d6266')
    })
  ridged(k, 'v', from, deep - 0.2, mid, h + 0.16, eaves - 0.09, ridge)
  south(k, deep, () => {
    const window: Square = { x: -mid, w: 2, sill: 4.4, top: 6.3, n: 3 }
    plate(
      k,
      [
        [-r, foot],
        [-l, foot],
        [-l, eaves + 0.3],
        [-mid, ridge + 0.4],
        [-r, eaves + 0.3],
      ],
      [squareHole(window)],
      0,
      stone
    )
    square(k, window)
    coping(k, -mid, h, eaves + 0.3, ridge + 0.42)
    gableCross(k, -mid, ridge + 0.45, -0.14, 1)
    for (const s of both) {
      plate(k, light(-mid + s * (h - 0.35), 0.24, eaves - 0.75, eaves - 0.35, eaves - 0.15), [], 0.012, mould)
      k.box(-mid + s * (h - 0.35), eaves - 0.86, 0.06, 0.4, 0.12, 0.16, mould)
    }
  })

  // Rooms beside the west transept
  const w: Transept = transepts[1],
    start = w.v + w.half
  side(k, 1, wing.r, () => {
    const windows: Plain[] = [29.6, 32.2, 34.8].flatMap((x) => [
      { x, w: 1.1, sill: 0.9, top: 2.1 },
      { x, w: 0.95, sill: 4.1, top: 5.15 },
    ])
    plate(k, rect(start - 0.2, foot, wing.deep, wing.eaves), windows.map(plainHole), 0, stone)
    for (const o of windows) plainWindow(k, o)
    string(k, start, wing.deep, wing.eaves - 0.14, 0.1, 0.12)
    k.box((start + wing.deep) / 2, wing.eaves - 0.02, 0.2, wing.deep - start, 0.12, 0.14, pipe)
    drain(k, wing.deep - 0.5, foot + 0.3, wing.eaves - 0.35)
  })
  const ridgeU = (r + wing.r) / 2,
    reach = wing.r - ridgeU
  south(k, wing.deep, () =>
    plate(
      k,
      [
        [-wing.r, foot],
        [-r, foot],
        [-r, wing.eaves],
        [-ridgeU, wing.ridge],
        [-wing.r, wing.eaves],
      ],
      [],
      0,
      stone
    )
  )
  ridged(k, 'v', w.v, wing.deep + 0.12, ridgeU, reach + 0.1, wing.eaves - 0.04, wing.ridge)

  // Hall behind
  const at = ([a, b]: Vec2): Vec2 => [a, -b]
  const eave = 4.4,
    top = 7.3
  rear.forEach((a, i) => {
    const b = rear[(i + 1) % 4],
      gable = i % 2 === 0
    wall(k, at(a), at(b), (width) => {
      const windows: Plain[] = gable
        ? i
          ? []
          : [
              { x: -1.6, w: 1.2, sill: 0.95, top: 2.5 },
              { x: 1.6, w: 1.2, sill: 0.95, top: 2.5 },
            ]
        : i === 1
          ? [-4.6, -1.6, 1.6, 4.6].map((x) => ({ x, w: 1.7, sill: 1.1, top: 3, n: 3 }))
          : []
      const edge = rect(-width / 2, foot, width / 2, eave)
      plate(k, gable ? [...edge.slice(0, 3), [0, top], edge[3]] : edge, windows.map(plainHole), 0, stone)
      for (const o of windows) plainWindow(k, o)
      if (gable) coping(k, 0, width / 2 - 0.1, eave + 0.14, top + 0.24, 0.3)
      else {
        k.box(0, eave - 0.04, 0.1, width, 0.12, 0.16, pipe)
        plinth(k, -width / 2, width / 2, foot, 0.4, 0.06)
      }
    })
  })
  const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const [m, n] = [middle(rear[0], rear[1]), middle(rear[2], rear[3])],
    p = ([a, b]: Vec2, y: number): [number, number, number] => [a, y, -b]
  sheet(k, [p(rear[1], eave), p(rear[2], eave), p(n, top), p(m, top)], slate)
  sheet(k, [p(rear[3], eave), p(rear[0], eave), p(m, top), p(n, top)], slate)
  k.rod(m[0], top + 0.02, -m[1], n[0], top + 0.02, -n[1], 0.08, tile, 6)
}

export default {
  id: churchId,
  name: 'Wesley Methodist Church',
  view: [645.5, -404.5, 642.4, -387.8, 5],
  mass(k: Kit, site: Feature) {
    const [a, b] = northFront,
      district = k.scope === 'district',
      level = foundationLevel(site)
    const lows = site.points.map(
      (p, i) => wallProfile(p, site.points[(i + 1) % site.points.length], level, -0.12).base
    )
    const place: Site = {
      k,
      foot: district ? Math.min(...lows) - 0.05 : -0.12,
      grade: (u, v) => (district ? walkHeight(...at(u, v)) - level : 0),
    }
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      northFrontWall(place)
      for (const s of [1, -1] as const) sidePorch(place, s)
      naveSides(place)
      for (const t of transepts) transept(place, t)
      canopy(place)
      gardenWall(place)
      lowHall(place)
      southParts(place)
    })
    if (district) terrain(k, () => churchGround(k))
    return true
  },
} satisfies BuildingDetail
