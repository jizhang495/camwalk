import type { Vec2 } from '../../geo'
import { emptyDeck, type Slab } from './levels'

// Glazed slot beside the corner of w40937939 and the retained house at
// 25 St Andrew's Street, w1212210958. Coordinates and yaw are relative
// to the mall, local +Z towards the pavement.
export type JlStreetEntrance = {
  id: 'downing' | 'andrews'
  x: number
  s: number
  yaw: number
  base: number
  head: number
  half: number
  width: number
  doorZ: number
}

const doors = { doorZ: -0.24, half: 0.9 }
export const jlStreetEntrances: JlStreetEntrance[] = [
  {
    id: 'downing',
    x: -82.4774853335,
    s: 7.964325953,
    yaw: -1.531134151,
    width: 5,
    base: 1.235,
    head: 2.76,
    ...doors,
  },
  {
    id: 'andrews',
    x: -48.424409006,
    s: -3.639062244,
    yaw: 0.07407243,
    width: 6,
    base: 1.015,
    head: 2.53,
    ...doors,
  },
]

export function jlStreetPoint({ x, s, yaw }: JlStreetEntrance, u: number, z: number): Vec2 {
  const c = Math.cos(yaw),
    d = Math.sin(yaw)
  return [x + u * c + z * d, s + u * d - z * c]
}

export function jlStreetRing(e: JlStreetEntrance): Slab['points'] {
  const street = [jlStreetPoint(e, -e.width / 2, 0), jlStreetPoint(e, e.width / 2, 0)] as const
  return e.id === 'downing' ? [...street, [-64, 16.5], [-64, 22.5]] : [...street, [-46.25, 15], [-51.5, 15]]
}

// A level mat followed by a shallow fall to the common ground floor.
export function jlStreetSections(e: JlStreetEntrance) {
  const [left, right, end, start] = jlStreetRing(e)
  return [
    { left, right, y: e.base },
    { left: jlStreetPoint(e, -e.width / 2, -2.3), right: jlStreetPoint(e, e.width / 2, -2.3), y: e.base },
    { left: start, right: end, y: 0 },
  ]
}

export const jlStreetHead = 4.15

export function jlMatHead(e: JlStreetEntrance) {
  return e.id === 'andrews' ? e.head + 0.55 : jlStreetHead
}

// Heights of the pavement across the lip of each opening. Keep the
// narrow metal strip just inside the level of the draped flags.
export function jlApron(e: JlStreetEntrance): Slab {
  const [left, right] = jlStreetRing(e),
    h = e.width / 2
  const [a, b] = e.id === 'downing' ? [1.188, 1.23] : [1.006, 0.942]
  return {
    id: 'jl-apron-' + e.id,
    points: [jlStreetPoint(e, -h, 0.45), jlStreetPoint(e, h, 0.45), right, left],
    y: [a, b, e.base, e.base],
    thickness: 0.13,
  }
}
export const jlStreetDeck = emptyDeck()
for (const e of jlStreetEntrances) {
  const sections = jlStreetSections(e)
  const point = (u: number, z = 0) => jlStreetPoint(e, u, z)
  const { slabs, walls, fixtures } = jlStreetDeck
  slabs.push(jlApron(e))
  for (let i = 1; i < sections.length; i++) {
    const a = sections[i - 1],
      b = sections[i]
    const id = 'jl-' + e.id + '-' + i
    const points: Slab['points'] = [b.left, b.right, a.right, a.left]
    const y: Exclude<Slab['y'], number> = [b.y, b.y, a.y, a.y]
    const head = i === 1 ? jlMatHead(e) : jlStreetHead
    slabs.push({ id, points, y, thickness: 0.17 })
    slabs.push({
      id: id + '-ceiling',
      points,
      y: [b.y + head, b.y + head, a.y + head, a.y + head],
      thickness: 0,
      ceiling: true,
    })
    if (head < jlStreetHead) walls.push({ a: b.left, b: b.right, base: b.y + head, top: b.y + jlStreetHead })
    for (const side of ['left', 'right'] as const)
      walls.push({
        a: a[side],
        b: b[side],
        base: a.y,
        top: a.y + jlStreetHead,
        endBase: b.y,
        endTop: b.y + jlStreetHead,
      })
  }
  // Protect the following camera from the suspended directory.
  const { left, right } = sections[2]
  const directory = (offset: number): Vec2 => {
    const x = (left[0] + right[0]) / 2,
      s = (left[1] + right[1]) / 2
    return e.id === 'downing' ? [x - 0.53, s + offset] : [x + offset, s - 0.53]
  }
  walls.push({ a: directory(-1.49), b: directory(1.49), base: 3.08, top: jlStreetHead })
  walls.push({
    a: point(-e.half, e.doorZ),
    b: point(e.half, e.doorZ),
    base: e.base + e.head,
    top: e.base + jlStreetHead,
  })
  for (const side of [-1, 1]) {
    const outer = (side * e.width) / 2,
      inner = side * (e.half - 0.09),
      edge = side * (e.half + 0.16)
    const z = e.doorZ + e.half + 0.09
    walls.push({
      a: point(side * e.half, e.doorZ),
      b: point(outer, e.doorZ),
      base: e.base,
      top: e.base + jlStreetHead,
    })
    fixtures.push({
      points: [point(inner, e.doorZ), point(edge, e.doorZ), point(edge, z), point(inner, z)],
      base: e.base - 0.1,
      height: 1.13,
      guard: true,
    })
  }
}
