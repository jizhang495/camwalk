import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, on, type Coat } from './defrevilleParts'
import { face } from './homeFinish'
import { clip, heightAt, type Plane } from './homePlan'

// Hipped roofs which run into each other, for the middle blocks and end houses of
// St Matthew's Gardens. Every part of a roof is a convex outline of its eaves with a
// slope over each side. Where two parts overlap, the higher one shows and the crease
// between them is a valley. Outlines are plan points and run anticlockwise, from the
// left end of the front to its right end and round the back.

export type Body = {
  ring: Vec2[]
  /** Slope over each side. Zero leaves the side open, for an end inside another part or behind a gable. */
  pitch: number | number[]
  /** Height of the slates at the eaves. */
  edge: number
  /** Distance of the eaves from the wall, which gives the width of the underside. */
  over?: number | number[]
}
export const slates = coat('slate:#6f685f')
const soffit = '#d5d2c8',
  fascia = '#ebe8df',
  gutter = 'enamel:#24272a',
  tiles = '#5b5955',
  metal = coat('zinc:#7b8286')

type Side = { p: Vec2; q: Vec2; dir: Vec2; inside: Plane; plane?: Plane; pitch: number; over: number }
type Solid = { sides: Side[]; ring: Vec2[]; edge: number }
const pick = (value: number | number[], i: number) => (typeof value === 'number' ? value : value[i])

function solid({ ring, pitch, edge, over = 0.65 }: Body): Solid {
  const sides = ring.map((p, i): Side => {
    const q = ring[(i + 1) % ring.length]
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    const dir: Vec2 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]
    // Distance from the side, positive inside the outline.
    const inside: Plane = [-dir[1], dir[0], dir[1] * p[0] - dir[0] * p[1]]
    const up = pick(pitch, i)
    return {
      p,
      q,
      dir,
      inside,
      pitch: up,
      over: pick(over, i),
      plane: up ? [inside[0] * up, inside[1] * up, inside[2] * up + edge] : undefined,
    }
  })
  return { sides, ring, edge }
}
const minus = (a: Plane, b: Plane, more = 0): Plane => [a[0] - b[0], a[1] - b[1], a[2] - b[2] + more]
/** Area over half the outline, which is close to the width of a narrow strip. */
function breadth(ring: Vec2[]) {
  let [area, round] = [0, 0]
  ring.forEach(([u, v], i) => {
    const [s, t] = ring[(i + 1) % ring.length]
    area += u * t - s * v
    round += Math.hypot(s - u, t - v)
  })
  return Math.abs(area) / round
}
const flip = ([a, b, c]: Plane): Plane => [-a, -b, -c]
/** The parts of a convex outline outside a range which is given by its half planes. */
function without(rings: Vec2[][], range: Plane[]) {
  return rings.flatMap((ring) => {
    const kept: Vec2[][] = []
    let rest = ring
    for (const side of range) {
      const outside = clip(rest, flip(side))
      if (outside.length) kept.push(outside)
      rest = clip(rest, side)
      if (!rest.length) break
    }
    // Nothing of it is in the range, so keep it in one piece.
    return rest.length ? kept : [ring]
  })
}

function lay(k: Kit, ring: Vec2[], { dir, inside, plane, pitch }: Side, edge: number, paint: Coat) {
  // Length of slope which one print of the slates or tiles covers.
  const print = 2.797 / paint.scale
  const long = Math.hypot(1, pitch)
  const top = Math.max(...ring.map((p) => heightAt(inside, p) * long))
  for (let i = 0; i * print < top; i++) {
    let part = clip(ring, [inside[0] * long, inside[1] * long, inside[2] * long - i * print])
    if ((i + 1) * print < top)
      part = clip(part, [-inside[0] * long, -inside[1] * long, (i + 1) * print - inside[2] * long])
    if (part.length)
      face(
        k,
        part.map((p) => [p[0], heightAt(plane!, p), -p[1]]),
        paint,
        part.map(
          ([u, v]): Vec2 => [u * dir[0] + v * dir[1], Math.max(0, heightAt(inside, [u, v]) * long - i * print)]
        )
      )
  }
}
/** Shares of a side which are not inside another part, and whether each end runs into one. */
function open({ p, q }: Side, others: Solid[]) {
  let list = [{ from: 0, to: 1, starts: false, ends: false }]
  for (const { sides } of others) {
    let [a, b] = [0, 1]
    for (const { inside } of sides) {
      const [s, t] = [heightAt(inside, p) - 1e-4, heightAt(inside, q) - 1e-4]
      if (s < 0 && t < 0) [a, b] = [1, 0]
      else if (s < 0) a = Math.max(a, s / (s - t))
      else if (t < 0) b = Math.min(b, s / (s - t))
    }
    if (b - a < 1e-3) continue
    list = list.flatMap((l) => [
      ...(a > l.from + 1e-3 ? [{ ...l, to: Math.min(l.to, a), ends: a < l.to || l.ends }] : []),
      ...(b < l.to - 1e-3 ? [{ ...l, from: Math.max(l.from, b), starts: b > l.from || l.starts }] : []),
    ])
  }
  return list
}

