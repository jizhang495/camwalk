import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { chapelOrigin, chapelYaw, plan, porch, turret } from '../regional/johnsChapelPlan'
import {
  arcade,
  ashlar,
  balustrade,
  both,
  buttress,
  circle,
  cornice,
  crockets,
  downpipe,
  dressed,
  face,
  figure,
  finial,
  flank,
  foil,
  hollow,
  iron,
  lead,
  pane,
  pier,
  pink,
  pinnacle,
  recess,
  rect,
  ring,
  setOff,
  sides,
  slope,
  string,
  traceried,
  trefoilHead,
  weathered,
  type Buttress,
  type Window,
} from '../regional/johnsChapelStone'
import { bellTower, lowerStage, rib, tower, westFront } from '../regional/johnsChapelTower'
import { mould, outline } from '../regional/jesusChapelWork'
import { sheet, type Point } from '../regional/magdaleneCourt'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// St John's College Chapel by George Gilbert Scott, 1863 to 1869, in Ancaster
// stone: an antechapel with transepts under a tall tower, seven bays and an apse
// of five sides, with the organ chamber on the north. Listed grade I in entry
// 1332216. Shapes and levels follow these views and the laser survey of 2019.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College_Chapel_Court,_Cambridge,_UK_-_Diliff.jpg
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_03.JPG
// https://commons.wikimedia.org/wiki/File:St_John%27s_College_Chapel_exterior,_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:St_John%27s_College_Chapel_from_NE.jpg
// https://www.geograph.org.uk/photo/7790615
// https://www.geograph.org.uk/photo/4357815
const head = 15.05,
  rail = 15.2,
  gutter = 15.3,
  ridge = 23.9,
  foot = -0.35
const { half, apse, west, south, north, organ, buttresses } = plan

// ---- Windows. Tracery is measured from the middle of the springing.
const nave: Window = {
  half: 1.35,
  sill: 5.7,
  spring: 10.4,
  rise: 2.7,
  lights: 3,
  head: 0.66,
  holes: [],
  low: 5.08,
  shafts: pink,
  teeth: true,
}
const up = Math.PI / 2
/** Small three-sided opening that points along an angle. */
const dart = (x: number, y: number, r: number, turn = up) => circle(x, y, r, 3, turn)
/** Three circles in a triangle, the upper one with its own number of lobes. */
const triad = (top: number, low: number): Window => ({
  ...nave,
  holes: [
    foil(0, 2, 0.42, top, up, top > 3 ? 4 : 5),
    ...both.map((s) => foil(s * 0.54, 1.17, 0.46, low, up, low > 3 ? 4 : 5)),
    dart(0, 1.5, 0.12, -up),
    ...both.map((s) => dart(s * 1.12, 0.83, 0.1, up)),
  ],
  rings: [[0, 2, 0.47], ...both.map((s): [number, number, number] => [s * 0.54, 1.17, 0.51])],
})
/** One wide circle over the middle light with a tall opening on either side. */
const wheel = (fill: Vec2[][]): Window => ({
  ...nave,
  holes: [
    ...fill,
    ...both.flatMap((s) => [
      [
        [0.75, 0.87],
        [0.93, 0.78],
        [1.08, 0.82],
        [1.07, 1],
        [0.95, 1.12],
        [0.86, 1.38],
        [0.82, 1.12],
      ].map(([x, y]): Vec2 => [s * x, y]),
      dart(s * 0.44, 0.82, 0.13, -up),
    ]),
    dart(0, 2.47, 0.1, up),
  ],
  rings: [[0, 1.66, 0.72]],
})
const hub = 1.66
const about = (n: number, d: number, turn: number, paint: (x: number, y: number, t: number) => Vec2[]) =>
  Array.from({ length: n }, (_, i) => {
    const t = turn + (2 * Math.PI * i) / n
    return paint(d * Math.cos(t), hub + d * Math.sin(t), t)
  })
