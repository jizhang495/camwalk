import { gardenTrees, recGuards, recTrees } from '../../coleridgeRoadPlan'
import type { PlacePlan } from '../../places'

export default {
  bounds: [1942, 1239, 2001, 1478],
  trees: [...recTrees, ...gardenTrees],
  ...recGuards,
} satisfies PlacePlan
