import { rigid } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { noWaiting, paintYard, stand } from '../yardParts'
import {
  bendYaw,
  cabinet,
  entryYaw,
  gardens,
  handrail,
  lane,
  lattice,
  pipes,
  plates,
  trimmed,
} from './plans/stulpfieldCorner'

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    for (const { line, height, depth, tint } of trimmed) {
      clippedHedge(k, line, height, depth, tint)
      yield
    }
    for (const [x, z] of pipes) {
      const ground = k.ground(x, z)
      const high = 17.027 - ground
      rigid(k, ground, () =>
        k.at(x, 0, z, entryYaw, () => {
          k.cyl(0, high / 2 - 0.108, 0, 0.038, 0.038, high - 0.107, 'metal:#312e2a', 7)
          k.rod(0, high - 0.166, 0, 0, high, 0.223, 0.038, 'metal:#312e2a', 7)
        })
      )
    }
    noWaiting(k, lane, [4.127, 20.318], -2.95)
    for (const { at, yaw, name, wide } of plates) {
      stand(k, at, yaw, () => {
        for (const side of [-1, 1])
          k.box(side * (wide / 2 - 0.06), 0.319, -0.026, 0.052, 0.81, 0.051, 'metal:#343837')
        k.box(0, 0.606, -0.014, wide + 0.034, 0.247, 0.033, 'metal:#3c3d39')
        k.sign(0, 0.606, 0.009, wide, 0.22, name, '#efede1', '#263335', 0, { height: 0.595, border: true })
      })
    }
    stand(k, cabinet, entryYaw, () => {
      k.box(0, 0.488, 0, 0.181, 1.093, 0.211, 'metal:#939387')
      k.box(0, 0.801, 0.108, 0.144, 0.399, 0.013, 'metal:#afa999')
      k.box(0, 1.044, 0, 0.193, 0.026, 0.224, 'metal:#858779')
    })
    yield

    // A trellis above the close boards at No. 2 and a single pale
    // handrail on the two steps of No. 6, visible in the sales views.
    stand(k, lattice, entryYaw, () => {
      for (let i = -9; i <= 9; i++) k.box(i * 0.188, 1.967, 0, 0.026, 0.296, 0.026, 'wood:#a18d65')
      k.box(0, 2.093, 0, 3.586, 0.048, 0.056, 'wood:#99825e')
      for (const x of [-1.778, 0.783, 1.777]) k.box(x, 0.99, 0, 0.132, 2.275, 0.132, 'wood:#9b855d')
    })
    rigid(k, k.ground(...handrail), () =>
      k.at(handrail[0], 0, handrail[1], bendYaw, () => {
        k.rod(0, -0.076, 0.414, 0, 0.756, 0.414, 0.022, 'metal:#c7c5ae', 7)
        k.rod(0, 0.939, -0.596, 0, 0.716, 0.601, 0.022, 'metal:#d0cbb2', 7)
      })
    )
  },
} satisfies Place