const between = about(3, 0.55, -up, (x, y, t) => dart(x, y, 0.13, t))
/** Three plain round openings. */
const plums = wheel([...about(3, 0.36, up, (x, y) => circle(x, y, 0.3, 10)), ...between])
/** Star of eight points with a dart between each pair. */
const rosette = wheel([
  foil(0, hub, 0.41, 8, up, 2),
  ...about(8, 0.55, up + Math.PI / 8, (x, y, t) => dart(x, y, 0.13, t + Math.PI)),
])
/** Three trefoils. */
const clover = wheel([...about(3, 0.345, up, (x, y, t) => foil(x, y, 0.33, 3, t, 5)), ...between])
/** Three leaves that leave three curved triangles open. */
const leaves = wheel([
  ...about(3, 0, -up, (_x, _y, t) =>
    [
      [0.12, 0],
      [0.36, -0.42],
      [0.64, -0.5],
      [0.62, 0],
      [0.64, 0.5],
      [0.36, 0.42],
    ].map(([r, w]): Vec2 => [r * Math.cos(t + w), hub + r * Math.sin(t + w)])
  ),
  ...about(3, 0.5, up, (x, y, t) => dart(x, y, 0.16, t + Math.PI)),
])
/** One great circle with six lobes, in both transepts. */
const great = wheel([foil(0, hub, 0.67, 6, up, 4)])
/** The same tracery in a narrower bay. */
function scaled(o: Window, wide: number): Window {
  const f = wide / o.half
  return {
    ...o,
    half: wide,
    rise: o.rise * f,
    head: o.head * f,
    holes: o.holes.map((h) => h.map(([x, y]): Vec2 => [x * f, y * f])),
    rings: o.rings?.map(([x, y, r]) => [x * f, y * f, r * f]),
  }
}
const round: Window = {
  ...nave,
  half: 0.95,
  rise: 2.45,
  lights: 2,
  head: 0.84,
  holes: [
    foil(0, 1.38, 0.55, 6, up, 4),
    dart(0, 0.62, 0.12, -up),
    ...both.map((s) => dart(s * 0.78, 0.97, 0.09, up)),
  ],
  rings: [[0, 1.38, 0.6]],
  splay: [
    [0.42, 0],
    [0.42, -0.18],
    [0.27, -0.21],
    [0.25, -0.38],
    [0.08, -0.41],
    [0, -0.55],
  ],
}
const blind: Window = {
  half: 0.72,
  sill: 5.4,
  spring: 10.6,
  rise: 1.75,
  lights: 2,
  head: 0.5,
  holes: [foil(0, 0.95, 0.39, 4, up, 4)],
  rings: [[0, 0.95, 0.44]],
  low: 5.08,
  splay: [
    [0.32, 0],
    [0.32, -0.16],
    [0.16, -0.2],
    [0, -0.36],
  ],
  steps: 4,
  shafts: pink,
  blind: true,
}

/** Wall between two points of the plan, seen from outdoors with x = 0 in its middle. */
function wall(k: Kit, a: Vec2, b: Vec2, paint: (half: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
    paint(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)
  )
}
function plinth(k: Kit, l: number, r: number) {
  const x = (l + r) / 2
  k.box(x, (foot + 0.6) / 2, 0.06, r - l, 0.6 - foot, 0.28, ashlar)
  k.box(x, 0.84, 0.03, r - l, 0.46, 0.22, dressed)
  k.box(x, 1.52, 0.02, r - l, 0.13, 0.2, dressed)
}
type Bay = { x: number; window?: Window; arches?: [l: number, r: number, n: number]; pierced?: boolean }
/** Stretch of wall with its windows, blind arcade, strings and cornice. */
function bays(k: Kit, l: number, r: number, list: Bay[], top = head) {
  const holes: Vec2[][] = []
  for (const { x, window, arches, pierced } of list) {
    if (arches) holes.push(...arcade(k, ...arches, pierced))
    if (window) {
      holes.push(recess(window, x))
      traceried(k, x, window)
    }
  }
  face(k, rect(l, r, foot, top + 0.1), holes, ashlar)
  plinth(k, l, r)
  string(k, l, r, 4.99, 0.13, 0.14)
  cornice(k, l, r, top)
}

