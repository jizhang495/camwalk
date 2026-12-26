import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onFront, stack, wall } from './gwydirParts'
import { clockGable } from './magdaleneCrippsPlan'
import {
  band,
  barge,
  battens,
  boards,
  brick,
  frenchDoors,
  joints,
  lamp,
  leads,
  levels,
  oak,
  oakLight,
  pantiled,
  rainPipe,
  sheet,
  side,
  stone,
  type Bands,
  type Item,
  type Site,
} from './magdaleneCrippsParts'

// The two ranges of rooms round the upper terrace of Cripps Court, by Freeland Rees Roberts,
// 2003 to 2005.
//
// Seen: the front with the clock and the corner beside it in the architects' photographs of
// 2005 in the RIBA directory,
// https://find-an-architect.architecture.com/freeland-rees-roberts-architects/cambridge/cripps-court-magdalene-college-cambridge ,
// on 2 October 2005, http://www.cambridge2000.com/cambridge2000/html/2005/PA0217412.html , and
// on the college's page of June 2025, https://www.magd.cam.ac.uk/visitors-and-conferencing/conferences .
// Measured: eaves, ridges and gables in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the outer sides of both ranges and the end gables.
const terrace = 14

/** Brick below, weathered boards above. TOP is the line between them. */
const coats = (top: number): Bands => [
  [top, brick],
  [99, boards],
]
/** Flat piers of brick between the panels that hold the windows. */
const piers = (k: Kit, places: [number, number][], low: number, high: number) => {
  for (const [x, w] of places) k.box(x, (low + high) / 2, 0.02, w, high - low, 0.08, brick.tint)
}
/** Boarded storey: battens at the ends of each bay and short ones under its window. */
function boarded(k: Kit, w: number, low: number, top: number, bays: number[], items: Item[], wide = 2.45) {
  joints(k, w, low, top, items)
  for (const x of bays) {
    battens(k, [x - wide / 2 - 0.1, x + wide / 2 + 0.1].filter((u) => u > 0.05 && u < w - 0.05), low, top) // prettier-ignore
    battens(k, [-0.36, -0.18, 0, 0.18, 0.36].map((t) => x + t * wide), low, low + 0.68, 0.015) // prettier-ignore
  }
}

