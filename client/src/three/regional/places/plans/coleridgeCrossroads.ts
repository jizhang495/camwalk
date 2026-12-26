import { conifer, crossGuards, crossTrees } from '../../coleridgeRoadPlan'
import type { PlacePlan } from '../../places'

export default {
  bounds: [1982, 1180, 2024, 1286],
  trees: [conifer, ...crossTrees],
  ...crossGuards,
} satisfies PlacePlan