/** Rose in a gable: a deep moulded ring round a plate of tracery. */
function rose(k: Kit, x: number, y: number, r: number, kind: 'foils' | 'star' | 'small') {
  const n = kind === 'small' ? 16 : 24,
    glass = kind === 'small' ? '#465d7e' : pane,
    d = r / 1.25
  const at = (g: number) => circle(x, y, r + g * d, n)
  const rings: [number, number, number, number][] = [
    [0.42, 0.06, 0.52, 0],
    [0.42, 0.06, 0.42, -0.14],
    [0.24, -0.2, 0.42, -0.14],
    [0.2, -0.36, 0.24, -0.2],
    [0, -0.44, 0.2, -0.36],
  ]
  // The small ones are no deeper than they are wide.
  const deep = kind === 'small' ? 0.6 : 1
  for (const [g, z, o, back] of rings) ring(k, at(g), at(o), z * deep, dressed, back * deep)
  const holes =
    kind === 'small'
      ? [foil(x, y, r * 0.94, 5, up, 4)]
      : kind === 'foils'
        ? [
            foil(x, y, r * 0.23, 5),
            ...Array.from({ length: 5 }, (_, i) => {
              const t = Math.PI / 2 + (2 * Math.PI * i) / 5
              return foil(x + r * 0.61 * Math.cos(t), y + r * 0.61 * Math.sin(t), r * 0.335, 5, t, 4)
            }),
          ]
        : [
            // Five long points of a star with a triangle of glass between each pair.
            circle(x, y, r * 0.36, 5, -Math.PI / 2),
            ...Array.from({ length: 5 }, (_, i): Vec2[] => {
              const t = Math.PI / 2 + (2 * Math.PI * i) / 5,
                p = (q: number, w: number): Vec2 => [x + r * q * Math.cos(t + w), y + r * q * Math.sin(t + w)]
              return [p(0.46, -0.5), p(0.9, 0), p(0.46, 0.5)]
            }),
            ...Array.from({ length: 5 }, (_, i): Vec2[] => {
              const t = -Math.PI / 2 + (2 * Math.PI * i) / 5,
                p = (q: number, w: number): Vec2 => [x + r * q * Math.cos(t + w), y + r * q * Math.sin(t + w)]
              return [p(0.56, 0), p(0.88, 0.45), p(0.94, 0.15), p(0.94, -0.15), p(0.88, -0.45)]
            }),
          ]
  face(k, at(0), holes, dressed, -0.44 * deep)
  for (const h of holes) sides(k, h, -0.44 * deep, -0.58 * deep, dressed)
  face(k, circle(x, y, r, 12), [], glass, -0.58 * deep)
  return at(0.42)
}

/** Iron cross on the ridge. */
function cross(k: Kit, u: number, y: number, v: number, h: number) {
  k.at(u, y, v, Math.PI / 2, () => {
    k.cyl(0, 0.12, 0, 0.06, 0.16, 0.5, iron, 6)
    k.box(0, h / 2, 0, 0.055, h, 0.055, iron)
    k.box(0, h * 0.72, 0, h * 0.42, 0.055, 0.055, iron)
    for (const [x, t] of [
      [-0.21 * h, h * 0.72],
      [0.21 * h, h * 0.72],
      [0, h],
    ])
      k.box(x, t, 0, 0.12, 0.12, 0.05, iron, 0, 0, Math.PI / 4)
  })
}

function buttressRow(k: Kit, list: number[], o: Buttress = {}) {
  for (const x of list) buttress(k, x, { base: foot, ...o })
}

/** Gable of a transept behind the parapet, with its rose, coping and leafy finial. */
function gable(k: Kit, x: number, kind: 'foils' | 'star') {
  const g = 4.95,
    low = head,
    top = 23.35,
    y = 19.1
  k.at(x, 0, -0.62, 0, () => {
    face(
      k,
      [
        [-g, low],
        [g, low],
        [0, top],
      ],
      [rose(k, 0, y, 1.25, kind)],
      ashlar
    )
    for (const s of both) {
      rib(k, [s * (g + 0.05), low + 0.1], [0, top + 0.1], -0.12, 0.2, 0.5, weathered)
      k.box(s * (g - 0.35), low + 0.55, -0.1, 0.5, 0.7, 0.44, dressed)
    }
    // Openwork disc on a stem.
    k.cyl(0, top + 0.5, -0.1, 0.12, 0.2, 0.9, dressed, 6)
    const disc = [0.24, 0.56].map((r) => foil(0, top + 1.75, r, 8, Math.PI / 2, 2))
    for (const [z, b] of [
      [0, 0],
      [-0.2, -0.2],
    ])
      ring(k, disc[0], disc[1], z, dressed, b)
    ring(k, disc[1], disc[1], 0, dressed, -0.2)
    k.box(0, top + 1.55, -0.1, 0.13, 1.4, 0.13, dressed)
    k.box(0, top + 1.75, -0.1, 1, 0.13, 0.13, dressed)
  })
}

/** Flat lead behind a parapet. */
function leads(k: Kit, ring: Vec2[]) {
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]].map(([u, v]): Point => [u, gutter, v])
    k.tri(a, b, c, lead)
  }
}

