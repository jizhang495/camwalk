import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { clippedHedge } from '../clippedHedge'
import { boardFence, gravelUV, lampColumn, pave, shrub } from '../placeParts'
import { nameBoard } from '../soleDuck'
import {
  bay,
  board,
  drive,
  fence,
  garden,
  inn,
  lamp,
  marker,
  privet,
  sign,
  tavern,
  turn,
  wing,
} from './plans/soleDuck'

const p = inn.at
const iron = 'enamel:#212427'

// The public footway continues to Winchmore Drive and the cycleway runs
// past the north hedge. Stop both aprons on the near side of each path.
function apron(k: Kit) {
  const flags = 'flags:#aea698'
  const a = p(-8.378, 6.398),
    b = p(-5.04, 6.886),
    c = p(-0.316, 7.603),
    d = p(10.816, 7.845)
  const gravel = [a, p(-8.527, -5.33), fence[0], ...garden, p(tavern[0], tavern[3]), p(bay[0], bay[2]), d, c, b]
  pave(k, gravel, 0.012, 'gravel:#50504f', gravelUV)
  // Two worn stubs of white paint survive on the south forecourt.
  for (const z of [1.475, 3.998]) {
    pave(
      k,
      [p(-8.448, z - 0.046), p(-7.438, z - 0.129), p(-7.433, z - 0.041), p(-8.448, z + 0.039)],
      0.023,
      '#d4d3c6'
    )
  }
  const inner = [a, b, c, d, p(wing[0], wing[3]), p(wing[1], wing[3]), p(22.683, 7.89)]
  const outer = [
    p(-8.168, 8.985),
    p(-4.838, 9.336),
    p(-0.277, 9.817),
    p(10.819, 10.882),
    p(11.52, 10.951),
    p(17.916, 11.611),
    p(22.786, 12.013),
  ]
  const strip = (line: Vec2[], outside: Vec2[]) => {
    for (let i = 1; i < line.length; i++)
      pave(k, [line[i - 1], line[i], outside[i], outside[i - 1]], 0.014, flags)
  }
  strip(inner, outer)
  pave(k, [d, p(bay[0], bay[3]), p(wing[0], bay[3]), inner[4]], 0.014, flags)
  pave(k, [inner[5], inner[6], p(21.943, -7.367), p(wing[1], -7.413)], 0.012, flags)
}

function boards(k: Kit) {
  lampColumn(k, ...lamp, inn.yaw, 11.17, 'metal:#999992')
  rigid(k, k.ground(...sign), () =>
    k.at(sign[0], 0, sign[1], inn.yaw - Math.PI / 2, () => {
      k.box(0, 1.663, 0, 0.211, 3.329, 0.211, 'weatheredOak:#262622')
      for (const s of [-1, 1]) k.rod(0, 2.791, 0, s * 0.314, 3.188, 0, 0.027, iron, 5)
      k.at(0, 3.853, 0, 0, () => nameBoard(k))
    })
  )
  terrain(k, () => {
    k.cyl(marker[0], 0.373, marker[1], 0.097, 0.112, 1.039, 'castConcrete:#bdb8ab', 8)
    k.cyl(marker[0], 0.892, marker[1], 0.044, 0.097, 0.082, 'castConcrete:#bdb8ab', 8)
  })
  // The later street photo has a simple dark board. Leave off the
  // seasonal offer in the October 2021 garden view.
  rigid(k, k.ground(...board), () =>
    k.at(board[0], 0, board[1], inn.yaw + Math.PI / 2 + 0.314, () => {
      for (const s of [-1, 1]) {
        k.box(s * 0.269, 0.534, 0, 0.046, 1.096, 0.063, '#c9bc94')
        k.box(0, 0.547, s * 0.035, 0.537, 1.022, 0.044, '#343d3d')
        k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
          k.sign(0, 0.913, 0.064, 0.459, 0.095, 'sole & duck', 'transparent', '#ede4d5', 0, {
            weight: 400,
            border: false,
          })
          for (let i = 0; i < 4; i++)
            panel(k, 0, 0.69 - i * 0.098, 0.064, 0.31 - 0.066 * (i % 2), 0.014, '#d4ceba')
        })
      }
      k.box(0, 0.056, 0, 0.568, 0.113, 0.291, iron)
    })
  )
}

export default {
  *paint(k) {
    apron(k)
    yield
    boards(k)
    yield
    terrain(k, () => {
      boardFence(k, fence, 1.646, '#7e6854')
      clippedHedge(k, garden, 0.627, 0.751, '#7d875b')
      clippedHedge(k, privet, 0.773, 0.815, '#687545')
      clippedHedge(k, drive, 0.796, 0.765, '#6d7845')
      clippedHedge(k, turn, 1.026, 0.917, '#6b894c')
    })
    shrub(k, ...p(-3.963, -3.681), 2.754, '#657337')
    shrub(k, ...p(-3.744, -1.59), 1.854, '#748347')
    shrub(k, ...p(-5.507, -1.905), 1.418, '#737a3a')
    shrub(k, ...p(-4.731, 0.545), 0.937, '#74844c')
    shrub(k, ...p(18.993, 4.419), 2.391, '#718848')
  },
} satisfies Place
