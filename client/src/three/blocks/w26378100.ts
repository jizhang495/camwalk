import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { hawkingGrounds } from '../regional/hawkingGrounds'
import { east, pipes, west, type Opening } from '../regional/hawkingPlan'
import { guard, coping, rainwater, roof, terrace } from '../regional/hawkingRoof'
import { ashlar, between, holesOf, mitre, off, side, sweep, type Corner } from '../regional/hawkingShell'
import {
  bay,
  dark,
  dressed,
  foot,
  frame,
  garage,
  grid,
  head,
  limits,
  lowest,
  plinth,
  short,
  sill,
  slot,
  stair,
  stones,
} from '../regional/hawkingWindows'
import { front, lining, hole, pane, quad } from '../regional/sidgwickFronts'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Stephen Hawking Building of Gonville and Caius College, 5 West Road, by
// Donald Insall Associates (Mark Wilkinson), begun in 2005 and occupied in
// September 2006. An S of Ancaster stone with a glass top floor set back
// under a seamed roof.
// 21 November 2006, north end, west side and roof from the University Library:
// https://www.cai.cam.ac.uk/alumni/stephen-hawking-building
// 29 September 2006, east side from the lodge:
// https://cambridge2000.com/cambridge2000/html/2006/P92917571.html
// 4 January 2007, east side with the entrances:
// https://www.cai.cam.ac.uk/bedrooms/stephen-hawking-building
// 15 July 2019, southern half of the west side from the terrace:
// https://www.cai.cam.ac.uk/meetings/west-road
// The south end is in none of them and is an estimate. So are the west side
// behind the redwood and the east side past the bend.
const grey = [plinth, 'portland:#9ba3b8', 'portland:#b1b6c6', 'portland:#aea9b0']
const wallTop = 10.123,
  courses = 27

type Bay = { o: Opening; from: number; to: number }
const spans = (list: Opening[], place: (s: number) => number): Bay[] =>
  list.map((o) => {
    const x = place(o.at)
    return { o, from: x - o.w / 2, to: x + o.w / 2 }
  })

function painter(k: Kit, o: Opening, floor: number) {
  if (o.kind === 'slot' || o.kind === 'door') slot(k, o, floor)
  else if (o.kind === 'grid') grid(k, o)
  else if (o.kind === 'bay') bay(k, o, floor)
  else if (o.kind === 'garage') garage(k, o)
  else stair(k, o, o.kind === 'entry' ? floor : 0)
}

const copingLine: Vec2[] = [
  [0, 10.1],
  [0.06, 10.12],
  [0.06, coping - 0.03],
  [-0.4, coping],
  [-0.4, terrace],
]
const footing: Vec2[] = [
  [0.05, lowest],
  [0.05, 0.97],
  [0, short[0]],
]

/** Upright ends of the coping, the parapet and the plinth where the middle of an end wall stands back. */
function stop(k: Kit, c: Corner, turn: boolean) {
  const [a, b] = [0.06, -0.4],
    [out, high] = footing[1]
  for (const [p, tint] of [
    [[off(c, a, terrace), off(c, b, terrace), off(c, b, coping), off(c, a, coping)], sill],
    [[off(c, out, lowest), off(c, 0, lowest), off(c, 0, short[0]), off(c, out, high)], grey[0]],
  ] as const)
    if (turn) quad(k, p[1], p[0], p[3], p[2], tint)
    else quad(k, p[0], p[1], p[2], p[3], tint)
}

