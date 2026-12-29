import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../roadPlan'
import { clippedHedge } from '../clippedHedge'
import { iron } from '../groveJudgeParts'
import type { Place } from '../placePainters'
import { along, gardenWall } from '../placeParts'
import { north, south } from './plans/technologyGate'

// Tim Heaton, 13 August 2024, https://www.geograph.org.uk/photo/7851565.
// Slender pointed pickets with only a short rise above the top rail.
// The square bay posts carry the two curved braces by the entrance.
function railings(k: Kit, line: typeof north) {
  along(k, line, 1.65, (span, bay, last) => {
    const n = Math.round(span / 0.108)
    for (const y of [0.36, 1.786]) k.box(0, y, 0, span, 0.017, 0.015, iron)
    for (let i = 0; i <= n; i++) {
      const x = span * (i / n - 0.5)
      if (i === 0 || i === n) {
        if (i === 0 || last) k.box(x, 1.07, 0, 0.034, 1.62, 0.034, iron)
        continue
      }
      k.box(x, 1.045, 0, 0.011, 1.57, 0.011, iron)
      k.cyl(x, 1.854, 0, 0, 0.01, 0.052, iron, 4)
    }
    if (line === south && bay < 2) {
      const x = -span / 2
      k.rod(x, 1.61, -0.01, x + 0.055, 1.43, -0.012, 0.013, iron, 5)
      k.rod(x + 0.055, 1.43, -0.012, x + (2 * span) / n, 1.24, -0.012, 0.013, iron, 5)
    }
  })
}

// The lettering sits on the railings. Keep the open iron arch above the
// path clear of notices. Its apparent curve crosses the west window.
function gateway(k: Kit) {
  const a = north[1],
    b = south[0],
    half = length(a, b) / 2,
    x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      for (const side of [-1, 1]) {
        k.box(side * half, 1.864, 0, 0.04, 0.174, 0.043, iron)
        const u = side * (half + 1.22)
        for (const y of [1.2, 1.44]) k.box(u, y, 0.014, 1.72, 0.035, 0.033, iron)
        k.box(u, 1.32, 0.042, 1.86, 0.36, 0.035, 'enamel:#393339')
        k.sign(u, 1.32, 0.064, 1.84, 0.34, 'Cambridge Museum of Technology', '#393339', '#ede4db', 0, {
          font: 'Arial, sans-serif',
          height: 0.26,
          weight: 400,
          border: false,
        })
      }
      const at = (i: number, inset: number): [number, number, number] => {
        const angle = (Math.PI * i) / 20
        return [(half - inset) * Math.cos(angle), 1.94 + (0.67 - inset) * Math.sin(angle), 0]
      }
      for (let i = 0; i < 20; i++) {
        k.rod(...at(i, 0), ...at(i + 1, 0), 0.012, iron, 6)
        k.rod(...at(i, 0.068), ...at(i + 1, 0.068), 0.006, iron, 5)
        if (!(i % 2)) k.rod(...at(i, 0), ...at(i, 0.068), 0.005, iron, 4)
      }
      k.rod(...at(20, 0), ...at(20, 0.068), 0.005, iron, 4)
    })
  )
}

export default {
  *paint(k) {
    for (const line of [north, south]) {
      gardenWall(k, line, 0.22, 'stock:#89765d', 'honedStone:#938d7a', 0.2)
      railings(k, line)
      yield
    }
    gateway(k)
    // Narrow beds inside the railings. The tall growth is to the north.
    // Leave the upper path and the cross-flight at w1047528164 clear.
    for (const line of [north, south]) {
      const strip = line.map(([x, z]): [number, number] => [x + 0.364, z + 0.145])
      clippedHedge(k, strip, line === north ? 1.52 : 1.44, 0.48, '#768c45', 2.2)
    }
    yield
    // Concentrate the small leaves at the crowns. The hedge supplies
    // the shaded mass below them, including behind the lower rails.
    for (const [x, z, h] of [
      [1727.49, -973.85, 2.41],
      [1727.29, -973.22, 2.8],
      [1726.93, -972.31, 3.02],
      [1726.54, -971.33, 3.06],
      [1726.14, -970.32, 2.81],
      [1725.81, -969.49, 2.93],
      [1725.49, -968.69, 2.18],
      [1724.14, -965.55, 2.08],
      [1723.99, -965.16, 1.96],
      [1723.86, -964.85, 1.87],
      [1723.66, -964.35, 1.79],
      [1723.4, -963.7, 1.82],
      [1723.16, -963.1, 1.97],
    ]) {
      const tall = h > 2.14
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 1.2, z], tall ? 0.97 : 0.79, h - 1.2, foliage(tall ? '#617c3d' : '#788d40'), {
          seed: x * 7,
          cards: tall ? 116 : 92,
          size: tall ? 0.31 : 0.196,
        })
      )
    }
  },
} satisfies Place