/** Slates, ridge tiles, valleys and white boxed eaves over a group of roof parts with one level of eaves. */
export function hipped(
  k: Kit,
  bodies: Body[],
  { deep = 0.25, gutters = true, paint = slates, ridge = 0.075, crest = tiles, board = fascia } = {}
) {
  const all = bodies.map(solid)
  all.forEach((body, n) => {
    const others = all.filter((_, m) => m !== n)
    body.sides.forEach((side, i) => {
      const { plane, p, q, over } = side
      if (!plane) return
      let ring = body.ring
      body.sides.forEach((other, j) => {
        if (j !== i && other.plane && ring.length) ring = clip(ring, minus(other.plane, plane))
      })
      let pieces = ring.length ? [ring] : []
      all.forEach((other, m) => {
        if (m === n) return
        const tie = m < n ? 1e-4 : -1e-4
        pieces = without(pieces, [
          ...other.sides.flatMap((s) => (s.plane ? [minus(s.plane, plane, tie)] : [])),
          ...other.sides.map((s) => s.inside),
        ])
      })
      // A fold shared by two parts leaves a strip of a hair's width, with creases of its own.
      pieces = pieces.filter((piece) => breadth(piece) > 1e-3)
      // No crease where one slope runs on into the next part.
      const same = (p: Plane, q: Plane) => p.every((c, m) => Math.abs(c - q[m]) < 1e-6)
      const level = (other: Plane, a: Vec2, b: Vec2) =>
        !same(other, plane) &&
        [a, b].every((m) => Math.abs(heightAt(other, m) - heightAt(plane, m)) < 2e-3)
      const lift = (other: Plane, a: Vec2, b: Vec2) => {
        const m: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        return heightAt(other, m) - heightAt(plane, m)
      }
      for (const piece of pieces) {
        lay(k, piece, side, body.edge, paint)
        piece.forEach((a, m) => {
          const b = piece[(m + 1) % piece.length]
          if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.06) return
          const at = ([u, v]: Vec2, up: number): [number, number, number] => [
            u,
            heightAt(plane, [u, v]) + up,
            -v,
          ]
          const fold = body.sides.find((s, j) => j > i && s.plane && level(s.plane, a, b))?.plane
          // Another part may carry this slope on over the fold, and then it is not there.
          const smooth =
            fold &&
            all.some(
              (other, o) =>
                o !== n &&
                within(other, a, b) &&
                other.sides.some((s) => s.plane && same(s.plane, plane)) &&
                !other.sides.some((s) => s.plane && same(s.plane, fold)) &&
                other.sides.every((s) => !s.plane || lift(s.plane, a, b) > -1e-3)
            )
          if (smooth) return
          if (fold)
            k.rod(...at(a, 0.005), ...at(b, 0.005), ridge, crest, 6)
          else if (
            all.some(
              (other, o) =>
                o > n && other.sides.some((s) => s.plane && level(s.plane, a, b)) && within(other, a, b)
            )
          )
            k.rod(...at(a, 0), ...at(b, 0), 0.055, metal.tint, 5)
        })
      }
      // Fascia, gutter and underside.
      on(k, p, q, (w) => {
        for (const { from, to, starts, ends } of open(side, others)) {
          const [a, b] = [from * w, to * w]
          if (b - a < 0.02) continue
          const y = body.edge - deep
          k.box((a + b) / 2, y + deep / 2 - 0.02, -0.014, b - a + 0.02, deep - 0.02, 0.028, board)
          if (gutters)
            k.rod(a - 0.03, body.edge - 0.055, 0.05, b + 0.03, body.edge - 0.055, 0.05, 0.062, gutter, 8)
          const [l, r] = [a - (starts ? over : 0), b + (ends ? over : 0)]
          k.tri([l, y, 0], [l, y, -over - 0.03], [r, y, -over - 0.03], soffit)
          k.tri([l, y, 0], [r, y, -over - 0.03], [r, y, 0], soffit)
        }
      })
    })
  })
}
const within = ({ sides }: Solid, a: Vec2, b: Vec2) =>
  sides.every((s) => heightAt(s.inside, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]) > -1e-3)

/** Outline of a rectangle, moved out by a margin on all sides or on each: front, right, back, left. */
export function box([u0, u1]: Vec2, [v0, v1]: Vec2, by: number | [number, number, number, number] = 0): Vec2[] {
  const [front, right, back, left] = typeof by === 'number' ? [by, by, by, by] : by
  return [
    [u0 - left, v0 - front],
    [u1 + right, v0 - front],
    [u1 + right, v1 + back],
    [u0 - left, v1 + back],
  ]
}
/** Outline of a splayed bay with its sides run back to V. */
export const deepBay = (line: Vec2[], v: number): Vec2[] => [...line, [line[3][0], v], [line[0][0], v]]
/** Height of the slates over a plan point, or zero beside the roof. */
export function roofOver(bodies: Body[]) {
  const all = bodies.map(solid)
  return (p: Vec2) =>
    Math.max(
      0,
      ...all
        .filter(({ sides }) => sides.every((s) => heightAt(s.inside, p) > -1e-6))
        .map(({ sides }) => Math.min(...sides.flatMap(({ plane }) => (plane ? [heightAt(plane, p)] : []))))
    )
}
/** The same part with left and right exchanged, for a house of the other hand. */
export function mirrored({ ring, pitch, over, ...rest }: Body, flip: (p: Vec2) => Vec2): Body {
  const n = ring.length
  const swap = <T>(value: T | T[]) =>
    Array.isArray(value) ? value.map((_, i) => value[(2 * n - 2 - i) % n]) : value
  return {
    ...rest,
    ring: ring.map(flip).reverse(),
    pitch: swap(pitch),
    over: over === undefined ? undefined : swap(over),
  }
}