function choir(k: Kit) {
  const e = half - 0.55,
    p = buttresses
  // South side, seven bays from the porch to the apse.
  const order = [plums, triad(3, 6), rosette, triad(3, 3), clover, triad(4, 6), leaves]
  wall(k, [0, half], [apse, half], (h) => {
    const x = (u: number) => u - h
    const edges = [...p, apse]
    bays(
      k,
      -h,
      h,
      edges.map((right, i) => {
        const left = i ? edges[i - 1] : porch.east - 0.5,
          l = x(left + 0.62),
          r = x(right - 0.62)
        return { x: i ? (l + r) / 2 : x(3), window: order[i], arches: [l, r, i ? 4 : 3] }
      })
    )
    buttressRow(k, p.map(x))
    for (const u of p) downpipe(k, x(u) - 0.68, head, 0.6)
    edges.forEach((right, i) => balustrade(k, x(i ? edges[i - 1] + 0.36 : 0.35), x(right - 0.36), rail))
  })
  // North side, broken by the organ chamber.
  const n = [p[0], p[1], p[2], organ.west]
  wall(k, [organ.west, -half], [0, -half], (h) => {
    const x = (u: number) => h - u
    bays(
      k,
      -h,
      h,
      n.map((right, i) => {
        const l = x(right - (i < 3 ? 0.62 : 0.2)),
          r = x(i ? n[i - 1] + 0.62 : 0.92)
        return {
          x: (l + r) / 2,
          window: [triad(4, 6), leaves, rosette, round][i],
          arches: [l, r, i === 3 ? 3 : i ? 4 : 5],
        }
      })
    )
    buttressRow(k, p.slice(0, 3).map(x))
    // One more stands in the corner of the transept.
    buttressRow(k, [x(0.3)], { out: 1 })
    for (const u of p.slice(0, 3)) downpipe(k, x(u) + 0.68, head, 0.6)
    n.forEach((right, i) => balustrade(k, x(right - (i < 3 ? 0.36 : 0)), x(i ? n[i - 1] + 0.36 : 0.7), rail))
  })
  wall(k, [apse, -half], [organ.east, -half], (h) => {
    bays(k, -h, h, [{ x: -0.1, window: triad(3, 3), arches: [-h + 0.62, h - 0.2, 5] }])
    balustrade(k, -h + 0.36, h, rail)
  })
  // Five sides of a decagon round the east end.
  const at = (i: number, r: number): Vec2 => {
    const t = Math.PI / 2 - (i * Math.PI) / 5
    return [apse + r * Math.cos(t), r * Math.sin(t)]
  }
  for (let i = 0; i < 5; i++)
    wall(k, at(i, half), at(i + 1, half), (h) => {
      bays(k, -h, h, [{ x: 0, window: round, arches: [-h + 0.66, h - 0.66, 3] }])
      balustrade(k, -h + 0.42, h - 0.42, rail)
    })
  for (let i = 0; i < 6; i++) {
    const [u, v] = at(i, half - 0.06)
    k.at(u, 0, v, (i * Math.PI) / 5, () => buttressRow(k, [0], { tip: 20.6 }))
  }
  for (const s of both) {
    leads(k, [
      [0, s * half],
      [apse, s * half],
      [apse, s * e],
      [0, s * e],
    ])
    slope(k, [
      [0.2, gutter, s * e],
      [apse, gutter, s * e],
      [apse, ridge, 0],
      [0.2, ridge, 0],
    ])
  }
  for (let i = 0; i < 5; i++) {
    leads(k, [at(i, half), at(i + 1, half), at(i + 1, e), at(i, e)])
    const [a, b] = [at(i, e), at(i + 1, e)]
    slope(k, [
      [a[0], gutter, a[1]],
      [b[0], gutter, b[1]],
      [apse, ridge, 0],
    ])
    if (i) k.rod(a[0], gutter + 0.04, a[1], apse, ridge + 0.04, 0, 0.07, lead, 6)
  }
  k.box((apse + 0.3) / 2, ridge + 0.04, 0, apse - 0.3, 0.13, 0.26, weathered)
  cross(k, apse, ridge, 0, 2.7)
}

