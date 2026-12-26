import { at, door, dwarfHigh, dwarfs, each, homes, out } from '../brunswickTerracePlan'
import { gardenWall, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'

// Front gardens of 12 to 24 Brunswick Terrace, after the Savills photographs cited in the model:
// dwarf walls of yellow brick with a course on edge, concrete paths and loose planting. The
// hedges stand before the houses at the north end, whose exact place is an estimate.
const place: Place = {
  *paint(k) {
    for (const [i, [l, r]] of dwarfs.entries()) {
      gardenWall(k, [at(l, out(l)), at(r, out(r))], dwarfHigh - 0.06, 'stock:#ebdfb4', i > 10 ? 'stock:#f0b995' : 'stock:#d3c79c', 0.22)
      pave(k, [at(l + 0.1, 0.05), at(r - 0.1, 0.05), at(r - 0.1, out(r) - 0.12), at(l + 0.1, out(l) - 0.12)], 0.012, 'soil:#6d5f48') // prettier-ignore
      yield
    }
    for (let i = 0; i < homes; i++) {
      const x = i * each + door
      pave(k, [at(x - 0.58, 0.05), at(x + 0.58, 0.05), at(x + 0.58, out(x) + 0.14), at(x - 0.58, out(x) + 0.14)], 0.016, 'flags:#aca79a') // prettier-ignore
      if (i < 2) hedge(k, [at(i * each + 0.3, out(x) - 0.42), at(i * each + 2.9, out(x) - 0.42)], 1.25, 0.5, '#5b7a3c')
      else for (const [u, size, tint] of [[0.6, 0.55, '#6f8a45'], [2.3, 0.45, '#5d7f45'], [4.95, 0.6, '#53763a']] as [number, number, string][]) if ((i + Math.round(u)) % 3) { const [p, q] = at(i * each + u, 0.55); shrub(k, p, q, size, tint) } // prettier-ignore
      yield
    }
  },
}
export default place