/** Range on the north-west side, with the clock. */
export function clockRange(k: Kit, b: Feature) {
  onFront(k, b, 0, (s) => {
    const y = levels(b)(terrace) + 0.02,
      w = s.width,
      deep = -9.6,
      eaves = y + 7.1,
      ridge = y + 10.33,
      mid = deep / 2,
      { at: gx, w: gw, out } = clockGable,
      [g0, g1] = [gx - gw / 2, gx + gw / 2]
    const bays = [12.2, 15.9, 19.55, 27.05, 30.65, 34.2]
    const storeys = (x: number, first = true): Item[] => [
      ...(first ? [frenchDoors(x, 2.43, y, y + 2.05, { parts: 3 }), oakLight(x, 1.65, y + 3, y + 4.3, { sill: false })] : []), // prettier-ignore
      oakLight(x, 2.45, y + 5.45, y + 6.78, { parts: 3, sill: false }),
    ]
    const items = [
      oakLight(9.75, 0.7, y + 0.3, y + 2.05, { parts: 1 }),
      oakLight(9.75, 0.7, y + 3, y + 4.3, { parts: 1, sill: false }),
      oakLight(9.75, 0.7, y + 5.45, y + 6.78, { parts: 1, sill: false }),
      ...bays.flatMap((x) => storeys(x)),
      ...storeys(38.1, false),
    ]
    side(k, s, [0, 0], [w, 0], { tops: eaves, bands: coats(y + 4.7), items }, () => {
      for (const [l, r] of [[9.2, g0], [g1, w - 6.8]]) {
        band(k, l, r, y + 2.35, y + 2.6, 0.09)
        band(k, l, r, y + 4.58, y + 4.8, 0.09)
      }
      band(k, w - 6.8, w, y + 4.58, y + 4.8, 0.09)
      const between = [10.65, 14.05, 17.72, 28.85, 32.45, 35.75]
      piers(k, between.map((x): [number, number] => [x, 0.72]), y - 0.3, y + 2.36) // prettier-ignore
      piers(k, between.map((x): [number, number] => [x, 1.35]), y + 2.58, y + 4.6) // prettier-ignore
      boarded(k, w, y + 4.8, eaves - 0.2, [...bays, 38.1], items)
      battens(k, [39.8, 40.7, 41.6, 42.5], y + 4.8, eaves - 0.1)
      k.box(w / 2, eaves - 0.12, 0.05, w, 0.24, 0.1, oak)
      for (const x of [17.72, 28.85]) rainPipe(k, x, y, eaves, 0.4)
    }) // prettier-ignore

    // The gable that carries the clock.
    const top = y + 8.15,
      peak = y + 10.3,
      line: Vec2[] = [[0, top], [gw / 2, peak], [gw, top]] // prettier-ignore
    const face: Item[] = [
      {
        // Dark glazed entrance behind the front, with two leaves in the middle.
        from: gw / 2 - 1.3,
        to: gw / 2 + 1.3,
        low: y,
        top: y + 1.97,
        deep: 0.29,
        paint: (k, o) => {
          sheet(k, o.x - 1.3, o.x + 1.3, y, o.top, -o.deep + 0.01, 'glass:#2b3238')
          for (const u of [-1.27, -0.5, 0, 0.5, 1.27]) k.box(o.x + u, y + 0.985, -o.deep + 0.04, 0.05, 1.97, 0.06, '#33383b') // prettier-ignore
          k.box(o.x, y + 0.05, -o.deep + 0.04, 2.6, 0.1, 0.06, '#33383b')
          for (const u of [-0.09, 0.09]) k.box(o.x + u, y + 1.02, -o.deep + 0.09, 0.03, 0.5, 0.03, '#c9ccc9')
        },
      },
      oakLight(gw / 2, 1.65, y + 2.95, y + 4.3, { parts: 3, sill: false, deep: 0.16 }),
      oakLight(gw / 2, 1.65, y + 5.5, y + 6.78, { parts: 3, sill: false, deep: 0.16 }),
      oakLight(gw / 2, 1.62, y + 7.15, y + 8.48, { parts: 2, transom: y + 8.35, sill: false }),
    ]
    side(k, s, [g0, out], [g1, out], { tops: line, bands: coats(y + 7), items: face }, (w) => {
      const c = w / 2
      band(k, -0.06, w + 0.06, y + 6.92, y + 7.08, 0.1)
      for (const [l, r] of [[-0.03, c - 1.15], [c + 1.15, w + 0.03]]) band(k, l, r, y + 2.35, y + 2.6, 0.05) // prettier-ignore
      band(k, c - 1.15, c + 1.15, y + 2.72, y + 2.88, 0.05)
      band(k, c - 1.15, c + 1.15, y + 5.32, y + 5.46, 0.05)
      // Broad corners of brick beside a sunk middle.
      piers(k, [[c - 1.9, 1.05], [c + 1.9, 1.05]], y + 2.62, y + 6.92) // prettier-ignore
      piers(k, [[c - 1.75, 1.35], [c + 1.75, 1.35]], y - 0.3, y + 2.35) // prettier-ignore
      // Keystone over the entrance.
      k.box(c, y + 2.24, 0.03, 0.42, 0.44, 0.12, stone)
      for (const t of [-1, 1]) lamp(k, c + t * 1.72, y + 2.12)
      // Clock: a slate-blue dial with gilt hands.
      k.cyl(c, y + 4.98, 0.03, 0.36, 0.36, 0.06, '#c9c2ae', 28, Math.PI / 2)
      k.cyl(c, y + 4.98, 0.065, 0.325, 0.325, 0.02, '#48626c', 28, Math.PI / 2)
      for (let i = 0; i < 12; i++) {
        const t = (i * Math.PI) / 6
        k.box(c + 0.27 * Math.sin(t), y + 4.98 + 0.27 * Math.cos(t), 0.078, 0.022, 0.065, 0.008, '#e4d8a8', 0, 0, -t) // prettier-ignore
      }
      for (const [t, r, h] of [[0.6, 0.075, 0.17], [3.7, 0.11, 0.25]]) k.box(c + r * Math.sin(t), y + 4.98 + r * Math.cos(t), 0.085, 0.022, h, 0.008, '#e4d8a8', 0, 0, -t) // prettier-ignore
      // Glass follows the slope above the window in the gable.
      const [a, h] = [y + 8.55, y + 9.98]
      sheet(k, c - 0.76, c + 0.76, a, y + 9.02, 0.012, 'glass:#47535c')
      k.tri([c - 0.76, y + 9.02, 0.012], [c + 0.76, y + 9.02, 0.012], [c, h - 0.27, 0.012], 'glass:#47535c')
      for (const u of [-0.78, -0.27, 0.27, 0.78]) k.box(c + u, (a + (Math.abs(u) > 0.5 ? y + 9.05 : y + 9.5)) / 2, 0.025, 0.06, (Math.abs(u) > 0.5 ? y + 9.05 : y + 9.5) - a, 0.05, oak) // prettier-ignore
      k.box(c, a, 0.03, 1.62, 0.08, 0.06, oak)
      for (const t of [-1, 1]) k.rod(c + t * 0.8, y + 9.03, 0.03, c, h - 0.23, 0.03, 0.035, oak, 4)
      joints(k, c - 0.95, y + 7.1, y + 8.1)
      k.at(c + 0.95, 0, 0, 0, () => joints(k, c - 0.95, y + 7.1, y + 8.1))
      battens(k, [0.42, w - 0.42], y + 7.08, y + 8.35)
      battens(k, [c - 0.9, c + 0.9], y + 7.08, y + 9)
      barge(k, w, [top, top], [w / 2, peak], 0.22, 0.32)
    }) // prettier-ignore
    for (const [p, q] of [[[g0, -2.2], [g0, out]], [[g1, out], [g1, -2.2]]] as [Vec2, Vec2][])
      side(k, s, p, q, { tops: top, bands: coats(y + 7), base: y - 0.6 }) // prettier-ignore

    // Outer side, over the service yard.
    const back: Vec2 = s.ring[2],
      corner: Vec2 = s.ring[3],
      long = Math.hypot(back[0] - corner[0], back[1] - corner[1])
    const rear: Item[] = Array.from({ length: 11 }, (_, i) => 2.6 + i * ((long - 5.2) / 10)).flatMap((x, i) => {
      const lift = i === 5 ? 1.4 : 0
      return [
        i === 5
          ? frenchDoors(x, 1.5, y, y + 2.1, { parts: 2 })
          : oakLight(x, 1.3, y + 0.75, y + 2.05, { parts: 2 }),
        oakLight(x, 1.3, y + 3 + lift, y + 4.3 + lift * 0.2, { parts: 2 }),
        ...(i === 5 ? [] : [oakLight(x, 1.65, y + 5.45, y + 6.75, { parts: 2, sill: false })]),
      ]
    })
    side(k, s, back, corner, { tops: eaves, bands: coats(y + 4.7), items: rear }, (w) => {
      band(k, 0, w, y + 2.35, y + 2.6, 0.07)
      band(k, 0, w, y + 4.62, y + 4.8, 0.07)
      joints(k, w, y + 4.8, eaves - 0.2, rear)
      for (const x of [6.5, w / 2 + 2.2, w - 6.5]) rainPipe(k, x, y - 0.3, eaves, 0.4)
    }) // prettier-ignore
    // End gables. Boards cover the top storey and the point.
    for (const [p, q, near] of [
      [corner, [0, 0], false],
      [[w, 0], back, true],
    ] as [Vec2, Vec2, boolean][]) {
      const long = Math.hypot(q[0] - p[0], q[1] - p[1])
      const top: Vec2[] = [[0, eaves], [long / 2, ridge - 0.05], [long, eaves]] // prettier-ignore
      const c = long / 2
      const items = near
        ? [oakLight(c, 1.1, y + 5.45, y + 6.75, { parts: 2, sill: false })]
        : [0, 1, 2].map((i) => oakLight(c, 1.1, y + [0.75, 3, 5.45][i], y + [2.05, 4.3, 6.75][i], { parts: 2 }))
      side(k, s, p, q, { tops: top, bands: coats(y + 4.7), items }, (w) => {
        band(k, 0, w, y + 4.62, y + 4.8, 0.07)
        joints(k, w, y + 4.8, eaves, items)
        battens(k, [0.12, w / 4, (w * 3) / 4, w - 0.12], y + 4.8, eaves)
        for (let i = 1; i < 8; i++) battens(k, [(i * w) / 8], eaves, eaves + (ridge - eaves) * (1 - Math.abs(i / 4 - 1)) - 0.1) // prettier-ignore
        barge(k, w, [eaves, eaves], [w / 2, ridge - 0.05], 0.12, 0.3)
      })
    }

    // Roofs. The cross roof behind the clock rises to the main ridge and ends in a gable at the back.
    const plain = { near: 0, far: deep, at: mid, eaves, ridge }
    pantiled(k, { ...plain, from: -0.1, to: g0, over: [0.15, 0], rolls: [true, false], lean: -1.15 })
    pantiled(k, { ...plain, from: g1, to: w, over: [0, 0.15], rolls: [true, false] })
    const inner = (top - eaves) / (ridge - eaves)
    pantiled(k, { from: g0, to: g1, near: mid * inner, far: deep - mid * inner, at: mid, eaves: top, ridge, over: [0, 0], out: 0.3, gutters: [false, false], rolls: [true, false] }) // prettier-ignore
    pantiled(k, { turn: true, from: mid, to: out, near: g1, far: g0, eaves: top, ridge: peak + 0.02, over: [0, 0.3], out: 0.32 }) // prettier-ignore
    pantiled(k, { turn: true, from: deep, to: mid, near: g1, far: g0, eaves: top, ridge: peak + 0.02, over: [0.3, 0], out: 0.32, rolls: [false, false] }) // prettier-ignore
    side(k, s, [g1, deep - 0.05], [g0, deep - 0.05], { tops: line, bands: [[99, boards]], base: eaves - 0.3, items: [oakLight(gw / 2, 1.6, y + 7.2, y + 8.5, { parts: 3, sill: false })] }, (w) => barge(k, w, [top, top], [w / 2, peak], 0.22, 0.32)) // prettier-ignore
  })
}