// Two corner piers with a panel set back between them and one tall window.
function end(k: Kit, a: Vec2, b: Vec2, left: number, right: number, ribs: boolean) {
  front(k, a, b, (w) => {
    const l = left,
      r = w - right,
      top = 9.86,
      z = -0.25
    const mid = (l + r) / 2,
      win = hole(mid - 0.85, ribs ? 1.2 : 0.05, 1.7, ribs ? 7.72 : 8.05),
      crown = win.y + win.h
    // Returns of the piers.
    for (const [x, turn] of [
      [l, true],
      [r, false],
    ] as [number, boolean][]) {
      const [u, v] = turn ? [0, z] : [z, 0]
      quad(k, [x, lowest, u], [x, lowest, v], [x, terrace + 1, v], [x, terrace + 1, u], dressed, [
        [0, lowest],
        [0.25, lowest],
        [0.25, terrace + 1],
        [0, terrace + 1],
      ])
    }
    const plain = (x: number, y: number, u: number, h: number, tint: string, d = z) =>
      pane(k, x, y, d, u, h, tint)
    plain(l, lowest, win.x - l, short[0] - lowest, plinth, z + 0.04)
    plain(win.x + win.w, lowest, r - win.x - win.w, short[0] - lowest, plinth, z + 0.04)
    // Top and inner end of the plinth, which stands 4 cm before the stone above it.
    const [y, e] = [short[0], z + 0.04]
    for (const [u, v] of [
      [l, win.x],
      [win.x + win.w, r],
    ])
      quad(k, [u, y, z], [u, y, e], [v, y, e], [v, y, z], plinth)
    quad(k, [win.x, lowest, e], [win.x, lowest, z], [win.x, y, z], [win.x, y, e], plinth)
    const s = win.x + win.w
    quad(k, [s, lowest, z], [s, lowest, e], [s, y, e], [s, y, z], plinth)
    k.box(mid, (lowest + win.y - 0.012) / 2, z - 0.1, win.w, win.y - 0.012 - lowest, 0.28, plinth)
    // Stone in courses, or fluted along the whole height.
    const rows = 20,
      rise = (top - short[0]) / rows
    for (let j = 0; j < rows; j++) {
      const y = short[0] + j * rise,
        n = 5
      for (const [u, v, i] of [
        [l, win.x, 0],
        [win.x + win.w, r, 3],
      ]) {
        const cut = y > crown ? undefined : [u, v]
        if (!cut) continue
        for (let m = 0; m < 2; m++) {
          const joint = u + (v - u) * (j % 2 ? 0.38 : 0.66)
          const [p, q] = m ? [joint, v] : [u, joint]
          plain(p, y, q - p, Math.min(rise, crown - y) + 0.001, ribs ? stones[0] : stones[(j * 3 + m + i) % n])
        }
      }
    }
    plain(l, crown, r - l, top - crown, stones[0])
    lining(k, win, 0.34, [dressed, dressed, dressed, sill], z)
    window(k, win.x, win.y, win.w, win.h, z - 0.32)
    if (ribs) {
      const pitch = 0.125,
        plainBand = 0.2
      for (let x = l + 0.14; x < r - 0.08; x += pitch) {
        const over = x > win.x - plainBand && x < win.x + win.w + plainBand
        const y = over ? crown + 0.26 : short[0] + 0.03
        k.box(x, (y + top - 0.32) / 2, z + 0.012, 0.07, top - 0.32 - y, 0.05, 'portland:#fffaf3')
      }
    }
    k.box(mid, top + 0.05, z - 0.19, r - l, 0.2, 0.46, sill)
    k.box(mid, (terrace + top) / 2, z - 0.24, r - l, top - terrace, 0.3, dressed)
  })
}

/** Three tall lights over the height of the wall, with a dark band at each floor. */
function window(k: Kit, x: number, y: number, w: number, h: number, z: number) {
  const u = w / 3
  for (let i = 0; i < 3; i++) pane(k, x + i * u, y, z, u, h, i === 1 ? 'glass:#3a4b4c' : 'glass:#46585c')
  for (let i = 0; i <= 3; i++) {
    const p = Math.min(w - 0.035, Math.max(0.035, i * u))
    k.box(x + p, y + h / 2, z + 0.03, 0.07, h, 0.09, frame)
  }
  for (const v of [y + 0.035, y + h - 0.035]) k.box(x + w / 2, v, z + 0.03, w, 0.07, 0.09, frame)
  for (const i of [0, 1]) {
    k.box(x + w / 2, (head[i] + foot[i + 1]) / 2 + 0.28, z + 0.02, w, 0.36, 0.07, dark)
    const t = i ? y + h : foot[2] + 0.1
    k.box(x + w / 2, t - 0.62, z + 0.035, i ? u : w, 0.05, 0.08, frame)
    for (const s of [0, 2]) k.box(x + (s + 0.5) * u, t - 1.75, z + 0.035, u, 0.05, 0.08, frame)
  }
}

