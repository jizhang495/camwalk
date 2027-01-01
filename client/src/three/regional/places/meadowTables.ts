import type { Place } from '../placePainters'
import { picnicTable } from '../wolfsonFlatsParts'
import { stand } from '../yardParts'
import { tables } from './plans/meadowTables'

export default {
  paint(k) {
    for (const [p, yaw] of tables) stand(k, p, yaw, () => picnicTable(k))
  },
} satisfies Place
