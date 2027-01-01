import { bistro } from '../../blocks/displayJoinery'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, hedges, rail, tables, yaw } from './plans/newmarketPizza'

const steel = 'metal:#95938e'
function railing(k: Kit) {
  const n = 6,
    w = (rail[1] - rail[0]) / n
  // Slide each bay up the same gentle slope as the three-sided terrace.
  for (let i = 0; i < n; i++) {
    const x = rail[0] + w * i
    stand(k, at(x, 3.43), yaw, () => {
      k.cyl(0, 0.471, 0, 0.033, 0.033, 1.139, steel, 7)
      if (i === n - 1) k.cyl(w, 0.517, 0, 0.033, 0.033, 1.137, steel, 7)
      for (const y of [0.137, 0.886, 1.033]) k.rod(0, y, 0, w, y + 0.044, 0, y > 1 ? 0.036 : 0.018, steel, 7)
      for (let j = 1; j < 7; j++) k.box((j * w) / 7, 0.512 + j * 0.006, 0, 0.022, 0.751, 0.022, steel)
    })
  }
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(11.15, -0.08),
        at(30.271, -0.08),
        at(30.331, 3.581),
        at(21.158, 3.581),
        at(19.48, 4.143),
        at(11.163, 3.64),
      ],
      -0.032,
      'asphalt:#a79987'
    )
    railing(k)
    for (const [i, x] of tables.entries())
      stand(k, at(x, 1.212), yaw, () => bistro(k, '#675147', ['#bd442d', '#284668', '#cf5431', '#b23a29'][i]))
    yield
    for (const [x, z, a, w] of hedges) {
      const n = Math.round(w / 1.12),
        d = w / n
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) * d - w / 2
        stand(k, at(x + t * Math.cos(a), z - t * Math.sin(a)), yaw + a, () => {
          // Two offset crowns cover the top and the street-facing edge.
          k.box(0, 0.087, 0, d + 0.007, 0.517, 0.77, 'foliage:#6c7c36')
          for (const side of [-1, 1])
            leafyShrub(
              k,
              [side * d * 0.215, 0.043, side * 0.291],
              1.394,
              0.921 + 0.043 * ((i + side + 2) % 4),
              foliage(i % 3 === 0 ? '#8d9a49' : '#809341'),
              { seed: i + side, size: 0.411, cards: 51 }
            )
        })
      }
    }
  },
} satisfies Place