/** Organ chamber: two bays of tall blind arches in pairs, each with a small rose above. */
function organChamber(k: Kit) {
  const { west: w, east: e, front: f } = organ,
    top = head + 0.35,
    mid = (w + e) / 2,
    y = 13.72
  wall(k, [e, f], [w, f], (h) => {
    const holes: Vec2[][] = []
    for (const s of both) {
      const x = (s * h) / 2 + s * 0.02
      for (const t of both) {
        holes.push(recess(blind, x + t * 1.07))
        traceried(k, x + t * 1.07, blind)
      }
      holes.push(rose(k, x, y, 0.58, 'small'), ...arcade(k, x - 2.05, x + 2.05, 4, true))
    }
    face(k, rect(-h, h, foot, top + 0.1), holes, ashlar)
    plinth(k, -h, h)
    string(k, -h, h, 4.99, 0.13, 0.14)
    cornice(k, -h, h, top)
    buttressRow(k, [-h + 0.32, 0, h - 0.32], { top, tip: 20.7, out: 0.86, w: 0.95 })
    for (const s of both) balustrade(k, s < 0 ? -h + 0.7 : 0.38, s < 0 ? -0.38 : h - 0.7, top + 0.15)
  })
  const side = { ...triad(3, 3), blind: true }
  for (const s of both) {
    const u = s > 0 ? e : w
    wall(k, s > 0 ? [u, -half] : [u, f], s > 0 ? [u, f] : [u, -half], (h) => {
      const x = -s * 0.15
      bays(k, -h, h, [{ x, window: side, arches: [x - 1.85, x + 1.85, 4], pierced: s > 0 }], top)
      balustrade(k, -h + (s > 0 ? 0 : 0.7), h - (s > 0 ? 0.7 : 0), top + 0.15)
    })
  }
  // Hipped roof with its own ridge, merging into the slope of the choir.
  const [l, r, n, d] = [w + 0.55, e - 0.55, f + 0.55, -4.7],
    g = gutter + 0.3,
    peak = 20.9,
    v = f + 2.7
  const box: Vec2[] = [
    [l, n],
    [r, n],
    [r, d],
    [l, d],
  ]
  sheet(k, [w, g - 0.02, f], [e, g - 0.02, f], [e, g - 0.02, -half + 0.6], [w, g - 0.02, -half + 0.6], lead)
  const [a, b, c, q] = box.map(([u, z]): Point => [u, g, z]),
    p: Point = [l + 3.1, peak, v],
    t: Point = [r - 3.1, peak, v]
  slope(k, [a, b, t, p])
  slope(k, [b, c, t])
  slope(k, [c, q, p, t])
  slope(k, [q, a, p])
  k.box(mid, peak + 0.03, v, t[0] - p[0] + 0.1, 0.1, 0.2, lead)
  for (const [m, o] of [
    [a, p],
    [b, t],
  ])
    k.rod(m[0], m[1] + 0.03, m[2], o[0], o[1] + 0.03, o[2], 0.06, lead, 6)
  for (const m of [p, t]) cross(k, m[0], peak, v, 2.2)
}

