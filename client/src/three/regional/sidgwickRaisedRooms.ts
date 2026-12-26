import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { cutWall, hole, lining, pane, quad, screen, type Point } from './sidgwickFronts'
import { finish } from './sidgwickRaised'
import { flight, heights, hexagon, rooms, wings, type Room } from './sidgwickRaisedPlan'

// The rooms and the stair under the Raised Faculty Building, and the hexagonal hall
// beside it. Walls reach up into the hollows of the soffit, which hides their tops.
const ceiling = 3.6,
  black = finish.black,
  seam = 'enamel:#3b3f44',
  steel = 'metal:#c9cdcc'

/** Paint one side of a room, with X from its left end seen from outside. */
type Side = 'front' | 'right' | 'back' | 'left'
function against(k: Kit, [l, r, back, front]: Room, side: Side, paint: (w: number) => void) {
  if (side === 'front') k.at(l, 0, front, 0, () => paint(r - l))
  else if (side === 'back') k.at(r, 0, back, Math.PI, () => paint(r - l))
  else if (side === 'right') k.at(r, 0, front, Math.PI / 2, () => paint(front - back))
  else k.at(l, 0, back, -Math.PI / 2, () => paint(front - back))
}

/** Polished black slabs with fine pale seams. */
function slabs(k: Kit, w: number, gaps: [number, number][] = []) {
  for (const y of [0.62, 1.3, 1.98])
    for (const [a, b] of runs(w, gaps)) k.box((a + b) / 2, y, 0.001, b - a, 0.012, 0.006, seam)
  const n = Math.round(w / 0.95)
  for (let i = 1; i < n; i++) {
    const x = (w * i) / n
    if (!gaps.some(([a, b]) => x > a - 0.05 && x < b + 0.05)) k.box(x, 1.4, 0.001, 0.01, 2.8, 0.006, seam)
  }
}
function runs(w: number, gaps: [number, number][]) {
  const list: [number, number][] = []
  let left = 0
  for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0])) {
    if (a > left) list.push([left, a])
    left = b
  }
  if (w > left) list.push([left, w])
  return list
}

/** Two pale metal leaves with frosted glass, a grey panel and a dark light over them. */
function doors(k: Kit, x: number, w: number, z = 0) {
  const high = 2.12,
    head = 2.72
  pane(k, x, 0, z - 0.09, w, high, 'glass:#a9bcbd')
  k.box(x + w / 2, high + 0.17, z - 0.05, w, 0.3, 0.06, 'metal:#9aa09f')
  pane(k, x, high + 0.32, z - 0.09, w, head - high - 0.32, finish.glass[2])
  for (const y of [0.09, high, high + 0.33, head])
    k.box(x + w / 2, y, z - 0.03, w, y < 1 ? 0.2 : 0.06, 0.1, steel)
  for (const u of [0.04, w / 2 - 0.05, w / 2 + 0.05, w - 0.04])
    k.box(x + u, high / 2, z - 0.03, 0.08, high, 0.1, steel)
  for (const u of [0.04, w - 0.04]) k.box(x + u, (high + head) / 2, z - 0.03, 0.08, head - high, 0.1, steel)
  k.box(x + w / 2, 0.98, z - 0.035, w, 0.11, 0.08, steel)
  for (const s of [-1, 1])
    k.rod(x + w / 2 + s * 0.13, 0.8, z + 0.06, x + w / 2 + s * 0.13, 1.25, z + 0.06, 0.014, 'metal:#6f7577', 6)
}

/** The black stair hall under the south wing. */
export function stairHall(k: Kit) {
  const room = rooms.stairs
  for (const side of ['front', 'right', 'back', 'left'] as const)
    against(k, room, side, (w) => {
      if (side !== 'front') {
        pane(k, 0, -0.05, 0, w, ceiling + 0.05, black)
        return slabs(k, w)
      }
      // Two pairs of doors stand to either side of the pier in the middle.
      const [a, b] = [3.36, 8.35],
        wide = 1.6
      const upper = [hole(0.12, 2.3, 1.5, 0.42), hole(w - 1.62, 2.3, 1.5, 0.42)],
        slits = [hole(1.3, 0.72, 0.2, 1.5), hole(w - 1.5, 0.72, 0.2, 1.5)],
        ways = [hole(a, -0.05, wide, 2.8), hole(b, -0.05, wide, 2.8)]
      cutWall(k, w, -0.05, ceiling, [...upper, ...slits, ...ways], black)
      slabs(k, w, [
        [a, a + wide],
        [b, b + wide],
      ])
      for (const o of [...upper, ...slits]) {
        lining(k, o, 0.1, [steel, steel, steel, steel])
        screen(k, o, -0.08, [], [], steel, 'glass:#2f3a40', 0.05)
      }
      for (const o of ways) {
        lining(k, o, 0.12, [steel, steel, steel, 'plaster:#cfcecb'])
        doors(k, o.x, wide)
      }
    })
}

