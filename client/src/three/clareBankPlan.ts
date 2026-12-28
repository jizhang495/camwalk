import type { Vec2 } from '../geo'

// Trinity Hall's River Terrace, Fellows' Garden and the boundary with
// Clare. Estimate the two coping levels above the Cam from the bridge.
// Sebastian Ballard, 22 February 2008, https://www.geograph.org.uk/photo/712555
export const clareBank = { id: 'w165739955', low: 3.04, high: 5.52 } as const

const towards = (a: Vec2, b: Vec2, distance: number): Vec2 => {
  const t = distance / Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}

export function bankReturn(points: Vec2[]): Vec2[] {
  const [, , , bend, corner, plot] = points
  // The small square return stays on the land side of the mapped bank
  // and stops short of the gravel walk w165737381 to the north.
  const north = towards(corner, bend, 2.06)
  const east = towards(corner, plot, 2.06)
  const inside: Vec2 = [north[0] + east[0] - corner[0], north[1] + east[1] - corner[1]]
  return [north, corner, east, inside]
}

export function bankSpans(points: Vec2[]) {
  const [gate, terrace, garden, bend, , plot, end] = points
  const [north, corner, east, inside] = bankReturn(points)
  const { low, high } = clareBank
  return [
    { a: gate, b: terrace, top: low, kind: 'gate' },
    { a: terrace, b: garden, top: low, kind: 'terrace' },
    { a: garden, b: bend, top: low, kind: 'garden' },
    { a: bend, b: north, top: low, kind: 'bank' },
    { a: north, b: corner, top: high, kind: 'windows' },
    { a: corner, b: east, top: high, kind: 'return' },
    { a: east, b: inside, top: high, kind: 'return' },
    { a: inside, b: north, top: high, kind: 'north-window' },
    { a: east, b: plot, top: high, kind: 'divide' },
    { a: plot, b: end, top: high, kind: 'divide' },
  ] as const
}
