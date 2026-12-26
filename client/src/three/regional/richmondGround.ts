import { rigid, terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { closeBoards } from './closeBoards'
import { boardFence } from './placeParts'
import { fenceHeight, laneWall, laneWallHeight, pathFences, yardFences } from './richmondYards'

const boards = ['matte:#7c7164', 'matte:#756a5d', 'matte:#81766a', 'matte:#786d60']
/** Fences and the yard wall of both terraces, standing on the ground of the survey. */
export function richmondGround(k: Kit) {
  if (k.scope !== 'district') return
  terrain(k, () => {
    for (const line of Object.values(pathFences)) closeBoards(k, line, fenceHeight, boards)
    for (const [, a, b] of yardFences) boardFence(k, [a, b], fenceHeight, '#7a7063')
    const [a, b] = laneWall
    const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yawOf(a, b), () => {
        k.box(0, laneWallHeight / 2 - 0.15, 0, w, laneWallHeight + 0.3, 0.22, 'stock:#e4dcc9')
        k.box(0, laneWallHeight + 0.04, 0, w, 0.1, 0.3, 'stock:#a49b8b')
        for (const e of [-1, 1])
          k.box(e * (w / 2 - 0.2), laneWallHeight / 2, 0, 0.34, laneWallHeight + 0.3, 0.32, 'stock:#e4dcc9')
        k.box(1.6, 0.98, 0.1, 1.02, 2.06, 0.06, '#2c3a34')
        for (let i = 0; i < 6; i++) k.box(1.18 + i * 0.168, 0.98, 0.135, 0.15, 1.96, 0.015, '#33463e')
        k.box(1.6, 2.06, 0.09, 1.2, 0.14, 0.12, 'stone:#d8d0bd')
      })
    )
  })
}
