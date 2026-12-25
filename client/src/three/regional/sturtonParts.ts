import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { face, flat, sheet, type Coat, type Point } from './homeFinish'
import { lights, onEdge, room, sill, type Opening } from './gwydirParts'

// Parts shared by the chapel, the hall, the sheltered flats and the dance
// studio on Sturton Street. Everything is drawn in the frame of one front:
// X from left to right as seen from outside, everything behind it has a
// negative Z.

/** Level roof over a ring of points, in any order round its edge. */
export function lid(k: Kit, points: Vec2[], y: number, paint: Coat = flat('#6f7070')) {
  const area = points.reduce((sum, [x, z], i) => {
    const [u, v] = points[(i + 1) % points.length]
    return sum + x * v - z * u
  }, 0)
  const ring = area < 0 ? points : points.slice().reverse()
  face(
    k,
    ring.map(([x, z]): Point => [x, y, z]),
    paint,
    ring.map(([x, z]): Vec2 => [x, -z])
  )
}
/** The underside of a floor over open ground. */
export function soffit(k: Kit, points: Vec2[], y: number, paint: Coat) {
  k.at(0, 2 * y, 0, 0, () => {
    // Seen from below, so the ring runs the other way round.
    const area = points.reduce((sum, [x, z], i) => {
      const [u, v] = points[(i + 1) % points.length]
      return sum + x * v - z * u
    }, 0)
    const ring = area > 0 ? points : points.slice().reverse()
    face(
      k,
      ring.map(([x, z]): Point => [x, -y, z]),
      paint,
      ring.map(([x, z]): Vec2 => [x, z])
    )
  })
}
/** Coping, gutter or course of bricks along a wall. */
export function boxAlong(
  k: Kit,
  p: Vec2,
  q: Vec2,
  y: number,
  high: number,
  deep: number,
  z: number,
  tint: string,
  over = 0
) {
  onEdge(k, p, q, (w) => k.box(w / 2, y + high / 2, z, w + 2 * over, high, deep, tint))
}
/** Course that follows the top of a gable. The wall is seen from outside. */
export function gableCoping(k: Kit, line: Vec2[], z: number, high: number, deep: number, tint: string) {
  for (let i = 1; i < line.length; i++) {
    const [x, y] = line[i - 1],
      [u, v] = line[i]
    const turn = Math.atan2(v - y, u - x)
    k.box(
      (x + u) / 2 - (Math.sin(turn) * high) / 2,
      (y + v) / 2 + (Math.cos(turn) * high) / 2,
      z,
      Math.hypot(u - x, v - y) + 0.06,
      high,
      deep,
      tint,
      0,
      0,
      turn
    )
  }
}

const white = '#eceeea'
/**
 * White metal or plastic casement of three lights, or of two in a narrow
 * window. A row of low panes runs along the bottom, and one light has a vent.
 */
export function casement(k: Kit, o: Opening, frame = white, blind = false) {
  const parts = o.w > 1.1 ? 3 : 2,
    low = o.low + 0.34,
    inner = o.w - 0.12,
    z = -o.deep
  lights(k, o, { frame, parts, transom: low })
  const at = parts === 3 ? o.x : o.x - inner / 4
  k.box(at, o.top - 0.36, z + 0.034, inner / parts, 0.05, 0.068, frame)
  if (blind) {
    const x = o.x - o.w / 2 + 0.06 + inner / parts / 2
    sheet(
      k,
      x - inner / parts / 2 + 0.03,
      x + inner / parts / 2 - 0.03,
      low,
      o.top - 0.06,
      z + 0.012,
      '#d5d2c6'
    )
  }
  sill(k, o, frame, 0.05, 0.06, 0.05)
}
/**
 * Window of small panes: tall lights side by side, each with two panes across,
 * two rows over the transom and four below it.
 */
export function paned(k: Kit, o: Opening, parts = 3, frame = white) {
  const { x, w, low, top, deep } = o
  const transom = top - (top - low) * 0.335
  lights(k, o, { frame, parts, transom, glass: 'glass:#4a565b' })
  const inner = w - 0.12,
    z = -deep + 0.016
  for (let i = 0; i < parts; i++) {
    const l = x - inner / 2 + (i * inner) / parts,
      r = l + inner / parts
    const bar = (a: number, b: number, c: number, d: number) => sheet(k, a, b, c, d, z, frame)
    bar((l + r) / 2 - 0.012, (l + r) / 2 + 0.012, low + 0.05, top - 0.05)
    for (const [a, b, n] of [
      [low + 0.06, transom, 4],
      [transom, top - 0.06, 2],
    ])
      for (let j = 1; j < n; j++) {
        const y = a + (j * (b - a)) / n
        bar(l, r, y - 0.012, y + 0.012)
      }
  }
}