/** Range on the south-west side, two storeys above the terrace and a basement where the ground falls. */
export function cornerRange(k: Kit, b: Feature) {
  onFront(k, b, 5, (s) => {
    const y = levels(b)(terrace) + 0.02,
      w = s.width,
      deep = -9.2,
      mid = deep / 2,
      eaves = y + 4.85,
      ridge = y + 8.35
    const bands: Bands = [[99, brick]]
    const bays = Array.from({ length: 7 }, (_, i) => 2.5 + i * 3.7)
    const items = bays.flatMap((x, i) => [
      x > 14
        ? frenchDoors(x, 2.43, y, y + 2.05, { parts: 3 })
        : oakLight(x, 2.43, y + 0.65, y + 2.05, { parts: 3 }),
      oakLight(x, 1.65, y + 3, y + 4.3, { parts: 2, sill: false }),
      ...(i < 3 ? [oakLight(x, 1.65, y - 1.35, y - 0.65, { parts: 2 })] : []),
    ])
    const dress = (k: Kit, w: number, pipes: number[]) => {
      band(k, 0, w, y + 2.35, y + 2.6, 0.09)
      band(k, 0, w, y - 0.3, y - 0.12, 0.07)
      k.box(w / 2, eaves - 0.12, 0.05, w, 0.24, 0.1, oak)
      for (const x of pipes) rainPipe(k, x, y - 1.8, eaves, 0.4)
    }
    side(k, s, [0, 0], [w, 0], { tops: eaves, bands, items }, () => {
      dress(k, w, [8.05, 19.15])
      piers(k, bays.slice(1).map((x): [number, number] => [x - 1.85, 0.72]), y - 0.12, y + 2.36) // prettier-ignore
      piers(k, bays.slice(1).map((x): [number, number] => [x - 1.85, 1.35]), y + 2.58, eaves - 0.24) // prettier-ignore
    })
    const far = s.ring[7],
      near = s.ring[0]
    const outer = Array.from({ length: 8 }, (_, i) => 2 + i * 3.35)
    const span = Math.hypot(near[0] - far[0], near[1] - far[1])
    side(k, s, far, near, { tops: eaves, bands, items: outer.filter((x) => x < span - 1).flatMap((x) => [oakLight(x, 1.3, y + 0.75, y + 2.05), oakLight(x, 1.3, y + 3, y + 4.3, { sill: false })]) }, (w) => dress(k, w, [w / 2])) // prettier-ignore
    side(k, s, [w, 0], far, { tops: [[0, eaves], [Math.hypot(w - far[0], far[1]) / 2, ridge], [Math.hypot(w - far[0], far[1]), eaves]], bands }) // prettier-ignore
    // South-east gable, with its square bay under a lower gable.
    const p = s.ring
    const inner = Math.hypot(p[0][0] - 0, p[0][1])
    side(k, s, near, [0, 0], { tops: [[0, eaves], [inner / 2, ridge], [inner, eaves]], bands: [[y + 2.6, brick], [99, boards]] }, (w) => {
      band(k, 0, w, y + 2.35, y + 2.6, 0.09)
      joints(k, w, y + 2.6, eaves)
      for (let i = 1; i < 8; i++) battens(k, [(i * w) / 8], eaves, eaves + (ridge - eaves) * (1 - Math.abs(i / 4 - 1)) - 0.1) // prettier-ignore
      barge(k, w, [eaves, eaves], [w / 2, ridge], 0.22, 0.3)
    }) // prettier-ignore
    const bayTop = y + 4.6
    const [q1, q2, q3, q4] = [p[1], p[2], p[3], p[4]]
    side(k, s, q2, q3, { tops: bayTop, bands, items: [oakLight(Math.hypot(q3[0] - q2[0], q3[1] - q2[1]) / 2, 2.2, y + 0.4, y + 2.05, { parts: 3 }), oakLight(Math.hypot(q3[0] - q2[0], q3[1] - q2[1]) / 2, 2.2, y + 2.95, y + 4.2, { parts: 3 })] }, (w) => band(k, 0, w, y + 2.35, y + 2.6, 0.07)) // prettier-ignore
    side(k, s, q1, q2, { tops: bayTop, bands })
    side(k, s, q3, q4, { tops: bayTop, bands })
    const xs = [q1, q2, q3, q4].map((q) => q[0]),
      zs = [q1, q2, q3, q4].map((q) => q[1])
    leads(k, Math.min(...xs), Math.max(...xs, 0.1), Math.max(...zs), Math.min(...zs), bayTop + 0.14, 0.12)
    pantiled(k, {
      from: 0,
      to: w,
      near: 0,
      far: deep,
      at: mid,
      eaves,
      ridge,
      over: [0.25, 1.7],
      rolls: [true, true],
    })
  })
}

