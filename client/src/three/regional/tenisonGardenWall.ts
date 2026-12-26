import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { offset, sweep } from './downingWest'
import { sheet } from './placeParts'

// The two brick returns on Tenison Road. Each face and the projecting stone
// coping turn at their own mitre, keeping the brick courses continuous.
export function tenisonGardenWall(
  k: Kit,
  line: Vec2[],
  height: number,
  brick: string,
  coping = 'stone:#c9c0b0',
  depth = 0.22
) {
  const r = depth / 2,
    c = r + 0.03,
    top = height + 0.06
  function ends(radius: number, low: number, high: number, tint: string) {
    const left = offset(line, -radius),
      right = offset(line, radius)
    for (const [a, b] of [
      [left[0], right[0]],
      [right.at(-1)!, left.at(-1)!],
    ])
      sheet(
        k,
        [
          [a[0], low, a[1]],
          [b[0], low, b[1]],
          [b[0], high, b[1]],
          [a[0], high, a[1]],
        ],
        tint
      )
  }
  terrain(k, () => {
    for (const side of [line, [...line].reverse()])
      sweep(
        k,
        side,
        [
          [r, -0.3],
          [r, height],
        ],
        brick
      )
    sweep(
      k,
      line,
      [
        [c, height],
        [c, top],
        [-c, top],
        [-c, height],
        [c, height],
      ],
      coping
    )
    ends(r, -0.3, height, brick)
    ends(c, height, top, coping)
  })
}
