import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { boardFence, cycleStand } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard, rails } from '../yardParts'
import { board, boards, court, posts, racks, rail, white, yaw } from './plans/cambridgeManor'

const iron = 'enamel:#282726'

// TLC's nameboard and black screen replaced the earlier pale board.
// https://www.tlccare.co.uk/wp-content/uploads/2020/08/20220913_125626-2.jpg
function nameboard(k: Kit) {
  for (const x of [-0.885, 0.885]) k.box(x, 1.481, 0, 0.064, 3.084, 0.067, iron)
  k.box(0, 2.539, 0, 1.937, 0.917, 0.106, '#573832')
  for (let i = 0; i < 7; i++) k.box(0, 2.15 + i * 0.126, 0.054, 1.923, 0.011, 0.013, '#3a2924')
  const style = { font: 'Georgia, serif', border: false }
  for (const [i, name] of ['TLC', 'Cambridge Manor', 'Care Home'].entries()) {
    const w = [0.325, 1.79, 0.896][i]
    k.sign(
      i === 0 ? -0.627 : 0,
      2.814 - i * 0.217,
      0.073,
      w,
      i === 1 ? 0.19 : 0.131,
      name,
      'transparent',
      '#f5dfac',
      0,
      style
    )
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, court)
    rails(k, rail, 1.261, '#626162', '#646362', 0.073, iron)
    rails(k, white, 0.928, '#afaa9f', '#ded9d0', 0.061, '#efede5')
    boardFence(k, boards, 1.544, '#332b29')
    yield
    const stand = ([x, z]: Vec2, angle: number, paint: () => void) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, paint))
    stand(board, yaw, () => nameboard(k))
    for (const p of posts)
      stand(p, yaw, () => {
        k.cyl(0, 0.491, 0, 0.071, 0.071, 1.106, iron, 10)
        k.cyl(0, 1.022, 0, 0.073, 0.073, 0.041, '#eee8da', 10)
      })
    for (const [i, p] of racks.entries()) {
      stand(p, yaw + Math.PI / 2, () => {
        cycleStand(k, 0, 0)
        if (i !== 1) k.at(0.161, 0, 0, i ? -1.529 : 1.634, () => lightBicycle(k, i + 1))
      })
      yield
    }
  },
} satisfies Place
