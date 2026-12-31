import type { Vec2 } from '../../../geo'
import { spray } from '../../blocks/planting'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { cycleStand, gravelUV, lampColumn, pave } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { at, board, boxes, hoops, lamp, yard, yaw } from './plans/fenDittonHall'

// Four unmarked spaces and a short paved walk to the porch. The hall
// still lists both cycle racks and this outdoor notice board.
// https://fenditton-pc.gov.uk/the-parish/village-hall/
const oak = 'weatheredOak:#996d43'
function noticeboard(k: Kit) {
  for (const x of [-0.545, 0.545]) k.box(x, 0.953, 0, 0.084, 2.07, 0.089, oak)
  k.box(0, 1.538, 0, 1.257, 0.949, 0.122, oak)
  k.box(0, 2.037, 0, 1.365, 0.067, 0.238, oak, 0.124)
  panel(k, 0, 1.54, 0.067, 1.127, 0.819, '#604630')
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.357
    panel(k, x, 1.593, 0.073, 0.314, 0.578, i === 2 ? '#f3ebce' : '#f2f2e9')
    panel(k, x, 1.808, 0.076, 0.233, 0.043, ['#956338', '#3b606d', '#a8653c'][i])
    for (let j = 0; j < 7; j++)
      panel(k, x, 1.713 - 0.05 * j, 0.078, 0.179 + 0.024 * ((j + i) % 3), 0.009, '#747477')
  }
  panel(k, 0, 1.538, 0.085, 1.126, 0.818, 'plateGlass:#cbd0bc')
}

function planter(k: Kit, index: number) {
  k.box(0, 0.104, 0, 1.08, 0.302, 0.488, '#796a4a')
  k.box(0, 0.256, 0, 1.029, 0.018, 0.435, '#473423')
  for (const s of [-1, 1]) {
    for (const y of [0.056, 0.163, 0.266]) k.box(0, y, 0.244 * s, 1.132, 0.097, 0.027, oak)
    k.box(0.547 * s, 0.121, 0, 0.031, 0.362, 0.526, oak)
  }
  const colours = ['#f3cb6e', '#c87578', '#b67389']
  for (let i = -1; i <= 1; i++) {
    const x = i * 0.368,
      y = 0.319 + 0.093 * ((i + index + 1) % 3)
    spray(k, x, y, 0.037, 0.335)
    k.rod(x, 0.263, 0, x + i * 0.129, y + 0.392, 0.036, 0.012, '#506539', 4)
    spray(k, x + i * 0.104, y + 0.302, 0.026, 0.223, i === index - 1 ? colours[index] : undefined)
  }
}

export default {
  *paint(k) {
    const gravel: Vec2[] = [
      at(-1.34, 1.05),
      at(0.11, -0.23),
      at(16.194, -0.233),
      at(17.38, 3.26),
      at(16.67, 4.162),
      at(16.24, 5.26),
      at(0.44, 5.078),
    ]
    pave(k, gravel, -0.018, 'looseGravel:#cbb898', gravelUV)
    pave(k, [at(-2.518, 1.951), at(-0.353, 0.19), at(1.882, 4.919), at(-0.815, 5.584)], -0.004, 'flags:#b8ae99')
    pave(
      k,
      [at(-3.98, 2.97), at(-1.07, 2.95), at(-1.172, 4.211), at(-3.971, 4.395)],
      -0.024,
      'aggregate:#b7ab94'
    )
    yield
    lampColumn(k, ...lamp, yaw, 6.94, 'metal:#a1a69f')
    stand(k, lamp, yaw + 0.46, () => {
      k.box(0, 2.491, 0.074, 0.178, 0.269, 0.048, 'enamel:#e6d780')
      for (const y of [2.445, 2.537]) panel(k, 0, y, 0.101, 0.107, 0.028, '#615639')
    })
    stand(k, board, yaw + 0.52, () => noticeboard(k))
    for (const p of hoops) stand(k, p, yaw, () => cycleStand(k, 0, 0, 'enamel:#393c38'))
    for (const [i, p] of boxes.entries()) stand(k, p, yaw, () => planter(k, i))
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