/**
 * Long glazed gallery beside the terrace, the auditorium behind it and the kitchens at the
 * back. The gable of the auditorium looks over the gallery's ridge.
 * Seen: the court side in 2005 and 2025, as above. Estimates: every other side.
 */
export function gallery(k: Kit, b: Feature) {
  onFront(k, b, 0, (s: Site) => {
    const at = levels(b),
      y = at(terrace) + 0.02,
      [long, deep] = [30.8, 7.5],
      eaves = at(17.72),
      ridge = at(21),
      bands: Bands = [[99, brick]],
      mixed = (low: number): Bands => [[low, brick], [99, boards]] // prettier-ignore
    // Court side, from the clock range to the street range.
    const glazed = (from: number, to: number): Item => ({
      from,
      to,
      low: y,
      top: y + 3.38,
      deep: 0.1,
      paint: (k, o) => {
        const n = 4,
          gap = 0.3,
          each = (o.w - gap) / n
        sheet(k, from, to, y, o.top, -0.09, 'glass:#3b464e')
        for (let i = 0; i < n; i++) {
          const x = from + (i + 0.5) * each + (i > 1 ? gap : 0)
          for (const t of [-1, 0, 1]) {
            k.box(x + t * (each / 2 - 0.05), y + 1.69, -0.04, t ? 0.1 : 0.09, 3.38, 0.11, oak)
            if (t) k.box(x + t * 0.1, y + 1.02, 0.02, 0.025, 0.2, 0.03, '#c9ccc9')
          }
          for (const [v, h] of [[0.07, 0.16], [2.2, 0.1], [2.78, 0.05], [3.33, 0.1]]) k.box(x, y + v, -0.04, each, h, 0.1, oak) // prettier-ignore
          for (const t of [-1, 1]) k.box(x + (t * each) / 4, y + 2.75, -0.05, 0.045, 1.1, 0.07, oak)
        }
        const post = (from + to) / 2
        k.box(post, y + 1.69, 0, gap, 3.38, 0.16, oak)
        lamp(k, post, y + 2.35)
      },
    })
    const plain = (x: number): Item[] => [frenchDoors(x, 2.4, y, y + 2.2, { parts: 3 }), oakLight(x, 2.5, y + 2.98, y + 3.42, { parts: 3, sill: false })] // prettier-ignore
    const items = [glazed(1.2, 7.3), ...plain(9.6), ...plain(13.7), glazed(16.1, 22.2), ...plain(24.6), ...plain(28.4)] // prettier-ignore
    side(k, s, [0, -long], [0, 0], { tops: eaves, bands: mixed(y + 2.7), items }, (w) => {
      for (const [l, r] of [
        [0, 1.2],
        [7.3, 16.1],
        [22.2, w],
      ]) {
        band(k, l, r, y + 2.7, y + 2.87, 0.09)
        k.at(l, 0, 0, 0, () => joints(k, r - l, y + 2.87, eaves - 0.05, items.map((o) => ({ ...o, from: o.from - l, to: o.to - l })))) // prettier-ignore
      }
      for (const x of [11.65, 0.12, 26.5]) rainPipe(k, x, y, eaves, 0.4)
      battens(k, [8.2, 11.05, 12.3, 15.1, 23.2, 26, 27, 29.9], y + 2.87, eaves)
      k.box(w / 2, eaves - 0.1, 0.05, w, 0.2, 0.1, oak)
    })
    // South-east gable over the entrance block, and the back of the roof.
    const slopeTo = ridge - (deep - 4.7) * 0.7
    side(
      k,
      s,
      [0, 0],
      [deep, 0],
      {
        tops: [
          [0, eaves],
          [4.7, ridge],
          [deep, slopeTo],
        ],
        bands: mixed(y + 3.6),
        items: [oakLight(2.4, 1.6, y + 0.7, y + 2.1), oakLight(5.2, 1.6, y + 0.7, y + 2.1)],
      },
      (w) => {
        joints(k, w, y + 3.6, eaves)
        for (let i = 1; i < 6; i++) battens(k, [i * 1.1], y + 3.6, eaves + ((ridge - eaves) * Math.min(i * 1.1, 4.7)) / 4.7 - 0.2 - Math.max(0, i * 1.1 - 4.7) * 0.7) // prettier-ignore
        barge(k, w, [eaves, slopeTo], [4.7, ridge], 0.2, 0.2)
      }
    )
    pantiled(k, { turn: true, from: -long, to: 0, near: deep, far: 0, at: 4.7, eaves: [slopeTo, eaves], ridge, over: [0, 0.25], out: 0.4, rolls: [false, true], gutters: [false, true] }) // prettier-ignore
    wall(k, s, [deep, -long], [0.2, -long], { tops: [[0, slopeTo], [2.8, ridge], [deep - 0.2, eaves]], bands: mixed(y + 3) }) // prettier-ignore

    // Rooms along the south-east side, under a roof of their own.
    const rowEnd = 24.8,
      row = at(20.95),
      rowEaves = at(19.2)
    const outer = Array.from({ length: 5 }, (_, i) => 1.7 + i * 3.45)
    side(
      k,
      s,
      [deep, 0],
      [rowEnd, 0],
      {
        tops: rowEaves,
        bands: mixed(y + 2.7),
        items: outer.flatMap((x) => [
          oakLight(x, 1.8, y + 0.6, y + 2.1, { parts: 3 }),
          oakLight(x, 1.8, y + 3.3, y + 4.5, { parts: 3, sill: false }),
          oakLight(x, 1.8, y - 2.8, y - 1.3, { parts: 3 }),
        ]),
      },
      (w) => {
        band(k, 0, w, y + 2.65, y + 2.82, 0.08)
        band(k, 0, w, y - 0.4, y - 0.2, 0.08)
        rainPipe(k, 6.9, y - 3.5, rowEaves)
        joints(k, w, y + 2.82, rowEaves - 0.1, outer.map((x) => ({ ...oakLight(x, 1.8, y + 3.3, y + 4.5) }))) // prettier-ignore
      }
    )
    side(k, s, [rowEnd, 0], [rowEnd, -7.3], { tops: [[0, rowEaves], [2.45, row], [4.9, rowEaves], [7.3, rowEaves]], bands: mixed(y + 2.7), items: [oakLight(2.45, 2, y + 0.6, y + 2.1, { parts: 3 }), oakLight(2.45, 1.6, y + 3.3, y + 4.5, { parts: 3, sill: false })] }, () => barge(k, 4.9, [rowEaves, rowEaves], [2.45, row])) // prettier-ignore
    pantiled(k, { from: 4.9, to: rowEnd, near: 0, far: -4.9, eaves: rowEaves, ridge: row, over: [0, 0.25], rolls: [true, false], gutters: [true, false], out: 0.32 }) // prettier-ignore
    leads(k, deep - 0.2, rowEnd - 0.1, -4.7, -7.4, at(19.05), 0)

    // Auditorium.
    const [hall, foot, a0, a1, hallEnd] = [at(23.1), at(19), -7.3, -19.4, 21.7],
      gable = 6.15
    const half = (a0 - a1) / 2
    side(
      k,
      s,
      [gable, a1],
      [gable, a0],
      {
        tops: [
          [0, foot],
          [half, hall],
          [2 * half, foot],
        ],
        bands: [[99, boards]],
        base: foot,
      },
      (w) => {
        for (let i = 1; i < 16; i++) battens(k, [(i * w) / 16], foot, foot + (hall - foot) * (1 - Math.abs(i / 8 - 1)) - 0.12) // prettier-ignore
        barge(k, w, [foot, foot], [half, hall], 0.14, 0.2)
      }
    )
    side(
      k,
      s,
      [hallEnd, a0],
      [hallEnd, a1],
      {
        tops: [
          [0, foot],
          [half, hall],
          [2 * half, foot],
        ],
        bands: mixed(at(18.8)),
        base: at(9),
      },
      (w) => {
        band(k, 0, w, at(18.65), at(18.85), 0.07)
        for (let i = 1; i < 16; i++) battens(k, [(i * w) / 16], foot, foot + (hall - foot) * (1 - Math.abs(i / 8 - 1)) - 0.12) // prettier-ignore
        barge(k, w, [foot, foot], [half, hall], 0.14, 0.2)
      }
    )
    pantiled(k, { from: gable, to: hallEnd, near: a0, far: a1, eaves: foot, ridge: hall, over: [0.25, 0.25], rolls: [false, false], out: 0.2 }) // prettier-ignore

    // Plant and stores on flat roofs, then the kitchens.
    const rearWall = -35.05
    leads(k, deep - 0.2, hallEnd, a1 + 0.1, -24, at(18.3), 0)
    const cook = at(20.85),
      cookEnd = 21.4
    pantiled(k, { from: 6.8, to: cookEnd, near: -23.9, far: rearWall, at: -27.6, eaves: [at(18.3), at(16.1)], ridge: cook, over: [0.15, 0.2], out: 0.3, rolls: [false, false] }) // prettier-ignore
    const kitchen: Vec2[] = [[0, at(18.3)], [3.7, cook], [-rearWall - 23.9, at(16.1)]] // prettier-ignore
    side(k, s, [cookEnd, -23.9], [cookEnd, rearWall], { tops: kitchen, bands: mixed(y + 2.7) }, (w) => barge(k, w, [at(18.3), at(16.1)], [3.7, cook], 0.12)) // prettier-ignore
    side(k, s, [6.8, rearWall], [6.8, -23.9], { tops: kitchen.map(([x, v]): Vec2 => [-rearWall - 23.9 - x, v]).reverse(), bands: mixed(y + 2.7) }) // prettier-ignore
    const doors = [2.2, 6.1, 10, 12.8]
    side(k, s, [cookEnd, rearWall], [6.8, rearWall], { tops: at(16.1), bands, items: doors.map((x, i) => i % 2 ? oakLight(x, 1.7, y + 0.9, y + 2, { parts: 3 }) : frenchDoors(x, 1.7, y, y + 2.1, { parts: 2, glass: '#8f8571' })) }, () => rainPipe(k, 0.3, y, at(16.1))) // prettier-ignore
    // Low rooms towards Edward's Court.
    const low: [number, number, number, number, number][] = [
      [hallEnd, 28.6, -18.2, -26.6, at(16.7)],
      [cookEnd, 24.5, -26.6, -31.8, at(15.3)],
    ]
    for (const [l, r, near, far, top] of low) {
      const window = (w: number): Item[] => (w < 3 ? [] : [oakLight(w / 2, 1.8, top - 1.9, top - 0.7, { parts: 3 })]) // prettier-ignore
      side(k, s, [l, near], [r, near], { tops: top, bands })
      side(k, s, [r, near], [r, far], { tops: top, bands, items: window(near - far) }) // prettier-ignore
      side(k, s, [r, far], [l, far], { tops: top, bands, items: window(r - l) })
      leads(k, l, r, near, far, top + 0.06, 0.12)
    }
    stack(k, { x: 17, z: -21.7, wide: 1.2, long: 2, low: at(18.2), top: at(19.6), pots: 0, brick }) // prettier-ignore
    k.box(11.5, at(18.75), -21.7, 3.4, 0.9, 2, '#9aa0a2')
  })
}