/** Glazed room in concrete frames at the west end of the south wing. */
export function cornerRoom(k: Kit) {
  const room = rooms.corner,
    { concrete, frame } = finish
  for (const side of ['front', 'right', 'back', 'left'] as const)
    against(k, room, side, (w) => {
      k.box(w / 2, 2.98, -0.1, w, 1.25, 0.2, concrete)
      for (const x of [0.14, w - 0.14]) k.box(x, 1.2, -0.1, 0.28, 2.5, 0.2, concrete)
      const o = hole(0.28, 0, w - 0.56, 2.36),
        n = Math.max(2, Math.round(o.w / 0.95))
      if (side === 'front') {
        // Dark boarding with a door that stands open on the photograph.
        pane(k, o.x, 0, -0.1, o.w, o.h, 'matte:#34363a')
        k.box(o.x + 1.6, 1.05, -0.07, 0.95, 2.1, 0.06, 'enamel:#25282b')
        return
      }
      k.box(o.x + o.w / 2, 0.2, -0.1, o.w, 0.4, 0.1, 'matte:#5d6062')
      screen(
        k,
        { ...o, y: 0.4, h: 1.96 },
        -0.12,
        Array.from({ length: n - 1 }, (_, i) => (o.w * (i + 1)) / n),
        [],
        frame,
        'glass:#5f7476'
      )
    })
}

/** Hall under the north wing with a grey metal door near its east end. */
export function northHall(k: Kit) {
  const brown = 'plaster:#83716a'
  for (const side of ['front', 'right', 'back', 'left'] as const)
    against(k, rooms.hall, side, (w) => {
      pane(k, 0, -0.05, 0, w, ceiling + 0.05, side === 'back' ? brown : black)
      if (side !== 'back') return slabs(k, w)
      const x = 0.12
      k.box(x + 0.75, 1.36, 0.02, 1.5, 2.8, 0.08, 'metal:#aeb2ae')
      k.box(x + 0.75, 2.42, 0.07, 1.3, 0.55, 0.03, 'metal:#8d9391')
      for (let i = 0; i < 6; i++) k.box(x + 0.75, 2.22 + i * 0.08, 0.09, 1.24, 0.02, 0.03, 'metal:#767c7b')
      k.box(x + 0.62, 1, 0.07, 0.95, 2, 0.04, 'metal:#8f9695')
      k.box(x + 1, 1.02, 0.12, 0.03, 0.16, 0.05, 'metal:#c9cdcc')
    })
}

/** Reception, glazed from the paving to the soffit on the court side. */
export function reception(k: Kit) {
  const glass = 'glass:#4a5f62',
    bar = 'metal:#3a3f43'
  for (const side of ['front', 'right', 'back', 'left'] as const)
    against(k, rooms.reception, side, (w) => {
      // The black wall stands just before the ends of the glazed sides.
      if (side === 'back')
        return k.at(0, 0, 0.006, 0, () => {
          pane(k, 0, -0.05, 0, w, ceiling + 0.05, black)
          slabs(k, w)
        })
      pane(k, 0, 2.5, -0.02, w, ceiling - 2.5, black)
      const n = Math.max(2, Math.round(w / 1.4)),
        o = hole(0, 0, w, 2.5)
      screen(
        k,
        o,
        -0.03,
        Array.from({ length: n - 1 }, (_, i) => (w * (i + 1)) / n),
        [2.08],
        bar,
        glass,
        0.07
      )
      if (side !== 'front') return
      // The doors stand in the middle of the front, with a mat before them.
      const x = (w * 5) / n
      doors(k, x + 0.02, w / n - 0.04, 0.12)
    })
}

