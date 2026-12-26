import { northGuards, northTrees } from '../../coleridgeRoadPlan'
import type { PlacePlan } from '../../places'

export default { bounds: [2020, 887, 2076, 1079], trees: northTrees, ...northGuards } satisfies PlacePlan