/** Curtain wall on the edge from P to Q: glass between slim posts over a plinth, under a black fascia. */
export function curtain(
  k: Kit,
  p: Vec2,
  q: Vec2,
  {
    foot,
    sill,
    head,
    top,
    pitch = 0.82,
    transom,
    skip = [],
    back = 0.07,
    plinth,
    frame = '#191b1e',
    trim = '#8d9397',
    lamps = true,
  }: {
    foot: number
    sill: number
    head: number
    top: number
    pitch?: number
    transom?: number
    /** Lengths of the wall whose glass ends at a door, from and to. */
    skip?: Vec2[]
    back?: number
    plinth: Coat
    frame?: string
    trim?: string
    /** Strip lights and pale columns seen through the glass. */
    lamps?: boolean
  }
) {
  onEdge(k, p, q, (w) => {
    const strip = (l: number, r: number, a: number, b: number, z: number, paint: Coat) =>
      face(
        k,
        [
          [l, a, z],
          [r, a, z],
          [r, b, z],
          [l, b, z],
        ],
        paint,
        [
          [l, a],
          [r, a],
          [r, b],
          [l, b],
        ]
      )
    strip(0, w, foot, sill, 0, plinth)
    const n = Math.max(1, Math.round(w / pitch))
    const at = (i: number) => (i * w) / n
    for (let i = 0; i < n; i++)
      sheet(
        k,
        at(i),
        at(i + 1),
        sill,
        head,
        -back,
        ['glass:#232c31', 'glass:#1f272c', 'glass:#27333a'][(i * 5) % 3]
      )
    if (lamps)
      for (let i = 0; i < n; i++) {
        if (i % 4 === 0)
          sheet(k, at(i) + 0.14, at(i) + 0.36, sill + 0.02, head - 0.06, -back + 0.006, '#42565d')
        else if (i % 4 === 2)
          sheet(k, at(i) - 0.3, at(i) + 0.75, head - 0.92, head - 0.86, -back + 0.006, '#8b9a9b')
      }
    for (let i = 0; i <= n; i++)
      if (!skip.some(([a, b]) => at(i) > a && at(i) < b))
        k.box(at(i), (sill + head) / 2, -back / 2 + 0.01, i % 4 ? 0.05 : 0.075, head - sill, back + 0.06, frame)
    if (transom) k.box(w / 2, transom, -back / 2 + 0.005, w, 0.06, back + 0.05, frame)
    k.box(w / 2, sill - 0.02, 0, w + 0.02, 0.06, 0.13, frame)
    k.box(w / 2, (head + top) / 2, -0.09, w, top - head, 0.26, '#1c1f23')
    k.box(w / 2, head + 0.02, 0.05, w, 0.035, 0.03, trim)
    k.box(w / 2, top + 0.025, -0.08, w + 0.06, 0.05, 0.32, trim)
  })
}

/** Galvanised cycle hoop on the ground, across the local X axis. */
export function hoop(k: Kit, x: number, z: number, yaw: number) {
  const steel = 'metal:#c3c7c8',
    r = 0.09,
    half = 0.36,
    h = 0.8
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      for (const s of [-1, 1]) {
        k.cyl(0, (h - r) / 2, s * half, 0.024, 0.024, h - r, steel, 6)
        k.rod(0, h - r, s * half, 0, h - 0.025, s * (half - 0.065), 0.024, steel, 6)
      }
      k.rod(0, h - 0.02, -half + 0.055, 0, h - 0.02, half - 0.055, 0.024, steel, 6)
    })
  )
}

/** Small black flood light on a short arm. */
export function floodlight(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z + 0.07, 0.05, 0.05, 0.14, '#1d1e20')
  k.box(x, y - 0.07, z + 0.19, 0.2, 0.15, 0.09, '#1d1e20', 0.5)
  k.box(x, y - 0.1, z + 0.24, 0.15, 0.1, 0.02, '#d9d7ca', 0.5)
}

/** Pair of boarded or panelled leaves in one opening, with a glazed panel in each if asked. */
export function pair(k: Kit, o: Opening, paint: string, panel: string, glazed?: [number, number]) {
  const { x, w, low, top, deep } = o
  const z = -deep
  sheet(k, x - w / 2, x + w / 2, low, top, z + 0.004, '#161617')
  for (const s of [-1, 1]) {
    const c = x + (s * w) / 4,
      half = w / 4 - 0.012
    k.box(c, (low + top) / 2, z + 0.03, 2 * half, top - low, 0.05, paint)
    if (glazed) {
      const [a, b] = glazed
      k.box(c, (a + b) / 2, z + 0.058, half * 1.3, b - a, 0.012, room(x + s))
    } else {
      sheet(k, c - half + 0.08, c + half - 0.08, low + 0.16, low + 0.62, z + 0.0565, panel)
      for (const d of [-0.5, 0, 0.5])
        sheet(k, c + d * half - 0.006, c + d * half + 0.006, low + 0.72, top - 0.06, z + 0.0565, panel)
    }
    k.box(x + s * 0.07, low + 1.05, z + 0.075, 0.03, 0.22, 0.04, '#b9b6aa')
  }
}