const model: BuildingDetail = {
  id: 'w26378100',
  name: 'Stephen Hawking Building',
  aliases: ['Gonville & Caius · Stephen Hawking Building'],
  view: [-511, 122.6, -518, 146.6, 5.6],
  wall: stones[0],
  roof: 'metal:#98a3a8',
  mass(k, b) {
    const p = b.points,
      level = foundationLevel(b)
    // The mapped ring starts at the drive. Cut it at its four corners.
    const wests = [...p.slice(23), ...p.slice(0, 10)],
      easts = p.slice(9 + 1, 23)
    const probe = [side(wests, [], 1), side(easts, [], 1)]
    const bays = {
      west: spans(west, (s) => s),
      east: spans(east, (s) => probe[1].length - s),
    }
    const cuts = (list: Bay[]) => list.flatMap(({ from, to }) => [from, to])
    const W = side(wests, cuts(bays.west), 1.12),
      E = side(easts, cuts(bays.east), 1.12)
    const across = (a: Vec2, b: Vec2, l: number, r: number) =>
      side([a, b], [l, Math.hypot(b[0] - a[0], b[1] - a[1]) - r], 1.12)
    const S = across(p[9], p[10], 4.2, 4.2),
      N = across(p[22], p[23], 4.5, 3.7)
    mitre([W, S, E, N])

    for (const [line, list] of [
      [W, bays.west],
      [E, bays.east],
    ] as const) {
      const at = new Map(list.map((v) => [v.o, v]))
      const holes = holesOf(
        list.map(({ o }) => o),
        (o) => [at.get(o)!.from, at.get(o)!.to],
        limits
      )
      ashlar(k, line.corners, holes, short[0], wallTop, courses, stones)
      ashlar(k, line.corners, holes, lowest, 0.97, 4, grey, 0.05)
      const low = holes.filter((h) => h.low < 0.5).sort((u, v) => u.from - v.from)
      let from = 0
      for (const h of [...low, { from: line.length, to: line.length }]) {
        sweep(k, between(line.corners, from, h.from), footing.slice(1), grey[0])
        from = h.to
      }
      for (const { o, from, to } of list) {
        const [u, v] = [line.at(from), line.at(to)],
          c = line.at((from + to) / 2, 0.6)
        const floor = k.scope === 'building' ? 0 : Math.max(-0.32, walkHeight(...c) - level)
        front(k, u, v, () => painter(k, o, floor))
        // The head follows the curve outside and the straight glass inside.
        const outer = between(line.corners, from, to),
          top = limits(o)[1],
          depth = o.kind === 'garage' ? 0.62 : 0.56
        const inner = (s: number): Vec2 => {
          const t = (s - from) / (to - from),
            d = Math.hypot(v[0] - u[0], v[1] - u[1])
          return [
            u[0] + (v[0] - u[0]) * t + ((v[1] - u[1]) / d) * depth,
            u[1] + (v[1] - u[1]) * t - ((v[0] - u[0]) / d) * depth,
          ]
        }
        for (let i = 1; i < outer.length; i++) {
          const [a, b] = [outer[i - 1], outer[i]],
            [c, d] = [inner(a.s), inner(b.s)]
          quad(k, off(a, 0, top), [c[0], top, c[1]], [d[0], top, d[1]], off(b, 0, top), dressed)
        }
      }
      sweep(k, line.corners, copingLine, sill)
      guard(k, line.corners, coping)
    }
    for (const s of pipes.west) k.at(...drop(W.at(s)), turn(W, s), () => rainwater(k))
    for (const s of pipes.east) k.at(...drop(E.at(E.length - s)), turn(E, E.length - s), () => rainwater(k))

    for (const [line, l, r, ribs] of [
      [S, 4.2, 4.2, false],
      [N, 4.5, 3.7, true],
    ] as const) {
      const w = line.length,
        piers = [between(line.corners, 0, l), between(line.corners, w - r, w)]
      piers.forEach((pier, i) => {
        ashlar(k, pier, [], short[0], wallTop, courses, stones)
        ashlar(k, pier, [], lowest, 0.97, 4, grey, 0.05)
        sweep(k, pier, footing.slice(1), grey[0])
        sweep(k, pier, copingLine, sill)
        guard(k, pier, coping)
        stop(k, pier[i ? 0 : pier.length - 1], !!i)
      })
      guard(k, between(line.corners, l, w - r), coping - 0.45, 0.25)
      end(k, line.at(0), line.at(w), l, r, ribs)
      for (const s of [2.1, w - 1.9]) k.at(...drop(line.at(s)), turn(line, s), () => rainwater(k))
    }

    const ring = [W, S, E, N].flatMap((s, i) => (i ? s.corners.slice(1) : s.corners))
    const n = (s: number) => [W, S, E, N].slice(0, s).reduce((sum, l) => sum + l.corners.length - 1, 0)
    roof(k, W, E, ring, { nw: 0, sw: n(1), se: n(2), ne: n(3) })
    // Entry panel beside the north stair.
    const post = E.length - 15.6 - 1.95
    k.at(...drop(E.at(post)), turn(E, post), () => {
      k.box(0, 1.32, 0.03, 0.2, 0.3, 0.05, dark)
      k.box(0, 1.36, 0.06, 0.11, 0.12, 0.01, 'metal:#aab0b1')
    })
    if (k.scope !== 'building') hawkingGrounds(k, W, E)
    return true
  },
}
const drop = ([x, z]: Vec2): [number, number, number] => [x, 0, z]
function turn(line: { outward: (s: number) => Vec2 }, s: number) {
  const [x, z] = line.outward(s)
  return Math.atan2(x, z)
}
export default model
