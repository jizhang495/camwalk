import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stripe } from './madingleyRoad'

// Strokes run from the foot of each letter towards the top, in metres
// ahead and to the right of the driver. Keep the narrow counters open.
const letters: Record<string, number[][]> = {
  B: [
    [0, 0, 1.55, 0, 1.55, 0.31, 1.44, 0.38, 0.9, 0.38, 0.78, 0.25, 0.66, 0.38, 0.09, 0.38, 0, 0.31, 0, 0],
    [0.78, 0, 0.78, 0.25],
  ],
  U: [[1.55, 0, 0.14, 0, 0, 0.1, 0, 0.28, 0.14, 0.38, 1.55, 0.38]],
  S: [[1.55, 0.38, 1.55, 0.08, 1.46, 0, 0.87, 0, 0.71, 0.38, 0.09, 0.38, 0, 0.29, 0, 0]],
  T: [
    [1.55, 0, 1.55, 0.38],
    [1.55, 0.19, 0, 0.19],
  ],
  O: [[0, 0.08, 0, 0.3, 0.12, 0.38, 1.43, 0.38, 1.55, 0.3, 1.55, 0.08, 1.43, 0, 0.12, 0, 0, 0.08]],
  P: [[0, 0, 1.55, 0, 1.55, 0.31, 1.43, 0.38, 0.87, 0.38, 0.76, 0.29, 0.76, 0]],
  L: [[1.55, 0, 0, 0, 0, 0.38]],
  A: [
    [0, 0, 1.55, 0.13, 1.55, 0.25, 0, 0.38],
    [0.65, 0.051, 0.65, 0.329],
  ],
  N: [[0, 0, 1.55, 0, 0, 0.38, 1.55, 0.38]],
  E: [
    [0, 0.38, 0, 0, 1.55, 0, 1.55, 0.38],
    [0.78, 0, 0.78, 0.3],
  ],
}

/** Paint BUS STOP or BUS LANE on the terrain, centred on the given frame. */
export function busMarking(
  k: Kit,
  at: (forward: number, right: number) => Vec2,
  tint: string,
  lane = false
) {
  for (const [row, word] of ['BUS', lane ? 'LANE' : 'STOP'].entries()) {
    const ahead = 0.28 - row * 2.12
    for (const [column, letter] of [...word].entries()) {
      const left = (column - (word.length - 1) / 2) * 0.53 - 0.19
      for (const path of letters[letter]) {
        const line = Array.from({ length: path.length / 2 }, (_, i) =>
          at(ahead + path[i * 2], left + path[i * 2 + 1])
        )
        stripe(k, line, 0, 0.087, tint)
      }
    }
  }
}
