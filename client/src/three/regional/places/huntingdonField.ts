import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { endGate } from './plans/huntingdonField'
import { field } from './plans/huntingdonStables'

// The field side of the hay barn on ecology sheet 27. The gate, edge
// of the apron and line of scrub follow the near row of steel posts.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=115
const zinc = 'metal:#9c9f9c'
const steel = 'metal:#2f3736'
export default {
  *paint(k) {
    // Short timber return and pale five-bar steel gate at the field.
    const rail = 'wood:#a2957d'
    along(k, endGate.slice(0, 2), 3, (w) => {
      for (const sign of [-1, 1]) k.box((sign * w) / 2, 0.571, 0, 0.168, 1.551, 0.159, rail)
      for (let j = 0; j < 4; j++) k.box(0, 0.283 + j * 0.296, 0, w, 0.092, 0.067, rail)
      for (let i = 1; i < 8; i++) k.box((i * w) / 8 - w / 2, 0.59, 0.039, 0.014, 0.934, 0.015, steel)
    })
    along(k, endGate.slice(1), 4, (w) => {
      k.box(w / 2, 0.569, 0, 0.121, 1.52, 0.121, zinc)
      for (let j = 0; j < 5; j++)
        k.rod(-w / 2 + 0.129, 0.219 + j * 0.238, 0, w / 2 - 0.11, 0.219 + j * 0.238, 0, 0.027, zinc, 6)
      for (const sign of [-1, 1]) {
        const x = sign * (w / 2 - 0.122)
        k.rod(x, 0.209, 0, x, 1.181, 0, 0.034, zinc, 6)
        k.rod(x, 0.234, 0.025, -x, 1.153, 0.025, 0.016, zinc, 5)
        k.box(sign * (w / 2 - 0.063), 0.815, 0, 0.191, 0.069, 0.089, steel)
      }
    })
    pave(
      k,
      [field(2.13, 21.03), field(26.72, 21.03), field(26.72, 27.12), field(1.52, 27.12)],
      -0.032,
      'concrete:#919185'
    )
    yield
    for (const u of [
      4.46, 6.7, 9.44, 10.64, 12.3, 14.48, 16.71, 17.85, 19.86, 21.55, 23, 24.96, 25.72, 26.27,
    ]) {
      const h = u > 25 ? 2.12 : u > 14 ? 1.26 : 0.87
      shrub(k, ...field(u, 21.27 + 0.198 * Math.sin(u)), h, u > 15 ? '#637832' : '#6f8645')
    }
  },
} satisfies Place
