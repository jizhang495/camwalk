import type { Kit } from '../kit'
import { lining } from './displayJoinery'

// St Andrew's Street. Both the cinema and Escape Hunt occupy upper floors.
// Only the first flight, landing and closed lift are visible from the street.
const steel = 'metal:#abb0b2'
const sides = [-1, 1]

export function stairHall(k: Kit, w: number, h: number, wall: string, lift: boolean) {
  const start = 1.59,
    count = 9,
    going = 0.271,
    rise = 0.171,
    end = start + count * going,
    width = w - (lift ? 1.53 : 0.13),
    axis = (width - w) / 2 + 0.065
  lining(k, w, h, end + 0.94, wall, '#514941')
  k.at(axis, 0, -start, 0, () => {
    for (let i = 0; i < count; i++) {
      const top = (i + 1) * rise
      k.box(0, top / 2, -(i + 0.5) * going, width, top, going, '#3d3841')
      k.box(0, top - 0.017, -i * going, width, 0.036, 0.056, '#c8c0aa')
    }
    for (const s of sides) {
      const x = s * (width / 2 - 0.069)
      for (const i of [0, 4, 8]) {
        k.box(x, 0.436 + (i + 1) * rise, -(i + 0.5) * going, 0.036, 0.872, 0.036, steel)
      }
      k.rod(x, 0.956, 0, x, 0.956 + count * rise, -count * going, 0.029, steel, 7)
    }
    k.box(0, (count * rise) / 2, start - end - 0.425, width, count * rise, 0.85, '#3d3841')
  })
  if (!lift) return
  k.at(w / 2 - 0.75, 0, -2.445, 0, () => {
    k.box(0, h / 2, -1.219, 1.404, h, 2.438, '#302f33')
    k.box(0, 1.093, 0.02, 1.161, 2.186, 0.053, steel)
    for (const s of sides) k.box(0.27 * s, 1.055, 0.053, 0.526, 2.11, 0.024, 'metal:#686763')
    k.box(-0.634, 1.082, 0.014, 0.069, 0.182, 0.038, steel)
    k.box(-0.634, 1.102, 0.038, 0.034, 0.034, 0.013, 'light:#effeda')
    k.sign(0, 2.311, 0.021, 0.405, 0.161, 'LIFT', '#1b1d23', '#efeddf', 0, { font: 'Arial', border: false })
  })
}
