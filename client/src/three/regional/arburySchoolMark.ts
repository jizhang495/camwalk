import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'

const yellow = 'marking:#dec474'
// School entrance markings on Arbury Road. See St Laurence in May 2018
// (places/arburyWest.ts) and the 2025 survey (places/arburyCarlton.ts).
// The short straight strokes use the same draped road paint as the zigzags.
const strokes: Record<string, number[][]> = {
  S: [[1, 0, 0, 0, 0, 0.5, 1, 0.5, 1, 1, 0, 1]],
  C: [[1, 0, 0, 0, 0, 1, 1, 1]],
  H: [
    [0, 0, 0, 1],
    [0, 0.5, 1, 0.5],
    [1, 0, 1, 1],
  ],
  O: [[0, 0, 1, 0, 1, 1, 0, 1, 0, 0]],
  L: [[0, 0, 0, 1, 1, 1]],
  K: [
    [0, 0, 0, 1],
    [1, 0, 0, 0.53, 1, 1],
  ],
  E: [
    [1, 0, 0, 0, 0, 1, 1, 1],
    [0, 0.48, 0.89, 0.48],
  ],
  P: [[0, 1, 0, 0, 1, 0, 1, 0.5, 0, 0.5]],
  A: [
    [0, 1, 0.42, 0, 0.58, 0, 1, 1],
    [0.18, 0.6, 0.82, 0.6],
  ],
  R: [
    [0, 1, 0, 0, 1, 0, 1, 0.5, 0, 0.5],
    [0.37, 0.51, 1, 1],
  ],
}
export function arburySchoolMark(k: Kit, [x, z]: Vec2, yaw: number, step = 1.29) {
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      function line(a: number, b: number, c: number, d: number, w = 0.063) {
        k.box(
          (a + c) / 2,
          0.004,
          (b + d) / 2,
          Math.hypot(c - a, d - b) + w * 0.64,
          0.004,
          w,
          yellow,
          0,
          Math.atan2(b - d, c - a)
        )
      }
      for (const [j, ch] of [...'SCHOOL KEEP CLEAR'].entries()) {
        const start = j * 0.493 - 4.08
        for (const path of strokes[ch] ?? [])
          for (let i = 2; i < path.length; i += 2)
            line(start + path[i - 2] * 0.31, path[i - 1] * 0.69, start + path[i] * 0.31, path[i + 1] * 0.69)
      }
      for (const side of [-1, 1]) {
        line(side * 4.43, 0, side * 4.79, 0, 0.096)
        line(side * 4.79, 0, side * 4.79, 0.76, 0.096)
        for (let i = 0; i < 7; i++)
          line(
            side * (4.79 + i * step),
            i % 2 ? 0 : 0.76,
            side * (4.79 + (i + 1) * step),
            i % 2 ? 0.76 : 0,
            0.093
          )
      }
    })
  )
}
