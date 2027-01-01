import { panel, sheet, stroke } from '../blocks/botolphMasonry'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'

const frame = 'metal:#43494b'
const rail = 'metal:#b6b7b0'
const concrete = 'castConcrete:#b3aa99'

// Half flights seen across the entrance screen at Nos. 60 and 74.
// The lower run is behind the lobby and the return comes back to the
// glass. They are part of a closed stairwell, with no walkable floors.
function flight(k: Kit, run: number, y: number, front: boolean) {
  const sign = front ? 1 : -1
  const z = front ? -0.52 : -1.775
  const rise = 1.428
  const left = (-sign * run) / 2
  const at = (t: number) => left + sign * t * run
  for (let j = 0; j < 8; j++) {
    const u = at(j / 8),
      v = at((j + 1) / 8),
      top = y + ((j + 1) * rise) / 8
    sheet(k, [u, top, z], [v, top, z], [v, top, z - 1.145], [u, top, z - 1.145], concrete)
    sheet(
      k,
      [u, top, z],
      [u, top, z - 1.145],
      [u, top - rise / 8, z - 1.145],
      [u, top - rise / 8, z],
      '#857b6f'
    )
    panel(k, (u + v) / 2, top - 0.126, z, Math.abs(v - u) + 0.001, 0.252, concrete)
    panel(k, u, top + 0.348, z + 0.033, 0.026, 0.913, rail)
  }
  stroke(k, at(0), y - 0.124, at(1), y + rise - 0.124, z + 0.012, 0.21, concrete)
  stroke(k, at(0), y + 0.907, at(1), y + rise + 0.907, z + 0.035, 0.061, rail)
}

// The dark hood is offset to the right and the top of the screen
// stops below the blind panel of brickwork at the fourth storey.
export function stair(k: Kit, w: number, top: number) {
  const run = w - 2.112
  k.box(0, 4.443, -3.208, w + 0.08, 9.288, 0.28, '#68635b')
  k.box(0, 0.046, -1.586, w, 0.184, 3.178, '#58544c')
  k.box(0, top + 0.046, -1.628, w, 0.12, 3.26, '#48413d')
  for (const s of [-1, 1]) k.box(s * (w / 2 + 0.06), top / 2, -1.66, 0.126, top + 0.18, 3, '#7e7366')
  for (let i = 0; i < 3; i++) {
    const y = 0.146 + i * 2.856
    flight(k, run, y, false)
    flight(k, run, y + 1.428, true)
    for (const [x, h] of [
      [w / 2 - 0.528, y],
      [-w / 2 + 0.528, y + 1.428],
    ]) {
      k.box(x, h - 0.133, -1.696, 1.056, 0.266, 2.482, concrete)
      k.box(x, h + 0.893, -0.471, 1.052, 0.049, 0.047, rail)
      for (const d of [-0.487, 0.487]) k.box(x + d, h + 0.442, -0.464, 0.047, 0.892, 0.047, rail)
    }
    k.box(0, y + 2.261, -2.956, 0.582, 0.056, 0.021, 'light:#f4ebd9')
  }
  const h = top - 0.152
  panel(k, 0, 0.152 + h / 2, -0.138, w, h, clearPane)
  for (let i = 0; i <= 5; i++) {
    const x = w * (i / 5 - 0.5)
    k.box(x, 0.152 + h / 2, -0.086, 0.072, h, 0.125, frame)
  }
  for (const y of [0.156, 2.523, 5.406, top - 0.018]) k.box(0, y, -0.083, w + 0.07, 0.078, 0.126, frame)
  for (const s of [-1, 1])
    k.rod(s * 0.268, 2.546, -0.035, s * (w / 2 - 0.26), top - 0.024, -0.035, 0.037, rail, 5)

  // Boarded side panel, glazed door leaf and steel pull with an entry
  // reader to the side. The short soffit light stays below the lintel.
  const x = w * 0.402
  panel(k, x, 1.342, 0.002, w * 0.193, 2.315, 'metal:#505658')
  k.box(0.376, 1.31, 0.035, 0.033, 0.804, 0.045, rail)
  for (const h of [0.944, 1.663]) k.box(0.376, h, -0.006, 0.033, 0.034, 0.091, rail)
  k.box(x, 1.289, 0.037, 0.201, 0.396, 0.067, frame)
  panel(k, x, 1.383, 0.078, 0.15, 0.13, '#28282b')
  for (let i = 0; i < 3; i++) panel(k, x, 1.167 + 0.041 * i, 0.078, 0.143, 0.024, rail)
  k.box(0.636, 2.64, 0.775, w - 0.39, 0.21, 1.878, frame)
  k.box(0.639, 2.539, 0.841, w - 0.515, 0.046, 1.674, '#817869')
  k.box(0.496, 2.503, 0.47, 0.631, 0.037, 0.125, 'light:#fff0ce')
}
