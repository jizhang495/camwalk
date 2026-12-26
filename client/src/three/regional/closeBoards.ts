import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { along } from './placeParts'

/**
 * Fence of overlapping upright boards for places where people walk past. It takes five times
 * the boxes of `boardFence`, which does for gardens nobody enters. The shades are of one timber.
 */
export function closeBoards(k: Kit, line: Vec2[], height: number, shades: string[]) {
  along(k, line, 1.83, (size, i, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, height / 2, 0, 0.1, height + 0.16, 0.1, shades[0])
    k.box(0, 0.06, 0, size, 0.2, 0.05, 'stone:#a8a297')
    const n = Math.max(1, Math.round(size / 0.23))
    for (let j = 0; j < n; j++)
      k.box(
        ((j + 0.5) / n - 0.5) * size,
        height / 2 + 0.06,
        0,
        size / n + (j % 2 ? 0.02 : -0.01),
        height - 0.12,
        j % 2 ? 0.042 : 0.022,
        shades[(i * 5 + j * 3 + (j >> 1)) % shades.length]
      )
  })
}
