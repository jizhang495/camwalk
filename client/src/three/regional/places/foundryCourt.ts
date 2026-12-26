import { terrain, type Kit } from '../../kit'
import { bollardLight } from '../girtonGarden'
import { lampColumn } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { lamp, lights, tables, yard } from './plans/foundryCourt'

// Lawns, slabs and seats behind the Cam Foundry. The plan names the pictures.
const board = 'matte:#a98560',
  frame = 'matte:#94714e'

/** Round table with four curved seats on one frame. */
function picnicTable(k: Kit) {
  k.cyl(0, 0.72, 0, 0.6, 0.6, 0.045, board, 16)
  k.cyl(0, 0.36, 0, 0.09, 0.12, 0.7, frame, 8)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0, 0.44, 0.94, 0.86, 0.045, 0.28, board)
      k.rod(0, 0.3, 0.1, 0, 0.3, 1, 0.035, frame, 5)
      for (const s of [-0.28, 0.28]) k.box(s, 0.21, 0.94, 0.07, 0.42, 0.2, frame)
    })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const at of lights) bollardLight(k, at)
    lampColumn(k, ...lamp, -Math.PI / 2, 4.6, 'metal:#4c5155')
    yield
    for (const [x, z] of tables) terrain(k, () => k.at(x, 0, z, 0.3, () => picnicTable(k)))
  },
} satisfies Place