/** Arms of the antechapel under and beside the tower. */
function transepts(k: Kit) {
  const mid = (west + south.east) / 2,
    top = 22.9
  for (const s of both) {
    const { front, east } = s > 0 ? south : north,
      z = Math.abs(front)
    // Side walls towards the choir and Chapel Court.
    const spec = s > 0 ? great : scaled(great, 1.05)
    const span: [Vec2, Vec2] = [
      [east, s * half],
      [east, front],
    ]
    if (s > 0) span.reverse()
    wall(k, ...span, (h) => {
      bays(k, -h, h, [{ x: s > 0 ? 0.55 : -0.12, window: spec }])
      balustrade(k, -h + (s > 0 ? 1.2 : 0.3), h - 0.35, rail)
      if (s < 0) buttressRow(k, [h - 0.4], { statue: false, out: 0.8, w: 0.86 })
    })
    const back: [Vec2, Vec2] = [
      [west, front],
      [west, s * tower.half],
    ]
    if (s > 0) back.reverse()
    wall(k, ...back, (h) => {
      const x = s > 0 ? -0.1 : 0.05
      const light = s > 0 ? triad(4, 4) : scaled(triad(4, 4), 1.15)
      face(k, rect(-h, h, 3.2, head + 0.1), [recess(light, x)], ashlar)
      traceried(k, x, light)
      cornice(k, -h, h, head)
      balustrade(k, -h + (s > 0 ? 0.2 : 0.5), h - (s > 0 ? 0.5 : 0.2), rail)
      buttressRow(k, [s * (h - 0.6)], { statue: false, out: 0.82 })
    })
    // Front with the gable set back behind the parapet.
    const line: [Vec2, Vec2] = [
      [west, front],
      [s > 0 ? turret.u - 1.2 : east, front],
    ]
    if (s < 0) line.reverse()
    wall(k, ...line, (h) => {
      const x = s > 0 ? mid - (west + turret.u - 1.2) / 2 : (west + east) / 2 - mid
      const wide = triad(4, 6)
      if (s > 0) {
        face(k, rect(-h, h, foot, head + 0.1), [], ashlar)
        cornice(k, -h, h, head)
      } else {
        bays(k, -h, h, [{ x: 0, window: wide }])
        buttressRow(k, [-h + 0.62, h - 0.62], { statue: false, out: 0.8 })
      }
      balustrade(k, -h + (s > 0 ? 0.4 : 1), -0.3, rail)
      balustrade(k, 0.3, h - (s > 0 ? 0 : 1), rail)
      k.box(0, rail + 0.65, 0.02, 0.6, 1.3, 0.34, ashlar)
      gable(k, x, s > 0 ? 'foils' : 'star')
    })
    // Roof and the lead on either side of it.
    const e = 4.95,
      g = gutter
    for (const t of both)
      slope(k, [
        [mid + t * e, g, s * 5.7],
        [mid + t * e, g, s * (z - 0.7)],
        [mid, top, s * (z - 0.7)],
        [mid, top, s * 5.7],
      ])
    k.box(mid, top + 0.04, s * ((z - 0.7 + tower.half) / 2), 0.24, 0.12, z - 0.7 - tower.half, weathered)
    leads(k, [
      [west, s * 5.9],
      [east, s * 5.9],
      [east, front],
      [west, front],
    ])
  }
  // Above the lead of the cloister the west wall steps back.
  k.box(-12.02, 3.1, 0.95, 0.86, 0.5, 23.9, weathered)
  k.box(-12.02, 1.3, 0.95, 0.86, 3.3, 23.9, ashlar)
}
/** Faces of a regular octagon, from one height and half width to another. */
function octagon(k: Kit, low: number, r: number, high: number, q: number, tint: string) {
  for (let i = 0; i < 8; i++) {
    const at = (j: number, d: number, y: number): Point => {
      const t = ((j + 0.5) * Math.PI) / 4,
        m = d / Math.cos(Math.PI / 8)
      return [m * Math.sin(t), y, m * Math.cos(t)]
    }
    const w = r * 0.83,
      v = q * 0.83
    sheet(k, at(i - 1, r, low), at(i, r, low), at(i, q, high), at(i - 1, q, high), tint, [
      [-w, 2 * low],
      [w, 2 * low],
      [v, 2 * high],
      [-v, 2 * high],
    ])
  }
}
/** Stair turret with its stone spire on the corner of the south transept. */
function stairTurret(k: Kit) {
  const { u, v, foot: r, shaft: q } = turret
  k.at(u, 0, v, 0, () => {
    const course = (y: number, d: number, h: number, tint = dressed) =>
      k.cyl(0, y, 0, d / Math.cos(Math.PI / 8), d / Math.cos(Math.PI / 8), h, tint, 8, 0, Math.PI / 8)
    octagon(k, foot, r + 0.18, 0.62, r + 0.18, ashlar)
    octagon(k, 0.62, r + 0.18, 1.1, r + 0.08, dressed)
    octagon(k, 1.1, r, 10.65, r, ashlar)
    course(1.45, r + 0.07, 0.12)
    course(4.97, r + 0.07, 0.13)
    course(10.65, r + 0.08, 0.14, weathered)
    octagon(k, 10.7, r + 0.03, 13, q, weathered)
    octagon(k, 13, q, 20.45, q, ashlar)
    course(15.05, q + 0.16, 0.24)
    course(15.22, q + 0.08, 0.14, weathered)
    course(20.5, q + 0.12, 0.26)
    const step = Math.PI / 4
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, i * step, () => {
        // Small gabled buttresses at the foot of the upper stage.
        if (i % 2) {
          pier(k, 0, 0.62, 11, 13.4, r - 0.12, ashlar, q - 0.1)
          k.tri([-0.42, 13.4, r - 0.1], [0.42, 13.4, r - 0.1], [0, 14.5, r - 0.1], dressed)
          for (const s of both)
            sheet(
              k,
              [s * 0.42, 13.4, r - 0.1],
              [s * 0.42, 13.4, q - 0.1],
              [0, 14.5, q - 0.1],
              [0, 14.5, r - 0.1],
              weathered
            )
        }
        const w = q * 0.414
        k.at(w, 0, q + 0.02, Math.PI / 8, () => {
          k.cyl(0, 16.6, 0, 0.06, 0.06, 2.5, dressed, 6)
          k.box(0, 17.85, 0, 0.22, 0.2, 0.22, dressed)
          k.box(0, 19.2, 0, 0.09, 2.6, 0.09, dressed)
          finial(k, 0, 20.2, 0.02, 0.2)
        })
        const arch = trefoilHead(0, 17.95, 0.78, 0.72)
        face(k, [[-0.5, 17.95], ...arch, [0.5, 17.95], [0.04, 20.1], [-0.04, 20.1]], [], dressed, q + 0.1)
        face(k, foil(0, 19.15, 0.13, 5), [], hollow, q + 0.112)
        for (const s of both) rib(k, [s * 0.52, 17.98], [0, 20.1], q + 0.12, 0.07, 0.1)
        finial(k, 0, 20.2, q + 0.1, 0.2)
        k.box(0, 16.9, q, 0.1, 0.95, 0.03, '#1f1e1c')
        if (i < 3) for (const y of [3.2, 6.6, 12.2]) k.box(0, y, y > 11 ? 1.45 : r, 0.1, 0.72, 0.03, '#1f1e1c')
      })
    // Low door of the stair, towards the lawn.
    k.at(0, 0, 0, Math.PI / 4, () => {
      const arch = { half: 0.42, spring: 1.5, rise: 0.55 }
      face(k, outline(arch, 0.02, 0, 4), [], '#4a3728', r + 0.2)
      mould(
        k,
        [0.15, 0.1, 0].map((g) => outline(arch, 0.02, g, 4)),
        [r, r + 0.3, r + 0.2],
        dressed
      )
      k.box(0, 0.02, r + 0.3, 1.2, 0.12, 0.4, weathered)
      k.box(0.28, 0.98, r + 0.21, 0.05, 0.12, 0.03, iron)
      for (const y of [0.45, 1.45]) k.box(-0.08, y, r + 0.21, 0.6, 0.05, 0.02, iron)
    })
    octagon(k, 20.62, q + 0.14, 27.5, 0.07, dressed)
    for (const [y, h] of [
      [22, 0.3],
      [24, 0.3],
    ]) {
      const at = (t: number) => 0.09 + ((q + 0.07) * (27.5 - t)) / 6.88
      octagon(k, y, at(y), y + h, at(y + h), weathered)
    }
    finial(k, 0, 27.7, 0, 0.3)
    k.box(0, 28.25, 0, 0.12, 0.9, 0.12, dressed)
    k.box(0, 28.2, 0, 0.62, 0.17, 0.17, dressed, 0, -0.7)
  })
}

