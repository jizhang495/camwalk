import type { Vec2 } from '../../geo'

// D11 B014. All three mapped drives have a room above and a solid
// wall at each side. The jambs follow the small skew of the surveyed
// plot. Derive the walls, walking gap and upper floor from the same ends.
type End = [depth: number, left: number, openingLeft: number, openingRight: number, right: number]

export function coveredDrive(
  at: (x: number, z: number) => Vec2,
  front: End,
  back: End,
  low: number,
  high: number
) {
  const section = (a: 1 | 3, b: 2 | 4) => [
    at(front[a], -front[0]),
    at(front[b], -front[0]),
    at(back[b], -back[0]),
    at(back[a], -back[0]),
  ]
  const left = section(1, 2)
  const right = section(3, 4)
  const upper = section(1, 4)
  const ceiling: [number, number, number[]] = [low, high, upper.flat()]
  return {
    left,
    right,
    upper,
    footprint: { corners: 4, ring: left.flat(), parts: [right.flat()], above: [ceiling] },
  }
}
