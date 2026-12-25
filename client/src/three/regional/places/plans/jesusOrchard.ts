import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Evergreens of the Orchard, west of Outer Court. Both are in the view of 2003
// over the lawn. Their places and sizes come from the Environment Agency first
// return survey, moved 2 m to the west. The kinds are read from the photograph.
//   https://www.geograph.org.uk/photo/1041955 (28 June 2003)

/** Cedar before the end of the north range: place, height and reach. */
export const cedar = [365.5, -607, 12, 4.6] as const
/** Dense dark conifer with foliage to the ground. */
export const cypress = [346.4, -619.4, 11.4, 4.7] as const

export default {
  bounds: [340, -625, 371, -601],
  trees: [
    // A group beside the path, and one more on the lawn before Second Court.
    [371.2, -638.4, 12.4, 9],
    [376.4, -636, 11.4, 8],
    [380, -643.6, 9, 8],
  ],
  solids: [
    ['cedar', plot([cedar[0], cedar[1]], 0, 3.2, 3.2), 2],
    ['cypress', plot([cypress[0], cypress[1]], 0, 7, 7), 2],
  ],
} satisfies PlacePlan as PlacePlan
