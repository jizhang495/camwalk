import type { PlacePlan } from '../../places'
import { solids, walls } from '../../dollsVillasPlan'

// Front gardens of 2 to 20 Maids' Causeway with their lattice fences, and the railings of
// the raised footway. The trees stand in the height survey of 2022. Their kinds are not known.
export default {
  bounds: [664, -423, 790, -378],
  trees: [
    [688.6, -409.4, 6.2, 4],
    [765.6, -411.4, 3.2, 2.6],
    [783.6, -414.2, 5.7, 3.6],
  ],
  walls,
  solids,
} satisfies PlacePlan