/** Concrete flight with a saw-tooth edge and a thin black rail, 2017. */
export function openStair(k: Kit) {
  const { x, wide, foot, head, risers } = flight,
    rise = 2.8 / risers,
    going = (foot - head) / risers,
    grey = 'plaster:#b4b3b2',
    dark = 'metal:#1f2225'
  for (let i = 0; i < risers; i++) {
    const top = (i + 1) * rise,
      z = foot - (i + 0.5) * going
    // Solid steps on a sloping underside, one block for each.
    k.box(x, top - rise / 2 - (i ? 0.09 : 0), z, wide, rise + (i ? 0.18 : 0), going + 0.02, grey)
  }
  const side = (z: number) => ((foot - z) / (foot - head)) * 2.8
  for (const s of [-1, 1]) {
    // Close the slope below the treads.
    const u = x + (s * (wide - 0.02)) / 2
    const [p, q]: Point[] = [
      [u, 0, foot - going],
      [u, side(head) - rise, head],
    ]
    const [r, t]: Point[] = [
      [u, side(head), head],
      [u, rise, foot - going],
    ]
    if (s > 0) quad(k, p, q, r, t, grey, uprights(p, q, r, t))
    else quad(k, q, p, t, r, grey, uprights(q, p, t, r))
  }
  quad(
    k,
    [x - wide / 2, 0, foot - going],
    [x - wide / 2, 2.8 - rise, head],
    [x + wide / 2, 2.8 - rise, head],
    [x + wide / 2, 0, foot - going],
    grey
  )
  const left = x - wide / 2 + 0.05
  for (const h of [0.5, 0.95])
    k.rod(left, rise + h, foot - going / 2, left, 2.75 + h * 0.2, head, 0.02, dark, 6)
  k.rod(left, 0, foot, left, rise + 0.95, foot, 0.02, dark, 6)
}
const uprights = (...points: Point[]) => points.map(([, y, z]): [number, number] => [z, y])

/** Pale hall with a slightly pointed roof. In the frame of the plan, heights above the court. */
export function hexagonalHall(k: Kit, foot: number) {
  const ring = hexagon,
    { stone, concrete, fascia, bar } = finish,
    eaves = 12.4
  const middle: Vec2 = [0, 1].map((i) => ring.reduce((s, p) => s + p[i], 0) / ring.length) as Vec2
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      w = length(a, b)
    // The last side lies inside the east wing. Only its lower part shows, in the open
    // space under the first floor.
    if (i === ring.length - 1)
      return k.at(a[0], 0, a[1], yawOf(a, b), () => {
        cutWall(k, w, 0.6, heights.slabTop, [], stone)
        k.box(w / 2, (foot + 0.6) / 2, 0.02, w + 0.04, 0.6 - foot, 0.1, concrete)
      })
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      const slits = w > 3.4 ? [hole(0.35, 4.6, 0.42, 6.9), hole(w - 0.77, 4.6, 0.42, 6.9)] : []
      cutWall(k, w, 0.6, eaves, slits, stone)
      for (const o of slits) {
        lining(k, o, 0.18, [stone, stone, stone, stone])
        pane(k, o.x, o.y, -0.18, o.w, o.h, finish.glass[2])
        for (const y of [6.3, 8.6, 10.9]) k.box(o.x + o.w / 2, y, -0.15, o.w, 0.06, 0.06, bar)
      }
      k.box(w / 2, (foot + 0.6) / 2, 0.02, w + 0.04, 0.6 - foot, 0.1, concrete)
      k.box(w / 2, eaves + 0.05, 0.02, w + 0.14, 0.4, 0.24, fascia)
    })
    const at = (p: Vec2): Point => [p[0], eaves + 0.2, p[1]]
    k.tri(at(a), at(b), [middle[0], 13.35, middle[1]], 'metal:#8c9294')
  })
  const [a, b] = [ring.at(-1)!, ring[0]]
  // The north wing ends a hand short of the hall. Stone closes the gap above the slab.
  const { at, long } = wings.north
  const gap = a[0] - at[0] - long
  k.at(a[0], 0, a[1], Math.PI, () =>
    pane(k, 0, heights.slabTop, 0, gap, heights.wallTop - heights.slabTop, stone)
  )
  k.tri([a[0], eaves + 0.2, a[1]], [b[0], eaves + 0.2, b[1]], [middle[0], 13.35, middle[1]], 'metal:#8c9294')
}