/**
 * Edward's Court, the second court of the college behind the auditorium.
 * No photograph of its outside was found. Masses, eaves and ridges are from the survey of
 * 11 December 2019. Walls, windows and doors are an estimate after Cripps Court beside it.
 */
export function edwards(k: Kit, b: Feature) {
  onFront(k, b, 0, (s) => {
    const at = levels(b),
      floor = at(9.7),
      upper = at(12.45),
      mixed: Bands = [[upper, brick], [99, boards]] // prettier-ignore
    const pairs = (from: number, n: number, step = 3.3, door = -1, drop = 0): Item[] =>
      Array.from({ length: n }, (_, i) => from + i * step).flatMap((x, i) => [
        ...(i === door ? [frenchDoors(x, 1.6, floor, floor + 2.1, { parts: 2 })] : [oakLight(x, 1.6, floor + 0.7, floor + 2.05, { parts: 2 })]), // prettier-ignore
        oakLight(x, 1.6, upper + 0.75 - drop, upper + 2.0 - drop, { parts: 2, sill: false }),
      ])
    const dress = (k: Kit, w: number, items: Item[], top: number) => {
      band(k, 0, w, upper - 0.18, upper + 0.02, 0.08)
      joints(k, w, upper + 0.02, top - 0.1, items)
    }
    const front = -2.2,
      back = -13.4,
      eavesS = at(15.2),
      eavesN = at(14.35),
      ridge = at(18.35)
    // Tall block at the west end.
    const [T, t0, t1] = [at(21.35), at(19), -10.5]
    const tall = pairs(1.5, 2, 3)
    const third = [1.5, 4.5].map((x) => oakLight(x, 1.6, at(15.6), at(17), { parts: 2, sill: false }))
    side(k, s, [-0.3, 0], [6.5, 0], { tops: t0, bands: mixed, items: [...tall, ...third] }, (w) => dress(k, w, [...tall, ...third], t0)) // prettier-ignore
    const line: Vec2[] = [[0, t0], [3.7, t0], [7.3, T], [10.5, at(19.1)]] // prettier-ignore
    side(k, s, [6.5, 0], [6.5, t1], { tops: line, bands: mixed }, (w) => barge(k, w - 3.7, [t0, at(19.1)], [3.6, T], 0.1)) // prettier-ignore
    side(k, s, [-0.3, t1], [-0.3, 0], { tops: line.map(([x, v]): Vec2 => [10.5 - x, v]).reverse(), bands: mixed }) // prettier-ignore
    side(k, s, [6.5, t1], [-0.3, t1], { tops: at(19.1), bands: mixed })
    leads(k, -0.3, 6.5, 0, -3.8, t0 + 0.06)
    pantiled(k, { from: -0.3, to: 6.5, near: -3.6, far: t1, at: -7.3, eaves: [t0, at(19.1)], ridge: T, over: [0.2, 0.25], out: 0.25, rolls: [false, false] }) // prettier-ignore
    // Long range of two storeys.
    const [l, r] = [6.5, 21.2]
    const south = pairs(1.8, 5, 2.75, 2),
      north = pairs(1.9, 4, 3.3)
    side(k, s, [l, front], [r, front], { tops: eavesS, bands: mixed, items: south }, (w) => {
      dress(k, w, south, eavesS)
      rainPipe(k, 8.7, floor, eavesS)
    })
    side(k, s, [r, back], [l, back], { tops: eavesN, bands: mixed, items: north }, (w) => dress(k, w, north, eavesN)) // prettier-ignore
    side(k, s, [l, back], [l, front], { tops: [[0, eavesN], [-back - 6.75, ridge], [front - back, eavesS]], bands: mixed }) // prettier-ignore
    pantiled(k, { from: l, to: r + 3.4, near: front, far: back, at: -6.75, eaves: [eavesS, eavesN], ridge, over: [0, 0], rolls: [true, false] }) // prettier-ignore
    // Cross wing along Hertford Street. Its south end stands further back, as the outline does.
    const [c0, c1, c2, z0, zs, z1, cr] = [r, 31.1, 29.5, -0.1, -8.65, -16.6, at(17.95)],
      cx = 25.3
    const ew = at(15.2),
      ee = (x: number) => cr - (x - cx) * 0.665
    const ends = [1.9, 5.1].flatMap((x) => pairs(x, 1))
    const gable = (from: Vec2, to: Vec2, x: number, turned: boolean) => {
      const w = x - c0,
        line: Vec2[] = turned ? [[0, ee(x)], [x - cx, cr], [w, ew]] : [[0, ew], [cx - c0, cr], [w, ee(x)]] // prettier-ignore
      side(k, s, from, to, { tops: line, bands: mixed, items: ends }, () => {
        dress(k, w, ends, Math.min(ew, ee(x)))
        barge(k, w, [line[0][1], line[2][1]], line[1])
      })
    }
    gable([c0, z0], [c1, z0], c1, false)
    gable([c2, z1], [c0, z1], c2, true)
    const [north2, south2] = [pairs(1.7, 3, 2.6, 1, 0.55), pairs(1.6, 3, 2.4)]
    side(k, s, [c1, z0], [c1, zs], { tops: ee(c1), bands: mixed, items: north2 }, (w) => dress(k, w, north2, ee(c1))) // prettier-ignore
    side(k, s, [c1, zs], [c2, zs], { tops: [[0, ee(c1)], [c1 - c2, ee(c2)]], bands: mixed }) // prettier-ignore
    side(k, s, [c2, zs], [c2, z1], { tops: ee(c2), bands: mixed, items: south2 }, (w) => dress(k, w, south2, ee(c2))) // prettier-ignore
    side(k, s, [c0, z1], [c0, back], { tops: ew, bands: mixed })
    side(k, s, [c0, front], [c0, z0], { tops: ew, bands: mixed })
    const wing = { turn: true, far: c0, at: cx, ridge: cr, rolls: [true, false] as [boolean, boolean] }
    pantiled(k, { ...wing, from: zs, to: z0, near: c1, eaves: [ee(c1), ew], over: [0.12, 0.25] })
    pantiled(k, { ...wing, from: z1, to: zs, near: c2, eaves: [ee(c2), ew], over: [0.25, 0] })
    // Low flat-roofed link towards the auditorium.
    const f = at(12.6)
    const p = s.ring
    side(k, s, p[2], p[3], { tops: f, bands: [[99, brick]], items: [frenchDoors(2, 2.4, floor, floor + 2.1, { parts: 3 })] }) // prettier-ignore
    side(k, s, p[3], [p[3][0], z0], { tops: f, bands: [[99, brick]] })
    side(k, s, [c0, z0], p[2], { tops: f, bands: [[99, brick]], items: [oakLight(3.6, 4.2, floor + 0.5, floor + 2.1, { parts: 5 })] }) // prettier-ignore
    leads(k, c0, p[3][0], p[2][1], z0, f + 0.06, 0.15)
  })
}
