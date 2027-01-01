import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'

const black = '#23262a'

/** Festoon lights between points at heights above the ground. */
export function festoon(k: Kit, list: [Vec2, number][]) {
  absolute(k, () => {
    list.slice(1).forEach(([q, h], i) => {
      const [p, g] = list[i],
        a = k.ground(...p) + g,
        b = k.ground(...q) + h,
        d = Math.hypot(q[0] - p[0], q[1] - p[1]),
        n = Math.max(3, Math.round(d / 1.1))
      const point = (t: number): [number, number, number] => [
        p[0] + (q[0] - p[0]) * t,
        a + (b - a) * t - d * 0.16 * t * (1 - t),
        p[1] + (q[1] - p[1]) * t,
      ]
      for (let j = 0; j < n; j++) {
        k.rod(...point(j / n), ...point((j + 1) / n), 0.008, black, 3)
        if (!j) continue
        const [x, y, z] = point(j / n)
        k.box(x, y - 0.04, z, 0.03, 0.06, 0.03, black)
        k.ball(x, y - 0.1, z, 0.032, 0.042, 0.032, '#f0dba6')
      }
    })
  })
}
