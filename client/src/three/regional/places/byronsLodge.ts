import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { boardFence, pave, sheet, shrub, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { at, hedge, left, post, right, turn } from './plans/byronsLodge'

// Soft shoulders at the hips of the gate. Facets turn under to meet the
// timber so that the eave reads as a thick cut from both approaches.
function canopy(k: Kit) {
  const top = 'thatch:#624f40'
  const section = (w: number, d: number, y: number): P3[] => [
    [-w, y, d - 0.473],
    [w, y, d - 0.473],
    [w, y, -d - 0.473],
    [-w, y, -d - 0.473],
  ]
  const rings = [
    section(1.179, 0.568, 2.284),
    section(1.313, 0.689, 2.362),
    section(1.286, 0.652, 2.492),
    section(1.031, 0.557, 2.686),
    section(0.633, 0.354, 3.148),
    section(0.324, 0.143, 3.296),
  ]
  for (let i = 1; i < rings.length; i++) {
    const low = rings[i - 1],
      high = rings[i]
    for (let u = 0; u < 4; u++) {
      const v = (u + 1) % 4
      sheet(k, [low[u], low[v], high[v], high[u]], i < 2 ? 'thatch:#3f352e' : top)
    }
  }
  sheet(k, rings[0].reverse(), '#473b2f')
  sheet(k, rings[5], top)
}

function wicket(k: Kit) {
  const oak = '#736355'
  const iron = 'metal:#4e5444'
  const green = '#316159'
  for (const s of [-1, 1]) {
    for (const u of [0.566, 0.982]) {
      const x = u * s
      k.box(x, 1.099, 0, 0.154, 2.543, 0.186, oak)
      k.box(x, 2.293, -0.367, 0.159, 0.146, 1.024, '#594832')
    }
    k.box(s * 0.566, 1.731, 0.107, 0.226, 0.062, 0.067, iron)
    k.cyl(s * 0.651, 1.731, 0.127, 0.064, 0.064, 0.059, iron, 8, Math.PI / 2)
    k.box(s * 0.744, 2.044, -0.091, 0.365, 0.419, 0.083, '#4d4135')
  }
  k.box(0, 2.308, -0.029, 2.213, 0.172, 0.212, '#554437')
  k.box(0, 0.023, 0.023, 1.132, 0.15, 0.336, 'stone:#a79f90')
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.137
    const top = 2.102 - 0.098 * (i / 3) ** 2
    k.box(x, (top + 0.099) / 2, -0.081, 0.134, top - 0.099, 0.092, green)
    if (i % 2 === 0) continue
    for (const y of [0.279, 0.929, 1.877, top - 0.066])
      k.cyl(x, y, -0.021, 0.017, 0.017, 0.026, iron, 6, Math.PI / 2)
  }
  k.cyl(0.379, 0.949, -0.021, 0.053, 0.053, 0.061, iron, 8, Math.PI / 2)
  canopy(k)
}

export default {
  *paint(k) {
    boardFence(k, left, 1.83, '#675648')
    boardFence(k, right, 1.83, '#6c6051')
    const [x, z] = at(post, 0)
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, turn, () => wicket(k)))
    pave(
      k,
      [at(post - 0.706, -0.113), at(post + 0.708, -0.113), at(post + 0.831, 1.249), at(post - 0.847, 1.249)],
      0.013,
      'stone:#aaa59c'
    )
    yield
    clippedHedge(k, hedge, 1.428, 0.837, '#718341')
    shrub(k, ...at(0.411, -0.53), 2.781, '#668039')
    shrub(k, ...at(7.788, -0.932), 2.438, '#65733a')
  },
} satisfies Place
