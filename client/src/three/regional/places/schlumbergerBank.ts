import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { thicket } from '../ruralParts'
import { sheet } from '../westCambridgeLabs'
import plan from './plans/schlumbergerBank'

// The 2022 paddock view shows the field edge rising unevenly across
// the foot of the glazing. Preserve the long open view of the roof.
// https://www.geograph.org.uk/photo/7362881
export default {
  *paint(k) {
    for (const [id, line, depth, height] of plan.walls) {
      if (id.startsWith('hedge')) {
        thicket(k, line, depth, height, { size: 0.72, sprays: 3, rough: 0.21 })
        yield
      } else {
        yield* alongParts(k, line, 2.82, (w, i, last) => {
          const h = height - 0.061,
            half = depth / 2,
            crest = 0.31 - half,
            l = -w / 2,
            r = w / 2
          k.box(0, h / 2 - 0.08, 0.154 - half, w, h + 0.16, 0.308, 'stone:#8b8b7d')
          k.box(0, h + 0.03, 0.154 - half, w - 0.014, 0.062, 0.328, 'stone:#aaab9d')
          sheet(k, [l, -0.07, half], [r, -0.07, half], [r, h, crest], [l, h, crest], 'grass:#8b9258')
          if (i === 0) k.tri([l, h, crest], [l, -0.07, crest], [l, -0.07, half], 'grass:#7c8653')
          if (last) k.tri([r, h, crest], [r, -0.07, half], [r, -0.07, crest], 'grass:#7c8653')
        })
      }
    }
  },
} satisfies Place