/** Gabled porch in the corner between the transept and the first bay. */
function southPorch(k: Kit) {
  const { east: e, south: s, north: n } = porch
  wall(k, [e, s], [e, n], (h) => {
    const arch = { half: 1.12, spring: 3.45, rise: 2.35 },
      line = (g: number) => outline(arch, foot, g, 7),
      eave = 4.75,
      apex = 9.35
    const orders: [number, number][] = [
      [0.55, 0],
      [0.55, -0.14],
      [0.36, -0.18],
      [0.34, -0.36],
      [0.16, -0.4],
      [0.14, -0.56],
      [0, -0.62],
    ]
    mould(
      k,
      orders.map(([g]) => line(g)),
      orders.map(([, z]) => z),
      dressed
    )
    mould(
      k,
      [0.7, 0.67, 0.55].map((g) => outline(arch, 3.45, g, 7)),
      [0.02, 0.13, 0.05],
      dressed
    )
    face(
      k,
      [
        [-h, foot],
        [h, foot],
        [h, eave],
        [0, apex],
        [-h, eave],
      ],
      [line(0.55)],
      ashlar
    )
    for (const t of both) {
      for (const [g, z] of [
        [0.45, -0.08],
        [0.25, -0.28],
      ]) {
        k.cyl(t * (1.12 + g), 1.95, z, 0.065, 0.065, 2.9, pink, 7)
        k.box(t * (1.12 + g), 3.42, z, 0.2, 0.2, 0.2, dressed)
        k.box(t * (1.12 + g), 0.4, z, 0.2, 0.3, 0.2, dressed)
      }
      rib(k, [t * (h + 0.1), eave - 0.1], [0, apex + 0.12], -0.04, 0.2, 0.34)
      crockets(
        k,
        [t * (h + 0.16), eave - 0.05, 0.06],
        [0, apex + 0.22, 0.06],
        13,
        [t * 0.9, 0.42, 0],
        0.26,
        weathered
      )
      rib(k, [t * 1.45, 5.55], [0, 8.75], 0.03, 0.08, 0.1)
      k.box(t * h, eave - 0.12, 0, 0.34, 0.3, 0.42, dressed)
    }
    // Carved group in a quatrefoil over the arch.
    const frame = [0.44, 0.56].map((r) => foil(0, 7.35, r, 4, up, 4))
    ring(k, frame[0], frame[1], 0.07, dressed, 0)
    face(k, frame[0], [], hollow, 0.01)
    figure(k, 0, 6.98, 0.07, 0.74)
    finial(k, 0, apex + 0.45, -0.04, 0.4)
    finial(k, 0, apex + 1, -0.04, 0.3)
    plinthPieces(k, h)
    // Stone roof and the wall below it on the side of the lawn.
    const back = -(e - south.east)
    for (const t of both) {
      const l = Math.hypot(h, apex - eave)
      sheet(
        k,
        [t * (h + 0.12), eave - 0.1, -0.1],
        [t * (h + 0.12), eave - 0.1, back],
        [0, apex, back],
        [0, apex, -0.1],
        weathered,
        [
          [0, 0],
          [-2 * back, 0],
          [-2 * back, 1.5 * l],
          [0, 1.5 * l],
        ]
      )
      flank(k, t * h, foot, eave, 0, back)
      // Inner walls with a row of shafts.
      flank(k, t * 1.3, foot, 6.4, -0.6, back)
      for (const z of [-0.95, -1.35, -1.75]) k.cyl(t * 1.24, 1.9, z, 0.06, 0.06, 3, pink, 6)
      k.box(t * 1.22, 3.45, -1.35, 0.2, 0.16, 1.2, dressed)
    }
    sheet(k, [-1.3, 6.4, -0.6], [1.3, 6.4, -0.6], [1.3, 6.4, back], [-1.3, 6.4, back], hollow)
    k.box(0, 0.05, -0.75, 2.24, 0.22, 2.4, weathered)
    // Two oak doors with a statue on the pier between them.
    const z = back + 0.12
    face(k, rect(-1.3, 1.3, foot, 6.4), [], ashlar, back + 0.02)
    for (const t of both) {
      const leaf = { half: 0.42, spring: 2.5, rise: 0.55 }
      k.at(t * 0.56, 0, 0, 0, () => {
        face(k, outline(leaf, 0.16, 0, 4), [], '#3a2a1f', z)
        mould(k, [outline(leaf, 0.16, 0.12, 4), outline(leaf, 0.16, 0, 4)], [z + 0.14, z + 0.02], dressed)
        for (const y of [0.9, 2.1]) k.box(0, y, z + 0.02, 0.7, 0.06, 0.03, iron)
      })
    }
    figure(k, 0, 2.7, z + 0.22, 1.5)
    k.box(0, 2.55, z + 0.16, 0.4, 0.3, 0.4, dressed)
  })
}
function plinthPieces(k: Kit, h: number) {
  for (const t of both) k.box(t * (h - 0.16), (foot + 0.95) / 2, 0.02, 0.5, 0.95 - foot, 0.26, dressed)
}

function crossing(k: Kit) {
  const { u, half: h } = tower
  k.at(west, 0, 0, -Math.PI / 2, () => westFront(k, 3.2, 0.85))
  k.at(u + h, 0, 0, Math.PI / 2, () => lowerStage(k, 14, [-2.72, 2.72]))
  k.at(u, 0, h, 0, () => lowerStage(k, 14, [-2.72, 2.72]))
  k.at(u, 0, -h, Math.PI, () => lowerStage(k, 14, [-2.72, 2.72]))
  bellTower(k)
  // Pinnacle in the corner between the choir and the south transept.
  pinnacle(k, 0.05, half - 0.05, rail - 0.4, 20.2)
}

const model: BuildingDetail = {
  id: 'w158913949',
  name: 'St John’s College Chapel',
  aliases: ['St John’s Chapel', 'St John’s College Chapel tower'],
  view: [60, -484, 34.7, -476.3, 14],
  mass(k: Kit) {
    k.at(chapelOrigin[0], 0, chapelOrigin[1], chapelYaw, () => {
      choir(k)
      organChamber(k)
      transepts(k)
      crossing(k)
      stairTurret(k)
      southPorch(k)
    })
    return true
  },
}
export default model
