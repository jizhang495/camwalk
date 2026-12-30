import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

// 23 Cromwell Road. Stations match the newsagent’s frontage in w132620052.
// Merchandise, fittings and room depths are estimates.
const steel = 'metal:#a8afb1'
const ink = '#312f33'
const snacks = ['#e4b53d', '#be4636', '#4b7285', '#96993e', '#552b57', '#b57b46']

export function newsagents(k: Kit) {
  k.at(3.04, 0.026, -0.18, 0, () => {
    lining(k, 5.87, 2.82, 5.9, '#d5cabe', '#aba59a')
    k.at(1.12, 0, -4.29, 0, () => counter(k, 2.65, '#37588a', '#eee3cb'))
    k.at(0.96, 0, -5.68, 0, () => shelves(k, 3.5, ink, snacks, 5))
    k.at(-1.06, 0, -2.27, Math.PI / 2, () => shelves(k, 2.65, '#d5cec4', snacks))
    // Sloping news rack, folds of broadsheet and tabloid mastheads.
    k.at(1.93, 0, -0.54, 0, () => {
      for (const x of [-0.68, 0.68]) k.box(x, 0.76, 0, 0.034, 1.52, 0.034, steel, -0.27)
      for (let row = 0; row < 3; row++) {
        const y = 0.44 + row * 0.35
        const z = 0.1 - row * 0.095
        k.box(0, y, z, 1.46, 0.045, 0.25, ink)
        for (let i = 0; i < 4; i++) {
          k.at((i - 1.5) * 0.33, y + 0.2, z + 0.02, 0, () => {
            k.box(0, 0, 0, 0.3, 0.36, 0.053, '#e2dbcb', -0.27)
            k.box(0, 0.13, -0.004, 0.284, 0.069, 0.013, (row + i) % 2 ? '#ad2925' : '#2d4556', -0.27)
            k.box(-0.043, -0.005, 0.032, 0.18, 0.13, 0.01, snacks[i + row], -0.27)
          })
        }
      }
    })
    k.at(-0.25, 0, -0.47, 0, () => shelves(k, 0.67, '#384655', snacks, 5))
  })
}
