import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { masonry, paintYard, stand } from '../yardParts'
import { piers, yard } from './plans/maidsForecourts'

const brick = masonry('gault:#8c7c60')
/** Brick pier with a stone cap and a black lantern of six panes. */
function lantern(k: Kit) {
  k.box(0, 0.8, 0, 0.5, 1.8, 0.5, brick)
  k.box(0, 0.12, 0, 0.58, 0.5, 0.58, brick)
  k.box(0, 1.74, 0, 0.62, 0.1, 0.62, 'stone:#b8ac97')
  k.box(0, 1.83, 0, 0.44, 0.1, 0.44, 'stone:#b8ac97')
  const iron = 'enamel:#1f2224'
  k.cyl(0, 1.97, 0, 0.03, 0.05, 0.2, iron, 8)
  k.cyl(0, 2.27, 0, 0.17, 0.105, 0.42, '#e9e6d8', 6)
  for (let i = 0; i < 6; i++) {
    const t = (i / 6) * Math.PI * 2,
      [c, s] = [Math.sin(t), Math.cos(t)]
    k.rod(c * 0.112, 2.05, s * 0.112, c * 0.18, 2.49, s * 0.18, 0.012, iron, 4)
  }
  k.cyl(0, 2.06, 0, 0.12, 0.09, 0.04, iron, 6)
  k.cyl(0, 2.57, 0, 0.07, 0.21, 0.17, iron, 6)
  k.ball(0, 2.7, 0, 0.04, 0.06, 0.04, iron)
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const p of piers) stand(k, p, 0.1, () => lantern(k))
  },
} satisfies Place
