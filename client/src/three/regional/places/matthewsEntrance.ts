import { absolute, rigid, type Kit } from '../../kit'
import { hedge } from '../placeParts'
import type { Place } from '../placePainters'
import { board, boards, cornerHedge, railHeight, rails } from './plans/matthewsEntrance'

// Hedge, knee rails and name boards at the entrance of St Matthew's Gardens. The
// photographs are listed in the plan. The words on the boards are those which can be
// read in https://www.geograph.org.uk/photo/4025583 (April 2014).
const timber = '#6c6257',
  strap = 'metal:#a9aeb0',
  black = '#25272a'

function* paint(k: Kit) {
  hedge(k, cornerHedge.line, cornerHedge.height, cornerHedge.depth, '#668a42')
  yield
  // Square rails laid on edge, held on the posts by straps of pale metal.
  absolute(k, () => {
    for (const line of rails) {
      const tops = line.map(([x, z]) => k.ground(x, z) + railHeight - 0.09)
      line.forEach(([x, z], i) => {
        const y = tops[i],
          [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]],
          turn = Math.atan2(a[1] - b[1], b[0] - a[0])
        k.box(x, y - (railHeight - 0.09) / 2 - 0.08, z, 0.13, railHeight, 0.13, timber, 0, turn)
        k.box(x, y + 0.02, z, 0.15, 0.15, 0.15, strap, 0, turn)
        if (i) k.rod(line[i - 1][0], tops[i - 1] + 0.02, line[i - 1][1], x, y + 0.02, z, 0.075, timber, 4)
      })
    }
  })
  yield
  for (const [[x, z], turn] of boards)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, turn, () => {
        for (const s of [-1, 1])
          k.box(s * board.wide * 0.35, board.top / 2 - 0.06, -0.05, 0.065, board.top + 0.16, 0.06, black)
        const y = board.top - board.high / 2
        k.box(0, y, 0, board.wide, board.high, 0.03, '#e9e8e2')
        k.sign(
          0,
          y,
          0.017,
          board.wide - 0.02,
          board.high - 0.02,
          "ST MATTHEW'S GARDENS",
          '#f1f0ea',
          '#1d1d1f',
          0,
          {
            font: 'Georgia, serif',
            weight: 600,
            height: 0.6,
            border: false,
            pixelsPerMetre: 620,
            tracking: 0.02,
          }
        )
      })
    )
}
export default { paint } satisfies Place
