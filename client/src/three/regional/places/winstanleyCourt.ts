import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { paintBirch } from '../birchVerges'
import { alongParts, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { sapling } from '../ruralParts'
import { beds, bench, birches, ground, lamps, lawns, maple, outerLawns, paths, railing, shrubs } from '../winstanleyGround'
import { paintYard } from '../yardParts'

const iron = 'metal:#1e2122',
  timber = '#8d8478'

/** Black railing with a hoop over every second pair of bars. */
export function* hoopRailing(k: Kit, line: Vec2[], height = 1.02) {
  yield* alongParts(k, line, 1.95, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, height / 2 + 0.03, 0, 0.05, height + 0.16, 0.05, iron)
      k.box(x, height + 0.13, 0, 0.07, 0.05, 0.07, iron)
    }
    for (const y of [0.12, height - 0.17]) k.box(0, y, 0, size, 0.03, 0.03, iron)
    const n = 2 * Math.round(size / 0.22),
      step = size / n
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * step - size / 2
      k.box(x, height / 2, 0, 0.016, height - 0.1, 0.016, iron)
      if (i % 2) continue
      // Round head from this bar to the next.
      const top = height - 0.05,
        r = step / 2
      k.rod(x, top, 0, x + r * 0.45, top + r * 0.82, 0, 0.009, iron, 4)
      k.rod(x + r * 0.45, top + r * 0.82, 0, x + r * 1.55, top + r * 0.82, 0, 0.009, iron, 4)
      k.rod(x + r * 1.55, top + r * 0.82, 0, x + step, top, 0, 0.009, iron, 4)
    }
  })
}
/** Black post with a four-sided glazed lantern. */
export function lanternPost(k: Kit, [x, z]: Vec2, high = 3.9) {
  terrain(k, () =>
    k.at(x, 0, z, 0.4, () => {
      k.cyl(0, 0.45, 0, 0.07, 0.085, 0.95, iron, 10)
      k.cyl(0, high / 2 + 0.3, 0, 0.038, 0.05, high - 0.7, iron, 8)
      k.box(0, high - 0.12, 0, 0.3, 0.035, 0.035, iron)
      k.cyl(0, high + 0.2, 0, 0.17, 0.1, 0.36, '#cfd3c9', 4, 0, Math.PI / 4)
      for (const s of [-1, 1]) for (const t of [-1, 1]) k.rod(s * 0.072, high + 0.01, t * 0.072, s * 0.122, high + 0.39, t * 0.122, 0.012, iron, 4)
      k.cyl(0, high + 0.47, 0, 0.03, 0.2, 0.17, iron, 4, 0, Math.PI / 4)
      k.cyl(0, high + 0.6, 0, 0.015, 0.03, 0.1, iron, 6)
    })
  )
}

export default {
  *paint(k) {
    for (const quad of beds) pave(k, quad, 0.004, 'aggregate:#74624f')
    for (const quad of [...lawns, ...outerLawns]) pave(k, quad, -0.002, 'grass:#86a75b')
    yield
    for (const quad of paths) pave(k, quad, 0.014, 'flags:#c2ab8d')
    yield
    yield* paintYard(k, ground)
    yield* hoopRailing(k, railing)
    for (const [at, h] of birches) {
      paintBirch(k, at, h)
      yield
    }
    // Young maple between two stakes.
    sapling(k, maple[0], maple[1], 4.6, 0.95)
    terrain(k, () => {
      for (const s of [-1, 1]) k.cyl(maple[0] + s * 0.28, 0.55, maple[1], 0.045, 0.045, 1.3, '#a08d72', 7)
      k.box(maple[0], 1.05, maple[1], 0.6, 0.07, 0.03, '#a08d72')
    })
    for (const at of lamps) lanternPost(k, at)
    yield
    // Bench with a bowed seat of three planks on two blocks.
    terrain(k, () =>
      k.at(bench.at[0], 0, bench.at[1], bench.yaw, () => {
        for (const s of [-1, 1]) k.box(s * 0.66, 0.19, 0.02, 0.26, 0.42, 0.36, timber)
        for (const [i, d] of [-0.15, 0, 0.15].entries())
          for (const s of [-1, 0, 1])
            k.box(s * 0.65, 0.435, d + (s ? 0.03 : 0), 0.665, 0.07, 0.135, ['#9b9184', '#a79d8f', '#8f867a'][i], 0, s * -0.09)
      })
    )
    for (const [[x, z], size] of shrubs) shrub(k, x, z, size, '#5f7c44')
  },
} satisfies Place
